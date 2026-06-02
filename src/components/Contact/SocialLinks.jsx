export default function SocialLinks({ links }) {
  return (
    <div className="flex gap-6">
      {links.map((link) => (
        <a
          key={link.name}
          className="w-12 h-12 flex items-center justify-center border border-outline-variant rounded-full text-on-surface hover:bg-fox-orange hover:border-fox-orange transition-all duration-300"
          href={link.href}
          aria-label={link.name}
        >
          <img alt={link.name} className="w-6 h-6 invert" src={link.iconSrc} />
        </a>
      ))}
    </div>
  )
}
