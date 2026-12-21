// Node modules
import Link from 'next/link';

// Components
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactFormFields } from '../components/forms/ContactForm';

// SEO
import { pageMetadata, pages } from '../lib/seo';

export const metadata = pageMetadata(pages.contact);

const linkClass =
  'underline decoration-elysion-olive underline-offset-4 hover:text-elysion-olive focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-elysion-olive';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-elysion-cream pb-24 pt-32 text-elysion-ink">
      <div className="mx-auto max-w-6xl px-6">
        <Breadcrumbs page={pages.contact} />
        <div className="mt-10 grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h1 className="text-balance text-4xl font-semibold leading-tight text-elysion-forest sm:text-5xl">
              Tell us about your garden.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-elysion-forest/80">
              Call, email or fill in the form, and we will get back to you.
              Quotes are free.
            </p>

            <dl className="mt-10 divide-y divide-elysion-sand border-y border-elysion-sand">
              <div className="py-5">
                <dt className="text-sm text-elysion-forest/80">Phone</dt>
                <dd className="mt-1 text-xl font-medium text-elysion-forest">
                  <a href="tel:+642040680173" className={linkClass}>
                    020&nbsp;4068&nbsp;0173
                  </a>
                </dd>
              </div>
              <div className="py-5">
                <dt className="text-sm text-elysion-forest/80">Email</dt>
                <dd className="mt-1 text-xl font-medium text-elysion-forest">
                  <a href="mailto:jack@elysion.co.nz" className={linkClass}>
                    jack@elysion.co.nz
                  </a>
                </dd>
              </div>
              <div className="py-5">
                <dt className="text-sm text-elysion-forest/80">
                  Where we work
                </dt>
                <dd className="mt-1 text-xl font-medium text-elysion-forest">
                  Greater Auckland, New Zealand
                </dd>
              </div>
              <div className="py-5">
                <dt className="text-sm text-elysion-forest/80">Company</dt>
                <dd className="mt-1 text-xl font-medium text-elysion-forest">
                  Elysion Limited, trading as Elysion Landscaping
                </dd>
              </div>
            </dl>

            <h2 className="mt-12 text-2xl font-semibold text-elysion-forest">
              What helps us quote
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-elysion-forest/80 marker:text-elysion-olive">
              <li>Your suburb, and how we get to the garden</li>
              <li>What you would like done, and roughly how big the area is</li>
              <li>When you would like it finished</li>
              <li>Any plans you already have</li>
            </ul>
            <p className="mt-6 leading-relaxed text-elysion-forest/80">
              Not sure what you need yet? Our{' '}
              <Link href="/design" className={linkClass}>
                landscape design
              </Link>{' '}
              page explains where to start.
            </p>
          </div>

          <section
            aria-labelledby="contact-form-title"
            className="self-start rounded-2xl border border-elysion-sand p-6 sm:p-10"
          >
            <h2
              id="contact-form-title"
              className="mb-8 text-2xl font-semibold text-elysion-forest"
            >
              Get a free quote
            </h2>
            <ContactFormFields />
            <p className="mt-6 text-sm text-elysion-forest/80">
              We use your details to answer your enquiry. See our{' '}
              <Link href="/terms/privacy" className={linkClass}>
                privacy policy
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
