import { describe, test, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import '@testing-library/jest-dom';
import { CardBodyComponent } from '../../pages/productsComponents/CardBodyComponent';
import type { ProductProps } from '../../interfaces/products.interfaces';
import { beforeEach } from 'node:test';

const mockNavigate = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('CardBodyComponent', () => {
  const mockProduct: ProductProps = {
    id: 1,
    title: 'Test Product',
    price: 99.99,
    description: 'Test description',
    category: 'calzado',
    image: 'test.jpg',
    rating: {
      rate: 4.5,
      count: 100,
    },
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('debe renderizar el título del producto', () => {
    render(
      <MemoryRouter>
        <CardBodyComponent product={mockProduct} />
      </MemoryRouter>
    );

    expect(screen.getByText('Test Product')).toBeInTheDocument();
  });

  test('debe mostrar el precio formateado correctamente', () => {
    render(
      <MemoryRouter>
        <CardBodyComponent product={mockProduct} />
      </MemoryRouter>
    );

    expect(screen.getByText('$99.99')).toBeInTheDocument();
  });

  test('debe mostrar la categoría capitalizada', () => {
    render(
      <MemoryRouter>
        <CardBodyComponent product={mockProduct} />
      </MemoryRouter>
    );

    expect(screen.getByText('Calzado')).toBeInTheDocument();
  });

  test('debe mostrar el rating y el conteo de reseñas', () => {
    render(
      <MemoryRouter>
        <CardBodyComponent product={mockProduct} />
      </MemoryRouter>
    );

    expect(screen.getByText(/4.5/)).toBeInTheDocument();
    expect(screen.getByText(/100 reseñas/)).toBeInTheDocument();
  });

  test('debe truncar títulos largos a 50 caracteres', () => {
    const longTitleProduct = {
      ...mockProduct,
      title: 'Este es un título muy largo que debería ser truncado después de cincuenta caracteres',
    };

    render(
      <MemoryRouter>
        <CardBodyComponent product={longTitleProduct} />
      </MemoryRouter>
    );

    const titleElement = screen.getByText(/Este es un título muy largo/);
    expect(titleElement.textContent?.endsWith('...')).toBe(true);
    expect(titleElement.textContent?.length).toBeLessThanOrEqual(53); // 50 + '...'
  });

  test('debe navegar al detalle del producto al hacer clic en "Ver detalles"', () => {
    render(
      <MemoryRouter>
        <CardBodyComponent product={mockProduct} />
      </MemoryRouter>
    );

    const button = screen.getByRole('button', { name: /Ver detalles/i });
    fireEvent.click(button);

    expect(mockNavigate).toHaveBeenCalledWith('/product/1');
  });

  test('debe renderizar el icono de estrella para el rating', () => {
    const { container } = render(
      <MemoryRouter>
        <CardBodyComponent product={mockProduct} />
      </MemoryRouter>
    );

    const starIcon = container.querySelector('.fa-star');
    expect(starIcon).toBeInTheDocument();
  });

  test('debe renderizar el icono de etiqueta para la categoría', () => {
    const { container } = render(
      <MemoryRouter>
        <CardBodyComponent product={mockProduct} />
      </MemoryRouter>
    );

    const tagIcon = container.querySelector('.fa-tag');
    expect(tagIcon).toBeInTheDocument();
  });

  test('debe mantener el título original si es menor a 50 caracteres', () => {
    const shortTitleProduct = {
      ...mockProduct,
      title: 'Producto Corto',
    };

    render(
      <MemoryRouter>
        <CardBodyComponent product={shortTitleProduct} />
      </MemoryRouter>
    );

    expect(screen.getByText('Producto Corto')).toBeInTheDocument();
    expect(screen.queryByText(/\.\.\./)).not.toBeInTheDocument();
  });
});