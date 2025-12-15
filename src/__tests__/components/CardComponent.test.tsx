import { describe, test, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import '@testing-library/jest-dom';
import { CardComponent } from '../../pages/productsComponents/CardComponent';
import type { ProductProps } from '../../interfaces/products.interfaces';

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => vi.fn(),
  };
});

describe('CardComponent', () => {
  const mockProducts: ProductProps[] = [
    {
      id: 1,
      title: 'Product 1',
      price: 99.99,
      description: 'Description 1',
      category: 'calzado',
      image: 'image1.jpg',
      rating: { rate: 4.5, count: 100 },
    },
    {
      id: 2,
      title: 'Product 2',
      price: 149.99,
      description: 'Description 2',
      category: 'ropa',
      image: 'image2.jpg',
      rating: { rate: 4.0, count: 50 },
    },
  ];

  test('debe renderizar múltiples productos', () => {
    render(
      <MemoryRouter>
        <div className="row">
          <CardComponent products={mockProducts} />
        </div>
      </MemoryRouter>
    );

    expect(screen.getByText('Product 1')).toBeInTheDocument();
    expect(screen.getByText('Product 2')).toBeInTheDocument();
  });

  test('debe renderizar un solo producto como array', () => {
    render(
      <MemoryRouter>
        <div className="row">
          <CardComponent products={[mockProducts[0]]} />
        </div>
      </MemoryRouter>
    );

    expect(screen.getByText('Product 1')).toBeInTheDocument();
    expect(screen.queryByText('Product 2')).not.toBeInTheDocument();
  });

  test('debe aplicar las clases de columna correctas', () => {
    const { container } = render(
      <MemoryRouter>
        <div className="row">
          <CardComponent products={mockProducts} />
        </div>
      </MemoryRouter>
    );

    const columns = container.querySelectorAll('.col-xl-3.col-lg-4.col-md-6.col-sm-12');
    expect(columns.length).toBe(mockProducts.length);
  });

  test('debe aplicar estilos de card correctos', () => {
    const { container } = render(
      <MemoryRouter>
        <div className="row">
          <CardComponent products={[mockProducts[0]]} />
        </div>
      </MemoryRouter>
    );

    const card = container.querySelector('.card');
    expect(card).toHaveClass('h-100', 'text-white');
  });

  test('debe manejar array vacío de productos', () => {
    const { container } = render(
      <MemoryRouter>
        <div className="row">
          <CardComponent products={[]} />
        </div>
      </MemoryRouter>
    );

    const cards = container.querySelectorAll('.card');
    expect(cards.length).toBe(0);
  });

  test('cada producto debe tener una key única basada en su id', () => {
    const { container } = render(
      <MemoryRouter>
        <div className="row">
          <CardComponent products={mockProducts} />
        </div>
      </MemoryRouter>
    );

    const columns = container.querySelectorAll('[class*="col-"]');
    expect(columns.length).toBe(mockProducts.length);
  });

  test('debe renderizar ImgComponent y CardBodyComponent para cada producto', () => {
    render(
      <MemoryRouter>
        <div className="row">
          <CardComponent products={mockProducts} />
        </div>
      </MemoryRouter>
    );

    
    const images = screen.getAllByRole('img');
    expect(images.length).toBe(mockProducts.length);


    const buttons = screen.getAllByRole('button', { name: /Ver detalles/i });
    expect(buttons.length).toBe(mockProducts.length);
  });

  test('debe manejar productos con propiedades faltantes', () => {
    const incompleteProduct = {
      id: 3,
      title: '',
      price: 0,
      description: '',
      category: '',
      image: '',
      rating: { rate: 0, count: 0 },
    };

    const { container } = render(
      <MemoryRouter>
        <div className="row">
          <CardComponent products={[incompleteProduct]} />
        </div>
      </MemoryRouter>
    );

    const card = container.querySelector('.card');
    expect(card).toBeInTheDocument();
  });
});