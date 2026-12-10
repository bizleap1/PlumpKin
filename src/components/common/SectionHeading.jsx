export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-2xl ${alignClass} ${className}`}>
      {eyebrow && (
        <p className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-natural-green mb-2.5">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display font-semibold text-warm-cocoa">{title}</h2>
      {subtitle && (
        <p className="mt-3 font-sans text-base sm:text-[17px] font-normal text-warm-cocoa/80 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
