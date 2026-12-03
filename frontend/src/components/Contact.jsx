import { useState } from "react";
import { toast } from "react-toastify";

const Contact = () => {
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = await response.json();
      if (result.success) {
        toast.success(result.message);
        setFormData({ name: "", email: "", message: "" });
      } else {
        toast.error(result.error || result.errors?.[0]?.msg || "Failed to send message");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-paper paper-grain flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-xl">
        {/* Taped down form sheet */}
        <div className="relative bg-paper-deep border-ink border-2 shadow-paper p-6 sm:p-8 animate-form-slide">
          {/* Washi tape on top */}
          <div className="washi-tape" style={{ backgroundColor: "var(--color-tomato)" }} />

          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-paper border-ink border-2 shadow-paper-sm mb-6 transform -rotate-2">
              <svg className="w-8 h-8 text-tomato" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 12h4M8 12l2 2m0 0l2-2m-2-2v8" />
              </svg>
            </div>
            <h1 className="text-3xl sm:text-4xl font-heading text-ink mb-2 highlight-swipe">
              Contact <span className="text-tomato">Us</span>
            </h1>
            <p className="text-ink-soft">Have questions or suggestions? Send a note and we'll get back to you.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* Name */}
            <div>
              <label htmlFor="name" className="text-mono text-xs text-ink-soft uppercase tracking-wide block mb-1.5">
                Name
              </label>
              <div className="input-line">
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                  minLength={3}
                  maxLength={100}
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
                  placeholder="Your Email"
                  required
                  className="text-ink placeholder-ink-soft"
                />
                <span className="line-draw" aria-hidden="true" />
              </div>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="text-mono text-xs text-ink-soft uppercase tracking-wide block mb-1.5">
                Message
              </label>
              <div className="input-line">
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  rows="5"
                  required
                  minLength={10}
                  maxLength={5000}
                  className="text-ink placeholder-ink-soft resize-none ruled-paper"
                />
                <span className="line-draw" aria-hidden="true" />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="btn-paper btn-paper--primary w-full btn-paper-lg text-mono"
            >
              {isLoading ? "Sending…" : "Send Message"}
            </button>
          </form>

          {/* Hand-drawn annotation */}
          <p className="text-center text-mono text-xs text-ink-soft mt-6 opacity-50">
            "We read every note."
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;