export default function Services() {
  const list = [
    "RO Plants",
    "ETP Systems",
    "STP Systems",
    "Water Softening",
    "Filtration Systems",
    "AMC Support",
  ];

  return (
    <section id="services" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-12 text-center">
          Our Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {list.map((s) => (
            <div
              key={s}
              className="p-8 border rounded-2xl hover:shadow-2xl transition"
            >
              <h3 className="text-xl font-semibold mb-3">{s}</h3>
              <p className="text-slate-600">
                Design, installation and lifecycle maintenance.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
