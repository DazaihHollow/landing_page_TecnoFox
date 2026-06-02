import { HERO_CONTENT } from './Hero.data'

export default function Hero() {
  const { badge, title, titleHighlight, titleEnd, description, image } = HERO_CONTENT

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-40 overflow-hidden" id="inicio">
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/30 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-fox-orange/20 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/3 w-[300px] h-[300px] bg-secondary/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop relative z-10 flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/2 text-center md:text-left animate-fade-in-up">
          <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 text-primary text-xs font-bold tracking-widest mb-6 bg-primary/10 uppercase">
            {badge}
          </span>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
            {title}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-fox-orange">
              {titleHighlight}
            </span>
            {titleEnd}
          </h1>

          <p className="text-text-muted mb-10 text-base md:text-lg max-w-lg mx-auto md:mx-0">
            {description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a
              className="bg-fox-orange text-white h-touch px-10 flex items-center justify-center font-bold text-lg rounded-md orange-glow transition-all hover:scale-105 active:scale-95"
              href="#catalogo"
            >
              Ver Catálogo
            </a>
            <a
              className="border-2 border-primary text-primary h-touch px-10 flex items-center justify-center font-bold text-lg rounded-md transition-all hover:bg-primary/10"
              href="#nosotros"
            >
              Conócenos
            </a>
          </div>
        </div>

        <div className="md:w-1/2 relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="absolute inset-0 bg-primary/20 rounded-xl blur-3xl scale-90" />
          <img
            alt={image.alt}
            className="relative z-10 w-full h-auto rounded-xl border border-outline-variant shadow-2xl transform md:rotate-2 hover:rotate-0 transition-transform duration-700"
            src={image.src}
          />
        </div>
      </div>
    </section>
  )
}
