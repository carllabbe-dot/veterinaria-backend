package cl.veterinaria.api.entity;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
@Entity
@Table(name = "citas")
public class Cita {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id;
 @NotBlank public String nombreDuenio;
 @NotBlank @Email public String email;
 @NotBlank public String telefono;
 @NotBlank public String direccion;
 @NotBlank public String comuna;
 @NotBlank public String nombreEmergencia;
 @NotBlank public String telefonoEmergencia;
 @NotBlank public String nombreMascota;
 @NotNull @Min(0) public Integer edadMascota;
 @NotBlank public String pesoMascota;
 @NotBlank public String tipoMascota;
 public Boolean novedades = false;
}
