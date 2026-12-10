import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import Container from '../components/common/Container';
import Button from '../components/common/Button';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [created, setCreated] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.password.length < 8) {
      next.password = 'Password must be at least 8 characters.';
    }
    if (form.confirmPassword !== form.password) {
      next.confirmPassword = 'Passwords do not match.';
    }
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setCreated(true);
    }
  };

  return (
    <div className="py-14 sm:py-20 bg-warm-cream">
      <Container>
        <div className="mx-auto max-w-md rounded-card bg-white border border-warm-cocoa/10 p-6 sm:p-8">
          <p className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-natural-green mb-2">
            Account Prototype
          </p>
          <h1 className="font-display text-3xl font-bold text-warm-cocoa">Create account.</h1>
          <p className="mt-2 font-sans text-sm text-warm-cocoa/75">
            Frontend registration prototype. No real account or database record is created.
          </p>

          {created ? (
            <div className="mt-6 space-y-4 rounded-card bg-oat-tint p-5 border border-warm-cocoa/10">
              <p className="font-display text-lg font-bold text-warm-cocoa">
                Demo registration complete
              </p>
              <p className="font-sans text-sm text-warm-cocoa/85">
                Welcome, <span className="font-bold">{form.name}</span>. Your form validation flow
                is ready to connect to a custom backend service.
              </p>
              <Button to="/shop" variant="primary" size="sm">
                Explore PlumpKin
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label htmlFor="reg-name" className="block font-sans text-sm font-bold text-warm-cocoa mb-1.5">
                  Full Name
                </label>
                <input
                  id="reg-name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Aarav Sharma"
                  className="w-full rounded-btn border border-warm-cocoa/20 px-4 py-2.5 font-sans text-sm text-warm-cocoa focus:border-natural-green focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1 font-sans text-xs font-bold text-warm-pumpkin">{errors.name}</p>
                )}
              </div>

              <div>
                <label htmlFor="reg-email" className="block font-sans text-sm font-bold text-warm-cocoa mb-1.5">
                  Email Address
                </label>
                <input
                  id="reg-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="parent@example.com"
                  className="w-full rounded-btn border border-warm-cocoa/20 px-4 py-2.5 font-sans text-sm text-warm-cocoa focus:border-natural-green focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 font-sans text-xs font-bold text-warm-pumpkin">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="reg-password" className="block font-sans text-sm font-bold text-warm-cocoa mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="reg-password"
                    type={showPassword ? 'text' : 'password'}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="Minimum 8 characters"
                    className="w-full rounded-btn border border-warm-cocoa/20 px-4 py-2.5 pr-11 font-sans text-sm text-warm-cocoa focus:border-natural-green focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-warm-cocoa/70 hover:text-warm-cocoa"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 font-sans text-xs font-bold text-warm-pumpkin">{errors.password}</p>
                )}
              </div>

              <div>
                <label htmlFor="reg-confirm" className="block font-sans text-sm font-bold text-warm-cocoa mb-1.5">
                  Confirm Password
                </label>
                <input
                  id="reg-confirm"
                  type={showPassword ? 'text' : 'password'}
                  value={form.confirmPassword}
                  onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                  placeholder="Re-enter password"
                  className="w-full rounded-btn border border-warm-cocoa/20 px-4 py-2.5 font-sans text-sm text-warm-cocoa focus:border-natural-green focus:outline-none"
                />
                {errors.confirmPassword && (
                  <p className="mt-1 font-sans text-xs font-bold text-warm-pumpkin">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>

              <Button type="submit" variant="primary" size="lg" className="w-full mt-2">
                Register (Demo)
              </Button>

              <p className="text-center font-sans text-sm text-warm-cocoa/80">
                Already have a demo login?{' '}
                <Link to="/login" className="font-bold text-natural-green underline underline-offset-4">
                  Sign in
                </Link>
              </p>
            </form>
          )}
        </div>
      </Container>
    </div>
  );
}
