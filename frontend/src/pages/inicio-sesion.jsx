
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { authService } from '../services/authService';

export function InicioSesion() {
    const navigate = useNavigate();
    const [correo, setCorreo] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    async function iniciarSesion(event) {

        event.preventDefault();
        setError('');

        if (correo.trim() === '' || password === '') {
            setError('Debe completar todos los campos');
            return;
        }

        try {
            const respuesta = await authService.login(correo, password);

            sessionStorage.setItem('token', respuesta.token);
            sessionStorage.setItem('correo', respuesta.correo);
            sessionStorage.setItem('role', respuesta.role);

            navigate('/administrador', { replace: true });

        } catch (error) {
            setError(error.message);
        }
    }
    return (
        <main className="container mt-5 mb-5">
            <section className="row justify-content-center">
                <div className="col-12 col-md-6 col-lg-4">
                    <h2 className="text-center mb-4">
                        Inicio de Sesión
                    </h2>
                    <form onSubmit={iniciarSesion}>
                        <div className="mb-3">

                            <label htmlFor="inicio-sesion-mail" className="form-label">
                                Correo electrónico
                            </label>
                            <input
                                id="inicio-sesion-mail"
                                type="email"
                                className="form-control"
                                placeholder="usuario@gmail.com"
                                value={correo}
                                onChange={(e) => {
                                    setCorreo(e.target.value);
                                    setError('');
                                }}
                            />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="inicio-sesion-pswd" className="form-label">
                                Contraseña
                            </label>
                            <input
                                id="inicio-sesion-pswd"
                                type="password"
                                className="form-control"
                                placeholder="********"
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    setError('');
                                }}
                            />
                        </div>
                        {error && (
                            <div className="alert alert-danger" role="alert">
                                {error}
                            </div>
                        )}
                        <button
                            className="btn w-100 mt-3" id="btn-inicio-sesion" type="submit">
                            Iniciar Sesión
                        </button>

                    </form>

                </div>

            </section>

        </main>
    );
}
