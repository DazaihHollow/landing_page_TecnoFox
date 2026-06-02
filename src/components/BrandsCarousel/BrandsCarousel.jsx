import BrandLogo from './BrandLogo'
import { BRANDS } from './BrandsCarousel.data'

export default function BrandsCarousel() {
  return (
    <section className="py-20 bg-surface-container-lowest" id="marcas">
      <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white">Nuestras Marcas</h2>
          <div className="h-px flex-1 bg-outline-variant ml-8 hidden md:block opacity-20" />
        </div>

        <div className="flex overflow-x-auto md:grid md:grid-cols-4 lg:grid-cols-6 gap-gutter scrollbar-hide pb-6 md:pb-0 items-center justify-center">
          {BRANDS.map((brand) => (
            <BrandLogo key={brand.name} brand={brand} />
          ))}
        </div>
      </div>
    </section>
  )
}
