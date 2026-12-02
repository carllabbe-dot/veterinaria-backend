package cl.veterinaria.api.config;

import cl.veterinaria.api.entity.Role;
import cl.veterinaria.api.entity.Usuario;
import cl.veterinaria.api.repository.UsuarioRepository;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner inicializarUsuarios(
            UsuarioRepository repo,
            PasswordEncoder encoder,
            @Value("${ADMIN_PASSWORD:}") String adminPassword) {

        return args -> {

            if (repo.findByCorreo("admin@tienda.cl").isEmpty()
                    && !adminPassword.isBlank()) {

                Usuario admin = new Usuario();

                admin.setCorreo("admin@tienda.cl");
                admin.setPassword(
                        encoder.encode(adminPassword)
                );
                admin.setRole(Role.ADMIN);

                repo.save(admin);

                System.out.println(
                        "Administrador creado correctamente"
                );
            }
        };
    }
}