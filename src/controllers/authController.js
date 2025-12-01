const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Usuario } = require('../models');
require('dotenv').config();

const perfisValidos = ['aluno', 'tecnico', 'admin'];

module.exports = {
  async register(req, res) {
    try {
      const { nome, email, senha, perfil } = req.body;

      // Validação de perfil
      if (!perfisValidos.includes(perfil)) {
        return res.status(400).json({
          message: `Perfil inválido. Valores válidos: ${perfisValidos.join(', ')}`
        });
      }

      // Verificar se email já existe
      const exists = await Usuario.findOne({ where: { email } });
      if (exists) return res.status(400).json({ message: 'Email já cadastrado' });

      // Criptografar senha
      const hashed = await bcrypt.hash(senha, 8);

      // Criar usuário
      const user = await Usuario.create({ nome, email, senha: hashed, perfil });

      return res.status(201).json({
        id: user.id,
        nome: user.nome,
        email: user.email,
        perfil: user.perfil
      });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  },

  async login(req, res) {
    try {
      const { email, senha } = req.body;

      const user = await Usuario.findOne({ where: { email } });
      if (!user) return res.status(400).json({ message: 'Usuário não encontrado' });

      const valid = await bcrypt.compare(senha, user.senha);
      if (!valid) return res.status(401).json({ message: 'Senha inválida' });

      const token = jwt.sign(
        { id: user.id, perfil: user.perfil },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
      );

      return res.json({
        token,
        user: { id: user.id, nome: user.nome, email: user.email, perfil: user.perfil }
      });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }
};
