import { useEffect, useState } from "react";
import { NavBar } from "./sharedComponents/NavBar";
import { useAuth } from "../hooks/useAuth";
import { accionesService } from "../services/accionesService";
import { useNavigate } from "react-router-dom";

interface Order {
  id: number;
  username: string;
  items: OrderItem[];
  total: number;
  status: string;
  createdAt: string;
  updatedAt?: string;
}

interface OrderItem {
  id: number;
  productId: number;
  productTitle: string;
  price: number;
  quantity: number;
  subtotal: number;
}

export const MisPedidos: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    loadOrders();
  }, [user, navigate]);

  const loadOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const ordersData = await accionesService.getMyOrders();
      setOrders(ordersData);
    } catch (err) {
      console.error("Error cargando pedidos:", err);
      setError("Error al cargar tus pedidos");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelOrder = async (orderId: number) => {
    if (!window.confirm("¿Estás seguro de que deseas cancelar este pedido?")) {
      return;
    }

    try {
      await accionesService.cancelOrder(orderId);
      setError(null);
      // Recargar los pedidos para reflejar el cambio
      await loadOrders();
      setSelectedOrder(null);
    } catch (err) {
      console.error("Error cancelando pedido:", err);
      setError("Error al cancelar el pedido");
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      PENDING: { class: "bg-warning", text: "Pendiente" },
      COMPLETED: { class: "bg-success", text: "Completado" },
      CANCELLED: { class: "bg-danger", text: "Cancelado" }
    };

    const config = statusConfig[status as keyof typeof statusConfig] || 
                  { class: "bg-secondary", text: status };
    
    return (
      <span className={`badge ${config.class} text-capitalize`}>
        {config.text}
      </span>
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="mis-pedidos-page">
        <NavBar />
        <div className="container mt-5 text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
          <p className="mt-2">Cargando tus pedidos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mis-pedidos-page">
      <NavBar />

      <main className="container py-5">
        <div className="row">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h2 className="mb-0">
                <i className="fa-solid fa-receipt me-2"></i>
                Mis Pedidos
              </h2>
              <button 
                className="btn btn-outline-primary"
                onClick={() => navigate("/")}
              >
                <i className="fa-solid fa-arrow-left me-2"></i>
                Seguir Comprando
              </button>
            </div>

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

            {orders.length === 0 ? (
              <div className="text-center py-5">
                <div className="empty-state">
                  <i className="fa-solid fa-receipt fa-4x text-muted mb-3"></i>
                  <h4>No tienes pedidos aún</h4>
                  <p className="text-muted mb-4">
                    ¡Comienza a comprar y verás tus pedidos aquí!
                  </p>
                  <button 
                    className="btn btn-primary"
                    onClick={() => navigate("/")}
                  >
                    <i className="fa-solid fa-bag-shopping me-2"></i>
                    Ir de Compras
                  </button>
                </div>
              </div>
            ) : (
              <div className="row">
                {/* Lista de pedidos */}
                <div className="col-lg-8">
                  {orders.map((order) => (
                    <div 
                      key={order.id} 
                      className={`card mb-3 order-card ${
                        selectedOrder?.id === order.id ? 'border-primary' : ''
                      }`}
                      style={{ cursor: 'pointer' }}
                      onClick={() => setSelectedOrder(order)}
                    >
                      <div className="card-body">
                        <div className="row align-items-center">
                          <div className="col-md-3">
                            <small className="text-muted">Orden #</small>
                            <div className="fw-bold">#{order.id}</div>
                          </div>
                          <div className="col-md-2">
                            <small className="text-muted">Fecha</small>
                            <div>{formatDate(order.createdAt).split(',')[0]}</div>
                          </div>
                          <div className="col-md-2">
                            <small className="text-muted">Total</small>
                            <div className="fw-bold text-success">
                              ${order.total.toLocaleString()}
                            </div>
                          </div>
                          <div className="col-md-2">
                            <small className="text-muted">Estado</small>
                            <div>{getStatusBadge(order.status)}</div>
                          </div>
                          <div className="col-md-3">
                            <small className="text-muted">Productos</small>
                            <div>{order.items.length} producto(s)</div>
                          </div>
                        </div>

                        {/* Acciones */}
                        <div className="mt-3 pt-3 border-top">
                          <div className="d-flex gap-2">
                            <button
                              className="btn btn-sm btn-outline-primary"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedOrder(order);
                              }}
                            >
                              <i className="fa-solid fa-eye me-1"></i>
                              Ver Detalles
                            </button>
                            
                            {order.status === "PENDING" && (
                              <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleCancelOrder(order.id);
                                }}
                              >
                                <i className="fa-solid fa-times me-1"></i>
                                Cancelar
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Detalles del pedido seleccionado */}
                <div className="col-lg-4">
                  {selectedOrder ? (
                    <div className="card sticky-top" style={{ top: '20px' }}>
                      <div className="card-header bg-primary text-white">
                        <h5 className="mb-0">
                          <i className="fa-solid fa-file-invoice me-2"></i>
                          Detalles de Orden #{selectedOrder.id}
                        </h5>
                      </div>
                      <div className="card-body">
                        <div className="mb-3">
                          <strong>Estado:</strong>
                          <div className="mt-1">{getStatusBadge(selectedOrder.status)}</div>
                        </div>

                        <div className="mb-3">
                          <strong>Fecha de Creación:</strong>
                          <div className="mt-1">{formatDate(selectedOrder.createdAt)}</div>
                        </div>

                        {selectedOrder.updatedAt && (
                          <div className="mb-3">
                            <strong>Última Actualización:</strong>
                            <div className="mt-1">{formatDate(selectedOrder.updatedAt)}</div>
                          </div>
                        )}

                        <div className="mb-3">
                          <strong>Productos:</strong>
                          <div className="mt-2">
                            {selectedOrder.items.map((item) => (
                              <div key={item.id} className="d-flex justify-content-between align-items-center py-2 border-bottom">
                                <div>
                                  <div className="fw-bold">{item.productTitle}</div>
                                  <small className="text-muted">
                                    ${item.price.toLocaleString()} x {item.quantity}
                                  </small>
                                </div>
                                <div className="fw-bold">
                                  ${item.subtotal.toLocaleString()}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="border-top pt-3">
                          <div className="d-flex justify-content-between align-items-center">
                            <strong>Total:</strong>
                            <strong className="text-success fs-5">
                              ${selectedOrder.total.toLocaleString()}
                            </strong>
                          </div>
                        </div>

                        {selectedOrder.status === "PENDING" && (
                          <div className="mt-3">
                            <button
                              className="btn btn-danger w-100"
                              onClick={() => handleCancelOrder(selectedOrder.id)}
                            >
                              <i className="fa-solid fa-times me-2"></i>
                              Cancelar Pedido
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="card text-center py-5">
                      <i className="fa-solid fa-mouse-pointer fa-2x text-muted mb-3"></i>
                      <h5>Selecciona un pedido</h5>
                      <p className="text-muted">
                        Haz clic en un pedido de la lista para ver sus detalles
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};