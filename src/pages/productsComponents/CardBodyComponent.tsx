

import { useNavigate } from "react-router-dom";
import { capitalizeFirst } from '../../helpers';
import type { ProductProps } from "../../interfaces/products.interfaces";

interface Props {
    product: ProductProps;
}

export const CardBodyComponent = ({ product }: Props) => {
    const navigate = useNavigate();

    const handleShowProduct = (product: ProductProps) => {
        navigate(`/product/${product.id}`);
    }

   
    const shortTitle = product.title.length > 50 
        ? product.title.substring(0, 50) + '...' 
        : product.title;

    return (
        <div className="card-body d-flex flex-column">
            <h5 className="card-title text-center mb-3">{shortTitle}</h5>
            
            <p className="card-text text-center text-info mb-2">
                <i className="fa-solid fa-tag me-2"></i>
                {capitalizeFirst(product.category)}
            </p>
            
            <p className="card-text text-center text-success fw-bold fs-4 mb-3">
                ${product.price.toFixed(2)}
            </p>
            
            <p className="card-text text-center text-warning mb-3">
                <i className="fa-solid fa-star me-2"></i>
                {product.rating.rate} ({product.rating.count} reseñas)
            </p>
            
            <button
                className="btn btn-primary mt-auto"
                onClick={() => handleShowProduct(product)}
            >
                <i className="fa-solid fa-eye me-2"></i>
                Ver detalles
            </button>
        </div>
    );
}