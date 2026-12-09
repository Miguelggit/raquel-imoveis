import { useState, useEffect } from "react";
import { agenciamentoService, fotoService } from "../services/api";

const FALLBACK = [
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80",
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [slides, setSlides] = useState<string[]>([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        // Busca o catálogo e seleciona os imóveis marcados como "slideshow" pela cliente
        const page = await agenciamentoService.listar({ size: 200, sort: "criadoEM,desc" });

        // Curadoria da cliente: somente os imóveis marcados para o slideshow no painel.
        const selecionados = page.content.filter((im) => im.slideshow);

        const urls: string[] = [];
        for (const im of selecionados) {
          try {
            const f = await fotoService.listarPorAgenciamento(im.id);
            // Usa a foto de capa escolhida pela cliente; se não houver, a primeira
            const capa = f.find((x) => x.principal) ?? f[0];
            if (capa) urls.push(fotoService.getUrlImagem(capa.nomeArmazenado));
          } catch {}
        }
        setSlides(urls.length > 0 ? urls : FALLBACK);
      } catch { setSlides(FALLBACK); }
      setCarregando(false);
    })();
  }, []);

  useEffect(() => {
    if (slides.length <= 1) return;
    const t = setInterval(() => setCurrent((p) => (p + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [slides]);

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {carregando && (
        <div className="hidden lg:flex absolute inset-0 bg-black items-center justify-center z-20">
          <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {/* Mobile/tablet: apenas a foto da Raquel como capa */}
      <div className="lg:hidden absolute inset-0 z-[4]">
        <img
          src="/images/foto_1.jpg"
          alt="Raquel Marinho, corretora de imóveis"
          className="w-full h-full object-cover object-center select-none"
          draggable={false}
        />
        {/* Sombra suave: só escurece a base para garantir leitura do texto */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
      </div>

      {/* Desktop: slideshow dos imóveis em destaque */}
      {slides.map((img, i) => (
        <div key={i} className={`hidden lg:block absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${i === current ? "opacity-100" : "opacity-0"}`} style={{ backgroundImage: `url(${img})` }}>
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
        </div>
      ))}

      {/* Retrato da Raquel — ancorado à direita, dissolvido no cenário */}
      <div className="hidden lg:block absolute right-0 bottom-0 top-0 z-[5] pointer-events-none">
        <img
          src="/images/foto_1.jpg"
          alt="Raquel Marinho, corretora de imóveis"
          className="h-full w-auto object-cover object-bottom select-none"
          draggable={false}
          style={{
            WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 42%)",
            maskImage: "linear-gradient(to right, transparent 0%, black 42%)",
          }}
        />
      </div>

      {/* Escurecimento à esquerda para legibilidade do texto */}
      <div className="hidden lg:block absolute inset-0 z-[6] bg-gradient-to-r from-black/80 via-black/45 to-transparent pointer-events-none" />

      <div className="absolute inset-0 z-10 flex flex-col justify-end px-[6vw] pb-[9vh] max-w-[800px]">
        {/* Eyebrow: escondido no mobile */}
        <div className="hidden lg:flex items-center gap-3 mb-4">
          <span className="block w-8 h-[1.5px] bg-gold" />
          <span className="text-[.72rem] font-medium uppercase tracking-[.14em] text-gold">Caxias do Sul e região</span>
        </div>
        <h1 className="text-xl lg:text-[clamp(2.5rem,5.5vw,4.5rem)] font-bold leading-snug lg:leading-[1.15] tracking-tight text-white max-w-[650px]">
          Encontre o imóvel dos seus <em className="not-italic text-gold">sonhos</em>
        </h1>
        <p className="mt-2.5 lg:mt-5 text-xs lg:text-base text-white/55 lg:text-white/70 max-w-[420px] leading-relaxed">
          Agenciamentos selecionados com a curadoria de quem entende o mercado imobiliário da Serra Gaúcha.
        </p>
        {/* Botões: escondidos no mobile */}
        <div className="hidden lg:flex gap-4 mt-10 flex-wrap">
          <a href="#catalogo" className="px-8 py-3.5 bg-gold text-ink no-underline text-sm font-semibold uppercase tracking-wide rounded-sm transition-all hover:bg-gold-600 hover:-translate-y-0.5">Ver imóveis</a>
          <a href="https://wa.me/5554996582058?text=Olá Raquel! Vi seu site e gostaria de conversar." target="_blank" rel="noopener noreferrer" className="px-8 py-3.5 bg-transparent text-white no-underline text-sm font-medium uppercase tracking-wide rounded-sm border-[1.5px] border-white/50 transition-all hover:bg-white/10">Fale conosco</a>
        </div>
      </div>

      {slides.length > 1 && (
        <div className="hidden lg:flex absolute bottom-[3vh] left-1/2 -translate-x-1/2 z-10 gap-2">
          {slides.map((_, i) => (<button key={i} onClick={() => setCurrent(i)} className={`h-[2px] rounded-none border-none cursor-pointer transition-all ${i === current ? "w-12 bg-gold" : "w-7 bg-white/35 hover:bg-white/50"}`} />))}
        </div>
      )}
      <div className="hidden lg:block absolute bottom-[3.5vh] right-[6vw] z-10 text-xs tracking-wider text-white/50">
        <b className="text-gold font-semibold">{String(current + 1).padStart(2, "0")}</b> / {String(slides.length).padStart(2, "0")}
      </div>
    </section>
  );
}
