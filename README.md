# Buggy Cars - Proyecto de Pruebas Automatizadas con Playwright

Este proyecto contiene pruebas automatizadas para la aplicación we## 🔧 Configuración

### Variables de Entorno

Este proyecto utiliza variables de entorno para manejar credenciales de forma segura. **Nunca hardcodees credenciales en el código fuente.**

#### Configuración inicial:

1. **Copia el archivo de ejemplo:**
   ```bash
   cp .env.example .env
   ```

2. **Edita el archivo `.env`** con tus credenciales reales:
   ```env
   # Credenciales para pruebas en Buggy Cars
   BUGGY_USERNAME=tu_usuario
   BUGGY_PASSWORD=tu_contraseña
   BUGGY_BASE_URL=https://buggy.justtestit.org
   ```

#### Variables disponibles:
- **`BUGGY_USERNAME`**: Usuario para las pruebas de login
- **`BUGGY_PASSWORD`**: Contraseña para las pruebas de login
- **`BUGGY_BASE_URL`**: URL base de la aplicación (opcional)

#### ⚠️ Seguridad:
- ✅ El archivo `.env` está incluido en `.gitignore`
- ✅ Las credenciales no se suben al repositorio
- ✅ GitGuardian no detectará vulnerabilidades
- ✅ Usa `.env.example` para compartir la estructura

### Configuración de Playwright

### Navegadores configurados:Buggy Cars](https://buggy.justtestit.org/) utilizando Playwright.

## 👨‍💻 Autor

**Carmelo Mayén**

## 🚀 Creación del Proyecto desde Cero

Sigue estos pasos para crear un proyecto de pruebas con Playwright desde cero:

### Paso 1: Inicializar el proyecto de Node.js
```bash
npm init -y
```

### Paso 2: Instalar Playwright como dependencia de desarrollo
```bash
npm i -D @playwright/test
```

### Paso 2.1: Instalar dotenv para manejo de variables de entorno
```bash
npm i -D dotenv
```

### Paso 3: Descargar los navegadores necesarios
```bash
npx playwright install
```

### Paso 4: Crear archivo de configuración (Opcional - Automático)

Playwright puede generar automáticamente el archivo de configuración ejecutando:
```bash
npx playwright init
```

Este comando:
- ✅ Crea el archivo `playwright.config.ts` con configuración básica
- ✅ Crea la carpeta `tests/` con un ejemplo
- ✅ Configura los proyectos para Chromium, Firefox y Safari
- ✅ Instala navegadores si no están instalados

**Alternativa manual:** Si prefieres crear la configuración manualmente, crea el archivo `playwright.config.ts` con la configuración personalizada para tu proyecto.

## 📦 Dependencias del Proyecto

Este proyecto utiliza las siguientes dependencias principales:

### Dependencias de desarrollo:
```json
{
  "@playwright/test": "^1.55.1",    // Framework de pruebas automatizadas
  "@types/node": "^24.6.2",         // Tipos de TypeScript para Node.js  
  "dotenv": "^17.2.3"               // Manejo de variables de entorno
}
```

### Instalación completa:
```bash
# Todas las dependencias de una vez
npm i -D @playwright/test @types/node dotenv

# O seguir los pasos individuales mencionados arriba
```

## 📁 Estructura del Proyecto

```
buggyPlay/
├── package.json              # Dependencias y scripts
├── playwright.config.ts      # Configuración de Playwright
├── .env                      # Variables de entorno (NO se sube a Git)
├── .env.example              # Ejemplo de configuración de variables
├── .gitignore                # Archivos excluidos de Git
├── test/                     # Carpeta de pruebas
│   ├── login.spec.ts         # Pruebas de login/logout
│   └── registro.spec.ts      # Pruebas de registro de usuarios
├── test-results/             # Resultados de pruebas fallidas
└── playwright-report/        # Reportes HTML de las pruebas
```

## 🧪 Pruebas Incluidas

### `login.spec.ts`
- Prueba de login exitoso en Buggy Cars
- Validación de elementos de la interfaz después del login
- Proceso de logout

### `registro.spec.ts`
- Registro de nuevos usuarios
- Validación de campos obligatorios
- Manejo de errores de registro

## 🎯 Scripts Disponibles

### Ejecución básica de pruebas
```bash
# Ejecutar todas las pruebas (modo headless)
npm test

# Ejecutar todas las pruebas con interfaz gráfica visible
npm run test:headed

# Ejecutar pruebas en modo UI interactivo
npm run test:ui
```

### Ejecución de pruebas específicas
```bash
# Ejecutar solo pruebas de login
npm run test:login

# Ejecutar solo pruebas de login con interfaz visible
npm run test:login:headed

# Ejecutar solo pruebas de registro
npm run test:registro

# Ejecutar solo pruebas de registro con interfaz visible
npm run test:registro:headed
```

### Ejecución por navegador específico
```bash
# Ejecutar en Chromium únicamente
npm run test:chrome

# Ejecutar en Firefox únicamente
npm run test:firefox

# Ejecutar en Safari únicamente
npm run test:safari
```

### Combinaciones específicas (navegador + prueba)
```bash
# Login en navegadores específicos
npm run test:login:chrome
npm run test:login:firefox
npm run test:login:safari

# Registro en navegadores específicos
npm run test:registro:chrome
npm run test:registro:firefox
npm run test:registro:safari
```

## 📊 Reportes y Resultados

### Visualizar reportes HTML
Después de ejecutar las pruebas, puedes ver el reporte detallado:
```bash
npx playwright show-report
```

### Carpetas importantes:
- **`playwright-report/`**: Contiene reportes HTML detallados
- **`test-results/`**: Almacena capturas de pantalla y videos de pruebas fallidas

## 🛠️ Configuración

### Navegadores configurados:
- **Chromium** (Chrome/Edge)
- **Firefox**
- **WebKit** (Safari)

### Características habilitadas:
- ✅ Ejecución en paralelo
- ✅ Reintentos automáticos en CI
- ✅ Capturas de pantalla en fallos
- ✅ Trazas para debugging
- ✅ Reportes HTML

## 🔧 Personalización

Para modificar la configuración, edita el archivo `playwright.config.ts`:

```typescript
// Cambiar directorio de pruebas
testDir: './test',

// Configurar URL base
baseURL: 'https://buggy.justtestit.org',

// Habilitar grabación de videos
video: 'on-first-retry',

// Configurar timeouts
timeout: 30000,
```

## 📝 Notas de Desarrollo

### Configuración de Variables de Entorno:
Las credenciales se obtienen exclusivamente desde el archivo `.env` sin fallbacks de seguridad:
```typescript
const username = process.env.BUGGY_USERNAME;
const password = process.env.BUGGY_PASSWORD;
const baseUrl = process.env.BUGGY_BASE_URL || 'https://buggy.justtestit.org';

// Validación obligatoria de credenciales
if (!username || !password) {
    throw new Error('Las credenciales deben estar configuradas en .env');
}
```

**⚠️ Importante:** Las pruebas fallarán si no se configuran las variables de entorno, esto es intencional por seguridad.

### Credenciales de ejemplo (para .env):
```env
BUGGY_USERNAME=umg
BUGGY_PASSWORD=UmgSistemas*1
BUGGY_BASE_URL=https://buggy.justtestit.org
```

### Selectores importantes:
- Formulario de login: `input[name="login"]`, `input[name="password"]`
- Formulario de registro: `#username`, `#firstName`, `#lastName`
- Navegación: `span.nav-link`, `a[href="/register"]`

## 🚀 Comenzar a Probar

1. **Clona o inicializa el proyecto** siguiendo los pasos anteriores
2. **Instala las dependencias:**
   ```bash
   npm install
   ```
3. **Configura las variables de entorno:**
   ```bash
   cp .env.example .env
   # Edita .env con tus credenciales
   ```
4. **Ejecuta las pruebas:**
   ```bash
   npm test
   ```
5. **Revisa los reportes** en `playwright-report/index.html`
6. ¡Desarrolla nuevas pruebas según tus necesidades!

## 🔒 Notas de Seguridad

- **Credenciales protegidas**: Las credenciales se manejan exclusivamente a través de variables de entorno
- **Sin fallbacks**: No hay credenciales hardcodeadas como respaldo (falla seguro)
- **GitGuardian compatible**: No detectará vulnerabilidades en el código fuente
- **Archivo .env ignorado**: Las credenciales reales nunca se suben al repositorio
- **Ejemplo público**: Usa `.env.example` para mostrar la estructura sin exponer datos sensibles
- **Validación obligatoria**: Las pruebas fallan si no se configuran las credenciales (comportamiento deseado)

---

**Tip:** Usa `npm run test:ui` para modo interactivo y desarrollo de nuevas pruebas.