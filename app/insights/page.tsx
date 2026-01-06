import type { Metadata } from 'next';
import { getInsights } from '@/lib/content';
import { InsightsList } from '@/components/InsightsList';

export const metadata: Metadata = {
  title: 'Insights'
};

export default async function InsightsPage() {
  const insights = await getInsights();
  return (
    <div className="bg-surface py-16">
      <div className="container-base">
        <p className="section-kicker">Insights</p>
        <h1 className="section-title">Research & analytics reports</h1>
        <p className="mt-4 max-w-2xl text-sm text-slate-600">
          Explore our latest reports on AI readiness, policy, and ecosystem trends.
        </p>
        <div className="mt-8">
          <InsightsList items={insights} />
        </div>
      </div>
    </div>
  );
}
