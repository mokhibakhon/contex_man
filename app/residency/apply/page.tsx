import type { Metadata } from 'next';
import { ResidencyApplicationForm } from '@/components/forms/ResidencyApplicationForm';

export const metadata: Metadata = {
  title: 'Residency Application'
};

export default function ResidencyApplyPage() {
  return (
    <div className="bg-surface py-16">
      <div className="container-base grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="section-kicker">Residency application</p>
          <h1 className="section-title">Apply to the AICA Residency</h1>
          <p className="mt-4 text-sm text-slate-600">
            Share your organization details and a short pitch. Our team will review and respond with next steps.
          </p>
          <div className="mt-6 rounded-xl border border-border bg-white px-6 py-5 text-sm text-slate-600">
            <p className="font-semibold text-ink">Next steps</p>
            <ul className="mt-2 space-y-2">
              <li>• Complete this application form</li>
              <li>• Attend a 30-minute discovery call</li>
              <li>• Receive a residency decision within 10 days</li>
            </ul>
          </div>
        </div>
        <ResidencyApplicationForm />
      </div>
    </div>
  );
}
