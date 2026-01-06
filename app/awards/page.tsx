import type { Metadata } from 'next';
import { Button } from '@/components/ui/Button';
import { Accordion } from '@/components/ui/Accordion';

export const metadata: Metadata = {
  title: 'AICA Awards'
};

const faqItems = [
  {
    title: 'Who can submit?',
    content: 'Startups, research labs, public sector teams, and NGOs working on AI projects in Central Asia.'
  },
  {
    title: 'What is the evaluation criteria?',
    content: 'Impact, responsible AI practices, technical excellence, and regional collaboration.'
  },
  {
    title: 'When will finalists be notified?',
    content: 'Finalists are announced six weeks before the awards ceremony.'
  }
];

export default function AwardsPage() {
  return (
    <div className="bg-surface">
      <section className="bg-white py-16">
        <div className="container-base grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="section-kicker">AICA Awards</p>
            <h1 className="section-title">Celebrating regional AI excellence</h1>
            <p className="mt-4 text-sm text-slate-600">
              The AICA Awards recognize research breakthroughs, ethical deployments, and transformative AI startups shaping the future of Central Asia.
            </p>
            <div className="mt-6 flex gap-3">
              <Button href="#submit">Submit Project</Button>
              <Button href="/contact" variant="secondary">
                Partner with us
              </Button>
            </div>
          </div>
          <div className="card">
            <h3 className="text-lg font-semibold text-ink">Awards timeline</h3>
            <ol className="mt-4 space-y-3 text-sm text-slate-600">
              <li>1. Submission window: Aug 1 - Sep 10</li>
              <li>2. Review & scoring: Sep 15 - Oct 10</li>
              <li>3. Finalists announced: Oct 20</li>
              <li>4. Ceremony: Dec 8</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-base">
          <h2 className="section-title">Categories</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {[
              'Research Breakthroughs',
              'Responsible AI',
              'Applied AI for Public Good',
              'Startup Innovation'
            ].map((item) => (
              <div key={item} className="card">
                <h3 className="text-lg font-semibold text-ink">{item}</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Recognizing excellence in {item.toLowerCase()} across the region.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-base grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="section-title">Eligibility & criteria</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>• Project must be based in Central Asia or have significant regional impact.</li>
              <li>• Demonstrate responsible AI practices and transparency.</li>
              <li>• Provide evidence of measurable outcomes.</li>
            </ul>
          </div>
          <div id="submit" className="card">
            <h3 className="text-lg font-semibold text-ink">Ready to submit?</h3>
            <p className="mt-2 text-sm text-slate-600">Share your project story and impact metrics with our jury panel.</p>
            <Button href="/contact" className="mt-6">
              Submit Project
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-base">
          <h2 className="section-title">FAQ</h2>
          <div className="mt-6 max-w-2xl">
            <Accordion items={faqItems} />
          </div>
        </div>
      </section>
    </div>
  );
}
