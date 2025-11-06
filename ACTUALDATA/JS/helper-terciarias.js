// Script helper para actualizar páginas terciarias
// Este archivo contiene un template y funciones para actualizar todas las páginas terciarias

const PRODUCTOS_TERCIARIOS = {
    // Procesadores AMD
    'amd1': { precio: 699, nombre: 'Ryzen 9 9950X3D', categoria: 'Procesadores AMD' },
    'amd2': { precio: 449, nombre: 'Ryzen 7 9800X3D', categoria: 'Procesadores AMD' },
    'amd3': { precio: 359, nombre: 'Ryzen 7 7800X3D', categoria: 'Procesadores AMD' },
    'amd4': { precio: 179, nombre: 'Ryzen 5 5600X', categoria: 'Procesadores AMD' },
    'amd5': { precio: 190, nombre: 'Ryzen 7 5800X', categoria: 'Procesadores AMD' },
    
    // Procesadores Intel
    'intel1': { precio: 440, nombre: 'Intel Core i9-14900K', categoria: 'Procesadores Intel' },
    'intel2': { precio: 320, nombre: 'Intel Core i7-14700K', categoria: 'Procesadores Intel' },
    'intel3': { precio: 90, nombre: 'Intel Core i3-14100F', categoria: 'Procesadores Intel' },
    'intel4': { precio: 190, nombre: 'Intel Core i5-14600K', categoria: 'Procesadores Intel' },
    'intel5': { precio: 590, nombre: 'Intel Core i9-13900K', categoria: 'Procesadores Intel' },
    
    // Gráficas Nvidia
    'nvidia1': { precio: 1699, nombre: 'PNY GeForce RTX 4090 24GB', categoria: 'Gráficas Nvidia' },
    'nvidia2': { precio: 1249, nombre: 'ASUS ROG Strix GeForce RTX 4080 OC', categoria: 'Gráficas Nvidia' },
    'nvidia3': { precio: 1799, nombre: 'ASUS ROG Astral GeForce RTX 5080', categoria: 'Gráficas Nvidia' },
    'nvidia4': { precio: 3359, nombre: 'ASUS ROG Astral GeForce RTX 5090', categoria: 'Gráficas Nvidia' },
    'nvidia5': { precio: 3495, nombre: 'ASUS ROG Strix GeForce RTX 4090 OC', categoria: 'Gráficas Nvidia' },
    
    // Gráficas AMD
    'gramd1': { precio: 1718, nombre: 'GIGABYTE GAMING RX 7900 XTX', categoria: 'Gráficas AMD' },
    'gramd2': { precio: 984, nombre: 'GIGABYTE GAMING RX 9070 XT', categoria: 'Gráficas AMD' },
    'gramd3': { precio: 732, nombre: 'GIGABYTE GAMING RX 7900 XT', categoria: 'Gráficas AMD' },
    'gramd4': { precio: 1099, nombre: 'ASROCK PHANTOM GAMING RX 7900 XT', categoria: 'Gráficas AMD' },
    'gramd5': { precio: 2136, nombre: 'ASROCK PHANTOM GAMING RX 7900 XTX', categoria: 'Gráficas AMD' },
    
    // Motherboards
    'mother1': { precio: 439, nombre: 'ASRock X870E Taichi', categoria: 'Motherboards' },
    'mother2': { precio: 372, nombre: 'B650E AORUS MASTER', categoria: 'Motherboards' },
    'mother3': { precio: 459, nombre: 'MSI MAG Z790 Tomahawk WiFi', categoria: 'Motherboards' },
    'mother4': { precio: 1198, nombre: 'ASUS ROG Strix Z790E Gaming WiFi', categoria: 'Motherboards' },
    'mother5': { precio: 331, nombre: 'MSI MPG B650 Carbon WiFi', categoria: 'Motherboards' }
};

function obtenerScriptTerciaria(productoId) {
    const producto = PRODUCTOS_TERCIARIOS[productoId];
    if (!producto) return '';
    
    return `
    <script src="../js/flight-funciones.js"></script>
    <script>
        const producto = {
            id: '${productoId}',
            nombre: '${producto.nombre}',
            precioUSD: ${producto.precio},
            categoria: '${producto.categoria}'
        };

        function comprarProducto() {
            agregarAlCarrito(producto);
        }

        function toggleFavorito() {
            const btnFavorito = document.getElementById('btn-favorito');
            if (btnFavorito) {
                if (esFavorito(producto.id)) {
                    quitarFavorito(producto.id);
                    btnFavorito.textContent = 'Agregar a favoritos';
                    btnFavorito.classList.remove('activo');
                } else {
                    agregarFavorito(producto);
                    btnFavorito.textContent = 'En favoritos';
                    btnFavorito.classList.add('activo');
                }
            }
        }

        function actualizarContadoresTerciaria() {
            const favoritos = obtenerFavoritos();
            const carrito = obtenerCarrito();
            const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
            
            const contadores = document.querySelectorAll('.contador-terciaria');
            contadores.forEach((contador) => {
                const parent = contador.closest('.topbar-terciaria-icono-link');
                if (parent && parent.href.includes('favoritos')) {
                    contador.textContent = favoritos.length;
                    contador.style.display = favoritos.length > 0 ? 'inline' : 'none';
                } else if (parent && parent.href.includes('carrito')) {
                    contador.textContent = totalItems;
                    contador.style.display = totalItems > 0 ? 'inline' : 'none';
                }
            });
        }

        const iconoMoneda = document.getElementById('icono-moneda-terciaria');
        if (iconoMoneda) {
            iconoMoneda.addEventListener('click', (e) => {
                e.preventDefault();
                mostrarSelectorMoneda();
            });
        }

        actualizarPrecios();
        actualizarContadoresTerciaria();
    </script>`;
}

