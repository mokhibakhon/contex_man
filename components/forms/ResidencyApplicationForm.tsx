'use client';

import { useState } from 'react';

const initialState = {
  organization: '',
  name: '',
  email: '',
  role: '',
  country: '',
  track: '',
  website: '',
  pitch: '',
  consent: false
};

export function ResidencyApplicationForm() {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = event.target;
    if (type === 'checkbox') {
      setForm((prev) => ({ ...prev, [name]: (event.target as HTMLInputElement).checked }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!form.organization.trim()) nextErrors.organization = 'Organization name is required.';
    if (!form.name.trim()) nextErrors.name = 'Contact name is required.';
    if (!form.email.includes('@')) nextErrors.email = 'Valid email is required.';
    if (!form.role.trim()) nextErrors.role = 'Role is required.';
    if (!form.country.trim()) nextErrors.country = 'Country is required.';
    if (!form.track) nextErrors.track = 'Select a track.';
    if (form.pitch.trim().length < 20) nextErrors.pitch = 'Provide a short pitch (min 20 characters).';
    if (!form.consent) nextErrors.consent = 'Consent is required.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    await fetch('/api/apply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    setStatus('success');
    setForm(initialState);
  };

  return (
    <div className="card">
      <form onSubmit={handleSubmit} className="grid gap-4">
        <div>
          <label htmlFor="organization">Organization</label>
          <input id="organization" name="organization" value={form.organization} onChange={handleChange} />
          {errors.organization && <p className="mt-1 text-xs text-rose-600">{errors.organization}</p>}
        </div>
        <div>
          <label htmlFor="name">Contact name</label>
          <input id="name" name="name" value={form.name} onChange={handleChange} />
          {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
          {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="role">Role</label>
          <input id="role" name="role" value={form.role} onChange={handleChange} />
          {errors.role && <p className="mt-1 text-xs text-rose-600">{errors.role}</p>}
        </div>
        <div>
          <label htmlFor="country">Country</label>
          <input id="country" name="country" value={form.country} onChange={handleChange} />
          {errors.country && <p className="mt-1 text-xs text-rose-600">{errors.country}</p>}
        </div>
        <div>
          <label htmlFor="track">Track</label>
          <select id="track" name="track" value={form.track} onChange={handleChange}>
            <option value="">Select track</option>
            <option value="startup">Startup</option>
            <option value="research">Research</option>
            <option value="corporate">Corporate innovation</option>
          </select>
          {errors.track && <p className="mt-1 text-xs text-rose-600">{errors.track}</p>}
        </div>
        <div>
          <label htmlFor="website">Website (optional)</label>
          <input id="website" name="website" value={form.website} onChange={handleChange} />
        </div>
        <div>
          <label htmlFor="pitch">Short pitch</label>
          <textarea id="pitch" name="pitch" rows={5} value={form.pitch} onChange={handleChange} />
          {errors.pitch && <p className="mt-1 text-xs text-rose-600">{errors.pitch}</p>}
        </div>
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="consent" checked={form.consent} onChange={handleChange} className="mt-1 h-4 w-4" />
          <span>I consent to AICA processing this information for residency evaluation.</span>
        </label>
        {errors.consent && <p className="-mt-2 text-xs text-rose-600">{errors.consent}</p>}
        <button className="btn btn-primary" type="submit">
          Submit application
        </button>
      </form>
      {status === 'success' && (
        <div role="status" className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          Application received. Next steps: our team will schedule a discovery call within 7 days.
        </div>
      )}
    </div>
  );
}
