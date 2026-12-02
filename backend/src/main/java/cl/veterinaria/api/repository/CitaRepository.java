package cl.veterinaria.api.repository;
import cl.veterinaria.api.entity.Cita;
import org.springframework.data.jpa.repository.JpaRepository;
public interface CitaRepository extends JpaRepository<Cita,Long> { }
