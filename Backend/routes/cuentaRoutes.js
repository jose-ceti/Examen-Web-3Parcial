const express = require('express');
const router = express.Router();
const cuentaController = require('../controllers/cuentaController');

router.post('/cuenta', cuentaController.enviarCuenta);
router.post('/cerrar-sesion', cuentaController.cerrarSesion);

module.exports = router;
