import Logo from "../../components/Logo";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { AgenciamentoResumo } from "../../types";
import { agenciamentoService, authService, fotoService } from "../../services/api";

export default function AdminDashboard() {
  const [imoveis, setImoveis] = useState<AgenciamentoResumo[]>([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [loading, setLoading] = useState(true);
  const [fotos, setFotos] = useState<Record<number, string>>({});
  const navigate = useNavigate();

  const fetchImoveis = async (pg: number) => {
    setLoading(true);
    try {
      const r = await agenciamentoService.listar({ page: pg, size: 10, sort: "criadoEM,desc", incluirInativos: true });
      const lista = r.content ?? [];
      setImoveis(lista);
      setTotalPages(r.totalPages ?? 0);
      setTotalElements(r.totalElements ?? 0);

      // Busca primeira foto de cada imóvel
      const fotosMap: Record<number, string> = {};
      for (const im of lista) {
        try {
          const f = await fotoService.listarPorAgenciamento(im.id);
          if (f.length > 0) fotosMap[im.id] = fotoService.getUrlImagem(f[0].nomeArmazenado);
        } catch {}
      }
      setFotos(fotosMap);
    } catch {
      setImoveis([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (!authService.isLoggedIn()) { navigate("/admin/login"); return; }
    fetchImoveis(page);
  }, [page]);

  const handleDesativar = async (id: number, titulo: string) => {
    if (!confirm(`Desativar "${titulo}"?`)) return;
    try {
      await agenciamentoService.desativar(id);
      fetchImoveis(page);
    } catch {
      alert("Erro ao desativar");
    }
  };

  const handleAtivar = async (id: number, titulo: string) => {
    if (!confirm(`Ativar "${titulo}"?`)) return;
    try {
      await agenciamentoService.ativar(id);
      fetchImoveis(page);
    } catch {
      alert("Erro ao ativar");
    }
  };

  const handleLogout = async () => {
    await authService.logout();
    navigate("/admin/login");
  };

  const fmt = (v: number) =>
    v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 0 });

  return (
    <div className="min-h-screen bg-ink">
      {/* Header admin */}
      <header className="bg-panel border-b border-white/[0.06] px-4 sm:px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-2 sm:gap-4">
          <Link to="/" className="no-underline flex items-center">
            <Logo size={30} comTexto={false} />
          </Link>
          <span className="text-xs text-white/50 uppercase tracking-wider bg-panel-2 px-2 py-1 rounded-sm">Admin</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/" className="text-sm text-white/50 no-underline hover:text-gold">Ver site</Link>
          <button onClick={handleLogout} className="text-sm text-white/50 bg-transparent border-none cursor-pointer hover:text-red-500">
            Sair
          </button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Topo */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Imóveis disponivels</h1>
            <p className="text-sm text-white/50 mt-1">{totalElements} imóveis cadastrados</p>
          </div>
          <Link
            to="/admin/novo"
            className="px-6 py-3 bg-gold text-ink no-underline text-sm font-semibold rounded-sm hover:bg-gold-600 transition-all text-center"
          >
            + Novo imóvel
          </Link>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {/* Lista */}
        {!loading && imoveis.length > 0 && (
          <div className="bg-panel rounded-lg border border-white/[0.06] shadow-sm overflow-hidden">
            {imoveis.map((im, i) => (
              <div
                key={im.id}
                className={`flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 px-4 sm:px-6 py-4 ${i > 0 ? "border-t border-white/[0.06]" : ""} hover:bg-white/[0.03] transition-colors ${im.status === "INATIVO" ? "opacity-50 grayscale" : ""}`}
              >
                {/* Foto + Info */}
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  {/* Foto */}
                  <div className="w-20 h-14 rounded-sm overflow-hidden bg-panel-2 flex-shrink-0">
                    {fotos[im.id] ? (
                      <img src={fotos[im.id]} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white/35 text-xs">Sem foto</div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[.65rem] font-semibold text-gold uppercase tracking-wider">{im.codigoAgs}</span>
                      <span className={`text-[.65rem] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-sm ${
                        im.status === "DISPONIVEL" ? "bg-green-500/10 text-green-400" :
                        im.status === "RESERVADO" ? "bg-amber-500/10 text-amber-300" :
                        "bg-panel-2 text-white/50"
                      }`}>{im.status}</span>
                      {im.slideshow && (
                        <span className="text-[.6rem] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-sm bg-gold/10 text-gold">★ Slideshow</span>
                      )}
                      {im.destaque && (
                        <span className="text-[.6rem] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-sm bg-gold/10 text-gold">★ Destaque</span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-white truncate">{im.titulo}</p>
                    <p className="text-xs text-white/50 truncate">{im.bairro}, {im.cidade}</p>
                    {/* Preço (visível só no mobile, dentro da info) */}
                    <p className="sm:hidden text-sm font-semibold text-white mt-1">{fmt(im.valorVenda)}</p>
                  </div>
                </div>

                {/* Tipo */}
                <div className="hidden md:block text-xs text-white/50 w-28">{im.tipoImovel}</div>

                {/* Preço (desktop) */}
                <div className="hidden sm:block text-sm font-semibold text-white w-32 text-right">{fmt(im.valorVenda)}</div>

                {/* Ações */}
                <div className="flex items-center flex-wrap gap-2 flex-shrink-0">
                  <Link
                    to={`/admin/editar/${im.id}`}
                    className="px-3 py-1.5 text-xs font-medium text-gold border border-gold/20 rounded-sm no-underline hover:bg-gold/5 transition-colors"
                  >
                    Editar
                  </Link>
                  <Link
                    to={`/admin/editar/${im.id}`}
                    className="px-3 py-1.5 text-xs font-medium text-white/60 border border-white/10 rounded-sm no-underline hover:bg-panel-2 transition-colors"
                  >
                    Fotos
                  </Link>
                  {im.status === "INATIVO" ? (
                    <button
                      onClick={() => handleAtivar(im.id, im.titulo)}
                      className="px-3 py-1.5 text-xs font-medium text-green-400 border border-green-450 rounded-sm bg-transparent cursor-pointer hover:bg-green-500/10 transition-colors"
                    >
                      Ativar
                    </button>
                  ) : (
                    <button
                      onClick={() => handleDesativar(im.id, im.titulo)}
                      className="px-3 py-1.5 text-xs font-medium text-red-400 border border-red-250 rounded-sm bg-transparent cursor-pointer hover:bg-red-500/10 transition-colors"
                    >
                      Desativar
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Vazio */}
        {!loading && imoveis.length === 0 && (
          <div className="text-center py-20 bg-panel rounded-lg border border-white/[0.06]">
            <span className="text-4xl block mb-4">🏠</span>
            <p className="text-white/50 mb-4">Nenhum imóvel cadastrado</p>
            <Link to="/admin/novo" className="text-gold text-sm font-medium no-underline hover:underline">
              Cadastrar primeiro imóvel →
            </Link>
          </div>
        )}

        {/* Paginação */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-8">
            <button onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0}
              className="px-4 py-2 text-sm border border-white/10 rounded-sm bg-panel cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed hover:border-gold">
              Anterior
            </button>
            <span className="text-sm text-white/50">{page + 1} de {totalPages}</span>
            <button onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))} disabled={page >= totalPages - 1}
              className="px-4 py-2 text-sm border border-white/10 rounded-sm bg-panel cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed hover:border-gold">
              Próxima
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
