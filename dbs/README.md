# Backend Local (PocketBase)

Para iniciar el servidor de desarrollo, ejecuta el siguiente comando desde esta carpeta:

```bash
./pocketbase serve
```

Luego, ingresa a `http://127.0.0.1:8090/_/` en tu navegador para configurar la base de datos de administración.

### Estructura de Colecciones a crear en el Panel:

1. **contacts** (Para el formulario de Contacto)
   - `motivo` (text)
   - `nombre` (text)
   - `email` (email)
   - `mensaje` (text)

2. **music_keys** (Para las descargas secretas por QR)
   - `key` (text) - Ejemplo: `LEOSAX2026`
   - `is_used` (bool)
   - `album_url` (url)

3. **classes** (Para el sistema del carrito de compras)
   - `name` (text)
   - `price` (number)
   - `description` (text)
