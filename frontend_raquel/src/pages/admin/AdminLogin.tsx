import Logo from "../../components/Logo";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authService } from "../../services/api";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro("");
    setLoading(true);
    try {
      await authService.login(email, senha);
      navigate("/admin");
    } catch {
      setErro("Email ou senha inválidos");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ink flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold tracking-tight" aria-label="Raquel Marinho Imóveis">
            <span className="flex justify-center"><Logo size={56} /></span>
          </h1>
          <p className="text-sm text-white/50 mt-2">Painel administrativo</p>
        </div>

        <div className="bg-panel rounded-lg border border-white/[0.06] shadow-sm p-8">
          <h2 className="text-lg font-semibold mb-6">Entrar</h2>

          {erro && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-sm text-red-400 text-sm">
              {erro}
            </div>
          )}

          <div className="flex flex-col gap-4">
            <div>
              <label className="block text-xs text-white/60 uppercase tracking-wider mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="raquel@raquelimoveis.com.br"
                className="w-full px-4 py-3 bg-panel-2 border border-white/20 rounded-sm text-sm text-white placeholder:text-white/50 focus:outline-none focus:bg-panel focus:border-gold focus:ring-2 focus:ring-gold/10 transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs text-white/60 uppercase tracking-wider mb-2">Senha</label>
              <input
                type="password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-panel-2 border border-white/20 rounded-sm text-sm text-white placeholder:text-white/50 focus:outline-none focus:bg-panel focus:border-gold focus:ring-2 focus:ring-gold/10 transition-colors"
              />
            </div>
            <button
              onClick={handleLogin}
              disabled={loading || !email || !senha}
              className="w-full py-3 bg-gold text-ink text-sm font-semibold rounded-sm cursor-pointer transition-all hover:bg-gold-600 disabled:opacity-40 disabled:cursor-not-allowed mt-2"
            >
              {loading ? "Entrando..." : "Entrar"}
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-white/35 mt-6">
          Desenvolvido por Stenix
        </p>
      </div>
    </div>
  );
}
