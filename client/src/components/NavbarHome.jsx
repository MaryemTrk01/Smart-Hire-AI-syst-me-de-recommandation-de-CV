import { Link } from "react-router-dom";
import { Link as ScrollLink } from "react-scroll";
import { useState } from "react";

const NavbarHome = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white fixed top-0 left-0 w-full z-10 shadow-lg">
      <div className="container mx-auto flex justify-between items-center py-4 px-1">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-700">
          <Link to="/">SmartHire</Link>
        </div>
        {/* Links */}
        <div className="hidden md:flex space-x-6">
          <ScrollLink
            to="hero"
            smooth={true}
            duration={500}
            className="text-gray-800 hover:text-blue-600 cursor-pointer"
          >
            Accueil
          </ScrollLink>
          <ScrollLink
            to="about"
            smooth={true}
            duration={500}
            className="text-gray-800 hover:text-blue-600 cursor-pointer"
          >
            À propos
          </ScrollLink>
          <ScrollLink
            to="features"
            smooth={true}
            duration={500}
            className="text-gray-800 hover:text-blue-600 cursor-pointer"
          >
            Fonctionnalités
          </ScrollLink>
          <ScrollLink
            to="contact"
            smooth={true}
            duration={500}
            className="text-gray-800 hover:text-blue-600 cursor-pointer"
          >
            Contact
          </ScrollLink>
          <Link
            to="/login"
            className="text-gray-800 hover:text-blue-600"
          >
            Connexion
          </Link>
          <Link
            to="/signup"
            className="text-gray-800 hover:text-blue-600"
          >
            S’inscrire
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            className="text-gray-700 focus:outline-none"
            aria-label="Toggle menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16m-7 6h7"
              />
            </svg>
          </button>
        </div>
      </div>
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="flex flex-col space-y-4 px-6 py-4">
            <Link to="/" className="text-gray-700 hover:text-blue-600">
              Accueil
            </Link>
            <Link to="/features" className="text-gray-700 hover:text-blue-600">
              À propos
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-blue-600">
              Fonctionnalités
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-blue-600">
              Contact
            </Link>
            <Link
            to="/login"
            className="text-gray-800 hover:text-blue-600"
          >
            Connexion
          </Link>
          <Link
            to="/signup"
            className="text-gray-800 hover:text-blue-600"
          >
            S’inscrire
          </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavbarHome;
