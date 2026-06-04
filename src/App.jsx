import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CustomNavbar from './components/Navbar';
import Footer from './components/Footer';
import Inicio from './pages/Inicio';
import Productos from './pages/Productos';
import DetalleProducto from './pages/DetalleProducto';
import Carrito from './pages/Carrito';
import Contacto from './pages/Contacto';
import { CartContext } from './context/CartContext';
import './App.css';

function App() {

  const [carrito, setCarrito] = useState(() => {
    try {
      const carritoGuardado = localStorage.getItem('carrito');
      return carritoGuardado ? JSON.parse(carritoGuardado) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(
      'carrito',
      JSON.stringify(carrito)
    );
  }, [carrito]);

  // Calculamos el total de items
  const cantidadTotal = carrito.reduce(
    (acc, item) => acc + item.cantidad,
    0
  );

  // Calculamos el precio total
  const totalGeneral = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );

  const agregarAlCarrito = (producto, cantidad = 1) => {
    if (producto.stock === 0) return;

    setCarrito((prevCarrito) => {
      const itemExistente = prevCarrito.find(
        (item) => item.id === producto.id
      );

      if (itemExistente) {
        if (itemExistente.cantidad + cantidad > producto.stock) {
          return prevCarrito;
        }

        return prevCarrito.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + cantidad }
            : item
        );
      } else {
        return [...prevCarrito, { ...producto, cantidad }];
      }
    });
  };

  const modificarCantidad = (id, nuevaCantidad, stockMaximo) => {
    if (nuevaCantidad < 1) return;
    if (nuevaCantidad > stockMaximo) return;

    setCarrito((prevCarrito) =>
      prevCarrito.map((item) =>
        item.id === id
          ? { ...item, cantidad: nuevaCantidad }
          : item
      )
    );
  };

  const eliminarDelCarrito = (id) => {
    setCarrito((prevCarrito) =>
      prevCarrito.filter((item) => item.id !== id)
    );
  };

  const vaciarCarrito = () => {
    setCarrito([]);
  };

  const cartContextValue = {
    carrito,
    cantidadTotal,
    totalGeneral,
    agregarAlCarrito,
    modificarCantidad,
    eliminarDelCarrito,
    vaciarCarrito,
  };

  return (
    <CartContext.Provider value={cartContextValue}>
      <Router>
        <div className="d-flex flex-column min-vh-100 bg-light">
          <CustomNavbar />

          <main className="flex-grow-1">
            <Routes>
              <Route path="/" element={<Inicio />} />
              <Route path="/productos" element={<Productos />} />
              <Route
                path="/producto/:id"
                element={<DetalleProducto />}
              />
              <Route path="/carrito" element={<Carrito />} />
              <Route path="/contacto" element={<Contacto />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </CartContext.Provider>
  );
}

export default App;