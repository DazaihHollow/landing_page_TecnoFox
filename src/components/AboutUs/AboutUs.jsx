import BenefitCard from './BenefitCard'
import { BENEFITS } from './AboutUs.data'

export default function AboutUs() {
  return (
    <section className="py-24 bg-surface-container-low" id="nosotros">
      <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">¿Por qué TecnoFox?</h2>
          <div className="w-24 h-1 bg-fox-orange mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BENEFITS.map((benefit) => (
            <BenefitCard key={benefit.title} benefit={benefit} />
          ))}
        </div>
      </div>
    </section>
  )
}
