import Container from '../components/common/Container';
import Button from '../components/common/Button';

export default function PolicyPage({ title, summary, sections = [] }) {
  return (
    <div className="py-12 sm:py-16 bg-warm-cream">
      <Container>
        <div className="mx-auto max-w-3xl space-y-8">
          <div className="border-b border-warm-cocoa/15 pb-6 space-y-3">
            <p className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-natural-green">
              Prototype Policy Placeholder
            </p>
            <h1 className="font-display font-bold text-warm-cocoa">{title}</h1>
            <p className="font-sans text-base text-warm-cocoa/80">{summary}</p>
          </div>

          <div className="space-y-6">
            {sections.map((section, idx) => (
              <section key={idx} className="space-y-2">
                <h2 className="font-display text-xl font-bold text-warm-cocoa">
                  {section.heading}
                </h2>
                <p className="font-sans text-base leading-relaxed text-warm-cocoa/85">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <Button to="/" variant="secondary" size="sm">
            Return Home
          </Button>
        </div>
      </Container>
    </div>
  );
}
