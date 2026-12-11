# Automatización del nodo Web — Hilvana 6.12.1

En el nodo Web abre **Automatización del navegador**, activa la casilla y edita el JSON. Se guarda en `webNodes[].automation`. Los nodos sin esta configuración mantienen la previsualización y el modo Live existentes.

El mismo motor Chromium headless se usa desde Run Flow, ▶/node_run y `flow-run`. Los nodos automatizados participan en el orden topológico junto con Request y SQL. Reciben `{{variables}}` anteriores y exportan las capturas a los nodos siguientes. En una misma capa los nodos corren en paralelo: conecta con `next` cuando uno necesite la salida de otro.

## Demo reproducible

```sh
node examples/web-automation/demo-server.mjs
# En otra terminal, con la licencia habitual del CLI:
node cli/run-flow.js --flow examples/web-automation/demo.flow.json --report
```

También puedes importar `demo.flow.json` en Hilvana local (`npm run dev`). La demo usa imágenes de color con texto; no necesita datos ni documentos reales. El siguiente Request recibe `{{token}}`. Requiere Chrome/Chromium instalado; `FLOW_CHROME` permite elegir el ejecutable.

## Configuración

- `timeoutMs`: límite del recorrido, entre 100 y 300000 ms; por defecto 30000.
- `steps`: acciones secuenciales. `goto` (`url`), `click` (`selector`), `fill` (`selector`, `value`), `waitSelector` (`selector`), `waitUrl` (`urlIncludes`), `waitResponse` (`urlIncludes`, `status` opcional), `permissions` (`permissions`, por defecto cámara), `extract` (`selector`, `variable`, `attribute` opcional) y `camera` (`clip`). La URL del nodo se abre antes del primer paso.
- `captures`: reglas por `urlIncludes` que exportan `variable`. `source`: `url`, `responseHeader`, `requestHeader`, `requestBody` o `responseBody` (por defecto). `header` elige cabecera; `path` recorre campos JSON separados por punto, incluidos índices de array; `query` extrae un parámetro de la URL. Si hay varias coincidencias gana la última respuesta procesada.
- `camera.clips`: mapa de nombres a `{ "url": "…", "type": "image" | "video" }`. `camera.initial` elige el primer clip. Las imágenes permanecen fijas; los vídeos se reproducen en bucle y vuelven al principio cada vez que se seleccionan, incluso con el mismo nombre.
- `camera.triggers`: cambia por una respuesta de red (`urlIncludes`, `clip`) o por texto del DOM (`selector`, `textIncludes`, `clip`). Los disparadores DOM se ejecutan una vez por documento. El paso `camera` espera la carga del clip y sirve también para reiniciarlo.

La cámara se implementa en la página mediante canvas y `getUserMedia`, conservando el stream al cambiar de clip. Usa URLs de medios accesibles desde la página y CORS compatible. Requiere contexto seguro (HTTPS o localhost). No emula un dispositivo físico del sistema, audio ni todas las propiedades/restricciones de una cámara real. El cambio automático de DOM se inicia de forma asíncrona; usa un paso `camera` cuando necesites esperar expresamente la carga antes de continuar.

El resultado incluye paso fallido, duración, consola, errores de página, peticiones fallidas, traza de red y captura PNG. Aparece en la tarjeta, en el historial del flow y en los informes JSON/Markdown del CLI. Las capturas elegidas por el usuario pueden contener datos sensibles: revisar los informes antes de compartirlos. Cada nodo usa una sesión limpia, sin heredar cookies del modo Live.

## Verificación

```sh
node --test tests/web-automation.test.mjs
npm run typecheck
npm run build
```

La prueba usa exclusivamente un servidor efímero en localhost y Chromium real. Verifica formularios, interpolación, JSON/cabeceras/cuerpo de petición/URL/DOM, cámara y cambio de clip, captura de pantalla, timeout y error de acción. Incluye vídeos MP4 y un cambio automático por texto. El E2E `node scripts/web-automation-e2e.mjs` comprueba la interfaz, MCP y persistencia. No valida un proveedor externo ni todos los formatos de vídeo.

Versión recomendada: **6.13.1** (desde 6.12.1 conserva también el entorno en cadenas iniciadas desde Web).
