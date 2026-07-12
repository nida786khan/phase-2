export default function Navbar() {
  return (
    <nav className="w-full bg-slate-900 border-b border-slate-700">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        <h1 className="text-2xl font-bold text-cyan-400">
          CareerPilot AI
        </h1>

        <ul className="flex gap-8 text-white">
          <li className="hover:text-cyan-400 cursor-pointer">Home</li>
          <li className="hover:text-cyan-400 cursor-pointer">Jobs</li>
          <li className="hover:text-cyan-400 cursor-pointer">Countries</li>
          <li className="hover:text-cyan-400 cursor-pointer">Resume</li>
          <li className="hover:text-cyan-400 cursor-pointer">About</li>
        </ul>

        <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-5 py-2 rounded-lg">
          Login
        </button>

      </div>
    </nav>
  );
}