import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import emailjs from '@emailjs/browser';

const email = 'Divyashishnegi@gmail.com';


export default function Contact() {
  const [status, setStatus] = useState('idle');

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (status === 'sending') return;
    if (['from_name', 'from_email', 'message'].some(key => !form.elements[key].value.trim())) {
      setStatus('empty');
      return;
    }
    setStatus('sending');
    try {
      await emailjs.sendForm(
        import.meta.env.VITE_SERVICE_ID,
        import.meta.env.VITE_TEMPLATE_ID,
        form,
        import.meta.env.VITE_PUBLIC_KEY,
      );
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="split">
      <div>
        <h2>Contact</h2>
        <p>Open to internships and developer roles.</p>
        <a href={'mailto:' + email}>{email}</a>
        <a href="tel:+917357644803">+91 73576 44803</a>
      </div>
      <form onSubmit={handleSubmit} onChange={() => { if (status !== 'sending') setStatus('idle'); }}>
        <label>Name<input name="from_name" autoComplete="name" required /></label>
        <label>Email<input type="email" name="from_email" autoComplete="email" required /></label>
        <label className="wide">Message<textarea name="message" rows={4} required /></label>
        <div className="wide form-actions">
          <button type="submit" className="action" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'} <ArrowUpRight size={17} />
          </button>
          <span role="status">
            {status === 'sent' && 'Thanks for getting in touch. Your message was sent.'}
            {status === 'empty' && 'Please fill in all three fields.'}
            {status === 'error' && <>Couldn’t send your message. <a href={'mailto:' + email}>Email me directly</a></>}
          </span>
        </div>
      </form>
    </section>
  );
}
