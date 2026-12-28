---
sidebar_position: 11
sidebar_label: "Backtesting"
title: "Cómo funciona el backtesting"
description: "Qué simula realmente el backtester de Atomik: ejecución vela por vela, el modelo de ejecución pesimista, la fidelidad a nivel de tick y lo que un backtest puede y no puede decirte."
keywords: ["backtesting", "backtest futures strategy", "fill model", "look-ahead bias", "tick data backtest", "strategy testing", "backtest de estrategia de futuros", "modelo de ejecución", "probar estrategia"]
---

# Cómo funciona el backtesting

La mayoría de los backtests para traders minoristas son optimistas por diseño, y los traders lo descubren con dinero real. Esta página explica exactamente qué simula el backtester de Atomik, dónde están sus límites y cómo leer los resultados sin engañarte.

## La simulación {#the-simulation}

Los backtests de Atomik están **basados en eventos**: tu código de estrategia (exactamente el mismo Python que corre en vivo) recibe las velas históricas una por una, en orden, y sus señales se ejecutan contra los datos a medida que se desarrollan. Tu estrategia nunca ve una vela que todavía no ha "sucedido".

- **Datos de mercado reales.** Las velas se construyen a partir de operaciones reales en la bolsa (futuros de CME/COMEX/NYMEX), almacenadas por Atomik: aproximadamente dos años para los contratos principales. Nada es sintético ni se re-muestrea a partir de datos diarios.
- **El mismo código que en vivo.** Hay un solo contrato de estrategias. El código al que le haces el backtest es, byte por byte, el código que ejecuta el motor en vivo: el backtester no es una reimplementación aparte de tu lógica.
- **Temporalidades** de 1 segundo a diaria. Prueba en la temporalidad que declara tu estrategia.

## El modelo de ejecución, con honestidad {#the-fill-model-honestly}

Las ejecuciones dentro de una vela se modelan a partir del OHLC de esa vela. Cuando el rango de una vela toca tanto tu stop como tu objetivo, el simulador **lo cuenta como stop**: la lectura pesimista. Cuando un stop y un objetivo podrían haberse ejecutado ambos de forma plausible y los datos de la vela no permiten saber cuál ocurrió primero, Atomik resuelve la ambigüedad en tu contra, y el resultado informa con qué frecuencia ocurrió eso.

Donde hay datos de 1 segundo almacenados, las velas ambiguas se pueden resolver con **fidelidad a nivel de tick**: se reproducen los datos más finos para determinar qué se ejecutó realmente primero. Cada resultado de backtest informa su `fill_fidelity` para que sepas qué modelo lo produjo.

Lo que el simulador **no** modela: el impacto de tu propia orden en el mercado, la posición en la cola ni el slippage real más allá de los datos de las velas. En contratos líquidos y con un tamaño moderado, esta diferencia es pequeña; en mercados poco líquidos o con un tamaño grande, no lo es. Toma el P&L del backtest como un límite superior, no como una promesa.

## Lo que un backtest puede decirte {#what-a-backtest-can-tell-you}

- Si la idea tiene *alguna* ventaja en los datos históricos, antes de dedicarle semanas
- Cómo se comporta: frecuencia de operaciones, profundidad y duración del drawdown, perfil de ganancias y pérdidas
- Si un "pequeño ajuste" realmente cambió algo (vuelve a ejecutarlo y compara en el Historial de backtests)

## Lo que no puede decirte {#what-it-cannot-tell-you}

- **Que la estrategia ganará dinero en real.** Los mercados cambian; los datos pasados son los únicos datos que existen.
- **Que una estrategia sobreajustada es buena.** Si ajustaste los parámetros hasta que la curva de capital se viera bonita, ajustaste el ruido. Prueba la versión ajustada en un rango de fechas que nunca vio.
- **Nada sobre las comisiones, a menos que las tomes en cuenta.** Una estrategia que gana una fracción de punto por operación puede ser rentable en bruto y perdedora después de costos: compara el tamaño promedio de las ganancias y las pérdidas con tu costo de ida y vuelta por contrato.

## Lee tu resultado {#read-your-result}

Debajo de cada resultado, Atomik te dice qué significan los números. Estas notas son aritmética simple sobre tu backtest, así que no cuestan nada:

- **Por qué perdió:** por ejemplo, gana el 30% de sus operaciones pero necesita el 44% para quedar en cero con su ganancia y pérdida promedio, o los cortos perdieron lo que ganaron los largos.
- **En qué se apoya un buen resultado:** una sola operación que ganó la mayoría de los puntos, o un último tercio que perdió dinero.
- **Muy pocas operaciones** para distinguir habilidad de suerte.
- **Versiones en las mismas fechas:** desde la cuarta versión de una estrategia en las mismas fechas, Atomik te dice cuántas has probado. Cuantas más pruebas, más de un buen resultado es suerte.

**Probar en fechas nuevas** corre el mismo código en fechas que ninguna de tus versiones ha visto. Es la revisión más justa que puedes hacer antes del paper trading, y usa un backtest. **Pregúntale a ARIA qué cambiar** hace que te explique el resultado y te sugiera un cambio; preguntar es gratis.

## El proceso que te mantiene honesto {#the-pipeline-that-keeps-you-honest}

```
Backtest (ejecuciones pesimistas) → Paper trading (datos en vivo, flujo real) → Real con tamaño pequeño → Escalar
```

Un buen backtest le gana a la estrategia una prueba en [paper trading](./paper-trading): datos de mercado en vivo, el mismo flujo de ejecución, cero riesgo. Solo resultados consistentes en paper le ganan dinero real, y al principio solo con un tamaño pequeño.

## Cuotas {#quotas}

Los backtests se miden por mes calendario según el plan (Builder 30, Pro 200, Elite 500), con límites de rango de fechas por backtest (90 días / 1 año / 5 años). La disponibilidad de símbolos por plan aparece en la [guía del Strategy Builder](./strategy-builder#symbols-and-data).

## Próximos pasos {#next-steps}

- [Strategy Builder](./strategy-builder): construye y prueba sin escribir código
- [Paper trading](./paper-trading): el siguiente filtro después de un buen backtest
- [Marketplace](./marketplace): donde el historial de cada estrategia viene de sus señales en vivo, no de un backtest
