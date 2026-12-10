---
sidebar_position: 12
sidebar_label: "Paper trading"
title: "Paper trading"
description: "La cuenta simulada integrada de Atomik: $100,000 en fondos virtuales, datos de mercado en vivo y el mismo flujo de ejecución que las cuentas reales, sin necesidad de bróker."
keywords: ["paper trading", "simulated trading account", "practice futures trading", "demo trading", "virtual trading account", "cuenta de práctica", "cuenta simulada", "practicar trading de futuros"]
---

# Paper trading

Atomik tiene un bróker simulado integrado: la cuenta **Atomik Paper**. Con un clic obtienes **$100,000 en fondos virtuales** para operar contra datos de mercado en vivo: sin registrarte en un bróker, sin API keys, sin riesgo. Todos los planes (Builder, Pro, Elite) incluyen cuentas paper.

## Qué la hace útil {#what-makes-it-useful}

La cuenta paper no es un simulador de gráficos de juguete añadido a un lado. Las órdenes paper pasan por el **mismo flujo de ejecución que las cuentas reales**: la misma recepción de webhooks, el mismo motor de estrategias, el mismo seguimiento de posiciones, el mismo panel. Cuando tu estrategia funciona en paper, probaste el sistema real con el que vas a operar en vivo: lo único que cambia después es la cuenta a la que apunta.

Úsala para:

- **Verificar tu automatización de principio a fin**: alerta de TradingView → webhook → ejecución, antes de involucrar cualquier cuenta real
- **Hacer forward testing de una estrategia** que salió bien en el backtest, con datos en vivo que nunca ha visto
- **Operar manualmente** desde el gráfico con el panel de BUY/SELL, para aprender la plataforma
- **Probar una estrategia del marketplace** antes de usarla con dinero real (las estrategias del marketplace vienen con Pro y Elite)

## Crear una {#setting-one-up}

1. **Panel → Cuentas → + Conectar cuenta**
2. Elige **Atomik Paper**

La cuenta aparece al instante como `ATMK-…` con una etiqueta `PAPER` y un saldo de $100,000. Las cuentas paper tienen su propio cupo, separado de las cuentas reales: 3 en todos los planes. Tener más de una es útil para correr dos estrategias lado a lado.

## Cómo usarla {#using-it}

Una cuenta paper se comporta como cualquier cuenta conectada:

- **Activa estrategias en ella**: funcionan las estrategias de webhook, de motor y del marketplace; las del marketplace requieren Pro o Elite ([cómo](./trading-strategies))
- **Opérala manualmente**: define su cantidad, actívala y usa los botones BUY/SELL del gráfico
- **Dale seguimiento**: las posiciones, el P&L abierto y el P&L del día se actualizan en vivo en la tarjeta de la cuenta y en la pestaña Posiciones

## Paper vs. real: qué es diferente {#paper-vs-live-whats-different}

Una lista honesta, porque las diferencias importan:

| | Paper | Real |
|---|---|---|
| Datos de mercado | Reales, en vivo | Reales, en vivo |
| Flujo de ejecución | Idéntico | Idéntico |
| Ejecuciones | Simuladas contra precios en vivo | Ejecuciones reales de tu bróker |
| Slippage y posición en la cola | No se modelan por completo: las ejecuciones son optimistas | Reales |
| Emociones | Ausentes | Muy presentes |

Una estrategia que apenas funciona en paper probablemente pierda en real: tanto las ejecuciones reales como la psicología real tienen un costo. Exige un margen de seguridad antes de pasar una estrategia a una cuenta fondeada o real, y cuando lo hagas, empieza con el tamaño mínimo.

## La progresión que funciona {#the-progression-that-works}

```
Backtest → Paper → Real con tamaño pequeño → Escalar gradualmente
```

1. Haz el [backtest](./backtesting) de la idea: descártala sin gastar si no tiene ventaja
2. Córrela en **paper durante un par de semanas**: datos en vivo, cero riesgo
3. Pasa a una cuenta real o fondeada con **1 contrato**
4. Escala solo cuando los resultados en real coincidan con los de paper

## Próximos pasos {#next-steps}

- [Tu primera operación automatizada](./first-trade): usa una cuenta paper de principio a fin
- [Conexión de bróker](./broker-connection): cuando estés listo para conectar la cuenta real
- [Cuentas de prop firm](./prop-firms): prueba en paper antes de apuntar cualquier cosa a una evaluación
