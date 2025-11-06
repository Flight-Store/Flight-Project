"""
Script para actualizar todas las páginas terciarias con:
- CSS común
- Topbar correcto con enlaces funcionales
- data-precio-usd en los precios
- Scripts para actualizar precios y contadores
"""

import os
import re

# Configuración de rutas
BASE_PATH = r"C:\Users\Santiago\Music\Proyecto Flight29oct - copia\ACTUALDATA\HTML Paginas"

# Mapeo de productos con sus IDs y precios
PRODUCTOS = {
    'Flight-Productoamd1.html': {'id': 'amd1', 'precio': 699, 'nombre': 'Ryzen 9 9950X3D', 'categoria': 'Procesadores AMD'},
    'Flight-Productoamd2.html': {'id': 'amd2', 'precio': 449, 'nombre': 'Ryzen 7 9800X3D', 'categoria': 'Procesadores AMD'},
    'Flight-Productoamd3.html': {'id': 'amd3', 'precio': 359, 'nombre': 'Ryzen 7 7800X3D', 'categoria': 'Procesadores AMD'},
    'Flight-Productoamd4.html': {'id': 'amd4', 'precio': 179, 'nombre': 'Ryzen 5 5600X', 'categoria': 'Procesadores AMD'},
    'Flight-Productoamd5.html': {'id': 'amd5', 'precio': 190, 'nombre': 'Ryzen 7 5800X', 'categoria': 'Procesadores AMD'},
    
    'Flight-Productointel1.html': {'id': 'intel1', 'precio': 440, 'nombre': 'Intel Core i9-14900K', 'categoria': 'Procesadores Intel'},
    'Flight-Productointel2.html': {'id': 'intel2', 'precio': 320, 'nombre': 'Intel Core i7-14700K', 'categoria': 'Procesadores Intel'},
    'Flight-Productointel3.html': {'id': 'intel3', 'precio': 90, 'nombre': 'Intel Core i3-14100F', 'categoria': 'Procesadores Intel'},
    'Flight-Productointel4.html': {'id': 'intel4', 'precio': 190, 'nombre': 'Intel Core i5-14600K', 'categoria': 'Procesadores Intel'},
    'Flight-Productointel5.html': {'id': 'intel5', 'precio': 590, 'nombre': 'Intel Core i9-13900K', 'categoria': 'Procesadores Intel'},
    
    'Flight-Productogranvidia1.html': {'id': 'nvidia1', 'precio': 1699, 'nombre': 'PNY GeForce RTX 4090 24GB', 'categoria': 'Gráficas Nvidia'},
    'Flight-Productogranvidia2.html': {'id': 'nvidia2', 'precio': 1249, 'nombre': 'ASUS ROG Strix GeForce RTX 4080 OC', 'categoria': 'Gráficas Nvidia'},
    'Flight-Productogranvidia3.html': {'id': 'nvidia3', 'precio': 1799, 'nombre': 'ASUS ROG Astral GeForce RTX 5080', 'categoria': 'Gráficas Nvidia'},
    'Flight-Productogranvidia4.html': {'id': 'nvidia4', 'precio': 3359, 'nombre': 'ASUS ROG Astral GeForce RTX 5090', 'categoria': 'Gráficas Nvidia'},
    'Flight-Productogranvidia5.html': {'id': 'nvidia5', 'precio': 3495, 'nombre': 'ASUS ROG Strix GeForce RTX 4090 OC', 'categoria': 'Gráficas Nvidia'},
    
    'Flight-Productogramd1.html': {'id': 'gramd1', 'precio': 1718, 'nombre': 'GIGABYTE GAMING RX 7900 XTX', 'categoria': 'Gráficas AMD'},
    'Flight-Productogramd2.html': {'id': 'gramd2', 'precio': 984, 'nombre': 'GIGABYTE GAMING RX 9070 XT', 'categoria': 'Gráficas AMD'},
    'Flight-Productogramd3.html': {'id': 'gramd3', 'precio': 732, 'nombre': 'GIGABYTE GAMING RX 7900 XT', 'categoria': 'Gráficas AMD'},
    'Flight-Productogramd4.html': {'id': 'gramd4', 'precio': 1099, 'nombre': 'ASROCK PHANTOM GAMING RX 7900 XT', 'categoria': 'Gráficas AMD'},
    'Flight-Productogramd5.html': {'id': 'gramd5', 'precio': 2136, 'nombre': 'ASROCK PHANTOM GAMING RX 7900 XTX', 'categoria': 'Gráficas AMD'},
    
    'Flight-Productomother1.html': {'id': 'mother1', 'precio': 439, 'nombre': 'ASRock X870E Taichi', 'categoria': 'Motherboards'},
    'Flight-Productomother2.html': {'id': 'mother2', 'precio': 372, 'nombre': 'B650E AORUS MASTER', 'categoria': 'Motherboards'},
    'Flight-Productomother3.html': {'id': 'mother3', 'precio': 459, 'nombre': 'MSI MAG Z790 Tomahawk WiFi', 'categoria': 'Motherboards'},
    'Flight-Productomother4.html': {'id': 'mother4', 'precio': 1198, 'nombre': 'ASUS ROG Strix Z790E Gaming WiFi', 'categoria': 'Motherboards'},
    'Flight-Productomother5.html': {'id': 'mother5', 'precio': 331, 'nombre': 'MSI MPG B650 Carbon WiFi', 'categoria': 'Motherboards'},
}

def actualizar_pagina_terciaria(archivo, producto_info):
    ruta_completa = os.path.join(BASE_PATH, archivo)
    
    if not os.path.exists(ruta_completa):
        print(f"Archivo no encontrado: {archivo}")
        return
    
    with open(ruta_completa, 'r', encoding='utf-8') as f:
        contenido = f.read()
    
    # Agregar CSS común si no existe
    if 'estilos-comunes.css' not in contenido:
        contenido = contenido.replace(
            'href="C:\\Users\\Santiago\\Music\\Proyecto Flight29oct - copia\\ACTUALDATA\\CSS-Pag-terciarias\\estilointel1.css">',
            'href="C:\\Users\\Santiago\\Music\\Proyecto Flight29oct - copia\\ACTUALDATA\\CSS-Pag-terciarias\\estilointel1.css">\n    <link rel="stylesheet" href="C:\\Users\\Santiago\\Music\\Proyecto Flight29oct - copia\\ACTUALDATA\\CSS\\estilos-comunes.css">'
        )
    
    # Actualizar topbar-left con enlace
    contenido = re.sub(
        r'<div class="topbar-terciaria-left">\s*<img',
        r'<div class="topbar-terciaria-left">\n            <a href="Flight.html">\n                <img',
        contenido
    )
    contenido = re.sub(
        r'(class="topbar-terciaria-logo">)\s*</div>',
        r'\1\n            </a>\n        </div>',
        contenido
    )
    
    # Actualizar topbar-center con icono correcto
    contenido = contenido.replace(
        'https://cdn-icons-png.flaticon.com/512/49/49116.png',
        'C:\\Users\\Santiago\\Music\\Proyecto Flight29oct - copia\\ACTUALDATA\\IMAGENES-LOGO-OTRAS COSAS\\iconos\\lupa.png'
    )
    
    # Actualizar topbar-right con enlaces funcionales
    topbar_right_nuevo = f'''        <div class="topbar-terciaria-right">
            <a href="Flight-Favoritos.html" class="topbar-terciaria-icono-link">
                <img src="C:\\Users\\Santiago\\Music\\Proyecto Flight29oct - copia\\ACTUALDATA\\IMAGENES-LOGO-OTRAS COSAS\\iconos\\favorito.png" alt="Favoritos"
                    class="topbar-terciaria-img">
                <span class="contador-terciaria">0</span>
            </a>
            <a href="#" class="topbar-terciaria-icono-link" id="icono-moneda-terciaria">
                <img src="C:\\Users\\Santiago\\Music\\Proyecto Flight29oct - copia\\ACTUALDATA\\IMAGENES-LOGO-OTRAS COSAS\\iconos\\moneda.png" alt="Cambio de moneda"
                    class="topbar-terciaria-img">
            </a>
            <a href="Flight-Carrito.html" class="topbar-terciaria-icono-link">
                <img src="C:\\Users\\Santiago\\Music\\Proyecto Flight29oct - copia\\ACTUALDATA\\IMAGENES-LOGO-OTRAS COSAS\\iconos\\carrito.png" alt="Carrito"
                    class="topbar-terciaria-img">
                <span class="contador-terciaria">0</span>
            </a>
            <a href="Flight-Usuario.html" class="topbar-terciaria-icono-link">
                <img src="C:\\Users\\Santiago\\Music\\Proyecto Flight29oct - copia\\ACTUALDATA\\IMAGENES-LOGO-OTRAS COSAS\\iconos\\usuario.png" alt="Usuario"
                    class="topbar-terciaria-img">
            </a>
        </div>'''
    
    contenido = re.sub(
        r'<div class="topbar-terciaria-right">.*?</div>',
        topbar_right_nuevo,
        contenido,
        flags=re.DOTALL
    )
    
    # Actualizar precio con data-precio-usd
    patron_precio = r'<p class="producto-precio">.*?US\$\d+</p>'
    nuevo_precio = f'<p class="producto-precio" data-precio-usd="{producto_info["precio"]}"><strong>Precio:</strong> US${producto_info["precio"]}</p>'
    contenido = re.sub(patron_precio, nuevo_precio, contenido)
    
    # Agregar botones si no existen
    if 'boton-favorito' not in contenido:
        contenido = contenido.replace(
            '<a href="#" class="boton-comprar">Comprar ahora</a>',
            f'''            <button class="boton-comprar" onclick="comprarProducto()">Comprar ahora</button>
            <button class="boton-favorito" id="btn-favorito" onclick="toggleFavorito()">Agregar a favoritos</button>'''
        )
    
    # Agregar scripts al final si no existen
    script_template = f'''    <script src="C:\\Users\\Santiago\\Music\\Proyecto Flight29oct - copia\\ACTUALDATA\\JS\\flight-funciones.js"></script>
    <script>
        const producto = {{
            id: '{producto_info["id"]}',
            nombre: '{producto_info["nombre"]}',
            precioUSD: {producto_info["precio"]},
            categoria: '{producto_info["categoria"]}'
        }};

        function comprarProducto() {{
            agregarAlCarrito(producto);
        }}

        function toggleFavorito() {{
            const btnFavorito = document.getElementById('btn-favorito');
            if (btnFavorito) {{
                if (esFavorito(producto.id)) {{
                    quitarFavorito(producto.id);
                    btnFavorito.textContent = 'Agregar a favoritos';
                    btnFavorito.classList.remove('activo');
                }} else {{
                    agregarFavorito(producto);
                    btnFavorito.textContent = 'En favoritos';
                    btnFavorito.classList.add('activo');
                }}
            }}
        }}

        function actualizarEstadoFavorito() {{
            const btnFavorito = document.getElementById('btn-favorito');
            if (btnFavorito) {{
                if (esFavorito(producto.id)) {{
                    btnFavorito.textContent = 'En favoritos';
                    btnFavorito.classList.add('activo');
                }} else {{
                    btnFavorito.textContent = 'Agregar a favoritos';
                    btnFavorito.classList.remove('activo');
                }}
            }}
        }}

        function actualizarContadoresTerciaria() {{
            const favoritos = obtenerFavoritos();
            const carrito = obtenerCarrito();
            const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
            
            const contadores = document.querySelectorAll('.contador-terciaria');
            contadores.forEach((contador) => {{
                const parent = contador.closest('.topbar-terciaria-icono-link');
                if (parent && parent.href.includes('favoritos')) {{
                    contador.textContent = favoritos.length;
                    contador.style.display = favoritos.length > 0 ? 'inline' : 'none';
                }} else if (parent && parent.href.includes('carrito')) {{
                    contador.textContent = totalItems;
                    contador.style.display = totalItems > 0 ? 'inline' : 'none';
                }}
            }});
        }}

        const iconoMoneda = document.getElementById('icono-moneda-terciaria');
        if (iconoMoneda) {{
            iconoMoneda.addEventListener('click', (e) => {{
                e.preventDefault();
                mostrarSelectorMoneda();
            }});
        }}

        actualizarEstadoFavorito();
        actualizarPrecios();
        actualizarContadoresTerciaria();
    </script>
</body>

</html>'''
    
    if 'flight-funciones.js' not in contenido:
        contenido = contenido.replace('</body>', script_template.replace('</body>', ''))
    
    # Guardar archivo actualizado
    with open(ruta_completa, 'w', encoding='utf-8') as f:
        f.write(contenido)
    
    print(f"✅ Actualizado: {archivo}")

if __name__ == "__main__":
    # Actualizar todas las páginas
    for archivo, producto_info in PRODUCTOS.items():
        if archivo not in ['Flight-Productoamd1.html', 'Flight-Productoamd2.html', 'Flight-Productoamd3.html', 'Flight-Productointel1.html']:
            try:
                actualizar_pagina_terciaria(archivo, producto_info)
            except Exception as e:
                print(f"❌ Error en {archivo}: {e}")
    
    print("\n✅ Actualización completada!")

