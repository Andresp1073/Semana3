# Índice de evidencias

- **Fase:** 6 — pruebas integrales y corrección de defectos
- **Fecha del informe asociado:** 13 de diciembre de 2026
**Carpeta:** `docs/evidence/fase-06/`

Las nueve capturas documentan la verificación de la interfaz en escritorio y móvil. Se generaron en Chrome `158.0.8127.109`, mediante un perfil aislado y el protocolo de depuración de Chrome (CDP). Ninguna imagen fue editada después de la captura.

> **Datos de ejemplo.** Para que las capturas mostraran el planificador, una sesión, una dificultad y respuestas de autoevaluación, se sembraron datos de ejemplo en LocalStorage. Esos datos no forman parte del estado inicial del sitio ni del código de la aplicación. La aplicación inicia vacía cuando no existe información guardada.

---

## 1. Capturas de escritorio

| N.º | Archivo | Tamaño | Contenido |
|---|---|---|---|
| 01 | [01-inicio-desktop.png](evidence/fase-06/01-inicio-desktop.png) | 1440 × 1529 px | Portada, propósito, ficha académica, destacados y llamados a la acción. |
| 02 | [02-tiempo-desktop.png](evidence/fase-06/02-tiempo-desktop.png) | 1440 × 3382 px | Organización del tiempo, propuesta semanal y planificador. |
| 03 | [03-metas-desktop.png](evidence/fase-06/03-metas-desktop.png) | 1440 × 3557 px | Meta SMART, criterios, actividades y registro de sesiones. |
| 04 | [04-evaluacion-desktop.png](evidence/fase-06/04-evaluacion-desktop.png) | 1440 × 4807 px | Autoevaluación, registro de dificultades y cierre del protocolo. |

Las capturas de escritorio se tomaron a 1440 px de ancho. La altura variable corresponde al contenido completo de cada sección.

---

## 2. Capturas móviles

| N.º | Archivo | Tamaño | Contenido |
|---|---|---|---|
| 05 | [05-menu-movil.png](evidence/fase-06/05-menu-movil.png) | 390 × 844 px | Menú móvil desplegado y navegación por las ocho rutas. |
| 06 | [06-sesiones-movil.png](evidence/fase-06/06-sesiones-movil.png) | 390 × 1000 px | Registro de sesiones y progreso en ancho móvil. |
| 07 | [07-formulario-sesion-movil.png](evidence/fase-06/07-formulario-sesion-movil.png) | 390 × 844 px | Formulario de sesión, fecha, nota y botón de registro. |
| 08 | [08-autoevaluacion-movil.png](evidence/fase-06/08-autoevaluacion-movil.png) | 390 × 900 px | Cinco preguntas de autoevaluación en móvil. |
| 09 | [09-dificultades-movil.png](evidence/fase-06/09-dificultades-movil.png) | 390 × 900 px | Registro de dificultades, estados y acciones en móvil. |

Las capturas móviles se tomaron a 390 px de ancho. La altura variable corresponde al contenido visible de cada vista.

---

## 3. Relación con las pruebas

| Evidencia | Comprobación asociada |
|---|---|
| 01 Inicio | Portada, identidad académica, navegación y llamados a la acción. |
| 02 Tiempo | Planificador semanal, actividades y progreso. |
| 03 Metas | Meta SMART y registro de sesiones. |
| 04 Evaluación | Autoevaluación y registro de dificultades en escritorio. |
| 05 Menú móvil | Apertura del menú y acceso a las ocho rutas. |
| 06 Sesiones móvil | Legibilidad y estructura del registro de sesiones. |
| 07 Formulario móvil | Uso del formulario de sesión en ancho reducido. |
| 08 Autoevaluación móvil | Formulario de cinco preguntas en móvil. |
| 09 Dificultades móvil | Registro de dificultades y estados en móvil. |

Los resultados completos de las pruebas se documentan en el [informe de la Fase 6](reports/FASE_06_INFORME.md): 219/219 comprobaciones funcionales, 936/936 comprobaciones responsive y de accesibilidad, y 20/20 comprobaciones de producción.

---

## 4. Lectura correcta de las evidencias

- Las capturas son evidencia de la interfaz y de su contenido en el momento de la prueba.
- No sustituyen una revisión estética basada en píxeles ni una auditoría formal con axe o Lighthouse.
- La altura de cada imagen depende del contenido completo de la sección y no representa el alto de una pantalla física.
- Los datos visibles son ejemplos sembrados para la prueba; no son datos personales ni el estado inicial de la aplicación.
- La revisión visual humana de las capturas queda como una verificación complementaria antes de la entrega final.

---

## 5. Conservación

Las imágenes se conservan en `docs/evidence/fase-06/` con sus nombres originales. No se eliminaron, recortaron ni reemplazaron durante la Fase 7. Cualquier actualización visual futura debe generar nuevas capturas y no modificar las existentes sin dejar constancia.
