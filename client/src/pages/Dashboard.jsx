import React from "react";
import { useParams, Link } from "react-router-dom";
import { FaFileAlt, FaCheckCircle, FaQuestionCircle, FaTimesCircle } from "react-icons/fa";
import NavbarLoggedIn from "../components/NavbarLoggedIn";

const Dashboard = () => {


  // Dashboard statistics
  const stats = [
    { title: "Total des CV reçus", icon: <FaFileAlt size={50} />, description: "Un bon nombre de CV récemment.", color: "bg-blue-600" },
    { title: "Candidats Acceptés", icon: <FaCheckCircle size={50} />, description: "Candidats sélectionnés avec succès.", color: "bg-green-500" },
    { title: "En Attente", icon: <FaQuestionCircle size={50} />, description: "Candidats en attente de réponse.", color: "bg-yellow-500" },
    { title: "Refusés", icon: <FaTimesCircle size={50} />, description: "Candidats refusés.", color: "bg-red-500" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-900 to-blue-700 text-white">
      <NavbarLoggedIn />

      <div className="container mx-auto pt-24 px-6">
        <h1 className="text-4xl font-bold text-center mb-10 text-white-900">Tableau de Bord</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className={`shadow-lg rounded-lg p-6 text-white flex flex-col items-center justify-center transform transition duration-300 hover:scale-105 hover:shadow-2xl ${stat.color}`}>
              <div className="mb-4">{stat.icon}</div>
              <h2 className="text-2xl font-semibold mb-2">{stat.title}</h2>
              <p className="text-lg text-white">{stat.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white shadow-lg rounded-lg p-6 mt-10">
          <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center">Actions Rapides</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link to={`/CVs`} className="block bg-blue-700 text-white py-4 text-center rounded-lg shadow-md hover:bg-blue-800 transition duration-300 transform hover:scale-105">
              Voir les CV
            </Link>
            <Link to={`/Recommondation`} className="block bg-green-600 text-white py-4 text-center rounded-lg shadow-md hover:bg-green-700 transition duration-300 transform hover:scale-105">
              Voir les recommandations
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
