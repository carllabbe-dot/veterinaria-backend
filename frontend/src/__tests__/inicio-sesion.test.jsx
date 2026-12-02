import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { InicioSesion } from '../pages/inicio-sesion.jsx';
import { authService } from '../services/authService.js';

vi.mock('../services/authService.js', () => ({
    authService: {
        login: vi.fn()
    }
}));

const mockNavigate = vi.fn();

vi.mock('react-router', async (importOriginal) => {
    const original = await importOriginal();

    return {
        ...original,
        useNavigate: () => mockNavigate
    };
});

describe('Inicio de Sesión', () => {

    beforeEach(() => {
        mockNavigate.mockClear();
        authService.login.mockReset();
        sessionStorage.clear();
    });

    test('Formulario vacío muestra error', async () => {

        const user = userEvent.setup();
        render(<InicioSesion />);

        await user.click(
            screen.getByRole('button', { name: /iniciar sesión/i })
        );

        expect(
            screen.getByText('Debe completar todos los campos')
        ).toBeInTheDocument();

        expect(authService.login).not.toHaveBeenCalled();
        expect(mockNavigate).not.toHaveBeenCalled();
    });

    test('Login exitoso almacena JWT y navega', async () => {

        authService.login.mockResolvedValue({
            token: 'token-de-prueba',
            correo: 'admin@tienda.cl',
            role: 'ADMIN'
        });

        const user = userEvent.setup();
        render(<InicioSesion />);

        await user.type(
            screen.getByLabelText(/correo electrónico/i),
            'admin@tienda.cl'
        );

        await user.type(
            screen.getByLabelText(/contraseña/i),
            'password123'
        );

        await user.click(
            screen.getByRole('button', { name: /iniciar sesión/i })
        );

        await waitFor(() => {
            expect(mockNavigate).toHaveBeenCalledWith(
                '/administrador',
                { replace: true }
            );
        });

        expect(authService.login).toHaveBeenCalledWith(
            'admin@tienda.cl',
            'password123'
        );

        expect(sessionStorage.getItem('token'))
            .toBe('token-de-prueba');

        expect(sessionStorage.getItem('role'))
            .toBe('ADMIN');
    });

    test('Login incorrecto muestra error y no navega', async () => {

        authService.login.mockRejectedValue(
            new Error('Correo o contraseña incorrectos')
        );

        const user = userEvent.setup();
        render(<InicioSesion />);

        await user.type(
            screen.getByLabelText(/correo electrónico/i),
            'admin@tienda.cl'
        );

        await user.type(
            screen.getByLabelText(/contraseña/i),
            'incorrecta'
        );

        await user.click(
            screen.getByRole('button', { name: /iniciar sesión/i })
        );

        expect(
            await screen.findByText('Correo o contraseña incorrectos')
        ).toBeInTheDocument();

        expect(mockNavigate).not.toHaveBeenCalled();
        expect(sessionStorage.getItem('token')).toBeNull();
    });
});