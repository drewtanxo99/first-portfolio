import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="w-full bg-blue-950 text-gray-200 py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        {/* LEFT — BRAND */}
        <div className="text-center md:text-left">
          <h2 className="text-lg font-semibold">© 2025 Tanchhohang Limbu</h2>
          <p className="text-sm text-gray-300">Designer & Developer</p>
        </div>

        {/* RIGHT — NAV LINKS */}
        <div className="flex gap-6 text-sm">
          <Link to="/about" className="hover:text-white transition">About</Link>
          <Link to="/skills" className="hover:text-white transition">Skills</Link>
          <Link to="/projects" className="hover:text-white transition">Projects</Link>
          <Link to="/contact" className="hover:text-white transition">Contact</Link>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
