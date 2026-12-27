import React, { useState, useEffect } from "react";
import NavbarLoggedIn from "../components/NavbarLoggedIn";

const CVs = () => {
  const [filter, setFilter] = useState(""); // Search filter
  const [data, setData] = useState([]); // CVs data from backend
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(""); // Error state

  useEffect(() => {
    const fetchCVs = async () => {
      try {
        const response = await fetch("http://localhost:3001/emails"); // Backend API
        if (!response.ok) {
          throw new Error("Failed to fetch CVs");
        }
        const emails = await response.json();
        setData(emails);
      } catch (error) {
        console.error("Erreur lors de la récupération des emails:", error);
        setError("Erreur lors du chargement des emails.");
      } finally {
        setLoading(false);
      }
    };

    fetchCVs();
  }, []);

  // Filter the data based on the search query
  const filteredData = data.filter((cv) =>
    cv.senderName.toLowerCase().includes(filter.toLowerCase()) ||
    cv.senderEmail.toLowerCase().includes(filter.toLowerCase()) ||
    cv.jobTitle.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-900 to-blue-700 text-white">
      {/* Navbar */}
      <NavbarLoggedIn />

      <div className="container mx-auto pt-24 px-6">
        <h1 className="text-4xl font-extrabold text-center mb-8">CVs des Candidats</h1>

        {/* Search Bar */}
        <div className="mb-8 flex justify-center">
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full max-w-xl p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
            placeholder="Rechercher par nom, email ou poste..."
          />
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-white"></div>
          </div>
        ) : error ? (
          <p className="text-center text-red-500 text-lg">{error}</p>
        ) : filteredData.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredData.map((cv, index) => (
              <div
                key={index}
                className="bg-white text-gray-900 shadow-lg rounded-lg p-6 transition duration-300 hover:shadow-2xl hover:scale-105"
              >
                <h2 className="text-2xl font-bold text-blue-900 mb-2">{cv.senderName}</h2>
                <p className="text-gray-700 mb-2">
                  <span className="font-semibold">Poste ciblé:</span> {cv.jobTitle}
                </p>
                <p className="text-gray-700 mb-2">
                  <span className="font-semibold">Email:</span> {cv.senderEmail}
                </p>
                
                <a
                  href={cv.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block w-full text-center bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
                >
                  Télécharger le CV
                </a>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-300 text-lg">Aucun CV trouvé.</p>
        )}
      </div>
    </div>
  );
};

export default CVs;
