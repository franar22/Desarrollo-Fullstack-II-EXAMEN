import { describe, test, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import '@testing-library/jest-dom/vitest';
import { ProductComponent } from '../../pages/productComponents/ProductComponent';
import { productService } from '../../services/productService';

vi.mock('../../services/productService', () => ({
  productService: {
    getProductById: vi.fn(),
  },
}));

describe('ProductComponent', () => {
  const mockProduct = {
    id: 1,
    title: 'Test Product',
    price: 99.99,
    description: 'Test description',
    category: 'calzado',
    image: 'test.jpg',
    stock: 10,
    rating: {
      rate: 4.5,
      count: 100,
    },
  };

  let localStorageData: { [key: string]: string } = {};

  beforeEach(() => {
    vi.clearAllMocks();
    
    
    localStorageData = {};
    
    global.localStorage = {
      getItem: vi.fn((key: string) => localStorageData[key] || null),
      setItem: vi.fn((key: string, value: string) => {
        localStorageData[key] = value;
      }),
      removeItem: vi.fn((key: string) => {
        delete localStorageData[key];
      }),
      clear: vi.fn(() => {
        localStorageData = {};
      }),
      length: 0,
      key: vi.fn(),
    } as Storage;
  });

  test('debe mostrar el estado de carga inicial', () => {
    (productService.getProductById as any).mockImplementation(() => new Promise(() => {}));

    render(
      <MemoryRouter initialEntries={['/product/1']}>
        <Routes>
          <Route path="/product/:id" element={<ProductComponent />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText('Cargando producto...')).toBeInTheDocument();
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  test('debe mostrar producto no encontrado cuando el servicio retorna null', async () => {
    (productService.getProductById as any).mockRejectedValue(new Error('Producto no encontrado'));

    render(
      <MemoryRouter initialEntries={['/product/999']}>
        <Routes>
          <Route path="/product/:id" element={<ProductComponent />} />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Producto no encontrado')).toBeInTheDocument();
    });

    expect(screen.getByText('No se pudo cargar la información del producto.')).toBeInTheDocument();
  });

  test('debe renderizar el producto correctamente cuando se carga', async () => {
    (productService.getProductById as any).mockResolvedValue(mockProduct);

    render(
      <MemoryRouter initialEntries={['/product/1']}>
        <Routes>
          <Route path="/product/:id" element={<ProductComponent />} />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Test Product')).toBeInTheDocument();
    });

    expect(screen.getByText('$99.99')).toBeInTheDocument();
    expect(screen.getByText('Calzado')).toBeInTheDocument();
    expect(screen.getByText(/4.5 \/ 5/)).toBeInTheDocument();
  });

  test('debe agregar producto al carrito cuando se hace clic en el botón', async () => {
    (productService.getProductById as any).mockResolvedValue(mockProduct);

    render(
      <MemoryRouter initialEntries={['/product/1']}>
        <Routes>
          <Route path="/product/:id" element={<ProductComponent />} />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Test Product')).toBeInTheDocument();
    });

    const addButton = screen.getByRole('button', { name: /Agregar al Carrito/i });
    fireEvent.click(addButton);

    await waitFor(() => {
      expect(screen.getByText('¡Agregado al Carrito!')).toBeInTheDocument();
    });

    // Verificar que localStorage.setItem fue llamado
    expect(localStorage.setItem).toHaveBeenCalledWith(
      'carrito_nextmove',
      expect.any(String)
    );

    // Verificar el contenido del carrito
    const carritoData = localStorageData['carrito_nextmove'];
    expect(carritoData).toBeDefined();
    
    const carrito = JSON.parse(carritoData);
    expect(carrito).toHaveLength(1);
    expect(carrito[0].id).toBe('1');
    expect(carrito[0].cantidad).toBe(1);
    expect(carrito[0].nombre).toBe('Test Product');
  });

  test('debe incrementar cantidad si el producto ya existe en el carrito', async () => {
    (productService.getProductById as any).mockResolvedValue(mockProduct);

    // Establecer carrito inicial
    const carritoInicial = [{
      id: '1',
      nombre: 'Test Product',
      precio: 99.99,
      imagen: 'test.jpg',
      cantidad: 1,
    }];
    localStorageData['carrito_nextmove'] = JSON.stringify(carritoInicial);

    render(
      <MemoryRouter initialEntries={['/product/1']}>
        <Routes>
          <Route path="/product/:id" element={<ProductComponent />} />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Test Product')).toBeInTheDocument();
    });

    const addButton = screen.getByRole('button', { name: /Agregar al Carrito/i });
    fireEvent.click(addButton);

    await waitFor(() => {
      expect(localStorage.setItem).toHaveBeenCalled();
    });

    const carritoData = localStorageData['carrito_nextmove'];
    const carrito = JSON.parse(carritoData);
    
    expect(carrito).toHaveLength(1);
    expect(carrito[0].cantidad).toBe(2);
  });

  test('debe mostrar el botón "Volver a la tienda"', async () => {
    (productService.getProductById as any).mockResolvedValue(mockProduct);

    render(
      <MemoryRouter initialEntries={['/product/1']}>
        <Routes>
          <Route path="/product/:id" element={<ProductComponent />} />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Test Product')).toBeInTheDocument();
    });

    expect(screen.getByRole('button', { name: /Volver a la tienda/i })).toBeInTheDocument();
  });

  test('debe manejar ID inválido', async () => {
    render(
      <MemoryRouter initialEntries={['/product/invalid']}>
        <Routes>
          <Route path="/product/:id" element={<ProductComponent />} />
        </Routes>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('Producto no encontrado')).toBeInTheDocument();
    });
  });

  
});