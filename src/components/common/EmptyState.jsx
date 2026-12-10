import Button from './Button';
import Mascot from './Mascot';

export default function EmptyState({
  title,
  description,
  actionLabel = 'Explore Collection',
  actionTo = '/shop',
  onAction,
  showMascot = true,
  mascotPose = 'lotion',
}) {
  return (
    <div className="py-14 px-6 text-center max-w-md mx-auto flex flex-col items-center">
      {showMascot && <Mascot pose={mascotPose} className="w-32 h-auto mb-5" />}
      <h3 className="font-display text-2xl font-bold text-warm-cocoa">{title}</h3>
      {description && (
        <p className="mt-2 font-sans text-base text-warm-cocoa/80 leading-relaxed">
          {description}
        </p>
      )}
      {(actionTo || onAction) && (
        <div className="mt-6">
          <Button to={onAction ? undefined : actionTo} onClick={onAction} variant="primary">
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
