const router = require('express').Router();

const usuarioController = require('./controller/usuarioController');

router.get('/', (req, res) => { res.send("O servidor está rodando!") });

module.exports = router;