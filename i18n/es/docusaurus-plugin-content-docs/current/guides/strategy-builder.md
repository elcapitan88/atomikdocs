---
sidebar_position: 10
sidebar_label: "Strategy Builder"
title: "AI Strategy Builder"
description: "Describe una estrategia de trading en lenguaje sencillo y la IA de Atomik escribe el Python, lo valida en el sandbox del motor en vivo y le hace un backtest con datos reales de futuros."
keywords: ["AI strategy builder", "AI trading strategy", "no-code trading strategy", "generate trading strategy", "backtest AI strategy", "futures strategy builder", "estrategia de trading con IA", "crear estrategia de trading", "estrategia sin programar"]
---

# AI Strategy Builder

El Strategy Builder convierte la descripción de una idea de trading, escrita en lenguaje sencillo, en código de estrategia en Python que funciona: validado, probado con un backtest sobre datos históricos reales y listo para activarse en una cuenta paper o real. No necesitas programar, aunque puedes leer y editar cada línea que escribe.

![El Strategy Builder: chat con ARIA, código generado, configuración del backtest](/img/screenshots/strategy-builder.png)

Ábrelo desde la barra lateral: **Strategy Builder** (disponible en todos los planes).

## Cómo funciona {#how-it-works}

```
Describe la idea → la IA escribe Python → se valida en el sandbox del motor → backtest → ajusta → activa
```

1. **Describe**: dile a ARIA lo que quieres en el chat: "Entra largo en una ruptura del rango de apertura de 5 minutos en MNQ, stop de 20 ticks, objetivo de 40 ticks, sin posición a las 4 PM". Mientras más específico seas sobre entradas, salidas y sesiones, mejor será el primer borrador.
2. **Genera**: la IA escribe una estrategia completa según el contrato de estrategias de Atomik: la misma interfaz `BaseStrategy` que ejecuta el motor en vivo. El código aparece en el editor con una etiqueta **Valid** en cuanto pasa la validación.
3. **Haz el backtest**: elige un símbolo, una temporalidad y un rango de fechas, y ejecútalo sobre datos históricos reales de futuros. Obtienes la tasa de acierto, el profit factor, el drawdown, la curva de capital y el registro completo de operaciones.
4. **Ajusta**: pide cambios en el chat ("agrega un filtro de volumen", "mueve el stop a 30 ticks") y vuelve a probar. Hacer *preguntas* sobre tu estrategia no cuesta créditos.
5. **Activa**: cuando estés conforme, actívala en una cuenta. Corre en el motor de Atomik contra datos de mercado en vivo; empieza en [paper](./paper-trading).

Todo lo que construyes se guarda en **Mis estrategias**, y cada backtest se conserva en el **Historial de backtests** para que puedas comparar ejecuciones.

## Créditos de IA {#ai-credits}

El trabajo de IA se cobra en créditos, con un precio según lo que realmente cuesta cada acción:

| Acción | Créditos |
|---|---|
| Crear una estrategia nueva | 3 |
| Ajustar una estrategia existente | 1 |
| Hacer una pregunta sobre tu estrategia | **0, siempre incluido** |

| Plan | Créditos de IA / mes | Backtests / mes |
|------|-------------------|-------------------|
| Builder | 75 | 30 |
| Pro | 300 | 200 |
| Elite | 600 | 500 |

Los créditos se reinician al comienzo de cada mes de facturación, con un tope diario para que un solo día de mucho uso no consuma todo el mes. Builder usa el modelo de IA estándar; Pro y Elite usan un modelo de IA premium para estrategias más largas y complejas. Tus créditos restantes siempre están visibles en la barra superior del Builder.

## Símbolos y datos {#symbols-and-data}

Lo que puedes probar con un backtest depende de tu plan:

| Plan | Símbolos | Rango máximo por backtest |
|------|---------|------------------------|
| Builder | MNQ, MES, MGC, ES, NQ | 90 días |
| Pro | + YM, RTY, CL, GC, SI, ZB | 1 año |
| Elite | + YM, RTY, CL, GC, SI, ZB | 5 años* |

*Limitado por el historial almacenado: Atomik guarda aproximadamente dos años de datos de los contratos principales. El Builder muestra el rango exacto almacenado de cada símbolo debajo de los selectores de fecha.

Temporalidades: 1s, 1m, 2m, 3m, 5m, 10m, 15m, 30m, 1h, 2h, 4h, 1d. Haz el backtest en la misma temporalidad que declara el código de tu estrategia.

## O escribe tu propio Python {#write-your-own-python-instead}

El Builder es una puerta; tu propio código es otra. Elige **Estrategia de motor** en el flujo de Crear del panel, o usa el [conector MCP](./mcp-connector) para que Claude escriba estrategias en tu cuenta. Los tres caminos producen lo mismo: una estrategia validada que se prueba con backtest y se activa exactamente igual.

## Expectativas honestas {#honest-expectations}

El Builder hace que *probar* ideas sea rápido; no hace que las ideas sean buenas. La mayoría de las ideas de estrategia no pasan un backtest honesto; ese es el sentido de probar antes de arriesgar dinero. Lee [Cómo funciona el backtesting](./backtesting) para entender exactamente qué modela el simulador y qué no, y toma un buen backtest como permiso para probarlo en paper, no como prueba de que ganará dinero en real.

## Próximos pasos {#next-steps}

- [Cómo funciona el backtesting](./backtesting): el modelo de ejecución, explicado con honestidad
- [Paper trading](./paper-trading): el paso entre un buen backtest y el dinero real
- [Estrategias de trading](./trading-strategies): activación y salidas
- [Conector MCP](./mcp-connector): construye desde Claude en lugar de la interfaz web
