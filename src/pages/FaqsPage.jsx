import Container from '../components/common/Container';
import Accordion from '../components/common/Accordion';
import Button from '../components/common/Button';
import { contentService } from '../services/productService';

export default function FaqsPage() {
  const faqs = contentService.getFaqs();
  const items = faqs.map((f) => ({
    id: f.id,
    title: f.question,
    content: f.answer,
  }));

  return (
    <div className="py-12 sm:py-16 bg-oat-tint">
      <Container>
        <div className="mx-auto max-w-3xl">
          <p className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-natural-green mb-2">
            Frequently Asked Questions
          </p>
          <h1 className="font-display font-bold text-warm-cocoa">Answers for curious parents.</h1>
          <p className="mt-3 font-sans text-base text-warm-cocoa/80 mb-10">
            Clear, straightforward information about our prototype storefront and daily skincare
            line.
          </p>

          <div className="rounded-card bg-warm-cream p-6 sm:p-8 border border-warm-cocoa/10">
            <Accordion items={items} defaultOpenId={items[0]?.id} />
          </div>

          <div className="mt-10 rounded-card bg-oat-foam border border-warm-cocoa/10 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-bold text-warm-cocoa">
                Still have a question?
              </h2>
              <p className="font-sans text-sm text-warm-cocoa/80 mt-1">
                Reach out via our prototype contact page and we’ll be happy to help.
              </p>
            </div>
            <Button to="/contact" variant="primary" size="sm">
              Contact Us
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
