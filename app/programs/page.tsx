import type { Metadata } from 'next';
import { getPrograms } from '@/lib/content';
import { ProgramsGrid } from '@/components/ProgramsGrid';

export const metadata: Metadata = {
  title: 'Programs'
};

export default async function ProgramsPage() {
  const programs = await getPrograms();
  return (
    <div className="bg-surface py-16">
      <div className="container-base">
        <p className="section-kicker">Programs</p>
        <h1 className="section-title">Catalysts for regional AI leadership</h1>
        <p className="mt-4 max-w-2xl text-sm text-slate-600">
          Explore AICA initiatives spanning research, awards, education, and ecosystem events. Filter by focus area to see each program in detail.
        </p>
        <div className="mt-8">
          <ProgramsGrid items={programs} />
        </div>
      </div>
    </div>
  );
}
