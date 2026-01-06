import type { Metadata } from 'next';
import { ContactForm } from '@/components/forms/ContactForm';

export const metadata: Metadata = {
  title: 'Contact'
};

export default function ContactPage() {
  return (
    <div className="bg-surface py-16">
      <div className="container-base grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="section-kicker">Contact</p>
          <h1 className="section-title">Let’s build the AI ecosystem together</h1>
          <p className="mt-4 text-sm text-slate-600">
            Reach out for partnerships, programs, or media inquiries. We typically respond within 48 hours.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              { title: 'Email', value: 'hello@aica.uz' },
              { title: 'Phone', value: '+998 (71) 000-0000' },
              { title: 'Address', value: '55 Amir Temur Ave, Tashkent' },
              { title: 'Social', value: 'LinkedIn / X' }
            ].map((item) => (
              <div key={item.title} className="card">
                <p className="text-xs uppercase text-slate-500">{item.title}</p>
                <p className="mt-2 text-sm font-semibold text-ink">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
