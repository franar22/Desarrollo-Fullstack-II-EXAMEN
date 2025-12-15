import { API_CONFIG } from '../config/api';

export interface OrderItemDTO {
  productId: number;
  quantity: number;
}

export interface CreateOrderDTO {
  items: OrderItemDTO[];
}

export interface Order {
  id: number;
  username: string;
  items: OrderItemDetail[];
  total: number;
  status: string;
  createdAt: string;
}

export interface OrderItemDetail {
  id: number;
  productId: number;
  productTitle: string;
  price: number;
  quantity: number;
  subtotal: number;
}

class OrderService {
  private baseUrl = API_CONFIG.ACCIONES_SERVICE;

  private getAuthHeaders(): HeadersInit {
    const token = localStorage.getItem('token');
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    };
  }

  async createOrder(orderData: CreateOrderDTO): Promise<Order> {
    const response = await fetch(`${this.baseUrl}/client/orders`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(orderData),
    });

    if (!response.ok) {
      throw new Error('Error al crear la orden');
    }

    return response.json();
  }

  async getMyOrders(): Promise<Order[]> {
    const response = await fetch(`${this.baseUrl}/client/orders`, {
      headers: this.getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Error al obtener órdenes');
    }

    return response.json();
  }

  async getMyOrderById(id: number): Promise<Order> {
    const response = await fetch(`${this.baseUrl}/client/orders/${id}`, {
      headers: this.getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Orden no encontrada');
    }

    return response.json();
  }

  async cancelOrder(id: number): Promise<Order> {
    const response = await fetch(`${this.baseUrl}/client/orders/${id}/cancel`, {
      method: 'PATCH',
      headers: this.getAuthHeaders(),
    });

    if (!response.ok) {
      throw new Error('Error al cancelar la orden');
    }

    return response.json();
  }
}

export const orderService = new OrderService();