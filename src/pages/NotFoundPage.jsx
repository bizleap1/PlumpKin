import Container from '../components/common/Container';
import Button from '../components/common/Button';
import Mascot from '../components/common/Mascot';

export default function NotFoundPage() {
  return (
    <div className="py-16 sm:py-24 bg-warm-cream">
      <Container>
        <div className="mx-auto max-w-lg text-center space-y-5">
          <div className="flex justify-center">
            <Mascot
              pose="shampoo"
              className="w-40 h-auto"
              label="Curious PlumpKin mascot with bubbles"
            />
          </div>
          <p className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-warm-pumpkin">
            404 — Page Not Found
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-warm-cocoa">
            Oops! A little wrong turn.
          </h1>
          <p className="font-sans text-base text-warm-cocoa/80">
            The page you’re looking for isn’t here right now. Let’s head back to gentle daily
            skincare essentials.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Button to="/" variant="primary">
              Back to Home
            </Button>
            <Button to="/shop" variant="secondary">
              Shop All
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
