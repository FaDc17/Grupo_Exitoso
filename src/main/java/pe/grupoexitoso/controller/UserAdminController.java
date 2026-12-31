package pe.grupoexitoso.controller;

import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import jakarta.validation.Valid;
import pe.grupoexitoso.dto.UpdateRoleRequest;
import pe.grupoexitoso.dto.UserResponse;
import pe.grupoexitoso.service.UserManagementService;

@RestController
@RequestMapping("/api/admin/users")
@PreAuthorize("hasRole('ADMIN')")
public class UserAdminController {
    private final UserManagementService userService;

    public UserAdminController(UserManagementService userService) {
        this.userService = userService;
    }

    @GetMapping
    public List<UserResponse> listUsers() {
        return userService.listUsers();
    }

    @PutMapping("/{id}/role")
    public UserResponse updateRole(@PathVariable long id, @Valid @RequestBody UpdateRoleRequest request) {
        return userService.updateRole(id, request.role());
    }

    @DeleteMapping("/{id}")
    public void deleteUser(@PathVariable long id, Authentication authentication) {
        userService.deleteUser(id, authentication.getName());
    }
}
