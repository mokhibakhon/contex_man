import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Accordion } from '@/components/ui/Accordion';

export const metadata: Metadata = {
  title: 'Residency'
};

const faqItems = [
  {
    title: 'How long is the residency?',
    content: 'The residency runs for 12 weeks with hybrid participation options.'
  },
  {
    title: 'What support do residents receive?',
    content: 'Teams receive mentorship, compute access, policy guidance, and investor introductions.'
  },
  {
    title: 'Is there a participation fee?',
    content: 'No, the residency is sponsored by AICA partners.'
  }
];

export default function ResidencyPage() {
  return (
    <div className="bg-surface">
      <section className="bg-white py-16">
        <div className="container-base grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="section-kicker">Startup Residency</p>
            <h1 className="section-title">Accelerate your AI venture</h1>
            <p className="mt-4 text-sm text-slate-600">
              AICA Residency is a 12-week accelerator for AI startups and research spinouts focused on regional challenges.
            </p>
            <div className="mt-6 flex gap-3">
              <Button href="/residency/apply">Apply now</Button>
              <Button href="#faq" variant="secondary">
                View FAQ
              </Button>
            </div>
          </div>
          <div className="card">
            <h3 className="text-lg font-semibold text-ink">Who it’s for</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li>• AI startups with MVPs and early traction</li>
              <li>• University spinouts ready to commercialize</li>
              <li>• Corporate innovation teams launching new products</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-base">
          <h2 className="section-title">Benefits</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {['Dedicated mentors', 'Compute credits', 'Investor demo day'].map((item) => (
              <div key={item} className="card">
                <h3 className="text-lg font-semibold text-ink">{item}</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Tailored support designed to help you scale responsibly.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-base">
          <h2 className="section-title">Process</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-4">
            {['Apply', 'Interview', 'Onboard', 'Demo Day'].map((step, index) => (
              <div key={step} className="rounded-xl border border-border bg-surface px-5 py-6">
                <p className="text-xs uppercase text-slate-500">Step {index + 1}</p>
                <h3 className="mt-2 text-lg font-semibold text-ink">{step}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-base grid gap-6 md:grid-cols-3">
          {['“AICA accelerated our policy access and go-to-market plan.”', '“The residency gave us mentors we could not access otherwise.”', '“We gained trusted partnerships across borders.”'].map(
            (quote, index) => (
              <div key={quote} className="card">
                <p className="text-sm text-slate-600">{quote}</p>
                <p className="mt-4 text-xs font-semibold text-slate-500">Resident {index + 1}</p>
              </div>
            )
          )}
        </div>
      </section>

      <section id="faq" className="bg-white py-16">
        <div className="container-base">
          <h2 className="section-title">FAQ</h2>
          <div className="mt-6 max-w-2xl">
            <Accordion items={faqItems} />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-base">
          <div className="rounded-2xl bg-navy px-8 py-10 text-white shadow-soft">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h2 className="text-3xl font-semibold">Ready to join the residency?</h2>
                <p className="mt-2 text-sm text-slate-200">Applications are reviewed on a rolling basis.</p>
              </div>
              <Link href="/residency/apply" className="btn btn-primary">
                Apply now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
