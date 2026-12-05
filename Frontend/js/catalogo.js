const catalogo = document.getElementById('tabla');
const cerrarSesionBtn = document.getElementById('cerrar');
const inicioBtn = document.getElementById('inicio');

let productos = [];

async function cargarCatalogo(){
    const respuesta = await fetch('/catalogo');

    if (respuesta.status === 401) {
        document.getElementById('sesionInvalida').classList.remove('oculto');
        return;
    }

    document.getElementById('catalogo').classList.remove('oculto');

    productos = await respuesta.json();
    catalogo.innerHTML = '';
    for (const producto of productos) {
        catalogo.innerHTML += `
        <tr>
            <td><img src="${producto.Imagen}" alt="${producto.Nombre}" class="foto">${producto.Nombre}</td>
            <td>${producto.Descripcion}</td>
            <td>${producto.Precio}</td>
            <td>${producto.Stock}</td>
        </tr>`;
    }
}

cerrarSesionBtn.addEventListener('click', async (event) => {
    const respuesta = await fetch('/cerrar-sesion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
    });
    const datos = await respuesta.json();
    if (respuesta.ok) {
        window.location.href = '/';
    } else {
        console.log(datos);
    }
});

inicioBtn.addEventListener('click', () => {
    window.location.href = '/';
});

cargarCatalogo();
