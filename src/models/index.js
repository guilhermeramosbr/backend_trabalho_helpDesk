const sequelize = require('../config/database');
const Usuario = require('./usuario');
const Chamado = require('./chamado');

module.exports = { sequelize, Usuario, Chamado };
