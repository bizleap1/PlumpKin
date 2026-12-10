import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import Container from '../components/common/Container';
import Button from '../components/common/Button';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [demoSignedIn, setDemoSignedIn] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setDemoSignedIn(true);
    }
  };

  return (
    <div className="py-14 sm:py-20 bg-warm-cream">
      <Container>
        <div className="mx-auto max-w-md rounded-card bg-white border border-warm-cocoa/10 p-6 sm:p-8">
          <p className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-natural-green mb-2">
            Account Prototype
          </p>
          <h1 className="font-display text-3xl font-bold text-warm-cocoa">Welcome back.</h1>
          <p className="mt-2 font-sans text-sm text-warm-cocoa/75">
            Demonstration sign-in interface ready for future custom authentication integration.
          </p>

          {demoSignedIn ? (
            <div className="mt-6 space-y-4 rounded-card bg-oat-tint p-5 border border-warm-cocoa/10">
              <p className="font-display text-lg font-bold text-warm-cocoa">
                Demo validation passed
              </p>
              <p className="font-sans text-sm text-warm-cocoa/85">
                Signed-in preview for <span className="font-bold">{email}</span>. No credentials are
                stored or sent to a backend server in this prototype.
              </p>
              <div className="flex gap-3 pt-1">
                <Button to="/shop" variant="primary" size="sm">
                  Continue Shopping
                </Button>
                <Button variant="secondary" size="sm" onClick={() => setDemoSignedIn(false)}>
                  Reset Demo
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div>
                <label htmlFor="login-email" className="block font-sans text-sm font-bold text-warm-cocoa mb-1.5">
                  Email Address
                </label>
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="parent@example.com"
                  className="w-full rounded-btn border border-warm-cocoa/20 px-4 py-2.5 font-sans text-sm text-warm-cocoa focus:border-natural-green focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 font-sans text-xs font-bold text-warm-pumpkin">{errors.email}</p>
                )}
              </div>

              <div>
                <label htmlFor="login-password" className="block font-sans text-sm font-bold text-warm-cocoa mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter at least 6 characters"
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

              <Button type="submit" variant="primary" size="lg" className="w-full">
                Sign In (Demo)
              </Button>

              <p className="text-center font-sans text-sm text-warm-cocoa/80">
                New to PlumpKin?{' '}
                <Link to="/register" className="font-bold text-natural-green underline underline-offset-4">
                  Create a demo account
                </Link>
              </p>
            </form>
          )}
        </div>
      </Container>
    </div>
  );
}
