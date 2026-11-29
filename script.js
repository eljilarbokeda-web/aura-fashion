// ==========================================
// CONFIGURACIÓN
// ==========================================

// PON AQUÍ TU NÚMERO DE WHATSAPP
// IMPORTANTE:
// Colombia = 57
//
// Ejemplo:
// 573001234567

const NUMERO_WHATSAPP = "573147122064";

// AVISO DE MANTENIMIENTO (true = activo en cada carga, false = desactivado)
const AVISO_MANTENIMIENTO_ACTIVO = true;
const MENSAJE_MANTENIMIENTO = "Aviso: Estamos en mantenimiento, pero puedes seguir viendo los productos.";


// ==========================================
// PRODUCTOS
// ==========================================

const productos = [
    {
        id: 1,
        nombre: "Buso Hellstar 1",
        categoria: "HOMBRE",
        descripcion: "Comodo y de buena calidad.",
        precio: 0,
        imagen: "BUSOHELLSTAR1.jpg"
    },
    {
        id: 2,
        nombre: "Buso Hellstar 2",
        categoria: "HOMBRE",
        descripcion: "Estilo urbano y moderno.",
        precio: 0,
        imagen: "BUSOHELLSTAR2.jpg"
    },
    {
        id: 3,
        nombre: "Sudadera Hellstar 1",
        categoria: "HOMBRE",
        descripcion: "Sudadera cómoda de alta calidad.",
        precio: 0,
        imagen: "SUDADERAHELLSTAR3.jpg"
    },
    {
        id: 4,
        nombre: "Sudadera Hellstar 2",
        categoria: "HOMBRE",
        descripcion: "Diseño exclusivo y abrigado.",
        precio: 0,
        imagen: "SUDADERAHELLSTAR4.jpg"
    },
    {
        id: 5,
        nombre: "",
        categoria: "HOMBRE",
        descripcion: "Diseño exclusivo y unicomo, como solo GEF lo sabe hacer.",
        precio: 0,
        imagen: "CAMISILLAGEF.jpg"
    },
    {
        id: 6,
        nombre: "",
        categoria: "Novedades",
        descripcion: "Camisilla GEF tambien viene en Color negro tu opcion segura.",
        precio: 0,
        imagen: "CAMISILLAGEFNEGRA.jpg"
    },
    {
        id: 7,
        nombre: "",
        categoria: "Novedades",
        descripcion: "Camiseta GEF comoda suave y unica para ti.",
        precio: 0,
        imagen: "CAMISETAGEF.jpg"
    },
    {
        id: 8,
        nombre: "",
        categoria: "Novedades",
        descripcion: "Camiseta GEF blanca deslubra tu estilo.",
        precio: 0,
        imagen: "CAMISETAGEFBLANCA.jpg"
    },
    {
        id: 9,
        nombre: "",
        categoria: "Novedades",
        descripcion: "Camiseta JD estilo unico.",
        precio: 0,
        imagen: "CAMISETAJORDAN.jpg"
    },
    {
        id: 10,
        nombre: "",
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
    if (!AVISO_MANTENIMIENTO_ACTIVO) return;

    const avisoPreexistente = document.getElementById("aviso-mantenimiento");
    if (avisoPreexistente) {
        avisoPreexistente.remove();
    }

    const aviso = document.createElement("div");
    aviso.id = "aviso-mantenimiento";

    const texto = document.createElement("span");
    texto.textContent = MENSAJE_MANTENIMIENTO;

    const botonCerrar = document.createElement("button");
    botonCerrar.type = "button";
    botonCerrar.textContent = "×";
    botonCerrar.setAttribute("aria-label", "Cerrar aviso");
    botonCerrar.style.cssText = [
        "background:transparent",
        "border:none",
        "color:#451a03",
        "font-size:20px",
        "line-height:1",
        "cursor:pointer",
        "padding:0 4px"
    ].join(";");

    botonCerrar.addEventListener("click", () => {
        aviso.remove();
    });

    Object.assign(aviso.style, {
        position: "fixed",
        top: "16px",
        left: "50%",
        transform: "translateX(-50%)",
        width: "calc(100% - 32px)",
        maxWidth: "680px",
        backgroundColor: "#fef3c7",
        color: "#451a03",
        border: "1px solid #f59e0b",
        padding: "12px 16px",
        borderRadius: "10px",
        boxShadow: "0 8px 24px rgba(0, 0, 0, 0.18)",
        fontFamily: "'Montserrat', sans-serif",
        fontSize: "13px",
        fontWeight: "600",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "12px",
        zIndex: "9998"
    });

    aviso.appendChild(texto);
    aviso.appendChild(botonCerrar);
    document.body.appendChild(aviso);
}


// ==========================================
// FILTRO POR CATEGORÍA
// ==========================================

let categoriaActiva = "TODOS";

function normalizarCategoria(valor) {
    return (valor || "").trim().toUpperCase();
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
    contenedor.innerHTML = "";

    const productosFiltrados = categoriaActiva === "TODOS"
        ? productos
        : productos.filter(
            producto => normalizarCategoria(producto.categoria) === categoriaActiva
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

                    <button
                        class="add-button"
                        onclick="agregarAlCarrito(${producto.id}, this)">
                        + Añadir
                    </button>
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

function agregarAlCarrito(id, boton) {
    const producto = productos.find(producto => producto.id === id);
    const productoExistente = carrito.find(item => item.id === id);

    if (productoExistente) {
        productoExistente.cantidad++;
    } else {
        carrito.push({
            ...producto,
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

        item.innerHTML = `
            <img
                src="${producto.imagen}"
                alt="${nombreProducto}"
            >

            <div class="cart-item-info">
                <h4>
                    ${nombreProducto}
                </h4>

                <div class="cart-item-price">
                    ${formatoPrecio(producto.precio)}
                </div>

                <div class="quantity">
                    <button onclick="cambiarCantidad(${producto.id}, -1)">
                        −
                    </button>

                    <span>
                        ${producto.cantidad}
                    </span>

                    <button onclick="cambiarCantidad(${producto.id}, 1)">
                        +
                    </button>

                    <button class="remove" onclick="eliminarProducto(${producto.id})">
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

function cambiarCantidad(id, cambio) {
    const producto = carrito.find(item => item.id === id);

    if (!producto) return;

    producto.cantidad += cambio;

    if (producto.cantidad <= 0) {
        carrito = carrito.filter(item => item.id !== id);
    }

    actualizarCarrito();
}


// ==========================================
// ELIMINAR PRODUCTO
// ==========================================

function eliminarProducto(id) {
    carrito = carrito.filter(producto => producto.id !== id);
    actualizarCarrito();
}


// ==========================================
// ABRIR CARRITO
// ==========================================

function abrirCarrito() {
    document.getElementById("carrito-overlay").classList.add("active");
}


// ==========================================
// CERRAR CARRITO
// ==========================================

function cerrarCarrito() {
    document.getElementById("carrito-overlay").classList.remove("active");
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

        mensaje += `🛍️ ${nombreProducto}\n`;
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

mostrarAvisoMantenimiento();
inicializarCategorias();
filtrarPorCategoria("TODOS", false);
actualizarCarrito();