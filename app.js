let productos = [];
let carrito = [];

// Cargar productos desde JSON
fetch("productos.json")
  .then((res) => res.json())
  .then((data) => {
    productos = data;
    renderProductos();
  });

// Renderizar productos
function renderProductos() {
  const contenedor = document.getElementById("productos");
  contenedor.innerHTML = "";
  productos.forEach((p) => {
    const card = document.createElement("div");
    card.classList.add("producto");
    card.innerHTML = `
      <img src="${p.imagen}" alt="${p.nombre}">
      <h3>${p.nombre}</h3>
      <p>${p.precio} €</p>
      <button onclick="agregarCarrito(${p.id})">Agregar al carrito</button>
    `;
    contenedor.appendChild(card);
  });
}

// Agregar al carrito
function agregarCarrito(id) {
  const item = productos.find((p) => p.id === id);
  carrito.push(item);
  document.getElementById("cartCount").innerText = carrito.length;

  Swal.fire({
    icon: "success",
    title: "Agregado",
    text: `${item.nombre} se añadió al carrito`,
  });
}

// Mostrar carrito
document.getElementById("btnCarrito").addEventListener("click", () => {
  if (carrito.length === 0) {
    Swal.fire("Carrito vacío", "Agrega algún set primero", "info");
    return;
  }

  let resumen = "";
  let total = 0;
  carrito.forEach((item, i) => {
    resumen += `${i + 1}. ${item.nombre} - ${item.precio} €\n`;
    total += item.precio;
  });

  Swal.fire({
    title: "Tu carrito",
    text: resumen + `\nTotal: ${total} €`,
    showCancelButton: true,
    confirmButtonText: "Finalizar compra",
    cancelButtonText: "Seguir comprando",
  }).then((result) => {
    if (result.isConfirmed) {
      document.getElementById("checkoutForm").classList.remove("hidden");
    }
  });
});

// Procesar checkout
document.getElementById("formCheckout").addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const email = document.getElementById("email").value;

  Swal.fire({
    icon: "success",
    title: "Compra realizada",
    html: `Gracias <b>${nombre}</b>!<br>Recibirás confirmación en <b>${email}</b>.`,
  });

  carrito = [];
  document.getElementById("cartCount").innerText = 0;
  document.getElementById("checkoutForm").classList.add("hidden");
});
