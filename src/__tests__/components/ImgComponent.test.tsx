import { describe, test, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { ImgComponent } from '../../pages/productsComponents/ImgComponent';

describe('ImgComponent', () => {
  test('debe renderizar la imagen con la URL correcta', () => {
    render(<ImgComponent image="test-image.jpg" title="Test Product" />);

    const img = screen.getByAltText('Test Product');
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute('src', 'test-image.jpg');
  });

  test('debe tener el atributo alt correcto', () => {
    render(<ImgComponent image="product.jpg" title="Amazing Product" />);

    const img = screen.getByAltText('Amazing Product');
    expect(img).toHaveAttribute('alt', 'Amazing Product');
  });

  test('debe tener la clase card-img-top', () => {
    render(<ImgComponent image="test.jpg" title="Test" />);

    const img = screen.getByAltText('Test');
    expect(img).toHaveClass('card-img-top', 'p-3');
  });

  test('debe tener el estilo correcto para altura', () => {
    const { container } = render(<ImgComponent image="test.jpg" title="Test" />);

    const img = container.querySelector('img');
    expect(img).toHaveStyle({ height: '300px' });
  });

  test('debe tener object-fit contain', () => {
    const { container } = render(<ImgComponent image="test.jpg" title="Test" />);

    const img = container.querySelector('img');
    expect(img).toHaveStyle({ objectFit: 'contain' });
  });

  
 

  test('debe renderizar con título vacío', () => {
    render(<ImgComponent image="test.jpg" title="" />);

    const img = screen.getByAltText('');
    expect(img).toBeInTheDocument();
  });

  test('debe tener todos los estilos inline necesarios', () => {
    const { container } = render(<ImgComponent image="test.jpg" title="Test" />);

    const img = container.querySelector('img');
    const style = img?.getAttribute('style') || '';
    
    expect(style).toContain('height');
    expect(style).toContain('object-fit');
    expect(style).toContain('background-color');
  });
});