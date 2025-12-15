

import { getAllProducts } from '../data/products.management';
import type { ProductsAllProps } from '../interfaces/products.interfaces';

export const getProducts = async(): Promise<ProductsAllProps> => {
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const products = getAllProducts();
    
    return {
        ok: true,
        statusCode: 200,
        products: products
    };
}