import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import AuthContext from "../context/auth/AuthContext";
import { toast } from "react-toastify";

const Signup = () => {
  const navigate = useNavigate();
  const { dosignup, getuser } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const result = await dosignup(formData);

    if (result.success) {
      const name = await getuser();
      toast.success(`WELCOME ${name?.toUpperCase() || "TO SYNAPSE"}`);
      navigate("/");
    } else {
      toast.error(result.error);
    }

    setFormData({ name: "", email: "", password: "" });
    setIsLoading(false);
  };

  // Eye icon SVG
  const EyeIcon = ({ className }) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );

  const EyeSlashIcon = ({ className }) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );

  return (
    <div className="min-h-screen flex items-center justify-center px-6 py-16 bg-paper paper-grain">
      <div className="w-full max-w-md">
        {/* Taped down form sheet */}
        <div className="relative bg-paper-deep border-ink border-2 shadow-paper animate-form-slide p-8">
          {/* Washi tape on top */}
          <div className="washi-tape" style={{ backgroundColor: "var(--color-tomato)", width: "80%", left: "10%" }} />

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-heading text-ink mb-2">Create account</h1>
            <p className="text-ink-soft">Start your paper desk</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* Name */}
            <div>
              <label htmlFor="name" className="text-mono text-xs text-ink-soft uppercase tracking-wide block mb-1.5">
                Full name
              </label>
              <div className="input-line">
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  minLength={3}
                  maxLength={50}
                  autoComplete="name"
                  disabled={isLoading}
                  className="text-ink placeholder-ink-soft"
                />
                <span className="line-draw" aria-hidden="true" />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="text-mono text-xs text-ink-soft uppercase tracking-wide block mb-1.5">
                Email
              </label>
              <div className="input-line">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                  disabled={isLoading}
                  className="text-ink placeholder-ink-soft"
                />
                <span className="line-draw" aria-hidden="true" />
              </div>
            </div>

            {/* Password with Eye Toggle */}
            <div>
              <label htmlFor="password" className="text-mono text-xs text-ink-soft uppercase tracking-wide block mb-1.5">
                Password
              </label>
              <div className="relative input-line">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  disabled={isLoading}
                  className="text-ink placeholder-ink-soft pr-12"
                />
                <span className="line-draw" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-ink-soft hover:text-cobalt transition-colors p-1"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  disabled={isLoading}
                >
                  <EyeSlashIcon className="w-5 h-5" />
                </button>
              </div>
              <p className="text-mono text-xs text-ink-soft mt-1">
                At least 8 characters with uppercase, lowercase, and number
              </p>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="btn-paper btn-paper--primary w-full btn-paper-lg text-mono"
            >
              {isLoading ? "Creating account…" : "Create account"}
            </button>
          </form>

          <p className="text-center text-mono text-sm text-ink-soft mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-cobalt hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </div>

        {/* Hand-drawn annotation */}
        <p className="text-center text-mono text-xs text-ink-soft mt-6 opacity-50">
          "The weakest ink is better than the strongest memory."
        </p>
      </div>
    </div>
  );
};

// Eye icons
const EyeIcon = ({ className }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeSlashIcon = ({ className }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

export default Signup;