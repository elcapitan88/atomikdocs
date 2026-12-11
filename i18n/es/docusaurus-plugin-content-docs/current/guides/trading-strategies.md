---
sidebar_position: 4
title: "Guía de estrategias de trading"
description: "Aprende a configurar y administrar estrategias de trading en Atomik Trading. Cubre estrategias activadas por webhook, estrategias del marketplace, tamaño de posición y salidas parciales."
keywords: ["trading strategies", "automated strategies", "webhook trading", "strategy marketplace", "copy trading", "partial exits", "estrategias de trading", "estrategias automatizadas", "salidas parciales"]
---

# Estrategias de trading

Atomik Trading ofrece varias formas de automatizar tu trading. Esta guía explica cómo funcionan las estrategias, cómo configurarlas y cómo administrar entradas y salidas.

## Tipos de estrategia {#strategy-types}

### 1. Estrategias activadas por webhook {#1-webhook-triggered-strategies}

El enfoque más común. Creas un webhook, lo vinculas a una cuenta de bróker mediante una **estrategia activada** y envías señales desde TradingView o cualquier plataforma capaz de hacer solicitudes HTTP.

**Flujo:**
```
Señal externa → Webhook → Estrategia activada → Ejecución en el bróker
```

Consulta la [guía de configuración de webhooks](./webhook-setup) para crear webhooks y configurar payloads.

### 2. Estrategias del marketplace {#2-marketplace-strategies}

Explora las estrategias que publican otros traders en el [marketplace](./marketplace). Cuando te suscribes a una estrategia del marketplace, se crea una estrategia activada vinculada a tu cuenta de bróker: las señales del webhook del creador se ejecutan automáticamente en tu cuenta.

### 3. Estrategias de motor (tu Python, corriendo en Atomik) {#3-engine-strategies-your-python-running-on-atomik}

Elige **Estrategia de motor** en el flujo de Crear del panel (o construye una en el [Strategy Builder](./strategy-builder)) y tu propio Python corre directamente en el motor de estrategias de Atomik contra datos de mercado en vivo: sin servicios externos, sin alertas que conectar.

Tu código se valida en el mismo entorno aislado (sandbox) en el que corre el motor en vivo, se le hace un backtest con datos históricos reales y luego se activa en una cuenta paper o real como cualquier otra estrategia. Las estrategias que escribes con el Builder de IA o que guardas a través del [conector MCP](./mcp-connector) siguen este mismo camino.

## Estrategias activadas {#activated-strategies}

Una **estrategia activada** es el vínculo entre una fuente de señales (webhook, estrategia de motor o suscripción del marketplace) y tu cuenta de bróker. Define:

- Qué webhook o código de estrategia genera las señales
- Qué cuenta de bróker recibe las operaciones
- Si la estrategia está activa en este momento

### Crear una estrategia activada {#creating-an-activated-strategy}

1. En el panel de **Estrategias** del panel principal, haz clic en **Activar**
2. Selecciona la fuente de señales: un webhook, una estrategia de motor o una estrategia del marketplace
3. Elige la cuenta en la que vas a operar (empezar en paper es un buen hábito)
4. Configura la cantidad (contratos por señal)
5. Enciende la estrategia: la tarjeta muestra su símbolo, cuenta y cantidad, con un interruptor para pausarla en cualquier momento

Solo las estrategias marcadas como activas ejecutan las señales entrantes. Puedes pausar una estrategia en cualquier momento apagando su interruptor.

## Tamaño de posición y salidas {#position-sizing-and-exits}

### Señales de entrada {#entry-signals}

Cuando llega una señal `BUY` o `SELL` sin una posición existente (o con un comentario `ENTRY`), Atomik abre una nueva posición usando la cantidad configurada en tu estrategia activada.

### Señales de salida {#exit-signals}

Las señales de salida usan el campo `comment` del payload del webhook para controlar qué parte de tu posición cerrar:

| Señal | Acción |
|--------|--------|
| `{"action": "SELL", "comment": "EXIT_FINAL"}` | Cierra el 100% de la posición larga |
| `{"action": "SELL", "comment": "EXIT_50"}` | Cierra el 50% de la posición larga |
| `{"action": "SELL", "comment": "EXIT_25"}` | Cierra el 25% de la posición larga |
| `{"action": "BUY", "comment": "EXIT_FINAL"}` | Cierra el 100% de la posición corta |

### Cómo funciona la lógica de salida {#how-exit-logic-works}

Atomik tiene en cuenta tu posición:

- **BUY + sin posición o con posición corta**: abre un largo (o cubre un corto)
- **SELL + posición larga**: cierra el largo o sale parcialmente de él
- **Señal de salida + sin posición**: se omite (evita una reversión accidental)

Las cantidades de las salidas parciales se redondean hacia arriba con `math.ceil()`. Por ejemplo, si tienes 7 contratos y envías `EXIT_50`, sale de `ceil(7 * 0.5) = 4` contratos.

## Ejecución en varias cuentas (copy trading) {#multi-account-execution-copy-trading}

Si tienes la misma estrategia activada en varias cuentas de bróker, las señales se ejecutan en todas ellas:

- **Cuenta líder**: se ejecuta de inmediato con un bloqueo a nivel de cuenta (tiempo límite de 30 segundos)
- **Cuentas seguidoras**: se agrupan en lotes con una ventana de 100 ms, hasta 10 órdenes simultáneas

Esto te permite escalar una estrategia en varias cuentas sin aumentar el riesgo por cuenta. Consulta [copy trading](./copy-trading) para todos los detalles.

## Límites de estrategias por plan {#strategy-limits-by-tier}

| Plan | Estrategias activas |
|------|------------------|
| Builder ($49/mes) | 3 (propias) |
| Pro ($129/mes) | 15 |
| Elite ($349/mes) | Ilimitadas |

## Buenas prácticas {#best-practices}

1. **Empieza con paper trading**: prueba tu estrategia en una cuenta demo antes de operar en real
2. **Usa salidas parciales**: sal de las posiciones por partes con `EXIT_50` / `EXIT_25` / `EXIT_FINAL` en lugar de salidas de todo o nada
3. **Un webhook por estrategia**: mantén las fuentes de señales limpias y fáciles de depurar
4. **Revisa los registros del webhook**: mira la pestaña de registros de tu webhook para verificar que las señales llegan y se ejecutan correctamente
5. **Usa "Once Per Bar Close"** en las alertas de TradingView para evitar señales duplicadas dentro de la misma vela

## Próximos pasos {#next-steps}

- [Configuración de webhooks](./webhook-setup): crea y configura webhooks
- [Copy trading](./copy-trading): escala en varias cuentas
- [Marketplace](./marketplace): explora y suscríbete a estrategias publicadas
- [Tu primera operación automatizada](./first-trade): recorrido de principio a fin, en una cuenta paper
