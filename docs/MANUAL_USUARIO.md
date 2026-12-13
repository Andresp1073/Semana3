# Manual de usuario

- **Aplicación:** Protocolo personal de gestión del tiempo y metas de aprendizaje
- **Asignatura:** FISH I – Técnicas de Aprendizaje Autónomo
**Uso previsto:** consulta del protocolo académico y seguimiento personal en un navegador moderno.

Este manual describe únicamente controles que existen en la aplicación. El sitio no requiere cuenta, no envía datos a un servidor y no genera calificaciones.

---

## Antes de comenzar

- Abrir la aplicación en un navegador moderno. Si se ejecuta localmente, iniciar con `npm run dev` y utilizar la dirección que muestra Vite.
- El seguimiento se guarda en el navegador utilizado. Cambiar de navegador, equipo o perfil puede hacer que los registros no aparezcan.
- La aplicación inicia con el seguimiento vacío cuando no existe información guardada.
- Los datos de ejemplo de las capturas de evidencia no forman parte del estado inicial del sitio.

---

## Paso 1. Reconocer la estructura de la página

Al abrir la aplicación se muestra la portada `Inicio`, con el título del protocolo, su propósito y tres destacados. La cabecera contiene la marca del proyecto, la navegación y, en pantallas pequeñas, el botón para abrir el menú.

Elementos generales:

- **Saltar al contenido:** enlace de accesibilidad que lleva el foco al contenido principal.
- **Protocolo de aprendizaje:** marca que regresa a `Inicio`.
- **Menú de navegación:** permite ir a cualquiera de las ocho rutas.
- **Pie de página:** muestra el contexto académico, el proyecto integrador, el reinicio del seguimiento y el enlace `Volver al inicio`.

> El sitio cambia de sección sin recargar una página nueva. La dirección del navegador conserva el fragmento de la sección, por ejemplo `#tiempo`.

---

## Paso 2. Navegar entre las ocho secciones

En escritorio, usar los enlaces de la barra superior. En pantallas pequeñas:

1. Pulsar el botón **Abrir menú de navegación**.
2. Elegir una sección: `Inicio`, `Tiempo`, `Metas`, `Colaboración`, `Comunidad`, `Herramientas`, `IA` o `Evaluación`.
3. El menú se cierra después de elegir una opción.

La sección activa se resalta en la navegación. También se puede usar `Volver al inicio` desde el pie de página. El botón del menú móvil cambia a **Cerrar menú de navegación** cuando está abierto, y la tecla `Escape` lo cierra.

> La portada y las siete secciones académicas comparten una sola página. Los botones `Explorar las secciones` y `Ver meta SMART` de la portada llevan a las rutas correspondientes.

---

## Paso 3. Usar el planificador semanal

El planificador se encuentra en la sección `Tiempo`.

1. Revisar las cinco actividades semanales, sus días y su duración.
2. Pulsar **Marcar** en una actividad cuando realmente se haya completado.
3. El botón cambia a **Realizada** y el progreso aumenta.
4. Pulsar de nuevo para desmarcarla si se necesita corregir la semana actual.

La barra muestra cuántas de las cinco actividades están completas. Si existen semanas anteriores con registros, se habilita **Historial semanal**, donde se consulta la fecha y el número de actividades completadas. Ese historial es de solo lectura.

> Las marcas se separan por semana. Al comenzar una semana nueva, el planificador muestra esa semana vacía y conserva las anteriores en el historial. Las semanas sin actividades no se conservan.

---

## Paso 4. Registrar una sesión de estudio

El registro de sesiones se encuentra en la sección `Metas`, dentro del bloque **Registro de sesiones**.

1. Elegir la **Fecha de la sesión**. No se permiten fechas futuras.
2. Escribir una **Nota de cierre** de hasta 800 caracteres. El contador muestra la longitud utilizada.
3. Pulsar **Registrar sesión**.

Si la fecha no es válida, es futura o la nota está vacía, aparece un mensaje de error y no se guarda el registro. Si todo es correcto, aparece el aviso `Sesión registrada en el historial local.`.

El bloque muestra:

- Sesiones registradas durante la semana actual.
- Total histórico de sesiones.
- Progreso respecto a una referencia de cinco sesiones semanales.
- Los ocho registros más recientes, con fecha, nota y fecha de creación.

> El historial completo permanece guardado aunque solo se muestren los ocho registros más recientes.

---

## Paso 5. Consultar el avance de la meta SMART

En `Metas` se presenta la meta a dos semanas y sus criterios SMART. El bloque de sesiones resume el avance semanal:

- **`x/5` sesiones esta semana:** referencia de cinco sesiones.
- **Sesiones totales:** cantidad acumulada.
- **Rango de la semana actual:** fechas de lunes a domingo.
- **Mensaje de progreso:** indica cuántas sesiones faltan o si la referencia semanal ya se alcanzó.

La referencia de cinco sesiones es una meta de organización, no una calificación. El contador solo cambia cuando se registra una sesión con fecha y nota válidas.

---

## Paso 6. Registrar una dificultad

El **Registro de dificultades** se encuentra en la sección `Evaluación`. Para agregar una entrada:

1. Escribir la **Dificultad** (hasta 700 caracteres).
2. Describir la **Situación relacionada** (hasta 700 caracteres).
3. Escribir la **Acción de mejora** (hasta 1200 caracteres).
4. Elegir el **Estado**: `Pendiente`, `En proceso` o `Resuelta`.
5. Pulsar **Agregar dificultad**.

Los tres campos de texto son obligatorios. Si falta uno, aparece un mensaje y no se guarda la entrada. La parte superior muestra cuántas dificultades hay en cada estado.

> La dificultad, la situación y la acción deben describir hechos concretos. El estado sirve para reconocer qué sigue abierto, no para asignar una nota.

---

## Paso 7. Editar o eliminar una dificultad

Cada dificultad registrada muestra su estado, la situación relacionada, la acción de mejora y la fecha de actualización.

Para editarla:

1. Pulsar **Editar** en la entrada correspondiente.
2. Modificar los campos necesarios y el estado.
3. Pulsar **Guardar cambios**.
4. Si se decide no continuar, pulsar **Cancelar edición**.

Para eliminarla:

1. Pulsar **Eliminar**.
2. Confirmar con **Sí, eliminar** o cancelar la operación.

> La eliminación se confirma dentro de la misma interfaz y no se puede deshacer.

---

## Paso 8. Completar la autoevaluación

La autoevaluación se encuentra en `Evaluación` y contiene cinco preguntas:

1. ¿Qué actividades completé?
2. ¿Qué dificultades encontré?
3. ¿Cómo resolví o avancé?
4. ¿Qué aprendizaje obtuve?
5. ¿Qué debo ajustar la próxima semana?

Cada respuesta admite hasta 4000 caracteres. El contador indica cuántas preguntas están respondidas. Cuando hay cambios sin guardar, aparece la advertencia **Cambios sin guardar**.

1. Escribir las respuestas.
2. Pulsar **Guardar autoevaluación**.
3. Confirmar el mensaje de guardado y la fecha de última actualización.

> La autoevaluación no genera una calificación ni se envía a otro servicio. Guardar no exige responder las cinco preguntas, pero se recomienda completarlas para cerrar el ciclo.

---

## Paso 9. Entender el guardado y los avisos

El planificador, las sesiones, las dificultades y la autoevaluación se guardan en el almacenamiento local del navegador con la clave `protocolo.gestion.v2`.

- Recargar la página conserva los datos.
- Cerrar y volver a abrir el mismo navegador suele conservarlos.
- Otro navegador, otro equipo o una ventana privada pueden mostrar un seguimiento distinto o vacío.
- Borrar los datos del navegador puede eliminar el seguimiento.
- No existe sincronización ni copia remota.

Si aparece un aviso de almacenamiento, leer su mensaje y cerrarlo con **Cerrar aviso de almacenamiento**. Cuando el almacenamiento no está disponible, los cambios pueden funcionar durante la visita pero no conservarse al recargar. Si los datos guardados están dañados, la aplicación inicia un seguimiento vacío y conserva una copia para diagnóstico.

> Este proyecto no solicita nombre, documento, correo ni credenciales. No introducir datos personales sensibles en las notas.

---

## Paso 10. Reiniciar el seguimiento o cambiar de dispositivo

Para empezar de nuevo en el navegador actual:

1. Ir al pie de página, sección **Datos de seguimiento**.
2. Pulsar **Reiniciar seguimiento**.
3. Leer la confirmación **¿Eliminar todos los datos personales guardados?**.
4. Pulsar **Sí, reiniciar** para borrar las marcas, sesiones, dificultades y respuestas de autoevaluación.
5. Pulsar **Cancelar** si no se desea continuar.

El reinicio no modifica el contenido académico del sitio. Tampoco se puede deshacer.

Para trasladar el seguimiento a otro equipo no existe una función de exportación o sincronización. La alternativa es volver a registrar la información en el navegador de destino.

---

## Solución de problemas rápidos

| Situación | Qué revisar |
|---|---|
| No aparece una sesión | Confirmar que la fecha no sea futura, que la nota no esté vacía y que se haya pulsado `Registrar sesión`. |
| El progreso semanal no cambia | Las sesiones deben tener una fecha dentro de la semana actual. |
| Una actividad no se marca | Verificar que se pulsó el botón `Marcar` de esa actividad. |
| No se guarda una dificultad | Completar dificultad, situación relacionada y acción de mejora. |
| Los datos desaparecieron | Confirmar que se usa el mismo navegador y perfil; revisar si se borraron los datos del navegador. |
| Aparece un aviso de almacenamiento | Leer el mensaje; si el almacenamiento no está disponible, los cambios podrían no persistir. |
| El menú móvil no se ve | Usar el botón de menú de la cabecera y comprobar que la ventana no esté en ancho de escritorio. |

---

## Advertencias finales

- El seguimiento es personal y local; no sustituye una entrega académica ni una evaluación docente.
- La referencia de cinco sesiones semanales es una ayuda de organización, no una nota.
- La aplicación no incluye cuentas, backend, sincronización ni recuperación remota.
- El formato web debe confirmarse con el docente frente a la consigna original en Genially.
