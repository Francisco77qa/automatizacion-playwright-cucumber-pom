# Playwright + Cucumber + TypeScript — Page Object Model

Framework de automatización E2E (BDD) con **Playwright**, **Cucumber (Gherkin)** y **TypeScript**, implementando el patrón **Page Object Model (POM)**.

Cubre flujos completos de [saucedemo.com](https://www.saucedemo.com): login, gestión del carrito y proceso de compra.

## Estructura del proyecto

```
playwright-cucumber-pom/
├── features/
│   ├── login.feature          # Escenarios de inicio de sesión
│   └── cart.feature           # Escenarios de carrito y checkout
├── src/
│   ├── pages/                 # Page Objects (POM)
│   │   ├── BasePage.ts        #   Acciones genéricas de Playwright (click, fill, getText…)
│   │   ├── LoginPage.ts       #   Pantalla de login
│   │   ├── ProductsPage.ts    #   Catálogo de productos + acceso al carrito
│   │   ├── CartPage.ts        #   Verificación de items y navegación al checkout
│   │   └── CheckoutPage.ts    #   Formulario de envío y confirmación de compra
│   ├── steps/                 # Step definitions (Gherkin → código)
│   │   ├── login.steps.ts
│   │   └── cart.steps.ts
│   └── support/               # Infraestructura de Cucumber
│       ├── world.ts           #   Contexto compartido entre steps de un escenario
│       └── hooks.ts           #   Before/After: browser, contexto y screenshots en fallos
├── scripts/
│   └── generate-report.js     # Genera reporte HTML enriquecido
├── .vscode/
│   └── settings.json          # Configuración de la extensión Cucumber para VSCode
├── cucumber.js                # Configuración de Cucumber (paths, formatos, etc.)
├── tsconfig.json
└── package.json
```

### Por qué esta organización

- **`pages/`** nunca importa `@cucumber/cucumber`: las Page Objects solo conocen Playwright, lo que las hace reutilizables con cualquier runner.
- **`BasePage`** centraliza las acciones de Playwright; cada página hija solo declara sus selectores y su lógica de negocio.
- **`steps/`** son delgados a propósito: orquestan llamadas a Page Objects. Si un selector se rompe, se arregla en `pages/`, no en los steps.
- **`world.ts`** tipa el contexto (`this.page`, `this.loginPage`, etc.) para tener autocompletado y chequeo de tipos en los steps.
- **`hooks.ts`** centraliza el ciclo de vida del browser y adjunta un screenshot automático al reporte cuando un escenario falla.

## Escenarios cubiertos

### `login.feature`
| Escenario | Tag |
|---|---|
| Login exitoso con credenciales válidas | `@smoke` |
| Login fallido con credenciales inválidas | — |
| Login con distintos usuarios inválidos o bloqueados (Outline) | `@regression` |

### `cart.feature`
| Escenario | Tag |
|---|---|
| Agregar un producto al carrito desde la página de productos | `@smoke` |
| Agregar múltiples productos al carrito | — |
| Ver los productos agregados en el carrito de compras | — |
| Completar el proceso de compra hasta la confirmación | `@smoke` |

## Instalación

```bash
npm install
# Los binarios de Playwright se instalan automáticamente via postinstall
```

## Ejecutar los tests

### Por script

```bash
npm test                           # todos los escenarios (Chromium headless)
npm run test:headed                # con navegador visible
npm run test:chrome                # en Chromium
npm run test:firefox               # en Firefox
npm run test:webkit                # en WebKit (motor de Safari)
npm run test:dry-run               # valida steps sin abrir el browser
```

### Por tag

```bash
npm run test:tags -- "@smoke"
npm run test:tags -- "@regression"
npm run test:tags -- "@smoke or @regression"
npm run test:tags -- "not @smoke"
```

### Por feature o escenario específico

```bash
# Un feature file completo
npx cucumber-js features/login.feature
npx cucumber-js features/cart.feature

# Un escenario puntual por número de línea
npx cucumber-js features/cart.feature:27
```

### Combinando navegador y visibilidad

```bash
# Firefox con navegador visible
cross-env BROWSER=firefox HEADLESS=false npx cucumber-js

# Solo @smoke en Firefox
cross-env BROWSER=firefox npm run test:tags -- "@smoke"
```

### Variables de entorno

| Variable | Valores | Default |
|---|---|---|
| `BROWSER` | `chromium` / `firefox` / `webkit` | `chromium` |
| `HEADLESS` | `true` / `false` | `true` |
| `BASE_URL` | URL del sitio bajo test | `https://www.saucedemo.com` |

## Reportes

Cada paso del test genera una captura de pantalla adjunta automáticamente en el reporte.
Abre siempre los reportes en el **navegador** (no en el IDE) para que las imágenes se rendericen correctamente.

### Reporte básico — `cucumber-report.html`

Se genera automáticamente al correr `npm test`, sin pasos adicionales.

```
reports/cucumber-report.html
```

Incluye el resultado de cada escenario y sus pasos con capturas embebidas en base64.

### Reporte visual — `cucumber-report-pretty.html`

Requiere ejecutar un paso extra tras los tests:

```bash
npm run report
```

```
reports/cucumber-report-pretty.html
```

Usa el tema Bootstrap con tabla de métricas, porcentaje de éxito por feature y las capturas integradas en cada paso. Es el reporte recomendado para compartir evidencias.

## Verificación de tipos

```bash
npm run typecheck
```

## Agregar un nuevo flujo

1. Escribe el escenario en un `.feature` dentro de `features/`.
2. Crea la Page Object en `src/pages/` extendiendo `BasePage`.
3. Agrégala como propiedad tipada en `src/support/world.ts`.
4. Crea el archivo de steps en `src/steps/` usando `this` (CustomWorld) para acceder a la Page Object.

## Extensión de VSCode recomendada

Instala **Cucumber** (`cucumber.cucumber-vscode`) para navegar con Ctrl+Click desde los pasos del `.feature` directamente a su step definition.
