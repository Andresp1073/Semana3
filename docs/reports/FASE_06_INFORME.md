# FASE 06 — Pruebas integrales y corrección de defectos

**Proyecto:** Protocolo web interactivo de gestión del tiempo y metas académicas
**Asignatura:** FISH I – Técnicas de Aprendizaje Autónomo
**Programa:** Ingeniería en Inteligencia Artificial y Ciencia de Datos
**Universidad:** Universidad del Cauca
**Proyecto integrador:** Sistema inteligente para analizar datos académicos de estudiantes
**Fecha del informe:** 13 de diciembre de 2026
**Estado de la fase:** Completada; pendiente de commit al cierre de la verificación

---

## 1. Objetivo de la fase

Ejecutar una verificación integral del protocolo web, comprobar el cumplimiento del protocolo académico, corregir los defectos encontrados, registrar evidencias y dejar la aplicación lista para la entrega, sin iniciar la FASE 7 ni realizar despliegues.

La fase se apoyó en el estado entregado por la FASE 5, cuyo commit `46d3662` (`style: polish academic protocol interface and accessibility`) fue confirmado en el historial de Git antes de comenzar las pruebas.

---

## 2. Alcance y método

Se verificaron las ocho rutas de la aplicación, los flujos de seguimiento, la persistencia local, la migración de datos, la recuperación ante errores, el comportamiento responsive y la accesibilidad. Las pruebas se ejecutaron en Chrome `158.0.8127.109` mediante el protocolo de depuración de Chrome (CDP) y un perfil aislado.

Se mantuvieron las restricciones del proyecto:

- Sin backend, cuentas, servicios externos de datos ni nuevas dependencias.
- Sin cambios en el contenido académico ni en la identidad del autor.
- Conservación de la clave `protocolo.gestion.v2` y del esquema `2`.
- Verificación del build de producción servido en `http://127.0.0.1:4173/`.

La FASE 7 no se inició. Tampoco se realizó despliegue, publicación ni modificación de los informes anteriores.

---

## 3. Actividades realizadas

1. Revisión del estado de la FASE 5 y confirmación del commit `46d3662`.
2. Preparación de un entorno de Chrome headless aislado y de utilidades CDP para interactuar con la aplicación.
3. Verificación de las ocho rutas, los enlaces de navegación, los anclajes internos y el enlace “Saltar al contenido”.
4. Comprobación de que solo se monta la sección activa y de que cada vista conserva un único `h1`.
5. Verificación del planificador semanal, sus marcas, el historial y la eliminación de semanas vacías.
6. Simulación del cambio de semana y del cambio de año.
7. Pruebas de creación, edición, cancelación, eliminación, validación y persistencia de sesiones.
8. Pruebas equivalentes sobre el registro de dificultades y sus estados.
9. Verificación de las cinco preguntas de autoevaluación, el guardado y la persistencia.
10. Pruebas de migración v1 a v2, reparación de datos parcialmente válidos y respaldo de datos corruptos.
11. Simulación de almacenamiento no disponible y comprobación de los avisos.
12. Verificación del reinicio de seguimiento, su confirmación, cancelación y retorno de foco.
13. Auditoría responsive y de accesibilidad en siete anchos de pantalla.
14. Verificación del menú móvil, de los formularios móviles y de la preferencia de movimiento reducido.
15. Revisión de consola, excepciones, red y respuestas inválidas durante todas las suites.
16. Ejecución de typecheck, lint y build de producción.
17. Prueba de humo contra el build servido con `vite preview`.
18. Captura de nueve evidencias en `docs/evidence/fase-06/`.
19. Corrección del defecto de foco detectado en el campo de fecha.
20. Creación del presente informe.

---

## 4. Cambios implementados

### 4.1 Corrección del foco en el campo de fecha

La auditoría de teclado detectó que, al recorrer con Tab los segmentos internos del control nativo `input[type="date"]`, el elemento activo seguía siendo un `INPUT`, pero las pseudoclases `:focus` y `:focus-visible` no coincidían con el contenedor visible. Como consecuencia, el campo no mostraba el contorno de foco aunque una de sus partes internas estuviera activa.

Se añadió `:focus-within` al selector del campo de fecha en `src/components/tracking/StudySessions.module.css`:

```css
.field input:focus-visible,
.field textarea:focus-visible,
.field input[type="date"]:focus-within {
  border-color: var(--color-primary-400);
  outline: 3px solid var(--color-primary-200);
  outline-offset: 1px;
}
```

Con ello, el campo completo muestra el mismo contorno de 3 px mientras cualquiera de sus segmentos internos conserva el foco. La corrección es exclusivamente visual y no altera el valor, la validación ni la persistencia de la fecha.

### 4.2 Ajustes de la verificación, no del producto

Durante la auditoría se corrigieron dos falsos negativos del arnés de pruebas:

- La comparación de desbordamiento usaba `documentElement.clientWidth`, que excluye la barra de desplazamiento y producía un falso fallo a 320 px. Se cambió a `window.innerWidth`, que representa el ancho real de la ventana.
- La lectura del estilo de foco ocurría antes de que el navegador actualizara el estado tras pulsar Tab. Se añadió una espera breve entre la pulsación y la lectura.

También se mejoró la activación de botones con Enter en las utilidades CDP y se hicieron más tolerantes los selectores de etiquetas y los mensajes de almacenamiento. Estos cambios pertenecen a los scripts temporales de verificación y no al código de la aplicación.

### 4.3 Sin cambios funcionales adicionales

No fue necesario modificar componentes, tipos, estado, almacenamiento, contenido académico ni estilos globales. El único archivo rastreado modificado en `src` es la hoja de estilos del formulario de sesiones.

---

## 5. Archivos y arquitectura

### 5.1 Archivos modificados

| Archivo | Cambio |
|---|---|
| `src/components/tracking/StudySessions.module.css` | Foco visible del campo de fecha mediante `:focus-within` |

### 5.2 Archivos nuevos

| Archivo | Uso |
|---|---|
| `docs/reports/FASE_06_INFORME.md` | Informe de la fase |
| `docs/evidence/fase-06/01-inicio-desktop.png` | Evidencia de la portada en escritorio |
| `docs/evidence/fase-06/02-tiempo-desktop.png` | Evidencia del planificador en escritorio |
| `docs/evidence/fase-06/03-metas-desktop.png` | Evidencia de metas y sesiones en escritorio |
| `docs/evidence/fase-06/04-evaluacion-desktop.png` | Evidencia de evaluación en escritorio |
| `docs/evidence/fase-06/05-menu-movil.png` | Evidencia del menú móvil desplegado |
| `docs/evidence/fase-06/06-sesiones-movil.png` | Evidencia de sesiones en móvil |
| `docs/evidence/fase-06/07-formulario-sesion-movil.png` | Evidencia del formulario de sesión en móvil |
| `docs/evidence/fase-06/08-autoevaluacion-movil.png` | Evidencia de autoevaluación en móvil |
| `docs/evidence/fase-06/09-dificultades-movil.png` | Evidencia de dificultades en móvil |

### 5.3 Archivos eliminados

No se eliminó ningún archivo.

### 5.4 Dependencias

No se añadieron dependencias. Se conservan React 19.3.1, Vite 8.4.2, TypeScript 5.9.3 y Lucide React 1.89.0. Los scripts de prueba son temporales y no forman parte del repositorio ni del bundle.

---

## 6. Matriz de las quince comprobaciones

| N.º | Comprobación | Resultado |
|---|---|---|
| C01 | Ocho rutas, enlaces, anclajes y enlace de salto | Cumple: rutas y hashes correctos, 8 enlaces visibles, enlace de salto con `#contenido` |
| C02 | Contenido académico e identidad del autor | Cumple: contenido conservado y autor visible en portada y pie |
| C03 | Planificador semanal e histórico | Cumple: marcas por semana, historial de solo lectura y eliminación de semanas vacías |
| C04 | Cambio automático de semana y de año | Cumple: semana `2026-12-07` y transición domingo `2027-01-03` a lunes `2027-01-04` |
| C05 | Registro de sesiones | Cumple: crear, editar, cancelar, borrar, validar, limitar y persistir |
| C06 | Registro de dificultades | Cumple: CRUD, estados `pendiente`/`en-proceso`/`resuelta`, conteos, límites y persistencia |
| C07 | Autoevaluación | Cumple: 5 preguntas, 4000 caracteres por respuesta, guardado, persistencia y ausencia de calificaciones |
| C08 | Esquema v2, migración v1, reparación y respaldos | Cumple: migración sin pérdida, reparación de campos y copias corruptas |
| C09 | Fallo de almacenamiento | Cumple: aviso visible y lectura funcional aunque falle la escritura |
| C10 | Reinicio del seguimiento | Cumple: confirmación, cancelación, borrado, aviso y retorno de foco |
| C11 | Responsive de escritorio | Cumple: 320–1440 px sin desbordamiento horizontal ni pérdida de estructura |
| C12 | Navegación y formularios móviles | Cumple: menú accesible con Enter, formularios utilizables y sin desbordamiento |
| C13 | Accesibilidad y teclado | Cumple: 936/936 comprobaciones, contraste sin fallos, objetivos táctiles y foco visible |
| C14 | Consola, excepciones y red | Cumple: 0 incidencias en integración, auditoría y producción |
| C15 | Typecheck, lint, build y producción | Cumple: tres comandos exitosos y prueba de humo 20/20 contra el build |

---

## 7. Pruebas ejecutadas y resultados

### 7.1 Verificación estática y build

| Prueba | Comando | Resultado |
|---|---|---|
| TypeScript | `npm run typecheck` | Exit 0, sin errores |
| ESLint | `npm run lint` | Exit 0, sin errores ni advertencias |
| Build | `npm run build` | Exit 0, 2287 módulos, 1.15 s |
| CSS de producción | `dist/assets/index-BHj6EN8R.css` | 58.06 kB, 10.24 kB gzip |
| JS de producción | `dist/assets/index--j9KuXpp.js` | 337.19 kB, 102.29 kB gzip |

### 7.2 Pruebas funcionales integrales

La suite integral se ejecutó contra el servidor de desarrollo y finalizó con **219/219 comprobaciones aprobadas**. No hubo fallos, excepciones, errores de consola, fallos de red ni respuestas inválidas.

| Grupo | Comprobaciones |
|---|---|
| Navegación y enlaces | 83/83 |
| Planificador semanal | 20/20 |
| Cambio automático de semana y año | 6/6 |
| Registro de sesiones | 22/22 |
| Registro de dificultades | 22/22 |
| Autoevaluación | 16/16 |
| Almacenamiento, migración y recuperación | 30/30 |
| Reinicio de seguimiento | 20/20 |

La suite comprobó, entre otros aspectos:

- Correspondencia entre hash, sección activa, título y cantidad de `h1`.
- Navegación por los ocho enlaces y por los llamados a la acción internos.
- Marcas del planificador, persistencia, historial y límite de semana.
- Creación, edición, cancelación y borrado de sesiones y dificultades.
- Validación de longitudes y conservación de los límites académicos.
- Confirmaciones inline, retorno de foco y persistencia tras recargar.
- Migración de días, sesiones, dificultades y respuestas desde v1.
- Respaldos `protocolo.gestion.v2.corrupt` y `protocolo.gestion.v1.corrupt`.
- Reparación de días duplicados, semanas inválidas, registros incompletos y estados desconocidos.
- Aviso y continuidad de la interfaz cuando el almacenamiento no está disponible.
- Reinicio completo sin eliminar el contenido académico.

### 7.3 Auditoría responsive y de accesibilidad

La auditoría finalizó con **936/936 comprobaciones aprobadas** en siete anchos y ocho secciones.

| Grupo | Comprobaciones |
|---|---|
| Ancho 320 px | 122/122 |
| Ancho 375 px | 122/122 |
| Ancho 390 px | 130/130 |
| Ancho 768 px | 130/130 |
| Ancho 1024 px | 122/122 |
| Ancho 1120 px | 122/122 |
| Ancho 1440 px | 130/130 |
| Punto de ruptura de navegación | 4/4 |
| Menú móvil y teclado | 25/25 |
| Movimiento reducido | 2/2 |
| Secuencia de tabulación | 24/24 |
| Resumen global | 3/3 |

| Métrica | Resultado |
|---|---|
| Registros de estructura y desbordamiento | 56 |
| Muestras de texto evaluadas para contraste | 2084 |
| Fallos de contraste | 0 |
| Controles interactivos analizados | 560 |
| Controles por debajo de 24 × 24 px | 0 |
| Registros de teclado | 8 |
| Paradas de tabulación verificadas | 127 |
| Controles enfocados sin indicador visible | 0 |

Se revisaron las ocho secciones en cada ancho, la jerarquía de encabezados, los IDs duplicados, los nombres accesibles, las imágenes con `alt`, las tablas con `caption`, el orden de tabulación, el menú móvil y la preferencia `prefers-reduced-motion`. El contorno de foco se comprobó con estilos computados y la corrección del campo de fecha quedó incluida en la auditoría final.

La comprobación de contraste utilizó estilos computados, composición de fondos con transparencia y umbrales WCAG AA para texto normal y grande. No sustituye una auditoría formal con axe o Lighthouse.

### 7.4 Prueba de producción

El build se sirvió con `vite preview` en `http://127.0.0.1:4173/`. La prueba de humo finalizó con **20/20 comprobaciones aprobadas**:

| Área | Resultado |
|---|---|
| Ocho rutas: ruta, contenido, `h1` y ausencia de desbordamiento | 16/16 |
| Navegación móvil y ausencia de desbordamiento | 1/1 |
| Apertura del menú móvil con Enter | 1/1 |
| Persistencia de autoevaluación tras recarga | 1/1 |
| Consola, excepciones, red y respuestas inválidas | 1/1 |

El servidor de vista previa se detuvo al finalizar. No se desplegó la aplicación.

---

## 8. Evidencias

Las capturas se generaron con datos de ejemplo sembrados en LocalStorage para mostrar el planificador, una sesión, una dificultad y respuestas de autoevaluación. No se incorporaron datos ficticios al código ni al estado inicial de la aplicación.

| Evidencia | Contenido |
|---|---|
| `01-inicio-desktop.png` | Portada y ficha del protocolo en escritorio |
| `02-tiempo-desktop.png` | Planificador semanal y progreso |
| `03-metas-desktop.png` | Meta SMART y registro de sesiones |
| `04-evaluacion-desktop.png` | Autoevaluación y registro de dificultades |
| `05-menu-movil.png` | Menú móvil desplegado |
| `06-sesiones-movil.png` | Registro de sesiones en móvil |
| `07-formulario-sesion-movil.png` | Formulario de sesión en móvil |
| `08-autoevaluacion-movil.png` | Autoevaluación en móvil |
| `09-dificultades-movil.png` | Registro de dificultades en móvil |

---

## 9. Problemas encontrados y soluciones

| Problema | Clasificación | Solución aplicada |
|---|---|---|
| El campo de fecha no mostraba contorno al enfocar un segmento interno | Defecto real de accesibilidad visual | Se añadió `:focus-within` al selector del campo |
| Falso fallo de desbordamiento a 320 px | Incidencia del arnés | Se comparó con `window.innerWidth` |
| Lectura de foco anterior a la actualización del navegador | Incidencia del arnés | Se añadió espera tras Tab |
| Enter no activaba algunos botones en las pruebas | Incidencia del arnés | Se enviaron `keyDown`, texto y `keyUp` correctamente |
| Diferencias de mayúsculas y espacios en etiquetas y conteos | Incidencia del arnés | Se normalizaron los selectores y las comparaciones |

No quedaron defectos bloqueantes en las pruebas ejecutadas. La única modificación de producto fue la corrección del foco del campo de fecha.

---

## 10. Git

| Aspecto | Resultado |
|---|---|
| Rama | `master` |
| Commit de FASE 5 confirmado | `46d3662` — `style: polish academic protocol interface and accessibility` |
| Archivos rastreados modificados | 1 |
| Archivos nuevos | 10 (informe y nueve evidencias) |
| Remotos | Ninguno |
| Despliegue | No realizado |
| FASE 7 | No iniciada |
| Estado | Cambios locales; commit de cierre pendiente al redactar este informe |

Git mantiene advertencias de conversión LF a CRLF propias de Windows, sin impacto funcional.

Al redactar este informe, el commit de FASE 6 aún no se había ejecutado. El mensaje previsto es `test: validate academic protocol and fix integration issues`.

---

## 11. Limitaciones y pendientes

### 11.1 Limitaciones de la verificación

- **No se afirma una revisión estética basada en píxeles.** Las capturas se generaron y conservaron como evidencia, pero no pudieron inspeccionarse visualmente con las herramientas disponibles. Se recomienda una revisión humana antes de la entrega final.
- No se ejecutó una auditoría formal con axe o Lighthouse. La revisión de contraste, nombres accesibles, estructura, objetivos táctiles y foco se realizó con comprobaciones automatizadas propias.
- La persistencia es local al navegador por diseño. No se probó sincronización entre dispositivos porque el proyecto no incluye backend ni cuentas.

### 11.2 Pendientes para fases posteriores

- Revisión visual humana de las nueve capturas.
- Auditoría formal con axe o Lighthouse si el docente la solicita.
- FASE 7: README, documentación de entrega y verificación del formato con el docente.
- Confirmación docente sobre el uso de una web en lugar de Genially.
- Posible despliegue estático futuro, aún no autorizado.

---

## 12. Conclusión

La FASE 6 queda completada. Las pruebas integrales confirmaron el funcionamiento de la navegación, el planificador, las sesiones, las dificultades, la autoevaluación, la persistencia, la migración, la recuperación y el reinicio del seguimiento. También se verificó el build de producción y se conservaron nueve evidencias.

Se detectó y corrigió un defecto real de accesibilidad visual en el campo de fecha. Las demás incidencias correspondieron al arnés de pruebas y quedaron resueltas sin modificar la aplicación.

El resultado final es de 219/219 comprobaciones funcionales, 936/936 comprobaciones responsive y de accesibilidad, y 20/20 comprobaciones de producción, con typecheck, lint y build sin errores. No se inició la FASE 7 ni se realizó despliegue alguno.
