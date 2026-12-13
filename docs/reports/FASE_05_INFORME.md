# FASE 05 — Pulido visual, accesibilidad y planificador semanal

**Proyecto:** Protocolo web interactivo de gestión del tiempo y metas académicas
**Asignatura:** FISH I – Técnicas de Aprendizaje Autónomo
**Programa:** Ingeniería en Inteligencia Artificial y Ciencia de Datos
**Universidad:** Universidad del Cauca
**Proyecto integrador:** Sistema inteligente para analizar datos académicos de estudiantes
**Fecha del informe:** 13 de diciembre de 2026
**Estado de la fase:** Completada; pendiente de commit al cierre de la verificación

---

## 1. Objetivo de la fase

Pulir la interfaz del protocolo en materia visual, usabilidad, accesibilidad y adaptación a distintos anchos de pantalla, sin alterar el contenido académico ni introducir backend, cuentas o dependencias nuevas.

La fase también debía resolver una limitación detectada en FASE 4: el planificador guardaba los días completados sin una clave de semana, por lo que el avance no se reiniciaba automáticamente. Se implementó un histórico semanal y una migración compatible con los datos existentes.

---

## 2. Actividades realizadas

1. Revisión del estado de FASE 4 y de sus pendientes documentados.
2. Definición de una estructura de planificador por semana en `src/types/tracking.ts`.
3. Implementación de claves ISO de semana y validación en `src/utils/date.ts`.
4. Migración del esquema LocalStorage de versión 1 a versión 2 en `src/state/protocolStorage.ts`.
5. Conservación de los datos de FASE 4 durante la migración.
6. Implementación de copias de seguridad para datos v1 y v2 corruptos.
7. Actualización del proveedor global para escribir marcas dentro de la semana actual.
8. Eliminación automática de la semana actual cuando queda sin días marcados.
9. Creación del histórico de semanas anteriores con al menos una actividad completada.
10. Actualización automática de la semana al recuperar el foco, al cambiar la visibilidad de la pestaña y al llegar el lunes siguiente.
11. Mejora de la semántica del indicador de progreso con `aria-describedby` y `aria-live`.
12. Ajuste de objetivos táctiles en botones principales, secundarios, navegación, enlaces y cierre de avisos.
13. Ajuste del resumen del histórico semanal para que sea un objetivo táctil de 42 px.
14. Actualización del footer a “Contenido académico · Fase 5”.
15. Verificación de typecheck, lint y build.
16. Verificación funcional de migración, persistencia, recuperación y reinicio con Chrome headless mediante CDP.
17. Verificación de desbordamiento horizontal y estructura de encabezados en 48 combinaciones de sección y ancho.
18. Auditoría automatizada de contraste de texto y tamaño de objetivos táctiles.
19. Auditoría de navegación por teclado y visibilidad del foco en tres secciones representativas.
20. Creación del presente informe.

---

## 3. Cambios implementados

### 3.1 Planificador semanal (`#tiempo`)

- Las cinco actividades de lunes a viernes se mantienen desde `weeklyPlan`.
- Cada semana se identifica con la fecha de su lunes en formato `YYYY-MM-DD`.
- El progreso visible corresponde únicamente a la semana actual.
- El indicador muestra “Semana actual” y el rango de fechas correspondiente.
- Al desmarcar todas las actividades de la semana actual, su entrada se elimina del almacenamiento.
- Las semanas anteriores solo aparecen en el historial si tienen al menos una actividad completada.
- El historial se presenta en un elemento `details` cerrado por defecto.
- Cada entrada del historial muestra el rango semanal y el número de actividades completadas.
- Las semanas se ordenan de la más reciente a la más antigua.
- Las marcas del historial son de solo lectura.
- El planificador se recalcula al recuperar el foco de la ventana, al cambiar la visibilidad de la pestaña y mediante un temporizador programado para el lunes siguiente.
- Las etiquetas de fecha siguen usando `Intl.DateTimeFormat("es-CO")`.

### 3.2 Persistencia y migración

- La clave principal cambió de `protocolo.gestion.v1` a `protocolo.gestion.v2`.
- El esquema principal pasó de versión 1 a versión 2.
- `planner.completedDays` fue reemplazado por `planner.weeks`, un mapa de semanas.
- Al cargar una instalación nueva, se intenta primero v2 y después v1.
- Una instalación v1 se migra sin perder sesiones, dificultades ni respuestas de autoevaluación.
- La semana de los días migrados se infiere de `planner.updatedAt`; si no es válida, se usa la semana actual.
- La clave v1 se conserva como respaldo y no se sobrescribe durante la migración.
- Los datos v1 inválidos se respaldan en `protocolo.gestion.v1.corrupt`.
- Los datos v2 inválidos se respaldan en `protocolo.gestion.v2.corrupt`.
- Los datos parcialmente reparados también generan una copia del contenido original.
- El reinicio elimina las claves v1, v2 y ambas copias corruptas.
- Se conservan los límites de longitud de FASE 4.

### 3.3 Accesibilidad y semántica

- `ProgressIndicator` genera un ID estable con `useId`.
- La descripción del progreso queda vinculada con `aria-describedby`.
- El texto de ayuda usa `aria-live="polite"` para anunciar cambios sin interrumpir.
- El estado de cada día continúa expuesto con `aria-pressed`.
- Los mensajes de confirmación y error conservan `role="status"` y `role="alert"`.
- Las confirmaciones inline conservan el retorno de foco.
- La regla global `:focus-visible` mantiene un contorno sólido de 3 px.
- El enlace “Saltar al contenido” continúa siendo el primer elemento de la secuencia de tabulación.
- Cada vista activa conserva exactamente un `h1`.

### 3.4 Objetivos táctiles

- Botones principales de sesiones, dificultades y autoevaluación: mínimo 42 px de alto.
- Botón de cada día del planificador: mínimo 42 px de alto.
- Confirmaciones y acciones secundarias inline: mínimo 38 px de alto.
- Reinicio de seguimiento: 42 px.
- Cierre del aviso de almacenamiento: 42 × 42 px.
- Enlaces de navegación de escritorio: 42 px de alto.
- Enlaces a herramientas externas: 42 px de alto.
- Enlace “Volver al inicio” del footer: 42 px de alto.
- Resumen del histórico semanal: 42 px de alto.
- No se encontraron controles interactivos visibles por debajo de 24 × 24 px.

### 3.5 Consistencia visual y responsive

- Se conservaron la paleta, la tipografía, las tarjetas, los radios y las sombras existentes.
- No se modificó el contenido académico ni la identidad del autor.
- El planificador mantiene una columna en pantallas estrechas y reorganiza el progreso y el historial sin desbordamiento.
- El nombre del autor sigue visible en la ficha del protocolo y en el pie.
- El footer identifica ahora la Fase 5.
- No se añadieron dependencias.

---

## 4. Arquitectura y archivos

### 4.1 Archivos modificados

| Archivo | Cambio |
|---|---|
| `src/types/tracking.ts` | `PlannerWeek`, `PlannerState.weeks` y `ProtocolStateV2` |
| `src/utils/date.ts` | `getWeekKey`, `isValidWeekKey` y rango semanal parametrizado |
| `src/state/protocolStorage.ts` | Esquema 2, migración v1, validación y copias corruptas |
| `src/state/protocolContext.ts` | Contexto tipado con `ProtocolStateV2` |
| `src/state/ProtocolDataProvider.tsx` | Marcas por semana y eliminación de semanas vacías |
| `src/components/tracking/WeeklyPlanner.tsx` | Semana actual, actualización automática e historial |
| `src/components/tracking/WeeklyPlanner.module.css` | Estilos del historial y objetivos táctiles |
| `src/components/ui/ProgressIndicator.tsx` | Descripción vinculada y región viva |
| `src/components/layout/Footer.tsx` | Texto de Fase 5 |
| `src/components/layout/Footer.module.css` | Objetivo táctil de “Volver al inicio” |
| `src/components/navigation/Navigation.module.css` | Navegación de escritorio de 42 px |
| `src/components/tracking/InlineDelete.module.css` | Acciones inline de 38 px |
| `src/components/tracking/DifficultyLog.module.css` | Acciones principales y secundarias |
| `src/components/tracking/StudySessions.module.css` | Botón principal de 42 px |
| `src/components/tracking/SelfAssessment.module.css` | Botón principal de 42 px |
| `src/components/tracking/TrackingReset.module.css` | Reinicio y confirmación |
| `src/components/feedback/StorageNotice.module.css` | Cierre de 42 × 42 px |
| `src/sections/tools/ToolsSection.module.css` | Enlaces externos de 42 px |

### 4.2 Archivos nuevos

| Archivo | Uso |
|---|---|
| `docs/reports/FASE_05_INFORME.md` | Informe de la fase |

### 4.3 Archivos eliminados

No se eliminó ningún archivo.

### 4.4 Dependencias

No se añadieron dependencias. Se conservan React 19.3.1, Vite 8.4.2, TypeScript 5.9.3 y Lucide React 1.89.0.

---

## 5. Modelo de datos y migración

### 5.1 Esquema vigente

```ts
interface ProtocolStateV2 {
  schemaVersion: 2;
  planner: {
    weeks: Record<string, PlannerWeek>;
    updatedAt: string | null;
  };
  sessions: StudySession[];
  difficulties: DifficultyEntry[];
  selfAssessment: Record<string, AssessmentAnswer>;
  updatedAt: string | null;
}

interface PlannerWeek {
  completedDays: TrackingDayId[];
  updatedAt: string | null;
}
```

- La clave de cada semana es la fecha de su lunes: `YYYY-MM-DD`.
- Los días válidos siguen siendo `lunes`, `martes`, `miercoles`, `jueves` y `viernes`.
- `TrackingDayId` conserva el orden académico de lunes a viernes.
- Las sesiones, dificultades y respuestas mantienen la estructura de FASE 4.

### 5.2 Claves de almacenamiento

| Clave | Uso |
|---|---|
| `protocolo.gestion.v2` | Estado principal vigente |
| `protocolo.gestion.v2.corrupt` | Copia de datos v2 inválidos o reparados |
| `protocolo.gestion.v1` | Estado legado conservado como respaldo |
| `protocolo.gestion.v1.corrupt` | Copia de datos v1 inválidos o reparados |

### 5.3 Flujo de carga

1. Se intenta leer `protocolo.gestion.v2`.
2. Si no existe, se intenta leer `protocolo.gestion.v1`.
3. Un estado v2 se normaliza y se repara si es necesario.
4. Un estado v1 se migra a v2.
5. Los días v1 se agrupan en la semana de `planner.updatedAt`.
6. Si esa fecha no es válida, se usa la semana actual.
7. Se conservan sesiones, dificultades y respuestas válidas.
8. Se descartan IDs duplicados, registros incompletos y estados desconocidos.
9. Se corrigen estados de dificultad no reconocidos a `pendiente`.
10. Se respetan los límites de longitud definidos en FASE 4.
11. Los datos no recuperables se respaldan y el estado inicia vacío.
12. Los datos parcialmente recuperables se conservan y generan un aviso.

### 5.4 Semana actual

- La semana se calcula de lunes a domingo.
- `getWeekKey` devuelve la fecha local del lunes.
- `isValidWeekKey` comprueba que la clave sea una fecha válida y que corresponda a un lunes.
- El proveedor consulta la semana actual en cada cambio de marca.
- La interfaz recalcula la semana al recuperar el foco.
- También la recalcula al volver a una pestaña visible.
- Un temporizador se programa para el lunes siguiente.
- La semana anterior permanece disponible en el historial.

### 5.5 Límites conservados

| Campo | Máximo |
|---|---|
| Respuesta de autoevaluación | 4000 caracteres |
| Dificultad | 700 caracteres |
| Situación relacionada | 700 caracteres |
| Acción de mejora | 1200 caracteres |
| Nota de sesión | 800 caracteres |
| ID | 160 caracteres |

---

## 6. Decisiones técnicas

| N.º | Decisión | Motivo |
|---|---|---|
| 1 | Guardar el planificador como mapa de semanas | Permite conservar historial sin duplicar el resto del estado |
| 2 | Usar la fecha del lunes como clave | Evita ambigüedad y permite ordenar semanas como texto ISO |
| 3 | Mantener v1 como respaldo | Reduce el riesgo de pérdida durante la migración |
| 4 | Inferir la semana desde `planner.updatedAt` | Asigna los datos heredados a una semana plausible |
| 5 | Eliminar semanas actuales vacías | Evita historial y almacenamiento innecesarios |
| 6 | Mostrar solo semanas con actividad | Mantiene el historial útil y breve |
| 7 | Historial de solo lectura | Evita reescribir semanas pasadas y conserva trazabilidad |
| 8 | Temporizador más eventos de foco y visibilidad | Cubre el cambio de semana sin recargar la página |
| 9 | Conservar una sola sección montada | Mantiene un `h1` por vista y el estado global |
| 10 | Usar `useId` para la ayuda del progreso | Garantiza una relación ARIA única por instancia |
| 11 | Aumentar objetivos táctiles con `min-height` | Mejora usabilidad móvil sin rediseñar los componentes |
| 12 | Sin nuevas dependencias | Conserva la huella técnica y evita complejidad innecesaria |

---

## 7. Pruebas ejecutadas y resultados

### 7.1 Verificación estática y build

| Prueba | Comando | Resultado |
|---|---|---|
| TypeScript | `npm run typecheck` | Exit 0, sin errores |
| ESLint | `npm run lint` | Exit 0, sin errores ni advertencias |
| Build | `npm run build` | Exit 0, 2287 módulos, 1.08 s |
| CSS de producción | `dist/assets/index-QaJPa_1D.css` | 58.01 kB, 10.22 kB gzip |
| JS de producción | `dist/assets/index-VsRooEgu.js` | 337.19 kB, 102.29 kB gzip |

### 7.2 Migración y persistencia

| Prueba | Resultado |
|---|---|
| Estado v1 de una semana anterior | Migrado a la semana `2026-11-30` |
| Días completados migrados | 2 |
| Sesiones migradas | 1 |
| Dificultades migradas | 1 |
| Respuesta de autoevaluación | Conservada |
| Progreso de la semana actual tras migrar | 0 de 5 |
| Historial tras migrar | 1 semana |
| Estado v1 de la semana actual | Progreso 2 de 5 |
| Marca de `miércoles` en v2 | Guardada |
| Recarga tras marcar | `lunes,martes,miercoles` conservados |
| Datos v2 corruptos | Copia creada y estado vacío |
| Error de consola | 0 |
| Excepción no capturada | 0 |

La migración conserva la clave v1 original y escribe el nuevo estado v2 por separado. La interfaz no muestra datos precargados ni avances ficticios.

### 7.3 Responsive

| Ancho | Secciones verificadas | Desbordamiento máximo | `h1` por vista |
|---|---|---|---|
| 320 px | 8 | 0 | 1 |
| 375 px | 8 | 0 | 1 |
| 390 px | 8 | 0 | 1 |
| 768 px | 8 | 0 | 1 |
| 1024 px | 8 | 0 | 1 |
| 1440 px | 8 | 0 | 1 |

Se revisaron 48 combinaciones de sección y ancho. En ninguna se detectó desbordamiento horizontal ni una cantidad distinta de un `h1`.

### 7.4 Contraste y objetivos táctiles

| Verificación | Resultado |
|---|---|
| Combinaciones sección/ancho auditadas | 16 |
| Muestras de texto evaluadas | 1488 |
| Fallos de contraste | 0 |
| Controles interactivos visibles | Revisados en las ocho secciones |
| Controles por debajo de 24 × 24 px | 0 |
| Botones principales | 42 px de alto |
| Acciones secundarias | 38 px de alto |
| Resumen del historial | 42 px de alto |

La comprobación de contraste se hizo con estilos computados, composición de fondos con transparencia y umbrales WCAG AA para texto normal y grande. No sustituye una auditoría formal con axe o Lighthouse.

### 7.5 Teclado y foco

| Sección | Paradas de tabulación | Primera parada | Indicador de foco ausente |
|---|---|---|---|
| `#inicio` | 14 | “Saltar al contenido” | 0 |
| `#tiempo` | 18 | “Saltar al contenido” | 0 |
| `#evaluacion` | 24 | “Saltar al contenido” | 0 |

Las 56 paradas revisadas presentaron un contorno sólido de 3 px. No se encontraron controles enfocables sin indicador visible en las secciones auditadas.

### 7.6 Limitación de la verificación visual

La verificación se apoyó en DOM, estilos computados, LocalStorage, eventos, foco, navegación por teclado, contraste, objetivos táctiles y consola. **No se afirma una revisión estética basada en píxeles.** Las capturas generadas no pudieron inspeccionarse visualmente con las herramientas disponibles. Se recomienda una revisión visual humana antes de la entrega final.

---

## 8. Problemas encontrados y soluciones

| Problema | Solución aplicada |
|---|---|
| El planificador de FASE 4 no distinguía semanas | Se añadió `planner.weeks` con clave de lunes |
| Los datos v1 no podían cargarse directamente en el esquema nuevo | Se implementó una migración específica y conservadora |
| Una semana vacía podía quedar almacenada | La semana actual se elimina cuando no tiene días |
| El progreso no cambiaba al iniciar una nueva semana | Se añadieron temporizador, foco y visibilidad |
| El historial podía crecer con semanas sin actividad | Solo se muestran semanas con al menos una marca |
| La ayuda del progreso no estaba asociada al valor ARIA | Se añadió `useId` y `aria-describedby` |
| Los cambios del progreso no se anunciaban | Se añadió `aria-live="polite"` al texto de ayuda |
| Varios controles tenían objetivos táctiles pequeños | Se aplicaron mínimos de 38 o 42 px |
| “Volver al inicio” medía 21 px de alto | Se elevó a 42 px |
| El resumen del historial no tenía altura táctil suficiente | Se estableció en 42 px |
| Los enlaces externos y de navegación quedaban por debajo de 38 px | Se elevaron a 42 px |
| El footer seguía identificando la Fase 4 | Se actualizó a Fase 5 |

No quedaron problemas bloqueantes en las pruebas ejecutadas.

---

## 9. Git

| Aspecto | Resultado |
|---|---|
| Rama | `master` |
| Commit base | `3b52dba` — `feat: interactive academic tracking and local persistence` |
| Archivos rastreados modificados | 18 |
| Archivos nuevos | 1 (este informe) |
| Cambios de código antes del informe | 424 inserciones, 80 eliminaciones |
| Remotos | Ninguno |
| Despliegue | No realizado |
| Estado | Cambios locales sin commit al cierre de la verificación |

Git mantiene advertencias de conversión LF a CRLF propias de Windows, sin impacto funcional.

El commit de FASE 5 no se ejecutó durante la redacción de este informe. El mensaje previsto es `style: polish academic protocol interface and accessibility`.

---

## 10. Requisitos cumplidos y pendientes

### 10.1 Cumplidos en esta fase

| Requisito | Estado |
|---|---|
| Planificador separado por semana | Cumplido |
| Historial de semanas anteriores | Cumplido |
| Migración compatible con FASE 4 | Cumplido |
| Conservación de sesiones, dificultades y autoevaluación | Cumplido |
| Copias de datos corruptos v1 y v2 | Cumplido |
| Actualización de semana sin recargar | Cumplido |
| Semántica ARIA del progreso | Cumplido |
| Objetivos táctiles adecuados | Cumplido |
| Contraste de texto sin fallos detectados | Cumplido |
| Navegación por teclado con foco visible | Cumplido |
| Responsive de 320 a 1440 px | Cumplido |
| Un `h1` por vista activa | Cumplido |
| Footer actualizado a Fase 5 | Cumplido |
| Sin nuevas dependencias | Cumplido |
| Typecheck, lint y build | Cumplido |
| Pruebas funcionales y de migración | Cumplido |
| Informe de fase | Cumplido |

### 10.2 Pendientes para fases posteriores

- Revisión visual humana de las capturas antes de la entrega final.
- Auditoría formal con axe o Lighthouse si el docente la solicita.
- FASE 6: pruebas integrales y corrección de defectos.
- FASE 7: README, documentación de entrega y verificación del formato con el docente.
- Confirmación docente sobre el uso de una web en lugar de Genially.
- Posible despliegue estático futuro, aún no autorizado.

---

## 11. Conclusión

La FASE 5 queda completada. El protocolo mantiene el contenido académico y la arquitectura de las fases anteriores, pero ahora presenta un planificador separado por semana, un historial de semanas anteriores y una migración segura desde el esquema de FASE 4.

La verificación confirmó que la migración conserva los datos, que las marcas persisten tras recargar, que los datos corruptos generan respaldo y que las ocho secciones se adaptan sin desbordamiento entre 320 y 1440 px. También se corrigieron objetivos táctiles, se vinculó la ayuda del progreso con su valor ARIA y se comprobó el foco visible en la navegación por teclado.

Typecheck, lint y build finalizan sin errores. Queda pendiente el commit de la fase y la revisión visual humana; las demás tareas corresponden a FASE 6 y FASE 7.
