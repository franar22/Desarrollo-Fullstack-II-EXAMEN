import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { capitalizeFirst } from "../../helpers";
import { productService } from "../../services/productService";
import type { Product } from "../../services/productService";

interface CartProduct {
  id: string;
  nombre: string;
  precio: number;
  imagen: string;
  cantidad: number;
}

export const ProductComponent = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [agregado, setAgregado] = useState(false);

    const goBack = () => {
        navigate('/');
    }

    useEffect(() => {
        if (id) {
            const fetchProductById = async (productId: number) => {
                try {
                    const productFound = await productService.getProductById(productId);
                    setProduct(productFound);
                } catch (error) {
                    console.error("Error fetching product:", error);
                    setProduct(null);
                } finally {
                    setLoading(false);
                }
            }

            const numericId = parseInt(id, 10);
            if (!isNaN(numericId)) {
                fetchProductById(numericId);
            } else {
                console.error("ID inválido:", id);
                setLoading(false);
            }
        } else {
            setLoading(false);
        }
    }, [id]);

    const agregarAlCarrito = () => {
        if (!product) return;

        const carritoActual = localStorage.getItem("carrito_nextmove");
        let carrito: CartProduct[] = carritoActual ? JSON.parse(carritoActual) : [];

        const productoExistente = carrito.find(item => item.id === product.id.toString());

        if (productoExistente) {
            carrito = carrito.map(item =>
                item.id === product.id.toString()
                    ? { ...item, cantidad: item.cantidad + 1 }
                    : item
            );
        } else {
            const nuevoProducto: CartProduct = {
                id: product.id.toString(),
                nombre: product.title,
                precio: product.price,
                imagen: product.image,
                cantidad: 1
            };
            carrito.push(nuevoProducto);
        }

        localStorage.setItem("carrito_nextmove", JSON.stringify(carrito));
        setAgregado(true);
        setTimeout(() => setAgregado(false), 2000);
    };

    

    if (loading) {
        return (
            <div className="container-fluid bg-dark min-vh-100">
                <div className="row">
                    <div className="col-12 text-center text-white p-5">
                        <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">Cargando...</span>
                        </div>
                        <p className="mt-3">Cargando producto...</p>
                    </div>
                </div>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="container-fluid bg-dark min-vh-100">
                <div className="row">
                    <div className="col-12 text-center text-white p-5">
                        <h2>Producto no encontrado</h2>
                        <p>No se pudo cargar la información del producto.</p>
                        <button
                            className="btn btn-primary mt-3"
                            onClick={goBack}
                        >
                            <i className="fa-solid fa-arrow-left me-2"></i>
                            Volver
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container-fluid bg-dark text-white min-vh-100 py-4">
            <div className="row mb-4">
                <div className="col-12 text-center">
                    <button
                        className="btn btn-primary"
                        onClick={goBack}
                    >
                        <i className="fa-solid fa-arrow-left me-2"></i>
                        Volver a la tienda
                    </button>
                </div>
            </div>

            <div className="row align-items-start">
                <div className="col-lg-6 col-md-12 mb-4 mb-lg-0">
                    <div 
                        className="text-center p-4 rounded-3" 
                        style={{ backgroundColor: 'white' }}
                    >
                        <img
                            alt={product.title}
                            className="img-fluid"
                            src={product.image}
                            style={{ maxHeight: '500px', objectFit: 'contain' }}
                        />
                    </div>
                </div>

                <div className="col-lg-6 col-md-12">
                    <div className="p-3">
                        <h1 className="display-5 fw-bold text-primary mb-4">
                            {product.title}
                        </h1>

                        <div className="row mb-4">
                            <div className="col-sm-6">
                                <p className="mb-1">
                                    <strong>Categoría: </strong>
                                    <span className="text-info">
                                        {capitalizeFirst(product.category)}
                                    </span>
                                </p>
                            </div>
                            <div className="col-sm-6">
                                <p className="mb-1">
                                    <strong>ID: </strong>{product.id}
                                </p>
                            </div>
                        </div>

                        <div className="mb-4">
                            <h5 className="text-success">
                                <i className="fa-solid fa-dollar-sign me-2"></i>
                                Precio
                            </h5>
                            <p className="fs-2 fw-bold text-success">
                                ${product.price.toFixed(2)}
                            </p>
                        </div>

                        <div className="mb-4">
                            <h5 className="text-warning">
                                <i className="fa-solid fa-star me-2"></i>
                                Valoración
                            </h5>
                            <p className="fs-5">
                                {product.rating.rate} / 5 
                                <span className="text-muted ms-2">
                                    ({product.rating.count} reseñas)
                                </span>
                            </p>
                        </div>

                        <div className="mb-4">
                            <h5 className="text-info">
                                <i className="fa-solid fa-info-circle me-2"></i>
                                Descripción
                            </h5>
                            <p className="fs-6 text-light">
                                {product.description}
                            </p>
                        </div>

                        <button 
                            className={`btn ${agregado ? 'btn-info' : 'btn-success'} btn-lg w-100`}
                            onClick={agregarAlCarrito}
                        >
                            <i className={`fa-solid ${agregado ? 'fa-check' : 'fa-cart-shopping'} me-2`}></i>
                            {agregado ? '¡Agregado al Carrito!' : 'Agregar al Carrito'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};