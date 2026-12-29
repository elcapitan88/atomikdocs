---
sidebar_position: 6
title: "Marketplace de estrategias"
description: "Explora, suscríbete y vende estrategias de trading en el marketplace de Atomik Trading, y conoce cómo se lleva el historial de cada estrategia."
keywords: ["strategy marketplace", "buy trading strategy", "sell trading strategy", "creator monetization", "strategy track record", "marketplace de estrategias", "comprar estrategia de trading", "vender estrategia de trading"]
---

# Marketplace de estrategias

El Marketplace de Atomik es donde eliges una estrategia para operar en una cuenta de futuros a tu nombre, y donde los creadores publican estrategias para que otros las operen. Los miembros Pro y Elite activan una estrategia publicada en su propia cuenta; los creadores pueden cobrar un precio mensual por las suyas.

Cada estrategia tiene un solo historial, con todas sus operaciones. El historial sale de las propias señales en vivo de la estrategia, no de un backtest ni de nada que suba un creador. [Cómo se lleva el historial](#how-the-record-is-kept) explica exactamente qué cuenta.

![El marketplace de Atomik: estrategias y sus historiales](/img/screenshots/marketplace.png)

## Para suscriptores {#for-subscribers}

### Explorar estrategias {#browsing-strategies}

1. Ve al [Marketplace](https://atomiktrading.io/marketplace). No necesitas una cuenta para mirar.
2. Explora las filas de arriba (**Las más estables ahora**, una fila por mercado, **Construyendo historial**), o usa **Todas las estrategias** para filtrar por mercado, frecuencia de operación y precio, ordenadas por las más estables primero, menor drawdown, historial más largo o más recientes
3. Abre una estrategia para ver su historial completo: semanas en ganancia, resultado neto, peor racha, operaciones, tasa de acierto, duración típica de la posición y precio

### Quién puede operar estrategias del marketplace {#who-can-run-marketplace-strategies}

Las estrategias del marketplace, gratuitas o de pago, vienen con los planes **Pro** y **Elite**. Builder es para automatizar tus propias señales, así que no las incluye. Cualquiera puede explorar el marketplace y leer todos los historiales antes de elegir un plan.

### Probar primero una estrategia en paper {#running-a-strategy-on-paper-first}

Todos los planes incluyen una cuenta paper, con dinero simulado y precios reales del mercado. En Pro o Elite, puedes vincular primero una estrategia del marketplace a tu cuenta paper y ver cómo opera antes de llevarla a una cuenta real. Las estrategias de pago muestran **Ver el historial** antes de que te suscribas, para que puedas leer todas las operaciones antes de decidir.

### Suscribirte a una estrategia {#subscribing-to-a-strategy}

1. Abre el historial de la estrategia y haz clic en **Suscribirse** (en Pro o Elite)
2. **Estrategias de pago**: completa el pago y la estrategia se agrega a tu cuenta. Las gratuitas se agregan de inmediato
3. En el panel **Estrategias** del panel principal, vincula la estrategia a la cuenta en la que debe operar y define la cantidad

Una vez vinculada y activada, la estrategia que elegiste opera esa cuenta por sí sola. No necesitas vigilarla.

### Configurarla con ARIA {#setting-it-up-with-aria}

Cuando ya estés suscrito y tengas un plan con ARIA, abre el historial de la estrategia y haz clic en **Configurar con ARIA**. Ella lee el historial y te muestra su peor día y su peor racha a 1, 2 y 3 contratos. Tú le dices cuántos contratos, qué mercado si opera varios y los límites que quieras.

Después ARIA llena una tarjeta con lo que elegiste. Marca las cuentas y haz clic en **Activar**: nada se enciende hasta que lo hagas, y una cuenta real te pide confirmar una vez más. ARIA no elige el tamaño por ti. Si prefieres hacerlo tú, usa el panel de **Estrategias** como se explica arriba.

### Gestionar tus suscripciones {#managing-subscriptions}

Consulta y gestiona tus suscripciones del marketplace en **Estrategias**:

- **Activar/Desactivar**: enciende o apaga la ejecución sin cancelar la suscripción
- **Cambiar cuenta de bróker**: cambia qué cuenta ejecuta la estrategia
- **Cancelar suscripción**: deja de recibir señales por completo

### Reseñar una estrategia {#reviewing-a-strategy}

Cuando una estrategia ha cerrado al menos una operación en tu cuenta, puedes reseñarla con 1 a 5 estrellas y un comentario opcional. Cuentan las cuentas paper, demo y reales, y puedes reseñarla aunque ya hayas cancelado la suscripción.

1. Abre la estrategia en el [Marketplace](https://atomiktrading.io/marketplace), o haz clic en **Deja una reseña** junto a ella en el panel **Estrategias** del panel principal
2. Baja hasta **Reseñas**, elige tus estrellas y haz clic en **Publicar reseña**

Todos pueden ver tu nombre de usuario, tu reseña y cómo usaste la estrategia: en real, demo o paper, con el número de operaciones y de días. Puedes editar o eliminar tu reseña cuando quieras.

### Requisitos por plan {#tier-requirements}

| Acción | Plan requerido |
|--------|--------------|
| Explorar el marketplace | Cualquiera, sin necesidad de cuenta |
| Operar estrategias del marketplace (gratuitas o de pago, en paper o en real) | Pro o Elite |
| Vender estrategias | Pro o Elite, o una cuenta de creador aprobada (sin costo) |

## Para creadores {#for-creators}

### Publicar una estrategia {#publishing-a-strategy}

Para vender estrategias en el marketplace, necesitas:

1. **Un plan Pro o Elite, o que te aprobemos como creador.** ¿No tienes plan, o tienes Builder? [Solicita vender](https://atomiktrading.io/es/sell). Cuando te aprobamos, la cuenta de creador no tiene costo.
2. **Pagos configurados, si vas a cobrar.** Conectas tu propia cuenta de pagos de Whop en **Configuración > Creador > Ganancias y pagos**. Whop revisa tu identidad, lo que puede tardar de minutos a unos días. Para publicar gratis no hace falta.

La cuenta de creador sin costo es para vender: hasta 3 webhooks de TradingView y 3 estrategias de Python o Pine publicadas. No ejecuta estrategias en tus propias cuentas, ni paper ni reales. Para eso, para usar ARIA o para hacer backtests necesitas un plan. En una cuenta de creador sin costo, las alertas de una estrategia que no está publicada no operan ni entran en un historial.

**Publicar:**

1. Abre **Configuración > Creador > Estrategias** y elige **Agregar una estrategia**: alertas de TradingView, Python o Pine Script
2. Si usas alertas de TradingView, copia la URL del webhook y el mensaje en tu alerta. En una cuenta de creador sin costo, **Última alerta**, en la tarjeta, muestra cuándo llega una
3. Elige **Publicar** y completa:
   - **Nombre y descripción**: qué hace la estrategia, qué opera y su riesgo
   - **Precio**: gratis, mensual, anual o un solo pago (desde $9.99)
   - **Tamaño predeterminado**: cuántos contratos opera tu estrategia en su historial. Si toma ganancias por partes, pon un tamaño que alcance para dividirse. Si lo cambias, todo el historial se recalcula con el tamaño nuevo
4. Confirma: tu estrategia aparece en el [marketplace](https://atomiktrading.io/marketplace) y su historial se construye a partir de sus señales en vivo

**Tu historial sale de las señales en vivo de tu estrategia.** Cada operación se registra cuando se dispara la señal, al precio de la señal. No puedes subir resultados, y las operaciones perdedoras se quedan en el historial. Una estrategia gratuita con un historial estable es la mejor página de ventas que puede tener una de pago. Las reglas están en [Cómo se lleva el historial](#how-the-record-is-kept).

### Ponerle precio a tu estrategia {#pricing-your-strategy}

Tú defines el precio. **Te quedas con el 80% de cada venta; la comisión de Atomik es del 20%**, igual para todos los creadores. Whop, nuestro proveedor de pagos, puede cobrar sus propias comisiones.

**Ejemplo:** en una venta de $29/mes, la comisión de Atomik es $5.80 y $23.20 son tuyos, antes de las comisiones de Whop.

Un precio nuevo aplica a compradores nuevos. Quienes ya compraron conservan el suyo.

### Gestionar tus estrategias {#managing-your-strategies}

En **Configuración > Creador**, puedes:

- Ver el número de suscriptores y tus ganancias
- Actualizar precios y descripciones
- Activar/desactivar publicaciones
- Seguir tu historial de pagos

### ARIA no copia tu estrategia {#aria-doesnt-copy-your-strategy}

Si un miembro le pide a ARIA que reconstruya o copie tu estrategia publicada, ella dice que no. Sí puede leerle la publicación y el historial públicos, y ayudarle a configurarla en su propia cuenta. Tú puedes seguir pidiéndole a ARIA cambios en tus propias estrategias.

### Reseñas de tus estrategias {#reviews-of-your-strategies}

Solo los miembros que han usado tu estrategia pueden reseñarla, y no puedes reseñar las tuyas. Las reseñas aparecen en la página de la estrategia en el marketplace y en la pestaña **Reseñas** de tu página de creador.

Abre tu estrategia en el marketplace para **Responder** a una reseña o **Reportar** una que sea abusiva o falsa. Revisamos todos los reportes. No quitamos una reseña solo porque sea negativa.

## Cómo se lleva el historial {#how-the-record-is-kept}

Cada estrategia del marketplace tiene un solo historial, llevado de la misma forma para todas:

- **A partir de las propias señales en vivo de la estrategia.** Cada operación se registra cuando la estrategia da la señal, al precio de la señal. No es un backtest, y no se construye a partir de las ejecuciones en los brókers de los suscriptores.
- **Un mercado por estrategia.** El historial sigue un mercado fijo: el que la estrategia más ha operado. Se elige una sola vez y nunca se cambia al mercado que se vea mejor. Un creador puede declarar un mercado en su lugar; cuenta desde la declaración en adelante, y no se agrega nada de antes.
- **Al tamaño que se muestra, antes de comisiones y slippage.** Es el tamaño predeterminado que definió el creador, o 1 contrato si no ha definido uno. Todo el historial usa ese mismo tamaño. Indica cómo se calcula el historial, no cuánto deberías operar. Las ejecuciones reales pueden ser distintas del historial.
- **Con otro tamaño, el resultado puede ser distinto.** Algunas estrategias cierran la operación por partes. Con menos contratos puede que no alcance para dividirla, así que el resultado por contrato no siempre es el mismo.
- **Se excluyen las filas que no pueden ser operaciones reales:** una fila marcada como relleno histórico (backfill), un stop loss fijo que cerró en ganancia, o una duración de posición que no pudo haber ocurrido.
- **Las operaciones y semanas perdedoras se quedan.** Primero van las semanas en ganancia, debajo está el resultado neto en dólares, y la peor racha siempre se muestra.
- **El ranking toma tiempo.** Una estrategia entra al ranking (**Las más estables**) solo cuando tiene 8 semanas y 20 operaciones en su historial y va en ganancia en total. Las estrategias del ranking se ordenan por su resultado neto comparado con su peor racha, así que operar un tamaño mayor no hace subir a una estrategia por sí solo. Las estrategias más nuevas igual muestran sus números, con la etiqueta **Construyendo historial**.

Los resultados pasados no garantizan resultados futuros. Cualquier estrategia puede perder dinero, a veces durante semanas.

## Cómo funciona (por dentro) {#how-it-works-under-the-hood}

Cuando un suscriptor activa una estrategia del marketplace:

1. Se crea una **estrategia activada** que vincula el webhook del creador con la cuenta de bróker del suscriptor
2. Cuando se dispara el webhook del creador, las señales van a **todos los suscriptores** que tienen la estrategia activa
3. La operación de cada suscriptor se ejecuta de forma independiente, con su propio tamaño de posición
4. El creador nunca tiene acceso a las cuentas ni a las posiciones de los suscriptores

## Buenas prácticas {#best-practices}

### Para suscriptores {#for-subscribers-1}
- **Lee todo el historial** antes de suscribirte a una estrategia de pago, incluida la peor racha
- **Pruébala primero en tu cuenta paper** para ver cómo funciona la ejecución del marketplace
- **Empieza con 1 contrato** hasta que te sientas cómodo con el comportamiento de la estrategia que elegiste
- **Revisa de vez en cuando**: el panel muestra todas las operaciones, así que puedes confirmar que coinciden con lo que esperas

### Para creadores {#for-creators-1}
- **Escribe descripciones claras**: explica qué hace la estrategia, qué instrumentos opera y el riesgo esperado
- **Ponle un precio competitivo**: revisa cuánto cobran estrategias similares
- **Mantén tu estrategia**: los suscriptores esperan una calidad de señales constante
- **Construye primero un historial**: una publicación gratuita con algunas semanas estables en su historial es el mejor marketing que puede tener una publicación de pago

## Próximos pasos {#next-steps}

- [Estrategias de trading](./trading-strategies): cómo funcionan las estrategias activadas
- [Copy trading](./copy-trading): opera una estrategia en varias de tus cuentas
- [Suscripción y precios](./subscription-pricing): requisitos de plan para acceder al marketplace
