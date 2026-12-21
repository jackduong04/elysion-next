// Types
import type { PageGuide } from '../../data/pages-content/guides';

// Components
import { LpFaq } from '../lp/LpFaq';

export function GuideSection({ guide }: { guide: PageGuide }) {
  const { eyebrow, title, intro, items, faq } = guide;

  return (
    <>
      <section id="guide" className="relative scroll-mt-24 bg-elysion-cream py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <div className="self-start lg:sticky lg:top-32">
            <p className="text-base font-medium uppercase tracking-[0.3em] text-elysion-olive">
              {eyebrow}
            </p>
            <h2 className="mt-4 text-balance text-3xl font-semibold text-elysion-forest sm:text-4xl">
              {title}
            </h2>
            <p className="mt-6 text-base leading-relaxed text-elysion-forest/80">
              {intro}
            </p>
          </div>
          <div className="divide-y divide-elysion-sand border-y border-elysion-sand">
            {items.map((item) => (
              <div key={item.title} className="py-8">
                <h3 className="text-xl font-semibold text-elysion-forest">
                  {item.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-elysion-forest/80">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {faq && (
        <LpFaq
          content={{ eyebrow: 'FAQ', title: 'Common questions', items: faq }}
        />
      )}
    </>
  );
}
