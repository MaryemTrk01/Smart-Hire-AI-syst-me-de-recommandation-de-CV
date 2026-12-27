import { Link, useNavigate } from "react-router-dom";
import PropTypes from "prop-types";

const NavbarLoggedIn = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm("Êtes-vous sûr de vouloir vous déconnecter ?")) {
      navigate("/home"); // Redirect to login page
    }
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-600">
          <Link to="/dashboard">SmartHire</Link>
        </div>

        {/* Links */}
        <div className="hidden md:flex space-x-6">
          <Link to="/dashboard" className="text-gray-700 hover:text-blue-600">
            Tableau de bord
          </Link>
          <Link to="/CVs" className="text-gray-700 hover:text-blue-600">
            CVs
          </Link>
          <Link to="/Recommondation" className="text-gray-700 hover:text-blue-600">
            Recommandation
          </Link>
        </div>

        {/* Logout Button Only */}
        <button
          onClick={handleLogout}
          className="text-gray-700 border border-red-600 px-4 py-2 rounded hover:bg-red-600 hover:text-white"
        >
          Déconnexion
        </button>
      </div>
    </nav>
  );
};

NavbarLoggedIn.propTypes = {
  setIsLoggedIn: PropTypes.func.isRequired,
};

export default NavbarLoggedIn;
