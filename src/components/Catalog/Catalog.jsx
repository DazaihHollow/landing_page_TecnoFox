import ProductCard from './ProductCard'
import { PRODUCTS } from './Catalog.data'

export default function Catalog() {
  return (
    <section className="py-24" id="catalogo">
      <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Productos Populares</h2>
          <p className="text-text-muted max-w-2xl mx-auto">
            Selección exclusiva de hardware de alto rendimiento para potenciar tu productividad y
            experiencia de juego.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
