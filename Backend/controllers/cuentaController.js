const cuentaModel = require('../models/cuentaModel');

async function enviarCuenta(req, res){
    const {usuario , contra} = req.body;
    if (!usuario?.trim() || !contra) {
        return res.status(400).json({ mensaje: 'Completa todos los campos' });
    }
    const resultado = await cuentaModel.enviarCuenta(usuario, contra);
    if (resultado.length == 0) {
        return res.status(401).json({ mensaje: 'Usuario o contraseña incorrectos' });
    }
    req.session.usuario = usuario;
    res.json({ mensaje: 'Inicio de sesión exitoso' });
}

async function cerrarSesion(req, res){
    req.session.destroy(() => {
        res.clearCookie('session.sid');
        res.json({ mensaje: 'Sesión cerrada exitosamente' });
    });
}


module.exports = { enviarCuenta, cerrarSesion };
