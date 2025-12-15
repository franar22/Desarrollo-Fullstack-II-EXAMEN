import { useState, useEffect } from "react";
import { NavBar } from "./sharedComponents/NavBar";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { productService } from "../services/productService";
import type { Product } from "../services/productService";

export const AdminPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    category: "calzado",
    image: "",
    stock: "0",
    rate: "4.0",
    count: "0",
  });

  // Verificar autenticación y rol
  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (user.role !== 'ADMIN') {
      navigate("/");
      return;
    }

    loadData();
  }, [user, navigate]);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      // Cargar productos desde el servicio
      const productsData = await productService.getAllProducts();
      setProducts(productsData);
    } catch (error) {
      console.error("Error cargando datos:", error);
      setError("Error al cargar los productos");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        title: product.title,
        price: product.price.toString(),
        description: product.description,
        category: product.category,
        image: product.image,
        stock: product.stock.toString(),
        rate: product.rating.rate.toString(),
        count: product.rating.count.toString(),
      });
    } else {
      setEditingProduct(null);
      setFormData({
        title: "",
        price: "",
        description: "",
        category: "calzado",
        image: "",
        stock: "0",
        rate: "4.0",
        count: "0",
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingProduct(null);
    setFormData({
      title: "",
      price: "",
      description: "",
      category: "calzado",
      image: "",
      stock: "0",
      rate: "4.0",
      count: "0",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const productData = {
      title: formData.title,
      price: parseFloat(formData.price),
      description: formData.description,
      category: formData.category,
      image: formData.image,
      stock: parseInt(formData.stock),
      rating: {
        rate: parseFloat(formData.rate),
        count: parseInt(formData.count),
      },
    };

    try {
      if (editingProduct) {
     
        await productService.updateProduct(editingProduct.id, productData);
        setSuccess("Producto actualizado exitosamente");
      } else {
     
        await productService.createProduct(productData);
        setSuccess("Producto creado exitosamente");
      }
      
      await loadData();
      handleCloseModal();
    } catch (error) {
      console.error("Error guardando producto:", error);
      setError("Error al guardar el producto");
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este producto?")) {
      try {
        await productService.deleteProduct(id);
        setSuccess("Producto eliminado exitosamente");
        await loadData();
      } catch (error) {
        console.error("Error eliminando producto:", error);
        setError("Error al eliminar el producto");
      }
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="admin-page">
        <NavBar />
        <div className="container mt-5 text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
          <p className="mt-2">Cargando productos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <NavBar />
      <main className="admin-main">
        <div className="container mt-4">
          <div className="admin-header d-flex justify-content-between align-items-center">
            <div>
              <h1>Panel de Administración</h1>
              <p className="text-muted">Gestión de productos</p>
            </div>
            <div>
              <span className="me-3 text-muted">Bienvenido, {user?.firstname}</span>
              <button className="btn btn-danger" onClick={handleLogout}>
                <i className="fa-solid fa-sign-out me-2"></i>
                Cerrar Sesión
              </button>
            </div>
          </div>

          {error && (
            <div className="alert alert-danger alert-dismissible fade show" role="alert">
              {error}
              <button type="button" className="btn-close" onClick={() => setError(null)}></button>
            </div>
          )}

          {success && (
            <div className="alert alert-success alert-dismissible fade show" role="alert">
              {success}
              <button type="button" className="btn-close" onClick={() => setSuccess(null)}></button>
            </div>
          )}

          {/* Solo gestión de productos - sin tabs de usuarios */}
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h5 className="mb-0">
                <i className="fa-solid fa-box me-2"></i>
                Productos ({products.length})
              </h5>
              <button
                className="btn btn-primary"
                onClick={() => handleOpenModal()}
              >
                <i className="fa-solid fa-plus me-2"></i>
                Agregar Producto
              </button>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-striped table-hover">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Imagen</th>
                      <th>Título</th>
                      <th>Precio</th>
                      <th>Stock</th>
                      <th>Categoría</th>
                      <th>Rating</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.length === 0 ? (
                      <tr>
                        <td colSpan={8} className="text-center py-4">
                          <div className="text-muted">
                            <i className="fa-solid fa-box-open fa-2x mb-3"></i>
                            <p>No hay productos registrados</p>
                            <button 
                              className="btn btn-primary"
                              onClick={() => handleOpenModal()}
                            >
                              Agregar primer producto
                            </button>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      products.map((product) => (
                        <tr key={product.id}>
                          <td className="fw-bold">#{product.id}</td>
                          <td>
                            <img
                              src={product.image}
                              alt={product.title}
                              className="admin-product-img rounded"
                              style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = "/images/Next.png";
                              }}
                            />
                          </td>
                          <td>
                            <div>
                              <strong>{product.title}</strong>
                              <br />
                              <small className="text-muted">{product.description.substring(0, 50)}...</small>
                            </div>
                          </td>
                          <td>
                            <span className="fw-bold text-success">
                              ${product.price.toFixed(2)}
                            </span>
                          </td>
                          <td>
                            <span className={`badge ${product.stock > 10 ? 'bg-success' : product.stock > 0 ? 'bg-warning' : 'bg-danger'}`}>
                              {product.stock} unidades
                            </span>
                          </td>
                          <td>
                            <span className="badge bg-secondary text-capitalize">
                              {product.category}
                            </span>
                          </td>
                          <td>
                            <div className="d-flex align-items-center">
                              <span className="text-warning me-1">
                                <i className="fa-solid fa-star"></i>
                              </span>
                              <span>{product.rating.rate}</span>
                              <small className="text-muted ms-1">
                                ({product.rating.count})
                              </small>
                            </div>
                          </td>
                          <td>
                            <div className="btn-group" role="group">
                              <button
                                className="btn btn-sm btn-outline-warning"
                                onClick={() => handleOpenModal(product)}
                                title="Editar producto"
                              >
                                <i className="fa-solid fa-edit"></i>
                              </button>
                              <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => handleDelete(product.id)}
                                title="Eliminar producto"
                              >
                                <i className="fa-solid fa-trash"></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Dashboard simplificado */}
          <div className="row mt-4">
            <div className="col-md-3">
              <div className="card text-center">
                <div className="card-body">
                  <i className="fa-solid fa-box fa-2x text-primary mb-2"></i>
                  <h3>{products.length}</h3>
                  <p className="text-muted mb-0">Total Productos</p>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card text-center">
                <div className="card-body">
                  <i className="fa-solid fa-dollar-sign fa-2x text-success mb-2"></i>
                  <h3>
                    {products.reduce((total, product) => total + product.price, 0).toFixed(2)}
                  </h3>
                  <p className="text-muted mb-0">Valor Total</p>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card text-center">
                <div className="card-body">
                  <i className="fa-solid fa-cubes fa-2x text-info mb-2"></i>
                  <h3>{products.reduce((total, product) => total + product.stock, 0)}</h3>
                  <p className="text-muted mb-0">Stock Total</p>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <div className="card text-center">
                <div className="card-body">
                  <i className="fa-solid fa-star fa-2x text-warning mb-2"></i>
                  <h3>
                    {products.length > 0 
                      ? (products.reduce((total, product) => total + product.rating.rate, 0) / products.length).toFixed(1)
                      : '0.0'
                    }
                  </h3>
                  <p className="text-muted mb-0">Rating Promedio</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Modal para agregar/editar producto */}
      {showModal && (
        <div className="modal fade show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editingProduct ? "Editar Producto" : "Agregar Nuevo Producto"}
                </h5>
                <button type="button" className="btn-close" onClick={handleCloseModal}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Título *</label>
                      <input
                        type="text"
                        className="form-control"
                        value={formData.title}
                        onChange={(e) =>
                          setFormData({ ...formData, title: e.target.value })
                        }
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">Precio *</label>
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        className="form-control"
                        value={formData.price}
                        onChange={(e) =>
                          setFormData({ ...formData, price: e.target.value })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Descripción *</label>
                    <textarea
                      className="form-control"
                      rows={3}
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Categoría *</label>
                      <select
                        className="form-control"
                        value={formData.category}
                        onChange={(e) =>
                          setFormData({ ...formData, category: e.target.value })
                        }
                        required
                      >
                        <option value="calzado">Calzado</option>
                        <option value="ropa">Ropa</option>
                        <option value="accesorios">Accesorios</option>
                      </select>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">Stock *</label>
                      <input
                        type="number"
                        min="0"
                        className="form-control"
                        value={formData.stock}
                        onChange={(e) =>
                          setFormData({ ...formData, stock: e.target.value })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">URL de Imagen *</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.image}
                      onChange={(e) =>
                        setFormData({ ...formData, image: e.target.value })
                      }
                      required
                    />
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Rating</label>
                      <input
                        type="number"
                        step="0.1"
                        min="0"
                        max="5"
                        className="form-control"
                        value={formData.rate}
                        onChange={(e) =>
                          setFormData({ ...formData, rate: e.target.value })
                        }
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Cantidad de Reviews</label>
                      <input
                        type="number"
                        min="0"
                        className="form-control"
                        value={formData.count}
                        onChange={(e) =>
                          setFormData({ ...formData, count: e.target.value })
                        }
                      />
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={handleCloseModal}
                  >
                    Cancelar
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {editingProduct ? 
                      <><i className="fa-solid fa-save me-2"></i>Actualizar Producto</> : 
                      <><i className="fa-solid fa-plus me-2"></i>Crear Producto</>
                    }
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};