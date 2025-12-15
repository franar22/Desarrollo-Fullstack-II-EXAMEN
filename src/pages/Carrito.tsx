import { useEffect, useState } from "react";
import { NavBar } from "./productsComponents";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { accionesService } from "../services/accionesService";

interface Producto {
  id: string;
  nombre: string;
  precio: number;
  imagen: string;
  cantidad: number;
}

export const Carrito: React.FC = () => {
  const [carrito, setCarrito] = useState<Producto[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const data = localStorage.getItem("carrito_nextmove");
    if (data) {
      const productos: Producto[] = JSON.parse(data);
      setCarrito(productos);
      calcularTotal(productos);
    }
  }, []);

  const actualizarCarrito = (nuevoCarrito: Producto[]) => {
    setCarrito(nuevoCarrito);
    localStorage.setItem("carrito_nextmove", JSON.stringify(nuevoCarrito));
    calcularTotal(nuevoCarrito);
  };

  const calcularTotal = (productos: Producto[]) => {
    const total = productos.reduce(
      (acc, prod) => acc + prod.precio * prod.cantidad,
      0
    );
    setTotal(total);
  };

  const eliminarProducto = (id: string) => {
    const nuevoCarrito = carrito.filter((item) => item.id !== id);
    actualizarCarrito(nuevoCarrito);
  };

  const cambiarCantidad = (id: string, cantidad: number) => {
    const nuevoCarrito = carrito.map((item) =>
      item.id === id ? { ...item, cantidad: Math.max(1, cantidad) } : item
    );
    actualizarCarrito(nuevoCarrito);
  };

  const vaciarCarrito = () => {
    actualizarCarrito([]);
  };

  const finalizarCompra = async () => {
    if (!user) {
      setError("Debes iniciar sesión para finalizar la compra");
      setTimeout(() => navigate("/login"), 2000);
      return;
    }

    if (carrito.length === 0) {
      setError("El carrito está vacío");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Transformar los productos del carrito al formato que espera el backend
      const items = carrito.map(item => ({
        productId: parseInt(item.id), // Convertir string a number
        quantity: item.cantidad
      }));

      // Crear la orden en el backend
      const ordenCreada = await accionesService.createOrder({ items });
      
      // Limpiar carrito después de la compra exitosa
      vaciarCarrito();
      
      // Redirigir a la página de mis pedidos
      navigate("/mis-pedidos");
      
    } catch (err: any) {
      console.error("Error al crear la orden:", err);
      setError(err.message || "Error al procesar la compra. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="carrito-page">
      <NavBar />

      <main className="container py-5">
        <h2 className="mb-4 text-center">🛍️ Carrito de Compras</h2>

        {error && (
          <div className="alert alert-danger alert-dismissible fade show" role="alert">
            {error}
            <button 
              type="button" 
              className="btn-close" 
              onClick={() => setError(null)}
            ></button>
          </div>
        )}

        {carrito.length === 0 ? (
          <div className="text-center py-5">
            <h4>Tu carrito está vacío</h4>
            <p>Agrega productos desde la página de inicio.</p>
            <button 
              className="btn btn-primary mt-3"
              onClick={() => navigate("/")}
            >
              <i className="fa-solid fa-bag-shopping me-2"></i>
              Ir de Compras
            </button>
          </div>
        ) : (
          <div className="row">
            <div className="col-lg-8">
              {carrito.map((item) => (
                <div
                  key={item.id}
                  className="d-flex align-items-center justify-content-between bg-white p-3 mb-3 rounded shadow-sm"
                >
                  <div className="d-flex align-items-center">
                    <img
                      src={item.imagen}
                      alt={item.nombre}
                      style={{ width: "80px", height: "80px", objectFit: "cover" }}
                      className="rounded me-3"
                    />
                    <div>
                      <h5>{item.nombre}</h5>
                      <p className="text-muted">${item.precio.toLocaleString()}</p>
                    </div>
                  </div>

                  <div className="d-flex align-items-center">
                    <input
                      type="number"
                      value={item.cantidad}
                      onChange={(e) =>
                        cambiarCantidad(item.id, parseInt(e.target.value))
                      }
                      className="form-control me-2"
                      style={{ width: "80px" }}
                      min="1"
                    />
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => eliminarProducto(item.id)}
                      disabled={loading}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="col-lg-4">
              <div className="bg-white p-4 rounded shadow-sm">
                <h4>Resumen</h4>
                <hr />
                <p className="fs-5">
                  Total: <strong>${total.toLocaleString()}</strong>
                </p>
                
                {!user && (
                  <div className="alert alert-warning mb-3">
                    <small>
                      <i className="fa-solid fa-info-circle me-1"></i>
                      Debes iniciar sesión para finalizar la compra
                    </small>
                  </div>
                )}
                
                <button
                  className="btn btn-success w-100 mb-2"
                  onClick={finalizarCompra}
                  disabled={loading || !user || carrito.length === 0}
                >
                  {loading ? (
                    <>
                      <div className="spinner-border spinner-border-sm me-2" role="status">
                        <span className="visually-hidden">Procesando...</span>
                      </div>
                      Procesando...
                    </>
                  ) : (
                    <>
                      <i className="fa-solid fa-credit-card me-2"></i>
                      Finalizar Compra
                    </>
                  )}
                </button>
                
                <button
                  className="btn btn-outline-danger w-100"
                  onClick={vaciarCarrito}
                  disabled={loading}
                >
                  <i className="fa-solid fa-trash me-2"></i>
                  Vaciar Carrito
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};