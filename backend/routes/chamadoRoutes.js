const express = require('express');

const chamadoController = require('../controllers/chamadoController');

const router = express.Router();

router.get('/', chamadoController.listarChamados);
router.get('/:id', chamadoController.buscarChamado);
router.post('/', chamadoController.criarChamado);
router.put('/:id', chamadoController.atualizarChamado);
router.delete('/:id', chamadoController.excluirChamado);

module.exports = router;