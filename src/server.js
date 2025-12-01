const { app, sequelize } = require('./app');
require('dotenv').config();

const PORT = process.env.PORT || 4000;

async function start() {
  try {
    // Conectar ao banco
    await sequelize.authenticate();
    console.log('Conectado ao banco');

    // Criar ou atualizar tabelas baseadas nos modelos
    await sequelize.sync({ alter: true }); // alter:true atualiza tabelas sem perder dados
    console.log('Tabelas sincronizadas');

    // Iniciar servidor
    app.listen(PORT, () => console.log(`Server rodando na porta ${PORT}`));
  } catch (err) {
    console.error('Erro ao conectar ao DB:', err);
  }
}

start();
