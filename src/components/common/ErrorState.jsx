import Button from './Button';

export default function ErrorState({
  title = 'Something didn’t load as expected',
  description = 'Please try again or return to the PlumpKin storefront.',
  onRetry,
}) {
  return (
    <div className="py-14 px-6 text-center max-w-md mx-auto rounded-card border border-soft-apricot bg-peach-tint">
      <h3 className="font-display text-xl font-bold text-warm-cocoa">{title}</h3>
      <p className="mt-2 font-sans text-sm text-warm-cocoa/85">{description}</p>
      <div className="mt-5 flex justify-center gap-3">
        {onRetry && (
          <Button onClick={onRetry} variant="primary" size="sm">
            Try Again
          </Button>
        )}
        <Button to="/" variant="secondary" size="sm">
          Back Home
        </Button>
      </div>
    </div>
  );
}
