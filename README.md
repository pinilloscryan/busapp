# BusAPP Empresa

BusAPP Empresa es un proyecto personal orientado a la organizacion, planificacion y comunicacion interna de empresas de transporte interurbano. La idea principal es ofrecer una herramienta practica para empresas de autobuses que necesitan coordinar planes de servicio, conductores, horarios, incidencias y comunicados de forma clara y accesible.

Aunque el proyecto nace enfocado en empresas de autobuses interurbanos, esta pensado para poder adaptarse tambien a empresas de VTC u otros modelos de transporte profesional donde exista una relacion continua entre empresa, servicios asignados y trabajadores en movilidad.

## Objetivo

El objetivo de la aplicacion es dar a la empresa una herramienta eficaz para gestionar la informacion operativa y mejorar la comunicacion con sus trabajadores. Al mismo tiempo, busca que los conductores puedan tener a mano toda la informacion relevante para su jornada: horarios, planes, lineas, servicios, comunicados e incidencias activas.

La aplicacion se plantea como una solucion con dos partes principales:

- **Panel web de administracion para la empresa**: una interfaz de escritorio desde la que se gestiona la informacion que reciben los conductores, incluyendo planes, asignaciones, servicios, lineas, incidencias y comunicados.
- **App movil para conductores**: una experiencia pensada para que cada trabajador pueda consultar su informacion personal, su jornada, sus horarios y los planes disponibles de la empresa, ademas de recibir avisos e informacion importante sobre las lineas interurbanas.

## Funcionalidades Principales

- Gestion de planes y horarios de servicio.
- Asignacion de conductores a planes o jornadas concretas.
- Consulta de fichas de trabajo por conductor.
- Visualizacion de servicios, lineas y recorridos.
- Comunicados internos para los trabajadores.
- Informacion operativa sobre incidencias, cortes, cambios de recorrido y avisos relevantes.
- Base adaptable a distintos tipos de empresas de transporte.

## Comunicacion e IA

Uno de los puntos mas importantes del proyecto es el modulo de comunicacion. La aplicacion no solo busca mostrar mensajes, sino convertirse en un canal util para que los trabajadores puedan entender rapidamente que ocurre en sus lineas y como les afecta durante la jornada.

Este apartado tendra especial importancia dentro de la evolucion del proyecto hacia **AI Engineering**. La vision es incorporar un agente de IA capaz de ayudar a elaborar comunicados operativos a partir de incidencias reales, generar informacion clara para los conductores y preparar mapas o indicaciones de rutas alternativas cuando existan cortes, cambios de itinerario o alteraciones del servicio.

La IA se plantea como una capa de apoyo para transformar informacion compleja en instrucciones utiles, accionables y faciles de consultar desde la app movil. Esto puede aportar valor tanto a la empresa, reduciendo el tiempo necesario para preparar comunicados, como a los conductores, que reciben informacion mas clara y contextualizada.

## Estado del Proyecto

Actualmente el proyecto funciona como una demo/prototipo web. Incluye una interfaz estatica desarrollada con HTML, CSS y JavaScript, junto con una pequena demo de API para representar una posible conexion futura con datos externos o backend.

La estructura actual del proyecto es:

```text
Busapp - empresa/
├── index.html
├── app.js
├── styles.css
├── plan-detail.css
├── details.css
├── assets/
├── api-demo/
└── API_DEMO_IONOS.md
```

## Como Ejecutarlo

Al ser una demo estatica, puede abrirse directamente desde `index.html` en un navegador. Para una prueba mas parecida a un entorno real, tambien puede servirse con un servidor local sencillo.

La carpeta `api-demo/` contiene una demostracion basica de datos/API que sirve como referencia para una posible integracion posterior.

## Enfoque Futuro

Las siguientes lineas de evolucion del proyecto incluyen:

- Mejorar el panel de administracion para la empresa.
- Completar la experiencia movil del conductor.
- Conectar la aplicacion con datos reales de planes, lineas y servicios.
- Desarrollar el modulo de comunicacion avanzada.
- Incorporar IA para la generacion de comunicados, resumen de incidencias y propuesta de rutas alternativas.
- Preparar la base del proyecto para futuras integraciones con backend, bases de datos o servicios externos.

## Autor

Proyecto personal desarrollado como propuesta para mejorar la gestion operativa y la comunicacion en empresas de transporte interurbano.
