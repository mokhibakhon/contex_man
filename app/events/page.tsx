import type { Metadata } from 'next';
import { getEvents } from '@/lib/content';
import { EventsList } from '@/components/EventsList';

export const metadata: Metadata = {
  title: 'Events'
};

export default async function EventsPage() {
  const events = await getEvents();
  return (
    <div className="bg-surface py-16">
      <div className="container-base">
        <p className="section-kicker">Events</p>
        <h1 className="section-title">Convene the AI community</h1>
        <p className="mt-4 max-w-2xl text-sm text-slate-600">
          Join summits, workshops, and programs designed to connect the Central Asian AI ecosystem.
        </p>
        <div className="mt-8">
          <EventsList items={events} />
        </div>
      </div>
    </div>
  );
}
