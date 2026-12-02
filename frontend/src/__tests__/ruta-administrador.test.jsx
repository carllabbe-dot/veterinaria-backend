import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router';
import { RutaAdministrador } from '../components/ruta-administrador.jsx';

describe('Ruta Administrador', () => {

    beforeEach(() => {
        sessionStorage.clear();
    });

    function renderRuta() {
        render(
            <MemoryRouter initialEntries={['/administrador']}>
                <Routes>
                    <Route
                        path="/administrador"
                        element={
                            <RutaAdministrador>
                                <h1>Panel Administrador</h1>
                            </RutaAdministrador>
                        }
                    />

                    <Route
                        path="/inicio-sesion"
                        element={<h1>Inicio de sesión</h1>}
                    />
                </Routes>
            </MemoryRouter>
        );
    }

    test('Sin token redirige al inicio de sesión', () => {

        renderRuta();

        expect(
            screen.getByText('Inicio de sesión')
        ).toBeInTheDocument();
    });

    test('Con rol incorrecto deniega el acceso', () => {

        sessionStorage.setItem('token', 'token-prueba');
        sessionStorage.setItem('role', 'USER');

        renderRuta();

        expect(
            screen.getByText('Inicio de sesión')
        ).toBeInTheDocument();
    });

    test('Con token y rol ADMIN permite el acceso', () => {

        sessionStorage.setItem('token', 'token-prueba');
        sessionStorage.setItem('role', 'ADMIN');

        renderRuta();

        expect(
            screen.getByText('Panel Administrador')
        ).toBeInTheDocument();
    });
});