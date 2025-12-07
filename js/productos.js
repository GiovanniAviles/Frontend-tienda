const input = document.getElementById("searchInput");
const contenedor = document.getElementById("productosContainer");

function mostrarProductos(lista) {
    contenedor.innerHTML = "";

    lista.forEach(item => {
        contenedor.innerHTML += `
            <div class="producto-card">
                <img class="producto-card__img" src="${item.imagen}" />
                <h3 class="producto-card__title">${item.nombre}</h3>
                <p class="producto-card__price">$${item.precio}</p>
                <a class="producto-card__btn" href="detalle.html?id=${item.id}">Ver detalles</a>
            </div>
        `;
    });
}

mostrarProductos(productos);

// Buscador
input.addEventListener("input", () => {
    const texto = input.value.toLowerCase();
    const filtrados = productos.filter(p =>
        p.nombre.toLowerCase().includes(texto) ||
        p.categoria.toLowerCase().includes(texto)
    );
    mostrarProductos(filtrados);
});
