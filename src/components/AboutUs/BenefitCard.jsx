export default function BenefitCard({ benefit }) {
  return (
    <div
      className={`p-8 bg-surface rounded-lg border-l-4 ${benefit.borderColor} hover:bg-surface-bright transition-colors`}
    >
      <svg
        className={`w-12 h-12 mb-6 ${benefit.iconColor}`}
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d={benefit.icon} />
      </svg>
      <h3 className="text-xl font-bold text-white mb-4">{benefit.title}</h3>
      <p className="text-text-muted">{benefit.description}</p>
    </div>
  )
}
