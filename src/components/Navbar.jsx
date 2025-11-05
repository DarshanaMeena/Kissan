import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const translateLoaded = useRef(false); // ✅ Track if script is already added

  useEffect(() => {
    if (!translateLoaded.current) {
      const script = document.createElement("script");
      script.src =
        "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);

      window.googleTranslateElementInit = () => {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
          },
          "google_translate_element"
        );
      };

      translateLoaded.current = true; // ✅ Prevent future loads
    }
  }, []);

  const navLinks = [
    { name: "होम", path: "/" },
    { name: "फसल मार्गदर्शन", path: "/crop-guide" },
    { name: "दवाइयाँ", path: "/crop-medicine" },
    // { name: "मौसम", path: "/mausam-salah" },
    // { name: "मंडी भाव", path: "/market" },
    { name: "योजनाएं", path: "/yojana" },
    { name: "संपर्क", path: "/contact" },
    { name: "कृषि ज्ञान", path: "/krishi-gyaan" }
  ];

  return (
    <header className="bg-green-700 text-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-wide">
          किसान<span className="text-yellow-300">Connect</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6 text-lg">
          {navLinks.map((link, index) => (
            <Link
              key={index}
              to={link.path}
              className="hover:text-yellow-300 transition"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Translate Dropdown (Only once) */}
        <div id="google_translate_element" className="ml-4 hidden md:block" />

        {/* Mobile Toggle Button */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-green-600 px-4 py-2 space-y-2 text-center">
          {navLinks.map((link, index) => (
            <Link
              key={index}
              to={link.path}
              className="block py-2 text-white hover:text-yellow-300"
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div id="google_translate_element" className="mt-2" />
        </div>
        
      )}
    </header>
  );
}
