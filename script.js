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
const URL_ESTADOS_SHEETS = "https://script.google.com/macros/s/AKfycbwuNfVsIjdj9WgEH3Q681G3BY3IF-QBoMiACgxQuMbNAHQ2C7nqzPLUl9k4Y8-qF1eC/exec";

// AVISO DE MANTENIMIENTO (true = activo en cada carga, false = desactivado)
const AVISO_MANTENIMIENTO_ACTIVO = true;
const MENSAJE_MANTENIMIENTO = "Estamos actualizando la tienda, pero puedes seguir viendo los productos.";

// ORDEN DE MARCAS PARA MOSTRAR EN ORDEN
const ORDEN_MARCAS = ["HELLSTAR", "GEF", "JORDAN", "NIKE", "ADIDAS", "GODSPEED","EMOTION","TRAPSTAR"];

// LOGO DE CADA MARCA (todos en formato .jpg)
const LOGOS_MARCAS = {
    HELLSTAR: "LOGOHELLSTAR.jpg",
    GEF: "LOGOGEF.jpg",
    JORDAN: "LOGOJORDAN.jpg",
    NIKE: "LOGONIKE.jpg",
    ADIDAS: "LOGOADIDAS.jpg",
    GODSPEED: "LOGOGODSPEED.jpg",
    EMOTION: "LOGOEMOTION.jpg",
    TRAPSTAR: "LOGOTRAPSTAR.jpg"
};

// IMAGEN DE RESPALDO POR MARCA (si no hay logo disponible)
const IMAGEN_PRINCIPAL_MARCA = {
    HELLSTAR: "BUSOHELLSTAR1.jpg",
    GEF: "CAMISILLAGEF.jpg",
    JORDAN: "CAMISETAJORDAN.jpg",
    NIKE: "CAMISETANIKENEGRO.jpg",
    ADIDAS: "CAMISETAADIDASNEGRO.jpg",
    GODSPEED: "GODSPEED1.jpg"
};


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
        precio: 185000,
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
        precio: 185000,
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
        precio: 145000,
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
        precio: 145000,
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
        precio: 45000,
        imagen: "CAMISILLAGEF.jpg"
    },
    {
        id: 6,
        nombre: "",
        marca: "GEF",
        categoria: "HOMBRE",
        descripcion: "Camisilla GEF tambien viene en Color negro tu opcion segura.",
        precio: 45000,
        imagen: "CAMISILLAGEFNEGRA.jpg"
    },
    {
        id: 7,
        nombre: "",
        marca: "GEF",
        categoria: "HOMBRE",
        descripcion: "Camiseta GEF comoda suave y unica para ti.",
        precio: 95000,
        imagen: "CAMISETAGEF.jpg"
    },
    {
        id: 8,
        nombre: "",
        marca: "GEF",
        categoria: "HOMBRE",
        descripcion: "Camiseta GEF blanca deslubra tu estilo.",
        precio: 95000,
        imagen: "CAMISETAGEFBLANCA.jpg"
    },
    {
        id: 9,
        nombre: "",
        marca: "JORDAN",
        categoria: "HOMBRE",
        descripcion: "Camiseta JD estilo unico.",
        precio: 75000,
        imagen: "CAMISETAJORDAN.jpg"
    },
    {
        id: 10,
        nombre: "",
        marca: "JORDAN",
        categoria: "HOMBRE",
        descripcion: "Blanca con la calidad de JD en su fondo.",
        precio: 76000,
        imagen: "CAMISETAJORDANBLANCA.jpg"
    },
    {
        id: 14,
        nombre: "Camiseta Nike 1",
        marca: "NIKE",
        categoria: "HOMBRE",
        descripcion: "Camiseta Nike cómoda y versátil para el día a día.",
        precio: 80000,
        imagen: "CAMISETANIKENEGRO.jpg",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Negro", "Blanco"]
    },
    {
        id: 15,
        nombre: "Buso Nike 1",
        marca: "NIKE",
        categoria: "HOMBRE",
        descripcion: "Estilo deportivo y urbano con el sello de Nike.",
        precio: 148000,
        imagen: "BUSONIKENEGRO.jpg",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Negro", "Gris"]
    },
    {
        id: 16,
        nombre: "Camiseta Adidas 1",
        marca: "ADIDAS",
        categoria: "HOMBRE",
        descripcion: "Camiseta Adidas fresca y cómoda con estilo clásico.",
        precio: 0,
        imagen: "CAMISETAADIDASNEGRO.jpg",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Negro", "Blanco"]
    },
    {
        id: 17,
        nombre: "Buso Adidas 1",
        marca: "ADIDAS",
        categoria: "HOMBRE",
        descripcion: "Prenda Adidas cómoda y moderna para cualquier ocasión.",
        precio: 0,
        imagen: "BUSOADIDASNEGRO.jpg",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Negro", "Azul","ROJA"]
    },
    {
        id: 18,
        nombre: "",
        marca: "GODSPEED",
        categoria: "HOMBRE",
        descripcion: "Vista delantera de la camiseta Godspeed.",
        precio: 90000,
        imagen: "GODSPEED1.jpg",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Negro", "Azul","ROJA"]
    },
    {
        id: 19,
        nombre: "",
        marca: "GODSPEED",
        categoria: "HOMBRE",
        descripcion: "Vista trasera de la camiseta Godspeed.",
        precio: 90000,
        imagen: "GODSPEED2.jpg",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Negro", "Azul","ROJA"]
    },
     {
        id: 20,
        nombre: "",
        marca: "GODSPEED",
        categoria: "HOMBRE",
        descripcion: "Vista delantera de la camiseta Godspeed.",
        precio: 90000,
        imagen: "GODSPEED3.jpg",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Negro", "Azul","ROJA"]
    },
     {
        id: 21,
        nombre: "",
        marca: "GODSPEED",
        categoria: "HOMBRE",
        descripcion: "Vista trasera de la camiseta Godspeed.",
        precio: 90000,
        imagen: "GODSPEED4.jpg",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Negro", "Azul","ROJA"]
    },
    {
        id: 22,
        nombre: "",
        marca: "GODSPEED",
        categoria: "HOMBRE",
        descripcion: "Vista delantera de la camiseta Godspeed.",
        precio: 90000,
        imagen: "GODSPEED5.jpg",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Negro", "Azul","ROJA"]
    },
    {
        id: 23,
        nombre: "",
        marca: "GODSPEED",
        categoria: "HOMBRE",
        descripcion: "Vista trasera de la camiseta Godspeed.",
        precio: 90000,
        imagen: "GODSPEED6.jpg",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Negro", "Azul","ROJA"]
    },
     {
        id: 24,
        nombre: "",
        marca: "TRAPSTAR",
        categoria: "HOMBRE",
        descripcion: "Vista delantera de la camiseta Godspeed.",
        precio: 90000,
        imagen: "TRAPSTAR1.jpg",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Negro", "Azul"]
    },
    {
        id: 25,
        nombre: "",
        marca: "TRAPSTAR",
        categoria: "HOMBRE",
        descripcion: "Vista trasera de la camiseta Godspeed.",
        precio: 90000,
        imagen: "TRAPSTAR2.jpg",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Negro", "Azul","ROJA"]
    },
    {
        id: 26,
        nombre: "",
        marca: "HELLSTAR",
        categoria: "HOMBRE",
        descripcion: "Vista DELANTERA de la camiseta Godspeed.",
        precio: 90000,
        imagen: "HELLSTAR1.jpg",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Negro", "Azul","ROJA"]
    },
    {
        id: 27,
        nombre: "",
        marca: "HELLSTAR",
        categoria: "HOMBRE",
        descripcion: "Vista trasera de la camiseta Godspeed.",
        precio: 90000,
        imagen: "HELLSTAR2.jpg",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Negro", "Azul","ROJA"]
    },
    {
        id: 28,
        nombre: "",
        marca: "HELLSTAR",
        categoria: "HOMBRE",
        descripcion: "Vista DELANTERA de la camiseta Godspeed.",
        precio: 90000,
        imagen: "HELLSTAR3.jpg",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Negro", "Azul","ROJA"]
    },
    {
        id: 29,
        nombre: "",
        marca: "HELLSTAR",
        categoria: "HOMBRE",
        descripcion: "Vista trasera de la camiseta Godspeed.",
        precio: 90000,
        imagen: "HELLSTAR4.jpg",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Negro", "Azul","ROJA"]
    },
    {
        id: 30,
        nombre: "",
        marca: "HELLSTAR",
        categoria: "HOMBRE",
        descripcion: "Vista DELANTERA de la camiseta Godspeed.",
        precio: 90000,
        imagen: "HELLSTAR5.jpg",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Negro", "Azul","ROJA"]
    },
    {
        id: 31,
        nombre: "",
        marca: "HELLSTAR",
        categoria: "HOMBRE",
        descripcion: "Vista trasera de la camiseta Godspeed.",
        precio: 90000,
        imagen: "HELLSTAR6.jpg",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Negro", "Azul","ROJA"]
    },
    {
        id: 32,
        nombre: "",
        marca: "HELLSTAR",
        categoria: "HOMBRE",
        descripcion: "Vista DELANTERA de la camiseta Godspeed.",
        precio: 90000,
        imagen: "HELLSTAR7.jpg",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Negro", "Azul","ROJA"]
    },
    {
        id: 33,
        nombre: "",
        marca: "HELLSTAR",
        categoria: "HOMBRE",
        descripcion: "Vista trasera de la camiseta Godspeed.",
        precio: 90000,
        imagen: "HELLSTAR8.jpg",
        tallas: ["S", "M", "L", "XL"],
        colores: ["Negro", "Azul","ROJA"]
    },

    {
        id: 11,
        nombre: "",
        categoria: "HOMBRE",
        descripcion: ".",
        precio: 0,
        imagen: "producto9.jpg"
    },
    {
        id: 12,
        nombre: "",
        categoria: "HOMBRE",
        descripcion: ".",
        precio: 0,
        imagen: "producto9.jpg"
    },
    {
        id: 13,
        nombre: "",
        categoria: "HOMBRE",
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
// FILTRO POR CATEGORÍA, BÚSQUEDA Y ORDEN
// ==========================================

let categoriaActiva = "TODOS";
let mostrarTodasLasPrendas = false;
let terminoBusqueda = "";

function normalizarCategoria(valor) {
    return (valor || "").trim().toUpperCase();
}

function perteneceACategoria(producto, categoria) {
    const filtro = normalizarCategoria(categoria);
    if (!filtro || filtro === "TODOS") return true;

    const categoriaProducto = normalizarCategoria(producto.categoria);
    return categoriaProducto === filtro;
}

function obtenerMarcaProducto(producto) {
    if (producto.marca && producto.marca.trim()) {
        return producto.marca.trim().toUpperCase();
    }

    const texto = `${producto.nombre || ""} ${producto.descripcion || ""}`.toUpperCase();
    if (texto.includes("HELLSTAR")) return "HELLSTAR";
    if (texto.includes("JORDAN") || texto.includes("JD")) return "JORDAN";
    if (texto.includes("NIKE")) return "NIKE";
    if (texto.includes("ADIDAS")) return "ADIDAS";
    if (texto.includes("GEF")) return "GEF";

    return (producto.categoria || "GENERAL").trim().toUpperCase();
}

function obtenerLogoMarcaHtml(marca) {
    const marcaClave = (marca || "").trim().toUpperCase();
    const rutaLogo = LOGOS_MARCAS[marcaClave] || "";

    if (!rutaLogo) {
        return `<span style="display:inline-flex;align-items:center;padding:2px 7px;border:1px solid #ddd;border-radius:4px;font-size:10px;font-weight:700;letter-spacing:0.5px;color:#111;background:#fafafa;">${marcaClave}</span>`;
    }

    return `
        <img
            src="${rutaLogo}"
            alt="Logo ${marcaClave}"
            style="height:20px;width:auto;max-width:64px;object-fit:contain;vertical-align:middle;border-radius:3px;"
            onerror="this.outerHTML='<span style=&quot;display:inline-flex;align-items:center;padding:2px 7px;border:1px solid #ddd;border-radius:4px;font-size:10px;font-weight:700;letter-spacing:0.5px;color:#111;background:#fafafa;&quot;>${marcaClave}</span>';"
        >
    `;
}

function obtenerImagenPrincipalMarca(marca, itemsMarca) {
    const marcaClave = (marca || "").trim().toUpperCase();
    const logoMarca = LOGOS_MARCAS[marcaClave];

    if (logoMarca && logoMarca.trim()) {
        return logoMarca.trim();
    }

    const imagenConfigurada = IMAGEN_PRINCIPAL_MARCA[marcaClave];
    if (imagenConfigurada && imagenConfigurada.trim()) {
        return imagenConfigurada.trim();
    }

    const primeroConFoto = itemsMarca.find(item => item.imagen && item.imagen.trim());
    return primeroConFoto ? primeroConFoto.imagen : "producto9.jpg";
}

function obtenerPrioridadMarca(marca) {
    const idx = ORDEN_MARCAS.indexOf(marca);
    return idx === -1 ? ORDEN_MARCAS.length : idx;
}

function ordenarPrendasPorMarca(listaProductos) {
    return [...listaProductos].sort((a, b) => {
        const marcaA = obtenerMarcaProducto(a);
        const marcaB = obtenerMarcaProducto(b);
        const prioA = obtenerPrioridadMarca(marcaA);
        const prioB = obtenerPrioridadMarca(marcaB);

        if (prioA !== prioB) return prioA - prioB;
        if (marcaA !== marcaB) return marcaA.localeCompare(marcaB);
        return a.id - b.id;
    });
}

function agruparProductosPorMarca(listaProductos) {
    const gruposMap = new Map();
    const ordenadas = ordenarPrendasPorMarca(listaProductos);

    ordenadas.forEach(producto => {
        const marca = obtenerMarcaProducto(producto);
        if (!gruposMap.has(marca)) {
            gruposMap.set(marca, {
                marca,
                principal: producto,
                items: []
            });
        }
        gruposMap.get(marca).items.push(producto);
    });

    return Array.from(gruposMap.values());
}

function verTodosLosProductos(hacerScroll = true) {
    categoriaActiva = "TODOS";
    mostrarTodasLasPrendas = true;
    filtrarPorCategoria("TODOS", hacerScroll, true);
}

function buscarProductos(texto) {
    terminoBusqueda = (texto || "").trim().toLowerCase();
    if (terminoBusqueda.length > 0) {
        mostrarTodasLasPrendas = true;
    }
    mostrarProductos();
}

function filtrarPorCategoria(categoria, hacerScroll = false, expandirTodo = false) {
    categoriaActiva = normalizarCategoria(categoria) || "TODOS";
    if (!expandirTodo && terminoBusqueda.length === 0) {
        mostrarTodasLasPrendas = false;
    }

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
        btnTodos.classList.toggle("is-active", categoriaActiva === "TODOS" && mostrarTodasLasPrendas);
    }

    if (tituloProductos) {
        if (categoriaActiva === "TODOS") {
            tituloProductos.textContent = mostrarTodasLasPrendas
                ? "Todas las prendas"
                : "Productos destacados";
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
            mostrarTodasLasPrendas = false;
            filtrarPorCategoria(tarjeta.dataset.categoria, true, false);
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
    const idxActual = itemsMarca.findIndex(item => item.id === producto.id);
    const nombreProducto = producto.nombre || `${marca} #${idxActual + 1}`;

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
        categoriaEl.innerHTML = `
            <span style="display:inline-flex;align-items:center;gap:8px;">
                ${obtenerLogoMarcaHtml(marca)}
                <span>CATÁLOGO ${marca} • ${producto.categoria}</span>
            </span>
        `;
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
                            data-img="${img}"
                            class="catalog-thumb ${img === imagenCatalogoActiva ? "is-selected" : ""}"
                        >
                    `).join("")}
                </div>
            </div>

            <div>
                <h2 id="catalogo-titulo" class="product-name">${nombreProducto}</h2>
                <p id="catalogo-descripcion" class="product-description">${producto.descripcion}</p>
                <div id="catalogo-precio" class="price" style="margin-bottom: 12px;">${formatoPrecio(producto.precio)}</div>

                <div class="catalog-options">
                    <label>Prendas disponibles de ${marca}:</label>
                    <div class="catalog-chips" id="catalogo-items-marca">
                        ${itemsMarca.map((item, idx) => {
                            const tituloItem = item.nombre || `${marca} #${idx + 1}`;
                            return `
                                <button
                                    type="button"
                                    data-producto-id="${item.id}"
                                    class="catalog-chip ${item.id === producto.id ? "is-selected" : ""}"
                                >${tituloItem}</button>
                            `;
                        }).join("")}
                    </div>

                    <label>Talla disponible:</label>
                    <div class="catalog-chips" id="catalogo-tallas">
                        ${tallas.map((talla, idx) => `
                            <button
                                type="button"
                                data-talla="${talla}"
                                class="catalog-chip ${idx === 0 ? "is-selected" : ""}"
                            >${talla}</button>
                        `).join("")}
                    </div>

                    <label>Estilo / Color:</label>
                    <div class="catalog-chips" id="catalogo-colores">
                        ${colores.map((color, idx) => `
                            <button
                                type="button"
                                data-color="${color}"
                                class="catalog-chip ${idx === 0 ? "is-selected" : ""}"
                            >${color}</button>
                        `).join("")}
                    </div>
                </div>

                <button
                    type="button"
                    id="catalogo-btn-anadir"
                    class="buy-button"
                >
                    Añadir o continuar con tu compra
                </button>
            </div>
        </div>
    `;

    document.querySelectorAll("#catalogo-galeria .catalog-thumb").forEach(thumb => {
        thumb.addEventListener("click", () => {
            const ruta = thumb.dataset.img;
            if (!ruta) return;

            imagenCatalogoActiva = ruta;
            const imgPrincipal = document.getElementById("catalogo-imagen-principal");
            if (imgPrincipal) imgPrincipal.src = ruta;

            document.querySelectorAll("#catalogo-galeria .catalog-thumb").forEach(t => {
                t.classList.toggle("is-selected", t === thumb);
            });

            const productoCoincidente = itemsMarca.find(p => p.imagen === ruta);
            if (productoCoincidente && productoCoincidente.id !== productoCatalogoActual?.id) {
                productoCatalogoActual = productoCoincidente;
                const tituloEl = document.getElementById("catalogo-titulo");
                const descEl = document.getElementById("catalogo-descripcion");
                const precioEl = document.getElementById("catalogo-precio");
                const idxPrenda = itemsMarca.findIndex(p => p.id === productoCoincidente.id);

                if (tituloEl) tituloEl.textContent = productoCoincidente.nombre || `${marca} #${idxPrenda + 1}`;
                if (descEl) descEl.textContent = productoCoincidente.descripcion || "";
                if (precioEl) precioEl.textContent = formatoPrecio(productoCoincidente.precio);

                document.querySelectorAll("#catalogo-items-marca .catalog-chip").forEach(chip => {
                    chip.classList.toggle(
                        "is-selected",
                        Number(chip.dataset.productoId) === productoCoincidente.id
                    );
                });
            }
        });
    });

    document.querySelectorAll("#catalogo-items-marca .catalog-chip").forEach(chip => {
        chip.addEventListener("click", () => {
            const nuevoId = Number(chip.dataset.productoId);
            if (!Number.isNaN(nuevoId)) {
                abrirCatalogoProducto(nuevoId);
            }
        });
    });

    document.querySelectorAll("#catalogo-tallas .catalog-chip").forEach(chip => {
        chip.addEventListener("click", () => {
            tallaSeleccionada = chip.dataset.talla || "";
            document.querySelectorAll("#catalogo-tallas .catalog-chip").forEach(c => {
                c.classList.toggle("is-selected", c === chip);
            });
        });
    });

    document.querySelectorAll("#catalogo-colores .catalog-chip").forEach(chip => {
        chip.addEventListener("click", () => {
            colorSeleccionado = chip.dataset.color || "";
            document.querySelectorAll("#catalogo-colores .catalog-chip").forEach(c => {
                c.classList.toggle("is-selected", c === chip);
            });
        });
    });

    document.getElementById("catalogo-btn-anadir")?.addEventListener("click", () => {
        if (!productoCatalogoActual) return;
        agregarAlCarrito(productoCatalogoActual.id, null, {
            talla: tallaSeleccionada,
            color: colorSeleccionado,
            imagen: imagenCatalogoActiva || productoCatalogoActual.imagen
        });
        cerrarCatalogoProducto();
    });

    overlay.classList.add("active");
    overlay.setAttribute("aria-hidden", "false");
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

    let productosFiltrados = productos.filter(producto =>
        perteneceACategoria(producto, categoriaActiva)
    );

    if (terminoBusqueda) {
        productosFiltrados = productosFiltrados.filter(producto => {
            const marca = obtenerMarcaProducto(producto).toLowerCase();
            const nombre = (producto.nombre || "").toLowerCase();
            const desc = (producto.descripcion || "").toLowerCase();
            const cat = (producto.categoria || "").toLowerCase();
            return (
                nombre.includes(terminoBusqueda) ||
                desc.includes(terminoBusqueda) ||
                marca.includes(terminoBusqueda) ||
                cat.includes(terminoBusqueda)
            );
        });
    }

    if (productosFiltrados.length === 0) {
        contenedor.innerHTML = `
            <p class="empty-cart">
                No se encontraron prendas con ese filtro.
            </p>
        `;
        return;
    }

    if (mostrarTodasLasPrendas) {
        const ordenadas = ordenarPrendasPorMarca(productosFiltrados);

        ordenadas.forEach((producto, idx) => {
            const marca = obtenerMarcaProducto(producto);
            const nombreProducto = producto.nombre || `${marca} #${idx + 1}`;
            const tarjeta = document.createElement("div");
            tarjeta.classList.add("product-card");
            tarjeta.addEventListener("click", () => abrirCatalogoProducto(producto.id));

            tarjeta.innerHTML = `
                <img
                    src="${producto.imagen}"
                    alt="${nombreProducto}"
                    class="product-image"
                >

                <div class="product-info">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px;">
                        <span class="product-category" style="margin:0;">
                            ${marca} • ${producto.categoria}
                        </span>
                        ${obtenerLogoMarcaHtml(marca)}
                    </div>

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
                                class="add-button"
                                onclick="abrirCatalogoProducto(${producto.id})">
                                Ver
                            </button>
                        </div>
                    </div>
                </div>
            `;

            contenedor.appendChild(tarjeta);
        });

        return;
    }

    const gruposMarca = agruparProductosPorMarca(productosFiltrados);

    gruposMarca.forEach(grupo => {
        const productoPrincipal = grupo.principal;
        const cantidadItems = grupo.items.length;
        const imagenPortadaMarca = obtenerImagenPrincipalMarca(grupo.marca, grupo.items);
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("product-card");
        tarjeta.addEventListener("click", () => abrirCatalogoProducto(productoPrincipal.id, productoPrincipal.imagen));

        const tituloTarjeta = cantidadItems > 1
            ? `Catálogo ${grupo.marca}`
            : (productoPrincipal.nombre || grupo.marca);

        const descripcionTarjeta = cantidadItems > 1
            ? `${cantidadItems} referencias disponibles de ${grupo.marca}. Toca para ver todas y elegir.`
            : productoPrincipal.descripcion;

        tarjeta.innerHTML = `
            <img
                src="${imagenPortadaMarca}"
                alt="Logo ${grupo.marca}"
                class="product-image"
                style="object-fit:contain;padding:14px;background:#ffffff;"
            >

            <div class="product-info">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px;">
                    <span class="product-category" style="margin:0;">
                        ${grupo.marca} • ${productoPrincipal.categoria}
                    </span>
                    ${obtenerLogoMarcaHtml(grupo.marca)}
                </div>

                <h3 class="product-name">
                    ${tituloTarjeta}
                </h3>

                <p class="product-description">
                    ${descripcionTarjeta}
                </p>

                <div class="product-bottom">
                    <span class="price">
                        ${formatoPrecio(productoPrincipal.precio)}
                    </span>

                    <div class="product-actions" onclick="event.stopPropagation()">
                        <button
                            type="button"
                            class="detail-button"
                            onclick="abrirCatalogoProducto(${productoPrincipal.id}, '${productoPrincipal.imagen}')">
                            Ver catálogo (${cantidadItems})
                        </button>
                        <button
                            type="button"
                            class="add-button"
                            onclick="abrirCatalogoProducto(${productoPrincipal.id}, '${productoPrincipal.imagen}')">
                            Ver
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
    const imagenElegida = variante.imagen || producto.imagen;
    const claveItem = `${id}__${talla}__${color}__${imagenElegida}`;

    const productoExistente = carrito.find(item => item.claveItem === claveItem);

    if (productoExistente) {
        productoExistente.cantidad++;
    } else {
        carrito.push({
            ...producto,
            imagen: imagenElegida,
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
// ESTADOS DE PEDIDO (GOOGLE SHEETS + RESPALDO)
// ==========================================

// 1 = Tu producto está en bodega
// 2 = Tu producto está listo para salir
// 3 = Tu producto está cerca
// 4 = Tu producto se entregó
const ESTADOS_PEDIDOS_MANUAL = {};

const PASOS_ESTADO_PEDIDO = [
    { paso: 1, titulo: "Tu producto está en bodega", detalle: "Estamos preparando y verificando tu prenda." },
    { paso: 2, titulo: "Tu producto está listo para salir", detalle: "Tu pedido ya está empacado y asignado para despacho." },
    { paso: 3, titulo: "Tu producto está cerca", detalle: "El domiciliario o transportadora va en camino hacia ti." },
    { paso: 4, titulo: "Tu producto se entregó", detalle: "¡Gracias por comprar en Aura Fashion!" }
];

function obtenerPedidosGuardados() {
    try {
        return JSON.parse(localStorage.getItem("aura_pedidos") || "[]");
    } catch {
        return [];
    }
}

function guardarPedidoLocal(pedido) {
    const lista = obtenerPedidosGuardados();
    lista.unshift(pedido);
    localStorage.setItem("aura_pedidos", JSON.stringify(lista.slice(0, 15)));
}

function obtenerEstadoActualPedido(pedido) {
    if (!pedido) return 0;
    if (ESTADOS_PEDIDOS_MANUAL[pedido.codigo]) {
        return ESTADOS_PEDIDOS_MANUAL[pedido.codigo];
    }
    return pedido.estado || 1;
}

function cerrarRastreoPedido() {
    document.getElementById("rastreo-pedido-overlay")?.remove();
}

function renderizarLineaTiempoEstado(nivelEstado) {
    return PASOS_ESTADO_PEDIDO.map(item => {
        const completado = item.paso <= nivelEstado;
        const actual = item.paso === nivelEstado;
        return `
            <div style="display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-bottom:1px solid #f0f0f0;">
                <div style="
                    width:26px;height:26px;border-radius:50%;flex-shrink:0;
                    display:flex;align-items:center;justify-content:center;
                    font-size:12px;font-weight:700;
                    background:${completado ? "#111" : "#e5e5e5"};
                    color:${completado ? "#fff" : "#777"};
                ">
                    ${completado ? "✓" : item.paso}
                </div>
                <div style="flex:1;text-align:left;">
                    <div style="font-size:14px;font-weight:${actual ? "700" : "600"};color:${completado ? "#111" : "#888"};">
                        ${item.titulo}
                        ${actual ? `<span style="margin-left:6px;font-size:11px;background:#25D366;color:#fff;padding:2px 7px;border-radius:99px;">Actual</span>` : ""}
                    </div>
                    <div style="font-size:12px;color:#666;margin-top:2px;">${item.detalle}</div>
                </div>
            </div>
        `;
    }).join("");
}

async function consultarEstadoEnSheets(codigo) {
    const limpio = (codigo || "").trim().toUpperCase();
    if (!limpio || !URL_ESTADOS_SHEETS || URL_ESTADOS_SHEETS.includes("PEGA_AQUI")) {
        return null;
    }

    try {
        const resp = await fetch(`${URL_ESTADOS_SHEETS}?codigo=${encodeURIComponent(limpio)}`);
        if (!resp.ok) return null;
        const data = await resp.json();
        return [1, 2, 3, 4].includes(Number(data.estado)) ? Number(data.estado) : null;
    } catch {
        return null;
    }
}

async function abrirRastreoPedido(codigoInicial = "") {
    cerrarRastreoPedido();
    const pedidos = obtenerPedidosGuardados();
    const codigoActivo = (codigoInicial || pedidos[0]?.codigo || "").toUpperCase();

    const pedidoLocal = pedidos.find(p => p.codigo === codigoActivo);
const estadoManual = ESTADOS_PEDIDOS_MANUAL?.[codigoActivo];
let pedidoEncontrado = pedidoLocal
    ? { ...pedidoLocal }
    : (estadoManual ? { codigo: codigoActivo, fecha: "Actualizado por tienda", items: [], estado: estadoManual } : null);

if (codigoActivo) {
    const estadoSheets = await consultarEstadoEnSheets(codigoActivo);
    if (estadoSheets) {
        pedidoEncontrado = {
            ...(pedidoEncontrado || { codigo: codigoActivo, items: [] }),
            estado: estadoSheets,
            fecha: "Actualizado en tiempo real"
        };
    }
}

    const estadoNivel = pedidoEncontrado ? obtenerEstadoActualPedido(pedidoEncontrado) : 0;

    const overlay = document.createElement("div");
    overlay.id = "rastreo-pedido-overlay";
    overlay.style.cssText = `
        position:fixed;inset:0;background:rgba(0,0,0,0.72);
        display:flex;align-items:center;justify-content:center;
        padding:16px;z-index:2100;
    `;

    overlay.innerHTML = `
        <div style="
            width:100%;max-width:460px;max-height:90vh;overflow-y:auto;
            background:#fff;border-radius:10px;padding:20px;
            box-shadow:0 20px 50px rgba(0,0,0,0.35);font-family:'Montserrat',sans-serif;
        ">
            <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #eee;padding-bottom:10px;">
                <h3 style="font-size:17px;color:#111;margin:0;">📦 Estado de tu producto</h3>
                <button type="button" onclick="cerrarRastreoPedido()" style="border:none;background:transparent;font-size:22px;cursor:pointer;">✕</button>
            </div>

            <div style="display:flex;gap:8px;margin:14px 0;">
                <input
                    id="input-codigo-pedido"
                    type="text"
                    value=""
                    placeholder="Ej: AF-4821"
                    style="flex:1;padding:10px 12px;border:1px solid #ccc;border-radius:6px;font-size:14px;text-transform:uppercase;"
                >
                <button
                    type="button"
                    onclick="abrirRastreoPedido(document.getElementById('input-codigo-pedido').value.trim())"
                    class="add-button"
                    style="padding:10px 16px;"
                >
                    Consultar
                </button>
            </div>

            ${pedidoEncontrado ? `
                <div style="background:#f9f9f9;border:1px solid #eee;border-radius:8px;padding:12px;margin-bottom:12px;text-align:left;">
                    <div style="font-size:13px;font-weight:700;color:#111;">Pedido: ${pedidoEncontrado.codigo}</div>
                    <div style="font-size:12px;color:#666;">${pedidoEncontrado.fecha || ""}</div>
                    ${pedidoEncontrado.items?.length ? `
                        <div style="font-size:12px;color:#333;margin-top:6px;">
                            ${pedidoEncontrado.items.map(i => `• ${i.nombre} (x${i.cantidad})`).join("<br>")}
                        </div>
                    ` : ""}
                </div>

                <div>
                    ${renderizarLineaTiempoEstado(estadoNivel)}
                </div>
            ` : `
                <p style="font-size:13px;color:#666;padding:16px 0;text-align:center;">
                    Ingresa tu código de pedido (ej: <strong>AF-4821</strong>) para ver en qué etapa va tu compra.
                </p>
            `}
        </div>
    `;

    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) cerrarRastreoPedido();
    });

    document.body.appendChild(overlay);
}


// ==========================================
// COMPRAR POR WHATSAPP (CON VISTA PREVIA DE IMAGEN)
// ==========================================
function registrarPedidoEnSheets(codigo, estado = 1) {
    if (!URL_ESTADOS_SHEETS || URL_ESTADOS_SHEETS.includes("PEGA_AQUI")) return;

    fetch(URL_ESTADOS_SHEETS, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ codigo, estado })
    }).catch(() => {});
}
function cerrarResumenCompra() {
    document.getElementById("resumen-compra-overlay")?.remove();
}

function enviarPedidoWhatsAppFinal() {
    if (carrito.length === 0) return;

    const codigoPedido = `AF-${Math.floor(1000 + Math.random() * 9000)}`;
    const fecha = new Date().toLocaleDateString("es-CO", {
        day: "2-digit", month: "short", year: "numeric"
    });

    const resumenItems = carrito.map(producto => {
        const marca = obtenerMarcaProducto(producto);
        return {
            nombre: producto.nombre || `${marca} - ${producto.categoria}`,
            cantidad: producto.cantidad
        };
    });

    guardarPedidoLocal({
        codigo: codigoPedido,
        fecha,
        estado: 1,
        items: resumenItems
    });
registrarPedidoEnSheets(codigoPedido, 1);
    let mensaje = `Hola, Aura Fashion 👋\n\n`;
    mensaje += `Código de pedido: *${codigoPedido}*\n`;
    mensaje += "Quiero realizar el siguiente pedido:\n\n";

    carrito.forEach(producto => {
        const marca = obtenerMarcaProducto(producto);
        const nombreProducto = producto.nombre || `${marca} - ${producto.categoria}`;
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

    cerrarResumenCompra();
    abrirRastreoPedido(codigoPedido);

    const url = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
}

function comprarWhatsApp() {
    if (carrito.length === 0) {
        alert("Tu carrito está vacío.");
        return;
    }

    cerrarResumenCompra();

    const total = carrito.reduce(
        (suma, producto) => suma + producto.precio * producto.cantidad,
        0
    );

    const itemsHtml = carrito.map(producto => {
        const marca = obtenerMarcaProducto(producto);
        const nombreProducto = producto.nombre || `${marca} - ${producto.categoria}`;
        const extra = [
            producto.talla ? `Talla ${producto.talla}` : "",
            producto.color ? `Color ${producto.color}` : ""
        ].filter(Boolean).join(" • ");

        return `
            <div style="display:flex;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid #eee;">
                <img
                    src="${producto.imagen}"
                    alt="${nombreProducto}"
                    style="width:68px;height:78px;object-fit:cover;border-radius:6px;flex-shrink:0;"
                >
                <div style="flex:1;text-align:left;">
                    <div style="font-weight:700;font-size:14px;color:#111;">${nombreProducto}</div>
                    ${extra ? `<div style="font-size:12px;color:#666;margin-top:2px;">${extra}</div>` : ""}
                    <div style="font-size:12px;color:#444;margin-top:4px;">
                        Cantidad: <strong>${producto.cantidad}</strong> • ${formatoPrecio(producto.precio * producto.cantidad)}
                    </div>
                </div>
            </div>
        `;
    }).join("");

    const overlay = document.createElement("div");
    overlay.id = "resumen-compra-overlay";
    overlay.style.cssText = `
        position:fixed;inset:0;background:rgba(0,0,0,0.7);
        display:flex;align-items:center;justify-content:center;
        padding:16px;z-index:2000;
    `;

    overlay.innerHTML = `
        <div style="
            width:100%;max-width:440px;max-height:88vh;overflow-y:auto;
            background:#fff;border-radius:10px;padding:20px;
            box-shadow:0 20px 50px rgba(0,0,0,0.35);font-family:'Montserrat',sans-serif;
        ">
            <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #eee;padding-bottom:10px;">
                <h3 style="font-size:17px;color:#111;margin:0;">Vista previa de tu compra</h3>
                <button type="button" onclick="cerrarResumenCompra()" style="border:none;background:transparent;font-size:22px;cursor:pointer;">✕</button>
            </div>

            <div style="margin:12px 0;">
                ${itemsHtml}
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;font-size:16px;font-weight:700;margin:14px 0;">
                <span>Total:</span>
                <span>${formatoPrecio(total)}</span>
            </div>

            <button
                type="button"
                onclick="enviarPedidoWhatsAppFinal()"
                class="buy-button"
            >
                💬 Continuar a WhatsApp
            </button>
        </div>
    `;

    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) cerrarResumenCompra();
    });

    document.body.appendChild(overlay);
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
    filtrarPorCategoria("TODOS", false, false);
    actualizarCarrito();

    document.getElementById("catalogo-producto-overlay")?.addEventListener("click", (e) => {
        if (e.target.id === "catalogo-producto-overlay") {
            cerrarCatalogoProducto();
        }
    });
});
