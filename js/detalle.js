// Obtener parámetros de la URL
const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get("id"));

const contenedor = document.getElementById("detalleContainer");

// Buscar producto por ID
const producto = productos.find(p => p.id === id);

if (!producto) {
    contenedor.innerHTML = `<p>Producto no encontrado.</p>`;
} else {
    contenedor.innerHTML = `
        <div class="detalle__card">
            <img class="detalle__img" src="${producto.imagen}" />
            <h2 class="detalle__title">${producto.nombre}</h2>
            <p class="detalle__price">$${producto.precio}</p>
            <p class="detalle__desc">${producto.descripcion}</p>
            <a class="detalle__btn" href="productos.html">Volver</a>
        </div>
    `;
}
