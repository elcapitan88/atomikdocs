---
sidebar_position: 5
title: "Guía de copy trading"
description: "Aprende a usar el copy trading de Atomik Trading para operar una estrategia en varias de tus cuentas de bróker a la vez."
keywords: ["copy trading", "multi-account trading", "trade replication", "leader follower", "scale trading", "trading multicuenta", "replicar operaciones", "líder seguidor"]
---

# Copy trading

En Atomik Trading, copy trading significa operar una estrategia en **varias de tus propias cuentas de bróker** a la vez. Una señal, varias ejecuciones, cada cuenta con su propio tamaño.

:::info Esto no es trading social
El copy trading de Atomik funciona solo entre tus propias cuentas. Tú eliges la estrategia, ya sea que la hayas creado tú o la hayas elegido del marketplace; el copy trading repite sus operaciones en las cuentas que agregues.
:::

## Cómo funciona {#how-it-works}

```
Señal (webhook o estrategia) → La cuenta líder ejecuta de inmediato
                             → Las cuentas seguidoras ejecutan en paralelo (lote de 100ms)
```

Cuando llega una señal de webhook para una estrategia que está activada en varias cuentas:

1. La **cuenta líder** ejecuta primero con un bloqueo a nivel de cuenta (evita condiciones de carrera)
2. Las **cuentas seguidoras** se agrupan en un lote dentro de una ventana de 100ms
3. El lote ejecuta hasta 10 órdenes simultáneas a través de las API de los brókers
4. Todas las cuentas reciben la misma acción (BUY/SELL) con la misma lógica de salida

## Configurar el copy trading {#setting-up-copy-trading}

### Paso 1: conecta varias cuentas {#step-1-connect-multiple-accounts}

Conecta dos o más cuentas desde **Panel → Cuentas → + Conectar cuenta**. Pueden ser:

- Varias cuentas en el mismo bróker (por ejemplo, 3 cuentas de Tradovate, incluidas cuentas fondeadas o de prop firm)
- Cuentas en distintos brókers
- Una mezcla de cuentas demo, paper y reales

Consulta la [Guía de conexión del bróker](./broker-connection) para ver las instrucciones de configuración.

### Paso 2: activa la misma estrategia en varias cuentas {#step-2-activate-the-same-strategy-on-multiple-accounts}

1. En el panel **Estrategias** del panel principal, crea o selecciona una estrategia de webhook
2. **Actívala** en cada cuenta que quieras operar
3. Define el tamaño de posición de forma independiente para cada cuenta

Por ejemplo, podrías operar 2 contratos en tu cuenta principal y 1 contrato en cada una de dos cuentas más pequeñas.

### Paso 3: envía una señal {#step-3-send-a-signal}

Cuando se dispara tu alerta de TradingView (u otra fuente de señales), el webhook ejecuta la orden en **todas las cuentas** que tienen una estrategia activa para ese webhook. No necesitas configurar nada más.

## Detalles de la ejecución {#execution-details}

### Líder vs. seguidor {#leader-vs-follower}

- **Líder**: la primera cuenta que recibe la orden. Ejecuta de inmediato con un bloqueo distribuido (tiempo límite de 30 segundos, 3 reintentos) para evitar condiciones de carrera.
- **Seguidoras**: las cuentas restantes se agrupan y se ejecutan en lotes paralelos.

### Agrupación de órdenes {#order-batching}

Las órdenes de las seguidoras se agrupan en lotes por eficiencia:

- **Ventana del lote**: 100ms; las órdenes que llegan dentro de esta ventana se agrupan
- **Tamaño máximo del lote**: 10 órdenes por lote
- **Ejecución**: todas las órdenes de un lote se ejecutan de forma simultánea mediante `asyncio.gather()`
- **Excedente**: si hay más de 10 seguidoras, los lotes adicionales se procesan uno tras otro

### Salidas parciales {#partial-exits}

Las señales de salida (`EXIT_50`, `EXIT_25`, `EXIT_FINAL`) se aplican a cada cuenta de forma independiente según la posición actual de esa cuenta. Si la cuenta A tiene 4 contratos y la cuenta B tiene 2, una señal `EXIT_50` cierra 2 en A y 1 en B.

## Casos de uso {#use-cases}

### Una estrategia, varias cuentas {#one-strategy-several-accounts}

Opera la estrategia que elegiste en varias cuentas, cada una con su propio tamaño, en lugar de subir el tamaño en una sola cuenta. Las pérdidas se repiten entre cuentas igual que las ganancias, así que dimensiona cada cuenta para la peor racha de la estrategia.

### Diversificación de brókers {#broker-diversification}

Reparte la ejecución entre varios brókers para protegerte de:
- Caídas del bróker o ventanas de mantenimiento
- Límites de posición por cuenta
- Diferencias en la calidad de ejecución

### Cuentas fondeadas {#funded-accounts}

Si las reglas de tu firma permiten la automatización, opera la misma estrategia en varias cuentas de evaluación o fondeadas. Cada cuenta mantiene su propio tamaño de posición y sus propios límites de riesgo. Revisa primero las reglas: algunas firmas no permiten el trading automatizado ni copiar operaciones entre cuentas.

### Variantes de estrategia {#strategy-variants}

Activa el mismo webhook en distintas cuentas con distintos tamaños de posición (conservador en una, agresivo en otra) para construir una curva de capital diversificada.

## Límites de copy trading por plan {#copy-trading-limits-by-tier}

| Plan | Grupos de copy trading | Seguidores por grupo |
|------|--------------------|--------------------|
| Builder ($49/mes) | 1 (dentro de las 3 cuentas del plan) | 2 |
| Pro ($129/mes) | 3 | 10 |
| Elite ($349/mes) | Ilimitados | Ilimitados |

## Buenas prácticas {#best-practices}

1. **Prueba primero en cuentas demo**: verifica que las señales se ejecuten correctamente en todas las cuentas antes de operar en real
2. **Define el tamaño de posición por cuenta**: no uses el mismo tamaño en todas; ten en cuenta los distintos saldos de las cuentas y tu tolerancia al riesgo
3. **Supervisa todas las cuentas**: revisa el panel para asegurarte de que todas las cuentas recibieron y ejecutaron cada señal
4. **Empieza con 2 cuentas**: agrega más solo después de confirmar que la ejecución es confiable
5. **Usa el mismo tipo de bróker** cuando sea posible: los tiempos de ejecución son más consistentes cuando todas las cuentas usan la misma API de bróker

## Solución de problemas {#troubleshooting}

| Problema | Solución |
|---------|----------|
| Una cuenta no ejecutó | Revisa que la estrategia esté **Activa** en esa cuenta. Verifica que la conexión con el bróker esté funcionando bien. |
| Las cuentas seguidoras ejecutaron tarde | Es lo esperado: las seguidoras se agrupan en ventanas de 100ms. En estrategias sensibles al tiempo, evalúa si el retraso importa. |
| Precios de ejecución distintos entre cuentas | Es normal con órdenes de mercado en varias cuentas. La agrupación de 100ms lo minimiza, pero no lo elimina. |
| "Account limit reached" | Alcanzaste el límite de cuentas o de grupos de tu plan. Mejora tu plan. |

## Próximos pasos {#next-steps}

- [Conexión del bróker](./broker-connection): conecta cuentas adicionales
- [Estrategias de trading](./trading-strategies): configura la activación de estrategias y las salidas
- [Suscripción y precios](./subscription-pricing): mejora tu plan para tener más cuentas o grupos
