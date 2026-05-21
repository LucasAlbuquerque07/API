const express = require('express');

const router = express.Router();

const usuarioController = require('../controllers/usuarioController');

router.get('/usuarios', usuarioController.listarUsuarios);

router.post('/usuarios', usuarioController.criarUsuario);

router.get('/usuarios/tipo/:tipo', usuarioController.listarPorTipo);

router.put('/usuarios/:id', usuarioController.atualizarUsuario);

router.delete('/usuarios/:id', usuarioController.deletarUsuario);

module.exports = router;