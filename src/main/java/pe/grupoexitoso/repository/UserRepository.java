package pe.grupoexitoso.repository;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import pe.grupoexitoso.entity.UserEntity;

public interface UserRepository extends JpaRepository<UserEntity, Long> {
    Optional<UserEntity> findByNameIgnoreCase(String name);
    Optional<UserEntity> findByEmailIgnoreCase(String email);
    boolean existsByNameIgnoreCase(String name);
    boolean existsByEmailIgnoreCase(String email);
    long countByRole(pe.grupoexitoso.entity.UserRole role);
    List<UserEntity> findAllByOrderByIdAsc();
}
