const error = document.getElementById('error');

function mostrarError(mensaje) {
    error.textContent = mensaje;
    error.classList.remove('oculto');
}


document.getElementById('confirmar').addEventListener('click', async (evento) => {
    evento.preventDefault();
    const usuario = document.getElementById('usuario').value;
    const contra = document.getElementById('contra').value;

    if (!usuario.trim() || !contra) {
        mostrarError('Completa todos los campos');
        return;
    }

    try {
        const respuesta = await fetch('/cuenta', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ usuario, contra })
        });
        const datos = await respuesta.json();
        if (respuesta.ok) {
            window.location.href = '/catalogo.html';
        } else {
            mostrarError(datos.mensaje);
        }
    } catch {
        mostrarError('No se pudo conectar con el servidor');
    }
});
