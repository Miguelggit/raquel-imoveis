import { Link } from "react-router-dom";

// Tela padrão exibida para qualquer rota inexistente (404).
export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center px-4 bg-ink">
      <div className="text-center max-w-md">
        <p className="text-[clamp(4rem,14vw,8rem)] font-bold leading-none tracking-tight text-gold">
          404
        </p>
        <h1 className="mt-2 text-xl sm:text-2xl font-semibold tracking-tight text-white">
          Página não encontrada
        </h1>
        <p className="mt-3 text-sm text-white/60 leading-relaxed">
          O endereço que você tentou acessar não existe ou foi movido. Confira o link ou volte para a página inicial.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="px-8 py-3 bg-gold text-ink no-underline text-sm font-semibold uppercase tracking-wide rounded-sm transition-all hover:bg-gold-600"
          >
            Ir para o início
          </Link>
          <Link
            to="/#catalogo"
            className="px-8 py-3 bg-transparent text-white/70 no-underline text-sm font-medium uppercase tracking-wide rounded-sm border border-white/20 transition-all hover:border-gold hover:text-gold"
          >
            Ver imóveis
          </Link>
        </div>
      </div>
    </section>
  );
}
