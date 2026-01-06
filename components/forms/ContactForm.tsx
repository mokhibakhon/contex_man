'use client';

import { useState } from 'react';

const initialState = {
  name: '',
  email: '',
  topic: '',
  message: ''
};

export function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!form.name.trim()) nextErrors.name = 'Name is required.';
    if (!form.email.includes('@')) nextErrors.email = 'Valid email is required.';
    if (!form.topic.trim()) nextErrors.topic = 'Please select a topic.';
    if (form.message.trim().length < 10) nextErrors.message = 'Message should be at least 10 characters.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    setStatus('success');
    setForm(initialState);
  };

  return (
    <div className="card relative">
      <form onSubmit={handleSubmit} className="grid gap-4">
        <div>
          <label htmlFor="name">Full name</label>
          <input id="name" name="name" value={form.name} onChange={handleChange} />
          {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
          {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="topic">Topic</label>
          <select id="topic" name="topic" value={form.topic} onChange={handleChange}>
            <option value="">Select a topic</option>
            <option value="partnership">Partnership</option>
            <option value="programs">Programs</option>
            <option value="press">Press</option>
            <option value="general">General inquiry</option>
          </select>
          {errors.topic && <p className="mt-1 text-xs text-rose-600">{errors.topic}</p>}
        </div>
        <div>
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows={5} value={form.message} onChange={handleChange} />
          {errors.message && <p className="mt-1 text-xs text-rose-600">{errors.message}</p>}
        </div>
        <button className="btn btn-primary" type="submit">
          Send message
        </button>
      </form>
      {status === 'success' && (
        <div
          role="status"
          className="fixed right-6 top-24 z-50 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 shadow-soft"
        >
          Message received. Our team will reply within 48 hours.
        </div>
      )}
    </div>
  );
}
