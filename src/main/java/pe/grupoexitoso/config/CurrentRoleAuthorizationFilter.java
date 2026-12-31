package pe.grupoexitoso.config;

import java.io.IOException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.web.filter.OncePerRequestFilter;
import pe.grupoexitoso.entity.UserEntity;
import pe.grupoexitoso.entity.UserRole;
import pe.grupoexitoso.repository.UserRepository;

public class CurrentRoleAuthorizationFilter extends OncePerRequestFilter {
    private final UserRepository users;
    private final SecurityContextRepository contextRepository;

    public CurrentRoleAuthorizationFilter(UserRepository users, SecurityContextRepository contextRepository) {
        this.users = users;
        this.contextRepository = contextRepository;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {
        String path = request.getRequestURI();
        boolean adminEndpoint = path.startsWith("/api/admin/")
                || ("/api/content".equals(path) && "PUT".equals(request.getMethod()));
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.isAuthenticated()
                && !(authentication instanceof AnonymousAuthenticationToken)) {
            UserEntity user = users.findByNameIgnoreCase(authentication.getName()).orElse(null);
            if (user == null) {
                response.setStatus(HttpServletResponse.SC_FORBIDDEN);
                response.setContentType("application/json");
                response.getWriter().write("{\"error\":\"Se requiere rol admin.\"}");
                return;
            }
            var refreshed = UsernamePasswordAuthenticationToken.authenticated(
                    user.getName(), authentication.getCredentials(),
                    java.util.List.of(new SimpleGrantedAuthority("ROLE_" + user.getRole().name())));
            refreshed.setDetails(authentication.getDetails());
            SecurityContextHolder.getContext().setAuthentication(refreshed);
            contextRepository.saveContext(SecurityContextHolder.getContext(), request, response);
            if (adminEndpoint && user.getRole() != UserRole.ADMIN) {
                response.setStatus(HttpServletResponse.SC_FORBIDDEN);
                response.setContentType("application/json");
                response.getWriter().write("{\"error\":\"Se requiere rol admin.\"}");
                return;
            }
        } else if (adminEndpoint) {
            response.setStatus(HttpServletResponse.SC_FORBIDDEN);
            response.setContentType("application/json");
            response.getWriter().write("{\"error\":\"Se requiere rol admin.\"}");
            return;
        }
        chain.doFilter(request, response);
    }
}
