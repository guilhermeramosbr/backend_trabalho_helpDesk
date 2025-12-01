const { DataTypes } = require('sequelize');
const sequelize = require('../config/database'); // IMPORTA SEU SEQUELIZE CONFIG

const Usuario = sequelize.define('Usuario', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nome: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  senha: { type: DataTypes.STRING, allowNull: false },
  perfil: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'usuario',
    validate: {
      isIn: [['usuario', 'tecnico']] // só permite esses dois
    }
  }
}, {
  tableName: 'usuarios',
  timestamps: false
});

module.exports = Usuario;
