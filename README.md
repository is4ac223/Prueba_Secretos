# Aplicación de Notas - API REST

Una aplicación simple de API REST con Express.js para crear, leer, actualizar y eliminar notas. **Incluye manejo seguro de variables de entorno y secretos.**

## 📁 Estructura del proyecto

```
app-notas/
├── .env                 # Variables de entorno encriptadas
├── .env.example         # Plantilla de variables (se sube a Git)
├── .gitignore           # Configuración para ignorar archivos
├── package.json         # Dependencias del proyecto
├── index.js             # API REST con Express
└── README.md            # Este archivo
```

## 🚀 Instalación y uso

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

**⚠️ Nota importante: El archivo `.env` está encriptado con dotenvx**

- **`.env`** - Archivo encriptado (no editable directamente)
- **`.env.keys`** - Contiene la clave privada para desencriptar (⛔ NO SUBIR A GIT)

Para desencriptar automáticamente el `.env`, la aplicación usa `@dotenvx/dotenvx` que:

1. Lee la clave privada de `.env.keys`
2. Desencripta el contenido de `.env`
3. Carga las variables en `process.env`

Si necesitas agregar nuevas variables encriptadas, usa:

```bash
npx dotenvx set VARIABLE_NAME "valor"
```

### 3. Ejecutar el proyecto

```bash
npm start
```

El servidor se iniciará en `http://localhost:3000`

## 📝 Endpoints disponibles

| Método | Endpoint     | Descripción             |
| ------ | ------------ | ----------------------- |
| GET    | `/`          | Información de la API   |
| GET    | `/notas`     | Obtener todas las notas |
| GET    | `/notas/:id` | Obtener una nota por ID |
| POST   | `/notas`     | Crear una nueva nota    |
| PUT    | `/notas/:id` | Actualizar una nota     |
| DELETE | `/notas/:id` | Eliminar una nota       |

## 📤 Ejemplos de uso

### Crear una nota

```bash
curl -X POST http://localhost:3000/notas \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Mi nota","contenido":"Contenido de la nota"}'
```

### Obtener todas las notas

```bash
curl http://localhost:3000/notas
```

### Actualizar una nota

```bash
curl -X PUT http://localhost:3000/notas/1 \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Nota actualizada"}'
```

### Eliminar una nota

```bash
curl -X DELETE http://localhost:3000/notas/1
```

## 🔐 Manejo de Secretos y Variables de Entorno

Este proyecto demuestra las mejores prácticas de seguridad:

### ✅ QUÉ HACER:

- ✓ Usar `dotenv` para cargar variables de entorno
- ✓ Agregar `.env` al `.gitignore` (nunca subir secretos a Git)
- ✓ Crear un `.env.example` con la estructura de variables
- ✓ Usar variables de entorno para: puertos, claves secretas, credenciales, etc.
- ✓ Documentar qué variables se necesitan en el `.env.example`

### ❌ QUÉ NO HACER:

- ✗ Hardcodear valores sensibles en el código
- ✗ Subir el archivo `.env` a Git
- ✗ Compartir valores reales en repositorios públicos
- ✗ Almacenar contraseñas en comentarios

## � Archivos importantes

### `.env` (⚠️ NO subir a Git)

```
NODE_ENV=development
PORT=3000
DB_PASSWORD=miContraseña123
JWT_SECRET=mi_clave_secreta
```

### `.env.example` (✅ Se sube a Git)

```
NODE_ENV=development
PORT=3000
DB_PASSWORD=tu_contraseña
JWT_SECRET=tu_clave_secreta
```

### `.gitignore`

Evita que se suban archivos sensibles:

```
.env
.env.local
node_modules/
```

## 💾 Dependencias

- **express**: Framework web minimalista
- **dotenv**: Carga variables de entorno desde archivos

## 📚 Recursos

- [dotenv en npm](https://www.npmjs.com/package/dotenv)
- [Express.js](https://expressjs.com/)
- [12factor.net - Config](https://12factor.net/config)

---

Creado el 5 de mayo de 2026 ✨

# Prueba_Secretos
