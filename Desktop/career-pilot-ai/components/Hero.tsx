export default function Hero() {
  return (
    <section className="min-h-[85vh] bg-slate-950 text-white flex flex-col items-center justify-center text-center px-6">

      <h1 className="text-6xl font-bold text-cyan-400">
        CareerPilot AI
      </h1>

      <p className="mt-6 max-w-3xl text-xl text-gray-300">
        Discover jobs, internships, career roadmaps, ATS-friendly resumes,
        interview preparation, and AI-powered career guidance—all in one place.
      </p>

      <div className="mt-10 flex gap-4">

        <button className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-xl font-semibold">
          Get Started
        </button>

        <button className="border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white px-8 py-4 rounded-xl">
          Learn More
        </button>

      </div>

    </section>
  );
}
