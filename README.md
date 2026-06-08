# Tienda Online React - Trabajo Práctico - Grupo 22

## Descripcion

Tienda online llamada TechStore creada con React y Vite: catálogo de productos mockeados, búsqueda y filtros por categoría, vista de detalle por producto y un carrito de compras que valida stock; incluye un checkout simulado con formulario validado y feedback visual. Está pensada para ser responsive usando React Bootstrap y manejar el estado del carrito con Context API, ofreciendo una experiencia simple y realista.

## Funcionalidades Principales

- **Catálogo de Productos**: Listado de al menos 12 productos mockeados con información completa.
- **Búsqueda y Filtros**: Busca por nombre o filtra por categorías.
- **Detalle de Producto**: Ruta dinámica para ver la información ampliada de cada ítem.
- **Carrito de Compras**: Agregar productos, modificar cantidades (validando stock máximo) y eliminar ítems.
- **Checkout Simulado**: Formulario controlado con validaciones y modal de éxito simulando la finalización del pago.
- **Responsive Design**: Diseño adaptativo utilizando React Bootstrap para una experiencia impecable en todos los dispositivos.

## Tecnologías Utilizadas

- **React 18** (Inicializado con Vite)
- **React Router DOM v6** (Navegación sin recargas)
- **React Bootstrap / Bootstrap 5** (Framework CSS base)
- **React Icons** (Iconografía)
- **Context API** (Manejo del estado global del carrito)
- **CSS Modules / Custom CSS** (Para animaciones y detalles visuales)

## Estructura del Proyecto
```
src/
├── components/    # Componentes reutilizables (Navbar, Footer, Cards)
├── context/       # Estado global (CartContext)
├── data/          # Base de datos mockeada (productos.js)
├── pages/         # Vistas principales de la aplicación
├── App.jsx        # Rutas principales
└── main.jsx       # Punto de entrada
```

## Instrucciones de Instalación y Ejecución

Sigue estos pasos para clonar y ejecutar el proyecto localmente:

1. **Clonar el repositorio** (si aplica) o descomprimir el proyecto.
2. **Abrir la terminal** en la carpeta raíz del proyecto.
3. **Instalar las dependencias**:
   ```
   npm install
   ```
4. **Ejecutar el servidor de desarrollo**:
   ```
   npm run dev
   ```
6. **Abrir en el navegador**:
   Visita `http://localhost:5173/` (o la ruta que indique Vite en la consola).

## Integrantes del Grupo 22

- Franco Ariel Martín
- Guillermo Castro
- Damian Piana

## Capturas de Pantalla
### INICIO
![Inicio](public/capturas/inicio.png)

### CATALOGO
![Catalogo](public/capturas/catalogo.png)

### CARRITO
![Carrito](public/capturas/carrito.png)

### CONTACTO
![Contacto](public/capturas/contacto.png)

