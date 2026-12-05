# Examen: Catálogo con inicio de sesión

Sistema web en Node.js, Express y MySQL. El usuario inicia sesión y, solo con la sesión activa, puede consultar un catálogo de productos guardado en la base de datos.

**Alumno:** Jose Enrique Guzman Romero · **Materia:** Programación Web · **Grupo:** 6A1

## Tecnologías

- Frontend: HTML, CSS y JavaScript (`fetch`)
- Backend: Node.js, Express 5, express-session
- Base de datos: MySQL con `mysql2`
- Patrón MVC: rutas, controladores y modelos

## API

| Método | Ruta | Qué hace | Respuestas |
|---|---|---|---|
| POST | `/cuenta` | Recibe `{ usuario, contra }` en JSON e inicia sesión | 200, 400 campos vacíos, 401 datos incorrectos |
| GET | `/catalogo` | Regresa los productos en JSON (requiere sesión) | 200, 401 no autorizado |
| POST | `/cerrar-sesion` | Destruye la sesión y borra la cookie | 200 |

## Cómo ejecutarlo

1. Crear la base de datos `examen` con las tablas `cuenta` y `catalogo`.
2. En `Backend/`, copiar `.env.example` a `.env` y llenar los datos de conexión.
3. Instalar dependencias y arrancar el servidor:

```bash
cd Backend
npm install
node app.js
```

4. Abrir http://localhost:3000

## Capturas de funcionamiento

### Inicio de sesión
![Inicio de sesión](capturas/01_inicio_sesion.png)

### Campos vacíos
![Campos vacíos](capturas/02_campos_vacios.png)

### Usuario o contraseña incorrectos
![Credenciales incorrectas](capturas/03_credenciales_incorrectas.png)

### Catálogo después de iniciar sesión
![Catálogo](capturas/04_catalogo.png)

### Después de cerrar sesión
![Sesión cerrada](capturas/05_sesion_cerrada.png)

### Entrar al catálogo sin sesión
![Catálogo sin sesión](capturas/06_catalogo_sin_sesion.png)

### Entrar al catálogo después de cerrar sesión
![Catálogo tras cerrar sesión](capturas/07_catalogo_tras_cerrar_sesion.png)

### API `/catalogo` sin sesión (401)
![API 401](capturas/08_api_catalogo_401.png)
