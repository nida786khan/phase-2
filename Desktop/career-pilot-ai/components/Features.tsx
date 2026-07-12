const features = [
  {
    title: "AI Job Advisor",
    description: "Find jobs based on your education, skills and experience."
  },
  {
    title: "Resume Builder",
    description: "Generate ATS-friendly resumes in minutes."
  },
  {
    title: "Country Advisor",
    description: "Compare countries, salaries and visa requirements."
  },
  {
    title: "Interview Coach",
    description: "Practice technical and HR interviews with AI."
  }
];

export default function Features() {
  return (
    <section className="bg-white py-20 px-6">
      <h2 className="text-4xl font-bold text-center text-slate-900">
        Our Features
      </h2>

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="rounded-xl border p-6 shadow hover:shadow-lg transition"
          >
            <h3 className="text-xl font-bold text-cyan-600">
              {feature.title}
            </h3>

            <p className="mt-4 text-gray-600">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}