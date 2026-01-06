import Link from 'next/link';

const footerLinks = [
  { label: 'About', href: '/about' },
  { label: 'Programs', href: '/programs' },
  { label: 'Awards', href: '/awards' },
  { label: 'Residency', href: '/residency' },
  { label: 'Events', href: '/events' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' }
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="container-base grid gap-10 py-12 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2 text-lg font-semibold text-navy">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-white">AI</span>
            <span>AICA</span>
          </div>
          <p className="mt-4 text-sm text-slate-600">
            Central Asian Association for Artificial Intelligence — connecting talent, policy, and innovation across the region.
          </p>
          <div className="mt-6 flex gap-3">
            {['LinkedIn', 'X', 'YouTube'].map((label) => (
              <a key={label} href="#" className="badge" aria-label={label}>
                {label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-ink">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition hover:text-accent">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-ink">Contact</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            <li>
              <a href="mailto:hello@aica.uz" className="hover:text-accent">hello@aica.uz</a>
            </li>
            <li>55 Amir Temur Ave, Tashkent</li>
            <li>
              <form className="mt-4 flex flex-col gap-3">
                <label htmlFor="newsletter" className="text-xs font-semibold uppercase text-slate-500">
                  Newsletter
                </label>
                <input id="newsletter" type="email" placeholder="Email address" />
                <button className="btn btn-secondary w-full">Subscribe</button>
              </form>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-4">
        <div className="container-base flex flex-col items-center justify-between gap-2 text-xs text-slate-500 md:flex-row">
          <span>© 2024 AICA. All rights reserved.</span>
          <span>Designed for a trusted AI ecosystem.</span>
        </div>
      </div>
    </footer>
  );
}
