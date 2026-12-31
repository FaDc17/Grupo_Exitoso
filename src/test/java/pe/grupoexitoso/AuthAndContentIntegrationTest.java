package pe.grupoexitoso;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.forwardedUrl;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import javax.imageio.ImageIO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.mock.web.MockHttpSession;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors;
import org.springframework.security.crypto.password.PasswordEncoder;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import pe.grupoexitoso.repository.UserRepository;

@SpringBootTest(properties = {
        "spring.datasource.url=jdbc:h2:mem:grupo-test;DB_CLOSE_DELAY=-1",
        "spring.jpa.hibernate.ddl-auto=create-drop",
        "app.admin.name=TestAdmin",
        "app.admin.email=admin@example.test",
        "app.admin.password=123456",
        "app.cloudinary.cloud-name=",
        "app.cloudinary.api-key=",
        "app.cloudinary.api-secret="
})
@AutoConfigureMockMvc
@DirtiesContext
class AuthAndContentIntegrationTest {
    @Autowired
    private MockMvc mvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private UserRepository users;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Test
    void bootstrapAdminIsPersistedWithAnEncodedPassword() {
        var admin = users.findByEmailIgnoreCase("admin@example.test").orElseThrow();

        assertNotEquals("123456", admin.getPasswordHash());
        assertTrue(passwordEncoder.matches("123456", admin.getPasswordHash()));
    }

    @Test
    void sectionRoutesShareTheSiteShellAndServeTheOriginalPixelFont() throws Exception {
        mvc.perform(get("/"))
                .andExpect(status().isOk())
                .andExpect(forwardedUrl("/index.html"));

        for (String page : new String[]{"index", "members", "awards", "moments", "quotes", "gaming", "left4dead", "calendar"}) {
            mvc.perform(get("/" + page + ".html"))
                .andExpect(status().isOk())
                .andExpect(content().string(org.hamcrest.Matchers.containsString("<!doctype html>")));
        }

        mvc.perform(get("/index.html"))
                .andExpect(status().isOk())
                .andExpect(content().string(org.hamcrest.Matchers.containsString("Grupo Exitoso y un fracasado")));

        mvc.perform(get("/awards"))
                .andExpect(status().isOk())
                .andExpect(forwardedUrl("/index.html"));

        mvc.perform(get("/left4dead"))
                .andExpect(status().isOk())
                .andExpect(forwardedUrl("/index.html"));

        mvc.perform(get("/assets/css/original-fonts.css"))
                .andExpect(status().isOk())
                .andExpect(content().string(org.hamcrest.Matchers.containsString("Press Start 2P")));

        mvc.perform(get("/cf-fonts/s/press-start-2p/5.2.7/latin/400/normal.woff2"))
                .andExpect(status().isOk());
    }

    @Test
    void left4DeadPeopleAndScoresPersistThroughContentApi() throws Exception {
        MvcResult login = mvc.perform(post("/api/auth/login")
                        .with(SecurityMockMvcRequestPostProcessors.csrf())
                        .contentType("application/json")
                        .content("{\"login\":\"TestAdmin\",\"password\":\"123456\"}"))
                .andExpect(status().isOk())
                .andReturn();
        MockHttpSession session = (MockHttpSession) login.getRequest().getSession(false);
        mvc.perform(put("/api/content").session(session)
                        .with(SecurityMockMvcRequestPostProcessors.csrf())
                        .contentType("application/json")
                        .content("{\"left4dead\":{\"people\":[{\"id\":\"l4p-test\",\"name\":\"Invitado\"}],\"scores\":[{\"id\":\"l4s-test\",\"personId\":\"l4p-test\",\"points\":15}]}}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.left4dead.people[0].name").value("Invitado"))
                .andExpect(jsonPath("$.left4dead.scores[0].points").value(15));

        mvc.perform(get("/api/content").session(session))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.left4dead.people").isArray())
                .andExpect(jsonPath("$.left4dead.people[0].name").value("Invitado"))
                .andExpect(jsonPath("$.left4dead.scores[0].personId").value("l4p-test"))
                .andExpect(jsonPath("$.left4dead.scores[0].points").value(15));
    }

    @Test
    void seededAdminCanAuthenticateAndUpdatePersistedPublicContent() throws Exception {
        MvcResult login = mvc.perform(post("/api/auth/login")
                        .with(SecurityMockMvcRequestPostProcessors.csrf())
                        .contentType("application/json")
                        .content("{\"login\":\"TestAdmin\",\"password\":\"123456\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.role").value("admin"))
                .andReturn();

        MockHttpSession session = (MockHttpSession) login.getRequest().getSession(false);
        mvc.perform(put("/api/content").session(session)
                        .with(SecurityMockMvcRequestPostProcessors.csrf())
                        .contentType("application/json")
                        .content("{\"hero\":{\"title\":\"Actualizado\"}}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.hero.title").value("Actualizado"));

        mvc.perform(get("/api/content").session(session))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.hero.title").value("Actualizado"));
    }

    @Test
    void registeredUserCannotUpdatePublicContent() throws Exception {
        MvcResult registration = mvc.perform(post("/api/auth/register")
                        .with(SecurityMockMvcRequestPostProcessors.csrf())
                        .contentType("application/json")
                        .content("{\"name\":\"Prueba\",\"email\":\"prueba@example.com\",\"password\":\"abcdef\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.role").value("usuario"))
                .andReturn();

        MockHttpSession session = (MockHttpSession) registration.getRequest().getSession(false);
        mvc.perform(put("/api/content").session(session)
                        .with(SecurityMockMvcRequestPostProcessors.csrf())
                        .contentType("application/json")
                        .content("{\"hero\":{\"title\":\"No permitido\"}}"))
                .andExpect(status().isForbidden());

        mvc.perform(multipart("/api/admin/images")
                        .file(new MockMultipartFile("file", "photo.png", "image/png", pngImage()))
                        .session(session)
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(status().isForbidden());
    }

    @Test
    void adminImageUploadReportsMissingCloudinaryConfiguration() throws Exception {
        MvcResult login = mvc.perform(post("/api/auth/login")
                        .with(SecurityMockMvcRequestPostProcessors.csrf())
                        .contentType("application/json")
                        .content("{\"login\":\"TestAdmin\",\"password\":\"123456\"}"))
                .andExpect(status().isOk())
                .andReturn();
        MockHttpSession session = (MockHttpSession) login.getRequest().getSession(false);

        mvc.perform(multipart("/api/admin/images")
                        .file(new MockMultipartFile("file", "photo.png", "image/png", pngImage()))
                        .session(session)
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(status().isServiceUnavailable())
                .andExpect(jsonPath("$.error").value("Configura las credenciales de Cloudinary en el servidor."));
    }

    private byte[] pngImage() throws Exception {
        BufferedImage image = new BufferedImage(1, 1, BufferedImage.TYPE_INT_RGB);
        ByteArrayOutputStream output = new ByteArrayOutputStream();
        ImageIO.write(image, "png", output);
        return output.toByteArray();
    }

    @Test
    void roleChangesTakeEffectForExistingSessions() throws Exception {
        MvcResult registration = mvc.perform(post("/api/auth/register")
                        .with(SecurityMockMvcRequestPostProcessors.csrf())
                        .contentType("application/json")
                        .content("{\"name\":\"Promovido\",\"email\":\"promovido@example.com\",\"password\":\"abcdef\"}"))
                .andExpect(status().isOk())
                .andReturn();
        MockHttpSession userSession = (MockHttpSession) registration.getRequest().getSession(false);
        JsonNode registeredUser = objectMapper.readTree(registration.getResponse().getContentAsString());
        long userId = registeredUser.get("id").asLong();

        MvcResult adminLogin = mvc.perform(post("/api/auth/login")
                        .with(SecurityMockMvcRequestPostProcessors.csrf())
                        .contentType("application/json")
                        .content("{\"login\":\"TestAdmin\",\"password\":\"123456\"}"))
                .andExpect(status().isOk())
                .andReturn();
        MockHttpSession adminSession = (MockHttpSession) adminLogin.getRequest().getSession(false);

        mvc.perform(put("/api/admin/users/{id}/role", userId).session(adminSession)
                        .with(SecurityMockMvcRequestPostProcessors.csrf())
                        .contentType("application/json")
                        .content("{\"role\":\"admin\"}"))
                .andExpect(status().isOk());

        mvc.perform(put("/api/content").session(userSession)
                        .with(SecurityMockMvcRequestPostProcessors.csrf())
                        .contentType("application/json")
                        .content("{\"hero\":{\"title\":\"Actualizado por rol nuevo\"}}"))
                .andExpect(status().isOk());

        mvc.perform(put("/api/admin/users/{id}/role", userId).session(adminSession)
                        .with(SecurityMockMvcRequestPostProcessors.csrf())
                        .contentType("application/json")
                        .content("{\"role\":\"usuario\"}"))
                .andExpect(status().isOk());

        mvc.perform(put("/api/content").session(userSession)
                        .with(SecurityMockMvcRequestPostProcessors.csrf())
                        .contentType("application/json")
                        .content("{\"hero\":{\"title\":\"Debe ser denegado\"}}"))
                .andExpect(status().isForbidden());
    }

    @Test
    void adminCannotDeleteItselfOrRemoveTheLastAdminRole() throws Exception {
        MvcResult login = mvc.perform(post("/api/auth/login")
                        .with(SecurityMockMvcRequestPostProcessors.csrf())
                        .contentType("application/json")
                        .content("{\"login\":\"TestAdmin\",\"password\":\"123456\"}"))
                .andExpect(status().isOk())
                .andReturn();
        MockHttpSession session = (MockHttpSession) login.getRequest().getSession(false);
        JsonNode admin = objectMapper.readTree(login.getResponse().getContentAsString());
        long adminId = admin.get("id").asLong();

        mvc.perform(delete("/api/admin/users/{id}", adminId).session(session)
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(status().isBadRequest());

        mvc.perform(put("/api/admin/users/{id}/role", adminId).session(session)
                        .with(SecurityMockMvcRequestPostProcessors.csrf())
                        .contentType("application/json")
                        .content("{\"role\":\"usuario\"}"))
                .andExpect(status().isBadRequest());
    }
}
