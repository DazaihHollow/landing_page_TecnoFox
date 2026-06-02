export default function BrandLogo({ brand }) {
  return (
    <div className="min-w-[120px] flex justify-center">
      <img
        alt={brand.name}
        className="brand-logo-grayscale h-12 object-contain"
        src={brand.src}
      />
    </div>
  )
}
