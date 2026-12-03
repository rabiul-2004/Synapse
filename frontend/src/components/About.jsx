const About = () => {
  return (
    <div className="min-h-screen bg-paper paper-grain py-16 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-paper-deep border-ink border-2 shadow-paper mb-6 transform rotate-1">
            <svg className="w-10 h-10 text-cobalt" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a1 1 0 01-1 1h-1" />
            </svg>
          </div>
          <h1 className="text-4xl sm:text-5xl font-heading text-ink mb-4 highlight-swipe">
            About <span className="text-cobalt">Synapse</span>
          </h1>
          <p className="text-lg text-ink-soft max-w-2xl mx-auto leading-relaxed">
            Your paper desk for thinking. No dark modes, no gradients — just a warm surface to capture ideas.
          </p>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Left: Hand-drawn illustration */}
          <div className="relative">
            <div className="aspect-square bg-paper-deep border-ink border-2 shadow-paper relative overflow-hidden">
              {/* Dotted grid background */}
              <div className="absolute inset-0 grid-bg opacity-30" />
              
              {/* Hand-drawn notebook illustration */}
              <svg className="w-full h-full p-8" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                {/* Notebook */}
                <rect x="30" y="40" width="240" height="220" rx="4" stroke="#1F1D2B" strokeWidth="2.5" strokeDasharray="480" strokeDashoffset="480" className="animate-doodle-draw"/>
                
                {/* Binding */}
                <path d="M30 60 L30 260 M34 56 L34 264 M38 52 L38 268" stroke="#E8503A" strokeWidth="2" strokeLinecap="round" strokeDasharray="100" strokeDashoffset="100" className="animate-doodle-draw" style={{animationDelay: "0.3s"}}/>
                
                {/* Lines */}
                <g stroke="#1F1D2B" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="80" strokeDashoffset="80" className="animate-doodle-draw" style={{animationDelay: "0.6s"}}>
                  <line x1="50" y1="80" x2="250" y2="80" />
                  <line x1="50" y1="115" x2="250" y2="115" />
                  <line x1="50" y1="150" x2="250" y2="150" />
                  <line x1="50" y1="185" x2="250" y2="185" />
                  <line x1="50" y1="220" x2="250" y2="220" />
                </g>
                
                {/* Washi tape on top */}
                <rect x="80" y="30" width="140" height="20" rx="3" fill="#F4B6C2" opacity="0.85" transform="rotate(-2 150 40)" />
                
                {/* Doodles */}
                <circle cx="220" cy="35" r="8" fill="#E8503A" className="animate-doodle-bob"/>
                <path d="M200 20 Q210 10 220 20" stroke="#F6BE3B" strokeWidth="2" strokeLinecap="round" strokeDasharray="40" strokeDashoffset="40" className="animate-doodle-draw" style={{animationDelay: "0.8s"}}/>
              </svg>
            </div>
            
            {/* Handwritten note */}
            <div className="absolute -bottom-6 -right-6 w-48 bg-sunflower border-ink border-2 shadow-paper p-3 transform rotate-3">
              <p className="hand-note text-xs text-center">your notes<br/>live here</p>
            </div>
          </div>

          {/* Right: Text */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-heading text-ink mb-6 highlight-swipe">Why Synapse?</h2>
            <p className="text-ink-soft leading-relaxed mb-8">
              Synapse gives you a warm, private surface to capture ideas and organize thoughts. 
              Built for students, professionals, and anyone who thinks better with a pen in hand.
            </p>
            <ul className="space-y-5 text-ink-soft">
              <li className="flex items-start gap-4 group">
                <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-paper-deep border-ink border-2 shadow-paper-sm group-hover:shadow-paper transition-shadow">
                  <svg className="w-6 h-6 text-cobalt" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a1 1 0 01-1 1h-1" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-heading text-ink mb-1">Effortless notes</h3>
                  <p className="text-sm">Create, edit, and organize with a clean, tactile interface.</p>
                </div>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-paper-deep border-ink border-2 shadow-paper-sm group-hover:shadow-paper transition-shadow">
                  <svg className="w-6 h-6 text-tomato" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-heading text-ink mb-1">Private by default</h3>
                  <p className="text-sm">Your data stays yours. JWT auth, encrypted passwords, zero tracking.</p>
                </div>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-paper-deep border-ink border-2 shadow-paper-sm group-hover:shadow-paper transition-shadow">
                  <svg className="w-6 h-6 text-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-heading text-ink mb-1">Search & filter</h3>
                  <p className="text-sm">Find anything instantly with full-text search and tag filters.</p>
                </div>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-paper-deep border-ink border-2 shadow-paper-sm group-hover:shadow-paper transition-shadow">
                  <svg className="w-6 h-6 text-sky" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-heading text-ink mb-1">Fast & responsive</h3>
                  <p className="text-sm">Built on React 18 + Vite. Works on any device, any screen.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Section */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 bg-paper-deep border-ink border-2 shadow-paper px-6 py-3 transform rotate-1">
            <h3 className="font-heading text-xl text-ink">Our Mission</h3>
          </div>
          <p className="text-ink-soft max-w-2xl mx-auto mt-4 leading-relaxed">
            To give everyone a private, tactile space for their thoughts — no dark patterns, 
            no algorithms, just paper and ink in digital form.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;