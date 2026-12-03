import { Link } from "react-router-dom";
import Notes from "./Notes";
import AddNote from "./AddNote";
import AuthContext from "../context/auth/AuthContext";
import { useContext } from "react";

const Home = () => {
  const { isAuthenticated } = useContext(AuthContext);

  if (!isAuthenticated) {
    // Not logged in view - Hero with paper desk feel
    return (
      <div className="min-h-screen flex items-center justify-center px-6 py-16 bg-paper paper-grain">
        <div className="max-w-4xl w-full">
          {/* Hero content */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Statement + doodle */}
            <div className="relative">
              <div className="absolute -top-4 -right-4 w-64 h-64 opacity-30 animate-doodle-bob pointer-events-none" aria-hidden="true">
                <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 60Q40 30 60 40T100 30" stroke="#E8503A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="80" strokeDashoffset="80" className="animate-doodle-draw"/>
                  <circle cx="30" cy="30" r="4" fill="#F6BE3B" className="animate-doodle-bob" style={{animationDelay: "0.5s"}}/>
                  <circle cx="90" cy="50" r="3" fill="#2F55D4" className="animate-doodle-bob" style={{animationDelay: "1s"}}/>
                  <path d="M80 80Q90 70 100 75" stroke="#9ED0B0" strokeWidth="2" strokeLinecap="round" strokeDasharray="40" strokeDashoffset="40" className="animate-doodle-draw" style={{animationDelay: "0.3s"}}/>
                </svg>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-heading text-ink leading-tight mb-6 highlight-swipe">
                Your paper desk
                <br />
                <span className="text-ink-soft">for thinking</span>
              </h1>
              <p className="text-lg sm:text-xl text-ink-soft max-w-xl mb-10 leading-relaxed">
                No dark modes. No gradients. Just a warm surface to capture ideas, 
                organize thoughts, and build your second brain.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/signup"
                  className="btn-paper btn-paper--primary text-lg px-8 py-3 group"
                >
                  Start writing
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="ml-2 inline-block transition-transform group-hover:translate-x-1">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
                <Link
                  to="/login"
                  className="btn-paper text-lg px-8 py-3"
                >
                  Sign in
                </Link>
              </div>
            </div>

            {/* Right: Paper stack visual */}
            <div className="relative hidden lg:block">
              <div className="relative max-w-md mx-auto">
                {/* Paper stack */}
                <div className="relative h-80">
                  {[
                    { rot: -2.5, y: 0, bg: "#FDF8F0", tape: "#F4B6C2" },
                    { rot: 1.5, y: -8, bg: "#F6BE3B", tape: "#BFD9F2" },
                    { rot: -1.8, y: -16, bg: "#9ED0B0", tape: "#E8503A" },
                    { rot: 2.2, y: -24, bg: "#BFD9F2", tape: "#F6BE3B" },
                    { rot: -0.5, y: -32, bg: "#F4B6C2", tape: "#9ED0B0" },
                  ].map((sheet, i) => (
                        <div
                          key={i}
                          className="absolute left-1/2 -translate-x-1/2 bottom-0 w-72 h-56 border-ink border-2 shadow-paper transition-transform duration-500 hover:shadow-paper-hover hover:-translate-y-2"
                          style={{
                            transform: `translateX(-50%) translateY(${sheet.y}px) rotate(${sheet.rot}deg)`,
                            backgroundColor: sheet.bg,
                            zIndex: 5 - i,
                          }}
                        >
                          <div className="washi-tape" style={{ backgroundColor: sheet.tape, transform: `translateX(-50%) rotate(-1deg)` }} />
                        </div>
                      ))}
                </div>
                <p className="text-center text-mono text-sm text-ink-soft mt-4">
                  Your notes live here
                </p>
              </div>
            </div>
          </div>

          {/* Footnote */}
          <p className="text-center text-mono text-xs text-ink-soft mt-16 opacity-60">
            Private by default. Yours forever. No tracking.
          </p>
        </div>
      </div>
    );
  }

  // Logged in view
  return (
    <div className="min-h-screen bg-paper paper-grain grid-bg">
      <main className="max-w-7xl mx-auto px-6 py-12">
        <AddNote />
        <div className="mt-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl sm:text-3xl font-heading text-ink">Your Notes</h2>
          </div>
          <Notes />
        </div>
      </main>
    </div>
  );
};

export default Home;