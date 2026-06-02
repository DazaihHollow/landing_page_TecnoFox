import { CONTACT_INFO, SOCIAL_LINKS, WHATSAPP } from './Contact.data'
import ContactInfo from './ContactInfo'
import SocialLinks from './SocialLinks'
import WhatsAppCTA from './WhatsAppCTA'

export default function Contact() {
  return (
    <section className="py-24 relative overflow-hidden" id="contacto">
      <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">Contáctanos</h2>

          <div className="space-y-8">
            {CONTACT_INFO.map((info) => (
              <ContactInfo key={info.label} info={info} />
            ))}
          </div>

          <div className="mt-12">
            <SocialLinks links={SOCIAL_LINKS} />
          </div>
        </div>

        <WhatsAppCTA whatsapp={WHATSAPP} />
      </div>
    </section>
  )
}
