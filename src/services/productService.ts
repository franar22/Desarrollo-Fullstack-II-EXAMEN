import { API_CONFIG } from '../config/api';

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  stock: number;
  rating: {
    rate: number;
    count: number;
  };
}

class ProductService {
  private baseUrl = API_CONFIG.PRODUCT_SERVICE;

  async getAllProducts(): Promise<Product[]> {
    const response = await fetch(`${this.baseUrl}`);
    if (!response.ok) throw new Error('Error al obtener productos');
    return response.json();
  }

  async getProductById(id: number): Promise<Product> {
    const response = await fetch(`${this.baseUrl}/${id}`);
    if (!response.ok) throw new Error('Producto no encontrado');
    return response.json();
  }

  async searchProducts(query: string): Promise<Product[]> {
    const response = await fetch(`${this.baseUrl}/search?query=${encodeURIComponent(query)}`);
    if (!response.ok) throw new Error('Error en la búsqueda');
    return response.json();
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    const response = await fetch(`${this.baseUrl}/category/${encodeURIComponent(category)}`);
    if (!response.ok) throw new Error('Error al obtener productos por categoría');
    return response.json();
  }

  async verifyStock(productId: number, quantity: number): Promise<boolean> {
    const response = await fetch(`${this.baseUrl}/${productId}/verify-stock?quantity=${quantity}`, {
      method: 'POST',
    });
    return response.ok;
  }


  async createProduct(product: Omit<Product, 'id'>): Promise<Product> {
    const response = await fetch(`${this.baseUrl}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    });
    if (!response.ok) throw new Error('Error al crear producto');
    return response.json();
  }

  async updateProduct(id: number, product: Partial<Product>): Promise<Product> {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    });
    if (!response.ok) throw new Error('Error al actualizar producto');
    return response.json();
  }

  async deleteProduct(id: number): Promise<void> {
    const response = await fetch(`${this.baseUrl}/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Error al eliminar producto');
  }
}

export const productService = new ProductService();