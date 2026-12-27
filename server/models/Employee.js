const mongoose = require('mongoose');

// Définition du schéma pour l'employé sans le refreshToken
const EmployeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  
})
// Création du modèle à partir du schéma
const EmployeeModel = mongoose.model("employees", EmployeeSchema);

// Export du modèle
module.exports = EmployeeModel;
