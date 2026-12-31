package pe.grupoexitoso.config;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ObjectNode;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import pe.grupoexitoso.entity.SiteContentEntity;
import pe.grupoexitoso.entity.UserEntity;
import pe.grupoexitoso.entity.UserRole;
import pe.grupoexitoso.repository.SiteContentRepository;
import pe.grupoexitoso.repository.UserRepository;

@Component
public class DataInitializer implements CommandLineRunner {
    private final UserRepository users;
    private final SiteContentRepository content;
    private final PasswordEncoder passwordEncoder;
    private final ObjectMapper objectMapper;
    private final String adminName;
    private final String adminEmail;
    private final String adminPassword;

    public DataInitializer(UserRepository users, SiteContentRepository content, PasswordEncoder passwordEncoder,
                           ObjectMapper objectMapper,
                           @Value("${app.admin.name}") String adminName,
                           @Value("${app.admin.email}") String adminEmail,
                           @Value("${app.admin.password:}") String adminPassword) {
        this.users = users;
        this.content = content;
        this.passwordEncoder = passwordEncoder;
        this.objectMapper = objectMapper;
        this.adminName = adminName;
        this.adminEmail = adminEmail;
        this.adminPassword = adminPassword;
    }

    @Override
    @Transactional
    public void run(String... args) throws IOException {
        if (adminName.isBlank() || adminEmail.isBlank()) {
            throw new IllegalStateException("ADMIN_NAME y ADMIN_EMAIL deben estar configurados.");
        }
        UserEntity admin = users.findByEmailIgnoreCase(adminEmail).orElse(null);
        if (admin == null) {
            if (adminPassword.isBlank()) {
                throw new IllegalStateException("Configura ADMIN_PASSWORD para crear el administrador inicial.");
            }
            String passwordHash = passwordEncoder.encode(adminPassword);
            users.save(new UserEntity(adminName, adminEmail, passwordHash, UserRole.ADMIN));
        }
        String seed = readSeed();
        SiteContentEntity current = content.findById("site").orElse(null);
        if (current == null) {
            content.save(new SiteContentEntity("site", seed));
        } else {
            migrateMomentAndCalendarSeed(current, seed);
        }
    }

    private String readSeed() throws IOException {
        ClassPathResource seedFile = new ClassPathResource("initial-content.json");
        try (InputStream input = seedFile.getInputStream()) {
            return new String(input.readAllBytes(), StandardCharsets.UTF_8);
        }
    }

    private void migrateMomentAndCalendarSeed(SiteContentEntity current, String seedJson) throws IOException {
        JsonNode contentJson = objectMapper.readTree(current.getContent());
        int contentVersion = contentJson.path("contentVersion").asInt(0);
        if (contentVersion >= 2 || !(contentJson instanceof ObjectNode upgraded)) {
            return;
        }
        JsonNode seed = objectMapper.readTree(seedJson);
        upgraded.set("moments", seed.get("moments"));
        JsonNode existingCalendar = upgraded.get("calendar");
        ObjectNode calendar = existingCalendar instanceof ObjectNode objectNode
                ? objectNode : upgraded.putObject("calendar");
        calendar.set("suggested", seed.path("calendar").get("suggested"));
        upgraded.put("contentVersion", 2);
        current.setContent(objectMapper.writeValueAsString(upgraded));
        content.save(current);
    }
}
