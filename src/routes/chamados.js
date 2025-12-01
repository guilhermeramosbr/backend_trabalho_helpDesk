const express = require('express');
const router = express.Router();
const ChamadoController = require('../controllers/chamadoController');
const auth = require('../middlewares/authMiddleware');

// Rotas de chamados
router.post('/', auth, ChamadoController.create);
router.get('/me', auth, ChamadoController.listUser);
router.get('/', auth, ChamadoController.listAll);
router.patch('/:id/status', auth, ChamadoController.updateStatus);
router.put('/:id', auth, ChamadoController.update);
router.delete('/:id', auth, ChamadoController.delete);

module.exports = router;
