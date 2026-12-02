package cl.veterinaria.api.controller;

import cl.veterinaria.api.dto.LoginRequest;
import cl.veterinaria.api.dto.LoginResponse;
import cl.veterinaria.api.service.AuthService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.AuthenticationException;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "http://127.0.0.1:5173"
})
public class AuthController {
    private final AuthService service;
    public AuthController(AuthService service) {
        this.service = service;
    }
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(
            @Valid @RequestBody LoginRequest request) {

        return ResponseEntity.ok(service.login(request));
    }
    @ExceptionHandler(AuthenticationException.class)
    public ResponseEntity<Void> manejarErrorAutenticacion() {

        return ResponseEntity
                .status(HttpStatus.UNAUTHORIZED)
                .build();
    }
}