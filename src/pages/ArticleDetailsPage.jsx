import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Container from '../components/common/Container';
import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';
import GuideScene, { GUIDE_ARTICLE_META } from '../components/guide/GuideScene';
import { contentService } from '../services/productService';

export default function ArticleDetailsPage() {
  const { slug } = useParams();
  const article = contentService.getArticleBySlug(slug);
  const allArticles = contentService.getArticles().filter((a) => a.slug !== slug);

  if (!article) {
    return (
      <Container className="py-16">
        <EmptyState
          title="Article not found"
          description="Let’s return to the Skincare Guide to browse all gentle care articles."
          actionLabel="Back to Skincare Guide"
          actionTo="/skincare-guide"
          mascotPose="lotion"
        />
      </Container>
    );
  }

  const meta = GUIDE_ARTICLE_META[article.id] || {
    title: article.title,
    sceneKey: 'essentials',
  };

  return (
    <article className="bg-warm-cream py-12 sm:py-16">
      <Container>
        <div className="mx-auto max-w-3xl">
          <Link
            to="/skincare-guide"
            className="mb-6 inline-flex items-center gap-2 font-sans text-[15px] font-medium text-warm-cocoa transition-colors duration-200 hover:text-warm-pumpkin"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Skincare Guide</span>
          </Link>

          <h1
            style={{ fontSize: 'clamp(1.875rem, 1.45rem + 1.4vw, 2.75rem)' }}
            className="font-display font-semibold leading-[1.18] tracking-[-0.015em] text-warm-cocoa"
          >
            {meta.title}
          </h1>

          <p className="mt-4 font-sans text-[16px] sm:text-[18px] font-normal leading-relaxed text-warm-cocoa/85">
            {article.excerpt}
          </p>

          <div className="group my-8">
            <GuideScene sceneKey={meta.sceneKey} aspectClass="aspect-[16/10]" />
          </div>

          <div className="space-y-8">
            {article.sections.map((section, idx) => (
              <section key={idx} className="space-y-2.5">
                <h2
                  style={{ fontSize: 'clamp(1.25rem, 1.18rem + 0.25vw, 1.5rem)' }}
                  className="font-display font-semibold leading-[1.35] text-warm-cocoa"
                >
                  {section.heading}
                </h2>
                <p className="font-sans text-[15px] sm:text-[16px] font-normal leading-relaxed text-warm-cocoa/85">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-warm-cocoa/15 pt-8">
            <p className="font-sans text-[15px] font-normal text-warm-cocoa/80">
              Ready to explore gentle everyday essentials?
            </p>
            <Button to="/shop" variant="primary" size="sm">
              Explore Collection
            </Button>
          </div>

          {allArticles.length > 0 && (
            <aside className="mt-14 border-t border-warm-cocoa/15 pt-10">
              <h3 className="mb-6 font-display text-[20px] sm:text-[22px] font-semibold text-warm-cocoa">
                More from the Skincare Guide
              </h3>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {allArticles.map((other) => {
                  const otherMeta = GUIDE_ARTICLE_META[other.id] || {
                    title: other.title,
                    sceneKey: 'essentials',
                  };
                  return (
                    <Link
                      key={other.id}
                      to={`/skincare-guide/${other.slug}`}
                      className="group flex flex-col rounded-[16px] border border-warm-cocoa/12 bg-oat-tint p-3 shadow-[0_8px_24px_-20px_rgba(74,50,34,0.18)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-warm-cocoa/22"
                    >
                      <GuideScene sceneKey={otherMeta.sceneKey} aspectClass="aspect-[16/10]" />
                      <div className="px-1.5 pb-1 pt-3.5">
                        <h4 className="font-display text-[19px] sm:text-[20px] font-semibold leading-[1.4] text-warm-cocoa">
                          {otherMeta.title}
                        </h4>
                        <span className="relative mt-2 inline-block font-sans text-[15px] font-medium text-warm-cocoa transition-colors duration-300 group-hover:text-warm-pumpkin after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-warm-pumpkin after:transition-transform after:duration-300 after:content-[''] group-hover:after:scale-x-100 motion-reduce:after:transition-none">
                          Read More
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </aside>
          )}
        </div>
      </Container>
    </article>
  );
}
