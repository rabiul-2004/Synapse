const About = () => {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-6 py-12 text-gray-100">
      <div className="max-w-4xl bg-gray-800 shadow-xl rounded-2xl p-10 border border-gray-700">
        {/* Heading */}
        <h1 className="text-3xl font-extrabold mb-4 text-center text-emerald-400">
          About <span className="text-indigo-400">iNotebook</span>
        </h1>
        <p className="text-gray-300 text-center mb-10">
          Your secure, simple, and powerful notebook in the cloud.
        </p>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left: Image/Illustration */}
          <img
            src="https://img.freepik.com/free-vector/flat-design-illustration-notebook_23-2149320524.jpg"
            alt="Notebook illustration"
            className="rounded-xl shadow-md border border-gray-700"
          />

          {/* Right: Text */}
          <div>
            <h2 className="text-2xl font-semibold text-emerald-400 mb-4">
              Why iNotebook?
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              iNotebook helps you keep your ideas, notes, and thoughts organized
              in one place. Whether you're a student, professional, or just
              someone who loves to jot down ideas, iNotebook is designed to
              simplify your workflow.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-300">
              <li>📒 Easy to create and manage notes</li>
              <li>🔒 Secure storage for your personal data</li>
              <li>🌐 Access your notes anytime, anywhere</li>
              <li>⚡ Simple, fast, and responsive interface</li>
            </ul>
          </div>
        </div>

        {/* Footer Section */}
        <div className="mt-12 text-center">
          <h3 className="text-xl font-semibold text-emerald-400 mb-2">
            Our Mission
          </h3>
          <p className="text-gray-300 max-w-2xl mx-auto">
            To empower individuals by giving them a secure and elegant platform
            to store their ideas and knowledge, making note-taking more
            accessible, organized, and enjoyable.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
