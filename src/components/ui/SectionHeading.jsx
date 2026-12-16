export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
  children,
}) {
  const isCenter = align === 'center'

  return (
    <div
      className={`flex flex-col ${isCenter ? 'mx-auto items-center text-center' : 'items-start text-left'} ${className}`}
    >
      {eyebrow ? <p className="kicker">{eyebrow}</p> : null}
      <h2 className="mt-5 text-balance font-serif text-[1.9rem] leading-[1.12] tracking-[-0.035em] text-white sm:text-[2.45rem] lg:text-[2.75rem]">
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 max-w-[46ch] text-[14px] leading-[1.85] text-muted/75 sm:text-[14.5px] ${isCenter ? 'mx-auto' : ''}`}
        >
          {description}
        </p>
      ) : null}
      {children}
    </div>
  )
}
