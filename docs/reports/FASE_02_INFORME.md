# FASE 02 — Estructura del proyecto, arquitectura y componentes base

**Proyecto:** Protocolo web interactivo de gestión del tiempo y metas académicas
**Asignatura:** FISH I – Técnicas de Aprendizaje Autónomo
**Programa:** Ingeniería en Inteligencia Artificial y Ciencia de Datos
**Universidad:** Universidad del Cauca
**Proyecto integrador:** Sistema inteligente para analizar datos académicos de estudiantes
**Fecha del informe:** 10 de diciembre de 2026
**Estado de la fase:** Completada

---

## 1. Objetivo de la fase

Crear la estructura técnica del proyecto y establecer los componentes base de la aplicación, preparando una arquitectura limpia, organizada y escalable para desarrollar posteriormente las siete secciones del protocolo. Esta fase no incluye el contenido académico completo ni las funcionalidades de seguimiento.

---

## 2. Actividades realizadas

1. Revisión del informe de FASE 1 y de las decisiones aprobadas.
2. Nueva inspección del directorio antes de crear archivos.
3. Creación del proyecto React 19 + Vite 8 + TypeScript 5.9 en el directorio actual, sin carpetas anidadas.
4. Instalación de dependencias mínimas y verificación de versiones.
5. Configuración de Vite, TypeScript, ESLint y `.gitignore`.
6. Implementación del sistema de estilos globales, tokens de diseño y CSS Modules.
7. Implementación de los componentes base: Header, Navigation, Hero, SectionContainer, Card, Button, ProgressIndicator y Footer.
8. Creación de los espacios provisionales de las siete secciones, con identificadores, resumen y estructura prevista.
9. Preparación de la navegación por anclas con desplazamiento suave y estado activo basado en hash.
10. Inicialización de Git local, creación del `.gitignore` y commit inicial.
11. Ejecución de typecheck, lint, build, servidor de desarrollo, preview y verificaciones de renderizado con Chrome headless.
12. Verificación de contraste WCAG AA y comportamiento responsive.

---

## 3. Arquitectura implementada

```text
Semana 3/
├─ .gitignore
├─ docs/
│  └─ reports/
│     ├─ FASE_01_INFORME.md
│     └─ FASE_02_INFORME.md
├─ public/
│  └─ favicon.svg
├─ src/
│  ├─ App.tsx
│  ├─ main.tsx
│  ├─ vite-env.d.ts
│  ├─ components/
│  │  ├─ layout/
│  │  │  ├─ Header.tsx
│  │  │  ├─ Header.module.css
│  │  │  ├─ Footer.tsx
│  │  │  └─ Footer.module.css
│  │  ├─ navigation/
│  │  │  ├─ Navigation.tsx
│  │  │  └─ Navigation.module.css
│  │  └─ ui/
│  │     ├─ Button.tsx / Button.module.css
│  │     ├─ Card.tsx / Card.module.css
│  │     ├─ ProgressIndicator.tsx / ProgressIndicator.module.css
│  │     └─ SectionContainer.tsx / SectionContainer.module.css
│  ├─ sections/
│  │  ├─ hero/
│  │  │  ├─ Hero.tsx
│  │  │  └─ Hero.module.css
│  │  ├─ PlaceholderSection.tsx
│  │  └─ PlaceholderSection.module.css
│  ├─ data/
│  │  ├─ site.ts
│  │  └─ sections.ts
│  ├─ hooks/
│  │  ├─ useHashNavigation.ts
│  │  ├─ useScrolled.ts
│  │  └─ useBodyScrollLock.ts
│  ├─ styles/
│  │  ├─ tokens.css
│  │  ├─ base.css
│  │  └─ utilities.css
│  ├─ types/
│  │  ├─ navigation.ts
│  │  └─ content.ts
│  └─ utils/
│     └─ classNames.ts
├─ index.html
├─ package.json
├─ package-lock.json
├─ tsconfig.json
├─ tsconfig.app.json
├─ tsconfig.node.json
├─ vite.config.ts
└─ eslint.config.js
```

Se respetó la estructura solicitada (`components/layout`, `components/navigation`, `components/ui`, `sections`, `data`, `hooks`, `styles`, `types`). Se añadieron dos apoyos justificados:

- `utils/classNames.ts`: utilidad mínima para componer clases sin agregar dependencias.
- `sections/PlaceholderSection.tsx`: componente reutilizable para los siete espacios provisionales, evitando duplicar siete archivos casi idénticos antes de la FASE 3.

No se creó un componente `Badge` separado porque el único uso actual es una etiqueta de estado local; se reevaluará si se reutiliza en fases posteriores. No se añadió router.

---

## 4. Dependencias instaladas y versiones

### 4.1 Dependencias de ejecución

| Paquete | Versión instalada |
|---|---|
| `react` | 19.3.1 |
| `react-dom` | 19.3.1 |
| `lucide-react` | 1.89.0 |

### 4.2 Dependencias de desarrollo

| Paquete | Versión instalada |
|---|---|
| `vite` | 8.4.2 |
| `@vitejs/plugin-react` | 6.3.1 |
| `typescript` | 5.9.3 (fijado con `~5.9.3`) |
| `@types/react` | 19.3.3 |
| `@types/react-dom` | 19.3.0 |
| `eslint` | 10.16.0 |
| `@eslint/js` | 10.0.1 |
| `typescript-eslint` | 8.75.0 |
| `eslint-plugin-react-hooks` | 7.1.1 |
| `eslint-plugin-react-refresh` | 0.5.8 |
| `globals` | 17.15.0 |

Resultado de `npm install`: **161 paquetes**, **0 vulnerabilidades**.

### 4.3 Scripts disponibles

| Script | Comando |
|---|---|
| `npm run dev` | Servidor de desarrollo Vite |
| `npm run build` | `tsc -b && vite build` |
| `npm run typecheck` | `tsc -b` |
| `npm run lint` | `eslint .` |
| `npm run preview` | Vista previa del build |

---

## 5. Archivos creados y modificados

Se crearon **42 archivos nuevos** para el proyecto (además del presente informe). No se modificó ni eliminó ningún documento previo; `docs/reports/FASE_01_INFORME.md` permanece intacto.

| Grupo | Archivos |
|---|---|
| Configuración raíz | `package.json`, `package-lock.json`, `.gitignore`, `index.html`, `vite.config.ts`, `eslint.config.js`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json` |
| Público | `public/favicon.svg` |
| Entrada | `src/main.tsx`, `src/App.tsx`, `src/vite-env.d.ts` |
| Estilos | `src/styles/tokens.css`, `src/styles/base.css`, `src/styles/utilities.css` |
| Tipos | `src/types/navigation.ts`, `src/types/content.ts` |
| Datos | `src/data/site.ts`, `src/data/sections.ts` |
| Utilidades | `src/utils/classNames.ts` |
| Hooks | `src/hooks/useHashNavigation.ts`, `src/hooks/useScrolled.ts`, `src/hooks/useBodyScrollLock.ts` |
| Layout | `Header.tsx/.module.css`, `Footer.tsx/.module.css` |
| Navegación | `Navigation.tsx/.module.css` |
| UI | `Button.tsx/.module.css`, `Card.tsx/.module.css`, `ProgressIndicator.tsx/.module.css`, `SectionContainer.tsx/.module.css` |
| Secciones | `sections/hero/Hero.tsx/.module.css`, `sections/PlaceholderSection.tsx/.module.css` |
| Documentación | `docs/reports/FASE_02_INFORME.md` |

---

## 6. Componentes implementados

| Componente | Estado | Responsabilidad |
|---|---|---|
| `Header` | Implementado | Identidad académica, navegación de escritorio, menú móvil accesible, sombra al desplazar |
| `Navigation` | Implementado | Lista de enlaces por anclas, variantes escritorio/móvil, estado activo con `aria-current="location"` |
| `Hero` | Implementado | Portada con título, subtítulo, propósito, contexto académico, proyecto integrador y acciones |
| `SectionContainer` | Implementado | Contenedor semántico de sección con número, título, descripción, tono alterno y `aria-labelledby` |
| `Card` | Implementado | Tarjeta reutilizable con tonos `default`, `muted` y `accent`, borde sutil y elevación opcional |
| `Button` | Implementado | Botón/enlace tipado con variantes `primary`, `secondary`, `ghost`, tamaños y ancho completo |
| `ProgressIndicator` | Implementado | Barra accesible (`role="progressbar"`) preparada para progreso real; inicia en 0 % |
| `Footer` | Implementado | Contexto académico, proyecto integrador, modalidad individual y enlace de retorno |
| `PlaceholderSection` | Implementado | Estructura provisional de las siete secciones con enfoque, contenidos previstos y aviso honesto |

### 6.1 Siete espacios preparados

| # | Sección | `id` | Estado |
|---|---|---|---|
| 1 | Organización del tiempo | `tiempo` | Estructura provisional |
| 2 | Gestión y seguimiento de metas | `metas` | Estructura provisional |
| 3 | Aprendizaje colaborativo y trabajo académico | `colaboracion` | Estructura provisional |
| 4 | Comunidad de aprendizaje | `comunidad` | Estructura provisional |
| 5 | Herramientas digitales | `herramientas` | Estructura provisional |
| 6 | Uso crítico y responsable de IA | `ia` | Estructura provisional |
| 7 | Evaluación, coevaluación y mejora continua | `evaluacion` | Estructura provisional |

La portada se implementó como `Hero` con `id="inicio"`. Cada sección muestra la etiqueta **“Contenido provisional”** y un aviso de que el desarrollo completo llegará en fases posteriores. No se presentan avances, integrantes, evidencias ni evaluaciones ficticias.

### 6.2 Interacción base incluida

- Navegación por anclas con desplazamiento suave.
- Sección activa según el hash, incluyendo carga directa con `#seccion`.
- Menú móvil con `aria-expanded`, `aria-controls`, cierre con Escape, retorno de foco y bloqueo del scroll.
- Cierre automático del menú al navegar o al pasar a escritorio.
- Indicadores de progreso en 0 (planificador 0/5 y avance de metas 0 %), sin datos precargados.
- Botones y tarjetas con estados de foco visibles.

---

## 7. Decisiones técnicas

| N.º | Decisión | Motivo |
|---|---|---|
| 1 | React 19.3.1, Vite 8.4.2 y TypeScript 5.9.3 | Decisiones aprobadas; TypeScript 5.9 evita riesgos del compilador nativo 7.0 |
| 2 | CSS Modules + `tokens.css` + `base.css` + `utilities.css` | Identidad visual centralizada y estilos encapsulados sin Tailwind |
| 3 | Sin router | Página única con anclas; evita dependencia innecesaria |
| 4 | Estado activo por hash (`useHashNavigation`) | Base funcional ya operativa; la arquitectura queda preparada para sustituirlo por scroll spy en FASE 3/5 |
| 5 | Contenido en `src/data/site.ts` y `src/data/sections.ts` | Separación contenido/presentación y futura revisión académica centralizada |
| 6 | Iconos Lucide importados por componente | Tree-shaking y configuración mínima, sin proveedor global |
| 7 | Tipografía del sistema | Sin peticiones externas, carga inmediata y funcionamiento sin conexión |
| 8 | Breakpoint de navegación en 1120 px | Ocho destinos caben en escritorio; tablet y móvil usan menú desplegable |
| 9 | Breakpoints de contenido en 980/900/860/560/520 px | Adaptación progresiva sin desbordamiento |
| 10 | Progreso en 0 y estados vacíos explícitos | Cumplimiento estricto de “sin avances prellenados” |
| 11 | Sin LocalStorage todavía | Corresponde a la FASE 4; en esta fase solo se dejó preparada la UI |
| 12 | Sin scroll spy todavía | Solicitado explícitamente para una fase posterior; los `id` y `aria-current` ya están listos |
| 13 | Git local con rama `master` y commit inicial | Control de versiones solicitado; sin remotos ni despliegue |

### 7.1 Tokens principales

- Azul oscuro: `#0B2545`; azules secundarios `#1F5FA8`, `#133C6B`, `#E8F0FA`.
- Verde de completado: `#1E7A46`.
- Grises neutros: `#1F2933`, `#52606D`, `#D9E2EC`, `#F7F9FC`.
- Radios de 8–24 px, sombras sutiles y escala de espaciado de 4–64 px.
- Tipografía del sistema con escala fluida para el título principal (`clamp`).

### 7.2 Navegación preparada para scroll spy

`useHashNavigation` ya actualiza el enlace activo con `hashchange` y aplica `aria-current="location"`. En FASE 3/5 se podrá reemplazar su implementación por un `IntersectionObserver` sin cambiar los componentes ni los identificadores de sección.

---

## 8. Git

| Aspecto | Resultado |
|---|---|
| Repositorio | Inicializado localmente en `Semana 3` |
| Rama | `master` |
| `.gitignore` | Incluye `node_modules/`, `dist/`, registros, entorno, editores y archivos del sistema |
| Archivos ignorados verificados | `node_modules` y `dist` |
| Commit inicial | `dc36c5098188b902d2a098b8c9768be460717e6c` |
| Mensaje | `chore: estructura base del protocolo con React, Vite y TypeScript` |
| Contenido | 43 archivos (42 del proyecto + informe de FASE 1) |
| Remotos | Ninguno; no se subió nada |
| Despliegue | No realizado |

Git mostró advertencias de conversión de fin de línea (LF → CRLF) propias de Windows; no afectan el funcionamiento. El presente informe se registra en un commit de documentación posterior.

No se incluyeron datos personales, credenciales ni información inventada.

---

## 9. Pruebas ejecutadas y resultados

### 9.1 Instalación y verificación estática

| Prueba | Comando | Resultado |
|---|---|---|
| Instalación | `npm install` | 161 paquetes, 0 vulnerabilidades |
| TypeScript | `npm run typecheck` | Exit 0, sin errores |
| ESLint | `npm run lint` | Exit 0, sin advertencias ni errores |
| Build | `npm run build` | Exit 0; 2238 módulos; CSS 17.50 kB (4.39 kB gzip); JS 245.36 kB (77.34 kB gzip) |

### 9.2 Servidor de desarrollo

| Prueba | Resultado |
|---|---|
| Arranque | Vite 8.4.2 listo en 421 ms |
| `GET http://localhost:5173/` | 200 |
| Título presente | Sí: “Protocolo de gestión del tiempo y metas \| FISH I” |
| Contenedor raíz | `<div id="root">` presente |
| `GET /src/main.tsx` | 200 |
| Errores en stderr | Ninguno |

### 9.3 Vista previa del build

| Prueba | Resultado |
|---|---|
| `GET http://localhost:4173/` | 200 |
| JS de producción | 200, 245 361 bytes |
| CSS de producción | 200, 17 501 bytes |
| Título | Correcto |

### 9.4 Verificación de renderizado con Chrome headless (CDP)

Se ejecutó la aplicación en Chrome headless y se consultó el DOM y los estilos computados.

| Verificación | Resultado |
|---|---|
| Secciones renderizadas | 8 (`inicio` + 7 secciones), en el orden correcto |
| Enlaces de navegación | 8 etiquetas correctas |
| Sección activa inicial | “Inicio” |
| Indicadores de progreso | 0/5 y 0/100, con etiquetas accesibles |
| Enlace “Saltar al contenido” | Presente (`#contenido`) |
| Footer | Presente, con contexto académico |
| Afirmaciones indebidas | Ninguna detectada (sin integrantes ficticios ni aprobación docente) |
| Errores de consola | 0 |

#### Responsive

| Ancho | Desbordamiento horizontal | Menú móvil | Navegación de escritorio |
|---|---|---|---|
| 360 px | 0 | Visible | Oculta |
| 768 px | 0 | Visible | Oculta |
| 1024 px | 0 | Visible | Oculta |
| 1280 px | 0 | Oculta | Visible |
| 1440 px | 0 | Oculta | Visible |

Estilos computados verificados:

- 1440 px: portada en dos columnas (544 px + 464 px), tarjetas de sección en dos columnas, tres destacados, footer en tres columnas, título de 57.6 px, header de 77 px.
- 390 px: portada, tarjetas, destacados y footer en una columna; acciones en columna; título de 36.8 px; menú móvil visible.

#### Menú móvil

| Estado | Resultado |
|---|---|
| Cerrado inicial | `aria-expanded="false"`, etiqueta “Abrir menú de navegación” |
| Abierto | `aria-expanded="true"`, panel presente, 8 enlaces, `body` con scroll bloqueado |
| Escape | Panel cerrado, `aria-expanded="false"`, scroll restaurado, foco devuelto al botón |

#### Navegación por hash

| Verificación | Resultado |
|---|---|
| Navegar a `#metas` | Enlace “Metas” activo con `aria-current="location"` |
| Desplazamiento | `scrollY = 2528`, destino visible bajo el header |
| Desbordamiento | 0 |

### 9.5 Contraste WCAG

| Combinación | Contraste | Resultado |
|---|---|---|
| Texto principal sobre blanco | 14.76:1 | AA |
| Texto secundario sobre blanco | 6.46:1 | AA |
| Texto secundario sobre gris claro | 6.12:1 | AA |
| Navegación sobre blanco | 8.64:1 | AA |
| Enlace activo sobre azul claro | 13.39:1 | AA |
| Enlace primario sobre blanco | 6.44:1 | AA |
| Etiqueta “Contenido provisional” | 4.93:1 | AA |
| Blanco sobre azul oscuro | 15.39:1 | AA |
| Texto del footer | 8.94:1 – 10.89:1 | AA |

### 9.6 Limitación de la verificación visual

Se generaron capturas con Chrome headless en tamaño escritorio y móvil. **El asistente no pudo interpretar las imágenes** porque el modelo utilizado no admite entrada de imágenes. Por tanto:

- No se afirma una revisión estética visual basada en las capturas.
- La validación se realizó mediante DOM, estilos computados, contraste, responsive, consola y revisión del código CSS.
- Se recomienda una revisión visual humana antes de la entrega final.

---

## 10. Problemas encontrados y soluciones

| Problema | Solución aplicada |
|---|---|
| El modelo no puede leer capturas de pantalla | Verificación cuantitativa por CDP (DOM, estilos computados, responsive, consola) y revisión del CSS; revisión visual humana pendiente |
| TypeScript `latest` es 7.0.2 (compilador nativo reciente) | Se fijó `~5.9.3`, compatible con el ecosistema actual |
| ESLint 10 y plugins recientes | Se verificaron peers y la configuración flat; lint ejecutado sin errores |
| Advertencias LF/CRLF de Git en Windows | Sin impacto funcional; se documentan |
| Ocho enlaces no caben en tablet | Menú desplegable por debajo de 1120 px |
| Riesgo de mostrar avances falsos | Progreso en 0, sin tareas ni evidencias precargadas, etiquetas de contenido provisional |
| No había nombre del estudiante | No se inventó; la portada usa contexto académico genérico |

No quedaron problemas bloqueantes.

---

## 11. Requisitos cumplidos y pendientes

### 11.1 Cumplidos en esta fase

| Requisito de FASE 2 | Estado |
|---|---|
| Estructura `components/layout`, `navigation`, `ui`, `sections`, `data`, `hooks`, `styles`, `types` | Cumplido |
| `App.tsx`, `main.tsx`, `index.html` | Cumplido |
| Configuración de Vite, TypeScript, `package.json` | Cumplido |
| Estilos globales, tokens y CSS Modules | Cumplido |
| Configuración de iconografía (Lucide) | Cumplido |
| Header, Navigation, Hero, SectionContainer, Card, Button, ProgressIndicator, Footer | Cumplido |
| Espacios de las siete secciones con contenido provisional identificado | Cumplido |
| Identidad visual base (blanco, azul, verde, gris, bordes, espaciado, responsive) | Cumplido; revisión visual humana pendiente |
| Navegación por identificadores y desplazamiento suave | Cumplido |
| Arquitectura preparada para scroll spy | Cumplido (hash activo; scroll spy pendiente) |
| Sin router | Cumplido |
| Git local, `.gitignore` y commit inicial documentado | Cumplido |
| Dependencias instaladas | Cumplido |
| Servidor de desarrollo verificado | Cumplido |
| Build, typecheck y lint | Cumplido |
| Navegación base y revisión responsive | Cumplido |
| No desarrollar panel completo, LocalStorage, autoevaluación, gráficas ni contenido final | Cumplido |
| No desplegar | Cumplido |
| Informe de fase | Cumplido |

### 11.2 Pendientes para fases posteriores

- FASE 3: contenido académico completo de las siete secciones, enlaces oficiales, ciclos visuales, acordeones, meta SMART, actividades e indicadores y scroll spy.
- FASE 4: panel de metas, planificador marcable, persistencia en LocalStorage, dificultades, autoevaluación, declaración de IA, reinicio con confirmación.
- FASE 5: pulido visual final, revisión responsive completa y auditoría de accesibilidad.
- FASE 6: pruebas integrales, corrección de defectos y validación final.
- FASE 7: README, documentación de entrega y verificación del formato con el docente.
- Revisión visual humana de la interfaz.
- Posible despliegue estático futuro (no autorizado aún).

---

## 12. Recomendación para la FASE 3

Iniciar el desarrollo del contenido académico de las siete secciones respetando la estructura creada:

1. Reemplazar cada `PlaceholderSection` por secciones reales (`TimeSection`, `GoalsSection`, `CollaborationSection`, `CommunitySection`, `ToolsSection`, `AiSection`, `EvaluationSection`).
2. Mover los textos completos y metadatos a `src/data`, manteniendo la separación contenido/presentación.
3. Implementar los componentes de contenido previstos: acordeones, tarjetas de ciclo, tabla de actividades e indicadores, enlaces externos oficiales y bloques de reflexión.
4. Incorporar la meta SMART y las cinco preguntas de autoevaluación (aún sin persistencia).
5. Añadir el scroll spy con `IntersectionObserver` o dejarlo para FASE 5, manteniendo el estado activo actual como respaldo.
6. No adelantar el panel funcional de metas, el LocalStorage ni las evaluaciones simuladas; esos elementos pertenecen a FASE 4.
7. Verificar nuevamente typecheck, lint, build y navegación, y generar `docs/reports/FASE_03_INFORME.md`.

---

## 13. Conclusión

La FASE 2 queda completada: el proyecto compila, pasa las verificaciones estáticas, arranca en desarrollo y producción, es responsive sin desbordamientos, mantiene contraste AA en los pares revisados y no registra errores de consola. La interfaz ya tiene identidad visual y estructura profesional; el contenido y las funcionalidades restantes corresponden a las fases siguientes.

**Detención obligatoria:** no se inicia la FASE 3 sin autorización explícita del usuario.
