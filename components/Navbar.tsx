export default function Navbar() {
  return (
    <div className="fixed top-0 w-full bg-white/90 backdrop-blur border-b z-50">
      <div className="max-w-7xl mx-auto flex justify-between px-6 py-4">
        <div className="font-bold text-2xl">AquaConstia</div>
        <div className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#services">Services</a>
          <a href="#consult">Consult</a>
        </div>
      </div>
    </div>
  );
}
