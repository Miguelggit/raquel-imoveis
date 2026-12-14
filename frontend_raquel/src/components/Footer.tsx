import Logo from "./Logo";
import { Link } from "react-router-dom";import { FaInstagram } from 'react-icons/fa';

const InstagramIcon = () => <FaInstagram size={30} />;   

export default function Footer() {
  return (
    <footer className="bg-black text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div className="absolute top-[-10%] right-[-5%] w-[350px] h-[350px] rounded-full bg-gold opacity-[0.05] blur-[100px] pointer-events-none" />
      {/* Marca d'água: monograma RM grande, translúcido e cortado na borda (teste) */}
      <img
        src="/images/logo-rm.png"
        alt=""
        aria-hidden="true"
        draggable={false}
        className="absolute right-[-12%] md:right-[-4%] bottom-[-18%] w-[85%] md:w-[46%] max-w-[640px] opacity-[0.07] pointer-events-none select-none"
      />
      <div className="px-[6vw] py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <Link to="/" className="no-underline inline-block"><Logo size={48} /></Link>
            <p className="mt-4 text-sm text-white/50 leading-relaxed max-w-xs">Agenciamentos imobiliários em Caxias do Sul e região. Atendimento personalizado.</p>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[.12em] text-gold mb-5">Navegação</h4>
            <ul className="list-none flex flex-col gap-3">
              <li><a href="/" className="text-sm text-white/50 no-underline hover:text-white transition-colors">Imóveis</a></li>
              <li><Link to="/sobre" className="text-sm text-white/50 no-underline hover:text-white transition-colors">Sobre</Link></li>
              <li><a href="https://wa.me/5554996582058" target="_blank" rel="noopener noreferrer" className="text-sm text-white/50 no-underline hover:text-white transition-colors">Contato</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[.12em] text-gold mb-5">Contato</h4>
            <ul className="list-none flex flex-col gap-3">
              <li className="text-sm text-white/50">Caxias do Sul, RS</li>
              <li>
                <a href="tel:+5554996582058" className="text-sm text-white/50 no-underline hover:text-white transition-colors">(54) 9 9658-2058</a>
              </li>
              <li>
                <a href="mailto:raquelmarinhoimoveis25@gmail.com" className="text-sm text-white/50 no-underline hover:text-white transition-colors">raquelmarinhoimoveis25@gmail.com</a>
              </li>
              <li>
                <a href="https://instagram.com/raquelmarinhoimoveis" target="_blank" rel="noopener noreferrer" className="text-sm text-white/50 no-underline hover:text-white transition-colors"> <div className="flex align-center gap-2">{InstagramIcon()} raquelmarinhoimoveis</div></a>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-12 text-[.7rem] text-white/30 leading-relaxed max-w-3xl">
          As informações e os valores dos imóveis são meramente informativos, podem sofrer alterações sem aviso prévio e não constituem oferta ou proposta comercial. Consulte a corretora para condições e valores atualizados.
        </p>
        <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/30">© {new Date().getFullYear()} Raquel Imóveis. Todos os direitos reservados.</p>
          <a href="https://www.stenix.com.br" target="_blank" rel="noopener noreferrer" className="no-underline flex items-center gap-2 opacity-80 hover:opacity-100 transition-opacity">
            <span className="text-xs text-white/70">Desenvolvido por</span>
            <img src="/images/favicon-light.ico" alt="" aria-hidden="true" width={24} height={24} className="rounded-[5px] select-none" draggable={false} />
            <span className="text-[.8rem] font-semibold tracking-[.28em] text-slate-100" aria-label="Stenix">STENIX</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
