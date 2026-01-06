import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About'
};

export default function AboutPage() {
  return (
    <div className="bg-surface">
      <section className="bg-white py-16">
        <div className="container-base">
          <p className="section-kicker">Mission</p>
          <h1 className="section-title">We convene the Central Asian AI ecosystem</h1>
          <p className="mt-4 max-w-2xl text-sm text-slate-600">
            AICA brings together governments, universities, startups, and global partners to advance responsible AI adoption, strengthen local talent, and
            accelerate innovation across the region.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container-base grid gap-8 md:grid-cols-3">
          {[
            {
              title: 'Responsible AI',
              text: 'Promote safety, ethics, and trust through shared governance frameworks.'
            },
            {
              title: 'Regional Collaboration',
              text: 'Enable cross-border partnerships, data sharing, and joint research programs.'
            },
            {
              title: 'Talent Development',
              text: 'Upskill engineers, researchers, and policy leaders to grow the AI workforce.'
            }
          ].map((item) => (
            <div key={item.title} className="card">
              <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-base">
          <h2 className="section-title">Leadership team</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {['Dr. Amina Nur', 'Rustam Karimov', 'Leyla Bekova'].map((name) => (
              <div key={name} className="card">
                <div className="h-32 rounded-xl bg-surface" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-semibold text-ink">{name}</h3>
                <p className="text-sm text-slate-600">Executive Director</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-base">
          <h2 className="section-title">Partners</h2>
          <p className="mt-3 text-sm text-slate-600">AICA collaborates with regional ministries, universities, and innovation funds.</p>
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {['UNDP', 'World Bank', 'Asia AI Lab', 'Silk Road Fund'].map((partner) => (
              <div key={partner} className="rounded-xl border border-border bg-white px-4 py-4 text-center text-sm font-semibold text-slate-600">
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
