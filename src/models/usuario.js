const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Usuario = sequelize.define('Usuario', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nome: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  senha: { type: DataTypes.STRING, allowNull: false },
  perfil: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'aluno',
    validate: {
      isIn: [['aluno', 'tecnico', 'admin']] // valida apenas esses valores
    }
  }
}, {
  tableName: 'usuarios',
  timestamps: false
});

module.exports = Usuario;
