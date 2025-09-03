import { render, screen, act } from '@testing-library/react';
import React from 'react';
import { useAuth } from './useAuth';
import { loginUser } from '../services/authService';

// Mock del servicio de login
jest.mock('../services/authService', () => ({
  loginUser: jest.fn(),
}));

// Componente de prueba que usa el hook
function TestComponent({ email, password }) {
  const { login, loading, error } = useAuth();

  React.useEffect(() => {
    if (email && password) {
      login(email, password);
    }
  }, [email, password]);

  return (
    <div>
      <p>loading: {loading ? 'true' : 'false'}</p>
      <p>error: {error}</p>
    </div>
  );
}

describe('useAuth hook', () => {
  beforeEach(() => {
    sessionStorage.clear();
    jest.clearAllMocks();
  });

  it('login exitoso guarda token y no lanza error', async () => {
    loginUser.mockResolvedValueOnce('mocked-token');

    await act(async () => {
      render(<TestComponent email="user@test.com" password="123456" />);
    });

    expect(loginUser).toHaveBeenCalledWith('user@test.com', '123456');
    expect(sessionStorage.getItem('token')).toBe('mocked-token');
    expect(screen.getByText(/error:/)).toHaveTextContent('error:');
    expect(screen.getByText(/loading:/)).toHaveTextContent('false');
  });

  it('login fallido establece error y retorna false', async () => {
    loginUser.mockRejectedValueOnce(new Error('401 Unauthorized'));

    await act(async () => {
      render(<TestComponent email="bad@test.com" password="wrongpass" />);
    });

    expect(loginUser).toHaveBeenCalledWith('bad@test.com', 'wrongpass');
    expect(sessionStorage.getItem('token')).toBeNull();
    expect(screen.getByText(/error:/)).toHaveTextContent(
      'Credenciales inválidas o error del servidor.'
    );
    expect(screen.getByText(/loading:/)).toHaveTextContent('false');
  });
});
