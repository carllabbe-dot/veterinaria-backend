package cl.veterinaria.api.dto;

public class LoginResponse {

    private String token;
    private String correo;
    private String role;

    public LoginResponse(
            String token,
            String correo,
            String role) {

        this.token = token;
        this.correo = correo;
        this.role = role;
    }

    public String getToken() {
        return token;
    }

    public String getCorreo() {
        return correo;
    }

    public String getRole() {
        return role;
    }
}