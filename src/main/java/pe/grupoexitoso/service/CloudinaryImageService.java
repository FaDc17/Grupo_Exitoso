package pe.grupoexitoso.service;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.Iterator;
import java.util.Locale;
import java.util.Map;
import javax.imageio.ImageIO;
import javax.imageio.ImageReader;
import javax.imageio.stream.ImageInputStream;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

@Service
public class CloudinaryImageService {
    private static final Logger LOGGER = LoggerFactory.getLogger(CloudinaryImageService.class);
    private static final long MAX_IMAGE_BYTES = 2L * 1024 * 1024;
    private static final int MAX_IMAGE_DIMENSION = 8_192;
    private static final long MAX_IMAGE_PIXELS = 40_000_000L;

    private final String cloudName;
    private final String apiKey;
    private final String apiSecret;

    public CloudinaryImageService(
            @Value("${app.cloudinary.cloud-name:}") String cloudName,
            @Value("${app.cloudinary.api-key:}") String apiKey,
            @Value("${app.cloudinary.api-secret:}") String apiSecret) {
        this.cloudName = cloudName;
        this.apiKey = apiKey;
        this.apiSecret = apiSecret;
        LOGGER.info(
                "Cloudinary config: cloud_name={}, api_key_present={}, api_secret_present={}",
                cloudName.isBlank() ? "(vacío)" : cloudName,
                !apiKey.isBlank(),
                !apiSecret.isBlank());
    }

    public String upload(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Selecciona una imagen para subir.");
        }
        if (file.getSize() > MAX_IMAGE_BYTES) {
            throw new IllegalArgumentException("La imagen no puede superar 2 MB.");
        }
        byte[] bytes;
        try {
            bytes = file.getBytes();
            validateImage(bytes);
        } catch (IOException exception) {
            throw new IllegalArgumentException("No se pudo leer la imagen seleccionada.", exception);
        }
        if (!isConfigured()) {
            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE, "Configura las credenciales de Cloudinary en el servidor.");
        }

        Cloudinary cloudinary = new Cloudinary(ObjectUtils.asMap(
                "cloud_name", cloudName,
                "api_key", apiKey,
                "api_secret", apiSecret,
                "secure", true));
        Map<?, ?> result;
        try {
            result = cloudinary.uploader().upload(
                     bytes, ObjectUtils.asMap("resource_type", "image", "folder", "grupo-exitoso"));
        } catch (IOException exception) {
            LOGGER.error("Error de red al subir una imagen a Cloudinary (cloud_name={})", cloudName, exception);
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "No se pudo conectar con Cloudinary.", exception);
        } catch (RuntimeException exception) {
            LOGGER.error("Cloudinary rechazó la imagen (cloud_name={})", cloudName, exception);
            throw new ResponseStatusException(
                    HttpStatus.BAD_GATEWAY, cloudinaryErrorMessage(exception), exception);
        }
        Object secureUrl = result.get("secure_url");
        if (secureUrl instanceof String url && !url.isBlank()) {
            return url;
        }
        throw new ResponseStatusException(
                HttpStatus.BAD_GATEWAY, "Cloudinary no devolvió la URL segura de la imagen.");
    }

    private boolean isConfigured() {
        return !cloudName.isBlank() && !apiKey.isBlank() && !apiSecret.isBlank();
    }

    /**
     * No devolvemos la excepción completa porque algunos SDK incluyen datos de la
     * petición. Solo exponemos diagnósticos conocidos y seguros para corregir Render.
     */
    private String cloudinaryErrorMessage(RuntimeException exception) {
        String detail = exception.getMessage() == null ? "" : exception.getMessage().toLowerCase(Locale.ROOT);
        if (detail.contains("cloud_name") || detail.contains("cloud name")) {
            return "Cloudinary rechazó la carga: revisa CLOUDINARY_CLOUD_NAME en Render.";
        }
        if (detail.contains("api key") || detail.contains("apikey") || detail.contains("invalid api")) {
            return "Cloudinary rechazó la carga: revisa CLOUDINARY_API_KEY en Render.";
        }
        if (detail.contains("signature") || detail.contains("authentication") || detail.contains("unauthorized")) {
            return "Cloudinary rechazó la carga: revisa CLOUDINARY_API_SECRET y vuelve a desplegar.";
        }
        return "Cloudinary rechazó la carga. Revisa las credenciales de Cloudinary en Render.";
    }

    private void validateImage(byte[] bytes) throws IOException {
        try (ImageInputStream input = ImageIO.createImageInputStream(new ByteArrayInputStream(bytes))) {
            if (input == null) {
                throw invalidImage();
            }
            Iterator<ImageReader> readers = ImageIO.getImageReaders(input);
            if (!readers.hasNext()) {
                throw invalidImage();
            }
            ImageReader reader = readers.next();
            try {
                reader.setInput(input, true, true);
                String format = reader.getFormatName().toLowerCase(Locale.ROOT);
                if (!format.equals("png") && !format.equals("jpeg") && !format.equals("jpg") && !format.equals("gif")) {
                    throw invalidImage();
                }
                int width = reader.getWidth(0);
                int height = reader.getHeight(0);
                if (width <= 0 || height <= 0 || width > MAX_IMAGE_DIMENSION || height > MAX_IMAGE_DIMENSION
                        || (long) width * height > MAX_IMAGE_PIXELS) {
                    throw new IllegalArgumentException("La imagen supera las dimensiones permitidas.");
                }
            } finally {
                reader.dispose();
            }
        }
    }

    private IllegalArgumentException invalidImage() {
        return new IllegalArgumentException("El archivo debe ser una imagen PNG, JPEG o GIF válida.");
    }
}
