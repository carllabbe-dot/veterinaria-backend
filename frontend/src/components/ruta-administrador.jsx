import { Navigate } from 'react-router';

export function RutaAdministrador({ children }) {

    const token = sessionStorage.getItem('token');
    const role = sessionStorage.getItem('role');

    if (!token || role !== 'ADMIN') {
        return <Navigate to="/inicio-sesion" replace />;
    }

    return children;
}