// ==========================================
// TECHSTORE - ARCHIVO PRINCIPAL
// ==========================================

// ==========================================
// 1. LISTA DE PRODUCTOS
// ==========================================

const products = [
    {
        id: "rgb-headset",
        name: "Audífonos RGB",
        price: 129.9,
        offer: false,
        img: "assets/headphones.webp"
    },
    {
        id: "headset-pro",
        name: "Audífonos Tech Pro",
        price: 159.9,
        offer: true,
        old: 199.9,
        img: "assets/Audífonos Tech Pro.webp"
    },
    {
        id: "headset-lite",
        name: "Audífonos Lite",
        price: 89.9,
        offer: false,
        img: "assets/Audífonos Lite.webp"
    },
    {
        id: "rgb-headset-2",
        name: "Audífonos RGB",
        price: 129.9,
        offer: false,
        img: "assets/headphones.webp"
    },
    {
        id: "headset-gamer",
        name: "Headset Gamer X",
        price: 149.9,
        offer: true,
        old: 189.9,
        img: "assets/Headset Gamer X.webp"
    },
    {
        id: "headset-studio",
        name: "Audífonos Studio",
        price: 179.9,
        offer: false,
        img: "assets/Audífonos Studio.webp"
    },
    {
        id: "headset-studio-2",
        name: "Studio",
        price: 179.9,
        offer: false,
        img: "assets/Audífonos Studio.webp"
    },
    {
        id: "headset-pro-2",
        name: "Audífonos Tech Pro",
        price: 159.9,
        offer: true,
        old: 199.9,
        img: "assets/headphones.webp"
    },
    {
        id: "headset-kids",
        name: "Audífonos Go",
        price: 69.9,
        offer: true,
        old: 99.9,
        img: "assets/Audífonos Go.webp"
    }
];

// ==========================================
// 2. CONFIGURACIÓN GENERAL
// ==========================================

const page = location.pathname.split("/").pop() || "index.html";

const money = (n) => `S/ ${Number(n).toFixed(2)}`;

// ==========================================
// 3. ENCABEZADO
// ==========================================

const headerHTML = `
<header class="header">
    <div class="header-inner">

        <a class="brand" href="index.html" aria-label="TECHSTORE inicio">
            <img src="assets/logo-gorila.webp"
                 alt="TECHSTORE"
                 class="brand-logo" />
            <span class="brand-name">TECHSTORE</span>
        </a>

        <form class="search" id="search-form" role="search">
            <svg class="search-icon" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="7"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2" />
                <path d="M20 20L16.5 16.5"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round" />
            </svg>

            <input
                type="search"
                id="search-input"
                placeholder="Buscar productos..."
                autocomplete="off"
            />
        </form>

        <nav class="nav" id="main-nav" aria-label="Principal">
            <a href="index.html" class="nav-link">Inicio</a>
            <a href="productos.html" class="nav-link">Productos</a>
            <a href="ofertas.html" class="nav-link">Ofertas</a>
            <a href="seguimiento.html" class="nav-link">Seguimiento</a>
            <a href="contactos.html" class="nav-link">Contactos</a>
        </nav>

        <div class="header-actions">

            <button class="icon-btn" id="account-btn" aria-label="Cuenta">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="8" r="4.2"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8" />
                    <path d="M4.2 20.2c1.6-4 4.4-6 7.8-6s6.2 2 7.8 6"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round" />
                </svg>
            </button>

            <button class="icon-btn cart-btn" id="cart-btn" aria-label="Carrito">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="9" cy="20" r="1.5" fill="currentColor" />
                    <circle cx="18" cy="20" r="1.5" fill="currentColor" />
                    <path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.55L21 8H7"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round" />
                </svg>

                <span class="cart-count" id="cart-count" hidden>0</span>
            </button>

            <button class="icon-btn menu-btn" id="menu-btn" aria-label="Abrir menú">
                <span></span>
                <span></span>
                <span></span>
            </button>

        </div>
    </div>
</header>`;

// ==========================================
// 4. PIE DE PÁGINA
// ==========================================

const footerHTML = `
<footer class="footer">
    <div class="footer-inner">

        <a class="brand brand-footer" href="index.html">
            <img src="assets/logo-gorila.webp"
                 alt=""
                 class="brand-logo" />
            <span class="brand-name">TECHSTORE</span>
        </a>

        <div class="footer-col">
            <a href="index.html">Información</a>
            <a href="productos.html">Servicios</a>
            <a href="contactos.html">Términos y condiciones</a>
            <a href="contactos.html">Políticas de privacidad</a>
        </div>

        <div class="footer-col">
            <h3>Contacto</h3>
            <p>964754544</p>
            <p>Pasco - Perú</p>
        </div>

        <div class="footer-col">
            <h3>Síguenos</h3>

            <div class="socials">

                <a href="https://facebook.com"
                   target="_blank"
                   rel="noopener"
                   aria-label="Facebook">
                    <svg viewBox="0 0 24 24">
                        <path fill="currentColor"
                            d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h3l1-3h-4V10c0-.6.4-1 1-1z"/>
                    </svg>
                </a>

                <a href="https://tiktok.com"
                   target="_blank"
                   rel="noopener"
                   aria-label="TikTok">
                    <svg viewBox="0 0 24 24">
                        <path fill="currentColor"
                            d="M14.5 3c.4 2.4 1.7 4 4.2 4.3v2.3c-1.5 0-2.9-.5-4.1-1.4v6.6c0 3.3-2.7 6-6.1 6S2.5 18.1 2.5 14.8s2.6-6 6-6c.3 0 .7 0 1 .1v2.5c-.3-.1-.7-.2-1-.2-2 0-3.6 1.6-3.6 3.6s1.6 3.6 3.6 3.6 3.6-1.6 3.6-3.6V3h2.4z"/>
                    </svg>
                </a>

                <a href="https://instagram.com"
                   target="_blank"
                   rel="noopener"
                   aria-label="Instagram">
                    <svg viewBox="0 0 24 24">
                        <path fill="currentColor"
                            d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm10 2H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2zm-5 3.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm0 1.6A2.2 2.2 0 1 0 14.2 12 2.2 2.2 0 0 0 12 9.8zM17.4 6.6a1 1 0 1 1-1 1 1 1 0 0 1 1-1z"/>
                    </svg>
                </a>

            </div>
        </div>

        <div class="footer-col payments">
            <h3>Métodos de pago</h3>

            <div class="pay-logos">
                <span class="pay visa">VISA</span>
                <span class="pay mc"><i></i><i></i></span>
                <span class="pay paypal">Pay<span>Pal</span></span>
            </div>
        </div>

    </div>

    <p class="copyright">
        @TECHSTORE - DERECHOS RESERVADOS 2026
    </p>
</footer>`;

// ==========================================
// 5. VENTANAS LATERALES Y MODAL DE PAGO
// ==========================================

const drawersHTML = `

<!-- CARRITO -->
<aside class="drawer" id="cart-drawer" aria-hidden="true">

    <div class="drawer-panel">

        <div class="drawer-head">
            <h2>Carrito</h2>

            <button class="icon-btn"
                    id="close-cart"
                    aria-label="Cerrar carrito">
                ×
            </button>
        </div>

        <div id="cart-items"></div>

        <div class="drawer-foot">
            <p>
                Total:
                <strong id="cart-total">S/ 0.00</strong>
            </p>

            <button class="btn-buy" id="checkout-btn">
                Finalizar compra
            </button>
        </div>

    </div>
</aside>


<!-- CUENTA / INICIO DE SESIÓN -->
<aside class="drawer" id="account-drawer" aria-hidden="true">

    <div class="drawer-panel">

        <div class="drawer-head">
            <h2>Cuenta</h2>

            <button class="icon-btn"
                    id="close-account"
                    aria-label="Cerrar cuenta">
                ×
            </button>
        </div>

        <form class="contact-form" id="login-form">

            <label for="login-email">Correo</label>

            <input
                type="email"
                id="login-email"
                name="email"
                placeholder="Ingresa tu correo"
                required
            />

            <label for="login-password">Contraseña</label>

            <input
                type="password"
                id="login-password"
                name="password"
                placeholder="Ingresa tu contraseña"
                required
            />

            <button type="submit" class="btn-buy">
                Ingresar
            </button>

            <p class="form-ok" id="login-ok" hidden></p>

        </form>

    </div>
</aside>

<!-- MODAL DE MÉTODOS DE PAGO -->
<div class="pay-modal" id="payment-modal" aria-hidden="true">
    <div class="pay-modal-box">
        <div class="pay-modal-head">
            <h3>Completa tu pago</h3>
            <button type="button" class="icon-btn" id="close-payment" aria-label="Cerrar">×</button>
        </div>

        <div class="pay-summary">
            <span>Total a pagar:</span>
            <strong id="pay-modal-total">S/ 0.00</strong>
        </div>

        <p class="pay-label">1. Selecciona tu método de pago:</p>
        <div class="pay-tabs">
            <button type="button" class="pay-tab active" data-method="Yape">Yape</button>
            <button type="button" class="pay-tab" data-method="Plin">Plin</button>
            <button type="button" class="pay-tab" data-method="Transferencia Bancaria">Transferencia</button>
        </div>

        <div class="pay-info-card" id="pay-method-details">
            <!-- Se llena dinámicamente según el método elegido -->
        </div>

        <form id="payment-form" class="pay-form">
            <label for="pay-email">2. Tu correo electrónico (obligatorio) *</label>
            <input type="email" id="pay-email" placeholder="ejemplo@correo.com" required />

            <label for="pay-screenshot">3. Adjuntar captura del pago (opcional)</label>
            <input type="file" id="pay-screenshot" accept="image/*" />

            <button type="submit" class="btn-buy" id="confirm-pay-btn">
                Confirmar pedido
            </button>
        </form>
    </div>
</div>`;

// ==========================================
// 6. INSERTAR ELEMENTOS EN LA PÁGINA
// ==========================================

const siteHeader = document.getElementById("site-header");
const siteFooter = document.getElementById("site-footer");
const siteDrawers = document.getElementById("site-drawers");

if (siteHeader) {
    siteHeader.outerHTML = headerHTML;
}

if (siteFooter) {
    siteFooter.outerHTML = footerHTML;
}

if (siteDrawers) {
    siteDrawers.outerHTML = drawersHTML;
}

// ==========================================
// 7. CUADRÍCULA DECORATIVA
// ==========================================

const dots = document.querySelector(".dot-grid");

if (dots) {
    dots.innerHTML = Array.from(
        { length: 36 },
        () => "<span></span>"
    ).join("");
}

// ==========================================
// 8. CARRITO DE COMPRAS
// ==========================================

let cart = [];

try {
    cart = JSON.parse(
        localStorage.getItem("techstore-cart") || "[]"
    );

    if (!Array.isArray(cart)) {
        cart = [];
    }

} catch (error) {
    cart = [];
}

// Guardar carrito
function saveCart() {
    localStorage.setItem(
        "techstore-cart",
        JSON.stringify(cart)
    );
}

// ==========================================
// 9. GENERAR TARJETAS DE PRODUCTOS
// ==========================================

function cardHTML(p) {

    return `
        <article class="card">

            <div class="card-media">
                <img src="${p.img}" alt="${p.name}" />
            </div>

            <div class="card-body">

                <h3>${p.name}</h3>

                <p class="price">
                    ${money(p.price)}

                    ${p.old
                        ? `<span class="old">${money(p.old)}</span>`
                        : ""
                    }
                </p>

                <button class="btn-buy" data-add="${p.id}">
                    Agregar al carrito
                </button>

            </div>
        </article>
    `;
}

// ==========================================
// 10. MOSTRAR PRODUCTOS
// ==========================================

function renderProducts(list) {

    const grid = document.getElementById("product-grid");
    const emptyState = document.getElementById("empty-state");

    if (!grid) return;

    grid.innerHTML = list.map(cardHTML).join("");

    if (emptyState) {
        emptyState.hidden = list.length > 0;
    }
}

// ==========================================
// 11. MOSTRAR OFERTAS
// ==========================================

function renderOffers() {

    const offersGrid = document.getElementById("offers-grid");

    if (!offersGrid) return;

    const offers = products.filter((p) => p.offer);

    offersGrid.innerHTML = offers.map(cardHTML).join("");
}

// ==========================================
// 12. ACTUALIZAR CARRITO
// ==========================================

function renderCart() {

    const cartCount = document.getElementById("cart-count");
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    if (!cartItems || !cartTotal || !cartCount) {
        return;
    }

    if (!cart.length) {

        cartItems.innerHTML = "<p>Tu carrito está vacío.</p>";

        cartTotal.textContent = money(0);

        cartCount.hidden = true;

        return;
    }

    cartItems.innerHTML = cart
        .map(
            (item, i) => `
                <div class="cart-line">

                    <span>${item.name}</span>

                    <span>${money(item.price)}</span>

                    <button
                        data-remove="${i}"
                        aria-label="Quitar producto">
                        Quitar
                    </button>

                </div>
            `
        )
        .join("");

    const total = cart.reduce(
        (sum, item) => sum + Number(item.price || 0),
        0
    );

    cartTotal.textContent = money(total);

    cartCount.hidden = false;

    cartCount.textContent = String(cart.length);
}

// ==========================================
// 13. AGREGAR Y ELIMINAR PRODUCTOS
// ==========================================

document.body.addEventListener("click", (e) => {

    // Agregar producto
    const add = e.target.closest("[data-add]");

    if (add) {

        const product = products.find(
            (p) => p.id === add.dataset.add
        );

        if (product) {

            cart.push(product);

            saveCart();

            renderCart();
        }
    }

    // Quitar producto
    const remove = e.target.closest("[data-remove]");

    if (remove) {

        cart.splice(
            Number(remove.dataset.remove),
            1
        );

        saveCart();

        renderCart();
    }

});

// ==========================================
// 14. BUSCADOR DE PRODUCTOS
// ==========================================

const searchForm = document.getElementById("search-form");

if (searchForm) {

    searchForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const searchInput = document.getElementById("search-input");

        const q = searchInput.value.trim();

        location.href =
            `productos.html?q=${encodeURIComponent(q)}`;

    });

}

// ==========================================
// 15. ABRIR Y CERRAR VENTANAS LATERALES
// ==========================================

function toggleDrawer(id, open) {

    const element = document.getElementById(id);

    if (!element) return;

    element.classList.toggle("open", open);

    element.setAttribute(
        "aria-hidden",
        open ? "false" : "true"
    );
}

// Abrir carrito
const cartBtn = document.getElementById("cart-btn");

if (cartBtn) {
    cartBtn.addEventListener("click", () => {
        toggleDrawer("cart-drawer", true);
    });
}

// Cerrar carrito
const closeCart = document.getElementById("close-cart");

if (closeCart) {
    closeCart.addEventListener("click", () => {
        toggleDrawer("cart-drawer", false);
    });
}

// Cerrar carrito al hacer clic fuera
const cartDrawer = document.getElementById("cart-drawer");

if (cartDrawer) {

    cartDrawer.addEventListener("click", (e) => {

        if (e.target.id === "cart-drawer") {
            toggleDrawer("cart-drawer", false);
        }

    });
}

// Abrir cuenta
const accountBtn = document.getElementById("account-btn");

if (accountBtn) {
    accountBtn.addEventListener("click", () => {
        toggleDrawer("account-drawer", true);
    });
}

// Cerrar cuenta
const closeAccount = document.getElementById("close-account");

if (closeAccount) {
    closeAccount.addEventListener("click", () => {
        toggleDrawer("account-drawer", false);
    });
}

// Cerrar cuenta al hacer clic fuera
const accountDrawer = document.getElementById("account-drawer");

if (accountDrawer) {

    accountDrawer.addEventListener("click", (e) => {

        if (e.target.id === "account-drawer") {
            toggleDrawer("account-drawer", false);
        }

    });
}

// ==========================================
// 16. FINALIZAR COMPRA (YAPE, PLIN, BCP, CAPTURA, SUPABASE Y EMAILJS)
// ==========================================

const PAYMENT_INFO = {
    "Yape": {
        color: "#742284",
        titulo: "Pago con Yape",
        detalle: `
            <p><strong>Número Yape:</strong> 900 159 211</p>
            <p><strong>Titular:</strong> Omar Vidal Cabello Cajahuaman</p>
            <p class="pay-note">Yapea el monto exacto, adjunta tu captura y coloca tu correo para enviarte tu código.</p>
        `
    },
    "Plin": {
        color: "#00b4d8",
        titulo: "Pago con Plin",
        detalle: `
            <p><strong>Número Plin:</strong> 900 159 211</p>
            <p><strong>Titular:</strong> Omar Vidal Cabello Cajahuaman</p>
            <p class="pay-note">Plinea desde BBVA, Interbank, Scotiabank o BanBif y adjunta tu comprobante.</p>
        `
    },
    "Transferencia Bancaria": {
        color: "#0056cc",
        titulo: "Transferencia Bancaria (BCP)",
        detalle: `
            <p><strong>Cuenta BCP Soles:</strong> 28097696046034</p>
            <p><strong>CCI Interbancario:</strong> 00228019769604603463</p>
            <p><strong>Titular:</strong> Omar Vidal Cabello Cajahuaman</p>
            <p class="pay-note">Realiza la transferencia y adjunta la captura de constancia.</p>
        `
    }
};

let metodoSeleccionado = "Yape";

const paymentModal = document.getElementById("payment-modal");
const closePaymentBtn = document.getElementById("close-payment");
const payModalTotal = document.getElementById("pay-modal-total");
const payMethodDetails = document.getElementById("pay-method-details");
const payTabs = document.querySelectorAll(".pay-tab");
const paymentForm = document.getElementById("payment-form");
const confirmPayBtn = document.getElementById("confirm-pay-btn");
const checkoutBtn = document.getElementById("checkout-btn");

function actualizarVistaMetodoPago(metodo) {
    metodoSeleccionado = metodo;
    const info = PAYMENT_INFO[metodo];
    if (!payMethodDetails || !info) return;

    payMethodDetails.style.borderLeft = `4px solid ${info.color}`;
    payMethodDetails.innerHTML = `
        <h4 style="color: ${info.color}; margin: 0 0 8px 0;">${info.titulo}</h4>
        ${info.detalle}
    `;

    payTabs.forEach((tab) => {
        tab.classList.toggle("active", tab.dataset.method === metodo);
    });
}

payTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        actualizarVistaMetodoPago(tab.dataset.method);
    });
});

function togglePaymentModal(open) {
    if (!paymentModal) return;
    paymentModal.classList.toggle("open", open);
    paymentModal.setAttribute("aria-hidden", open ? "false" : "true");
}

if (closePaymentBtn) {
    closePaymentBtn.addEventListener("click", () => togglePaymentModal(false));
}

if (paymentModal) {
    paymentModal.addEventListener("click", (e) => {
        if (e.target.id === "payment-modal") {
            togglePaymentModal(false);
        }
    });
}

if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
        if (!cart.length) {
            alert("Tu carrito está vacío.");
            return;
        }

        const totalCompra = cart.reduce((sum, item) => sum + Number(item.price || 0), 0);
        if (payModalTotal) payModalTotal.textContent = money(totalCompra);

        const correoGuardado = document.getElementById("login-email")?.value || "";
        const payEmailInput = document.getElementById("pay-email");
        if (payEmailInput && correoGuardado && !payEmailInput.value) {
            payEmailInput.value = correoGuardado;
        }

        actualizarVistaMetodoPago("Yape");
        toggleDrawer("cart-drawer", false);
        togglePaymentModal(true);
    });
}

if (paymentForm) {
    paymentForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const correoCliente = document.getElementById("pay-email").value.trim();
        const archivoCaptura = document.getElementById("pay-screenshot").files[0];

        if (!correoCliente || !correoCliente.includes("@")) {
            alert("Por favor, ingresa un correo electrónico válido.");
            return;
        }

        confirmPayBtn.disabled = true;
        confirmPayBtn.textContent = archivoCaptura ? "Subiendo captura..." : "Registrando pedido...";

        try {
            const codigoSeguimiento = "TECH-" + Math.floor(10000 + Math.random() * 90000);
            const totalCompra = cart.reduce((sum, item) => sum + Number(item.price || 0), 0);
            const clienteDB = typeof supabase !== "undefined" ? supabase : window.supabaseClient;

            let urlCaptura = "";

            // 1. Si el cliente adjuntó captura, subirla a Supabase Storage
            if (archivoCaptura && clienteDB) {
                const extension = archivoCaptura.name.split(".").pop() || "png";
                const nombreArchivo = `${codigoSeguimiento}-${Date.now()}.${extension}`;

                const { error: uploadError } = await clienteDB.storage
                    .from("comprobantes")
                    .upload(nombreArchivo, archivoCaptura);

                if (uploadError) {
                    console.error("Error subiendo captura:", uploadError);
                    alert("No se pudo subir la imagen del comprobante. Verifica el bucket en Supabase.");
                    confirmPayBtn.disabled = false;
                    confirmPayBtn.textContent = "Confirmar pedido";
                    return;
                }

                const { data: publicUrlData } = clienteDB.storage
                    .from("comprobantes")
                    .getPublicUrl(nombreArchivo);

                urlCaptura = publicUrlData.publicUrl;
            }

            const infoPago = `Pago: ${metodoSeleccionado}`;
            const detalleProductos =
                cart.map((item) => `${item.name} (${money(item.price)})`).join(", ") +
                ` — [${infoPago}]`;

            const productosConPago = [
                ...cart,
                { name: infoPago, price: 0, voucher_url: urlCaptura }
            ];

            const estadoInicial = urlCaptura ? "Comprobante enviado" : "Pendiente de validación";

            // 2. Guardar pedido en Supabase
            if (clienteDB) {
                const { error } = await clienteDB
                    .from("pedidos")
                    .insert([{
                        codigo_seguimiento: codigoSeguimiento,
                        cliente_correo: correoCliente,
                        productos: productosConPago,
                        total: totalCompra,
                        estado: estadoInicial
                    }]);

                if (error) {
                    console.error("Error Supabase:", error);
                    alert("No se pudo registrar el pedido en la base de datos.");
                    confirmPayBtn.disabled = false;
                    confirmPayBtn.textContent = "Confirmar pedido";
                    return;
                }
            }

            // 3. Enviar correo de confirmación con EmailJS
            const urlBase = window.location.href.substring(0, window.location.href.lastIndexOf("/"));

            await emailjs.send("service_f66vzop", "template_7z7ykw4", {
                to_email: correoCliente,
                codigo_pedido: codigoSeguimiento,
                detalle: detalleProductos,
                total: money(totalCompra),
                link_seguimiento: `${urlBase}/seguimiento.html?codigo=${codigoSeguimiento}`
            }, "KDujWGiNqUOofc8D6");

            // 4. Limpiar carrito y cerrar modal
            cart = [];
            saveCart();
            renderCart();
            paymentForm.reset();
            togglePaymentModal(false);

            alert(`¡Pedido confirmado con ${metodoSeleccionado}!\n\nTu código de seguimiento es: ${codigoSeguimiento}\nHemos enviado los detalles y el enlace de rastreo a: ${correoCliente}`);

        } catch (err) {
            console.error("Error en el proceso:", err);
            alert("Ocurrió un problema al procesar el pedido. Verifica tu conexión.");
        } finally {
            confirmPayBtn.disabled = false;
            confirmPayBtn.textContent = "Confirmar pedido";
        }
    });
}

// ==========================================
// 17. MENÚ RESPONSIVE
// ==========================================

const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("main-nav");

if (menuBtn && nav) {

    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("open");
    });

}

// ==========================================
// 18 Y 19. CARGAR PRODUCTOS DE SUPABASE E INICIALIZAR TIENDA
// ==========================================

const SUPABASE_URL_TIENDA = "https://yujugfgeunfvppzugres.supabase.co";
const SUPABASE_KEY_TIENDA = "sb_publishable_wUHqIrPHloeCcBqVVtDWkQ_PC6pABvr";

async function cargarProductosDinamicos() {
    try {
        const res = await fetch(`${SUPABASE_URL_TIENDA}/rest/v1/productos?select=*&order=id.desc`, {
            headers: {
                "apikey": SUPABASE_KEY_TIENDA,
                "Authorization": `Bearer ${SUPABASE_KEY_TIENDA}`
            }
        });

        if (res.ok) {
            const data = await res.json();
            if (Array.isArray(data) && data.length > 0) {
                const extras = data.map((item) => ({
                    id: `db-${item.id}`,
                    name: item.name,
                    price: Number(item.price),
                    old: item.old ? Number(item.old) : null,
                    offer: Boolean(item.offer),
                    img: item.img
                }));
                products.unshift(...extras);
            }
        }
    } catch (err) {
        console.error("Error cargando productos extra:", err);
    }

    const params = new URLSearchParams(location.search);
    const q = (params.get("q") || "").trim().toLowerCase();

    if (document.getElementById("product-grid")) {
        const list = q
            ? products.filter((p) => p.name.toLowerCase().includes(q))
            : products;

        renderProducts(list);

        if (q) {
            const searchInput = document.getElementById("search-input");
            if (searchInput) {
                searchInput.value = params.get("q");
            }
        }
    }

    renderOffers();
    renderCart();
}

cargarProductosDinamicos();

console.log("TECHSTORE: página inicializada correctamente");