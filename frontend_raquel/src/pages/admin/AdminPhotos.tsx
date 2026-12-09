import Logo from "../../components/Logo";
import { useState, useEffect, useRef } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import type { Agenciamento, Foto } from "../../types";
import { agenciamentoService, fotoService, authService } from "../../services/api";

export default function AdminPhotos() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);

  const [imovel, setImovel] = useState<Agenciamento | null>(null);
  const [fotos, setFotos] = useState<Foto[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [erro, setErro] = useState("");

  const carregarDados = async () => {
    if (!id) return;
    setLoading(true);
    try {
      const [ag, ft] = await Promise.all([
        agenciamentoService.buscarPorId(parseInt(id)),
        fotoService.listarPorAgenciamento(parseInt(id)),
      ]);
      setImovel(ag);
      setFotos(ft);
    } catch {
      setErro("Erro ao carregar dados");
    }
    setLoading(false);
  };

  useEffect(() => {
    if (!authService.isLoggedIn()) { navigate("/admin/login"); return; }
    carregarDados();
  }, [id]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || !id) return;

    setUploading(true);
    setErro("");

    for (let i = 0; i < files.length; i++) {
      try {
        await fotoService.upload(parseInt(id), files[i]);
      } catch {
        setErro(`Erro ao enviar ${files[i].name}`);
      }
    }

    setUploading(false);
    if (fileRef.current) fileRef.current.value = "";
    carregarDados();
  };

  const handleDeletar = async (fotoId: number, nome: string) => {
    if (!confirm(`Remover foto "${nome}"?`)) return;
    try {
      await fotoService.deletar(fotoId);
      carregarDados();
    } catch {
      setErro("Erro ao remover foto");
    }
  };

  const handleDefinirCapa = async (fotoId: number) => {
    if (!id) return;
    try {
      await fotoService.definirCapa(parseInt(id), fotoId);
      carregarDados();
    } catch {
      setErro("Erro ao definir a foto de capa");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-ink flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ink">
      {/* Header */}
      <header className="bg-panel border-b border-white/[0.06] px-4 sm:px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-2 sm:gap-4">
          <Link to="/admin" className="no-underline flex items-center">
            <Logo size={30} comTexto={false} />
          </Link>
          <span className="text-xs text-white/50 uppercase tracking-wider bg-panel-2 px-2 py-1 rounded-sm">Admin</span>
        </div>
        <Link to="/admin" className="text-sm text-white/50 no-underline hover:text-gold">← Voltar</Link>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* Título */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight">Fotos do imóvel</h1>
          {imovel && (
            <p className="text-sm text-white/50 mt-1">
              {imovel.codigoAgs} — {imovel.titulo}
            </p>
          )}
        </div>

        {erro && <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-sm text-red-400 text-sm">{erro}</div>}

        {/* Upload */}
        <div className="bg-panel rounded-lg border border-white/[0.06] shadow-sm p-5 sm:p-8 mb-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gold mb-4">Enviar novas fotos</h2>
          <p className="text-sm text-white/50 mb-4">Formatos aceitos: JPEG, PNG, WebP. Selecione uma ou várias fotos de uma vez.</p>

          <div className="flex items-center gap-4">
            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              onChange={handleUpload}
              className="hidden"
              id="foto-upload"
            />
            <label
              htmlFor="foto-upload"
              className={`px-6 py-3 text-sm font-semibold rounded-sm cursor-pointer transition-all ${
                uploading
                  ? "bg-white/10 text-white/50 cursor-not-allowed"
                  : "bg-gold text-ink hover:bg-gold-600"
              }`}
            >
              {uploading ? "Enviando..." : "Selecionar fotos"}
            </label>
            {uploading && (
              <div className="w-5 h-5 border-2 border-gold border-t-transparent rounded-full animate-spin" />
            )}
          </div>
        </div>

        {/* Fotos existentes */}
        <div className="bg-panel rounded-lg border border-white/[0.06] shadow-sm p-5 sm:p-8">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gold mb-1">
            Fotos cadastradas ({fotos.length})
          </h2>
          <p className="text-xs text-white/50 mb-4">A foto de <b>capa</b> (★) é a que aparece no card do catálogo e no slideshow da capa.</p>

          {fotos.length === 0 ? (
            <div className="text-center py-12">
              <span className="text-4xl block mb-3">📷</span>
              <p className="text-white/50">Nenhuma foto cadastrada</p>
              <p className="text-xs text-white/35 mt-1">Use o botão acima para enviar</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {fotos.map((foto, i) => (
                <div key={foto.id} className={`relative group rounded-sm overflow-hidden border ${foto.principal ? "border-gold ring-2 ring-gold" : "border-white/[0.06]"}`}>
                  <img
                    src={fotoService.getUrlImagem(foto.nomeArmazenado)}
                    alt={foto.nomeArquivo}
                    className="w-full h-40 object-cover"
                  />
                  {/* Overlay (no desktop aparece no hover; no mobile os botões ficam sempre visíveis) */}
                  <div className="absolute inset-0 sm:bg-black/0 sm:group-hover:bg-black/40 transition-all flex flex-col items-center justify-center gap-1.5 p-2">
                    {!foto.principal && (
                      <button
                        onClick={() => handleDefinirCapa(foto.id)}
                        className="opacity-100 sm:opacity-0 sm:group-hover:opacity-100 px-3 py-1.5 bg-black/75 backdrop-blur-sm text-white text-[.7rem] font-semibold rounded-sm border border-solid border-white/20 cursor-pointer transition-all hover:bg-gold hover:text-ink hover:border-gold shadow-sm"
                      >
                        Tornar capa
                      </button>
                    )}
                    <button
                      onClick={() => handleDeletar(foto.id, foto.nomeArquivo)}
                      className="opacity-100 sm:opacity-0 sm:group-hover:opacity-100 px-3 py-1.5 bg-red-500 text-white text-[.7rem] font-semibold rounded-sm border-none cursor-pointer transition-all hover:bg-red-600 shadow-sm"
                    >
                      Remover
                    </button>
                  </div>
                  {/* Badge: capa ou posição */}
                  <div className="absolute top-2 left-2">
                    {foto.principal ? (
                      <span className="px-2 py-1 bg-gold text-ink text-[.65rem] font-semibold rounded-sm">★ Capa</span>
                    ) : (
                      <span className="px-2 py-1 bg-black/50 text-white text-[.65rem] rounded-sm">{i + 1}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Link pra editar dados */}
        {imovel && (
          <div className="mt-6 flex gap-4">
            <Link
              to={`/admin/editar/${imovel.id}`}
              className="text-sm text-gold no-underline hover:underline"
            >
              Editar dados do imóvel →
            </Link>
            <Link
              to={`/imovel/${imovel.id}`}
              className="text-sm text-white/50 no-underline hover:underline"
            >
              Ver no site →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
