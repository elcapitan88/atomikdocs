---
sidebar_position: 5
title: "Opera las alertas de un indicador de Pine"
description: "Convierte un indicador de Pine Script en una estrategia que opera sus propias alertas: elige qué alerta compra y cuál vende, define un stop y Atomik guarda una copia como estrategia que puedes probar y activar."
keywords: ["indicador Pine Script a estrategia", "operar alertas de TradingView", "estrategia alertcondition", "automatizar indicador Pine", "automatización Pine Script"]
---

# Opera las alertas de un indicador de Pine

Un **indicador** de Pine Script dibuja señales y envía alertas, pero no tiene órdenes de compra ni de venta propias, así que por sí solo no puede operar. La mayoría de los indicadores sí dicen exactamente cuándo comprar y vender con sus alertas (`alertcondition(...)`). **Usar como estrategia** aprovecha esas alertas: eliges qué alerta compra y cuál vende, y Atomik escribe una **copia como estrategia** del script que las opera.

Tu indicador queda exactamente igual. La copia se guarda en tu Builder como **"Nombre (strategy)"**, y la pruebas y activas como cualquier otra estrategia de Pine. Crear la copia es gratis: no usa créditos de IA.

## Lo que necesitas

| Requisito | Por qué |
|---|---|
| Un indicador de Pine en el motor Pine de Atomik | Impórtalo en el Builder o pégalo en ARIA |
| Al menos un `alertcondition(...)` en el script | Son las alertas que puedes operar. Si no tiene, mira [¿Sin alertas?](#no-alerts) |
| Una cuenta de papel para empezar | Empieza siempre en [papel](./paper-trading). Las cuentas de bróker necesitan un backtest primero |

## Tres formas de hacerlo

**Desde tu panel.** Abre **Activar una estrategia** y selecciona tu indicador. Aparece marcado como *indicador, solo gráfico*. Debajo se abre un formulario corto: elige las alertas y actívala en tu cuenta de papel.

**Desde el Builder.** Abre el indicador. En el panel **Vista previa en vivo**, haz clic en **Convertir en estrategia**, elige las alertas y guarda. La nueva estrategia se abre para que hagas el backtest.

**Con ARIA.** Pídele algo como *"haz que mi SuperTrend opere sus alertas de compra y venta"*. ARIA muestra las alertas del script, te pregunta cuáles usar, crea la copia y te ofrece verla en el gráfico y hacer un backtest.

## Las opciones

| Opción | Qué hace | Por defecto |
|---|---|---|
| **Comprar cuando** | La alerta que abre largos | Atomik sugiere la primera alerta que parece de compra |
| **Vender cuando** | La alerta que abre cortos | La primera alerta que parece de venta |
| **Salir cuando** *(opcional)* | Una alerta que cierra la posición | Ninguna |
| **Dirección** | *Largos y cortos*: cada señal invierte la posición. *Solo largos* / *Solo cortos*: la señal contraria solo cierra la operación | Largos y cortos |
| **Stop loss** | × ATR (14), puntos o sin stop | **1.5 × ATR** |
| **Take profit** | Ninguno, × ATR, puntos o un múltiplo del stop | Ninguno |

Puedes elegir solo una alerta de compra o solo una de venta. Sin stop, una operación sigue abierta hasta la señal contraria, así que define un stop antes de operar en real.

Puedes cambiar la dirección, el stop y el take profit después en la configuración de la estrategia, en **Atomik trading**.

:::tip Elegir entre alertas parecidas
Muchos indicadores tienen una versión "Potential" y otra "Confirmed" de la misma señal. La estrategia ya espera al cierre de la vela (ver abajo), así que normalmente la alerta simple o "Potential" es la que quieres. La versión "Confirmed" suele ser la misma señal una vela después.
:::

## Cómo opera, comparada con las alertas

La estrategia opera **las mismas señales** que las alertas del indicador, pero no siempre en el mismo instante:

- **Las entradas esperan al cierre de la vela** y se ejecutan en la apertura de la siguiente, normalmente a uno o dos ticks del precio de la alerta.
- **Una señal que aparece a mitad de vela y desaparece antes del cierre nunca se opera.** Una alerta en vivo puede saltar en una vela que se está formando y luego desaparecer; la estrategia solo opera lo que quedó al cierre.
- **Los stops y take profits** son salidas que se envían en cuanto el precio toca el nivel. Son órdenes a mercado, así que en real la ejecución puede quedar a uno o dos ticks del nivel.
- **La tabla de aciertos del indicador no es tu P&L.** Tu backtest muestra los resultados reales de las operaciones que toma la estrategia.

## Antes de operar en real

1. **Actívala primero en papel** y observa algunas operaciones.
2. **Haz el backtest de la copia** en el Builder. Las cuentas de bróker (cualquier cuenta que no sea de papel) necesitan un backtest antes de activar la estrategia en ellas.
3. Después actívala en tu cuenta de bróker.

## ¿Sin alertas? {#no-alerts}

Algunos indicadores solo dibujan: no tienen llamadas a `alertcondition(...)`, así que no hay nada que elegir. Pídele a **ARIA** que convierta el indicador en una estrategia. ARIA lo reescribe con entradas y salidas basadas en su lógica, y el resultado pasa igual por las revisiones del motor Pine y por un backtest antes de poder operar.

## Bueno saber

- **Copiamos las señales de tu indicador; no las garantizamos.** Las alertas de un indicador no son un sistema de trading probado. Haz el backtest y luego opera en papel.
- **El repintado dentro del script** (por ejemplo `request.security` con lookahead, o código que mira velas futuras) puede hacer que un backtest se vea mejor que la operativa real. Eso pasa con cualquier estrategia de Pine.
- La copia conserva intactos los comentarios de encabezado y licencia del script.
