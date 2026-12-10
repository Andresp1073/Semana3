# FASE 01 — Análisis del entorno, requisitos y planificación técnica

**Proyecto:** Protocolo web interactivo de gestión del tiempo y metas académicas
**Asignatura:** Técnicas de Aprendizaje Autónomo
**Programa:** Ingeniería en Inteligencia Artificial y Ciencia de Datos — Universidad del Cauca
**Proyecto integrador:** Sistema inteligente para analizar datos académicos de estudiantes
**Fecha del informe:** 10 de diciembre de 2026
**Estado de la fase:** Completada (solo análisis y planificación; sin implementación)

---

## 1. Objetivo de la fase

Inspeccionar el entorno de trabajo, verificar si existe un proyecto previo, analizar las herramientas y dependencias disponibles, y definir la arquitectura técnica, la estructura de carpetas, los componentes, las funcionalidades y los criterios de aceptación del producto. Esta fase **no incluye** la creación del proyecto React ni la implementación de ninguna sección.

---

## 2. Actividades realizadas

1. Inspección del directorio de trabajo `C:\Users\Andres\Desktop\IIACD\Semestre 1\FISH\Semana 3`.
2. Verificación de proyectos previos en el directorio y en carpetas hermanas (`Semana 1`, `Semana 2`), sin modificarlos.
3. Revisión de herramientas instaladas: Node.js, npm, pnpm, yarn y Git.
4. Verificación de conectividad con el registro público de npm.
5. Consulta de las versiones actuales de las dependencias candidatas (React, Vite, TypeScript, Lucide, tipos, ESLint).
6. Definición de la arquitectura, estructura de carpetas, modelo de datos, componentes y flujo de estado.
7. Elaboración del mapa de requisitos y de los criterios de aceptación por fase.
8. Registro de decisiones pendientes de información no disponible.

---

## 3. Inspección del entorno

### 3.1 Directorio de trabajo

- Ruta: `C:\Users\Andres\Desktop\IIACD\Semestre 1\FISH\Semana 3`
- Contenido inicial: **vacío** (0 elementos, incluidos archivos ocultos).
- ¿Proyecto previo en el directorio de trabajo?: **No**.
- ¿Repositorio Git?: **No** (confirmado por el entorno y por ausencia de `.git`).
- La ruta contiene espacios (`Semana 1`, `Semana 3`); se trabajará con rutas entre comillas. No es un impedimento para Vite/npm, pero se tendrá en cuenta en scripts.

### 3.2 Proyectos previos en carpetas hermanas (solo lectura)

| Carpeta | Contenido relevante | Uso en este proyecto |
|---|---|---|
| `..\Semana 1` | Infografía, presentación y recursos de la actividad inicial | Referencia conceptual, no se reutiliza código |
| `..\Semana 2` | Proyecto React de la guía de autorregulación (`guia-autorregulacion-academica`): React 18, Vite 6, TypeScript 5.6, Tailwind 3, lucide-react, LocalStorage | Referencia visual y de enfoque; **no se copia ni se modifica** |

**Decisión:** el nuevo producto se crea **desde cero** en `Semana 3`. No se sobrescribe ni se elimina ningún archivo existente. El proyecto de `Semana 2` corresponde a la guía de autorregulación anterior y el enunciado prohíbe presentar una nueva versión de esa guía; solo se transforman sus principios en este protocolo.

### 3.3 Herramientas verificadas

| Herramienta | Versión detectada | Estado |
|---|---|---|
| Node.js | v24.12.0 | Compatible con Vite 8 (requiere ≥ 20.19 o ≥ 22.12) |
| npm | 11.15.0 | Operativo |
| pnpm | disponible (ruta global) | Alternativa opcional |
| yarn | disponible (ruta global) | Alternativa opcional |
| Git | 2.52.0 (Windows) | Disponible; aún sin repositorio inicializado |
| Sistema operativo | Windows (win32) | Compatible con el flujo Vite + npm |
| Espacio libre en disco | ≈ 379.5 GB | Suficiente |
| Registro npm | `https://registry.npmjs.org/` responde (PONG ≈ 822 ms) | Instalación viable |

### 3.4 Versiones consultadas en el registro npm (10/12/2026)

| Paquete | Versión `latest` consultada | Decisión prevista |
|---|---|---|
| react / react-dom | 19.3.1 | Usar React 19 (estable) |
| vite | 8.4.2 | Usar Vite 8 |
| @vitejs/plugin-react | 6.3.1 | Usar con Vite 8 |
| typescript | 7.0.2 | **No usar inicialmente**; fijar TypeScript 5.9.3 por compatibilidad del ecosistema |
| @types/react | 19.3.3 | Usar |
| @types/react-dom | 19.3.0 | Usar |
| lucide-react | 1.89.0 | Usar (peer compatible con React 19) |
| eslint | 10.16.0 | Usar solo como verificación de calidad, con configuración compatible |
| typescript-eslint | 8.75.0 | Usar si la configuración es compatible con TS 5.9 |

> TypeScript 7 corresponde al compilador nativo, muy reciente. Para un proyecto académico se prioriza estabilidad y compatibilidad con editores y reglas de lint: se fijará `typescript@~5.9.3`. Si en FASE 2 la plantilla instala otra versión, se ajustará explícitamente.

---

## 4. Requisitos y restricciones (resumen operativo)

### 4.1 Obligatorio

- React + TypeScript + Vite.
- CSS moderno organizado (se usará **CSS Modules + tokens CSS**).
- Lucide React para iconografía.
- LocalStorage para persistencia de seguimiento.
- Siete secciones + portada con el contenido académico dado.
- Interactividad real: navegación, planificador, panel de metas, progreso, dificultades, autoevaluación, declaración de IA, enlaces, reinicio con confirmación.
- Diseño responsive, accesible, profesional y académico.
- Código limpio, componentes reutilizables, contenido separado de presentación.

### 4.2 Prohibido

- Servicios pagos, autenticación, base de datos externa, APIs externas para funcionalidades principales.
- Dependencias innecesarias.
- Datos ficticios, avances prellenados, evaluaciones o evidencias simuladas.
- Afirmar que el docente aprobó el cambio de formato de Genially a página web.
- Inventar integrantes, aportes o experiencias.

### 4.3 Restricciones de contenido

- El protocolo es **individual**; cualquier colaboración se plantea como principio, no como experiencia ocurrida.
- No se afirmará que las herramientas o la IA ya fueron utilizadas con evidencias inexistentes; se presentan como uso propuesto y se permiten registros reales posteriores.
- El progreso inicia en 0 y depende exclusivamente de acciones del usuario.

---

## 5. Decisiones técnicas

| N.º | Decisión | Justificación |
|---|---|---|
| D1 | Proyecto nuevo con Vite + React 19 + TypeScript 5.9 (strict) | Stack solicitado, actual y estable; TypeScript 5.9 evita riesgos del compilador nativo 7.0 recién publicado |
| D2 | Sin router (navegación por anclas + scroll spy) | Una sola página con ocho destinos (portada + 7 secciones); evita una dependencia y cumple navegación, sección activa y enlaces directos por hash |
| D3 | CSS Modules por componente + `tokens.css` global + `base.css` | Cumple "CSS moderno, preferiblemente CSS Modules"; separa identidad visual de estructura; no se usa Tailwind para diferenciarse de la guía anterior |
| D4 | Estado global con Context + `useReducer` | Estado único, tipado y predecible; evita librerías de estado externas |
| D5 | Persistencia versionada en LocalStorage (`protocolo.gestion.v1`) | Requisito explícito; versión permite migraciones futuras sin romper datos |
| D6 | Lectura defensiva de LocalStorage | JSON corrupto o datos inválidos se respaldan aparte y el estado vuelve vacío con aviso no bloqueante; nunca se inventan avances |
| D7 | Contenido académico tipado en `src/data/` | Separación contenido/presentación; evita texto duplicado y facilita revisión académica |
| D8 | Lucide React como única dependencia de iconografía | Requisito permitido; íconos consistentes y tree-shaking |
| D9 | Sin backend, sin auth, sin APIs externas | Restricciones del enunciado; todo funciona localmente |
| D10 | Sin Tailwind, sin librerías de UI, sin gestores de formularios | Mantener el proyecto sencillo y con dependencias mínimas |
| D11 | Barra de progreso calculada solo con tareas registradas | Evita métricas engañosas; el planificador semanal tiene su propio indicador 0/5 |
| D12 | Confirmación de reinicio mediante modal accesible | Requisito 13; evita pérdida accidental; foco atrapado y Escape |
| D13 | Idioma de interfaz y contenido: español (Colombia) | Contexto académico; fechas con `Intl` en `es-CO` |
| D14 | Sin datos iniciales en tareas, dificultades, evidencias ni autoevaluación | Cumple "no mostrar avances prellenados"; los estados vacíos son explícitos |
| D15 | Actividades del plan semanal fijas (5) marcables; tareas de metas libres | El plan semanal es una propuesta del protocolo; el panel de metas recibe registros reales del estudiante |
| D16 | Declaración de IA con estados iniciales "pendiente de revisión" | Honestidad académica: no se atribuye revisión al estudiante hasta que él la marque |
| D17 | Sin kit de pruebas automatizadas en la primera versión | Se prioriza simplicidad; verificación con TypeScript, ESLint, build y pruebas manuales guiadas. Se reevaluará en FASE 6 si aporta valor |
| D18 | No inicializar Git ni desplegar sin autorización | No fue solicitado; se evita tomar decisiones irreversibles o fuera de alcance |

### 5.1 Identidad visual propuesta (tokens)

| Token | Valor previsto | Uso |
|---|---|---|
| `--color-primary-900` | `#0B2545` | Azul oscuro principal (encabezados, navegación) |
| `--color-primary-700` | `#133C6B` | Azul secundario fuerte |
| `--color-primary-500` | `#1F5FA8` | Énfasis y enlaces |
| `--color-primary-100` | `#E8F0FA` | Fondos suaves de tarjetas |
| `--color-success-600` | `#1E7A46` | Tareas completadas |
| `--color-success-100` | `#E6F4EC` | Fondo de estados completados |
| `--color-neutral-900` | `#1F2933` | Texto principal |
| `--color-neutral-600` | `#52606D` | Texto secundario |
| `--color-neutral-200` | `#D9E2EC` | Bordes sutiles |
| `--color-neutral-50` | `#F7F9FC` | Fondo de página/secciones |
| `--color-surface` | `#FFFFFF` | Tarjetas |
| `--color-warning-600` | `#9A5B00` | Fechas vencidas / advertencias |
| `--radius-md` | `12px` | Bordes de tarjetas |
| `--shadow-sm` | `0 1px 3px rgba(11,37,69,.08)` | Elevación discreta |
| `--font-sans` | pila del sistema (`Segoe UI`, Roboto, etc.) | Sin fuentes externas ni peticiones de red |
| `--space-*` | escala 4/8/12/16/24/32/48/64 px | Espaciado amplio |

Tipografía del sistema para evitar dependencias externas y funcionar sin conexión. Contraste objetivo: AA (≥ 4.5:1 en texto normal).

### 5.2 Puntos de quiebre responsive

| Rango | Comportamiento |
|---|---|
| < 640 px (móvil) | Una columna, menú superior colapsado, tarjetas apiladas, controles de tamaño táctil |
| 640–1023 px (tableta) | Una o dos columnas según componente, menú colapsado |
| ≥ 1024 px (escritorio) | Contenedor centrado (máx. ~1120 px), navegación horizontal visible, grillas de 2–3 columnas |

---

## 6. Arquitectura propuesta

### 6.1 Estructura de carpetas objetivo

```text
Semana 3/
├─ docs/
│  ├─ reports/
│  │  └─ FASE_01_INFORME.md
│  └─ (informes de fases siguientes)
├─ public/
│  └─ favicon.svg
├─ src/
│  ├─ main.tsx
│  ├─ App.tsx
│  ├─ app/
│  │  ├─ AppShell.tsx
│  │  └─ navigation.ts
│  ├─ styles/
│  │  ├─ tokens.css
│  │  ├─ base.css
│  │  └─ utilities.css
│  ├─ data/
│  │  ├─ content.ts
│  │  ├─ weeklyPlan.ts
│  │  ├─ goalActivities.ts
│  │  ├─ tools.ts
│  │  ├─ selfAssessment.ts
│  │  └─ aiDeclaration.ts
│  ├─ features/
│  │  └─ tracking/
│  │     ├─ types.ts
│  │     ├─ initialState.ts
│  │     ├─ reducer.ts
│  │     ├─ selectors.ts
│  │     ├─ storage.ts
│  │     ├─ TrackingProvider.tsx
│  │     └─ useTracking.ts
│  ├─ hooks/
│  │  ├─ useActiveSection.ts
│  │  ├─ useMediaQuery.ts
│  │  └─ useDialog.ts
│  ├─ components/
│  │  ├─ layout/
│  │  │  ├─ Header.tsx / Header.module.css
│  │  │  ├─ MobileNav.tsx / MobileNav.module.css
│  │  │  ├─ Footer.tsx / Footer.module.css
│  │  │  ├─ SkipLink.tsx
│  │  │  └─ SectionNav.tsx
│  │  └─ ui/
│  │     ├─ Button.tsx
│  │     ├─ Card.tsx
│  │     ├─ Badge.tsx
│  │     ├─ ProgressBar.tsx
│  │     ├─ Accordion.tsx
│  │     ├─ Modal.tsx
│  │     ├─ FormField.tsx
│  │     ├─ EmptyState.tsx
│  │     ├─ SectionHeading.tsx
│  │     └─ CycleCard.tsx
│  └─ sections/
│     ├─ hero/HeroSection.tsx
│     ├─ time/TimeSection.tsx + WeeklyPlanner.tsx
│     ├─ goals/GoalsSection.tsx + TaskForm.tsx + TaskList.tsx + DifficultyPanel.tsx + ProgressSummary.tsx
│     ├─ collaboration/CollaborationSection.tsx
│     ├─ community/CommunitySection.tsx
│     ├─ tools/ToolsSection.tsx + ToolCard.tsx
│     ├─ ai/AiSection.tsx + AiDeclaration.tsx
│     └─ evaluation/EvaluationSection.tsx + SelfAssessment.tsx
├─ index.html
├─ package.json
├─ tsconfig.json
├─ tsconfig.app.json
├─ tsconfig.node.json
├─ vite.config.ts
├─ eslint.config.js
├─ .gitignore
└─ README.md
```

> La estructura puede simplificarse en FASE 2 si algún archivo resulta trivial, pero no se agregarán capas innecesarias.

### 6.2 Componentes principales y responsabilidad

| Componente | Responsabilidad |
|---|---|
| `AppShell` | Landmarks, header, main, footer, botón de reinicio, banner de estado de almacenamiento |
| `Header` / `MobileNav` | Navegación fija, sección activa, menú móvil accesible (`aria-expanded`, Escape, cierre al seleccionar) |
| `SectionHeading` | Jerarquía uniforme (número de sección, título, introducción) |
| `Card` / `Badge` | Contenedores y estados visuales reutilizables |
| `ProgressBar` | Progreso accesible (`role="progressbar"`, `aria-valuenow`, texto alterno) |
| `Accordion` | Información complementaria en S3/S4/S7 con `button` + `aria-expanded` |
| `Modal` | Confirmación de reinicio y diálogos; foco inicial, trampa de foco, Escape, retorno de foco |
| `WeeklyPlanner` | Cinco actividades del plan, casillas marcables, indicador 0/5, nota de ajustabilidad |
| `TaskForm` / `TaskList` | Alta de tareas, fecha límite, cambio de estado, eliminación, lista de pendientes |
| `ProgressSummary` | Porcentaje calculado, conteos por estado, mensaje de estado vacío |
| `DifficultyPanel` | Registro de dificultad + acción de mejora, listado y eliminación |
| `AiDeclaration` | Tabla de aportes de IA con estado declarado por el estudiante y nota libre |
| `SelfAssessment` | Cinco preguntas abiertas persistidas con guardado y confirmación visual |
| `CycleCard` | Representación visual del ciclo (Compartir→Interactuar→Retroalimentar→Mejorar; Planificar→Ejecutar→Evaluar→Mejorar) |
| `Footer` | Créditos académicos, nota de trabajo individual, reinicio |

### 6.3 Modelo de datos previsto (TypeScript)

```ts
type TaskStatus = "pending" | "in-progress" | "completed";

interface GoalTask {
  id: string;
  title: string;
  dueDate: string | null;      // ISO yyyy-mm-dd
  status: TaskStatus;
  createdAt: string;            // ISO
  completedAt: string | null;   // ISO
}

interface DifficultyEntry {
  id: string;
  difficulty: string;
  improvement: string;
  createdAt: string;
}

interface PlannerState {
  completedDays: DayId[];       // "lunes" | ... | "viernes"
  updatedAt: string | null;
}

interface ToolEvidence {
  url: string;                  // vacío hasta que el estudiante lo registre
  note: string;
  updatedAt: string | null;
}

type AiDeclarationStatus =
  | "pending-review"
  | "ai-supported"
  | "reviewed-adapted"
  | "own-work";

interface ProtocolStateV1 {
  schemaVersion: 1;
  planner: PlannerState;
  tasks: GoalTask[];
  difficulties: DifficultyEntry[];
  selfAssessment: Record<QuestionId, { answer: string; updatedAt: string | null }>;
  aiDeclaration: Record<AiItemId, { status: AiDeclarationStatus; note: string }>;
  toolEvidence: Record<ToolId, ToolEvidence>;
  updatedAt: string | null;
}
```

- Estado inicial: vacío y honesto (sin tareas, sin dificultades, sin respuestas, sin evidencias, planificador sin marcar).
- Acciones del reducer: `togglePlannerDay`, `addTask`, `updateTaskStatus`, `deleteTask`, `addDifficulty`, `deleteDifficulty`, `saveSelfAssessment`, `setAiDeclaration`, `saveToolEvidence`, `resetAll`.
- Selectores puros: conteo por estado, porcentaje, tareas pendientes ordenadas por fecha, progreso del planificador.
- Persistencia: escritura con debounce (≈250 ms), lectura al iniciar, validación estructural, respaldo de datos corruptos en `protocolo.gestion.v1.corrupt`, aviso de "almacenamiento no disponible" si `localStorage` falla.

### 6.4 Navegación y scroll spy

- Secciones con `id` estables: `inicio`, `tiempo`, `metas`, `colaboracion`, `comunidad`, `herramientas`, `ia`, `evaluacion`.
- `IntersectionObserver` con `rootMargin` para resaltar la sección visible y actualizar `aria-current="location"`.
- Enlaces por hash nativos; `scroll-behavior: smooth` respetando `prefers-reduced-motion`.
- `scroll-margin-top` para compensar el header fijo.

---

## 7. Contenido académico: organización prevista

| Archivo / componente | Contenido obligatorio cubierto |
|---|---|
| `HeroSection` | Título, subtítulo, contexto del programa, proyecto integrador, propósito y nota de trabajo individual |
| `TimeSection` + `WeeklyPlanner` | Técnica, justificación, aplicación, plan lunes–viernes con minutos, marcado de actividades, nota de horario ajustable |
| `GoalsSection` + panel | Meta SMART textual, tabla de actividades e indicadores, registro de tareas con fecha y estado, progreso, pendientes, dificultades y mejoras |
| `CollaborationSection` | Declaración individual, compromisos, protocolo para trabajos grupales (acordeones) |
| `CommunitySection` | Título "Aprender también significa compartir", párrafo, compromisos, ciclo visual Compartir→Interactuar→Retroalimentar→Mejorar |
| `ToolsSection` | Google Sheets, Miro y Visual Studio Code con función, enlace oficial y relación entre herramientas; campos de evidencia vacíos |
| `AiSection` + declaración | ChatGPT, propósito, aportes, validación, reflexión y declaración interactiva por contenido |
| `EvaluationSection` | Cinco preguntas de autoevaluación, ciclo Planificar→Ejecutar→Evaluar→Mejorar, coevaluación con cinco criterios, reflexión de cierre |

Las citas académicas se mantendrán fieles al enunciado; solo se ajustará redacción para claridad, sin inventar experiencias ni resultados.

---

## 8. Mapa de requisitos → implementación prevista

### 8.1 Funcionalidades interactivas (sección 6 del enunciado)

| # | Requisito | Implementación prevista | Fase |
|---|---|---|---|
| 1 | Navegación por las siete secciones | Header + anclas + portada | 3 |
| 2 | Menú adaptable | Horizontal en escritorio; menú colapsable en móvil/tableta | 3/5 |
| 3 | Indicador de sección activa | `IntersectionObserver` + `aria-current` | 3/5 |
| 4 | Tarjetas interactivas | Tarjetas de compromisos, herramientas, ciclos y acordeones | 3 |
| 5 | Acordeones o ventanas emergentes | Acordeón accesible en S3/S4; modal en reinicio | 4 |
| 6 | Planificador semanal marcable | `WeeklyPlanner` con 5 actividades y nota aclaratoria | 4 |
| 7 | Panel de seguimiento de metas | Alta de tareas, estados, fechas, pendientes | 4 |
| 8 | Barra de progreso | Selector de tareas completadas/total, actualización inmediata | 4 |
| 9 | Dificultades y mejoras | Formulario y listado persistente | 4 |
| 10 | Autoevaluación | Cinco preguntas con guardado local | 4 |
| 11 | Enlaces externos funcionales | Enlaces oficiales con `target="_blank"` y `rel="noreferrer"` | 3 |
| 12 | Declaración de IA | Tabla interactiva de aportes y estados | 4 |
| 13 | Reinicio con confirmación | Botón global + modal `alertdialog` | 4 |
| 14 | Persistencia local | LocalStorage versionado, defensivo | 4 |
| — | Lectura informativa ≈ 5 min | Contenido conciso, paneles opcionales | 3/5 |

### 8.2 Secciones obligatorias

| Sección | Estado en planificación |
|---|---|
| Portada (propósito y contexto) | Definida |
| 1. Organización del tiempo | Definida |
| 2. Gestión y seguimiento de metas | Definida |
| 3. Aprendizaje colaborativo | Definida |
| 4. Comunidad de aprendizaje | Definida |
| 5. Herramientas digitales | Definida |
| 6. Uso crítico de IA | Definida |
| 7. Evaluación y mejora continua | Definida |

### 8.3 Requisitos de calidad

| Requisito | Estrategia |
|---|---|
| Código limpio y componentes reutilizables | Separación `sections` / `components/ui` / `features` |
| Contenido separado de presentación | `src/data` tipado |
| Tipado adecuado | `strict`, sin `any`, tipos de dominio y uniones discriminadas |
| Accesibilidad | Landmarks, skip link, etiquetas, `fieldset`/`legend`, foco visible, teclado, `aria-live` para progreso |
| Contraste | Paleta AA verificada en FASE 5 |
| Responsive | Mobile-first; pruebas 360, 768, 1024, 1440 px |
| Sin errores de consola | Verificación en dev y build + revisión de advertencias React |
| Sin enlaces rotos | Verificación manual de los 3 enlaces oficiales |
| Sin datos ficticios | Estado inicial vacío; sin semillas |
| Sin texto de relleno | Contenido del enunciado únicamente |

---

## 9. Criterios de aceptación globales (validación final)

1. `npm install` y `npm run dev` funcionan sin pasos adicionales; `npm run build` y `npm run lint` terminan sin errores.
2. Existen portada + siete secciones completas, con todos los textos obligatorios y sin inventar experiencias.
3. La navegación resalta la sección activa y funciona con teclado y en móvil.
4. El planificador permite marcar/desmarcar las cinco actividades y refleja 0/5 al inicio.
5. El panel de metas permite crear, fechar, cambiar estado y eliminar tareas; el progreso inicia en 0 %, se calcula con tareas completadas y no existen datos precargados.
6. Las dificultades y acciones de mejora se registran y persisten.
7. Las cinco preguntas de autoevaluación se guardan y recuperan tras recargar.
8. La declaración de IA inicia en "pendiente de revisión" y permite declarar el estado real por contenido.
9. Los campos de evidencia de herramientas inician vacíos y aceptan enlaces reales.
10. Recargar la página conserva todos los registros; datos corruptos no rompen la aplicación.
11. El reinicio exige confirmación explícita, se puede cancelar y, al confirmar, deja todo vacío.
12. Sin errores en consola; enlaces externos válidos; sin desbordamiento horizontal entre 360 y 1440 px.
13. Cumplimiento AA básico: etiquetas, foco visible, contraste, navegación por teclado, `prefers-reduced-motion`.
14. La interfaz se lee en ≈ 5 minutos sin usar los paneles; el seguimiento queda disponible para uso prolongado.
15. No se afirma aprobación docente del cambio de formato; consta como verificación pendiente del estudiante.

---

## 10. Plan por fases (resumen)

| Fase | Alcance | Entregable principal | Verificación |
|---|---|---|---|
| 1 | Análisis y planificación | Este informe | Inspección de entorno y registro de decisiones |
| 2 | Estructura, arquitectura y componentes base | Proyecto Vite + React + TS, tokens, AppShell, UI base | `npm run build`, estructura revisada |
| 3 | Siete secciones y contenido | Portada y secciones 1–7 con datos tipados | Revisión de contenido obligatorio y navegación |
| 4 | Interactividad y persistencia | Planificador, panel de metas, autoevaluación, declaración IA, reinicio, LocalStorage | Pruebas funcionales y de recarga |
| 5 | Diseño, responsive y accesibilidad | Estilos finales, ajustes móviles, contraste y teclado | Matriz responsive + revisión a11y |
| 6 | Pruebas y correcciones | Lista de verificación completa, correcciones | Build/lint, consola, enlaces, casos límite |
| 7 | Documentación y entrega | README, informe final, instrucciones de ejecución | Revisión integral |

Cada fase termina con informe en `docs/reports/` y **detención obligatoria** hasta autorización explícita.

---

## 11. Pruebas y resultados de esta fase

| Verificación | Resultado |
|---|---|
| Conteo de elementos del directorio de trabajo | 0 (vacío) |
| Existencia de proyecto previo en `Semana 3` | No |
| Lectura de proyecto hermano `Semana 2` | Correcta; identificado como guía anterior, sin modificaciones |
| Versiones de Node/npm/Git | v24.12.0 / 11.15.0 / 2.52.0 |
| Conectividad npm | Correcta (PONG) |
| Disponibilidad de paquetes | Confirmada para React 19.3.1, Vite 8.4.2, plugin-react 6.3.1, TS 5.9.3, lucide-react 1.89.0 |
| Compatibilidad Node ↔ Vite 8 | Cumple (`^20.19.0 || >=22.12.0`) |
| Espacio en disco | Suficiente (≈ 379.5 GB libres) |
| Compilación/build | No aplica: no se ha creado el proyecto en esta fase |

---

## 12. Problemas encontrados y soluciones

| Problema / riesgo | Impacto | Solución prevista |
|---|---|---|
| TypeScript `latest` es 7.0.2 (compilador nativo reciente) | Posible incompatibilidad con lint/editor | Fijar TS `~5.9.3`; revisar en FASE 2 |
| Ruta con espacios | Comandos mal interpretados si no se citan | Usar comillas y el parámetro de directorio de trabajo en scripts |
| Proyecto hermano `Semana 2` con stack distinto (React 18/Tailwind) | Confusión o copia involuntaria | Proyecto independiente, sin Tailwind ni reutilización de código |
| LocalStorage puede fallar o contener datos corruptos | Pérdida de datos o bloqueo | Lectura defensiva, respaldo `.corrupt`, aviso y modo en memoria |
| Ausencia de datos de autor/curso | No se puede personalizar la portada | Omitir nombre personal; dejar constancia en pendientes y preguntar antes de FASE 3 |
| Formato alternativo a Genially no confirmado por el docente | Riesgo académico | No afirmar aprobación; advertir al estudiante que verifique antes de entregar |

No se identificaron problemas bloqueantes del entorno.

---

## 13. Archivos creados o modificados

| Archivo | Acción |
|---|---|
| `docs/reports/FASE_01_INFORME.md` | Creado (este informe) |

No se creó ni modificó ningún otro archivo. No se inicializó el proyecto ni el repositorio Git.

---

## 14. Pendientes

1. Autorización explícita del usuario para iniciar FASE 2.
2. Confirmar si se desea mostrar nombre del estudiante y datos del curso en portada/pie (no proporcionados; no se inventarán).
3. Confirmar preferencia de versiones: React 19 + Vite 8 (propuesto) o replicar React 18 + Vite 6 de `Semana 2`.
4. Confirmar si se desea repositorio Git y/o despliegue estático (no solicitado aún).
5. Verificación por parte del estudiante de la aceptación del formato web frente a Genially.
6. Definir en FASE 3 los enlaces/evidencias reales si el estudiante ya cuenta con ellos; de lo contrario, los campos permanecen vacíos.

---

## 15. Estado de cumplimiento de los requisitos (FASE 1)

| Requisito de la fase | Estado |
|---|---|
| Inspeccionar el directorio y detectar proyecto previo | Cumplido |
| No sobrescribir ni eliminar archivos existentes | Cumplido (no se tocó nada) |
| Analizar entorno, dependencias y herramientas | Cumplido |
| Definir arquitectura propuesta | Cumplido |
| Definir estructura de carpetas | Cumplido |
| Definir componentes principales | Cumplido |
| Definir funcionalidades | Cumplido |
| Definir criterios de aceptación | Cumplido |
| Señalar decisiones dependientes de información no disponible | Cumplido (sección 14) |
| No implementar fases posteriores | Cumplido |
| Generar informe obligatorio | Cumplido |

**Conclusión:** la FASE 1 está completa. El entorno es viable y la planificación cubre los requisitos académicos, técnicos y de calidad. No se avanzó en implementación.

---

## 16. Recomendación para la siguiente fase

Iniciar la FASE 2 únicamente con autorización explícita: crear el proyecto Vite + React + TypeScript en `Semana 3`, instalar dependencias mínimas (React, ReactDOM, Lucide; Vite, plugin-react, TypeScript 5.9, tipos y ESLint), configurar tokens/base CSS y construir los componentes base (`AppShell`, `Header`, `SectionHeading`, `Card`, `Button`, `Badge`, `ProgressBar`) sin cargar aún las siete secciones completas. Verificar con `npm run build` y `npm run lint`, documentar en `docs/reports/FASE_02_INFORME.md` y detenerse.

**Esperando autorización explícita para iniciar la FASE 2.**
