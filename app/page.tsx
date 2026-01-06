import Link from 'next/link';
import { HeroGraphic } from '@/components/HeroGraphic';
import { HeroContent } from '@/components/HeroContent';
import { TranslatedText } from '@/components/TranslatedText';
import { getEvents, getInsights } from '@/lib/content';

export default async function HomePage() {
  const events = await getEvents();
  const insights = await getInsights();
  return (
    <div>
      <section className="bg-gradient-to-br from-navy via-[#0f2238] to-[#0b1c2d] py-16 text-white">
        <div className="container-base grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <HeroContent />
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-soft">
            <HeroGraphic />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-base">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
            <p className="section-kicker">
              <TranslatedText path="sections.whatWeDo" />
            </p>
            <h2 className="section-title">
              <TranslatedText path="sections.whatWeDoTitle" />
            </h2>
            </div>
            <p className="max-w-xl text-sm text-slate-600">
              We align governments, universities, and industry partners to accelerate responsible AI adoption through research, programs, and convenings.
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[
              {
                title: 'Research & Policy',
                text: 'Policy labs, governance frameworks, and AI safety guidance for public sector partners.'
              },
              {
                title: 'AICA Awards',
                text: 'Celebrating breakthrough AI research and social impact initiatives each year.'
              },
              {
                title: 'Startup Residency',
                text: 'A structured residency helping AI startups scale with mentors and investors.'
              },
              {
                title: 'Events & Community',
                text: 'Summits, workshops, and learning sessions that connect the ecosystem.'
              }
            ].map((item) => (
              <div key={item.title} className="card">
                <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-base grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="section-kicker">
              <TranslatedText path="sections.featuredAwards" />
            </p>
            <h2 className="section-title">
              <TranslatedText path="sections.featuredAwardsTitle" />
            </h2>
            <p className="mt-4 text-sm text-slate-600">
              Recognizing research excellence, applied AI solutions, and civic innovation across Central Asia.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {['Submission', 'Review', 'Finalists', 'Ceremony'].map((step, index) => (
                <div key={step} className="rounded-xl border border-border bg-surface px-4 py-3 text-sm">
                  <p className="text-xs uppercase text-slate-500">Step {index + 1}</p>
                  <p className="font-semibold text-ink">{step}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="card flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-semibold text-ink">Submit your project</h3>
              <p className="mt-2 text-sm text-slate-600">
                Categories cover research, responsible AI, startups, and public sector impact.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li>• Regional impact focus</li>
                <li>• Cross-border collaborations welcomed</li>
                <li>• Open to startups, labs, and institutions</li>
              </ul>
            </div>
            <Button href="/awards" className="mt-6 w-fit">
              <TranslatedText path="cta.viewAwardsDetails" />
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-base">
          <div className="flex items-center justify-between">
            <h2 className="section-title">
              <TranslatedText path="sections.upcomingEvents" />
            </h2>
            <Link href="/events" className="text-sm font-semibold text-accent">
              <TranslatedText path="cta.viewAllEvents" />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {events.slice(0, 3).map((event) => (
              <article key={event.slug} className="card">
                <p className="text-xs uppercase text-slate-500">{event.city}</p>
                <h3 className="mt-2 text-lg font-semibold text-ink">{event.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{event.summary}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                  <span>{new Date(event.date).toLocaleDateString()}</span>
                  <Link href={`/events/${event.slug}`} className="font-semibold text-accent">
                    Details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-base">
          <div className="flex items-center justify-between">
            <h2 className="section-title">
              <TranslatedText path="sections.latestInsights" />
            </h2>
            <Link href="/insights" className="text-sm font-semibold text-accent">
              <TranslatedText path="cta.viewAllInsights" />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {insights.slice(0, 3).map((insight) => (
              <article key={insight.slug} className="card">
                <div className="flex flex-wrap gap-2">
                  {insight.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="badge">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-ink">{insight.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{insight.summary}</p>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                  <span>{insight.readingTime}</span>
                  <Link href={`/insights/${insight.slug}`} className="font-semibold text-accent">
                    Read more
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-base">
          <div className="rounded-2xl bg-navy px-8 py-10 text-white shadow-soft md:px-12">
            <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-center">
              <div>
                <h2 className="text-3xl font-semibold">
                  <TranslatedText path="newsletter.title" />
                </h2>
                <p className="mt-3 text-sm text-slate-200">
                  <TranslatedText path="newsletter.subtitle" />
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input type="email" placeholder="Your email" className="text-ink" />
                <button className="btn btn-primary">
                  <TranslatedText path="newsletter.button" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-base">
          <p className="section-kicker">
            <TranslatedText path="sections.trustedBy" />
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4 text-center text-sm font-semibold text-slate-500 md:grid-cols-5">
            {['GovTech', 'EduAI', 'QazTech', 'Steppe Labs', 'Silk Road VC'].map((name) => (
              <div key={name} className="rounded-xl border border-border bg-surface px-4 py-4">
                {name}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
