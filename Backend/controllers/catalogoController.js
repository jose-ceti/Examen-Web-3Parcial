const catalogoModel = require('../models/catalogoModel');

async function consultarCatalogo(req,res){
    if (!req.session.usuario) {
        return res.status(401).json({ mensaje: 'No autorizado' });
    }
    const productos = await catalogoModel.consultarCatalogo();
    res.json(productos);
}

module.exports = { consultarCatalogo };