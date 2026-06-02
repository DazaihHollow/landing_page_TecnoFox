export default function ProductCard({ product }) {
  return (
    <div className="bg-surface rounded-lg overflow-hidden border border-outline-variant hover:border-primary transition-all duration-300 flex flex-col group shadow-lg">
      <div className="relative overflow-hidden aspect-video">
        <img
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          src={product.image}
        />
        {product.badge && (
          <div className="absolute top-3 right-3 bg-fox-orange text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {product.badge}
          </div>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-xl font-bold text-white mb-2">{product.name}</h3>
        <p className="text-text-muted text-sm mb-4 line-clamp-2">{product.description}</p>

        <div className="mt-auto flex items-center justify-between mb-5">
          <span className="text-secondary font-bold text-2xl">{product.price}</span>
        </div>

        <button className="w-full bg-fox-orange text-white py-3 rounded-md font-bold orange-glow transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 cursor-pointer">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" />
          </svg>
          Comprar
        </button>
      </div>
    </div>
  )
}
