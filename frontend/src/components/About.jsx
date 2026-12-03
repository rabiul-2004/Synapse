const About = () => {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6 py-12 text-slate-100">
      <div className="max-w-4xl bg-slate-900 shadow-2xl rounded-2xl p-10 border border-slate-800">
        {/* Heading */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-500/20 mb-6">
            <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a1 1 0 01-1 1h-1" />
            </svg>
          </div>
          <h1 className="text-3xl font-extrabold mb-4 text-center">
            About <span className="text-emerald-400">Synapse</span>
          </h1>
          <p className="text-slate-400 text-center max-w-2xl mx-auto">
            Your secure, simple, and powerful notebook in the cloud.
          </p>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left: Illustration */}
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-2xl border border-slate-800 flex items-center justify-center">
              <svg className="w-3/4 h-3/4 text-emerald-400/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a1 1 0 01-1 1h-1" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 8h10M7 12h10M7 16h10" />
              </svg>
            </div>
          </div>

          {/* Right: Text */}
          <div>
            <h2 className="text-2xl font-semibold text-emerald-400 mb-4">Why Synapse?</h2>
            <p className="text-slate-300 leading-relaxed mb-6">
              Synapse helps you keep your ideas, notes, and thoughts organized in one place.
              Whether you're a student, professional, or just someone who loves to jot down ideas,
              Synapse is designed to simplify your workflow with a beautiful, distraction-free interface.
            </p>
            <ul className="space-y-3 text-slate-300">
              <li className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center group-hover:bg-emerald-500/40 transition">
                  <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <span>Effortless note creation and management</span>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center group-hover:bg-emerald-500/40 transition">
                  <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <span>Secure storage for your personal data</span>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center group-hover:bg-emerald-500/40 transition">
                  <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <span>Access your notes anytime, anywhere</span>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center group-hover:bg-emerald-500/40 transition">
                  <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span>Simple, fast, and responsive interface</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Section */}
        <div className="mt-12 text-center">
          <h3 className="text-xl font-semibold text-emerald-400 mb-2">Our Mission</h3>
          <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
            To empower individuals by giving them a secure and elegant platform to store their
            ideas and knowledge, making note-taking more accessible, organized, and enjoyable.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;