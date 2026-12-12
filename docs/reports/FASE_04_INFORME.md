# FASE 04 — Seguimiento interactivo y persistencia local

**Proyecto:** Protocolo web interactivo de gestión del tiempo y metas académicas
**Asignatura:** FISH I – Técnicas de Aprendizaje Autónomo
**Programa:** Ingeniería en Inteligencia Artificial y Ciencia de Datos
**Universidad:** Universidad del Cauca
**Proyecto integrador:** Sistema inteligente para analizar datos académicos de estudiantes
**Fecha del informe:** 11 de diciembre de 2026
**Estado de la fase:** Completada; cambios locales pendientes de commit

---

## 1. Objetivo de la fase

Incorporar seguimiento interactivo al protocolo sin convertirlo en una plataforma con backend. El estudiante debe poder marcar el plan semanal, registrar sesiones de estudio, anotar dificultades, responder la autoevaluación y reiniciar sus datos personales. Toda la información se conserva únicamente en el navegador mediante LocalStorage, inicia en cero y no genera avances, evidencias ni evaluaciones ficticias.

La fase también reorganiza la navegación para mostrar una sola sección activa a la vez, manteniendo un único `h1` visible y conservando el estado global al cambiar de sección.

---

## 2. Actividades realizadas

1. Revisión del informe de FASE 3 y de los requisitos de seguimiento pendientes.
2. Inspección de los datos académicos existentes en `src/data/time.ts`, `src/data/goals.ts` y `src/data/evaluation.ts`.
3. Definición de los tipos de seguimiento en `src/types/tracking.ts`.
4. Implementación de utilidades de fecha en `src/utils/date.ts`, con semana iniciada en lunes y formatos `es-CO`.
5. Implementación de la capa de persistencia en `src/state/protocolStorage.ts`.
6. Implementación del proveedor global y del contexto en `src/state/ProtocolDataProvider.tsx` y `src/state/protocolContext.ts`.
7. Creación del planificador semanal marcable.
8. Creación del registro de sesiones con validación, contador semanal `n/5`, historial y eliminación con confirmación.
9. Creación del registro de dificultades con alta, edición, cambio de estado, resumen y eliminación.
10. Creación de la autoevaluación editable de cinco preguntas, con guardado, contador de respuestas y marca de cambios sin guardar.
11. Creación del reinicio de seguimiento con confirmación explícita y retorno de foco.
12. Creación del aviso de almacenamiento para errores, datos reparados o datos corruptos.
13. Integración de los componentes en las secciones `#tiempo`, `#metas` y `#evaluacion`.
14. Ajuste de `App.tsx` para renderizar solo la sección activa y mantener un `h1` por vista.
15. Ajuste de `SectionContainer` para usar `h1` en la sección activa y un `h2` oculto que preserve la jerarquía del contenido.
16. Ajuste de `Cycle` con container queries para adaptarse al ancho real de su tarjeta.
17. Ampliación de la autoevaluación a una cuadrícula de dos columnas en escritorio, manteniendo una columna en pantallas estrechas.
18. Eliminación de estilos de pregunta duplicados en `EvaluationSection.module.css`.
19. Verificación de typecheck, lint y build.
20. Verificación funcional y de persistencia con Chrome headless mediante CDP.
21. Verificación responsive y de accesibilidad básica en 320, 390, 768, 1024 y 1440 px.
22. Creación del presente informe.

---

## 3. Funcionalidades implementadas

### 3.1 Planificador semanal (`#tiempo`)

- Cinco actividades de lunes a viernes, tomadas de `weeklyPlan`.
- Cada actividad tiene un botón con `aria-pressed` para marcarla o desmarcarla.
- El texto del botón cambia entre “Marcar” y “Realizada”.
- El nombre accesible indica la acción y la actividad concreta.
- Barra de progreso con máximo 5 y etiqueta “Actividades semanales completadas”.
- Indicador textual del rango de la semana actual.
- Estado inicial en cero, sin marcas precargadas.
- Las marcas no modifican la tabla académica ni el contenido del plan.
- El avance se guarda en el navegador y se conserva al recargar.

### 3.2 Registro de sesiones y avance de la meta SMART (`#metas`)

- Formulario con fecha y nota de cierre.
- Fecha inicial: día actual.
- Rechazo de fechas inválidas.
- Rechazo de fechas futuras.
- Rechazo de notas vacías.
- Límite de 800 caracteres para la nota, con contador visible.
- Cálculo semanal basado en las fechas reales de las sesiones, no en intenciones.
- Texto visible `n/5` para el avance semanal.
- Barra de progreso con máximo 5; si hay más de cinco sesiones, la barra permanece llena y el texto conserva el conteo real.
- Total histórico de sesiones.
- Historial ordenado de la fecha más reciente a la más antigua.
- Se muestran los ocho registros más recientes; el resto permanece almacenado.
- Eliminación con confirmación inline.
- Estado vacío explícito: el contador permanece en cero hasta registrar la primera sesión.

### 3.3 Autoevaluación (`#evaluacion`)

- Cinco preguntas de cierre tomadas de `selfAssessmentQuestions`:
  1. ¿Qué actividades completé?
  2. ¿Qué dificultades encontré?
  3. ¿Cómo resolví o avancé?
  4. ¿Qué aprendizaje obtuve?
  5. ¿Qué debo ajustar la próxima semana?
- Cada pregunta tiene propósito, número y área de texto.
- Límite de 4000 caracteres por respuesta.
- Contador de preguntas respondidas.
- Indicador “Cambios sin guardar” cuando el contenido difiere de lo persistido.
- Guardado explícito mediante “Guardar autoevaluación”.
- Mensaje de confirmación con `role="status"`.
- Fecha de última actualización.
- Las respuestas se conservan al recargar el navegador.
- No se genera calificación ni se envían datos a otro servicio.

### 3.4 Registro de dificultades (`#evaluacion`)

- Formulario con dificultad, situación relacionada, acción de mejora y estado.
- Estados: `pendiente`, `en-proceso` y `resuelta`.
- Validación de los tres campos de texto.
- Límites: 700 caracteres para dificultad, 700 para situación y 1200 para acción de mejora.
- Resumen por estado con conteos.
- Alta de nuevas dificultades.
- Edición de registros existentes.
- Cancelación de la edición.
- Eliminación con confirmación inline.
- Orden por actualización más reciente.
- Cada registro muestra situación, acción de mejora, estado y fecha de actualización.
- Estado vacío explícito.

### 3.5 Reinicio y avisos de almacenamiento

- El reinicio se encuentra en el footer y está disponible desde cualquier sección.
- Solicita confirmación inline antes de eliminar los datos.
- Elimina planificador, sesiones, dificultades y autoevaluación.
- Elimina también la copia de datos corruptos.
- Restaura el estado inicial vacío.
- Remonta los componentes con formularios mediante `resetToken`.
- Devuelve el foco al botón “Reiniciar seguimiento” después de confirmar o cancelar.
- Muestra un mensaje `role="status"` con el resultado.
- El aviso de almacenamiento informa:
  - LocalStorage no disponible.
  - Datos corruptos.
  - Datos reparados parcialmente.
  - Error al guardar.
- Los avisos de error usan `role="alert"` y pueden cerrarse con un botón etiquetado.

### 3.6 Navegación, foco y estructura

- `App.tsx` renderiza solo la sección activa según el hash.
- El estado global permanece en `ProtocolDataProvider`, por lo que cambiar de sección no borra los datos.
- Cada vista activa tiene un solo `h1`.
- `SectionContainer` añade un `h2` visualmente oculto (“Contenido de la sección”) para conservar la jerarquía.
- El enlace “Saltar al contenido” mueve el foco al `main`.
- El `main` tiene `tabIndex={-1}`.
- Al cambiar de sección, la vista vuelve al inicio de la página.
- La ficha del protocolo y el pie muestran el nombre del autor del trabajo.
- El footer muestra “Contenido académico · Fase 4”.

---

## 4. Arquitectura y archivos

### 4.1 Estructura añadida

```text
src/
├─ components/
│  ├─ feedback/
│  │  ├─ StorageNotice.tsx
│  │  └─ StorageNotice.module.css
│  └─ tracking/
│     ├─ WeeklyPlanner.tsx / WeeklyPlanner.module.css
│     ├─ StudySessions.tsx / StudySessions.module.css
│     ├─ DifficultyLog.tsx / DifficultyLog.module.css
│     ├─ SelfAssessment.tsx / SelfAssessment.module.css
│     ├─ InlineDelete.tsx / InlineDelete.module.css
│     └─ TrackingReset.tsx / TrackingReset.module.css
├─ state/
│  ├─ protocolStorage.ts
│  ├─ protocolContext.ts
│  └─ ProtocolDataProvider.tsx
├─ types/
│  └─ tracking.ts
└─ utils/
   └─ date.ts
```

### 4.2 Archivos nuevos

| Grupo | Archivos |
|---|---|
| Seguimiento | `WeeklyPlanner`, `StudySessions`, `DifficultyLog`, `SelfAssessment`, `InlineDelete`, `TrackingReset`, cada uno con su CSS Module |
| Estado | `protocolStorage.ts`, `protocolContext.ts`, `ProtocolDataProvider.tsx` |
| Tipos | `src/types/tracking.ts` |
| Utilidades | `src/utils/date.ts` |
| Feedback | `StorageNotice.tsx` y `StorageNotice.module.css` |
| Documentación | `docs/reports/FASE_04_INFORME.md` |

### 4.3 Archivos modificados

| Archivo | Cambio |
|---|---|
| `src/App.tsx` | Proveedor global, aviso de almacenamiento, sección activa única, foco del enlace de salto |
| `src/components/layout/Footer.tsx` | Reinicio de seguimiento y texto de Fase 4 |
| `src/components/ui/SectionContainer.tsx` | `h1` por sección y `h2` oculto de contenido |
| `src/components/ui/Cycle.module.css` | Container queries para 1, 2 y 4 columnas |
| `src/data/evaluation.ts` | Preguntas definitivas de autoevaluación |
| `src/data/site.ts` | Identidad del autor del protocolo |
| `src/sections/evaluation/EvaluationSection.tsx` | Autoevaluación y registro de dificultades |
| `src/sections/evaluation/EvaluationSection.module.css` | Eliminación de estilos de pregunta duplicados |
| `src/sections/goals/GoalsSection.tsx` | Registro de sesiones |
| `src/sections/hero/Hero.tsx` | Autor en la ficha del protocolo |
| `src/sections/time/TimeSection.tsx` | Planificador semanal |
| `src/types/content.ts` | Campo `author` en `SiteIdentity` |

### 4.4 Archivos eliminados

No se eliminó ningún archivo. Se retiraron reglas CSS obsoletas de `EvaluationSection.module.css` y un selector sin uso de `StudySessions.module.css`.

### 4.5 Dependencias

No se añadieron dependencias. Se conservan React 19.3.1, Vite 8.4.2, TypeScript 5.9.3 y Lucide React 1.89.0.

---

## 5. Modelo de datos y persistencia

### 5.1 Tipos

```ts
interface ProtocolStateV1 {
  schemaVersion: 1;
  planner: {
    completedDays: TrackingDayId[];
    updatedAt: string | null;
  };
  sessions: StudySession[];
  difficulties: DifficultyEntry[];
  selfAssessment: Record<string, AssessmentAnswer>;
  updatedAt: string | null;
}
```

- `TrackingDayId`: `lunes`, `martes`, `miercoles`, `jueves`, `viernes`.
- `DifficultyStatus`: `pendiente`, `en-proceso`, `resuelta`.
- `StudySession`: `id`, `date`, `note`, `createdAt`.
- `DifficultyEntry`: `id`, `difficulty`, `related`, `improvement`, `status`, `createdAt`, `updatedAt`.
- `AssessmentAnswer`: `answer`, `updatedAt`.

### 5.2 Claves de almacenamiento

| Clave | Uso |
|---|---|
| `protocolo.gestion.v1` | Estado principal |
| `protocolo.gestion.v1.corrupt` | Copia del contenido inválido para diagnóstico |

### 5.3 Validación y reparación

Al cargar:

1. Se verifica que exista un objeto con `schemaVersion: 1`.
2. Se normalizan las sesiones y se descartan registros sin ID, nota, fecha válida o fecha no futura.
3. Se eliminan IDs duplicados.
4. Se normalizan las dificultades y se descartan registros incompletos.
5. Se corrige un estado desconocido a `pendiente`.
6. Se limita la longitud de todos los textos.
7. Se validan fechas ISO y fechas de formulario.
8. Se conservan únicamente las respuestas de autoevaluación asociadas a preguntas vigentes.
9. Si el contenido es inválido, se guarda una copia en `protocolo.gestion.v1.corrupt` y se inicia un estado vacío.
10. Si el contenido es parcialmente válido, se conservan los registros válidos y se muestra un aviso.

### 5.4 Límites

| Campo | Máximo |
|---|---|
| Respuesta de autoevaluación | 4000 caracteres |
| Dificultad | 700 caracteres |
| Situación relacionada | 700 caracteres |
| Acción de mejora | 1200 caracteres |
| Nota de sesión | 800 caracteres |
| ID | 160 caracteres |

### 5.5 Guardado y reinicio

- El estado se guarda automáticamente en cada cambio mediante un efecto sobre `state`.
- No se usa debounce: el volumen de datos es pequeño y se prioriza la simplicidad.
- Si el guardado falla, se muestra un aviso de error sin bloquear la interfaz.
- El reinicio limpia las dos claves y reemplaza el estado por uno inicial.
- `resetToken` fuerza el remontaje de los componentes con formularios para limpiar estados locales.

### 5.6 Semana y fechas

- La semana se calcula de lunes a domingo.
- La fecha de sesión se interpreta al mediodía local para evitar desplazamientos por zona horaria.
- La fecha máxima del formulario es el día actual.
- Los formatos visibles usan `Intl.DateTimeFormat("es-CO")`.

### 5.7 Limitación conocida del planificador

Las marcas del planificador se almacenan como un conjunto de días (`completedDays`) sin una clave de semana. La interfaz muestra la semana actual, pero las marcas no se reinician automáticamente al cambiar de semana. El usuario puede desmarcarlas o usar el reinicio general. Si se requiere un histórico semanal del planificador, debe añadirse una estructura por semana en una fase posterior.

---

## 6. Componentes implementados

| Componente | Responsabilidad |
|---|---|
| `ProtocolDataProvider` | Estado global, carga inicial, guardado automático, operaciones CRUD y reinicio |
| `useProtocolData` | Acceso tipado al contexto; falla si se usa fuera del proveedor |
| `WeeklyPlanner` | Marcas de lunes a viernes y progreso semanal |
| `StudySessions` | Alta, conteo, historial y eliminación de sesiones |
| `DifficultyLog` | Alta, edición, estado, resumen y eliminación de dificultades |
| `SelfAssessment` | Edición y guardado de las cinco respuestas |
| `InlineDelete` | Confirmación inline reutilizable con retorno de foco al cancelar |
| `TrackingReset` | Confirmación de reinicio, borrado y retorno de foco |
| `StorageNotice` | Avisos de almacenamiento con cierre y semántica de alerta |

---

## 7. Decisiones técnicas

| N.º | Decisión | Motivo |
|---|---|---|
| 1 | Estado global con Context + Provider | Evita prop drilling y conserva datos al cambiar de sección |
| 2 | LocalStorage con esquema versionado | Persistencia simple, sin backend ni cuentas |
| 3 | Normalización tolerante en lugar de fallo total | Conserva datos válidos y permite recuperación |
| 4 | Copia de datos corruptos antes de reiniciar | Facilita diagnóstico sin exponer datos en la interfaz |
| 5 | Guardado automático en cada cambio | Evita pérdidas y botones de guardado redundantes |
| 6 | Guardado explícito solo en autoevaluación | El texto largo se confirma de forma deliberada |
| 7 | Confirmación inline en eliminaciones y reinicio | Evita diálogos nativos inconsistentes y permite controlar el foco |
| 8 | Historial de sesiones limitado a 8 visibles | Mantiene la interfaz legible sin borrar registros |
| 9 | Semana de lunes a domingo | Coincide con la planificación académica lunes-viernes |
| 10 | Una sola sección montada | Un único `h1`, menor costo de render y navegación más clara |
| 11 | Container queries en `Cycle` | El ciclo se adapta al ancho de la tarjeta, no solo al viewport |
| 12 | Sin nuevas dependencias | Se mantiene la huella técnica de las fases anteriores |
| 13 | Sin backend ni sincronización | El alcance es local y académico; no se solicitó autenticación |

---

## 8. Pruebas ejecutadas y resultados

### 8.1 Verificación estática y build

| Prueba | Comando | Resultado |
|---|---|---|
| TypeScript | `npm run typecheck` | Exit 0, sin errores |
| ESLint | `npm run lint` | Exit 0, sin errores ni advertencias |
| Build | `npm run build` | Exit 0, 2287 módulos, 1.08 s |
| CSS de producción | `dist/assets/index-0GBBgEop.css` | 56.30 kB, 9.91 kB gzip |
| JS de producción | `dist/assets/index-B6_cjI8_.js` | 333.60 kB, 101.35 kB gzip |

### 8.2 Pruebas funcionales con Chrome headless

| Prueba | Resultado |
|---|---|
| Alta de dificultad | Registro visible y mensaje “Dificultad registrada” |
| Cancelar eliminación inline | El registro permanece y el foco vuelve al botón “Eliminar…” |
| Confirmar eliminación | El registro desaparece del DOM y del estado persistido |
| Reinicio confirmado | Estado vacío, mensaje de confirmación y foco en “Reiniciar seguimiento” |
| Sesión guardada | Contador `1/5` y nota visibles |
| Sesión tras recarga | Persistió `1`, la nota y el avance `1/5` |
| Marca del planificador | Se guardó `lunes`, `aria-pressed="true"` y progreso `1` |
| Planificador tras recarga | Persistieron la marca y el progreso `1` |
| Autoevaluación guardada | Respuesta persistida y fecha de actualización visible |
| Autoevaluación tras recarga | La respuesta reapareció en el campo y en LocalStorage |
| Reinicio final | Planificador, sesiones, dificultades y respuestas vacíos |
| Errores de consola | 0 |

### 8.3 Persistencia y recuperación

| Prueba | Resultado |
|---|---|
| Lectura/escritura normal | Correcta |
| Recarga con sesión y planificador | Datos conservados |
| Recarga con autoevaluación | Respuesta conservada |
| JSON inválido en `protocolo.gestion.v1` | Aviso de datos dañados y estado vacío |
| Copia de seguridad | `{datos inválidos` conservado en `protocolo.gestion.v1.corrupt` |
| Reinicio | Elimina estado principal y copia corrupta |

### 8.4 Responsive

| Ancho | Desbordamiento horizontal | Preguntas de autoevaluación |
|---|---|---|
| 320 px | Sin desbordamiento | Una columna |
| 390 px | Sin desbordamiento | Una columna |
| 768 px | Sin desbordamiento | Una columna |
| 1024 px | Sin desbordamiento | Dos columnas |
| 1440 px | Sin desbordamiento | Dos columnas |

En 1440 px la cuadrícula midió `498.609px 498.609px`; la última pregunta ocupa ambas columnas. En 1440 px la diferencia `scrollWidth - innerWidth` fue `-15`, atribuible a la barra de desplazamiento vertical, no a un desbordamiento horizontal.

### 8.5 Accesibilidad básica

| Verificación | Resultado |
|---|---|
| Controles de formulario en evaluación | 9, todos con etiqueta asociada |
| Botones visibles en la prueba | 4, todos con nombre accesible |
| IDs duplicados | 0 |
| `aria-describedby` sin destino | 0 |
| `aria-labelledby` sin destino | 0 |
| `h1` visible | 1 por vista activa |
| Barras de progreso | `role="progressbar"` con etiqueta, mínimo, máximo y valor |
| Planificador | `aria-pressed` en cada botón |
| Mensajes | `role="status"` para confirmaciones y `role="alert"` para errores |
| Foco tras cancelar o reiniciar | Devuelto al control de origen |
| Enlace de salto | Mueve el foco a `main` |
| Errores de consola | 0 |

No se ejecutó una auditoría formal con axe o Lighthouse; esa revisión queda para FASE 5.

### 8.6 Limitación de la verificación visual

La verificación se realizó mediante DOM, estilos computados, LocalStorage, eventos, foco, responsive y consola. **No se afirma una revisión estética basada en capturas.** Se recomienda una revisión visual humana antes de la entrega final.

---

## 9. Problemas encontrados y soluciones

| Problema | Solución aplicada |
|---|---|
| Las siete secciones montadas generaban varios `h1` en la misma página | Se renderiza solo la sección activa y `SectionContainer` usa un `h1` |
| La jerarquía de encabezados podía saltar de `h1` a `h3` | Se añadió un `h2` visualmente oculto antes del contenido |
| El ciclo de cuatro pasos se comprimía dentro de una tarjeta | Se reemplazaron los breakpoints de viewport por container queries |
| La autoevaluación ocupaba demasiado alto en escritorio | Se usó una cuadrícula de dos columnas desde 900 px |
| El estado local podía quedar inconsistente tras un reinicio | `resetToken` remonta los formularios y limpia estados locales |
| El foco se perdía al cancelar una confirmación inline | Se guardó una referencia al botón de origen y se restauró el foco |
| El foco se perdía después del reinicio | Se restauró el foco en el botón “Reiniciar seguimiento” |
| Los datos corruptos podían romper la aplicación | Se valida, se repara lo posible y se conserva una copia |
| Los datos guardados podían contener textos excesivos | Se aplican límites al normalizar y `maxLength` en los formularios |
| El selector `.item :global(button)` no era necesario | Se eliminó del CSS de sesiones |
| El resumen por estado no era un grupo semántico | Se añadió `role="group"` con etiqueta |

No quedaron problemas bloqueantes.

---

## 10. Git

| Aspecto | Resultado |
|---|---|
| Rama | `master` |
| Commit base | `334b391` — `docs: informe de fase 3` |
| Archivos rastreados modificados | 12 |
| Archivos nuevos | 20 (19 de código + este informe) |
| Cambios rastreados | 112 inserciones, 134 eliminaciones |
| Remotos | Ninguno |
| Despliegue | No realizado |
| Estado | Cambios locales sin commit al cierre de la verificación |

Los archivos nuevos son los seis componentes de seguimiento con sus CSS, los tres archivos de estado, `src/types/tracking.ts`, `src/utils/date.ts`, `StorageNotice` con su CSS y este informe.

Git mantiene advertencias de conversión LF a CRLF propias de Windows, sin impacto funcional.

El commit de FASE 4 no se ejecutó durante la redacción de este informe; requiere autorización explícita del usuario.

---

## 11. Requisitos cumplidos y pendientes

### 11.1 Cumplidos en esta fase

| Requisito | Estado |
|---|---|
| Planificador semanal marcable | Cumplido |
| Cinco días de lunes a viernes | Cumplido |
| Progreso inicial en cero | Cumplido |
| Avance semanal `n/5` de la meta SMART | Cumplido |
| Registro de sesiones con fecha y nota | Cumplido |
| Validación de fecha inválida y futura | Cumplido |
| Historial de sesiones y eliminación | Cumplido |
| Registro de dificultades con estado | Cumplido |
| Edición y eliminación de dificultades | Cumplido |
| Autoevaluación editable de cinco preguntas | Cumplido |
| Guardado de autoevaluación | Cumplido |
| Persistencia en LocalStorage | Cumplido |
| Avisos de almacenamiento y datos corruptos | Cumplido |
| Reinicio con confirmación explícita | Cumplido |
| Sin avances ni evidencias precargadas | Cumplido |
| Sin backend ni envío de datos | Cumplido |
| Typecheck, lint y build | Cumplido |
| Pruebas funcionales y de persistencia | Cumplido |
| Responsive sin desbordamiento de página | Cumplido |
| Accesibilidad básica de formularios y foco | Cumplido |
| Informe de fase | Cumplido |

### 11.2 Pendientes para fases posteriores

- FASE 5: pulido visual, auditoría formal de accesibilidad, revisión de contraste y revisión humana.
- FASE 5: decidir si el planificador debe reiniciarse automáticamente por semana o conservar un histórico semanal.
- FASE 5: evaluar si se requiere una declaración de IA interactiva; la sección actual ya declara el uso, pero no tiene formulario.
- FASE 6: pruebas integrales y corrección de defectos.
- FASE 7: README, documentación de entrega y verificación del formato con el docente.
- Confirmación docente sobre el uso de una web en lugar de Genially.
- Posible despliegue estático futuro, aún no autorizado.
- Commit de FASE 4 y actualización de hashes cuando el usuario lo autorice.

---

## 12. Conclusión

La FASE 4 queda funcionalmente completada: el protocolo permite marcar el plan semanal, registrar sesiones, calcular el avance `n/5`, anotar y editar dificultades, guardar la autoevaluación y reiniciar los datos con confirmación. La persistencia local se verificó con recargas reales, la recuperación ante datos corruptos conserva una copia, y el estado inicia siempre en cero.

El proyecto pasa typecheck, lint y build; no presenta desbordamiento horizontal entre 320 y 1440 px; mantiene etiquetas accesibles, foco restaurado en confirmaciones y consola limpia. Queda pendiente el commit y la revisión visual humana, además de las fases de pulido y documentación final.
