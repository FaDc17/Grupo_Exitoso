# Grupo Exitoso

Sitio web servido por Spring Boot con persistencia JPA y autenticación por sesión.
La interfaz mantiene los recursos y la fuente pixel de la plantilla PixelFolio.
la portada muestra únicamente a los 12 caballeros; premios, momentos, frases,
Gaming, la tabla de Left 4 dead y calendario son páginas separadas accesibles desde la barra de navegación.
El empaquetado incluye solo esas vistas y dependencias usadas. El espejo HTTrack
se conserva como fuente/backup local y no se incluye en el artefacto de la app.

## Requisitos

- Java 21
- Maven 3.9+

## Ejecutar localmente

```powershell
mvn spring-boot:run
```

Abre `http://localhost:8080`. La base H2 persistente se crea en `data/grupo-exitoso`.
En desarrollo local, los archivos de HTML, CSS y JavaScript se sirven desde la
carpeta `theme.bitrixinfotech.com/pixelfolio`; LiveReload actualiza el navegador
cuando cambian. Reinicia la aplicación una vez después de incorporar DevTools
para activar el servicio LiveReload. Los cambios Java requieren que el IDE
compile las clases para que DevTools pueda reiniciar el backend.

Antes del primer inicio, define `ADMIN_PASSWORD` en el entorno. En el primer inicio
se guardan el contenido y el administrador configurado en `.env` en la base. La
contraseña del entorno se convierte a BCrypt y solo el hash queda en
`app_users.password_hash`; el entorno no reemplaza ni sincroniza la contraseña en
arranques posteriores.

Para desarrollo local puedes guardar `ADMIN_NAME`, `ADMIN_EMAIL` y
`ADMIN_PASSWORD` en `.env` (copiando `.env.example`). Spring Boot carga ese archivo
desde la raíz del proyecto y Git lo ignora. No subas el `.env` real.

## Persistencia y despliegue

El valor predeterminado usa H2 en archivo para facilitar la prueba local. Para
un despliegue multi-instancia, configura PostgreSQL mediante variables de entorno:

- `DATABASE_URL=jdbc:postgresql://HOST:5432/BASE`
- `DATABASE_USERNAME`
- `DATABASE_PASSWORD`
- `ADMIN_PASSWORD` (solo se aplica al crear la cuenta semilla)
- `SESSION_COOKIE_SECURE=true` detrás de HTTPS

El `Dockerfile` activa automáticamente el perfil `neon` en producción. En Render
debes definir las tres variables de PostgreSQL anteriores; de lo contrario el
servicio no podrá iniciar correctamente en lugar de caer silenciosamente en H2.

Protege esas variables en el gestor de secretos de tu plataforma. No publiques
la base H2 ni la carpeta `data/`. La sesión usa cookie HttpOnly, SameSite=Lax y
protección CSRF; el backend comprueba los permisos administrativos en cada
solicitud. H2 en archivo está pensado para una instancia; PostgreSQL es la opción
recomendada para alojar el sitio a varios visitantes.

### Imágenes en Cloudinary

Las imágenes seleccionadas desde el panel admin se suben a Cloudinary; el sitio
guarda en la base de datos únicamente la URL segura devuelta. Completa estas
variables en `.env` (o en el gestor de secretos del despliegue):

- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

Las credenciales se obtienen del Dashboard de Cloudinary. La clave secreta solo
se usa en el servidor; no la agregues al frontend ni la publiques. Se aceptan
imágenes PNG, JPEG y GIF de hasta 2 MB. Si faltan credenciales, la aplicación
arranca normalmente, pero la carga de imágenes devuelve un error de configuración.

En Render crea las tres variables como **Environment Variables** (no como variables
del navegador): `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY` y
`CLOUDINARY_API_SECRET`. `CLOUDINARY_CLOUD_NAME` es el valor que aparece en
Cloudinary como **Cloud name** dentro de Product Environment, no el nombre de la
cuenta ni la palabra `Root`.

### Neon PostgreSQL

1. Crea un proyecto y una base vacía en Neon. Copia la cadena JDBC de Neon
   (`jdbc:postgresql://...`) y las credenciales de esa base.
2. Completa las variables de conexión de Neon en `.env`. Spring Boot carga ese
   archivo automáticamente; `.env.example` solo es una plantilla vacía.

```powershell
$env:SPRING_PROFILES_ACTIVE = "neon"
mvn spring-boot:run
```

Al iniciar con el perfil `neon`, Flyway crea y actualiza el esquema, inserta el
contenido inicial y vincula los registros relacionados. Los 12 miembros viven en
`miembros`; `premios.miembro_ganador_id` y `frases.autor_miembro_id` son claves
foráneas hacia esa tabla, además de conservar los nombres para mostrarlos. En el
panel, autor y ganador se eligen desde listas de miembros y sus IDs estables se
guardan en el contenido para conservar las relaciones aunque cambie un nombre.
Cada guardado del administrador actualiza el documento y sus tablas relacionales
en la misma transacción. La cuenta admin la crea la aplicación con `ADMIN_PASSWORD`
y la guarda cifrada; no se incluye ninguna contraseña en los inserts. No edites
las tablas proyectadas directamente: el contenido canónico es `contenido_sitio`.
Las tablas finales son `usuarios`, `portada_sitio`, `miembros`, `premios`,
`momentos`, `frases`, `configuracion_juegos`, `videos_juegos`,
`configuracion_calendario` y `eventos_calendario`. La tabla de Left 4 dead usa
`personas_mencionadas_left4dead` y `puntajes_left4dead`: estas personas se
mantienen separadas de los 12 miembros, y cada puntaje se relaciona con una
persona mediante clave foránea. La lista y sus filas se editan desde el panel
admin y cada guardado se sincroniza con Neon.

## Organización del backend

- `controller`: endpoints REST de autenticación, contenido y usuarios admin.
- `service`: autenticación, reglas de roles, contenido y gestión de usuarios.
- `repository`: persistencia Spring Data JPA.
- `entity`: entidades JPA de usuarios y contenido.
- `dto`: modelos validados de entrada/salida.
- `config`: seguridad, filtro de rol actual e inicialización de datos.

El cliente obtiene el contenido mediante `GET /api/content`; modificarlo requiere
`PUT /api/content` con sesión admin. Registro e inicio de sesión están en
`/api/auth`; la gestión de usuarios está bajo `/api/admin/users`.

## Verificación

```powershell
mvn test
```
