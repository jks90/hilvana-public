# 🌐 06 · El nodo Web y el modo Live

> Revisado para Hilvana **6.12.1** · capturas: [99](assets/hilvana-99-menu-anadir-nodo.png).

El nodo azul muestra una web en el canvas. Tiene dos modos: **Preview** (un iframe de toda la vida) y el **modo Live** 🆕, que es la joya: navegas una web *de verdad* dentro de la cajita y documentas cada paso con un click.

## El nodo y sus botones

![](assets/hilvana-18-web-node.png)

| Nº | Elemento | Qué hace |
|----|----------|----------|
| ① | URL | La web a mostrar (admite `{{variables}}`) |
| ② | Load | Carga/recarga el **iframe** clásico. Ojo: muchas webs bloquean iframes (X-Frame-Options/CSP) |
| ③ | **Live** 🆕 | Abre la web en una **sesión navegable** en el server (ver abajo) |
| ④ | ⤢ Maximizar 🆕 | La cajita a pantalla completa (Esc para volver) — imprescindible con Live |

## El modo Live: navegar y capturar

Al pulsar **Live**, el server abre la URL con su propio Chrome (headless) y la cajita se convierte en un **navegador remoto**: ves frames en vivo y todo lo que haces se reenvía a esa sesión. Como es *un* navegador real con *una* sesión, **login, cookies y estado se conservan** entre pasos — justo lo que necesita un onboarding o un wizard.

![](assets/hilvana-19-web-live.png)

| Nº | Elemento | Qué hace |
|----|----------|----------|
| ① | La vista | **Clica directamente sobre ella**: el click se reproduce en la web (reescalado exacto). La rueda hace scroll. Arriba, el punto rojo EN VIVO y la URL actual |
| ② | Campo de texto | Clica un campo en la vista para enfocarlo, escribe aquí y **Enter**: se teclea en la web |
| ③ | ⏎ | Pulsa Enter en la web (enviar formularios) |
| ④ | ← | Volver atrás |
| ⑤ | **📸 Capturar pantalla** | La estrella: crea un **nodo Captura** con el screenshot del momento **+ las cajitas curl de las llamadas HTTP** ocurridas desde la captura anterior |
| ⑥ | Terminar | Cierra la sesión del server |

## El flujo de trabajo para documentar un proceso

1. **Add Web** → URL → **Live** (y ⤢ Maximizar para trabajar cómodo).
2. Navega/rellena el paso: click en el campo → escribir + Enter → **cuando la pantalla muestre lo que quieres documentar → 📸 Capturar pantalla**.
3. Avanza (click en «Siguiente», enlace, etc.) y repite.
4. **Terminar** al acabar.

Cada captura aparece **encadenada a la anterior** (web → 1 → 2 → 3…) con sus llamadas colgando debajo como cajitas colapsadas re-ejecutables:

![](assets/hilvana-20-live-capturas.png)

> [!TIP]
> **Captura ANTES de avanzar**
> Si capturas después de pulsar «Siguiente», la foto sale del paso nuevo (vacío). Captura con el formulario relleno y luego avanza — la llamada del «Siguiente» caerá en la ventana de la captura siguiente.

Maximizada, la vista Live se ve a tamaño casi real:

![](assets/hilvana-21-live-maximizada.png)

## Detalles que conviene saber

- **Seguridad**: en las cajitas generadas, el header `Authorization` se enmascara como `{{authToken}}` (variable creada en el flow) y las cookies **no se escriben**. Nunca quedan tokens reales en el `.flow.json`.
- Las sesiones Live inactivas **se cierran solas a los 10 minutos**.
- Los screenshots van a `flows/assets/live/<sesión>/` y se sirven como `/flow-assets/...`.
- Requiere Chrome en la máquina del server → desde la **4.5.0 la imagen Docker lo trae** (Chromium embebido). Para webs tras un login/SSO (Cloudflare Access, etc.), pasa las credenciales con `FLOW_CAPTURE_COOKIES` / `FLOW_CAPTURE_HEADERS` — ver [11-docker.md](11-docker.md).
- Desde la **4.6.0** el Live usa un **perfil de Chromium persistente** (`flows/.chrome-profile`): haces el login/OTP una vez y sobrevive al cierre por inactividad e incluso a un restart del contenedor. `FLOW_CHROME_PROFILE=off` para perfil efímero. ⚠ Ese directorio guarda cookies vivas — no lo compartas.
- Desde la **4.7.0** se teclea **directamente sobre la vista**: clica un campo y escribe (Enter/Tab/flechas incluidas); **Ctrl+V pega el portapapeles** (el OTP del correo) y Ctrl+letra llega a la web como atajo. La vista marca el foco con «teclado → web». ⚠ Lo tecleado viaja en claro a tu server local y no se loguea; para contraseñas usa mejor Ctrl+V.
- También desde la 4.6.0: **barra de URL** en la sesión (ir a otra página sin cerrarla), botón de **pegar del portapapeles** (el OTP sin teclearlo carácter a carácter), y los **fallos de navegación se pintan** en la tarjeta (`errorCode` + dónde se quedó la sesión) en vez de quedarse mudos en los logs.
- Si el modo directo (iframe) es imposible (`X-Frame-Options`/`frame-ancestors`), la tarjeta lo dice **nombrando al host que bloquea** — que tras un redirect puede ser el SSO (p. ej. `*.cloudflareaccess.com`), no tu URL — y ofrece abrir en Live.
- Desde la **4.8.0** el nodo tiene pestañas **Consola** y **Network**: con la sesión Live abierta ves los `console.*` y errores de la página, y todo su tráfico (método, URL, status, tipo, duración — fallos `net::ERR_*` incluidos). Solo método/URL/status: nunca headers ni cuerpos. Contadores en vivo en las pestañas y botón Limpiar. Perfecto para depurar por qué un paso no hace la llamada que esperabas antes de capturarlo.
- Si una captura sale sin datos o sin llamadas, revisa el orden del tip de arriba.


## Automatización del navegador (6.12.0)

> **6.12.1:** las variables de entorno del flow se conservan ahora cuando una cadena empieza en un nodo Web con automatización (por ejemplo Web → Request): el Request recibe las `{{variables}}` de entorno igual que si la cadena empezara en él.

![Nodo Web con pasos, cámara en reverso y siguiente Request completado](assets/hilvana-456-nodo-web-automatizacion.png)

Abre **Automatización del navegador** en el nodo Web, activa **Ejecutar pasos en Run Flow y CLI** y configura el JSON. Pulsa fuera del editor para validarlo. El ▶ ejecuta el recorrido y después sigue las flechas; **Run Flow** respeta las dependencias con nodos Request y SQL. Un nodo posterior puede usar `{{token}}` extraído por el navegador.

```json
{
  "timeoutMs": 30000,
  "captures": [{"urlIncludes": "/api/resultado", "source": "responseBody", "path": "token", "variable": "token"}],
  "steps": [
    {"action": "fill", "selector": "#email", "value": "{{email}}"},
    {"action": "click", "selector": "#continuar"},
    {"action": "waitResponse", "urlIncludes": "/api/resultado"},
    {"action": "waitSelector", "selector": "#resultado"},
    {"action": "extract", "selector": "#resultado", "variable": "texto"}
  ]
}
```

La URL del nodo se abre al empezar. También hay pasos `goto`, `waitUrl`, `permissions` y `camera`. `captures` admite URL/parámetro, cabeceras y cuerpo JSON de petición o respuesta. `extract` lee texto o un atributo del DOM. Los valores anteriores se usan con `{{nombre}}`.

Para cámara, añade `camera: {"initial":"A","clips":{"A":{"url":"https://tu-servidor/frente.mp4","type":"video"},"B":{"url":"https://tu-servidor/reverso.mp4","type":"video"}}}` y cambia con `{"action":"camera","clip":"B"}`. Volver a seleccionar un clip lo reinicia. `type:"image"` mantiene una imagen fija. `camera.triggers` admite `{"urlIncludes":"/pedir-reverso","clip":"B"}` o `{"selector":"#instruccion","textIncludes":"reverso","clip":"B"}`. Los disparadores DOM actúan una vez por documento; el paso explícito espera la carga del clip.

Se mantiene el mismo MediaStream al cambiar de clip. Necesita HTTPS o localhost y medios accesibles con CORS compatible. Es una cámara de canvas en la página, sin audio ni emulación completa de dispositivo físico. Cada nodo abre una sesión limpia, sin heredar cookies del modo Live.

El resultado muestra verde/rojo, paso fallido, consola, errores de página y peticiones, traza de red y captura. El CLI ejecuta la misma configuración en headless: `flow-run --flow mi.flow.json --report`. El informe JSON/Markdown conserva la captura y la traza. En Docker, una web local del PC se indica con `http://host.docker.internal:PUERTO` (no `localhost`, que dentro de Chrome es el contenedor).

[Guía completa y demo](../web-automation.md).
