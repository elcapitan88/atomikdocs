---
sidebar_position: 4
title: "Automatiza cualquier indicador de TradingView"
description: "Convierte cualquier indicador de TradingView —incluidos los de pago y protegidos— en una estrategia automatizada con la plantilla gratuita y de código abierto de Atomik. Filtro de sesión, stops y objetivos, salidas parciales y alertas de webhook listas para usar, sin escribir nada de JSON."
keywords: ["automate TradingView indicator", "TradingView indicator auto trading", "TradingView strategy automation", "indicator webhook automation", "auto trade indicator signals", "TradingView automation futures", "prop firm automation", "automatizar indicador de TradingView", "trading automático con indicador", "automatizar señales de TradingView"]
---

# Automatiza cualquier indicador de TradingView

Si un indicador en tu gráfico da buenas señales, lo que falta es la ejecución: alguien todavía tiene que estar frente a la pantalla para tomar la operación. Esta guía cierra ese hueco con nuestra plantilla de estrategia gratuita y de código abierto en TradingView:

**[Webhook Strategy Template - Connect Any Indicator [Atomik]](https://www.tradingview.com/script/PnwWVJIH-Webhook-Strategy-Template-Connect-Any-Indicator-Atomik/)**

Apunta la plantilla a cualquier indicador que grafique su señal —incluidos los indicadores de pago y protegidos que ya tienes— y la plantilla lo envuelve con un filtro de sesión, stops y objetivos, salidas parciales opcionales y alertas de webhook ya preparadas. Así, una sola alerta de TradingView maneja las entradas, las salidas y los cierres de fin de día en todas las cuentas de bróker que hayas conectado a Atomik.

Nunca escribes ni una línea de JSON. La plantilla arma cada payload internamente, exactamente en el formato que espera el [procesador de webhooks](./webhook-setup) de Atomik.

```
El plot de tu indicador → Plantilla de Atomik (sesión / riesgo / brackets)
        → una alerta de TradingView → webhook de Atomik → tu(s) cuenta(s) de bróker
```

## Lo que necesitas {#what-you-need}

| Requisito | Por qué |
|---|---|
| Un **plan de pago** de TradingView (Essential o superior) | Las notificaciones por webhook en las alertas son una función de pago de TradingView |
| Un plan de Atomik (Builder, Pro o Elite) | Todos los planes incluyen estrategias por webhook: 3 en Builder, 10 en Pro, ilimitadas en Elite. Consulta los [precios](./subscription-pricing) |
| Un bróker conectado o una cuenta paper | Empieza con la [cuenta paper integrada](./paper-trading), siempre |
| Un indicador que **grafique** su señal con un plot | Consulta las reglas de compatibilidad abajo: esta es la única restricción real |

## Qué indicadores funcionan {#which-indicators-work}

La plantilla lee tu indicador mediante el sistema de entradas de fuente (source inputs) de TradingView, que tiene reglas estrictas:

- ✅ **Scripts `indicator()` que exponen la señal mediante `plot()`**: cualquier serie graficada funciona. Un valor **mayor que 0** en una vela se lee como señal.
- ✅ **Indicadores de código cerrado, protegidos y solo por invitación**: sus plots igual aparecen en el menú desplegable. No necesitas el código fuente.
- ❌ **Scripts `strategy()`**: TradingView nunca muestra los plots de una estrategia en el menú desplegable de fuente de otro script, sin importar lo que grafique.
- ❌ **Señales dibujadas solo con `plotshape()`, `plotchar()` o etiquetas**: las flechas y marcadores que no están respaldados por un `plot()` no se pueden seleccionar.

**Cómo revisar cualquier indicador en 10 segundos:** agrégalo a tu gráfico, abre la configuración de la plantilla y haz clic en el menú desplegable **Long signal**. Si aparece el nombre del indicador con una salida seleccionable, funciona. Si no aparece para nada, es un script de estrategia o solo dibuja formas.

## Paso 1: crea tu webhook de Atomik {#step-1--create-your-atomik-webhook}

Sigue la [Guía de configuración de webhooks](./webhook-setup) para crear un webhook y activar una estrategia en él. Aquí importan dos cosas:

1. **Copia la URL completa del webhook (incluido `?secret=`) de inmediato**: el secret solo se muestra una vez.
2. **Actívala primero en una cuenta paper.** Una fuente de señales mal conectada dispara órdenes reales; descúbrelo con dinero simulado.

## Paso 2: agrega la plantilla y prueba la conexión {#step-2--add-the-template-and-test-the-plumbing}

1. Abre la [página del script de la plantilla](https://www.tradingview.com/script/PnwWVJIH-Webhook-Strategy-Template-Connect-Any-Indicator-Atomik/) y haz clic en **Use on chart** (o busca "Atomik Template" en el diálogo de indicadores de tu gráfico).
2. Por ahora deja **Use external signals** en OFF. En este modo, la plantilla opera un cruce de EMA 9/21 integrado: señales desechables que existen para que puedas verificar la conexión de punta a punta.
3. Crea la alerta (Paso 5 más abajo), deja que se dispare una señal de prueba y confírmala en **Webhooks → tu webhook → Logs** en Atomik, y luego como una posición en tu cuenta paper.

Probar primero con la señal integrada significa que, cuando conectes tu indicador real, la única variable nueva será el propio indicador.

## Paso 3: conecta tu indicador {#step-3--wire-your-indicator}

1. Agrega tu indicador al mismo gráfico.
2. En la configuración de la plantilla, en **Long signal** elige el plot largo de tu indicador y en **Short signal** su plot corto. Cualquier valor por encima de 0 al cierre de una vela dispara una entrada.
3. Activa **Use external signals** (ON).
4. **Si tu indicador solo opera en una dirección, desmarca "Enable longs" o "Enable shorts" para el lado que no señala.** Esto importa: una entrada de fuente que nunca asignaste igual tiene un valor por defecto (`close`), que siempre es positivo; con ese lado activado, la plantilla lo dispararía en cada vela elegible.

Revisa visualmente la conexión antes de crear la alerta: la plantilla dibuja un pequeño triángulo en cada entrada que tomaría. Desplázate hacia atrás: los triángulos deben coincidir con las señales de tu indicador dentro de tu ventana de sesión, y en ningún otro lugar.

## Paso 4: configura la estrategia {#step-4--configure-the-strategy}

Toda la configuración está en el diálogo de configuración de la plantilla, agrupada en este orden:

| Grupo | Qué controla |
|---|---|
| **Session** | La ventana de entrada (por defecto: 09:30–11:00 Nueva York) y su zona horaria. **Flatten at session end** cierra cualquier posición abierta cuando termina la ventana. La mayoría de las prop firms exigen estar sin posición al cierre, así que déjalo activado en cuentas fondeadas. |
| **Risk** | Stop y objetivo como **ticks** fijos, **porcentaje** del precio de entrada o múltiplos de **ATR**. Los niveles se fijan en la entrada y se dibujan en el gráfico. |
| **Partial exit** | Opcional: cierra el 50% en un primer objetivo (se envía como `EXIT_50`) y deja correr el resto hasta el objetivo completo o el stop. |
| **Order size** | Deja **Send quantity in the alert** desactivado, a menos que tu activación en Atomik esté configurada para tomar la cantidad [del JSON de la alerta](./webhook-setup#where-the-quantity-comes-from). De lo contrario, se opera el tamaño configurado en tu estrategia activada. |

## Paso 5: crea la única alerta {#step-5--create-the-one-alert}

1. En el gráfico, crea una alerta. En **Condition**, elige **Atomik Connect Any Indicator**.
2. Reemplaza todo el contenido del cuadro **Message** exactamente por:

```
{{strategy.order.alert_message}}
```

3. En **Notifications**, activa **Webhook URL** y pega la URL completa de tu webhook de Atomik (con `?secret=`).

Esa única alerta lo lleva todo —entradas, salidas parciales, salidas por bracket y cierres de sesión— porque cada orden que coloca la plantilla lleva adjunto su payload completo. TradingView inserta el correcto cuando se dispara la orden. **Nunca edites ni agregues nada al mensaje**; el JSON escrito a mano es justo el error que esta plantilla existe para eliminar.

⚠️ **Las alertas son instantáneas.** TradingView congela la configuración de ambos scripts dentro de la alerta en el momento de crearla. Si cambias cualquier ajuste de la plantilla o de tu indicador, elimina la alerta y vuelve a crearla.

## Lo que envían las alertas {#what-the-alerts-send}

Como referencia, estos son los payloads que emite la plantilla, que ya coinciden con el [vocabulario de acciones y comentarios de salida](./webhook-setup#webhook-payload-format) de Atomik:

| Evento | Payload enviado |
|---|---|
| Entrada en largo | `{"action":"BUY","ticker":"...","price":...,"comment":"ENTRY"}` |
| Entrada en corto | `{"action":"SELL","ticker":"...","price":...,"comment":"ENTRY"}` |
| Salida parcial (primer objetivo) | `{"action":"EXIT",...,"comment":"EXIT_50"}` |
| Stop u objetivo completo | `{"action":"EXIT",...,"comment":"EXIT_FINAL"}` |
| Cierre al final de la sesión | `{"action":"EXIT",...,"comment":"EXIT_FINAL"}` |

`EXIT_50` cierra la mitad de tu posición y `EXIT_FINAL` la cierra completa, calculado sobre tu posición real en Atomik; así, las salidas parciales funcionan bien aunque tu cantidad configurada sea distinta de la cantidad del backtest de la plantilla.

## Límites honestos {#honest-limits}

- **Las ejecuciones del backtest son orientativas, no garantizadas.** El probador de estrategias de TradingView ejecuta los brackets exactamente en el nivel; tu ejecución real es la que te dé el bróker. Espera slippage, sobre todo en los stops.
- **Las salidas de la plantilla reemplazan las salidas de tu indicador.** La plantilla gestiona las posiciones con sus propios brackets fijos (ticks / porcentaje / ATR). Si tu indicador tiene una lógica de salida propia —trailing stops, salidas por señal—, la plantilla no la lee; de tu indicador solo vienen las señales de entrada.
- **Las señales se evalúan al cierre de la vela.** La plantilla opera a propósito velas confirmadas, no ticks dentro de la vela. Los indicadores que repintan seguirán repintando: una señal que desaparece antes de que cierre la vela nunca se dispara, pero un indicador que redibuja velas *cerradas* mostrará un historial que se ve mejor que lo que realmente se disparó.

## Solución de problemas {#troubleshooting}

| Problema | Causa y solución |
|---|---|
| Mi indicador no aparece en el menú desplegable de señales | Es un script `strategy()`, o solo dibuja formas/etiquetas. Consulta [Qué indicadores funcionan](#which-indicators-work). Si controlas el código fuente, agrega un `plot()` de la señal (cualquier valor > 0 en las velas con señal). |
| Se disparan operaciones en una dirección que mi indicador nunca señala | La fuente de ese lado sigue en su valor por defecto (`close`, siempre positivo). Desmarca **Enable longs**/**Enable shorts** para el lado que no usas. |
| Los triángulos de entrada no coinciden con las señales de mi indicador | Elegiste el plot equivocado (muchos indicadores exponen varios), o tu ventana de sesión filtra distinto que la lógica de sesión propia del indicador. |
| La alerta se dispara pero no se ejecuta nada | Revisa la [tabla de solución de problemas de webhooks](./webhook-setup#troubleshooting), empezando por los logs. |
| Cambié la configuración y no cambió nada | Las alertas guardan una instantánea de la configuración al crearse. Elimina la alerta y vuelve a crearla. |

## Próximos pasos {#next-steps}

- [Guía de configuración de webhooks](./webhook-setup): formato del payload, seguridad, logs
- [Automatización de TradingView en Atomik](https://atomiktrading.io/tradingview-automation): resumen, brókers y planes
- [Paper trading](./paper-trading): donde debe correr primero cada configuración nueva
- [Prop firms y cuentas fondeadas](./prop-firms): cómo usar la automatización en cuentas fondeadas
- [Copy trading](./copy-trading): replicar las mismas señales en varias cuentas
