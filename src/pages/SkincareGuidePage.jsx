import { Link } from 'react-router-dom';
import Container from '../components/common/Container';
import GuideScene, { GUIDE_ARTICLE_META } from '../components/guide/GuideScene';
import { contentService } from '../services/productService';

export default function SkincareGuidePage() {
  const articles = contentService.getArticles();

  return (
    <div className="bg-oat-tint">
      <section className="border-b border-warm-cocoa/10 bg-warm-cream py-12 sm:py-16">
        <Container>
          <div className="max-w-2xl space-y-3.5">
            <p className="font-sans text-[13px] font-medium uppercase tracking-[1.5px] text-warm-cocoa/75">
              Skincare Guide
            </p>
            <h1
              style={{ fontSize: 'clamp(2rem, 1.5rem + 1.5vw, 3rem)' }}
              className="font-display font-semibold leading-[1.15] tracking-[-0.015em] text-warm-cocoa"
            >
              Gentle notes for everyday care.
            </h1>
            <p className="font-sans text-[15px] sm:text-[16px] font-normal leading-relaxed text-warm-cocoa/85">
              Practical, comforting guides designed to help parents keep bath time, moisturising,
              and daily skin routines calm and joyful.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
            {articles.map((article, idx) => {
              const meta = GUIDE_ARTICLE_META[article.id] || {
                title: article.title,
                sceneKey: idx === 1 ? 'bath' : idx === 2 ? 'moisturising' : 'essentials',
              };
              const articlePath = `/skincare-guide/${article.slug}`;

              return (
                <article key={article.id} className="h-full">
                  <Link
                    to={articlePath}
                    className="group flex h-full flex-col rounded-[16px] border border-warm-cocoa/12 bg-warm-cream p-3 shadow-[0_8px_24px_-20px_rgba(74,50,34,0.22)] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-warm-cocoa/22 hover:shadow-[0_18px_36px_-22px_rgba(74,50,34,0.28)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-warm-cocoa focus-visible:outline-offset-4 motion-reduce:transform-none sm:p-3.5"
                  >
                    <GuideScene sceneKey={meta.sceneKey} />

                    <div className="flex flex-col items-start px-1.5 pb-1 pt-3.5">
                      <h2
                        style={{ fontSize: 'clamp(1.25rem, 1.21rem + 0.14vw, 1.375rem)' }}
                        className="w-full font-display font-semibold leading-[1.4] tracking-[-0.01em] text-warm-cocoa md:min-h-[2.8em]"
                      >
                        {meta.title}
                      </h2>

                      <span className="relative mt-2 inline-block font-sans text-[15px] sm:text-[16px] font-medium leading-[1.4] text-warm-cocoa transition-colors duration-300 group-hover:text-warm-pumpkin after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-warm-pumpkin after:transition-transform after:duration-300 after:content-[''] group-hover:after:scale-x-100 motion-reduce:after:transition-none">
                        Read More
                      </span>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </Container>
      </section>
    </div>
  );
}
