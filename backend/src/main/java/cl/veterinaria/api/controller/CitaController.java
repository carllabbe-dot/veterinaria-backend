package cl.veterinaria.api.controller;

import cl.veterinaria.api.entity.Cita;
import cl.veterinaria.api.service.CitaService;

import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.Operation;

import jakarta.validation.Valid;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/citas")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "http://127.0.0.1:5173"
})
public class CitaController {

    private final CitaService service;

    public CitaController(CitaService service) {
        this.service = service;
    }

    @GetMapping
    @SecurityRequirement(name = "bearerAuth")
    @Operation(summary = "Listar todas las citas")
    public List<Cita> listar() {
        return service.listar();
    }

    @GetMapping("/{id}")
    @SecurityRequirement(name = "bearerAuth")
    @Operation(summary = "Buscar una cita por ID")
    public Cita buscar(@PathVariable Long id) {
        return service.buscar(id);
    }

    @PostMapping
    @Operation(summary = "Agendar una nueva cita")
    public ResponseEntity<Cita> crear(
            @Valid @RequestBody Cita cita) {

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(service.crear(cita));
    }

    @PutMapping("/{id}")
    @SecurityRequirement(name = "bearerAuth")
    @Operation(summary = "Actualizar una cita")
    public Cita actualizar(
            @PathVariable Long id,
            @Valid @RequestBody Cita nueva) {

        return service.actualizar(id, nueva);
    }

    @DeleteMapping("/{id}")
    @SecurityRequirement(name = "bearerAuth")
    @Operation(summary = "Eliminar una cita")
    public ResponseEntity<Void> eliminar(
            @PathVariable Long id) {

        service.eliminar(id);

        return ResponseEntity.noContent().build();
    }
}