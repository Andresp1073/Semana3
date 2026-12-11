# FASE 03 — Contenido académico de las siete secciones

**Proyecto:** Protocolo web interactivo de gestión del tiempo y metas académicas
**Asignatura:** FISH I – Técnicas de Aprendizaje Autónomo
**Programa:** Ingeniería en Inteligencia Artificial y Ciencia de Datos
**Universidad:** Universidad del Cauca
**Proyecto integrador:** Sistema inteligente para analizar datos académicos de estudiantes
**Fecha del informe:** 10 de diciembre de 2026
**Estado de la fase:** Completada

---

## 1. Objetivo de la fase

Reemplazar los siete espacios provisionales por el contenido académico completo del protocolo, manteniendo la arquitectura, la identidad visual y la navegación creadas en FASE 2. La fase se limita a contenido, estructura semántica, tablas, ciclos, enlaces oficiales y bloques de reflexión. No se implementan todavía persistencia, tareas marcables, formularios ni paneles funcionales de seguimiento.

---

## 2. Actividades realizadas

1. Revisión del informe de FASE 2 y de las decisiones aprobadas.
2. Lectura de la guía anterior en `..\Semana 2\src\data\content.ts`, `README.md` y `PROMPT_REPLICAR_GUIA.txt`.
3. Extracción de texto del material `..\Semana 1\DISENO-DE-UNA-GUIA-PARA-EL-APRENDIZAJE-AUTORREGULADO.pptx` en modo solo lectura.
4. Identificación de los conceptos que debían conservarse: cognición, metacognición, motivación, autorregulación y relación con el proyecto integrador.
5. Ampliación de los tipos de contenido para representar tablas, ciclos, compromisos, herramientas, aportes de IA y criterios de evaluación.
6. Creación de los archivos de datos de las siete secciones, separados de la presentación.
7. Implementación de cinco componentes reutilizables: `Badge`, `Callout`, `CheckList`, `Cycle` y `DataTable`.
8. Implementación de las siete secciones reales y de sus estilos encapsulados.
9. Actualización de `App.tsx`, la portada, los destacados, la navegación y el footer.
10. Eliminación del componente provisional y de sus estilos.
11. Verificación de typecheck, lint, build, vista previa, servidor de desarrollo y renderizado con Chrome headless.
12. Corrección de un desbordamiento horizontal móvil originado por las tablas.
13. Verificación responsive en 360, 390, 768, 1024, 1280 y 1440 px.
14. Verificación de enlaces externos, consola, estructura de encabezados, tablas accesibles y contraste.
15. Creación del presente informe.

---

## 3. Contenido implementado

### 3.1 Organización del tiempo (`#tiempo`)

- Propósito de la planificación semanal.
- Explicación de la técnica Pomodoro 25/5.
- Tres reglas de priorización: una prioridad por bloque, tarea exigente primero y cierre con el siguiente paso.
- Tabla de propuesta semanal de lunes a viernes, con duración, actividad, técnica y resultado esperado.
- Aclaración de que la tabla es una propuesta ajustable y no un registro real.
- Instrucciones para usar un bloque de estudio.
- Respuesta prevista cuando el plan no se cumple.

La tabla contiene cinco filas y distribuye 240 minutos semanales: 45, 50, 50, 50 y 45 minutos.

### 3.2 Gestión y seguimiento de metas (`#metas`)

- Meta SMART textual completa:

> Durante las próximas dos semanas, fortalecer mi organización y aprendizaje autónomo mediante la realización de al menos cinco sesiones de estudio semanales, el desarrollo de las actividades programadas del proyecto integrador y una evaluación semanal de mis avances, con el propósito de cumplir las fechas establecidas e identificar oportunidades de mejora.

- Lectura de los cinco criterios SMART: específico, medible, alcanzable, relevante y temporal.
- Tabla de actividades con frecuencia, indicador de cumplimiento y evidencia prevista.
- Momentos de revisión: antes de la semana, al cerrar cada sesión, cada viernes y al finalizar las dos semanas.
- Dificultades previsibles y respuestas concretas.
- Sin progreso precargado, sin tareas marcables y sin resultados inventados.

La tabla contiene cinco actividades y distingue evidencias previstas, no evidencias ya producidas.

### 3.3 Aprendizaje colaborativo y trabajo académico (`#colaboracion`)

- Declaración de trabajo individual con valor formativo del aprendizaje colaborativo:

> Aunque esta actividad se desarrolla individualmente, el aprendizaje colaborativo sigue siendo importante para fortalecer mis conocimientos y prepararme para futuros trabajos en equipo.

- Seis compromisos personales: cumplir acuerdos, comunicar a tiempo, entregar con calidad, escuchar y preguntar, recibir crítica con apertura y apoyar sin sustituir.
- Aportes que pueden compartirse sin inventar un equipo.
- Protocolo futuro de seis pasos para trabajar en equipo: objetivo común, roles, fechas y canales, avances y recursos, revisión y retroalimentación, cierre y evaluación.
- Aclaración de que no se declaran compañeros, reuniones ni entregas inexistentes.

### 3.4 Comunidad de aprendizaje (`#comunidad`)

- Ciclo Compartir, Interactuar, Retroalimentar y Mejorar.
- Explicación de cada etapa.
- Compromisos de participación: compartir lo que se sabe, preguntar con claridad, responder con respeto, dar retroalimentación útil, abrirse a otras perspectivas y cuidar la reciprocidad.
- Recomendaciones para cuidar el intercambio.
- Relación entre dar y recibir.
- Sin publicaciones, respuestas ni interacciones simuladas.

### 3.5 Herramientas digitales (`#herramientas`)

| Herramienta | Enlace oficial | Uso educativo declarado |
|---|---|---|
| Google Sheets | `https://sheets.google.com/` | Organizar el plan semanal y registrar avances |
| Miro | `https://miro.com/` | Representar ideas, relaciones y mapas de trabajo |
| Visual Studio Code | `https://code.visualstudio.com/` | Editar y revisar los archivos del proyecto integrador |

Cada ficha explica el valor de la herramienta sin afirmar que ya fue utilizada. Los enlaces abren en una pestaña nueva con `rel="noopener noreferrer"`. También se incluyen tres momentos de uso, criterios para elegir y recomendaciones de seguridad y honestidad.

### 3.6 Uso crítico y responsable de la inteligencia artificial (`#ia`)

- Declaración de uso de ChatGPT y OpenCode.
- Modelo de OpenCode registrado en esta sesión: `opencode/big-pickle`.
- Modelo de ChatGPT no declarado.
- Explicación de aportes solicitados y de la validación humana.
- Tabla de trazabilidad con herramienta, aporte solicitado y decisión humana.
- Cinco pasos de validación: contrastar la instrucción, verificar datos y fuentes, reescribir con voz propia, probar el resultado y descartar lo que no aporta.
- Principios de transparencia, verificación, autoría académica y privacidad.
- Declaración expresa de responsabilidad académica personal.

La tabla contiene cuatro filas y no atribuye el trabajo completo a la IA.

### 3.7 Evaluación, coevaluación y mejora continua (`#evaluacion`)

- Cinco preguntas de cierre sobre cumplimiento, evidencia, dificultad, estrategia y ajuste.
- Ciclo Planificar, Ejecutar, Evaluar y Mejorar.
- Tabla con seis criterios de coevaluación futura: responsabilidad, participación, comunicación, cumplimiento, calidad y disposición.
- Relación explícita con cognición, metacognición, motivación y proyecto integrador de la guía anterior.
- Aclaración de que el protocolo complementa la guía previa y no se presenta como una nueva versión.
- Cierre metacognitivo: organizarse también es aprender.

La tabla contiene seis criterios y no simula una coevaluación ya realizada.

---

## 4. Arquitectura y archivos

### 4.1 Estructura actual

```text
src/
├─ components/
│  ├─ layout/
│  │  ├─ Header.tsx / Header.module.css
│  │  └─ Footer.tsx / Footer.module.css
│  ├─ navigation/
│  │  └─ Navigation.tsx / Navigation.module.css
│  └─ ui/
│     ├─ Badge.tsx / Badge.module.css
│     ├─ Button.tsx / Button.module.css
│     ├─ Callout.tsx / Callout.module.css
│     ├─ Card.tsx / Card.module.css
│     ├─ CheckList.tsx / CheckList.module.css
│     ├─ Cycle.tsx / Cycle.module.css
│     ├─ DataTable.tsx / DataTable.module.css
│     ├─ ProgressIndicator.tsx / ProgressIndicator.module.css
│     └─ SectionContainer.tsx / SectionContainer.module.css
├─ data/
│  ├─ ai.ts
│  ├─ collaboration.ts
│  ├─ community.ts
│  ├─ evaluation.ts
│  ├─ goals.ts
│  ├─ sections.ts
│  ├─ site.ts
│  ├─ time.ts
│  └─ tools.ts
├─ hooks/
│  ├─ useBodyScrollLock.ts
│  ├─ useHashNavigation.ts
│  └─ useScrolled.ts
├─ sections/
│  ├─ ai/
│  ├─ collaboration/
│  ├─ community/
│  ├─ evaluation/
│  ├─ goals/
│  ├─ hero/
│  ├─ time/
│  ├─ tools/
│  └─ shared.module.css
├─ styles/
│  ├─ base.css
│  ├─ tokens.css
│  └─ utilities.css
├─ types/
│  ├─ content.ts
│  └─ navigation.ts
├─ utils/
│  └─ classNames.ts
├─ App.tsx
└─ main.tsx
```

### 4.2 Archivos nuevos

| Grupo | Archivos |
|---|---|
| Datos | `time.ts`, `goals.ts`, `collaboration.ts`, `community.ts`, `tools.ts`, `ai.ts`, `evaluation.ts` |
| UI | `Badge.tsx/.module.css`, `Callout.tsx/.module.css`, `CheckList.tsx/.module.css`, `Cycle.tsx/.module.css`, `DataTable.tsx/.module.css` |
| Secciones | `TimeSection`, `GoalsSection`, `CollaborationSection`, `CommunitySection`, `ToolsSection`, `AiSection`, `EvaluationSection`, cada una con su CSS Module |
| Estilos compartidos | `src/sections/shared.module.css` |
| Documentación | `docs/reports/FASE_03_INFORME.md` |

### 4.3 Archivos modificados

- `src/App.tsx`: montaje de las siete secciones reales.
- `src/types/content.ts`: nuevos tipos de contenido.
- `src/data/sections.ts`: metadatos definitivos de las secciones.
- `src/data/site.ts`: acción secundaria, destacados y textos de portada.
- `src/components/layout/Footer.tsx`: texto “Contenido académico · Fase 3”.

### 4.4 Archivos eliminados

- `src/sections/PlaceholderSection.tsx`.
- `src/sections/PlaceholderSection.module.css`.

No se modificó ningún informe anterior ni ningún archivo de las carpetas `Semana 1` o `Semana 2`.

---

## 5. Componentes de contenido

| Componente | Responsabilidad |
|---|---|
| `Badge` | Etiquetas cortas de estado o clasificación |
| `Callout` | Avisos de transparencia, límites y recomendaciones |
| `CheckList` | Listas de compromisos y criterios |
| `Cycle` | Ciclos de cuatro etapas con flechas visuales |
| `DataTable` | Tabla accesible con `caption`, `scope="col"`, región desplazable y foco visible |

`DataTable` usa un contenedor con `role="region"`, `aria-label`, `tabIndex={0}` y desplazamiento horizontal interno en pantallas estrechas. La tabla conserva un ancho mínimo de 600 px en móvil para evitar compresión ilegible; el documento no se desplaza horizontalmente.

---

## 6. Decisiones de contenido y diseño

| N.º | Decisión | Motivo |
|---|---|---|
| 1 | Mantener el contenido en `src/data` | Separar revisión académica de presentación |
| 2 | Usar tablas para plan, actividades, IA y coevaluación | Comparación rápida y estructura semántica |
| 3 | Usar ciclos para comunidad y mejora continua | Representar procesos, no listas aisladas |
| 4 | No implementar persistencia ni tareas marcables | Pertenecen a FASE 4 |
| 5 | No simular integrantes, reuniones, avances ni evaluaciones | Evitar afirmaciones falsas |
| 6 | Declarar herramientas y IA sin atribuirles resultados | Transparencia académica |
| 7 | Enlazar solo sitios oficiales | Verificabilidad y seguridad |
| 8 | Conservar la navegación por hash | El scroll spy no formaba parte del alcance de contenido de esta fase |
| 9 | Mantener iconos Lucide y CSS Modules | Coherencia con FASE 2 y cero dependencias nuevas |
| 10 | Añadir `min-width: 0` en grids y tablas | Evitar que el contenido mínimo ensanche el documento |

---

## 7. Pruebas ejecutadas y resultados

### 7.1 Verificación estática y build

| Prueba | Comando | Resultado |
|---|---|---|
| TypeScript | `npm run typecheck` | Exit 0, sin errores |
| ESLint | `npm run lint` | Exit 0, sin errores ni advertencias |
| Build | `npm run build` | Exit 0, 2266 módulos |
| CSS de producción | `dist/assets/index-14zhA0nR.css` | 36.25 kB, 7.05 kB gzip |
| JS de producción | `dist/assets/index-BO3025Fb.js` | 301.95 kB, 92.02 kB gzip |

### 7.2 Vista previa de producción

| Verificación | Resultado |
|---|---|
| `GET http://127.0.0.1:4173/` | 200 |
| Contenedor `#root` | Presente |
| CSS de producción | Referenciado |
| JS de producción | Referenciado |

### 7.3 Renderizado y contenido con Chrome headless

| Verificación | Resultado |
|---|---|
| Título | “Protocolo de gestión del tiempo y metas \| FISH I” |
| Idioma | `es` |
| Secciones | 8 en orden: `inicio`, `tiempo`, `metas`, `colaboracion`, `comunidad`, `herramientas`, `ia`, `evaluacion` |
| Encabezado principal | Un solo `h1` |
| `aria-labelledby` | Los ocho destinos existen |
| Navegación | 8 enlaces visibles en escritorio |
| Enlaces externos | 3, todos con `target="_blank"` y `rel="noopener noreferrer"` |
| Enlaces vacíos | 0 |
| IDs duplicados | 0 |
| Placeholders | 0 |
| Tablas | 4, con 5, 5, 4 y 6 filas |
| Formularios | 0 |
| Barras de progreso | 0 |
| Botones dentro de `main` | 0 |
| Errores de consola | 0 |
| Afirmaciones inventadas | Ninguna detectada |

También se verificó la presencia de la meta SMART, la declaración de colaboración, el modelo `opencode/big-pickle` y las tres URL oficiales.

### 7.4 Responsive y desbordamiento

| Ancho de viewport | Desbordamiento del documento | Menú móvil | Navegación de escritorio |
|---|---|---|---|
| 345 px | 0 | Visible | Oculta |
| 375 px | 0 | Visible | Oculta |
| 753 px | 0 | Visible | Oculta |
| 1009 px | 0 | Visible | Oculta |
| 1265 px | 0 | Oculta | Visible |
| 1425 px | 0 | Oculta | Visible |

En 345 y 375 px las cuatro tablas mantienen un ancho interno de 600 px dentro de contenedores de 266 px con desplazamiento horizontal. El documento permanece en 345 px, sin desbordamiento de página.

### 7.5 Navegación y menú móvil

| Verificación | Resultado |
|---|---|
| Navegar a `#metas` | Enlace “Metas” activo con `aria-current="location"` |
| Destino | `scrollY = 2739`, sección visible bajo el header |
| Desbordamiento tras navegar | 0 |
| Menú móvil abierto | `aria-expanded="true"`, 8 enlaces, panel presente |
| Bloqueo de scroll | `body` con `overflow: hidden` |
| Ancho del panel | 390 px |

### 7.6 Contraste WCAG de las combinaciones nuevas

| Combinación | Contraste | Resultado |
|---|---|---|
| Azul 700 sobre fondo azul 50 | 10.36:1 | AA |
| Verde 700 sobre verde claro | 6.18:1 | AA |
| Ámbar 700 sobre fondo ámbar claro | 4.93:1 | AA |
| Texto secundario sobre gris 100 | 7.82:1 | AA |
| Azul 800 sobre azul 100 | 11.44:1 | AA |
| Azul 700 sobre azul 100 | 9.69:1 | AA |

### 7.7 Limitación de la verificación visual

La validación se realizó mediante DOM, estilos computados, contraste, responsive, consola y revisión del CSS. **No se afirma una revisión estética basada en capturas**, porque el modelo utilizado no admite entrada de imágenes. Se recomienda una revisión visual humana antes de la entrega final.

---

## 8. Problemas encontrados y soluciones

| Problema | Solución aplicada |
|---|---|
| Las tablas de 600 px ensanchaban el documento móvil hasta 659 px | Se añadieron `min-width: 0`, `max-width: 100%` y `width: 100%` en grids, tablas y bloques contenedores |
| El contenedor de tabla no refluía dentro del grid | Se corrigió el tamaño mínimo de los hijos y se mantuvo el scroll dentro de `DataTable` |
| Selector CSS inválido `.cycleHeading)` en comunidad | Se corrigió a `.cycleHeading` |
| Importación no usada de `Callout` | Se eliminó; lint volvió a pasar sin advertencias |
| Riesgo de afirmar usos o avances no realizados | Se usó lenguaje de propuesta, evidencia prevista y responsabilidad futura |
| Extensión del contenido superior a una lectura breve | Se priorizó completitud académica; se recomienda valorar una síntesis en FASE 5 si el docente exige un límite estricto |

No quedaron problemas bloqueantes.

---

## 9. Git

| Aspecto | Resultado |
|---|---|
| Rama | `master` |
| Commit de contenido | `09e9e9b7b31bf29d93ce02077f4e6ce69eecc912` |
| Mensaje | `feat: contenido academico de las siete secciones` |
| Archivos del commit | 39 |
| Cambios | 3544 inserciones, 304 eliminaciones |
| Remotos | Ninguno |
| Despliegue | No realizado |

El presente informe se registra en un commit de documentación posterior. Git mantiene advertencias de conversión LF a CRLF propias de Windows, sin impacto funcional.

---

## 10. Requisitos cumplidos y pendientes

### 10.1 Cumplidos en esta fase

| Requisito | Estado |
|---|---|
| Contenido completo de las siete secciones | Cumplido |
| Meta SMART textual | Cumplido |
| Actividades, indicadores y evidencias previstas | Cumplido |
| Declaración de aprendizaje colaborativo individual | Cumplido |
| Protocolo futuro de seis pasos | Cumplido |
| Ciclo de comunidad | Cumplido |
| Tres herramientas oficiales con enlaces seguros | Cumplido |
| Declaración de ChatGPT y OpenCode | Cumplido |
| Modelo de OpenCode verificado | Cumplido |
| Validación humana y responsabilidad académica | Cumplido |
| Cinco preguntas de autoevaluación | Cumplido |
| Seis criterios de coevaluación futura | Cumplido |
| Ciclo de mejora continua | Cumplido |
| Relación con cognición, metacognición, motivación y proyecto integrador | Cumplido |
| Sin LocalStorage, formularios ni tareas marcables | Cumplido |
| Sin integrantes, avances, evidencias o evaluaciones inventadas | Cumplido |
| Typecheck, lint, build y preview | Cumplido |
| Responsive sin desbordamiento de página en 345 a 1425 px | Cumplido |
| Enlaces externos seguros y consola limpia | Cumplido |
| Informe de fase | Cumplido |

### 10.2 Pendientes para fases posteriores

- FASE 4: panel de metas, planificador marcable, persistencia en LocalStorage, registro de dificultades, autoevaluación interactiva, declaración de IA y reinicio con confirmación.
- FASE 5: pulido visual final, revisión de extensión y lectura, scroll spy y auditoría completa de accesibilidad.
- FASE 6: pruebas integrales y corrección de defectos.
- FASE 7: README, documentación de entrega y verificación del formato con el docente.
- Revisión visual humana.
- Confirmación docente sobre el uso de una web en lugar de Genially.
- Posible despliegue estático futuro, aún no autorizado.

---

## 11. Recomendación para la FASE 4

1. Mantener los archivos de datos y los componentes actuales.
2. Añadir estado persistente solo para el planificador, las metas y la autoevaluación.
3. Implementar el reinicio con confirmación explícita.
4. No convertir las tablas académicas en registros automáticos.
5. Conservar la distinción entre propuesta, evidencia prevista y avance real.
6. Verificar de nuevo tipo, lint, build, responsive, persistencia, accesibilidad y consola.
7. Actualizar el informe de fase sin modificar los informes anteriores.

---

## 12. Conclusión

La FASE 3 queda completada: las siete secciones tienen contenido académico propio, estructura semántica, tablas y ciclos accesibles, enlaces oficiales seguros y declaraciones honestas sobre el trabajo individual y el uso de IA. El proyecto compila, pasa typecheck y lint, arranca en desarrollo y producción, no presenta desbordamiento horizontal de página entre 345 y 1425 px y no registra errores de consola.

**Detención obligatoria:** no se inicia la FASE 4 sin autorización explícita del usuario.
