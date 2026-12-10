import { useState } from 'react';
import Container from './Container';

export default function Newsletter({ bgClass = 'bg-oat-foam', embedded = false }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    if (!isValid) {
      setStatus('error');
      setFeedback('Please enter a valid email address to preview the newsletter sign-up.');
      return;
    }
    setStatus('success');
    setFeedback(
      `Prototype sign-up recorded for ${value}. No real emails are sent in this frontend demonstration.`
    );
    setEmail('');
  };

  const innerContent = (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
      <div className="lg:col-span-6 space-y-2">
        <p className="font-sans text-[12px] font-medium uppercase tracking-[1.5px] text-warm-cocoa/75">
          Gentle Notes
        </p>
        <h2
          id="newsletter-heading"
          className="font-display text-[26px] sm:text-[32px] font-semibold leading-snug tracking-[-0.015em] text-warm-cocoa"
        >
          A little goodness in your inbox.
        </h2>
        <p className="font-sans text-[15px] sm:text-[16px] font-normal text-warm-cocoa/80 max-w-lg">
          Seasonal skincare notes, gentle routine ideas, and launch updates for parents.
        </p>
      </div>

      <div className="lg:col-span-6">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col sm:flex-row gap-3"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status !== 'idle') setStatus('idle');
            }}
            placeholder="parent@example.com"
            className="flex-1 rounded-btn border border-warm-cocoa/20 bg-warm-cream px-4 py-3 font-sans text-[15px] text-warm-cocoa placeholder:text-warm-cocoa/45 focus:border-warm-cocoa focus:outline-none"
          />
          <button
            type="submit"
            className="shrink-0 rounded-btn bg-warm-cocoa px-6 py-3 font-sans text-[15px] sm:text-[16px] font-semibold text-warm-cream transition-colors duration-200 hover:bg-warm-cocoaDeep cursor-pointer"
          >
            Subscribe
          </button>
        </form>

        {status === 'error' && (
          <p role="alert" className="mt-2.5 font-sans text-sm font-bold text-warm-cocoa">
            {feedback}
          </p>
        )}
        {status === 'success' && (
          <p role="status" className="mt-2.5 font-sans text-sm font-bold text-warm-cocoa">
            {feedback}
          </p>
        )}

        <p className="mt-2 font-sans text-xs text-warm-cocoa/65">
          Demonstration form only — ready to connect to your email service at launch.
        </p>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <div className="py-10 sm:py-12 border-b border-warm-cocoa/12" aria-labelledby="newsletter-heading">
        {innerContent}
      </div>
    );
  }

  return (
    <section className={`${bgClass} py-12 sm:py-14`} aria-labelledby="newsletter-heading">
      <Container>{innerContent}</Container>
    </section>
  );
}
