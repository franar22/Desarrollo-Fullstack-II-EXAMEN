import { API_CONFIG } from '../config/api';

export interface Order {
  id: number;
  username: string;
  items: OrderItem[];
  total: number;
  status: string;
  createdAt: string;
  updatedAt?: string;
}

export interface OrderItem {
  id: number;
  productId: number;
  productTitle: string;
  price: number;
  quantity: number;
  subtotal: number;
}

export interface CreateOrderRequest {
  items: Array<{
    productId: number;
    quantity: number;
  }>;
}

export interface SalesReport {
  totalOrders: number;
  totalRevenue: number;
  completedOrders: number;
  pendingOrders: number;
  cancelledOrders: number;
}

class AccionesService {
  private baseUrl = API_CONFIG.ACCIONES_SERVICE;

  private getAuthHeaders(): HeadersInit {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    };
  }

  async createOrder(orderData: CreateOrderRequest): Promise<Order> {
    const response = await fetch(`${this.baseUrl}/client/orders`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(orderData)
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || 'Error creando la orden');
    }

    return response.json();
  }

  async getMyOrders(): Promise<Order[]> {
    const response = await fetch(`${this.baseUrl}/client/orders`, {
      headers: this.getAuthHeaders()
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || 'Error obteniendo las órdenes');
    }

    return response.json();
  }

  async getMyOrderById(id: number): Promise<Order> {
    const response = await fetch(`${this.baseUrl}/client/orders/${id}`, {
      headers: this.getAuthHeaders()
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || 'Error obteniendo la orden');
    }

    return response.json();
  }

  async cancelOrder(id: number): Promise<Order> {
    const response = await fetch(`${this.baseUrl}/client/orders/${id}/cancel`, {
      method: 'PATCH',
      headers: this.getAuthHeaders()
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || 'Error cancelando la orden');
    }

    return response.json();
  }

  async getAllOrders(): Promise<Order[]> {
    const response = await fetch(`${this.baseUrl}/vendedor/orders`, {
      headers: this.getAuthHeaders()
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || 'Error obteniendo todas las órdenes');
    }

    return response.json();
  }

  async getOrderById(id: number): Promise<Order> {
    const response = await fetch(`${this.baseUrl}/vendedor/orders/${id}`, {
      headers: this.getAuthHeaders()
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || 'Error obteniendo la orden');
    }

    return response.json();
  }

  async getSalesReport(): Promise<SalesReport> {
    const response = await fetch(`${this.baseUrl}/vendedor/reports/sales`, {
      headers: this.getAuthHeaders()
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(errorText || 'Error obteniendo el reporte de ventas');
    }

    return response.json();
  }
}

export const accionesService = new AccionesService();