export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-2xl font-bold text-cyan-400">
          CareerPilot AI
        </h2>

        <p className="mt-3 text-gray-400">
          Your Personal AI Career Advisor
        </p>

        <div className="mt-6 flex justify-center gap-8">
          <a href="#" className="hover:text-cyan-400">Home</a>
          <a href="#" className="hover:text-cyan-400">Jobs</a>
          <a href="#" className="hover:text-cyan-400">Resume</a>
          <a href="#" className="hover:text-cyan-400">Contact</a>
        </div>

        <p className="mt-8 text-sm text-gray-500">
          © 2026 CareerPilot AI. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}