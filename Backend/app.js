const express = require('express');
const crypto = require('crypto');
const app = express();
const session = require('express-session');
const path = require('path');
const catalogoRoutes = require('./routes/catalogoRoutes');
const cuentaRoutes = require('./routes/cuentaRoutes');

require('dotenv').config();

// Lee el body de los formularios HTML normales (usuario=x&contra=y) y lo pone en req.body.
// extended: true permite objetos anidados. El login manda JSON, asi que aqui casi no se usa.
app.use(express.urlencoded({extended: true}))
// Lee el body que llega en JSON (el JSON.stringify del fetch) y lo convierte en objeto en req.body.
// Sin esto, req.body seria undefined y el login fallaria.
app.use(express.json())
app.use(session({
    name: 'session.sid',
    // Con el secret se FIRMA la cookie para que nadie pueda inventar o modificar un id de sesion.
    // Si no hay uno en el .env se genera uno al azar, y al reiniciar el servidor se pierden todas las sesiones.
    secret: process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex'),
    // No vuelve a guardar la sesion en cada peticion si no cambio nada.
    resave: false,
    // No crea sesion (ni manda cookie) a quien no ha iniciado sesion.
    // La sesion nace hasta que hacemos req.session.usuario = usuario en el login.
    saveUninitialized: false,
    cookie: {httpOnly: true,
        secure: false,
        // La cookie no se manda en peticiones que vienen de otros sitios (proteccion contra CSRF).
        // Solo viaja con peticiones de nuestra propia pagina o si el usuario entra con un link normal.
        sameSite: 'lax',
        maxAge: 1000 * 60 * 30
    }
}));

app.use(express.static(path.join(__dirname, '../frontend')));
app.use(catalogoRoutes);
app.use(cuentaRoutes);
 
app.listen(3000, () => {console.log("Servidor ejecutandose");});



