const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Usuario = require('./usuario');

const Chamado = sequelize.define('Chamado', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  titulo: { type: DataTypes.STRING, allowNull: false },
  descricao: { type: DataTypes.TEXT },
  categoria: { type: DataTypes.STRING },
  prioridade: { type: DataTypes.STRING },
  status: { type: DataTypes.STRING, defaultValue: 'Aberto' },
  criado_em: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  atualizado_em: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  usuario_id: { type: DataTypes.INTEGER }
}, {
  tableName: 'chamados',
  timestamps: false
});

Chamado.belongsTo(Usuario, { foreignKey: 'usuario_id', as: 'usuario' });
Usuario.hasMany(Chamado, { foreignKey: 'usuario_id', as: 'chamados' });

module.exports = Chamado;
