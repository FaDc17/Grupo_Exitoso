package pe.grupoexitoso;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;

@SpringBootApplication
@EnableMethodSecurity
public class GrupoExitosoApplication {
    public static void main(String[] args) {
        SpringApplication.run(GrupoExitosoApplication.class, args);
    }
}
