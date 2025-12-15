

import { getAllProducts } from '../data/products.management';
import type { ProductByNameProps } from '../interfaces/products.interfaces';

export const getProductByName = async(query: string): Promise<ProductByNameProps> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const products = getAllProducts();
    const product = products.find(p => 
        p.title.toLowerCase().includes(query.toLowerCase())
    );
    
    if (!product) {
        throw new Error('Producto no encontrado');
    }
    
    return {
        ok: true,
        statusCode: 200,
        product: product
    };
}