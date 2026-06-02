import { FOOTER_COLUMNS, FOOTER_LOGO, FOOTER_DESCRIPTION, PAYMENT_METHODS, COPYRIGHT } from './Footer.data'

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant py-16">
      <div className="max-w-max-width mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <a className="flex items-center gap-2 mb-6" href="#">
            <img alt={FOOTER_LOGO.alt} className="h-10" src={FOOTER_LOGO.src} />
            <span className="text-2xl font-bold text-primary">TecnoFox</span>
          </a>
          <p className="text-text-muted text-sm max-w-xs">{FOOTER_DESCRIPTION}</p>
        </div>

        <div className="grid grid-cols-2 gap-8">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col gap-4">
              <h5 className="text-white font-bold uppercase text-xs tracking-widest">{col.title}</h5>
              {col.links.map((link) => (
                <a
                  key={link.label}
                  className="text-text-muted hover:text-on-surface transition-colors text-sm"
                  href={link.href}
                >
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div className="flex flex-col items-start md:items-end justify-center">
          <p className="text-text-muted text-sm mb-4 text-right">{COPYRIGHT}</p>
          <div className="flex gap-3">
            {PAYMENT_METHODS.map((method) => (
              <div
                key={method}
                className="w-10 h-8 bg-surface border border-outline-variant rounded flex items-center justify-center text-[10px] text-text-muted font-bold"
              >
                {method}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
