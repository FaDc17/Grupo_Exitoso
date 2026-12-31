package pe.grupoexitoso.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.grupoexitoso.dto.RegisterRequest;
import pe.grupoexitoso.entity.UserEntity;
import pe.grupoexitoso.entity.UserRole;
import pe.grupoexitoso.repository.UserRepository;

@Service
public class AuthService {
    private final UserRepository users;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UserRepository users, PasswordEncoder passwordEncoder) {
        this.users = users;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public UserEntity register(RegisterRequest request) {
        String name = request.name().trim();
        String email = request.email().trim().toLowerCase();
        if (users.existsByNameIgnoreCase(name)) {
            throw new IllegalArgumentException("Ese nombre ya está registrado.");
        }
        if (users.existsByEmailIgnoreCase(email)) {
            throw new IllegalArgumentException("Ese Gmail ya está registrado.");
        }
        return users.save(new UserEntity(name, email, passwordEncoder.encode(request.password()), UserRole.USUARIO));
    }
}
