// ==========================================
// CONFIGURACIÓN
// ==========================================

const NUMERO_WHATSAPP = "573147122064";

// AVISO DE MANTENIMIENTO (true = activo en cada carga, false = desactivado)
const AVISO_MANTENIMIENTO_ACTIVO = true;
const MENSAJE_MANTENIMIENTO = "Estamos actualizando la tienda, pero puedes seguir viendo los productos.";


// ==========================================
// PRODUCTOS
// ==========================================

const productos = [
    {
        id: 1,
        nombre: "",
        marca: "HELLSTAR",
        categoria: "HOMBRE",
        descripcion: "Comodo y de buena calidad.",
        precio: 0,
        imagen: "BUSOHELLSTAR1.jpg",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Negro", "Gris"]
    },
    {
        id: 2,
        nombre: "",
        marca: "HELLSTAR",
        categoria: "HOMBRE",
        descripcion: "Estilo urbano y moderno.",
        precio: 0,
        imagen: "BUSOHELLSTAR2.jpg",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Negro", "Carbón"]
    },
    {
        id: 3,
        nombre: "",
        marca: "HELLSTAR",
        categoria: "HOMBRE",
        descripcion: "Sudadera cómoda de alta calidad.",
        precio: 0,
        imagen: "SUDADERAHELLSTAR3.jpg",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Negro", "Hueso"]
    },
    {
        id: 4,
        nombre: "",
        marca: "HELLSTAR",
        categoria: "HOMBRE",
        descripcion: "Diseño exclusivo y abrigado.",
        precio: 0,
        imagen: "SUDADERAHELLSTAR4.jpg",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Negro", "Gris Oscuro"]
    },
    {
        id: 5,
        nombre: "",
        marca: "GEF",
        categoria: "HOMBRE",
        descripcion: "Diseño exclusivo y unicomo, como solo GEF lo sabe hacer.",
        precio: 0,
        imagen: "CAMISILLAGEF.jpg"
    },
    {
        id: 6,
        nombre: "",
        marca: "GEF",
        categoria: "Novedades",
        descripcion: "Camisilla GEF tambien viene en Color negro tu opcion segura.",
        precio: 0,
        imagen: "CAMISILLAGEFNEGRA.jpg"
    },
    {
        id: 7,
        nombre: "",
        marca: "GEF",
        categoria: "Novedades",
        descripcion: "Camiseta GEF comoda suave y unica para ti.",
        precio: 0,
        imagen: "CAMISETAGEF.jpg"
    },
    {
        id: 8,
        nombre: "",
        marca: "GEF",
        categoria: "Novedades",
        descripcion: "Camiseta GEF blanca deslubra tu estilo.",
        precio: 0,
        imagen: "CAMISETAGEFBLANCA.jpg"
    },
    {
        id: 9,
        nombre: "",
        marca: "JORDAN",
        categoria: "Novedades",
        descripcion: "Camiseta JD estilo unico.",
        precio: 0,
        imagen: "CAMISETAJORDAN.jpg"
    },
    {
        id: 10,
        nombre: "",
        marca: "JORDAN",
        categoria: "Novedades",
        descripcion: "Blanca con la calidad de JD en su fondo.",
        precio: 0,
        imagen: "CAMISETAJORDANBLANCA.jpg"
    },
    {
        id: 11,
        nombre: "",
        categoria: "Novedades",
        descripcion: ".",
        precio: 0,
        imagen: "producto9.jpg"
    },
    {
        id: 12,
        nombre: "",
        categoria: "Novedades",
        descripcion: ".",
        precio: 0,
        imagen: "producto9.jpg"
    },
    {
        id: 13,
        nombre: "",
        categoria: "Novedades",
        descripcion: ".",
        precio: 0,
        imagen: "producto9.jpg"
    }
];


// ==========================================
// AVISO DE MANTENIMIENTO (CADA CARGA)
// ==========================================

function mostrarAvisoMantenimiento() {
    const banner = document.getElementById("maintenance-banner");
    const closeBtn = document.getElementById("maintenance-banner-close");
    const content = banner?.querySelector(".maintenance-banner__content");

    if (!banner) return;

    if (!AVISO_MANTENIMIENTO_ACTIVO) {
        banner.classList.remove("is-visible");
        return;
    }

    if (content && MENSAJE_MANTENIMIENTO) {
        content.innerHTML = `<strong>Mantenimiento:</strong> ${MENSAJE_MANTENIMIENTO}`;
    }

    banner.classList.add("is-visible");

    if (closeBtn && !closeBtn.dataset.bound) {
        closeBtn.dataset.bound = "true";
        closeBtn.addEventListener("click", () => {
            banner.classList.remove("is-visible");
        });
    }
}


// ==========================================
// FILTRO POR CATEGORÍA
// ==========================================

let categoriaActiva = "TODOS";

function normalizarCategoria(valor) {
    return (valor || "").trim().toUpperCase();
}

function perteneceACategoria(producto, categoria) {
    const filtro = normalizarCategoria(categoria);
    if (!filtro || filtro === "TODOS") return true;

    const categoriaProducto = normalizarCategoria(producto.categoria);
    return categoriaProducto === filtro;
}

function filtrarPorCategoria(categoria, hacerScroll = false) {
    categoriaActiva = normalizarCategoria(categoria) || "TODOS";

    const tituloProductos = document.getElementById("titulo-productos");
    const btnTodos = document.getElementById("btn-todos-productos");
    const tarjetasCategoria = document.querySelectorAll(".category[data-categoria]");

    tarjetasCategoria.forEach(tarjeta => {
        const catTarjeta = normalizarCategoria(tarjeta.dataset.categoria);
        tarjeta.classList.toggle(
            "is-selected",
            categoriaActiva !== "TODOS" && catTarjeta === categoriaActiva
        );
    });

    if (btnTodos) {
        btnTodos.classList.toggle("is-active", categoriaActiva === "TODOS");
    }

    if (tituloProductos) {
        if (categoriaActiva === "TODOS") {
            tituloProductos.textContent = "Productos destacados";
        } else {
            const textoFormateado =
                categoriaActiva.charAt(0) + categoriaActiva.slice(1).toLowerCase();
            tituloProductos.textContent = `Productos — ${textoFormateado}`;
        }
    }

    mostrarProductos();

    if (hacerScroll) {
        const seccionProductos = document.getElementById("productos");
        seccionProductos?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

function inicializarCategorias() {
    const tarjetasCategoria = document.querySelectorAll(".category[data-categoria]");
    tarjetasCategoria.forEach(tarjeta => {
        tarjeta.addEventListener("click", () => {
            filtrarPorCategoria(tarjeta.dataset.categoria, true);
        });
    });
}


// ==========================================
// CATÁLOGO POR MARCA / TARJETA
// ==========================================

let productoCatalogoActual = null;
let tallaSeleccionada = "";
let colorSeleccionado = "";
let imagenCatalogoActiva = "";

function obtenerMarcaProducto(producto) {
    if (producto.marca && producto.marca.trim()) {
        return producto.marca.trim().toUpperCase();
    }

    const texto = `${producto.nombre || ""} ${producto.descripcion || ""}`.toUpperCase();
    if (texto.includes("HELLSTAR")) return "HELLSTAR";
    if (texto.includes("JORDAN") || texto.includes("JD")) return "JORDAN";
    if (texto.includes("GEF")) return "GEF";

    return (producto.categoria || "GENERAL").trim().toUpperCase();
}

function obtenerProductosDeMarca(producto) {
    const marca = obtenerMarcaProducto(producto);
    const mismos = productos.filter(item => obtenerMarcaProducto(item) === marca);
    return mismos.length > 0 ? mismos : [producto];
}

function obtenerGaleriaMarca(producto, itemsMarca) {
    const propias = Array.isArray(producto.galeria) && producto.galeria.length > 0
        ? producto.galeria
        : [producto.imagen];

    const deMarca = itemsMarca.map(item => item.imagen).filter(Boolean);
    return [...new Set([...propias, ...deMarca])];
}

function abrirCatalogoProducto(id, imagenInicial = "") {
    const producto = productos.find(item => item.id === id);
    if (!producto) return;

    const overlay = document.getElementById("catalogo-producto-overlay");
    const categoriaEl = document.getElementById("catalogo-categoria");
    const contenidoEl = document.getElementById("catalogo-contenido");
    if (!overlay || !contenidoEl) return;

    productoCatalogoActual = producto;
    const marca = obtenerMarcaProducto(producto);
    const itemsMarca = obtenerProductosDeMarca(producto);
    const galeria = obtenerGaleriaMarca(producto, itemsMarca);
    const nombreProducto = producto.nombre || `${marca} #${producto.id}`;

    const tallas = Array.isArray(producto.tallas) && producto.tallas.length > 0
        ? producto.tallas
        : ["S", "M", "L", "XL"];
    const colores = Array.isArray(producto.colores) && producto.colores.length > 0
        ? producto.colores
        : ["Estándar"];

    tallaSeleccionada = tallas[0];
    colorSeleccionado = colores[0];
    imagenCatalogoActiva = imagenInicial || producto.imagen || galeria[0];

    if (categoriaEl) {
        categoriaEl.textContent = `CATÁLOGO ${marca} • ${producto.categoria}`;
    }

    contenidoEl.innerHTML = `
        <div class="catalog-grid">
            <div>
                <img
                    id="catalogo-imagen-principal"
                    src="${imagenCatalogoActiva}"
                    alt="${nombreProducto}"
                    class="catalog-image"
                >

                <div class="catalog-thumbs" id="catalogo-galeria">
                    ${galeria.map(img => `
                        <img
                            src="${img}"
                            alt="${marca}"
                            class="catalog-thumb ${img === imagenCatalogoActiva ? "is-selected" : ""}"
                            onclick="cambiarFotoCatalogo('${img}', this)"
                        >
                    `).join("")}
                </div>
            </div>

            <div>
                <h2 id="catalogo-titulo" class="product-name">${nombreProducto}</h2>
                <p class="product-description">${producto.descripcion}</p>
                <div class="price" style="margin-bottom: 12px;">${formatoPrecio(producto.precio)}</div>

                <div class="catalog-options">
                    <label>Prendas disponibles de ${marca}:</label>
                    <div class="catalog-chips" id="catalogo-items-marca">
                        ${itemsMarca.map(item => {
                            const tituloItem = item.nombre || `${marca} #${item.id}`;
                            return `
                                <button
                                    type="button"
                                    class="catalog-chip ${item.id === producto.id ? "is-selected" : ""}"
                                    onclick="abrirCatalogoProducto(${item.id})"
                                >${tituloItem}</button>
                            `;
                        }).join("")}
                    </div>

                    <label>Talla disponible:</label>
                    <div class="catalog-chips" id="catalogo-tallas">
                        ${tallas.map((talla, idx) => `
                            <button
                                type="button"
                                class="catalog-chip ${idx === 0 ? "is-selected" : ""}"
                                onclick="seleccionarOpcionCatalogo('talla', '${talla}', this)"
                            >${talla}</button>
                        `).join("")}
                    </div>

                    <label>Estilo / Color:</label>
                    <div class="catalog-chips" id="catalogo-colores">
                        ${colores.map((color, idx) => `
                            <button
                                type="button"
                                class="catalog-chip ${idx === 0 ? "is-selected" : ""}"
                                onclick="seleccionarOpcionCatalogo('color', '${color}', this)"
                            >${color}</button>
                        `).join("")}
                    </div>
                </div>

                <button
                    type="button"
                    class="buy-button"
                    onclick="agregarDesdeCatalogo()"
                >
                    + Añadir al carrito
                </button>
            </div>
        </div>
    `;

    overlay.classList.add("active");
    overlay.setAttribute("aria-hidden", "false");
}

function cambiarFotoCatalogo(rutaImagen, miniatura) {
    imagenCatalogoActiva = rutaImagen;
    const imgPrincipal = document.getElementById("catalogo-imagen-principal");
    if (imgPrincipal) {
        imgPrincipal.src = rutaImagen;
    }
    document.querySelectorAll("#catalogo-galeria .catalog-thumb").forEach(thumb => {
        thumb.classList.toggle("is-selected", thumb === miniatura);
    });
}

function seleccionarOpcionCatalogo(tipo, valor, boton) {
    if (tipo === "talla") {
        tallaSeleccionada = valor;
        document.querySelectorAll("#catalogo-tallas .catalog-chip").forEach(chip => {
            chip.classList.toggle("is-selected", chip === boton);
        });
    } else if (tipo === "color") {
        colorSeleccionado = valor;
        document.querySelectorAll("#catalogo-colores .catalog-chip").forEach(chip => {
            chip.classList.toggle("is-selected", chip === boton);
        });
    }
}

function agregarDesdeCatalogo() {
    if (!productoCatalogoActual) return;
    agregarAlCarrito(productoCatalogoActual.id, null, {
        talla: tallaSeleccionada,
        color: colorSeleccionado
    });
    cerrarCatalogoProducto();
}

function cerrarCatalogoProducto() {
    const overlay = document.getElementById("catalogo-producto-overlay");
    if (!overlay) return;
    overlay.classList.remove("active");
    overlay.setAttribute("aria-hidden", "true");
    productoCatalogoActual = null;
}


// ==========================================
// CARRITO
// ==========================================

let carrito = [];


// ==========================================
// FORMATO DE DINERO
// ==========================================

function formatoPrecio(precio) {
    if (!precio || precio <= 0) {
        return "Consultar al continuar";
    }

    return precio.toLocaleString("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0
    });
}


// ==========================================
// MOSTRAR PRODUCTOS
// ==========================================

function mostrarProductos() {
    const contenedor = document.getElementById("productos-container");
    if (!contenedor) return;

    contenedor.innerHTML = "";

    const productosFiltrados = productos.filter(producto =>
        perteneceACategoria(producto, categoriaActiva)
    );

    if (productosFiltrados.length === 0) {
        contenedor.innerHTML = `
            <p class="empty-cart">
                No hay productos en esta categoría por el momento.
            </p>
        `;
        return;
    }

    productosFiltrados.forEach(producto => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("product-card");
        tarjeta.addEventListener("click", () => abrirCatalogoProducto(producto.id));

        const nombreProducto = producto.nombre || producto.categoria;

        tarjeta.innerHTML = `
            <img
                src="${producto.imagen}"
                alt="${nombreProducto}"
                class="product-image"
            >

            <div class="product-info">
                <span class="product-category">
                    ${producto.categoria}
                </span>

                <h3 class="product-name">
                    ${nombreProducto}
                </h3>

                <p class="product-description">
                    ${producto.descripcion}
                </p>

                <div class="product-bottom">
                    <span class="price">
                        ${formatoPrecio(producto.precio)}
                    </span>

                    <div class="product-actions" onclick="event.stopPropagation()">
                        <button
                            type="button"
                            class="detail-button"
                            onclick="abrirCatalogoProducto(${producto.id})">
                            Catálogo
                        </button>
                        <button
                            type="button"
                            class="add-button"
                            onclick="agregarAlCarrito(${producto.id}, this)">
                            + Añadir
                        </button>
                    </div>
                </div>
            </div>
        `;

        contenedor.appendChild(tarjeta);
    });
}


// ==========================================
// NOTIFICACIÓN FLOTANTE (TOAST)
// ==========================================

function mostrarNotificacion(mensaje) {
    const alertaPrevia = document.getElementById("notificacion-carrito");
    if (alertaPrevia) {
        alertaPrevia.remove();
    }

    const toast = document.createElement("div");
    toast.id = "notificacion-carrito";
    toast.textContent = mensaje;

    Object.assign(toast.style, {
        position: "fixed",
        bottom: "25px",
        right: "25px",
        backgroundColor: "#111111",
        color: "#ffffff",
        padding: "14px 22px",
        borderRadius: "8px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
        fontFamily: "'Montserrat', sans-serif",
        fontSize: "14px",
        fontWeight: "600",
        zIndex: "9999",
        opacity: "0",
        transform: "translateY(10px)",
        transition: "all 0.3s ease"
    });

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = "1";
        toast.style.transform = "translateY(0)";
    }, 10);

    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(10px)";
        setTimeout(() => toast.remove(), 300);
    }, 2500);
}


// ==========================================
// AÑADIR AL CARRITO
// ==========================================

function agregarAlCarrito(id, boton, variante = {}) {
    const producto = productos.find(item => item.id === id);
    if (!producto) return;

    const talla = variante.talla || "";
    const color = variante.color || "";
    const claveItem = `${id}__${talla}__${color}`;

    const productoExistente = carrito.find(item => item.claveItem === claveItem);

    if (productoExistente) {
        productoExistente.cantidad++;
    } else {
        carrito.push({
            ...producto,
            claveItem,
            talla,
            color,
            cantidad: 1
        });
    }

    actualizarCarrito();

    mostrarNotificacion("🛍️ Añadiste una compra al carrito");

    if (boton) {
        const textoOriginal = boton.innerText;
        boton.innerText = "✓ Añadido";
        boton.style.backgroundColor = "#25D366";
        boton.style.color = "#ffffff";

        setTimeout(() => {
            boton.innerText = textoOriginal;
            boton.style.backgroundColor = "";
            boton.style.color = "";
        }, 1200);
    }
}


// ==========================================
// ACTUALIZAR CARRITO
// ==========================================

function actualizarCarrito() {
    const contenedor = document.getElementById("carrito-productos");
    const contador = document.getElementById("contador");
    const totalElemento = document.getElementById("total");

    if (!contenedor || !contador || !totalElemento) return;

    contador.textContent = carrito.reduce(
        (total, producto) => total + producto.cantidad,
        0
    );

    if (carrito.length === 0) {
        contenedor.innerHTML = `
            <p class="empty-cart">
                Tu carrito está vacío.
            </p>
        `;
        totalElemento.textContent = "$0";
        return;
    }

    contenedor.innerHTML = "";

    carrito.forEach(producto => {
        const item = document.createElement("div");
        item.classList.add("cart-item");

        const nombreProducto = producto.nombre || producto.categoria;
        const detallesVariante = [
            producto.talla ? `Talla: ${producto.talla}` : "",
            producto.color ? `Color: ${producto.color}` : ""
        ].filter(Boolean).join(" • ");

        item.innerHTML = `
            <img
                src="${producto.imagen}"
                alt="${nombreProducto}"
            >

            <div class="cart-item-info">
                <h4>
                    ${nombreProducto}
                </h4>
                ${detallesVariante ? `<p class="product-description" style="margin-bottom:6px;">${detallesVariante}</p>` : ""}

                <div class="cart-item-price">
                    ${formatoPrecio(producto.precio)}
                </div>

                <div class="quantity">
                    <button onclick="cambiarCantidad('${producto.claveItem}', -1)">
                        −
                    </button>

                    <span>
                        ${producto.cantidad}
                    </span>

                    <button onclick="cambiarCantidad('${producto.claveItem}', 1)">
                        +
                    </button>

                    <button class="remove" onclick="eliminarProducto('${producto.claveItem}')">
                        Eliminar
                    </button>
                </div>
            </div>
        `;

        contenedor.appendChild(item);
    });

    const total = carrito.reduce(
        (suma, producto) => suma + producto.precio * producto.cantidad,
        0
    );

    totalElemento.textContent = formatoPrecio(total);
}


// ==========================================
// CAMBIAR CANTIDAD
// ==========================================

function cambiarCantidad(claveItem, cambio) {
    const producto = carrito.find(item => item.claveItem === claveItem);

    if (!producto) return;

    producto.cantidad += cambio;

    if (producto.cantidad <= 0) {
        carrito = carrito.filter(item => item.claveItem !== claveItem);
    }

    actualizarCarrito();
}


// ==========================================
// ELIMINAR PRODUCTO
// ==========================================

function eliminarProducto(claveItem) {
    carrito = carrito.filter(producto => producto.claveItem !== claveItem);
    actualizarCarrito();
}


// ==========================================
// ABRIR CARRITO
// ==========================================

function abrirCarrito() {
    document.getElementById("carrito-overlay")?.classList.add("active");
}


// ==========================================
// CERRAR CARRITO
// ==========================================

function cerrarCarrito() {
    document.getElementById("carrito-overlay")?.classList.remove("active");
}


// ==========================================
// COMPRAR POR WHATSAPP
// ==========================================

function comprarWhatsApp() {
    if (carrito.length === 0) {
        alert("Tu carrito está vacío.");
        return;
    }

    let mensaje = "Hola, Aura Fashion 👋\n\n";
    mensaje += "Quiero realizar el siguiente pedido:\n\n";

    carrito.forEach(producto => {
        const nombreProducto = producto.nombre || producto.categoria;
        const subtotal = producto.precio * producto.cantidad;
        const extra = [
            producto.talla ? `Talla ${producto.talla}` : "",
            producto.color ? `Color ${producto.color}` : ""
        ].filter(Boolean).join(" | ");

        mensaje += `🛍️ ${nombreProducto}${extra ? ` (${extra})` : ""}\n`;
        mensaje += `Cantidad: ${producto.cantidad}\n`;
        mensaje += `Precio: ${formatoPrecio(producto.precio)}\n`;
        mensaje += `Subtotal: ${formatoPrecio(subtotal)}\n\n`;
    });

    const total = carrito.reduce(
        (suma, producto) => suma + producto.precio * producto.cantidad,
        0
    );

    mensaje += `💰 TOTAL: ${formatoPrecio(total)}\n\n`;
    mensaje += "Quedo atento/a para confirmar mi pedido. 😊";

    const url = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;

    window.open(url, "_blank");
}


// ==========================================
// BOTÓN CONTACTAR WHATSAPP
// ==========================================

function contactarWhatsApp() {
    const mensaje = "Hola Aura Fashion 👋, quiero obtener información sobre sus productos.";
    const url = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;

    window.open(url, "_blank");
}


// ==========================================
// INICIAR PÁGINA
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
    mostrarAvisoMantenimiento();
    inicializarCategorias();
    filtrarPorCategoria("TODOS", false);
    actualizarCarrito();

    document.getElementById("catalogo-producto-overlay")?.addEventListener("click", (e) => {
        if (e.target.id === "catalogo-producto-overlay") {
            cerrarCatalogoProducto();
        }
    });
});