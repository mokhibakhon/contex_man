import type { Metadata } from 'next';
import Link from 'next/link';
import { getEventBySlug, getEvents } from '@/lib/content';
import { Button } from '@/components/ui/Button';

export async function generateStaticParams() {
  const events = await getEvents();
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const event = await getEventBySlug(params.slug);
  return { title: event?.title ?? 'Event' };
}

export default async function EventDetailPage({ params }: { params: { slug: string } }) {
  const event = await getEventBySlug(params.slug);
  if (!event) {
    return (
      <div className="container-base py-16">
        <p>Event not found.</p>
      </div>
    );
  }

  return (
    <div className="bg-surface py-16">
      <div className="container-base">
        <Link href="/events" className="text-sm font-semibold text-accent">
          ← Back to events
        </Link>
        <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h1 className="section-title">{event.title}</h1>
            <p className="mt-4 text-sm text-slate-600">{event.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className="badge">{event.type}</span>
              <span className="badge">{event.city}</span>
              <span className="badge">{new Date(event.date).toLocaleDateString()}</span>
            </div>
            <div className="mt-8">
              <h2 className="text-xl font-semibold text-ink">Agenda</h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {event.agenda.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="card">
            <h3 className="text-lg font-semibold text-ink">Speakers</h3>
            <p className="mt-2 text-sm text-slate-600">
              Regional AI leaders from government, academia, and industry.
            </p>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div>• Dr. Amina Nur — AICA</div>
              <div>• Timur Bek — Tech Policy Lab</div>
              <div>• Dana Sariev — Central Asia VC</div>
            </div>
            <Button className="mt-6 w-full">Register</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
