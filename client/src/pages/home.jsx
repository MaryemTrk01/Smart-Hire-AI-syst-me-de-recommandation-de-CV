import React from "react"; // Correct import
import { Link } from "react-router-dom";
import NavbarHome from "../components/NavbarHome"; // Ensure the correct path to NavbarHome

const Home = () => {
  return (
    <div className="bg-gray-100">
      {/* Insert Navbar at the top */}
      <NavbarHome />

      <div
       id="hero" className="relative bg-cover bg-center min-h-screen flex items-center justify-center h-3/4"
      style={{
        backgroundImage: "url('src/assets/cvim5.jpeg')", // Image d'arrière-plan
        backgroundSize: "cover", // L'image couvre toute la section
        backgroundRepeat: "no-repeat", // Pas de répétition
        backgroundPosition: "center", // Centrage parfait de l'image
      }}
    >
 {/* Ombre blanche animée */}
 <div className="absolute inset-0 bottom-0 h-full bg-gradient-to-t from-white via-transparent to-transparent "></div>
      {/* Overlay - Assombrir l'arrière plan */}
      <div className="absolute inset-0 bg-black bg-opacity-20"></div>

      {/* Conteneur Principal */}
      <div className="relative bg-black bg-opacity-85 text-white rounded-xl  text-center p-12 md:p-16  max-w-2xl">
        {/* Titre */}
        <h1 className="text-3xl md:text-4xl font-bold mb-6">
          Simplifiez Votre Recrutement
        </h1>

        {/* Décoration - Divider */}
        <div className="w-20 h-1 bg-blue-500 mx-auto mb-6"></div>

        {/* Texte de description */}
        <p className="text-lg md:text-xl mb-8">
          Filtrez et triez les CV facilement
        </p>

        {/* Bouton  */}
        <Link
          to="/signup"
          className="bg-blue-500 text-black px-6 py-3 rounded-full font-bold text-lg drop-shadow-[0_6px_8px_rgba(135,206,250,0.5)] hover:bg-blue-600 hover:drop-shadow-[0_6px_8px_rgba(135,206,250,0.8)] transition duration-300"
        >
          Créer Un Compte
        </Link>
      </div>
    </div>
 
{/* About Section */}
<section id="about" className="bg-gray-200 text-blue min-h-screen flex items-center justify-center px-6">
  <div className="max-w-6xl flex flex-col md:flex-row items-center gap-12">
    {/* Image */}
    <div className="w-full md:w-1/2 flex justify-center">
      <img
        src="src/assets/cvs.jpg"
        alt="À propos"
        className="rounded-full shadow-xl w-3/4 "
      />
    </div>

    {/* Texte */}
    <div className="w-full md:w-1/2 text-center md:text-left">
      <h2 className="text-5xl font-bold mb-4  text-blue-950">  {/* Augmenter la taille du titre */}
        À Propos de Nous
      </h2>

      {/* Décoration sous le titre */}
      <div className="w-24 h-1 bg-blue-500 mb-6"></div>

      <p className="text-xl leading-relaxed">  {/* Augmenter la taille du texte */}
        Notre plateforme révolutionne le recrutement en offrant aux entreprises
        des outils avancés pour filtrer et trier efficacement les CV des
        candidats. Simplifiez votre processus de recrutement avec notre solution
        innovante, conçue pour économiser du temps et des ressources.
      </p>
    </div>
  </div>
</section>



     {/* Features Section */}
<section id="features" className="bg-gray-100 flex flex-col justify-center items-center min-h-screen text-center px-6 py-12">
  <h2 className="text-4xl font-extrabold text-blue-950 mb-12">Nos fonctionnalités principales</h2>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
    {/* Card 1 */}
    <div className="bg-white p-8 rounded-xl shadow-lg transform transition duration-300 hover:scale-105 hover:shadow-2xl">
      <div className="flex justify-center mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
          <path d="M17 2H3a1 1 0 00-1 1v14a1 1 0 001 1h14a1 1 0 001-1V3a1 1 0 00-1-1zm-7 12H4v-2h6v2zm0-4H4v-2h6v2zm7 4h-6v-2h6v2zm0-4h-6v-2h6v2z" />
        </svg>
      </div>
      <h3 className="text-2xl font-semibold text-gray-800 mb-3">Extraction automatique</h3>
      <p className="text-gray-600">
        Recevez automatiquement tous les CV envoyés à votre e-mail professionnel.
      </p>
    </div>

    {/* Card 2 */}
    <div className="bg-white p-8 rounded-xl shadow-lg transform transition duration-300 hover:scale-105 hover:shadow-2xl">
      <div className="flex justify-center mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
          <path d="M11 12a3 3 0 10-6 0 3 3 0 006 0z" />
          <path fillRule="evenodd" d="M3 6a1 1 0 011-1h12a1 1 0 011 1v8a1 1 0 01-1 1H4a1 1 0 01-1-1V6z" clipRule="evenodd" />
        </svg>
      </div>
      <h3 className="text-2xl font-semibold text-gray-800 mb-3">Filtrage intelligent</h3>
      <p className="text-gray-600">
        Classez les CV par compétences, expériences et scores d’adéquation.
      </p>
    </div>

    {/* Card 3 */}
    <div className="bg-white p-8 rounded-xl shadow-lg transform transition duration-300 hover:scale-105 hover:shadow-2xl">
      <div className="flex justify-center mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 2a8 8 0 100 16 8 8 0 000-16zM10 4a6 6 0 110 12 6 6 0 010-12z" />
        </svg>
      </div>
      <h3 className="text-2xl font-semibold text-gray-800 mb-3">Recommandations IA</h3>
      <p className="text-gray-600">
        Obtenez une sélection des meilleurs profils pour chaque offre d’emploi.
      </p>
    </div>
  </div>
</section>



{/* Contact Section */}
<section id="contact" className="bg-gray-200 flex flex-col justify-center items-center min-h-screen text-center px-6 py-12">
  <h2 className="text-4xl font-bold mb-6 text-blue-950">Contactez-nous</h2>
  <p className="text-lg mb-8 text-gray-700">Avez-vous des questions ou des besoins spécifiques ? Nous sommes à votre écoute !</p>
  
  <form className="max-w-xl w-full space-y-6">
    <div className="mb-4">
      <input
        type="text"
        placeholder="Nom complet"
        className="w-full px-6 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
      />
    </div>
    <div className="mb-4">
      <input
        type="email"
        placeholder="Adresse e-mail"
        className="w-full px-6 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
      />
    </div>
    <div className="mb-4">
      <textarea
        placeholder="Votre message"
        className="w-full px-6 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200"
        rows="4"
      ></textarea>
    </div>
    <button className="bg-blue-900 text-white px-8 py-3 rounded-lg font-bold transition duration-300 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
      Envoyer
    </button>
  </form>
</section>


      {/* Footer Section */}
      <footer className="bg-blue-700 text-white text-center py-4">
        <p className="text-sm">
          © {new Date().getFullYear()} SmartHire. Tous droits réservés.
        </p>
      </footer>
    </div>
  );
};
export default Home;
