# Buggy Cars - Proyecto de Pruebas Automatizadas con Playwright

Este proyecto contiene pruebas automatizadas para la aplicación web [Buggy Cars](https://buggy.justtestit.org/) utilizando Playwright.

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

## 📁 Estructura del Proyecto

```
buggyPlay/
├── package.json              # Dependencias y scripts
├── playwright.config.ts      # Configuración de Playwright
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

### Credenciales de prueba utilizadas:
- **Usuario:** `umg`
- **Contraseña:** `UmgSistemas*1`

### Selectores importantes:
- Formulario de login: `input[name="login"]`, `input[name="password"]`
- Formulario de registro: `#username`, `#firstName`, `#lastName`
- Navegación: `span.nav-link`, `a[href="/register"]`

## 🚀 Comenzar a Probar

1. Clona o inicializa el proyecto siguiendo los pasos anteriores
2. Ejecuta `npm test` para correr todas las pruebas
3. Revisa los reportes en `playwright-report/index.html`
4. ¡Desarrolla nuevas pruebas según tus necesidades!

---

**Tip:** Usa `npm run test:ui` para modo interactivo y desarrollo de nuevas pruebas.