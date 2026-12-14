# FASE 07 — Documentación académica y preparación de la entrega

- **Proyecto:** Protocolo web interactivo de gestión del tiempo y metas académicas
- **Asignatura:** FISH I – Técnicas de Aprendizaje Autónomo
- **Programa:** Ingeniería en Inteligencia Artificial y Ciencia de Datos
- **Universidad:** Universidad del Cauca
- **Proyecto integrador:** Sistema inteligente para analizar datos académicos de estudiantes
- **Fecha del informe:** 13 de diciembre de 2026
**Estado de la fase:** Ajustes de rúbrica en curso; entrega incompleta

> **Actualización:** La documentación inicial de esta fase se terminó antes de revisar la página frente a la rúbrica. Después se actualizaron el plan semanal, el enfoque individual, las herramientas, la declaración de IA y la matriz. Genially no se utilizó para elaborar el producto; el formato solicitado sigue pendiente y la entrega todavía no está lista.

---

## 1. Objetivo de la fase

Completar la documentación académica y los materiales de entrega del protocolo web, verificar que las instrucciones correspondan al producto real y dejar el repositorio preparado para el cierre, sin desplegar la aplicación ni iniciar otras fases.

La fase se apoyó en el estado validado en la Fase 6, cuyo commit `55c69b3` (`test: validate academic protocol and fix integration issues`) fue confirmado antes de comenzar.

---

## 2. Alcance y restricciones

Se creó documentación en español para el proyecto, el uso del sitio, el sustento académico, las evidencias, la entrega y la rúbrica. También se revisó el contenido real de la interfaz y se repitieron las verificaciones técnicas.

Restricciones mantenidas en la actualización:

- Se conserva la identidad del autor; el contenido relacionado con la rúbrica sí fue actualizado.
- Sin nuevas dependencias.
- Sin backend, cuentas ni servicios externos de datos.
- Sin despliegue ni publicación.
- Sin modificación de los informes de las fases 1 a 6.
- Sin atribuir al trabajo actividades colaborativas o coevaluaciones no realizadas.
- Sin afirmar que el cambio de Genially a web está autorizado.

---

## 3. Actividades realizadas

1. Revisión de los informes de las fases 1 a 6 y del estado de Git.
2. Confirmación del commit de la Fase 6 y de la ausencia de cambios rastreados al iniciar.
3. Revisión del contenido de `src/data/` y de los componentes de seguimiento.
4. Verificación de las ocho rutas, los textos de navegación y los controles interactivos.
5. Confirmación de las versiones de Node.js y npm del entorno.
6. Creación del README del proyecto.
7. Creación del manual de usuario.
8. Creación de la documentación académica.
9. Creación del índice de evidencias.
10. Creación de la lista de verificación de entrega.
11. Creación de la matriz de cumplimiento de la rúbrica.
12. Verificación de enlaces relativos, archivos y ausencia de secretos.
13. Ejecución de typecheck, lint y build.
14. Creación del presente informe.
15. Revisión de coherencia con la rúbrica e identificación de brechas en Genially, colaboración, seguimiento y declaración de IA.
16. Actualización del plan de cinco sesiones, el enfoque individual y los enlaces de herramientas.
17. Actualización del README, la documentación académica, la matriz y la lista de verificación.
18. Implementación de un mapa radial interactivo y responsive para navegar las ocho rutas del sitio.

---

## 4. Archivos creados y actualizados

### 4.1 Archivos nuevos

| Archivo | Propósito |
|---|---|
| `README.md` | Presentación, tecnologías, requisitos, comandos, secciones y límites del proyecto. |
| `docs/MANUAL_USUARIO.md` | Diez pasos de uso, advertencias de persistencia y solución de problemas. |
| `docs/DOCUMENTACION_ACADEMICA.md` | Sustento académico y articulación con FISH I y el proyecto integrador. |
| `docs/EVIDENCIAS.md` | Índice y lectura de las nueve capturas de la Fase 6. |
| `docs/LISTA_VERIFICACION_ENTREGA.md` | Comprobaciones de contenido, documentación, funcionalidad y entrega. |
| `docs/MATRIZ_CUMPLIMIENTO_RUBRICA.md` | Relación entre criterios, evidencias y estados de cumplimiento. |
| `docs/reports/FASE_07_INFORME.md` | Informe de cierre de la fase. |

### 4.2 Archivos modificados

En la actualización posterior se modificaron archivos de contenido y presentación, además de la documentación. La verificación técnica del estado actualizado se registra en la sección 12.

### 4.3 Archivos eliminados

No se eliminó ningún archivo.

### 4.4 Dependencias

No se añadieron ni actualizaron dependencias. Se conservan React 19.3.1, Vite 8.4.2, TypeScript 5.9.3, Lucide React 1.89.0 y el resto de versiones declaradas en `package.json`.

---

## 5. Documentación del proyecto

El `README.md` incluye:

- Identidad general del protocolo y contexto académico.
- Advertencia sobre el formato web frente a la consigna original en Genially.
- Versión del paquete y estado del proyecto.
- Tecnologías realmente utilizadas.
- Requisitos de Node.js y npm.
- Comandos de instalación, desarrollo, build, vista previa, typecheck y lint.
- Explicación de las ocho rutas y las siete secciones académicas.
- Funcionalidades del planificador, las sesiones, las dificultades, la autoevaluación y el reinicio.
- Clave de persistencia, esquema, límites y ausencia de sincronización.
- Estructura de carpetas y enlaces a la documentación de entrega.
- Limitaciones y declaración resumida de uso de IA.

No se documentaron funciones inexistentes ni servicios que el proyecto no utiliza.

---

## 6. Manual de usuario

El manual contiene diez pasos:

1. Reconocer la estructura de la página.
2. Navegar entre las ocho secciones.
3. Usar el planificador semanal.
4. Registrar una sesión de estudio.
5. Consultar el avance de la meta SMART.
6. Registrar una dificultad.
7. Editar o eliminar una dificultad.
8. Completar la autoevaluación.
9. Entender el guardado y los avisos.
10. Reiniciar el seguimiento o cambiar de dispositivo.

Se documentaron únicamente controles existentes, con sus nombres visibles, validaciones y límites. Se incluyeron advertencias sobre fechas futuras, campos obligatorios, pérdida de datos, alcance del reinicio y persistencia local.

---

## 7. Documentación académica

La documentación desarrolla:

- Aprendizaje autónomo y autorregulación.
- Metacognición y motivación.
- Gestión del tiempo, propuesta semanal y Pomodoro.
- Meta SMART, actividades, indicadores y evidencias.
- Compromisos y protocolo de colaboración.
- Comunidad de aprendizaje.
- Herramientas digitales y medidas de cuidado.
- Declaración de uso de IA y revisión realizada.
- Autoevaluación, dificultades y mejora continua.
- Articulación con la guía anterior y el proyecto integrador.
- Alcance, límites y responsabilidades.

El documento presenta la actividad como individual y registra las acciones realizadas sin atribuir reuniones ni aportes grupales. Tampoco presenta el material como una “versión 3.0” de la guía anterior.

---

## 8. Declaración de uso de inteligencia artificial

La declaración se mantiene en la sección `IA` y se amplía en la documentación académica:

| Herramienta | Uso declarado | Modelo |
|---|---|---|
| ChatGPT | Lo utilicé como apoyo; revisé sus sugerencias con la rúbrica y corregí alucinaciones que no correspondían a la actividad. | Predeterminado/estándar. |
| Copilot en VS Code | Lo utilicé para actualizar técnicamente el sitio y su documentación. | Predeterminado/estándar. |

Revisé las sugerencias de ChatGPT con la rúbrica y corregí alucinaciones que no correspondían a la actividad. Los modelos se declaran como predeterminados/estándar.

---

## 9. Evidencias

Se verificó la existencia de las nueve capturas en `docs/evidence/fase-06/` y se creó `docs/EVIDENCIAS.md` con:

- Nombre, tamaño y contenido de cada imagen.
- Relación con las comprobaciones de la Fase 6.
- Aclaración de que los datos visibles son ejemplos sembrados en LocalStorage.
- Advertencia de que la revisión visual humana y la auditoría formal quedan pendientes.

Las imágenes no fueron alteradas. Sus dimensiones son 1440 px de ancho en escritorio y 390 px en móvil, con alturas variables según el contenido.

---

## 10. Matriz de cumplimiento

La matriz usa los estados `Cumple`, `Cumple parcialmente`, `Pendiente de validación` y `Pendiente de completar`. Relaciona:

- Integración temática y recursos visuales.
- Gestión colaborativa y herramientas digitales.
- Uso crítico de IA y declaración.
- Organización del tiempo y metas SMART.
- Autoevaluación y mejora continua.
- Evidencias y documentación.
- Formato de entrega.

La actividad es individual; no se atribuyen experiencias grupales. El formato queda pendiente porque no se elaboró el producto Genially solicitado. La matriz no asigna una calificación.

---

## 11. Lista de verificación

La lista cubre contenido académico, documentación, funcionalidad, verificación técnica, evidencias y pendientes externos. Los elementos que dependen del docente o de una revisión humana permanecen sin marcar. El cierre del repositorio se documenta en la sección 13.

---

## 12. Verificación técnica

### 12.1 Entorno

| Aspecto | Resultado |
|---|---|
| Node.js | `v24.12.0` |
| npm | `11.15.0` |
| Sistema | Windows |
| Navegador de referencia de la Fase 6 | Chrome `158.0.8127.109` |

### 12.2 Comandos ejecutados

| Comando | Resultado |
|---|---|
| `npm run typecheck` | Incluido en `npm run build`; TypeScript finalizó sin errores. |
| `npm run lint` | Ejecutado después de los ajustes; exit 0, sin errores ni advertencias. |
| `npm run build` | Ejecutado después de los ajustes; exit 0, 2287 módulos transformados; build en 1.10 s. |

### 12.3 Artefactos del build

| Archivo | Tamaño | Gzip |
|---|---:|---:|
| `dist/index.html` | 0.86 kB | 0.48 kB |
| `dist/assets/index-D6j2YcsU.css` | 58.22 kB | 10.26 kB |
| `dist/assets/index-b3RaoDDx.js` | 335.32 kB | 101.74 kB |

### 12.4 Resultados heredados de la Fase 6

| Suite | Resultado |
|---|---|
| Pruebas funcionales integrales | 219/219 |
| Pruebas responsive y de accesibilidad | 936/936 |
| Pruebas de producción | 20/20 |
| Errores de consola, excepciones o red | 0 |

La revisión posterior volvió a ejecutar lint y build/typecheck. Las suites funcionales y de navegador 219/219, 936/936 y 20/20 son resultados heredados de la Fase 6, no pruebas repetidas después de los cambios actuales.

---

## 13. Git y cierre

| Aspecto | Resultado |
|---|---|
| Rama | `master` |
| Commit base confirmado | `55c69b3` — `test: validate academic protocol and fix integration issues` |
| Archivos de aplicación modificados | Se actualizaron contenido y componentes en la revisión posterior; ver `git status` para el total vigente. |
| Archivos de documentación nuevos | 7 |
| Informes 1 a 6 | Sin cambios |
| Remotos | Ninguno |
| Despliegue | No realizado |
| Commit de cierre | No creado; esta actualización no solicita un commit. |

El informe describe el estado de trabajo actual; el repositorio conserva los cambios sin commit.

---

## 14. Limitaciones y pendientes

### 14.1 Limitaciones

- La revisión visual humana de las capturas sigue pendiente.
- No se ejecutó una auditoría formal con axe o Lighthouse.
- La persistencia es local al navegador; no existe sincronización entre dispositivos.
- Los modelos de ChatGPT y Copilot se declaran como predeterminados/estándar.
- Revisé las sugerencias de ChatGPT con la rúbrica y corregí alucinaciones que no correspondían a la actividad; no se atribuyen aprendizajes no confirmados.
- Genially no se utilizó para elaborar el producto solicitado.

### 14.2 Pendientes externos

- Personalizar y probar los ocho puntos interactivos de Genially y comprobar el recorrido de cinco minutos.
- Revisar visualmente las nueve capturas.
- Ejecutar axe o Lighthouse si se solicita.
- Decidir si se autoriza un despliegue estático futuro.

---

## 15. Conclusión

La documentación inicial de la Fase 7 fue elaborada, pero los ajustes posteriores de rúbrica siguen abiertos. El proyecto cuenta con README, manual, documentación académica, índice de evidencias, lista de verificación, matriz e informe; aún no cuenta con el producto Genially solicitado.

No se añadieron dependencias ni se alteraron los informes de las fases 1 a 6. El cierre requiere terminar y probar la infografía y ejecutar las verificaciones técnicas sobre el estado actual.
