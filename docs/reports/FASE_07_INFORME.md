# FASE 07 — Documentación académica y preparación de la entrega

- **Proyecto:** Protocolo web interactivo de gestión del tiempo y metas académicas
- **Asignatura:** FISH I – Técnicas de Aprendizaje Autónomo
- **Programa:** Ingeniería en Inteligencia Artificial y Ciencia de Datos
- **Universidad:** Universidad del Cauca
- **Proyecto integrador:** Sistema inteligente para analizar datos académicos de estudiantes
- **Fecha del informe:** 13 de diciembre de 2026
**Estado de la fase:** Completada; commit de cierre pendiente al redactar este informe

---

## 1. Objetivo de la fase

Completar la documentación académica y los materiales de entrega del protocolo web, verificar que las instrucciones correspondan al producto real y dejar el repositorio preparado para el cierre, sin desplegar la aplicación ni iniciar otras fases.

La fase se apoyó en el estado validado en la Fase 6, cuyo commit `55c69b3` (`test: validate academic protocol and fix integration issues`) fue confirmado antes de comenzar.

---

## 2. Alcance y restricciones

Se creó documentación en español para el proyecto, el uso del sitio, el sustento académico, las evidencias, la entrega y la rúbrica. También se revisó el contenido real de la interfaz y se repitieron las verificaciones técnicas.

Restricciones mantenidas:

- Sin cambios en el contenido académico ni en la identidad del autor.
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

No se modificó ningún archivo de la aplicación. Los cambios se limitan a documentación.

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
- Herramientas digitales y criterios de selección.
- Uso responsable de IA.
- Autoevaluación, coevaluación prevista y mejora continua.
- Articulación con la guía anterior y el proyecto integrador.
- Alcance, límites y responsabilidades.

El documento aclara que el trabajo es individual, que la coevaluación no se realizó y que el material no se presenta como una “versión 3.0” de la guía anterior.

---

## 8. Declaración de uso de inteligencia artificial

La declaración se mantiene en la sección `IA` y se amplía en la documentación académica:

| Herramienta | Uso declarado | Modelo |
|---|---|---|
| ChatGPT | Estructuración de ideas, revisión de redacción, preguntas de estudio y comparación de alternativas. | No especificado en el proyecto. |
| OpenCode | Implementación de interfaz, revisión de estilos, detección de errores de tipos y apoyo a verificaciones técnicas. | `opencode/big-pickle`. |

Se declaran los aportes, la revisión humana, los principios de transparencia y verificación, y la responsabilidad final del estudiante. No se inventan modelos, citas o resultados. No se atribuye a la IA la autoría del protocolo ni una aprobación académica.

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

La matriz usa los estados `Cumple`, `Cumple parcialmente` y `Pendiente de validación`. Relaciona:

- Integración temática y recursos visuales.
- Gestión colaborativa y herramientas digitales.
- Uso crítico de IA y declaración.
- Organización del tiempo y metas SMART.
- Autoevaluación y mejora continua.
- Evidencias y documentación.
- Formato de entrega.

La gestión colaborativa queda en `Cumple parcialmente` porque el trabajo es individual y la coevaluación no se realizó. El formato web queda `Pendiente de validación` por la consigna original en Genially. La matriz no asigna una calificación.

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
| `npm run typecheck` | Exit 0; sin errores. |
| `npm run lint` | Exit 0; sin errores ni advertencias. |
| `npm run build` | Exit 0; 2287 módulos transformados; build en 1.04 s. |

### 12.3 Artefactos del build

| Archivo | Tamaño | Gzip |
|---|---:|---:|
| `dist/index.html` | 0.86 kB | 0.48 kB |
| `dist/assets/index-BHj6EN8R.css` | 58.06 kB | 10.24 kB |
| `dist/assets/index--j9KuXpp.js` | 337.19 kB | 102.29 kB |

### 12.4 Resultados heredados de la Fase 6

| Suite | Resultado |
|---|---|
| Pruebas funcionales integrales | 219/219 |
| Pruebas responsive y de accesibilidad | 936/936 |
| Pruebas de producción | 20/20 |
| Errores de consola, excepciones o red | 0 |

La Fase 7 no repitió las suites funcionales y de navegador. Repitió las verificaciones estáticas y el build, y comprobó la existencia y coherencia de la documentación. Los resultados de la Fase 6 se conservan como evidencia de la validación integral.

---

## 13. Git y cierre

| Aspecto | Resultado |
|---|---|
| Rama | `master` |
| Commit base confirmado | `55c69b3` — `test: validate academic protocol and fix integration issues` |
| Archivos de aplicación modificados | 0 |
| Archivos de documentación nuevos | 7 |
| Informes 1 a 6 | Sin cambios |
| Remotos | Ninguno |
| Despliegue | No realizado |
| Mensaje de cierre | `docs: complete academic protocol documentation and delivery` |

El commit de cierre se ejecuta después de redactar este informe y de completar la lista de verificación. El hash abreviado se confirma en el historial de Git con `git log -1 --oneline` y se informa en la respuesta final de la entrega.

> Un commit no puede contener su propio hash sin cambiar el contenido que lo produce. Por eso este informe registra el mensaje exacto y la rama; el identificador abreviado definitivo se verifica en el historial después de ejecutar el cierre.

---

## 14. Limitaciones y pendientes

### 14.1 Limitaciones

- La revisión visual humana de las capturas sigue pendiente.
- No se ejecutó una auditoría formal con axe o Lighthouse.
- La persistencia es local al navegador; no existe sincronización entre dispositivos.
- El modelo de ChatGPT no está especificado en el proyecto.
- El cambio de formato de Genially a web no está confirmado por el docente.

### 14.2 Pendientes externos

- Confirmar con el docente la aceptación del formato web.
- Revisar visualmente las nueve capturas.
- Ejecutar axe o Lighthouse si se solicita.
- Realizar una coevaluación real en un futuro trabajo de equipo.
- Decidir si se autoriza un despliegue estático futuro.

---

## 15. Conclusión

La Fase 7 queda completada. El proyecto cuenta con README, manual de usuario, documentación académica, índice de evidencias, lista de verificación, matriz de rúbrica e informe de cierre. La documentación se contrastó con el contenido y los controles reales de la aplicación, y las verificaciones estáticas y el build finalizaron sin errores.

No se modificó la aplicación, no se añadieron dependencias y no se alteraron los informes anteriores. El cierre mantiene pendientes las decisiones que corresponden al docente y la revisión humana que no puede sustituirse con una comprobación automatizada.
