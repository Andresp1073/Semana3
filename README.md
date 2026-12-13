# Protocolo personal de gestión del tiempo y metas de aprendizaje

Aplicación web interactiva desarrollada para la asignatura **FISH I – Técnicas de Aprendizaje Autónomo** del programa **Ingeniería en Inteligencia Artificial y Ciencia de Datos** de la **Universidad del Cauca**.

El sitio convierte el protocolo académico en un recorrido de ocho rutas: presenta los temas de la semana, permite consultar la propuesta de organización, registrar el seguimiento personal y cerrar con una autoevaluación. El trabajo fue elaborado de forma individual y se articula con el proyecto integrador **Sistema inteligente para analizar datos académicos de estudiantes**.

> **Nota sobre el formato.** La consigna original solicitaba una infografía interactiva en Genially. Este entregable es una aplicación web en React. El cambio de formato debe confirmarse con el docente; el proyecto no afirma que la sustitución esté autorizada.

---

## 1. Estado del proyecto

- Versión del paquete: `0.2.0`.
- Fase académica actual: **Fase 7 — documentación y preparación de la entrega**.
- Aplicación funcional, documentada y verificada localmente.
- Sin despliegue público ni publicación realizada.
- Sin backend, cuentas de usuario, autenticación ni sincronización entre dispositivos.
- Persistencia exclusivamente local en el navegador mediante `localStorage`.

---

## 2. Tecnologías utilizadas

| Tecnología | Uso en el proyecto |
|---|---|
| React 19.3.1 | Construcción de la interfaz por componentes |
| React DOM 19.3.1 | Renderizado de la aplicación |
| TypeScript 5.9.3 | Tipado del contenido, el estado y los componentes |
| Vite 8.4.2 | Servidor de desarrollo, build y vista previa |
| CSS Modules | Estilos encapsulados por componente y diseño responsive |
| Lucide React 1.89.0 | Iconografía de la interfaz |
| LocalStorage | Persistencia local del seguimiento personal |
| ESLint 10.16.0 | Análisis estático del código |

No se utilizan frameworks de enrutamiento, librerías de estado externas, bases de datos ni servicios de analítica. La navegación funciona con fragmentos de URL (`hash`) y el estado se comparte mediante Context API.

---

## 3. Requisitos

- **Node.js:** `^20.19.0 || >=22.12.0` (declarado en `package.json`).
- **npm:** incluido con Node.js. La verificación de esta entrega se realizó con Node.js `24.12.0` y npm `11.15.0`.
- Navegador moderno con soporte para LocalStorage, CSS Grid y `prefers-reduced-motion`.
- No se requieren variables de entorno, credenciales ni servicios externos.

Comprobar la versión instalada:

```bash
node -v
npm -v
```

---

## 4. Instalación y ejecución

Abrir una terminal en la raíz del proyecto y ejecutar:

```bash
npm install
```

Iniciar el servidor de desarrollo:

```bash
npm run dev
```

Vite mostrará en la terminal la dirección local, normalmente `http://localhost:5173/`. Abrir esa dirección en el navegador.

### Build de producción

```bash
npm run build
```

El resultado se genera en `dist/`. Para revisarlo localmente:

```bash
npm run preview
```

La vista previa suele servirse en `http://localhost:4173/`. Este comando no publica el sitio.

### Verificación de calidad

```bash
npm run typecheck
npm run lint
```

| Comando | Función |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Ejecuta TypeScript y genera el build de producción |
| `npm run preview` | Sirve localmente el contenido de `dist/` |
| `npm run typecheck` | Comprueba los tipos sin generar el build |
| `npm run lint` | Ejecuta ESLint sobre el proyecto |

---

## 5. Las ocho secciones del sitio

La navegación superior y el menú móvil permiten acceder a las siguientes rutas:

| N.º | Ruta | Sección | Contenido principal |
|---|---|---|---|
| 1 | `#inicio` | Inicio | Portada, propósito del protocolo, datos académicos, tres destacados y accesos a “Explorar las secciones” y “Ver meta SMART”. |
| 2 | `#tiempo` | Organización del tiempo | Propuesta semanal de cinco bloques de 45 a 50 minutos, ciclos Pomodoro, principios de priorización y ajustes; incluye el planificador semanal interactivo. |
| 3 | `#metas` | Gestión y seguimiento de metas | Meta SMART a dos semanas, criterios, actividades, indicadores, evidencias y registro de sesiones. |
| 4 | `#colaboracion` | Colaboración | Compromisos personales y protocolo de seis pasos para el trabajo académico en equipo. |
| 5 | `#comunidad` | Comunidad de aprendizaje | Ciclo para compartir, interactuar, retroalimentar y mejorar, además de prácticas de participación. |
| 6 | `#herramientas` | Herramientas digitales | Google Sheets, Miro y Visual Studio Code, con criterios de selección y medidas de cuidado. |
| 7 | `#ia` | Uso responsable de IA | Herramientas declaradas, aportes, revisión humana, principios y declaración de uso. |
| 8 | `#evaluacion` | Evaluación y reflexión | Cinco preguntas de autoevaluación, criterios de coevaluación, ciclo de mejora y registro de dificultades. |

Las siete secciones académicas son las numeradas de 2 a 8. `Inicio` funciona como portada y ruta de presentación; por eso la aplicación contiene siete secciones de contenido y ocho rutas navegables.

---

## 6. Funcionalidades interactivas

### Planificador semanal

- Presenta las cinco actividades de la semana con su duración.
- Permite marcar y desmarcar actividades realizadas.
- Calcula el avance semanal y conserva un historial de semanas anteriores.
- Separa los registros por semana ISO.
- La semana anterior se conserva como historial de solo lectura.
- Las semanas vacías no se conservan.
- La vista se actualiza al recuperar el foco, al cambiar la visibilidad de la pestaña y al comenzar una nueva semana.

### Registro de sesiones

- Registra una sesión con fecha y una nota de cierre de hasta 800 caracteres.
- No admite fechas futuras.
- Calcula el avance respecto a una referencia de cinco sesiones semanales.
- Muestra el total histórico y los ocho registros más recientes.
- Permite eliminar una sesión con confirmación en línea.

### Registro de dificultades

- Registra la dificultad, la situación relacionada y la acción de mejora.
- Límites: 700 caracteres para la dificultad, 700 para la situación y 1200 para la acción de mejora.
- Estados disponibles: `Pendiente`, `En proceso` y `Resuelta`.
- Permite crear, editar, cancelar la edición, eliminar y consultar conteos por estado.

### Autoevaluación

- Contiene cinco preguntas de cierre.
- Cada respuesta admite hasta 4000 caracteres.
- Guarda las respuestas y muestra la fecha de la última actualización.
- Indica cuántas preguntas están respondidas y si hay cambios sin guardar.
- No genera calificaciones ni envía información a otro servicio.

### Reinicio del seguimiento

- Se encuentra en el pie de página.
- Solicita confirmación antes de borrar.
- Elimina marcas, sesiones, dificultades y respuestas de autoevaluación.
- No modifica el contenido académico del sitio.

---

## 7. Persistencia y privacidad

Los datos se guardan únicamente en el navegador utilizado:

- Clave principal: `protocolo.gestion.v2`.
- Esquema de datos: `2`.
- Clave heredada: `protocolo.gestion.v1`.
- Respaldos de datos corruptos: `protocolo.gestion.v2.corrupt` y `protocolo.gestion.v1.corrupt`.

Consecuencias:

- Recargar la página conserva el seguimiento.
- Cambiar de navegador o de equipo no transfiere los datos.
- Borrar los datos del navegador puede eliminar el seguimiento.
- No existe sincronización, copia en la nube ni recuperación desde un servidor.
- El sitio no solicita nombre, documento, correo ni otros datos personales.

Si el almacenamiento no está disponible, la aplicación muestra un aviso y mantiene la navegación y el contenido académico.

---

## 8. Estructura del proyecto

```text
.
├── docs/
│   ├── evidence/fase-06/      Capturas de la verificación
│   └── reports/               Informes de las fases
├── src/
│   ├── components/            Componentes de interfaz y seguimiento
│   ├── data/                  Contenido académico y metadatos
│   ├── hooks/                 Navegación, desplazamiento y scroll
│   ├── sections/              Ocho vistas del protocolo
│   ├── state/                 Contexto, almacenamiento y migración
│   ├── styles/                Estilos globales y tokens
│   ├── types/                 Tipos de contenido y seguimiento
│   └── utils/                 Fechas, clases y utilidades
├── package.json
└── vite.config.ts
```

El contenido académico está separado de la presentación en `src/data/`. El estado del seguimiento se administra en `src/state/` y los controles interactivos se agrupan en `src/components/tracking/`.

---

## 9. Documentación de entrega

- [Manual de usuario](docs/MANUAL_USUARIO.md)
- [Documentación académica](docs/DOCUMENTACION_ACADEMICA.md)
- [Índice de evidencias](docs/EVIDENCIAS.md)
- [Lista de verificación de entrega](docs/LISTA_VERIFICACION_ENTREGA.md)
- [Matriz de cumplimiento de la rúbrica](docs/MATRIZ_CUMPLIMIENTO_RUBRICA.md)
- [Informe de la Fase 7](docs/reports/FASE_07_INFORME.md)
- [Informes de fases anteriores](docs/reports/)

---

## 10. Alcance y limitaciones

- El proyecto no incluye backend, autenticación, base de datos remota ni trabajo colaborativo en tiempo real.
- El seguimiento es personal y local al navegador.
- El formato de entrega debe confirmarse con el docente respecto de la consigna original en Genially.
- La revisión visual humana de las capturas y una auditoría formal con axe o Lighthouse quedan como verificaciones complementarias.
- No se realizó despliegue ni publicación del sitio.
- La responsabilidad sobre el contenido, las decisiones académicas y el uso de herramientas de IA corresponde al estudiante.

---

## 11. Uso responsable de inteligencia artificial

La declaración completa se encuentra en la sección `#ia` y en la [documentación académica](docs/DOCUMENTACION_ACADEMICA.md). En síntesis:

- **ChatGPT** se utilizó como apoyo para estructurar ideas, revisar redacción y proponer preguntas de estudio. El modelo específico no está registrado en el proyecto.
- **OpenCode** (`opencode/big-pickle`) se utilizó como asistencia de desarrollo para implementar la interfaz, revisar estilos, detectar errores de tipos y apoyar la ejecución de verificaciones técnicas.
- Las propuestas se contrastaron con las instrucciones de la asignatura y el estado real del proyecto.
- No se aceptaron datos, citas o resultados sin revisión.
- La selección del contenido y la responsabilidad final son humanas.
