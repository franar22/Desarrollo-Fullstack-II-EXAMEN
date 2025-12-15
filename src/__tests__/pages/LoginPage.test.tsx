import { describe, test, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import '@testing-library/jest-dom/vitest';
import { LoginPage } from '../../pages/LoginPage';

const mockNavigate = vi.fn();
const mockLogin = vi.fn();

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

vi.mock('../../hooks/useAuth', () => ({
  useAuth: () => ({
    user: null,
    token: null,
    login: mockLogin,
    register: vi.fn(),
    logout: vi.fn(),
    loading: false,
  }),
}));

describe('LoginPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  

  test('debe permitir escribir en los campos de entrada', () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    const usernameInput = screen.getByRole('textbox') as HTMLInputElement;
    const passwordInput = document.querySelector('#password') as HTMLInputElement;

    fireEvent.change(usernameInput, { target: { value: 'testuser' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });

    expect(usernameInput.value).toBe('testuser');
    expect(passwordInput.value).toBe('password123');
  });

  test('debe llamar a login con las credenciales correctas al enviar el formulario', async () => {
    mockLogin.mockResolvedValue(undefined);

    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    const usernameInput = screen.getByRole('textbox');
    const passwordInput = document.querySelector('#password') as HTMLInputElement;
    const submitButton = screen.getByRole('button', { name: /Iniciar Sesión/i });

    fireEvent.change(usernameInput, { target: { value: 'testuser' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith('testuser', 'password123');
    });
  });

  test('debe mostrar mensaje de éxito al iniciar sesión correctamente', async () => {
    mockLogin.mockResolvedValue(undefined);

    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    const usernameInput = screen.getByRole('textbox');
    const passwordInput = document.querySelector('#password') as HTMLInputElement;
    const submitButton = screen.getByRole('button', { name: /Iniciar Sesión/i });

    fireEvent.change(usernameInput, { target: { value: 'testuser' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/Inicio de sesión exitoso/i)).toBeInTheDocument();
    });
  });

  test('debe mostrar mensaje de error cuando las credenciales son incorrectas', async () => {
    mockLogin.mockRejectedValue(new Error('Credenciales inválidas'));

    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    const usernameInput = screen.getByRole('textbox');
    const passwordInput = document.querySelector('#password') as HTMLInputElement;
    const submitButton = screen.getByRole('button', { name: /Iniciar Sesión/i });

    fireEvent.change(usernameInput, { target: { value: 'wronguser' } });
    fireEvent.change(passwordInput, { target: { value: 'wrongpass' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/Correo o contraseña incorrectos/i)).toBeInTheDocument();
    });
  });

  test('debe deshabilitar el botón mientras está cargando', async () => {
    mockLogin.mockImplementation(() => new Promise((resolve) => setTimeout(resolve, 1000)));

    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    const usernameInput = screen.getByRole('textbox');
    const passwordInput = document.querySelector('#password') as HTMLInputElement;
    const submitButton = screen.getByRole('button', { name: /Iniciar Sesión/i });

    fireEvent.change(usernameInput, { target: { value: 'testuser' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Verificando...')).toBeInTheDocument();
    });

    expect(submitButton).toBeDisabled();
  });

  test('debe validar que los campos sean requeridos', () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    const usernameInput = screen.getByRole('textbox');
    const passwordInput = document.querySelector('#password') as HTMLInputElement;

    expect(usernameInput).toHaveAttribute('required');
    expect(passwordInput).toHaveAttribute('required');
  });

  test('el campo de contraseña debe ser de tipo password', () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    const passwordInput = document.querySelector('#password');
    expect(passwordInput).toHaveAttribute('type', 'password');
  });

  test('debe renderizar el logo de NextMove', () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    const logo = screen.getByAltText('Logo NextMove');
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute('src', '/images/Next.png');
  });
});