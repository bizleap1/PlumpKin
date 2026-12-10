import { useState } from 'react';
import Container from '../components/common/Container';
import Button from '../components/common/Button';
import Mascot from '../components/common/Mascot';

export default function ContactUs() {
  const [form, setForm] = useState({ name: '', email: '', topic: 'General Question', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please write a short message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <div className="py-12 sm:py-16 bg-warm-cream">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          <div className="lg:col-span-5 space-y-5">
            <p className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-natural-green">
              Contact Us
            </p>
            <h1 className="font-display font-bold text-warm-cocoa">We’d love to hear from you.</h1>
            <p className="font-sans text-base leading-relaxed text-warm-cocoa/85">
              Have a question about the PlumpKin prototype, product direction, or upcoming launch?
              Send us a note using this demonstration form.
            </p>
            <div className="rounded-card bg-oat-tint border border-warm-cocoa/10 p-5 space-y-2">
              <p className="font-display text-base font-bold text-warm-cocoa">
                Prototype Notice
              </p>
              <p className="font-sans text-sm text-warm-cocoa/80">
                Official studio address, support email, and customer care hours will be published once
                the PlumpKin storefront backend is connected.
              </p>
            </div>
            <Mascot pose="lotion" className="w-28 h-auto pt-2" label="PlumpKin waving mascot" />
          </div>

          <div className="lg:col-span-7 rounded-card bg-white border border-warm-cocoa/10 p-6 sm:p-8">
            {submitted ? (
              <div className="py-6 space-y-4">
                <h2 className="font-display text-2xl font-bold text-warm-cocoa">
                  Thank you for your message, {form.name}.
                </h2>
                <p className="font-sans text-base text-warm-cocoa/85">
                  This contact form is a frontend prototype demonstration, so no external email was
                  transmitted. Your validation and submission flow are ready for API integration.
                </p>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', email: '', topic: 'General Question', message: '' });
                  }}
                >
                  Send Another Demo Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block font-sans text-sm font-bold text-warm-cocoa mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-btn border border-warm-cocoa/20 px-4 py-2.5 font-sans text-sm text-warm-cocoa focus:border-natural-green focus:outline-none"
                    placeholder="Maya Patel"
                  />
                  {errors.name && (
                    <p className="mt-1 font-sans text-xs font-bold text-warm-pumpkin">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block font-sans text-sm font-bold text-warm-cocoa mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-btn border border-warm-cocoa/20 px-4 py-2.5 font-sans text-sm text-warm-cocoa focus:border-natural-green focus:outline-none"
                    placeholder="parent@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1 font-sans text-xs font-bold text-warm-pumpkin">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block font-sans text-sm font-bold text-warm-cocoa mb-1.5">
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                    className="w-full rounded-btn border border-warm-cocoa/20 bg-white px-4 py-2.5 font-sans text-sm text-warm-cocoa focus:border-natural-green focus:outline-none"
                  >
                    <option value="General Question">General Question</option>
                    <option value="Product Routines">Product Routines</option>
                    <option value="Gifting & Partnerships">Gifting & Partnerships</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block font-sans text-sm font-bold text-warm-cocoa mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows="4"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full rounded-btn border border-warm-cocoa/20 px-4 py-2.5 font-sans text-sm text-warm-cocoa focus:border-natural-green focus:outline-none"
                    placeholder="How can we help?"
                  />
                  {errors.message && (
                    <p className="mt-1 font-sans text-xs font-bold text-warm-pumpkin">{errors.message}</p>
                  )}
                </div>

                <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
                  Send Message (Demo)
                </Button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}
