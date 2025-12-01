const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const chamadosRoutes = require('./routes/chamados');
const { sequelize } = require('./models');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/chamados', chamadosRoutes);

app.get('/health', (req, res) => res.json({ ok: true }));

module.exports = { app, sequelize };
