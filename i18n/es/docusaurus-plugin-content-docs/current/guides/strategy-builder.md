---
sidebar_position: 10
sidebar_label: "Strategy Builder"
title: "AI Strategy Builder"
description: "Describe una estrategia de trading en lenguaje sencillo y la IA de Atomik escribe el Python, lo valida en el sandbox del motor en vivo y le hace un backtest con datos reales de futuros."
keywords: ["AI strategy builder", "AI trading strategy", "no-code trading strategy", "generate trading strategy", "backtest AI strategy", "futures strategy builder", "estrategia de trading con IA", "crear estrategia de trading", "estrategia sin programar"]
---

# AI Strategy Builder

El Strategy Builder convierte la descripción de una idea de trading, escrita en lenguaje sencillo, en código de estrategia en Python que funciona: validado, probado con un backtest sobre datos históricos reales y listo para activarse en una cuenta paper o real. No necesitas programar, aunque puedes leer y editar cada línea que escribe.

Vive en tu **panel**: abre **ARIA** con su botón en la barra de la derecha (o pulsa Ctrl+K; en el teléfono, toca la pestaña **ARIA**). El gráfico, las operaciones de tu backtest y tu trading en vivo quedan en la misma pantalla. La antigua página `/strategy-builder` ahora abre el panel, y todos los enlaces viejos siguen llevando al lugar correcto.

## Cómo funciona {#how-it-works}

```
Describe la idea → ARIA escribe Python → se valida en el sandbox del motor → backtest en tu gráfico → ajusta → activa
```

1. **Describe**: dile a ARIA lo que quieres: "Entra largo en una ruptura del rango de apertura de 5 minutos en MNQ, stop de 20 ticks, objetivo de 40 ticks, sin posición a las 4 PM". ARIA presenta las reglas que entendió, marca lo que **supuso** y pregunta cuando falta algo. Mientras más específico seas sobre entradas, salidas y sesiones, mejor será el primer borrador. ¿Quieres revisar las reglas antes de que se escriba nada? Di "muéstrame las reglas primero" (o empieza con "para"): ARIA las presenta y hace sus preguntas, y no escribe código ni corre ningún backtest hasta que digas que siga.
2. **Genera**: ARIA escribe una estrategia completa según el contrato de estrategias de Atomik (la misma interfaz `BaseStrategy` que ejecuta el motor en vivo) y la revisa. La tarjeta de código muestra si pasó la validación, con números de línea para lo que no pasó.
3. **Haz el backtest**: pídeselo a ARIA ("haz el backtest en MNQ 5m de los últimos 3 meses"), o abre **Resultados del backtest** debajo del gráfico y usa **Nuevo backtest** para elegir tú el símbolo, la temporalidad y las fechas. Cada operación aparece en el gráfico con su stop y su objetivo; recórrelas con ◀ ▶ (o `[` `]`). Obtienes la tasa de acierto, el profit factor, el drawdown, la curva de capital y el registro completo de operaciones. Si un backtest no hace ninguna operación, ARIA revisa su propio código y te explica por qué en palabras sencillas, sin costo.
4. **Ajusta**: pide cambios ("agrega un filtro de volumen", "mueve el stop a 30 ticks") y vuelve a probar. Hacer *preguntas* sobre tu estrategia no cuesta créditos.
5. **Activa**: cuando estés conforme, haz clic en **Activar**, elige las cuentas (paper viene marcada primero), si quieres pon **límites de riesgo** en dólares (por operación, pérdida diaria, ganancia diaria, pérdida total máxima) y confirma. ¿Aún no tienes una cuenta conectada? La tarjeta te lleva a conectar una. Corre en el motor de Atomik contra datos de mercado en vivo; empieza en [paper](./paper-trading). Después, las ejecuciones paper y reales aparecen en el gráfico junto a lo que esperaba el backtest.

## Pregunta por tu cuenta y por Atomik {#ask-about-your-account-and-atomik}

ARIA también puede consultar datos por ti. Las preguntas no gastan créditos.

- **Tus operaciones**: "Muéstrame las operaciones perdedoras de ayer", "¿Qué estrategia abrió ese corto en MNQ?". ARIA muestra cada operación con su entrada, salida, resultado, cuenta y estrategia, y te dice cuáles son en paper y cuáles en vivo. Las horas son de Nueva York.
- **Tu plan**: "¿Cuántos créditos me quedan?", "¿Cuántas cuentas puedo conectar?"
- **El marketplace**: "¿Qué estrategias de oro hay?", "¿Cuál fue el peor día de Shogun?". ARIA te lee la publicación y su historial. No te dice cuál elegir.
- **Cómo funciona Atomik**: "¿Cómo conecto Tradovate?". ARIA busca en estas páginas de ayuda y te da el enlace.

ARIA no reconstruye ni copia la estrategia de otro creador del [marketplace](./marketplace). Puede explicarte su historial, ayudarte a decidir cómo configurarla o construir tu propia idea con tus propias reglas.

## Mira las reglas como diagrama {#see-the-rules-as-a-diagram}

Abre la pestaña **Reglas** debajo del gráfico (o **Abrir diagrama** en la tarjeta de reglas de ARIA) para ver la estrategia dibujada como un flujo: preparación → entrada → stop y objetivo → salidas. Después de un backtest, cada tarjeta muestra lo que hizo esa regla ("se activó 18× · +360 pts").

Haz clic en cualquier tarjeta para cambiarla tú mismo: un stop, un objetivo, una sesión, una condición de entrada. Tus cambios aparecen como "reglas cambiadas a mano"; presiona **Reconstruir** y ARIA reescribe el código para que coincida, y luego vuelves a hacer el backtest. **Deshacer mis cambios** regresa las reglas como estaban.

Con un backtest abierto, cambia **Al hacer clic en una regla** de **Editarla** a **Ver sus operaciones**: al hacer clic en una tarjeta, el gráfico y el registro de operaciones muestran solo las operaciones que esa regla abrió o cerró (**Ver todas las operaciones** lo quita), y al elegir una operación se iluminan las reglas que la abrieron y la cerraron.

¿Prefieres armar las reglas tú? Sin ninguna estrategia abierta, **Empezar con un tablero vacío** te da un tablero en blanco para llenar; después, con **Reconstruir**, ARIA escribe el código.

## Tus estrategias {#your-strategies}

**Mis estrategias** (el botón de la biblioteca en la parte superior de ARIA) muestra todo lo que has construido: abre una para ponerla en el gráfico, vuelve a hacerle un backtest, duplícala, lee sus reglas, publícala en el [marketplace](./marketplace) (Pro y Elite) o bórrala (una estrategia que está operando no se puede borrar). **Seleccionar** borra varias a la vez, y **Explorar variaciones** en el menú de una estrategia inicia un plan de ARIA Research a partir de ella. Cada backtest se guarda: **Resultados del backtest → Backtests** muestra las ejecuciones de una estrategia y compara dos cualesquiera, y **Forward test** muestra cómo le ha ido de verdad en tus cuentas, operación por operación, junto al backtest.

## Pega una estrategia Pine de TradingView {#paste-a-tradingview-pine-strategy}

Pega una estrategia en Pine Script en ARIA y envíala. ARIA la importa tal como está escrita, te dice qué soporta y qué no, y muestra una vista previa gratis de sus operaciones en tu gráfico. Después puedes hacerle un backtest y activarla como cualquier otra estrategia.

¿Es un *indicador* de Pine (solo envía alertas)? La tarjeta de importación de ARIA ofrece **Operar sus alertas**, que crea una copia como estrategia que opera esas alertas; consulta [Opera las alertas de un indicador de Pine](./pine-indicator-as-strategy).

## Pega tu propio Python {#paste-your-own-python}

¿Ya tienes una estrategia escrita para el motor de Atomik? Pega el Python en ARIA y envíalo. ARIA lo reconoce, lo revisa con el mismo validador que usa el motor y lo guarda **tal como está escrito**: sin reescritura con IA y sin créditos. Después hazle un backtest y actívala como cualquier otra estrategia.

## Trae una estrategia de ChatGPT, Claude u otra IA {#bring-a-strategy-from-chatgpt-claude-or-another-ai}

Un chat de IA puede escribir una estrategia, pero no puede decirte si funciona. Tráela aquí para probarla:

- **Pine Script o Python escrito para Atomik:** pégalo en ARIA. Se importa tal como está escrito y no usa créditos.
- **Código para otra cosa** (pandas, Backtrader, NinjaScript, EasyLanguage): no puede correr directamente en Atomik. Pégalo de todos modos: ARIA lee lo que hace, te muestra las reglas para que las confirmes y la escribe como una estrategia de Atomik (3 créditos). Hasta 16,000 caracteres.
- **Sin código, solo reglas:** pega las reglas.
- **Sin copiar y pegar:** conecta Claude u otro asistente con el [conector MCP](./mcp-connector). Así escribe con las reglas reales de Atomik, revisa el código, le hace backtest y la guarda en tu cuenta.

Revisa las reglas antes de probar: un chat suele agregar algún detalle que nunca pediste. Después lee [lo que dice el resultado](./backtesting#read-your-result).

## ARIA Research {#aria-research}

Pídele a ARIA que investigue una idea ("encuentra un mejor stop para esto", "¿qué funciona en oro en la primera hora?"). ARIA redacta un plan de investigación gratis; no corre nada ni se gastan créditos de investigación hasta que **tú** haces clic en **Aprobar** en la tarjeta del plan. Las ejecuciones, los reportes y las ideas viven en la vista **Research** (el botón del matraz en la parte superior de ARIA), y un **Health Check** gratuito revisa la estrategia que tienes abierta.

## Mira cómo construye una IA {#watch-an-ai-build}

Cuando construyes con Claude a través del [conector MCP](./mcp-connector), la construcción se ve en vivo en ARIA en tu panel. **Tomar el control** trae la estrategia a tu gráfico para hacerle un backtest y activarla.

## En tu teléfono {#on-your-phone}

Todo lo anterior funciona en un teléfono: ARIA se abre como una hoja, las operaciones del backtest se dibujan en el gráfico y **Backtest** está junto a tus operaciones en la hoja inferior.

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

Los créditos se reinician al comienzo de cada mes de facturación, con un tope diario para que un solo día de mucho uso no consuma todo el mes. Builder usa el modelo de IA estándar; en Pro y Elite puedes activar el modelo **Premium** (debajo del cuadro de mensaje de ARIA) para estrategias más largas y complejas, con 2 créditos extra por cada creación o cambio. Tus créditos restantes también se muestran ahí. Conversar mucho también puede llegar a un [límite mensual de IA](./subscription-pricing#aria-messages); ARIA te avisa antes.

## Símbolos y datos {#symbols-and-data}

Lo que puedes probar con un backtest depende de tu plan:

| Plan | Símbolos | Rango máximo por backtest |
|------|---------|------------------------|
| Builder | MNQ, MES, MGC, ES, NQ | 90 días |
| Pro | + YM, RTY, CL, GC, SI, ZB | 1 año |
| Elite | + YM, RTY, CL, GC, SI, ZB | 5 años* |

*Limitado por el historial almacenado: Atomik guarda aproximadamente dos años de datos de los contratos principales. El formulario de backtest muestra el rango exacto almacenado de cada símbolo debajo de los selectores de fecha.

Temporalidades: 1s, 1m, 2m, 3m, 5m, 10m, 15m, 30m, 1h, 2h, 4h, 1d. Haz el backtest en la misma temporalidad que declara el código de tu estrategia.

## O escribe tu propio Python {#write-your-own-python-instead}

ARIA es una puerta; tu propio código es otra. Elige **Estrategia de motor** en el flujo de Crear del panel (abre ARIA lista para que pegues tu código), o usa el [conector MCP](./mcp-connector) para que Claude escriba estrategias en tu cuenta. Los tres caminos producen lo mismo: una estrategia validada que se prueba con backtest y se activa exactamente igual.

## Expectativas honestas {#honest-expectations}

El Builder hace que *probar* ideas sea rápido; no hace que las ideas sean buenas. La mayoría de las ideas de estrategia no pasan un backtest honesto; ese es el sentido de probar antes de arriesgar dinero. Lee [Cómo funciona el backtesting](./backtesting) para entender exactamente qué modela el simulador y qué no, y toma un buen backtest como permiso para probarlo en paper, no como prueba de que ganará dinero en real.

## Próximos pasos {#next-steps}

- [Cómo funciona el backtesting](./backtesting): el modelo de ejecución, explicado con honestidad
- [Paper trading](./paper-trading): el paso entre un buen backtest y el dinero real
- [Estrategias de trading](./trading-strategies): activación y salidas
- [Conector MCP](./mcp-connector): construye desde Claude y luego toma el control en tu panel
