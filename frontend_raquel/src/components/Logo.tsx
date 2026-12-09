interface LogoProps {
  /** Altura do monograma em px (a largura acompanha a proporção da arte). */
  size?: number;
  /** Mostra "Raquel Marinho / Imóveis" ao lado do monograma. */
  comTexto?: boolean;
  /** Tom do nome: claro (sobre fundos escuros/fotos). */
  className?: string;
}

/** Marca oficial: monograma RM dourado (public/images/logo-rm.png, gerado a partir de NEW_LOGO_RAQUEL). */
export default function Logo({ size = 36, comTexto = true, className = "" }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src="/images/logo-rm.png"
        alt="Raquel Marinho Imóveis"
        style={{ height: size, width: "auto" }}
        className="select-none drop-shadow-[0_2px_8px_rgba(230,165,50,0.25)]"
        draggable={false}
      />
      {comTexto && (
        <span className="flex flex-col leading-none border-l border-gold/30 pl-3">
          <span className="font-[family-name:var(--font-display)] text-[1.1rem] font-semibold tracking-tight text-white">
            Raquel Marinho
          </span>
          <span className="mt-1 text-[.55rem] font-semibold uppercase tracking-[.28em] text-gold">
            Imóveis
          </span>
        </span>
      )}
    </span>
  );
}
