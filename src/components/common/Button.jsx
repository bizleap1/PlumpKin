import { Link } from 'react-router-dom';

const VARIANT_CLASSES = {
  // Primary CTA: Natural Green with Warm Cream text (6.07:1 accessible contrast)
  primary:
    'bg-natural-green text-warm-cream border border-natural-green hover:bg-natural-greenDark focus-visible:ring-2 focus-visible:ring-natural-green/40',
  cocoa:
    'bg-warm-cocoa text-warm-cream border border-warm-cocoa hover:bg-warm-cocoaDeep focus-visible:ring-2 focus-visible:ring-warm-cocoa/35',
  pumpkin:
    'bg-warm-pumpkin text-warm-cocoa border border-warm-pumpkin hover:bg-soft-apricot hover:border-soft-apricot',
  secondary:
    'bg-transparent text-warm-cocoa border border-warm-cocoa hover:bg-warm-cocoa hover:text-warm-cream',
  cream:
    'bg-warm-cream text-warm-cocoa border border-oat-foam hover:bg-oat-foam',
  ghost:
    'bg-transparent text-warm-cocoa border border-transparent hover:bg-oat-foam/60',
};

const SIZE_CLASSES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-[15px]',
  lg: 'px-7 py-3.5 text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  type = 'button',
  disabled = false,
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 font-sans font-semibold rounded-btn transition-all duration-brand cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary
  } ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} disabled={disabled} className={classes} {...props}>
      {children}
    </button>
  );
}
