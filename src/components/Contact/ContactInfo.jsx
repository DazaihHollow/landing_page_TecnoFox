export default function ContactInfo({ info }) {
  const Wrapper = info.href ? 'a' : 'div'
  const wrapperProps = info.href ? { href: info.href } : {}

  return (
    <Wrapper className="flex items-start gap-4 group" {...wrapperProps}>
      <div className={`p-3 ${info.bgClass} rounded-lg shrink-0`}>
        <svg className={`w-6 h-6 ${info.iconClass}`} fill="currentColor" viewBox="0 0 24 24">
          <path d={info.icon} />
        </svg>
      </div>
      <div>
        <h4 className="text-white font-bold mb-1">{info.label}</h4>
        <p className="text-text-muted text-base">{info.value}</p>
      </div>
    </Wrapper>
  )
}
