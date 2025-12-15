

import { getProductById as getProductByIdFromStorage } from '../data/products.management';
import type { ProductByIdProps } from '../interfaces/products.interfaces';

export const getProductById = async(id: number): Promise<ProductByIdProps> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const product = getProductByIdFromStorage(id);
    
    if (!product) {
        throw new Error('Producto no encontrado');
    }
    
    return {
        ok: true,
        statusCode: 200,
        product: product
    };
}