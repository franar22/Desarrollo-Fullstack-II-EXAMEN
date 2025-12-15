import { describe, test, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import '@testing-library/jest-dom/vitest';
import { RegistroPage } from '../../pages/RegistroPage';

const mockNavigate = vi.fn();
const mockRegister = vi.fn();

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
    login: vi.fn(),
    register: mockRegister,
    logout: vi.fn(),
    loading: false,
  }),
}));

describe('RegistroPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });


  const getFormInputs = () => {
    const inputs = screen.getAllByRole('textbox');
    const passwordInput = document.querySelector('input[type="password"]') as HTMLInputElement;
    
    return {
      firstname: inputs[0] as HTMLInputElement,
      lastname: inputs[1] as HTMLInputElement,
      username: inputs[2] as HTMLInputElement,
      password: passwordInput,
    };
  };

  
  test('debe permitir escribir en todos los campos', () => {
    render(
      <MemoryRouter>
        <RegistroPage />
      </MemoryRouter>
    );

    const { firstname, lastname, username, password } = getFormInputs();

    fireEvent.change(firstname, { target: { value: 'Juan' } });
    fireEvent.change(lastname, { target: { value: 'Pérez' } });
    fireEvent.change(username, { target: { value: 'juanperez' } });
    fireEvent.change(password, { target: { value: 'password123' } });

    expect(firstname.value).toBe('Juan');
    expect(lastname.value).toBe('Pérez');
    expect(username.value).toBe('juanperez');
    expect(password.value).toBe('password123');
  });

 
  test('debe mostrar error si la contraseña es muy corta', async () => {
    render(
      <MemoryRouter>
        <RegistroPage />
      </MemoryRouter>
    );

    const { firstname, lastname, username, password } = getFormInputs();

    fireEvent.change(firstname, { target: { value: 'Juan' } });
    fireEvent.change(lastname, { target: { value: 'Pérez' } });
    fireEvent.change(username, { target: { value: 'juanperez' } });
    fireEvent.change(password, { target: { value: '12345' } });

    const submitButton = screen.getByRole('button', { name: /Registrarse/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/La contraseña debe tener al menos 6 caracteres/i)).toBeInTheDocument();
    });
  });

  test('debe llamar a register con los datos correctos', async () => {
    mockRegister.mockResolvedValue(undefined);

    render(
      <MemoryRouter>
        <RegistroPage />
      </MemoryRouter>
    );

    const { firstname, lastname, username, password } = getFormInputs();

    fireEvent.change(firstname, { target: { value: 'Juan' } });
    fireEvent.change(lastname, { target: { value: 'Pérez' } });
    fireEvent.change(username, { target: { value: 'juanperez' } });
    fireEvent.change(password, { target: { value: 'password123' } });

    const submitButton = screen.getByRole('button', { name: /Registrarse/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockRegister).toHaveBeenCalledWith({
        firstname: 'Juan',
        lastname: 'Pérez',
        username: 'juanperez',
        password: 'password123',
      });
    });
  });

  test('debe mostrar mensaje de éxito al registrarse correctamente', async () => {
    mockRegister.mockResolvedValue(undefined);

    render(
      <MemoryRouter>
        <RegistroPage />
      </MemoryRouter>
    );

    const { firstname, lastname, username, password } = getFormInputs();

    fireEvent.change(firstname, { target: { value: 'Juan' } });
    fireEvent.change(lastname, { target: { value: 'Pérez' } });
    fireEvent.change(username, { target: { value: 'juanperez' } });
    fireEvent.change(password, { target: { value: 'password123' } });

    const submitButton = screen.getByRole('button', { name: /Registrarse/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/Registro exitoso/i)).toBeInTheDocument();
    });
  });

  test('debe mostrar mensaje de error cuando el registro falla', async () => {
    mockRegister.mockRejectedValue(new Error('Usuario ya existe'));

    render(
      <MemoryRouter>
        <RegistroPage />
      </MemoryRouter>
    );

    const { firstname, lastname, username, password } = getFormInputs();

    fireEvent.change(firstname, { target: { value: 'Juan' } });
    fireEvent.change(lastname, { target: { value: 'Pérez' } });
    fireEvent.change(username, { target: { value: 'existinguser' } });
    fireEvent.change(password, { target: { value: 'password123' } });

    const submitButton = screen.getByRole('button', { name: /Registrarse/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/Usuario ya existe/i)).toBeInTheDocument();
    });
  });

  test('debe deshabilitar el botón mientras está cargando', async () => {
    mockRegister.mockImplementation(() => new Promise((resolve) => setTimeout(resolve, 1000)));

    render(
      <MemoryRouter>
        <RegistroPage />
      </MemoryRouter>
    );

    const { firstname, lastname, username, password } = getFormInputs();

    fireEvent.change(firstname, { target: { value: 'Juan' } });
    fireEvent.change(lastname, { target: { value: 'Pérez' } });
    fireEvent.change(username, { target: { value: 'juanperez' } });
    fireEvent.change(password, { target: { value: 'password123' } });

    const submitButton = screen.getByRole('button', { name: /Registrarse/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Registrando...')).toBeInTheDocument();
    });

    expect(submitButton).toBeDisabled();
  });

  test('todos los campos deben ser requeridos', () => {
    render(
      <MemoryRouter>
        <RegistroPage />
      </MemoryRouter>
    );

    const { firstname, lastname, username, password } = getFormInputs();

    expect(firstname).toHaveAttribute('required');
    expect(lastname).toHaveAttribute('required');
    expect(username).toHaveAttribute('required');
    expect(password).toHaveAttribute('required');
  });

  test('el campo de contraseña debe ser de tipo password', () => {
    render(
      <MemoryRouter>
        <RegistroPage />
      </MemoryRouter>
    );

    const passwordInput = document.querySelector('input[type="password"]');
    expect(passwordInput).toHaveAttribute('type', 'password');
  });
});