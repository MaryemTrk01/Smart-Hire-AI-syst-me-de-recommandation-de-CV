
import React, { useState } from "react";
const AuthPage = () => {
  const handleAuthClick = () => {
    // Redirect the user to the Google OAuth authorization URL
    window.location.href = 'http://localhost:3001/AuthPage';
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="text-center p-8 bg-white rounded-lg shadow-lg max-w-md w-full">
        <h1 className="text-3xl font-bold text-blue-600 mb-4">Welcome to Google Authentication</h1>
        <p className="text-lg mb-6">Click the button below to authenticate with Google:</p>
        <button
          onClick={handleAuthClick}
          className="px-8 py-3 text-white bg-blue-600 hover:bg-blue-700 rounded-full text-xl transition duration-300"
        >
          Authenticate with Google
        </button>
      </div>
    </div>
  );
};

export default AuthPage;
