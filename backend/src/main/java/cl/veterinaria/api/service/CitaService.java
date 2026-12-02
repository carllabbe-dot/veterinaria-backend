package cl.veterinaria.api.service;

import cl.veterinaria.api.entity.Cita;
import cl.veterinaria.api.repository.CitaRepository;
import org.springframework.stereotype.Service;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class CitaService {

    private final CitaRepository repo;

    public CitaService(CitaRepository repo) {
        this.repo = repo;
    }

    public List<Cita> listar() {
        return repo.findAll();
    }

    public Cita buscar(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Cita no encontrada"
                ));
    }

    public Cita crear(Cita cita) {
        cita.id = null;
        return repo.save(cita);
    }

    public Cita actualizar(Long id, Cita nueva) {
        buscar(id);
        nueva.id = id;
        return repo.save(nueva);
    }

    public void eliminar(Long id) {
        buscar(id);
        repo.deleteById(id);
    }
}