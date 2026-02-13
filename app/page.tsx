// =============================
// CONSTIA-STYLE WATER LANDING PAGE
// Single File — Working Buttons + Form
// =============================
import CConsultSection from "@/components/CConsultSection";

export default function ConstiaStyleWaterHome() {
  return (
    <div className="bg-white text-slate-900">
      <CNavbar />
      <CHero />
      <CTrustBar />
      <CServices />
      <CAboutSplit />
      <CStatsDark />
      <CProjects />
      <CTestimonial />
      <CConsultSection />
      <CFooter />
    </div>
  );
}

// =============================
// NAVBAR
// =============================
function CNavbar() {
  return (
    <div className="fixed top-0 w-full bg-white/90 backdrop-blur border-b z-50">
      <div className="max-w-7xl mx-auto flex justify-between px-6 py-4">
        <div className="font-bold text-2xl">AquaConstia</div>
        <div className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#consult" className="bg-blue-600 text-white px-5 py-2 rounded-xl">
            Get Quote
          </a>
        </div>
      </div>
    </div>
  );
}

// =============================
// HERO
// =============================
function CHero() {
  return (
    <section className="pt-36 pb-28 bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-700 text-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 px-6 items-center">
        <div>
          <p className="uppercase text-sm opacity-80 mb-6">
            Water Engineering Experts
          </p>

          <h1 className="text-6xl font-extrabold mb-8">
            Smart & Sustainable
            <br /> Water Treatment
            <br /> Solutions
          </h1>

          <p className="text-lg opacity-90 mb-10 max-w-xl">
            Turnkey RO, ETP & STP plants with design and lifecycle maintenance.
          </p>

          <div className="flex gap-5">
            <a href="#consult" className="bg-white text-slate-900 px-7 py-4 rounded-xl font-semibold shadow-xl">
              Request Proposal
            </a>
            <a href="#projects" className="border border-white/40 px-7 py-4 rounded-xl">
              View Projects
            </a>
          </div>
        </div>

        <div className="h-[420px] rounded-3xl bg-white/10 backdrop-blur shadow-2xl" />
      </div>
    </section>
  );
}

// =============================
function CTrustBar() {
  return (
    <section className="py-14 border-b bg-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-10 opacity-60 text-center text-sm font-semibold">
        <div>ISO Certified</div>
        <div>Govt Projects</div>
        <div>Industrial Plants</div>
        <div>900+ Clients</div>
        <div>Pan India</div>
      </div>
    </section>
  );
}

// =============================
function CServices() {
  const list = ["RO Plants","ETP Systems","STP Systems","Softening","Filtration","AMC"];

  return (
    <section id="services" className="py-28">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        {list.map(s => (
          <div key={s} className="p-10 rounded-3xl border hover:shadow-2xl hover:-translate-y-2 transition">
            <div className="text-2xl font-semibold mb-4">{s}</div>
            <p className="text-slate-600">Engineering & maintenance services.</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// =============================
function CAboutSplit() {
  return (
    <section id="about" className="py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 px-6">
        <div className="h-[420px] rounded-3xl bg-slate-300 shadow-xl" />
        <div>
          <h3 className="text-4xl font-bold mb-6">Engineering Excellence</h3>
          <p className="text-slate-600">
            High-performance treatment plants for industries & municipalities.
          </p>
        </div>
      </div>
    </section>
  );
}

// =============================
function CStatsDark() {
  const stats = [["120+","Plants"],["900+","Clients"],["18","Years"],["24/7","Support"]];

  return (
    <section className="py-24 bg-slate-900 text-white grid md:grid-cols-4 gap-10 text-center">
      {stats.map(s => (
        <div key={s[1]}>
          <div className="text-5xl font-bold">{s[0]}</div>
          <div className="opacity-70">{s[1]}</div>
        </div>
      ))}
    </section>
  );
}

// =============================
function CProjects() {
  return (
    <section id="projects" className="py-28">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        {[1,2,3].map(i => (
          <div key={i} className="rounded-3xl shadow-xl overflow-hidden">
            <div className="h-64 bg-slate-300"/>
            <div className="p-8">
              <div className="font-semibold text-xl">Industrial RO Plant</div>
              <p className="text-slate-600">500 KLD</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// =============================
function CTestimonial() {
  return (
    <section className="py-28 bg-slate-50 text-center">
      <p className="text-2xl font-medium mb-4">
        “Outstanding execution and plant performance.”
      </p>
      <div className="font-bold">— Industrial Client</div>
    </section>
  );
}

// =============================
// CONSULT FORM (ONLY ONE VERSION)
// =============================

// =============================
function CFooter() {
  return (
    <footer className="bg-slate-950 text-slate-400 text-center py-12">
      © {new Date().getFullYear()} AquaConstia Engineering
    </footer>
  );
}
