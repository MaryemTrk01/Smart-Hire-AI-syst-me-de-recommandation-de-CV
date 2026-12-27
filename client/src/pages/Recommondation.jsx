import { useState } from "react";
import axios from "axios";
import NavbarLoggedIn from "../components/NavbarLoggedIn";

const Recommondation = () => {
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [results, setResults] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3001/recommendations",
        {
          jobTitle,
          jobDescription,
        }
      );
      setResults(response.data);
    } catch (error) {
      console.error("Error fetching recommendations:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-900 to-blue-700 text-white">
      {/* Navbar */}
      <NavbarLoggedIn />

      <div className="container mx-auto flex flex-col justify-center items-center min-h-screen px-6">
        <h1 className="text-4xl font-extrabold text-center mb-10">
          CV Recommendation System
        </h1>

        {/* Job Form - Adjusted for Better Placement */}
        <div className="bg-white text-gray-900 shadow-lg rounded-lg p-8 max-w-3xl w-full">
          <h2 className="text-2xl font-bold mb-6 text-center text-blue-900">
            Enter Job Details
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-lg font-semibold text-gray-800">
                Job Title:
              </label>
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter job title"
                required
              />
            </div>

            <div>
              <label className="block text-lg font-semibold text-gray-800">
                Job Description:
              </label>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter job description"
                required
                rows="4"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-md font-bold text-lg hover:bg-blue-700 transition duration-300"
            >
              Get Top 3 CVs
            </button>
          </form>
        </div>

        {/* Results Section */}
        {results.length > 0 && (
          <div className="mt-12 bg-white text-gray-900 shadow-lg rounded-lg p-8 max-w-5xl w-full">
            <h2 className="text-2xl font-bold mb-6 text-center text-blue-900">
              Top 3 Recommended CVs
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map((cv, index) => (
                <div
                  key={index}
                  className="bg-white shadow-lg rounded-lg p-6 transition duration-300 hover:shadow-2xl hover:scale-105 border border-gray-200"
                >
                  <h3 className="text-xl font-bold text-blue-900 mb-2">
                    {cv.senderName}
                  </h3>
                  <p className="text-gray-600">
                    <strong>Email:</strong> {cv.senderEmail}
                  </p>
                  <p className="text-gray-600">
                    <strong>File Name:</strong> {cv.pdfName}
                  </p>

                  {/* Score Badge */}
                  <div className="flex items-center justify-between mt-4">
                    <span
                      className={`inline-block px-3 py-1 text-sm font-semibold text-white rounded-full ${
                        cv.score >= 90
                          ? "bg-green-600"
                          : cv.score >= 70
                          ? "bg-yellow-500"
                          : "bg-red-500"
                      }`}
                    >
                      Score: {cv.score.toFixed(2)}
                    </span>

                    <a
                      href={`http://localhost:3001${cv.pdfPath}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
                    >
                      View CV
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Recommondation;
