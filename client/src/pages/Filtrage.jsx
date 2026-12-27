import React, { useState, useEffect } from "react";

const Filtrage = () => {
  const [filter, setFilter] = useState(""); // État pour le filtre
  const [data, setData] = useState([]); // État pour les données récupérées
  const [loading, setLoading] = useState(true); // État de chargement
  const [error, setError] = useState(""); // État d'erreur

  useEffect(() => {
    // Fonction pour récupérer les emails depuis le backend
    const fetchEmails = async () => {
      try {
        const response = await fetch("http://localhost:3001/emails"); // URL du backend
        const emails = await response.json();
        setData(emails); // Mettre les données dans l'état
        setLoading(false); // Désactiver le chargement
      } catch (error) {
        console.error("Erreur lors de la récupération des emails:", error);
        setLoading(false);
        setError("Erreur lors du chargement des emails.");
      }
    };

    fetchEmails(); // Appel de la fonction pour récupérer les emails
  }, []);

  // Filtrage des données en fonction de la recherche
  const filteredData = data.filter((item) =>
    item.senderName.toLowerCase().includes(filter.toLowerCase()) ||
    item.senderEmail.toLowerCase().includes(filter.toLowerCase()) ||
    item.jobTitle.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-4xl w-full">
        <h1 className="text-2xl font-bold mb-4">Tableau filtrable</h1>

        {/* Input de filtre */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Rechercher par nom, email ou titre du poste"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Affichage du message d'erreur */}
        {error && <p className="text-red-500">{error}</p>}

        {/* Table */}
        <div className="overflow-x-auto">
          {loading ? (
            <p>Chargement...</p>
          ) : (
            <table className="min-w-full bg-white border border-gray-200">
              <thead>
                <tr className="bg-gray-200 text-gray-600 uppercase text-sm leading-normal">
                  <th className="py-3 px-6 text-left">Nom</th>
                  <th className="py-3 px-6 text-left">Email</th>
                  <th className="py-3 px-6 text-left">Titre du poste</th>
                  <th className="py-3 px-6 text-left">CV</th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm font-light">
                {filteredData.length > 0 ? (
                  filteredData.map((item, index) => (
                    <tr key={index} className="border-b border-gray-200 hover:bg-gray-100">
                      <td className="py-3 px-6 text-left">{item.senderName}</td>
                      <td className="py-3 px-6 text-left">{item.senderEmail}</td>
                      <td className="py-3 px-6 text-left">{item.jobTitle}</td>
                      <td className="py-3 px-6 text-left">
                        {item.pdfPath ? (
                          <a href={item.pdfPath} download className="text-blue-500 hover:underline">
                            Télécharger le CV
                          </a>
                        ) : (
                          <span className="text-gray-500">Pas de CV disponible</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center py-3 px-6 text-gray-500">
                      Aucune donnée correspondante trouvée.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

export default Filtrage;
