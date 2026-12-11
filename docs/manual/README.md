# 📘 Hilvana — Manual de uso

Manual completo de **Hilvana**: la herramienta visual para componer, ejecutar y **documentar** flujos de peticiones HTTP, SQL y navegación web. Todas las capturas son de la aplicación real.

> [!NOTE]
> Manual de **Hilvana v6.13.1** (imagen `juankanh/hilvana:6.13.1`). La 6.13.1 no cambia la app (HI-693, HI-700): solo pruebas aisladas del sandbox y la variable `FLOW_FORCE_DOCKER=0|1` para forzar la detección de Docker del AgentOffice nativo ([11 Docker](11-docker.md)). La 6.12.1 corrige que las variables de entorno del flow se perdían al seguir una cadena iniciada desde un nodo Web con pasos automatizados ([06 Nodo Web](06-nodo-web-live.md#automatización-del-navegador-6120)). La 6.13.0 no cambia la app: reúne por épica la referencia de AgentOffice en la nube para organizaciones Business ([16 AgentOffice en la nube](16-agentoffice-nube.md); guía de operación en [`operacion-ao-cloud.md`](../operacion-ao-cloud.md); HI-636). La 6.12.0 añade la automatización del nodo Web (pasos de navegador, capturas a variables y cámara con clips). La 6.11.0 no cambia la app: documenta la entrega completa del AgentOffice en la nube con AgentOffice 0.3.32 ([16 AgentOffice en la nube](16-agentoffice-nube.md)). La 6.10.0 completa el **AgentOffice en la nube** para organizaciones Business: activación desde la cuenta, credenciales de IA y de git cifradas, repos remotos y panel de administración ([16 AgentOffice en la nube](16-agentoffice-nube.md)). La 6.9.1 corrige que el AgentOffice alojado se quedara bloqueado; la 6.9.0 trae el **AgentOffice gestionado por Hilvana cloud** para organizaciones Business ([16 AgentOffice en la nube](16-agentoffice-nube.md)) y AgentOffice 0.3.31. La 6.8.0 añade la app de **escritorio** para Linux y Windows, sin Docker ([11 Docker](11-docker.md#hilvana-de-escritorio)). La 6.7.1 hace que actualizar AgentOffice en Docker conserve tu configuración y vuelva atrás si falla ([15 AgentOffice](15-agentoffice.md#actualizar-agentoffice-en-docker)). La 6.7.0 añade el botón **Escuchar** a las notas: Hilvana las lee en voz alta ([04 Notas](04-notas-mermaid-capturas.md#escuchar-una-nota), [12 Móvil](12-movil.md#escuchar-una-nota-en-el-movil)). La 6.6.0 no cambia la app: deja al día el manual con la lectura de imágenes adjuntas de la Guía ([15 AgentOffice](15-agentoffice.md#la-guia-lee-las-imagenes-adjuntas)). La 6.5.0 documenta que la Guía de AgentOffice lee las imágenes que adjuntas al chat (PNG, JPG, WebP y GIF; hasta 4 por mensaje y 5 MB cada una; [15 AgentOffice](15-agentoffice.md#la-guia-lee-las-imagenes-adjuntas)). La 6.4.0 pone al día el manual de AgentOffice hasta la 0.3.24 (Mesa, modo aplicación, memorias, ayuda y asistentes, revisión que no se para; [15 AgentOffice](15-agentoffice.md)) y trae scripts de datos de demo. La 6.3.1 deja que AgentOffice en Docker use el MCP de Hilvana y que el Taller del Guía trabaje con tu sesión de Claude Code ([15 AgentOffice](15-agentoffice.md)). La 6.3.0 deja ver un flow en PDF desde el móvil. La 6.2.1 pide vincular la cuenta antes de instalar AgentOffice en Docker (y luego sigue solo). La 6.2.0 instala AgentOffice en tu PC (nativo, por defecto) o en un servidor con Docker ([15 AgentOffice](15-agentoffice.md)). La 6.1.0 instala AgentOffice con un clic como contenedor Docker ([15 AgentOffice](15-agentoffice.md)). La 6.0.0 es de mantenimiento (marca Hilvana y preparativos internos; sin cambios de comportamiento en la app). La 5.39.0 amplió el manual pantalla a pantalla. La 5.38.3 añadió a AgentOffice el recuerdo de cada agente, la sesión viva entre tareas y «que siga con…» ([15 AgentOffice](15-agentoffice.md)). Manual en PDF: [hilvana-manual.pdf](hilvana-manual.pdf) y [agentoffice-manual.pdf](agentoffice-manual.pdf).

## Índice

1. [01 La pantalla principal](01-pantalla-principal.md) — toolbar, barra lateral, pestañas, canvas, minimapa, split 🆕
2. [02 El nodo Request](02-nodo-request.md) — las cajitas curl: ejecutar, respuesta, extracciones
3. [03 Conexiones y variables](03-conexiones-y-variables.md) — encadenar nodos y mover datos entre ellos
4. [04 Notas, Mermaid y Capturas](04-notas-mermaid-capturas.md) — documentación dentro del canvas 🆕
5. [05 El nodo SQL](05-nodo-sql.md) — consultas Postgres/MySQL/Oracle en el flujo
6. [06 El nodo Web y el modo Live](06-nodo-web-live.md) — navegar una web embebida y capturar pasos 🆕
7. [07 Documentar una web — flow-explore](07-flow-explore.md) — el CLI que genera documentación sola 🆕
8. [08 Paneles y utilidades](08-paneles.md) — **proyecto (flows/ + Ctrl+S)**, **pizarra**, **correo de prueba (SMTP)**, guía de nodos, historial, consola, batch, GitHub, export 🆕
9. [09 El CLI flow-run](09-cli-flow-run.md) — ejecutar flows desde terminal / CI
10. [10 El MCP embebido](10-mcp.md) — que una IA construya flows en tu canvas
11. [11 Docker y despliegue](11-docker.md)
12. [12 La vista móvil](12-movil.md) — ejecutar flows y leerlos desde el teléfono 🆕
13. [13 El asistente de IA](13-asistente-ia.md) — el chat que construye y arregla flows en tu canvas con tu clave de Claude u OpenAI
14. [14 Reportar un problema](14-reportar-problemas.md) — errores, ideas y preguntas al equipo desde la app, con captura y datos técnicos 🆕
15. [15 AgentOffice](15-agentoffice.md) — la oficina de agentes pantalla a pantalla: Mesa de trabajo (seguimiento en vivo), tareas, equipo, ajustes, revisión, burbuja del agente, modos de desarrollo y móvil 🆕
16. [16 AgentOffice en la nube](16-agentoffice-nube.md) — AgentOffice alojado para organizaciones Business: activarlo desde la cuenta, token de IA, tokens de repo con permisos mínimos, panel de administración, dormir/purga y Docker por el orquestador del host 🆕

## Arrancar la aplicación

**En desarrollo** (con todas las funciones, incluidas las 🆕):

```bash
git clone https://github.com/jks90/hilvana && cd hilvana && npm install
npm run dev        # web en http://localhost:5173 + server en :3001
```

**Con Docker** (la imagen trae Chromium: captura y Live incluidos; solo `flow-explore --manual/--headful` necesita un display):

```bash
docker run -d --add-host=host.docker.internal:host-gateway \
  -p 9998:3001 --name hilvana juankanh/hilvana:6.13.1
# web en http://localhost:9998
```

## La idea en 30 segundos

- Cada **cajita** del canvas es un paso: una petición HTTP (curl), una consulta SQL, una nota, una captura de pantalla o una web.
- Las **flechas** definen el orden de ejecución; las **variables** `{{asi}}` mueven datos de una cajita a la siguiente.
- Un flujo se guarda como un `.flow.json` que se puede versionar, compartir, y ejecutar **sin abrir el navegador** con el CLI `flow-run`. 🆕 Desde la 4.25 la carpeta `flows/` del servidor es el **proyecto**: la web sabe qué fichero es cada pestaña y **Ctrl+S** lo guarda ahí.
- Además de probar APIs, sirve para **documentarlas**: screenshots de cada pantalla de una web con sus llamadas HTTP debajo, generados navegando (modo Live) o con el explorador automático (`flow-explore`).
- 🆕 Y para **explicarlas encima del propio lienzo**: la pizarra deja rodear, anotar y señalar las cajas, y la guía de nodos te lleva a cualquier caja de un clic.


Desde **6.12.0**, el [nodo Web](06-nodo-web-live.md#automatización-del-navegador-6120) ejecuta pasos, extrae variables y cambia clips de cámara también en CLI.
