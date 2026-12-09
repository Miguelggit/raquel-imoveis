import { useState, useEffect} from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import SellPropertyModal from "./SellPropertyModal";
import { authService } from "../services/api";
import Logo from "./Logo";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sellOpen, setSellOpen] = useState(false);
  const [busca, setBusca] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Só aparece para quem está logada (a Raquel). Reavalia a cada troca de página.
  const logada = authService.isLoggedIn();

  // Transparente apenas no topo da home (sobre o Hero) e com menu fechado
  const transparent = location.pathname === "/" && !scrolled && !menuOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const irParaCatalogo = (e: React.MouseEvent) => {
    e.preventDefault(); setMenuOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" }), 300);
    } else { document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" }); }
  };

  const handleBuscaChange = (value: string) => {
    setBusca(value);
    if (location.pathname === "/") {
      const p = new URLSearchParams();
      if (value.trim()) p.set("busca", value.trim());
      navigate(`/?${p}`, { replace: true });
    }
  };

  const handleBuscaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (busca.trim()) { navigate(`/?busca=${encodeURIComponent(busca.trim())}`); setBusca(""); setMenuOpen(false); }
  };

  const navLink = transparent
    ? "text-white/85 hover:text-white"
    : "text-white/60 hover:text-gold";

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 h-[68px] flex items-center justify-between px-4 sm:px-[6vw] transition-all duration-300 ${
          transparent
            ? "bg-transparent border-b border-transparent"
            : "bg-ink/90 backdrop-blur-md border-b border-gold/15 shadow-[0_2px_20px_rgba(0,0,0,0.6)]"
        }`}
      >
        {/* Logo / marca RM */}
        <Link to="/" className="no-underline transition-transform hover:scale-[1.02]">
          <Logo size={38} />
        </Link>

        <ul className="hidden md:flex items-center gap-8 list-none">
          <li><a href="#catalogo" onClick={irParaCatalogo} className={`text-xs font-medium uppercase tracking-wider no-underline transition-colors cursor-pointer ${navLink}`}>Imóveis</a></li>
          <li><Link to="/sobre" className={`text-xs font-medium uppercase tracking-wider no-underline transition-colors ${navLink}`}>Sobre</Link></li>
          <li><button onClick={() => setSellOpen(true)} className={`text-xs font-medium uppercase tracking-wider bg-transparent border-none cursor-pointer transition-colors ${navLink}`}>Venda seu imóvel</button></li>
        </ul>

        <div className="hidden md:flex items-center gap-4">
          {location.pathname === "/" && (
            <form onSubmit={handleBuscaSubmit} className="relative">
              <input type="text" value={busca} onChange={(e) => handleBuscaChange(e.target.value)} placeholder="Buscar imóvel..."
                className={`w-44 px-3 py-1.5 text-sm rounded-lg outline-none transition-all focus:w-56 ${
                  transparent
                    ? "border border-white/40 bg-white/10 text-white placeholder-white/60 backdrop-blur-sm focus:border-white focus:bg-white/20"
                    : "border border-white/10 bg-panel-2 text-white placeholder-white/30 focus:border-gold focus:bg-panel"
                }`} />
            </form>
          )}
          <a href="https://wa.me/5554996582058?text=Olá!" target="_blank" rel="noopener noreferrer"
            className={`text-xs font-semibold uppercase tracking-wide px-5 py-2 rounded-lg border-[1.5px] transition-all cursor-pointer no-underline ${
              transparent
                ? "border-white/70 text-white hover:bg-gold hover:border-gold hover:text-ink"
                : "border-gold text-gold hover:bg-gold hover:text-ink"
            }`}>Contato</a>
          {logada && (
            <Link to="/admin"
              className={`text-xs font-semibold uppercase tracking-wide px-4 py-2 rounded-lg transition-all no-underline ${
                transparent
                  ? "bg-white/15 text-white border border-white/40 hover:bg-white/25"
                  : "bg-gold/10 text-gold hover:bg-gold hover:text-ink"
              }`}>Painel</Link>
          )}
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className={`md:hidden flex flex-col gap-1.5 bg-transparent border-none cursor-pointer p-2 ${transparent ? "[&>span]:bg-white" : "[&>span]:bg-gold"}`}>
          <span className="block w-6 h-0.5 transition-all" /><span className="block w-6 h-0.5 transition-all" /><span className="block w-4 h-0.5 transition-all" />
        </button>

        {menuOpen && (
          <div className="absolute top-[68px] left-0 right-0 bg-ink border-b border-gold/15 shadow-lg p-6 flex flex-col gap-4 md:hidden">
            <a href="#catalogo" onClick={irParaCatalogo} className="text-sm font-medium text-white/80 no-underline hover:text-gold cursor-pointer">Imóveis</a>
            <Link to="/sobre" onClick={() => setMenuOpen(false)} className="text-sm font-medium text-white/80 no-underline hover:text-gold">Sobre</Link>
            <button onClick={() => { setSellOpen(true); setMenuOpen(false); }} className="text-left text-sm font-medium text-gold bg-transparent border-none cursor-pointer p-0">Venda seu imóvel</button>
            <a href="https://wa.me/5554996582058" target="_blank" rel="noopener noreferrer" className="text-center text-sm font-semibold uppercase tracking-wide px-5 py-2.5 bg-[#25D366] text-white rounded-sm no-underline">WhatsApp</a>
            {logada && (
              <Link to="/admin" onClick={() => setMenuOpen(false)} className="text-center text-sm font-semibold uppercase tracking-wide px-5 py-2.5 bg-gold text-ink rounded-sm no-underline">Painel administrativo</Link>
            )}
          </div>
        )}
      </nav>
      <SellPropertyModal aberto={sellOpen} onFechar={() => setSellOpen(false)} />
    </>
  );
}
