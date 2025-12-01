const { Chamado, Usuario } = require('../models');

module.exports = {
  async create(req, res) {
    try {
      const { titulo, descricao, categoria, prioridade } = req.body;
      const chamado = await Chamado.create({ 
        titulo, descricao, categoria, prioridade, usuario_id: req.userId 
      });
      return res.status(201).json(chamado);
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  },

  async listUser(req, res) {
    try {
      const chamados = await Chamado.findAll({ 
        where: { usuario_id: req.userId }, 
        include: [{ model: Usuario, as: 'usuario', attributes: ['id', 'nome', 'email'] }] 
      });
      return res.json(chamados);
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  },

  async listAll(req, res) {
    try {
      if (req.userPerfil !== 'tecnico') return res.status(403).json({ message: 'Acesso negado' });
      const chamados = await Chamado.findAll({ 
        include: [{ model: Usuario, as: 'usuario', attributes: ['id', 'nome', 'email'] }] 
      });
      return res.json(chamados);
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  },

  async updateStatus(req, res) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const chamado = await Chamado.findByPk(id);
      if (!chamado) return res.status(404).json({ message: 'Chamado não encontrado' });

      chamado.status = status;
      chamado.atualizado_em = new Date();
      await chamado.save();
      return res.json(chamado);
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  },

  async update(req, res) {
    try {
      const { id } = req.params;
      const { titulo, descricao, categoria, prioridade, status } = req.body;
      const chamado = await Chamado.findByPk(id);
      if (!chamado) return res.status(404).json({ message: 'Chamado não encontrado' });

      if (req.userId !== chamado.usuario_id && req.userPerfil !== 'tecnico') {
        return res.status(403).json({ message: 'Acesso negado' });
      }

      chamado.titulo = titulo || chamado.titulo;
      chamado.descricao = descricao || chamado.descricao;
      chamado.categoria = categoria || chamado.categoria;
      chamado.prioridade = prioridade || chamado.prioridade;
      chamado.status = status || chamado.status;
      chamado.atualizado_em = new Date();

      await chamado.save();
      return res.json(chamado);
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  },

  async delete(req, res) {
    try {
      const { id } = req.params;
      const chamado = await Chamado.findByPk(id);
      if (!chamado) return res.status(404).json({ message: 'Chamado não encontrado' });

      if (req.userId !== chamado.usuario_id && req.userPerfil !== 'tecnico') {
        return res.status(403).json({ message: 'Acesso negado' });
      }

      await chamado.destroy();
      return res.json({ message: 'Chamado deletado com sucesso' });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  }
};
