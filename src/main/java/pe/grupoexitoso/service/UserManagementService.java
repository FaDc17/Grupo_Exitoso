package pe.grupoexitoso.service;

import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import pe.grupoexitoso.dto.UserResponse;
import pe.grupoexitoso.entity.UserEntity;
import pe.grupoexitoso.entity.UserRole;
import pe.grupoexitoso.repository.UserRepository;

@Service
public class UserManagementService {
    private final UserRepository users;

    public UserManagementService(UserRepository users) {
        this.users = users;
    }

    @Transactional(readOnly = true)
    public List<UserResponse> listUsers() {
        return users.findAllByOrderByIdAsc().stream().map(UserResponse::from).toList();
    }

    @Transactional
    public UserResponse updateRole(long id, String roleText) {
        UserEntity user = users.findById(id).orElseThrow(() -> new IllegalArgumentException("Usuario no encontrado."));
        UserRole newRole;
        try {
            newRole = UserRole.valueOf(roleText.trim().toUpperCase());
        } catch (RuntimeException exception) {
            throw new IllegalArgumentException("El rol debe ser usuario o admin.");
        }
        if (user.getRole() == UserRole.ADMIN && newRole != UserRole.ADMIN && users.countByRole(UserRole.ADMIN) <= 1) {
            throw new IllegalArgumentException("El sistema debe conservar al menos un administrador.");
        }
        user.setRole(newRole);
        return UserResponse.from(user);
    }

    @Transactional
    public void deleteUser(long id, String currentName) {
        UserEntity user = users.findById(id).orElseThrow(() -> new IllegalArgumentException("Usuario no encontrado."));
        if (user.getName().equalsIgnoreCase(currentName)) {
            throw new IllegalArgumentException("No puedes eliminar tu propia cuenta.");
        }
        if (user.getRole() == UserRole.ADMIN && users.countByRole(UserRole.ADMIN) <= 1) {
            throw new IllegalArgumentException("El sistema debe conservar al menos un administrador.");
        }
        users.delete(user);
    }
}
