#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script para actualizar iconos PNG a SVG en todas las páginas de productos individuales
"""
import os
import re
from pathlib import Path

# Patrón de reemplazo para los iconos
icono_buscar_old = '''<img src="../assets/iconos/lupa.png"
                        alt="Buscar" class="topbar-terciaria-icono">'''

icono_buscar_new = '''<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="topbar-terciaria-icono">
                        <circle cx="11" cy="11" r="8"/>
                        <path d="m21 21-4.35-4.35"/>
                    </svg>'''

icono_favorito_old = '''<img src="../assets/iconos/favorito.png"
                    alt="Favoritos" class="topbar-terciaria-img">'''

icono_favorito_new = '''<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="topbar-terciaria-img">
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.29 1.51 4.04 3 5.5l7 7Z"/>
                </svg>'''

icono_moneda_old = '''<img src="../assets/iconos/moneda.png"
                    alt="Cambio de moneda" class="topbar-terciaria-img">'''

icono_moneda_new = '''<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="topbar-terciaria-img">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 6v12M15 9a3 3 0 1 0-6 0M9 15a3 3 0 1 0 6 0"/>
                    <path d="M12 2v2M12 20v2M2 12h2M20 12h2"/>
                </svg>'''

icono_carrito_old = '''<img src="../assets/iconos/carrito.png"
                    alt="Carrito" class="topbar-terciaria-img">'''

icono_carrito_new = '''<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="topbar-terciaria-img">
                    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>
                    <path d="M3 6h18"/>
                    <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>'''

icono_usuario_old = '''<img src="../assets/iconos/usuario.png"
                    alt="Usuario" class="topbar-terciaria-img">'''

icono_usuario_new = '''<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="topbar-terciaria-img">
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                </svg>'''

def update_file(file_path):
    """Actualiza los iconos en un archivo HTML"""
    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
        
        original_content = content
        
        # Reemplazar iconos
        content = content.replace(icono_buscar_old, icono_buscar_new)
        content = content.replace(icono_favorito_old, icono_favorito_new)
        content = content.replace(icono_moneda_old, icono_moneda_new)
        content = content.replace(icono_carrito_old, icono_carrito_new)
        content = content.replace(icono_usuario_old, icono_usuario_new)
        
        # También manejar variaciones sin saltos de línea
        content = re.sub(
            r'<img src="\.\./assets/iconos/lupa\.png".*?class="topbar-terciaria-icono">',
            icono_buscar_new.replace('\n', ''),
            content
        )
        content = re.sub(
            r'<img src="\.\./assets/iconos/favorito\.png".*?class="topbar-terciaria-img">',
            icono_favorito_new.replace('\n', ''),
            content
        )
        content = re.sub(
            r'<img src="\.\./assets/iconos/moneda\.png".*?class="topbar-terciaria-img">',
            icono_moneda_new.replace('\n', ''),
            content
        )
        content = re.sub(
            r'<img src="\.\./assets/iconos/carrito\.png".*?class="topbar-terciaria-img">',
            icono_carrito_new.replace('\n', ''),
            content
        )
        content = re.sub(
            r'<img src="\.\./assets/iconos/usuario\.png".*?class="topbar-terciaria-img">',
            icono_usuario_new.replace('\n', ''),
            content
        )
        
        if content != original_content:
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
            return True
        return False
    except Exception as e:
        print(f"Error procesando {file_path}: {e}")
        return False

def main():
    """Función principal"""
    html_dir = Path('ACTUALDATA/html')
    
    # Buscar todos los archivos Flight-Producto*.html
    product_files = list(html_dir.glob('Flight-Producto*.html'))
    
    print(f"Encontrados {len(product_files)} archivos de productos")
    
    updated = 0
    for file_path in product_files:
        if update_file(file_path):
            print(f"✓ Actualizado: {file_path.name}")
            updated += 1
        else:
            print(f"- Sin cambios: {file_path.name}")
    
    print(f"\nTotal actualizados: {updated}/{len(product_files)}")

if __name__ == '__main__':
    main()

