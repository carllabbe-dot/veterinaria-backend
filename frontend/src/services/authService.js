const API_URL = 'http://localhost:8080/api/v1/auth';

export const authService = {

    login: async (correo, password) => {

        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                correo,
                password
            })
        });

        if (!response.ok) {
            throw new Error('Correo o contraseña incorrectos');
        }

        return response.json();
    }
};