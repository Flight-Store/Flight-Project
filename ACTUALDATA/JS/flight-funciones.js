// ============================================
// SISTEMA DE MONEDA
// ============================================
const TASAS_CAMBIO = {
    'USD': 1.0,
    'EUR': 0.92,
    'GBP': 0.79,
    'JPY': 150.0,
    'CAD': 1.35,
    'AUD': 1.52,
    'CHF': 0.88,
    'CNY': 7.20,
    'MXN': 17.0,
    'UYU': 38.5,
    'CLP': 915,
    'ARS': 850,
    'COP': 3900,
    'BRL': 4.95,
    'PEN': 3.75,
    'BOB': 6.90,
    'PYG': 7300,
    'VES': 36.0,
    'GTQ': 7.80,
    'HNL': 24.70,
    'NIO': 36.80,
    'CRC': 515,
    'PAB': 1.0,
    'DOP': 59.0,
    'HTG': 132.0,
    'JMD': 155.0,
    'TTD': 6.78,
    'BBD': 2.0,
    'BZD': 2.0,
    'XCD': 2.70
};

const SIMBOLOS_MONEDA = {
    'USD': 'U$D',
    'EUR': '€',
    'GBP': '£',
    'JPY': '¥',
    'CAD': 'C$',
    'AUD': 'A$',
    'CHF': 'CHF',
    'CNY': '¥',
    'MXN': '$',
    'UYU': '$U',
    'CLP': '$',
    'ARS': '$',
    'COP': '$',
    'BRL': 'R$',
    'PEN': 'S/',
    'BOB': 'Bs',
    'PYG': '₲',
    'VES': 'Bs',
    'GTQ': 'Q',
    'HNL': 'L',
    'NIO': 'C$',
    'CRC': '₡',
    'PAB': 'B/.',
    'DOP': 'RD$',
    'HTG': 'G',
    'JMD': 'J$',
    'TTD': 'TT$',
    'BBD': 'Bds$',
    'BZD': 'BZ$',
    'XCD': 'EC$'
};

let monedaActual = localStorage.getItem('monedaActual') || 'USD';

function cambiarMoneda(nuevaMoneda) {
    monedaActual = nuevaMoneda;
    localStorage.setItem('monedaActual', nuevaMoneda);
    actualizarPrecios();
    actualizarTotalCarrito();
}

function convertirPrecio(precioUSD) {
    return precioUSD * TASAS_CAMBIO[monedaActual];
}

function formatearPrecio(precio) {
    const simbolo = SIMBOLOS_MONEDA[monedaActual];
    return `${simbolo} ${precio.toFixed(2)}`;
}

function actualizarPrecios() {
    const elementosPrecio = document.querySelectorAll('[data-precio-usd]');
    elementosPrecio.forEach(elemento => {
        const precioUSD = parseFloat(elemento.getAttribute('data-precio-usd'));
        const precioConvertido = convertirPrecio(precioUSD);
        // Preservar el formato con <strong> si existe
        const tieneStrong = elemento.innerHTML.includes('<strong>');
        if (tieneStrong) {
            elemento.innerHTML = `<strong>Precio:</strong> ${formatearPrecio(precioConvertido)}`;
        } else {
            elemento.textContent = `Precio: ${formatearPrecio(precioConvertido)}`;
        }
    });
}

// ============================================
// SISTEMA DE FAVORITOS
// ============================================
function obtenerFavoritos() {
    const favoritos = localStorage.getItem('favoritos');
    return favoritos ? JSON.parse(favoritos) : [];
}

function guardarFavoritos(favoritos) {
    localStorage.setItem('favoritos', JSON.stringify(favoritos));
}

function agregarFavorito(producto) {
    let favoritos = obtenerFavoritos();
    if (!favoritos.find(p => p.id === producto.id)) {
        favoritos.push(producto);
        guardarFavoritos(favoritos);
        actualizarContadorFavoritos();
        return true;
    }
    return false;
}

function quitarFavorito(productoId) {
    let favoritos = obtenerFavoritos();
    favoritos = favoritos.filter(p => p.id !== productoId);
    guardarFavoritos(favoritos);
    actualizarContadorFavoritos();
}

function esFavorito(productoId) {
    const favoritos = obtenerFavoritos();
    return favoritos.some(p => p.id === productoId);
}

function actualizarContadorFavoritos() {
    const favoritos = obtenerFavoritos();
    const contadores = document.querySelectorAll('.topbar-icono[href*="favoritos"] .contador');
    contadores.forEach(contador => {
        contador.textContent = favoritos.length;
        contador.style.display = favoritos.length > 0 ? 'inline' : 'none';
    });
}

// ============================================
// SISTEMA DE CARRITO
// ============================================
function obtenerCarrito() {
    const carrito = localStorage.getItem('carrito');
    return carrito ? JSON.parse(carrito) : [];
}

function guardarCarrito(carrito) {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

function agregarAlCarrito(producto) {
    let carrito = obtenerCarrito();
    const productoExistente = carrito.find(p => p.id === producto.id);
    
    if (productoExistente) {
        productoExistente.cantidad += 1;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }
    
    guardarCarrito(carrito);
    actualizarContadorCarrito();
    actualizarTotalCarrito();
    
    // Mostrar diálogo de confirmación
    mostrarDialogoCarrito(producto);
}

function quitarDelCarrito(productoId) {
    let carrito = obtenerCarrito();
    carrito = carrito.filter(p => p.id !== productoId);
    guardarCarrito(carrito);
    actualizarContadorCarrito();
    actualizarTotalCarrito();
}

function actualizarCantidadCarrito(productoId, cantidad) {
    let carrito = obtenerCarrito();
    const producto = carrito.find(p => p.id === productoId);
    if (producto) {
        if (cantidad <= 0) {
            quitarDelCarrito(productoId);
        } else {
            producto.cantidad = cantidad;
            guardarCarrito(carrito);
            actualizarContadorCarrito();
            actualizarTotalCarrito();
        }
    }
}

function calcularTotalCarrito() {
    const carrito = obtenerCarrito();
    return carrito.reduce((total, item) => {
        return total + (item.precioUSD * item.cantidad);
    }, 0);
}

function actualizarContadorCarrito() {
    const carrito = obtenerCarrito();
    const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    const contadores = document.querySelectorAll('.topbar-icono[href*="carrito"] .contador');
    contadores.forEach(contador => {
        contador.textContent = totalItems;
        contador.style.display = totalItems > 0 ? 'inline' : 'none';
    });
}

function actualizarTotalCarrito() {
    const total = calcularTotalCarrito();
    const totalConvertido = convertirPrecio(total);
    const elementosTotal = document.querySelectorAll('.topbar-total');
    elementosTotal.forEach(elemento => {
        elemento.textContent = formatearPrecio(totalConvertido);
    });
}

function mostrarDialogoCarrito(producto) {
    const dialog = document.createElement('div');
    dialog.className = 'dialogo-carrito';
    dialog.innerHTML = `
        <div class="dialogo-contenido">
            <h3>Producto agregado al carrito</h3>
            <p>${producto.nombre}</p>
            <div class="dialogo-botones">
                <button onclick="window.location.href=getHtmlPath('Flight-Carrito.html')" class="btn-ir-carrito">Ir al carrito</button>
                <button onclick="cerrarDialogoCarrito()" class="btn-seguir-comprando">Seguir comprando</button>
            </div>
        </div>
    `;
    document.body.appendChild(dialog);
    setTimeout(() => dialog.classList.add('mostrar'), 10);
}

function cerrarDialogoCarrito() {
    const dialog = document.querySelector('.dialogo-carrito');
    if (dialog) {
        dialog.classList.remove('mostrar');
        setTimeout(() => dialog.remove(), 300);
    }
}

// ============================================
// SISTEMA DE BUSCADOR
// ============================================
const PRODUCTOS_BASE = [
    // Procesadores Intel
    { id: 'intel1', nombre: 'Intel Core i9-14900K', categoria: 'Procesadores Intel', precio: 440, url: 'Flight-Productointel1.html', tipo: 'procesador' },
    { id: 'intel2', nombre: 'Intel Core i7-14700K', categoria: 'Procesadores Intel', precio: 320, url: 'Flight-Productointel2.html', tipo: 'procesador' },
    { id: 'intel3', nombre: 'Intel Core i3-14100F', categoria: 'Procesadores Intel', precio: 90, url: 'Flight-Productointel3.html', tipo: 'procesador' },
    { id: 'intel4', nombre: 'Intel Core i5-14600K', categoria: 'Procesadores Intel', precio: 190, url: 'Flight-Productointel4.html', tipo: 'procesador' },
    { id: 'intel5', nombre: 'Intel Core i9-13900K', categoria: 'Procesadores Intel', precio: 590, url: 'Flight-Productointel5.html', tipo: 'procesador' },
    
    // Procesadores AMD
    { id: 'amd1', nombre: 'Ryzen 9 9950X3D', categoria: 'Procesadores AMD', precio: 699, url: 'Flight-Productoamd1.html', tipo: 'procesador' },
    { id: 'amd2', nombre: 'Ryzen 7 9800X3D', categoria: 'Procesadores AMD', precio: 449, url: 'Flight-Productoamd2.html', tipo: 'procesador' },
    { id: 'amd3', nombre: 'Ryzen 7 7800X3D', categoria: 'Procesadores AMD', precio: 359, url: 'Flight-Productoamd3.html', tipo: 'procesador' },
    { id: 'amd4', nombre: 'Ryzen 5 5600X', categoria: 'Procesadores AMD', precio: 179, url: 'Flight-Productoamd4.html', tipo: 'procesador' },
    { id: 'amd5', nombre: 'Ryzen 7 5800X', categoria: 'Procesadores AMD', precio: 190, url: 'Flight-Productoamd5.html', tipo: 'procesador' },
    
    // Gráficas Nvidia
    { id: 'nvidia1', nombre: 'PNY GeForce RTX 4090 24GB', categoria: 'Gráficas Nvidia', precio: 1699, url: 'Flight-Productogranvidia1.html', tipo: 'grafica' },
    { id: 'nvidia2', nombre: 'ASUS ROG Strix GeForce RTX 4080 OC', categoria: 'Gráficas Nvidia', precio: 1249, url: 'Flight-Productogranvidia2.html', tipo: 'grafica' },
    { id: 'nvidia3', nombre: 'ASUS ROG Astral GeForce RTX 5080', categoria: 'Gráficas Nvidia', precio: 1799, url: 'Flight-Productogranvidia3.html', tipo: 'grafica' },
    { id: 'nvidia4', nombre: 'ASUS ROG Astral GeForce RTX 5090', categoria: 'Gráficas Nvidia', precio: 3359, url: 'Flight-Productogranvidia4.html', tipo: 'grafica' },
    { id: 'nvidia5', nombre: 'ASUS ROG Strix GeForce RTX 4090 OC', categoria: 'Gráficas Nvidia', precio: 3495, url: 'Flight-Productogranvidia5.html', tipo: 'grafica' },
    
    // Gráficas AMD
    { id: 'gramd1', nombre: 'GIGABYTE GAMING RX 7900 XTX', categoria: 'Gráficas AMD', precio: 1718, url: 'Flight-Productogramd1.html', tipo: 'grafica' },
    { id: 'gramd2', nombre: 'GIGABYTE GAMING RX 9070 XT', categoria: 'Gráficas AMD', precio: 984, url: 'Flight-Productogramd2.html', tipo: 'grafica' },
    { id: 'gramd3', nombre: 'GIGABYTE GAMING RX 7900 XT', categoria: 'Gráficas AMD', precio: 732, url: 'Flight-Productogramd3.html', tipo: 'grafica' },
    { id: 'gramd4', nombre: 'ASROCK PHANTOM GAMING RX 7900 XT', categoria: 'Gráficas AMD', precio: 1099, url: 'Flight-Productogramd4.html', tipo: 'grafica' },
    { id: 'gramd5', nombre: 'ASROCK PHANTOM GAMING RX 7900 XTX', categoria: 'Gráficas AMD', precio: 2136, url: 'Flight-Productogramd5.html', tipo: 'grafica' },
    
    // Motherboards
    { id: 'mother1', nombre: 'ASRock X870E Taichi', categoria: 'Motherboards', precio: 439, url: 'Flight-Productomother1.html', tipo: 'motherboard' },
    { id: 'mother2', nombre: 'B650E AORUS MASTER', categoria: 'Motherboards', precio: 372, url: 'Flight-Productomother2.html', tipo: 'motherboard' },
    { id: 'mother3', nombre: 'MSI MAG Z790 Tomahawk WiFi', categoria: 'Motherboards', precio: 459, url: 'Flight-Productomother3.html', tipo: 'motherboard' },
    { id: 'mother4', nombre: 'ASUS ROG Strix Z790E Gaming WiFi', categoria: 'Motherboards', precio: 1198, url: 'Flight-Productomother4.html', tipo: 'motherboard' },
    { id: 'mother5', nombre: 'MSI MPG B650 Carbon WiFi', categoria: 'Motherboards', precio: 331, url: 'Flight-Productomother5.html', tipo: 'motherboard' }
];

function buscarProductos(termino) {
    const terminoLower = termino.toLowerCase();
    return PRODUCTOS_BASE.filter(producto => 
        producto.nombre.toLowerCase().includes(terminoLower) ||
        producto.categoria.toLowerCase().includes(terminoLower) ||
        producto.tipo.toLowerCase().includes(terminoLower) ||
        producto.precio.toString().includes(termino)
    );
}

function inicializarBuscador() {
    const formulariosBusqueda = document.querySelectorAll('.topbar-form');
    formulariosBusqueda.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = form.querySelector('.topbar-busqueda') || form.querySelector('.topbar-terciaria-input');
            const termino = input.value.trim();
            if (termino) {
                realizarBusqueda(termino);
            }
        });
    });
}

function realizarBusqueda(termino) {
    const resultados = buscarProductos(termino);
    localStorage.setItem('resultadosBusqueda', JSON.stringify(resultados));
    localStorage.setItem('terminoBusqueda', termino);
    window.location.href = getHtmlPath('Flight-Busqueda.html');
}

// ============================================
// SISTEMA DE USUARIO/LOGIN
// ============================================
function obtenerUsuarioActual() {
    const usuario = localStorage.getItem('usuarioActual');
    return usuario ? JSON.parse(usuario) : null;
}

function guardarUsuarioActual(usuario) {
    localStorage.setItem('usuarioActual', JSON.stringify(usuario));
}

function cerrarSesion() {
    localStorage.removeItem('usuarioActual');
    actualizarEstadoUsuario();
}

function actualizarEstadoUsuario() {
    const usuario = obtenerUsuarioActual();
    const iconosUsuario = document.querySelectorAll('.topbar-login');
    iconosUsuario.forEach(icono => {
        if (usuario) {
            icono.title = `Usuario: ${usuario.nombre}`;
        } else {
            icono.title = 'Iniciar sesión';
        }
    });
}

// ============================================
// HELPER PARA RUTAS RELATIVAS
// ============================================
function getHtmlPath(filename) {
    // Detectar si estamos en la raíz o en html/
    const currentPath = window.location.pathname;
    if (currentPath.includes('/html/') || currentPath.endsWith('.html')) {
        // Si estamos en html/, las rutas son relativas sin ../
        const pathParts = currentPath.split('/');
        if (pathParts[pathParts.length - 2] === 'html') {
            return filename; // Ya estamos en html/, usar ruta relativa
        }
    }
    // Si estamos en la raíz, usar html/filename
    return 'html/' + filename;
}

// ============================================
// INICIALIZACIÓN
// ============================================
function inicializar() {
    // Actualizar contadores y precios
    actualizarContadorFavoritos();
    actualizarContadorCarrito();
    actualizarTotalCarrito();
    actualizarEstadoUsuario();
    
    // Inicializar buscador
    inicializarBuscador();
    
    // Configurar enlaces de iconos
    const iconosFavoritos = document.querySelectorAll('.topbar-icono[href="#"]');
    iconosFavoritos.forEach(icono => {
        const img = icono.querySelector('img');
        if (img && img.alt === 'Favoritos') {
            icono.href = getHtmlPath('Flight-Favoritos.html');
        } else if (img && img.alt === 'Carrito') {
            icono.href = getHtmlPath('Flight-Carrito.html');
        } else if (img && img.alt === 'Cambio de moneda') {
            icono.addEventListener('click', (e) => {
                e.preventDefault();
                mostrarSelectorMoneda();
            });
        }
    });
    
    const iconosUsuario = document.querySelectorAll('.topbar-login');
    iconosUsuario.forEach(icono => {
        icono.href = getHtmlPath('Flight-Usuario.html');
    });
    
    // Actualizar precios si hay elementos con data-precio-usd
    actualizarPrecios();
}

function mostrarSelectorMoneda() {
    const dialog = document.createElement('div');
    dialog.className = 'dialogo-moneda';
    dialog.innerHTML = `
        <div class="dialogo-contenido">
            <h3>Seleccionar moneda</h3>
            <div class="lista-moneda">
                <h4 style="margin: 10px 0 5px 0; color: #666; font-size: 14px;">Monedas Universales</h4>
                <button onclick="cambiarMoneda('USD'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'USD' ? 'activa' : ''}">
                    Dólares Estadounidenses (USD)
                </button>
                <button onclick="cambiarMoneda('EUR'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'EUR' ? 'activa' : ''}">
                    Euros (EUR)
                </button>
                <button onclick="cambiarMoneda('GBP'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'GBP' ? 'activa' : ''}">
                    Libras Esterlinas (GBP)
                </button>
                <button onclick="cambiarMoneda('JPY'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'JPY' ? 'activa' : ''}">
                    Yenes Japoneses (JPY)
                </button>
                <button onclick="cambiarMoneda('CAD'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'CAD' ? 'activa' : ''}">
                    Dólares Canadienses (CAD)
                </button>
                <button onclick="cambiarMoneda('AUD'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'AUD' ? 'activa' : ''}">
                    Dólares Australianos (AUD)
                </button>
                <button onclick="cambiarMoneda('CHF'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'CHF' ? 'activa' : ''}">
                    Francos Suizos (CHF)
                </button>
                <button onclick="cambiarMoneda('CNY'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'CNY' ? 'activa' : ''}">
                    Yuanes Chinos (CNY)
                </button>
                <h4 style="margin: 15px 0 5px 0; color: #666; font-size: 14px;">América Latina</h4>
                <button onclick="cambiarMoneda('MXN'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'MXN' ? 'activa' : ''}">
                    Pesos Mexicanos (MXN)
                </button>
                <button onclick="cambiarMoneda('ARS'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'ARS' ? 'activa' : ''}">
                    Pesos Argentinos (ARS)
                </button>
                <button onclick="cambiarMoneda('BRL'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'BRL' ? 'activa' : ''}">
                    Reales Brasileños (BRL)
                </button>
                <button onclick="cambiarMoneda('CLP'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'CLP' ? 'activa' : ''}">
                    Pesos Chilenos (CLP)
                </button>
                <button onclick="cambiarMoneda('COP'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'COP' ? 'activa' : ''}">
                    Pesos Colombianos (COP)
                </button>
                <button onclick="cambiarMoneda('UYU'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'UYU' ? 'activa' : ''}">
                    Pesos Uruguayos (UYU)
                </button>
                <button onclick="cambiarMoneda('PEN'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'PEN' ? 'activa' : ''}">
                    Soles Peruanos (PEN)
                </button>
                <button onclick="cambiarMoneda('BOB'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'BOB' ? 'activa' : ''}">
                    Bolivianos (BOB)
                </button>
                <button onclick="cambiarMoneda('PYG'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'PYG' ? 'activa' : ''}">
                    Guaraníes Paraguayos (PYG)
                </button>
                <button onclick="cambiarMoneda('VES'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'VES' ? 'activa' : ''}">
                    Bolívares Venezolanos (VES)
                </button>
                <button onclick="cambiarMoneda('GTQ'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'GTQ' ? 'activa' : ''}">
                    Quetzales Guatemaltecos (GTQ)
                </button>
                <button onclick="cambiarMoneda('HNL'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'HNL' ? 'activa' : ''}">
                    Lempiras Hondureños (HNL)
                </button>
                <button onclick="cambiarMoneda('NIO'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'NIO' ? 'activa' : ''}">
                    Córdobas Nicaragüenses (NIO)
                </button>
                <button onclick="cambiarMoneda('CRC'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'CRC' ? 'activa' : ''}">
                    Colones Costarricenses (CRC)
                </button>
                <button onclick="cambiarMoneda('PAB'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'PAB' ? 'activa' : ''}">
                    Balboas Panameños (PAB)
                </button>
                <button onclick="cambiarMoneda('DOP'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'DOP' ? 'activa' : ''}">
                    Pesos Dominicanos (DOP)
                </button>
                <button onclick="cambiarMoneda('HTG'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'HTG' ? 'activa' : ''}">
                    Gourdes Haitianos (HTG)
                </button>
                <button onclick="cambiarMoneda('JMD'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'JMD' ? 'activa' : ''}">
                    Dólares Jamaiquinos (JMD)
                </button>
                <button onclick="cambiarMoneda('TTD'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'TTD' ? 'activa' : ''}">
                    Dólares de Trinidad y Tobago (TTD)
                </button>
                <button onclick="cambiarMoneda('BBD'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'BBD' ? 'activa' : ''}">
                    Dólares Barbadenses (BBD)
                </button>
                <button onclick="cambiarMoneda('BZD'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'BZD' ? 'activa' : ''}">
                    Dólares Beliceños (BZD)
                </button>
                <button onclick="cambiarMoneda('XCD'); cerrarDialogoMoneda();" class="opcion-moneda ${monedaActual === 'XCD' ? 'activa' : ''}">
                    Dólares del Caribe Oriental (XCD)
                </button>
            </div>
            <button onclick="cerrarDialogoMoneda()" class="btn-cerrar">Cerrar</button>
        </div>
    `;
    document.body.appendChild(dialog);
    setTimeout(() => dialog.classList.add('mostrar'), 10);
    
    dialog.addEventListener('click', (e) => {
        if (e.target === dialog) {
            cerrarDialogoMoneda();
        }
    });
}

function cerrarDialogoMoneda() {
    const dialog = document.querySelector('.dialogo-moneda');
    if (dialog) {
        dialog.classList.remove('mostrar');
        setTimeout(() => dialog.remove(), 300);
    }
}

// Ejecutar inicialización cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializar);
} else {
    inicializar();
}

