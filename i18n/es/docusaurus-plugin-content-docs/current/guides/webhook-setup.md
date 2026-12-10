---
sidebar_position: 3
title: "Guía de configuración de webhooks"
description: "Aprende a crear, configurar y proteger webhooks en Atomik Trading. Incluye el formato del payload, la integración con TradingView, los límites de frecuencia y la solución de problemas."
keywords: ["webhook setup", "TradingView webhook", "trading automation webhook", "webhook payload", "webhook security", "configurar webhook", "webhook de TradingView", "trading automatizado con webhooks"]
---

# Guía de configuración de webhooks

Los webhooks son el núcleo de la automatización de Atomik Trading. Permiten que plataformas externas como TradingView envíen señales de trading directamente a tus cuentas de bróker conectadas, ejecutando operaciones en milisegundos sin intervención manual.

:::tip ¿Nuevo en la automatización con TradingView?
Para la versión corta (cómo funciona, qué brókers se conectan y qué incluye cada plan), consulta [Automatización de TradingView en Atomik](https://atomiktrading.io/tradingview-automation). Esta guía es la referencia completa.
:::

## Cómo funcionan los webhooks {#how-webhooks-work}

```
Alerta de TradingView → HTTP POST → URL del webhook de Atomik → Asociar estrategia → Ejecutar en el bróker
```

1. Creas un webhook en Atomik y obtienes una URL única + una clave secreta
2. Pegas esa URL en TradingView (o en cualquier fuente de alertas)
3. Cuando se dispara una alerta, envía un payload JSON a la URL de tu webhook
4. Atomik valida la solicitud, la asocia con tu estrategia activada y ejecuta la operación en tu cuenta de bróker vinculada

## Crear un webhook {#creating-a-webhook}

Los webhooks se crean desde el **panel de Estrategias** del panel principal (abajo a la derecha):

![Pestaña Webhooks en el panel de estrategias del panel principal](/img/screenshots/webhooks-panel.png)

1. Haz clic en **+ Crear** y elige **Estrategia de webhook**
2. Elige tu intención: **Uso personal** para tu propio trading (puedes compartirla o monetizarla después)
3. En el paso de **Configuración**, ponle nombre a la estrategia, elige el tipo de estrategia más parecido y selecciona **TradingView Pine Script** (o **Implementación personalizada** para cualquier otra fuente HTTP) como fuente de señales
4. Revisa y crea; recibirás:
   - Un **token del webhook** (la ruta única de la URL)
   - Una **clave secreta** (para validar las solicitudes; copia la URL completa de inmediato, la clave secreta no se vuelve a mostrar)

Tus webhooks están en la pestaña **Webhooks** del mismo panel, cada uno con sus registros de entrega.

La URL completa de tu webhook será:

```
https://api.atomiktrading.io/api/v1/webhooks/{your-token}?secret={your-secret-key}
```

## Formato del payload del webhook {#webhook-payload-format}

Atomik espera un cuerpo JSON con estos campos:

| Campo | Tipo | Obligatorio | Descripción |
|-------|------|----------|-------------|
| `action` | string | Sí | `"BUY"`, `"SELL"` o `"EXIT"` (no distingue mayúsculas de minúsculas). `EXIT` siempre cierra: el tamaño se define con los porcentajes de `comment` que verás abajo, y si no hay ninguno, cierra todo. |
| `comment` | string | No | Tipo de señal de salida (ver abajo) |
| `quantity` | number | No | Tamaño de la orden; solo lo leen las estrategias configuradas como **Desde el JSON de la alerta** (ver [De dónde sale la cantidad](#where-the-quantity-comes-from)) |

### Ejemplos básicos {#basic-examples}

**Abrir una posición larga:**
```json
{
  "action": "BUY"
}
```

**Cerrar una posición larga (salida completa):**
```json
{
  "action": "SELL",
  "comment": "EXIT_FINAL"
}
```

**Salida parcial (50% de la posición):**
```json
{
  "action": "SELL",
  "comment": "EXIT_50"
}
```

### Tipos de comentario de salida {#exit-comment-types}

El campo `comment` controla las salidas parciales y completas:

| Comentario | Efecto |
|---------|--------|
| `EXIT_50` o `EXIT_HALF` | Cierra el 50% de la posición |
| `EXIT_25` | Cierra el 25% de la posición |
| `EXIT_75` | Cierra el 75% de la posición |
| `EXIT_FINAL`, `EXIT_ALL` o `EXIT_100` | Cierra el 100% de la posición |
| `EXIT_33` (cualquier número) | Cierra ese porcentaje de la posición |
| `ENTRY` | Entrada a una nueva posición |
| *(sin comentario)* | Por defecto, salida completa (100%) |

Las cantidades se redondean hacia arriba con `math.ceil()` para no dejar fracciones de acciones.

## De dónde sale la cantidad {#where-the-quantity-comes-from}

Cada estrategia que activas lo decide por sí misma, en el diálogo de activación:

**Definida en Atomik** (la opción por defecto): la cantidad que escribiste al activar la
estrategia es la que se opera, en cada señal. Se ignora cualquier `quantity` que venga en la alerta.
Así es como siempre han funcionado los webhooks, y para ti no cambia nada.

**Desde el JSON de la alerta**: tu alerta envía `"quantity"` y eso es lo que se opera.
Úsalo cuando la propia estrategia decide el tamaño de la posición. En TradingView,
`{{strategy.order.contracts}}` da el número correcto tanto en entradas como en salidas:

```json
{
  "action": "{{strategy.order.action}}",
  "comment": "{{strategy.order.comment}}",
  "quantity": "{{strategy.order.contracts}}"
}
```

Dos cosas que debes saber antes de cambiar una estrategia a esta opción:

- **Las salidas también la usan.** `{"action": "SELL", "quantity": 1}` cierra **1 contrato**,
  no toda la posición. Si no incluyes `quantity` en una salida, los porcentajes de `comment`
  de arriba siguen aplicándose con normalidad.
- **Máximo por señal.** Defínelo al hacer el cambio, y cualquier alerta que pida más
  opera ese tope en su lugar. Si lo dejas en blanco, se aplica un máximo de la plataforma de 50 contratos.
  Esto limita un error de escritura en tu estrategia, o a cualquiera que consiga la URL
  de tu webhook.

Si una alerta no envía cantidad, o envía algo que no se puede usar, la estrategia vuelve
a la cantidad configurada en Atomik en lugar de saltarse la operación.

La opción vive en cada estrategia activada, no en el webhook; así que si
compartes una estrategia, cada suscriptor sigue controlando el tamaño que se opera en su propia
cuenta.

Las cantidades del payload solo aplican a estrategias de una sola cuenta. Los grupos de varias cuentas
mantienen las cantidades por cuenta que configuraste para ellos.

## Integración con TradingView {#tradingview-integration}

### Configurar las alertas {#setting-up-alerts}

1. Abre tu gráfico en TradingView y agrega tu indicador o estrategia
2. Haz clic en el botón **Alert** (ícono de campana) o presiona `Alt+A`
3. Define tu condición (por ejemplo, "RSI cruza por debajo de 30")
4. En **Notifications**, marca **Webhook URL**
5. Pega la URL completa de tu webhook de Atomik (incluido `?secret=`)
6. En el campo **Message**, escribe tu payload:

**Para una alerta de compra simple:**
```json
{"action": "BUY"}
```

**Para una alerta de venta/salida:**
```json
{"action": "SELL", "comment": "EXIT_FINAL"}
```

### Ejemplo de estrategia en Pine Script {#pine-script-strategy-example}

Si usas una estrategia de Pine Script, puedes usar las variables integradas de TradingView:

```pinescript
//@version=5
strategy("My Strategy", overlay=true)

// Your entry/exit logic
longCondition = ta.crossover(ta.sma(close, 20), ta.sma(close, 50))
shortCondition = ta.crossunder(ta.sma(close, 20), ta.sma(close, 50))

if longCondition
    strategy.entry("Long", strategy.long, comment="ENTRY")

if shortCondition
    strategy.close("Long", comment="EXIT_FINAL")
```

Luego define el mensaje del webhook así:
```json
{"action": "{{strategy.order.action}}", "comment": "{{strategy.order.comment}}"}
```

## Seguridad del webhook {#webhook-security}

### Validación de la clave secreta {#secret-key-validation}

Por defecto, los webhooks exigen una clave secreta válida enviada como parámetro de consulta. Las solicitudes sin una clave secreta que coincida reciben una respuesta `401 Unauthorized`.

### Lista de IP permitidas {#ip-allowlisting}

Puedes restringir qué direcciones IP pueden disparar tu webhook:

1. Ve a **Webhooks** → selecciona tu webhook → **Editar**
2. Escribe las IP permitidas como una lista separada por comas (por ejemplo, `52.89.214.238, 34.212.75.30`)
3. Guarda; cualquier solicitud desde una IP que no esté en la lista recibirá `403 Forbidden`

TradingView envía las alertas desde un conjunto conocido de direcciones IP que aparecen en su documentación.

### Límite de frecuencia {#rate-limiting}

Los webhooks tienen un límite de **10 solicitudes por segundo** para soportar estrategias de alta frecuencia y a la vez evitar abusos. Si superas este límite, recibes `429 Too Many Requests`.

Además, una **ventana de idempotencia de 1 segundo** (respaldada en Redis) evita ejecuciones duplicadas por señales repetidas.

## Límites de webhooks por plan {#webhook-limits-by-tier}

| Plan | Webhooks activos |
|------|----------------|
| Builder ($49/mes) | 3 |
| Pro ($129/mes) | 10 |
| Elite ($349/mes) | Ilimitados |

Consulta [Suscripción y precios](./subscription-pricing) para ver todos los detalles de los planes.

## Probar tu webhook {#testing-your-webhook}

1. **Revisa los registros del webhook**: después de disparar una alerta, ve a **Webhooks** → tu webhook → **Registros** para ver las solicitudes entrantes, el estado de validación y cualquier error
2. **Usa una alerta de prueba**: crea una alerta en TradingView con una condición que se dispare de inmediato (por ejemplo, "El precio cruza por encima de $0.01") para verificar la conexión sin esperar una señal real
3. **Empieza con paper trading**: conecta una cuenta de bróker paper/demo y prueba con alertas reales antes de operar en real

## Solución de problemas {#troubleshooting}

| Problema | Solución |
|---------|----------|
| La alerta se dispara pero no se ejecuta ninguna operación | Revisa los registros del webhook en busca de errores. Verifica que la clave secreta de la URL sea correcta. Confirma que el webhook esté vinculado a una estrategia activada con una cuenta de bróker activa. |
| `401 Unauthorized` | Falta la clave secreta o es incorrecta. Vuelve a copiarla desde la configuración del webhook. |
| `403 Forbidden` | La IP no está en la lista de permitidas, o tu suscripción está inactiva. Revisa ambas cosas. |
| `429 Too Many Requests` | Estás superando las 10 solicitudes por segundo. Reduce la frecuencia de las alertas. |
| `404 Not Found` | El token del webhook es incorrecto o el webhook se eliminó. Verifica la URL. |
| Operaciones duplicadas | La ventana de idempotencia de 1 segundo debería evitarlo. Si los duplicados continúan, revisa que tu alerta no se dispare varias veces por vela (usa "Once Per Bar Close"). |

## Formato de la respuesta {#response-format}

Las solicitudes de webhook exitosas devuelven `202 Accepted`:

```json
{
  "status": "accepted",
  "message": "Webhook received and being processed",
  "webhook_id": 123,
  "timestamp": "2026-03-20T12:34:56.789123"
}
```

La operación se procesa de forma asíncrona; revisa tu panel o tu cuenta de bróker para confirmar la ejecución.

## Próximos pasos {#next-steps}

- [Tu primera operación automatizada](./first-trade): recorrido completo de principio a fin
- [Automatización de TradingView en Atomik](https://atomiktrading.io/tradingview-automation): resumen, brókers y planes
- [Estrategias de trading](./trading-strategies): tipos de estrategia y configuración
- [Buenas prácticas de seguridad](./security): guía completa para reforzar la seguridad
