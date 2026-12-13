# Lista de verificación de entrega

- **Proyecto:** Protocolo personal de gestión del tiempo y metas de aprendizaje
- **Fase:** 7 — documentación y preparación de la entrega
**Fecha:** 13 de diciembre de 2026

Marcar únicamente los aspectos comprobados. Los elementos que dependen de una revisión humana o de una decisión del docente permanecen sin marcar.

---

## 1. Contenido académico

- [x] La portada presenta el propósito del protocolo y su relación con el aprendizaje autónomo.
- [x] La sección `Tiempo` integra organización semanal, técnica Pomodoro, principios y ajustes.
- [x] La sección `Metas` presenta una meta SMART con criterios, actividades, indicadores y evidencias.
- [x] La sección `Colaboración` incluye compromisos y un protocolo de seis pasos.
- [x] La sección `Comunidad` explica el ciclo de compartir, interactuar, retroalimentar y mejorar.
- [x] La sección `Herramientas` analiza Google Sheets, Miro y Visual Studio Code.
- [x] La sección `IA` declara herramientas, aportes, validación humana, principios y límites.
- [x] La sección `Evaluación` contiene cinco preguntas, dificultades, criterios de coevaluación y mejora.
- [x] El contenido se articula con la guía anterior sin presentarse como una “versión 3.0”.
- [x] El trabajo se declara individual y no se inventan integrantes, reuniones ni coevaluaciones.
- [x] La coevaluación se presenta como estrategia futura, no como actividad realizada.
- [x] Se advierte que la consigna original pedía Genially y que el formato web requiere confirmación docente.

---

## 2. Documentación

- [x] `README.md` describe el proyecto, las tecnologías, los requisitos y los comandos.
- [x] El README explica las ocho rutas y las siete secciones académicas.
- [x] `docs/MANUAL_USUARIO.md` contiene diez pasos y advertencias sobre persistencia y reinicio.
- [x] `docs/DOCUMENTACION_ACADEMICA.md` desarrolla los temas y su relación con FISH I.
- [x] `docs/EVIDENCIAS.md` describe las nueve capturas y aclara el uso de datos de ejemplo.
- [x] `docs/MATRIZ_CUMPLIMIENTO_RUBRICA.md` usa los estados acordados y no asigna una nota.
- [x] `docs/reports/FASE_07_INFORME.md` documenta el cierre de la fase.
- [x] Los informes de las fases 1 a 6 permanecen intactos.
- [x] No se incluyen credenciales, secretos ni datos personales sensibles.

---

## 3. Funcionalidad del sitio

- [x] Las ocho rutas (`Inicio`, `Tiempo`, `Metas`, `Colaboración`, `Comunidad`, `Herramientas`, `IA`, `Evaluación`) están disponibles.
- [x] La navegación de escritorio y el menú móvil funcionan con teclado y ratón.
- [x] El planificador permite marcar y desmarcar actividades de la semana actual.
- [x] El historial semanal conserva las semanas anteriores sin permitir editarlas.
- [x] El registro de sesiones valida fecha y nota, y conserva los ocho registros más recientes visibles.
- [x] El registro de dificultades permite crear, editar, cancelar, eliminar y cambiar el estado.
- [x] La autoevaluación contiene cinco preguntas y guarda las respuestas.
- [x] El reinicio solicita confirmación y no elimina el contenido académico.
- [x] Los datos se conservan en el mismo navegador mediante `protocolo.gestion.v2`.
- [x] La migración y la recuperación de datos se documentan y fueron verificadas en la Fase 6.
- [x] La interfaz es responsive y mantiene el foco visible.
- [x] Se respeta la preferencia de movimiento reducido.

---

## 4. Verificación técnica

- [x] `npm run typecheck` finaliza sin errores.
- [x] `npm run lint` finaliza sin errores ni advertencias.
- [x] `npm run build` finaliza correctamente y genera `dist/`.
- [x] La Fase 6 registró 219/219 comprobaciones funcionales.
- [x] La Fase 6 registró 936/936 comprobaciones responsive y de accesibilidad.
- [x] La Fase 6 registró 20/20 comprobaciones de producción.
- [x] No se añadieron dependencias innecesarias.
- [x] No se modificó el contenido académico ni la identidad del autor.
- [x] No se realizó un despliegue no autorizado.

---

## 5. Evidencias y archivos

- [x] Existen las nueve capturas en `docs/evidence/fase-06/`.
- [x] Las capturas conservan sus nombres y no fueron alteradas.
- [x] El índice de evidencias explica que los datos visibles son ejemplos sembrados.
- [x] Los enlaces internos de la documentación apuntan a rutas existentes.
- [x] La carpeta `docs/reports/` conserva los informes anteriores.
- [x] El repositorio no contiene archivos temporales de prueba.

---

## 6. Pendientes de revisión externa

- [ ] Confirmar con el docente si la aplicación web sustituye aceptablemente la infografía en Genially.
- [ ] Realizar una revisión visual humana de las nueve capturas.
- [ ] Ejecutar una auditoría formal con axe o Lighthouse si el docente la solicita.
- [ ] Realizar una coevaluación real en un futuro trabajo de equipo.

---

## 7. Nota de cierre

El commit de cierre se ejecuta después de completar esta lista y de verificar el estado del repositorio. Su mensaje previsto es:

```text
docs: complete academic protocol documentation and delivery
```

La confirmación del commit y del estado final se registra en el [informe de la Fase 7](reports/FASE_07_INFORME.md) y en el historial de Git.
