---
sidebar_position: 1
sidebar_label: "Primera operación automatizada"
title: "Tu primera operación automatizada"
description: "Configura y ejecuta tu primera operación automatizada con Atomik Trading: de una cuenta paper a una señal real de TradingView, paso a paso y con capturas de pantalla."
keywords: ["automated trading", "first automated trade", "TradingView webhook tutorial", "paper trading", "trading automation tutorial", "trading automatizado", "primera operación automatizada", "tutorial webhook TradingView"]
---

# Tu primera operación automatizada

Este recorrido te lleva de una cuenta nueva a tu primera operación ejecutada automáticamente. Usa una **cuenta paper** (datos de mercado reales, dinero virtual), así que nada de esto arriesga un solo dólar. Toda la configuración toma unos diez minutos.

**Lo que vas a hacer:**

1. Agregar una cuenta Atomik Paper (no se necesita bróker)
2. Crear una estrategia de webhook y obtener tu URL de webhook
3. Activar la estrategia en tu cuenta paper
4. Apuntar una alerta de TradingView a tu webhook
5. Ver cómo se ejecuta la operación en el panel

## Paso 1: agrega una cuenta paper {#step-1-add-a-paper-account}

Todo sucede en el **Panel**: el gráfico a la izquierda, tus cuentas y estrategias a la derecha.

![El panel de Atomik: gráfico, panel de trading, cuentas y estrategias](/img/screenshots/dashboard.png)

1. En el panel de **Cuentas** (arriba a la derecha), haz clic en **+ Conectar cuenta**
2. Elige **Atomik Paper**: una cuenta simulada con $100,000 en fondos virtuales, sin necesidad de bróker

![Selección de bróker: Tradovate, IB, TopstepX y Atomik Paper](/img/screenshots/broker-select.png)

La nueva cuenta aparece en tu panel de Cuentas como `ATMK-…` con una etiqueta `PAPER`. Las cuentas paper pasan por el mismo flujo de ejecución que las cuentas reales, así que lo que aprendas aquí aplica directamente.

(Si prefieres conectar primero un bróker real, consulta la [guía de conexión de bróker](./broker-connection): Tradovate toma unos dos minutos vía OAuth).

## Paso 2: crea una estrategia de webhook {#step-2-create-a-webhook-strategy}

1. En el panel de **Estrategias** (abajo a la derecha), haz clic en **+ Crear**
2. Elige **Estrategia de webhook**: tus señales vendrán de TradingView y harán POST a una URL de webhook de Atomik

![Crear una estrategia: webhook o motor](/img/screenshots/create-strategy.png)

3. Elige **Uso personal** (más adelante puedes compartir o monetizar una estrategia; consulta la [guía del marketplace](./marketplace))
4. En el paso de **Configuración**, ponle un nombre a la estrategia (por ejemplo, "Mi primera estrategia"), elige el tipo de estrategia más cercano y selecciona **TradingView Pine Script** como fuente de señales
5. Revisa y crea

Cuando se crea la estrategia, obtienes su **URL de webhook** con un secreto incluido. **Cópiala ahora**: por seguridad, la URL completa con el secreto solo se muestra al crearla. Se ve así:

```
https://api.atomiktrading.io/api/v1/webhooks/{token}?secret={secret}
```

Tus webhooks siempre están visibles en la pestaña **Webhooks** del mismo panel, donde puedes revisar los registros de entrega más tarde.

## Paso 3: actívala en tu cuenta paper {#step-3-activate-it-on-your-paper-account}

Una estrategia solo opera cuando está **activada** en una cuenta específica:

1. En el panel de Estrategias, haz clic en **Activar**
2. Selecciona tu nueva estrategia de webhook como fuente de señales
3. Selecciona tu cuenta paper
4. Define la cantidad (empieza con **1** contrato)
5. Enciende la estrategia

La tarjeta de la estrategia ahora muestra su símbolo, cuenta y cantidad, con un interruptor para pausarla en cualquier momento.

## Paso 4: apunta una alerta de TradingView a tu webhook {#step-4-point-a-tradingview-alert-at-your-webhook}

En TradingView (se necesita un plan de pago de TradingView para las alertas con webhook):

1. Abre un gráfico y crea una **alerta** (para una primera prueba, basta con una alerta simple de cruce de precio)
2. En la ventana de la alerta, abre la pestaña **Notificaciones** y activa **URL del webhook**
3. Pega tu URL de webhook de Atomik
4. Define el **mensaje** de la alerta como:

```json
{"action": "BUY"}
```

Ese es el payload mínimo: Atomik lee el `action` y ejecuta con la cantidad que configuraste en el paso 3. Para salidas, salidas parciales y tamaño de posición definido por la estrategia, consulta la [guía de configuración de webhooks](./webhook-setup).

:::tip Dispárala manualmente
No tienes que esperar al mercado: puedes probar el flujo con cualquier cliente HTTP. Envía un POST con el cuerpo `{"action": "BUY"}` a tu URL de webhook y la operación se ejecuta de inmediato.
:::

## Paso 5: mira cómo se ejecuta {#step-5-watch-it-execute}

Cuando se dispara la alerta:

- La pestaña **Posiciones** (debajo del gráfico) muestra la nueva posición abierta
- La tarjeta de tu cuenta paper actualiza su **P&L abierto** en tiempo real
- La pestaña **Webhooks** muestra la entrega en los registros del webhook: es el primer lugar donde mirar si no pasó nada

Para cerrar la posición, envía el payload de salida desde otra alerta (o manualmente):

```json
{"action": "SELL", "comment": "EXIT_FINAL"}
```

## Si no pasó nada {#if-nothing-happened}

Revisa esto en orden; cubre casi todos los errores de la primera vez:

1. **Registros del webhook** (pestaña Webhooks): ¿llegó la solicitud? ¿Hay algún mensaje de error?
2. **La estrategia está encendida**: el interruptor de la tarjeta de la estrategia debe estar activo
3. **La cuenta correcta**: la estrategia debe estar vinculada a la cuenta que estás mirando
4. **El payload es JSON válido**: `{"action": "BUY"}`, comillas rectas, sin coma al final

Más casos en las [preguntas frecuentes](./faq).

## A dónde ir después {#where-to-go-next}

- **[Configuración de webhooks](./webhook-setup)**: referencia completa del payload: salidas, salidas parciales, cantidad desde la alerta
- **[Conexión de bróker](./broker-connection)**: conecta Tradovate o una cuenta fondeada cuando estés listo para operar en real
- **[Paper trading](./paper-trading)**: cómo funciona la cuenta simulada
- **[Strategy Builder](./strategy-builder)**: deja que la IA escriba y haga el backtest de una estrategia por ti, sin necesidad de TradingView
- **[Copy trading](./copy-trading)**: usa una estrategia en varias cuentas

Empieza en paper, verifica el ciclo completo de principio a fin y solo entonces apunta una estrategia a una cuenta fondeada o real con un tamaño pequeño.
