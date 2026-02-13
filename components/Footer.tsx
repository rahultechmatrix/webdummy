export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h3 className="text-white text-xl font-bold mb-4">
            AquaConstia
          </h3>
          <p className="text-sm leading-relaxed">
            Industrial & commercial water treatment solutions —
            RO, ETP, STP and filtration plants with turnkey execution.
          </p>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-semibold mb-4">Services</h4>
          <ul className="space-y-2 text-sm">
            <li>RO Plants</li>
            <li>ETP Systems</li>
            <li>STP Systems</li>
            <li>Water Softening</li>
            <li>AMC Support</li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#services" className="hover:text-white">Services</a></li>
            <li><a href="#projects" className="hover:text-white">Projects</a></li>
            <li><a href="#consult" className="hover:text-white">Consultation</a></li>
            <li><a href="#about" className="hover:text-white">About</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>Email: info@aquaconstia.com</li>
            <li>Phone: +91-90000-00000</li>
            <li>Support: 24/7 Service</li>
          </ul>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800 py-6 text-center text-sm">
        © {new Date().getFullYear()} AquaConstia Engineering. All rights reserved.
      </div>
    </footer>
  );
}
