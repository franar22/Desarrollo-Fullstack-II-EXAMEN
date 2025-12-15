

import { CardBodyComponent, ImgComponent } from "./";
import type { ProductProps } from "../../interfaces/products.interfaces";

interface Props {
    products: ProductProps[];
}

export const CardComponent = ({ products }: Props) => {
    const productsArray = Array.isArray(products) ? products : [products];

    return (
        <>
            {productsArray.map((product) => (
                <div 
                    key={product.id} 
                    className="col-xl-3 col-lg-4 col-md-6 col-sm-12 mb-4 mt-2"
                >
                    <div 
                        className="card h-100 text-white" 
                        style={{ 
                            backgroundColor: 'rgba(6, 6, 6, 0.8)', 
                            backdropFilter: 'blur(10px)', 
                            border: '1px solid rgba(2, 255, 27, 0.2)' 
                        }}
                    >
                        <ImgComponent 
                            image={product.image} 
                            title={product.title}
                        />
                        <CardBodyComponent product={product} />
                    </div>
                </div>
            ))}
        </>
    );
}