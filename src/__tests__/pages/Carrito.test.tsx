import { describe, test, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import '@testing-library/jest-dom';
import { NavBar } from '../../pages/sharedComponents/NavBar';

const mockNavigate = vi.fn();
const mockLogout = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('NavBar', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Usuario no autenticado', () => {
    beforeEach(() => {
      vi.mock('../../hooks/useAuth', () => ({
        useAuth: () => ({
          user: null,
          logout: mockLogout,
        }),
      }));
    });

    test('debe renderizar el logo de NextMove', () => {
      render(
        <MemoryRouter>
          <NavBar />
        </MemoryRouter>
      );

      expect(screen.getByText('NextMove')).toBeInTheDocument();
    });

    test('debe mostrar enlaces de Registro e Iniciar sesión', () => {
      render(
        <MemoryRouter>
          <NavBar />
        </MemoryRouter>
      );

      expect(screen.getByText('Registro')).toBeInTheDocument();
      expect(screen.getByText('Iniciar sesión')).toBeInTheDocument();
    });

    test('debe mostrar el enlace de Carrito', () => {
      render(
        <MemoryRouter>
          <NavBar />
        </MemoryRouter>
      );

      expect(screen.getByText('Carrito')).toBeInTheDocument();
    });

    test('debe mostrar enlaces de navegación básicos', () => {
      render(
        <MemoryRouter>
          <NavBar />
        </MemoryRouter>
      );

      expect(screen.getByText('Inicio')).toBeInTheDocument();
      expect(screen.getByText('Sobre Nosotros')).toBeInTheDocument();
    });

    test('NO debe mostrar el enlace de Mis Pedidos si no está autenticado', () => {
      render(
        <MemoryRouter>
          <NavBar />
        </MemoryRouter>
      );

      expect(screen.queryByText('Mis Pedidos')).not.toBeInTheDocument();
    });
  });

  describe('Búsqueda', () => {
    test('debe renderizar el campo de búsqueda cuando se proporciona onQuery', () => {
      const mockOnQuery = vi.fn();

      render(
        <MemoryRouter>
          <NavBar onQuery={mockOnQuery} />
        </MemoryRouter>
      );

      expect(screen.getByPlaceholderText('Buscar producto...')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /Buscar/i })).toBeInTheDocument();
    });

    test('NO debe renderizar el campo de búsqueda si no se proporciona onQuery', () => {
      render(
        <MemoryRouter>
          <NavBar />
        </MemoryRouter>
      );

      expect(screen.queryByPlaceholderText('Buscar producto...')).not.toBeInTheDocument();
    });

    test('debe llamar a onQuery al hacer clic en el botón de búsqueda', () => {
      const mockOnQuery = vi.fn();

      render(
        <MemoryRouter>
          <NavBar onQuery={mockOnQuery} />
        </MemoryRouter>
      );

      const searchInput = screen.getByPlaceholderText('Buscar producto...');
      const searchButton = screen.getByRole('button', { name: /Buscar/i });

      fireEvent.change(searchInput, { target: { value: 'zapatillas' } });
      fireEvent.click(searchButton);

      expect(mockOnQuery).toHaveBeenCalledWith('zapatillas');
    });

    test('debe llamar a onQuery al presionar Enter en el campo de búsqueda', () => {
      const mockOnQuery = vi.fn();

      render(
        <MemoryRouter>
          <NavBar onQuery={mockOnQuery} />
        </MemoryRouter>
      );

      const searchInput = screen.getByPlaceholderText('Buscar producto...');

      fireEvent.change(searchInput, { target: { value: 'ropa' } });
      fireEvent.keyDown(searchInput, { key: 'Enter', code: 'Enter' });

      expect(mockOnQuery).toHaveBeenCalledWith('ropa');
    });

   
  });

  describe('Iconos', () => {
    test('debe mostrar iconos de FontAwesome', () => {
      render(
        <MemoryRouter>
          <NavBar />
        </MemoryRouter>
      );

      const container = screen.getByText('NextMove').closest('nav');
      expect(container?.querySelector('.fa-store')).toBeInTheDocument();
      expect(container?.querySelector('.fa-house')).toBeInTheDocument();
      expect(container?.querySelector('.fa-users')).toBeInTheDocument();
    });
  });

  describe('Responsive', () => {
    test('debe tener el botón de toggle para móviles', () => {
      render(
        <MemoryRouter>
          <NavBar />
        </MemoryRouter>
      );

      const toggleButton = screen.getByRole('button', { name: /toggle navigation/i });
      expect(toggleButton).toBeInTheDocument();
    });
  });

  describe('Estilos', () => {
    test('debe tener las clases de Bootstrap correctas', () => {
      const { container } = render(
        <MemoryRouter>
          <NavBar />
        </MemoryRouter>
      );

      const navbar = container.querySelector('nav');
      expect(navbar).toHaveClass('navbar', 'bg-dark', 'navbar-dark');
    });
  });
});