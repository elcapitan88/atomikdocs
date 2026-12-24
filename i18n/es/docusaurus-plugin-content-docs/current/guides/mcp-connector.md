---
sidebar_position: 14
sidebar_label: "Conector MCP"
title: "Conector MCP: usa Claude con Atomik"
description: "Conecta Claude a tu cuenta de Atomik vía MCP: escribe, valida, prueba con backtest y guarda estrategias de trading desde un chat, usando las cuotas de tu propio plan."
keywords: ["MCP connector", "Claude trading strategies", "AI agent trading", "Model Context Protocol", "Claude MCP", "AI backtest", "conector MCP", "estrategias de trading con Claude", "agente de IA para trading"]
---

# Conector MCP: usa Claude con Atomik

Atomik incluye un **conector de Model Context Protocol (MCP)**, para que un asistente de IA como Claude pueda trabajar con tu cuenta de Atomik directamente desde un chat: escribir una estrategia, validarla contra el contrato de estrategias de Atomik, hacerle un backtest con datos reales de futuros y guardarla en tu cuenta, donde aparece en tu Strategy Builder lista para activarse.

Si ya piensas tus ideas de trading con un asistente de IA, esto cierra el ciclo: la misma conversación que diseña la estrategia ahora puede probarla contra dos años de datos reales y entregártela terminada.

## Lo que Claude puede hacer una vez conectado {#what-claude-can-do-once-connected}

| Herramienta | Qué hace |
|------|--------------|
| Obtener el contrato de estrategias | Descarga la interfaz `BaseStrategy` exacta de Atomik para que el código generado sea correcto desde el diseño |
| Validar una estrategia | Revisa el código en el mismo sandbox en el que corre el motor en vivo: gratis, sin cuota |
| Hacer el backtest de una estrategia | La ejecuta sobre los datos de futuros almacenados (usa la cuota mensual de backtests de tu plan) |
| Listar los símbolos disponibles | Muestra los instrumentos que tu plan puede probar con backtest |
| Guardar / listar / obtener estrategias | Las estrategias guardadas aparecen en **Mis estrategias** en el Builder web |
| Revisar el uso | Tu cuota mensual restante |

Dos cosas que deliberadamente **no puede** hacer desde el chat: colocar operaciones y activar una estrategia para operar en real. Pasar a real siempre sucede en la app de Atomik, y lo haces tú.

## Conectar Claude {#connecting-claude}

1. En Claude (claude.ai → **Settings → Connectors**), agrega un conector personalizado con la URL:

```
https://mcp.atomiktrading.io/mcp
```

2. Claude te lleva a la página de autorización de Atomik: inicia sesión en tu cuenta de Atomik y aprueba. Estás aprobando un acceso con alcance limitado: solo construcción de estrategias y backtesting, nunca trading.
3. Eso es todo. Pídele a Claude que te construya una estrategia.

Puedes ver y revocar los asistentes de IA conectados en cualquier momento en **Configuración → Cuentas conectadas → IA conectadas**.

## Así se ve una sesión {#a-session-looks-like-this}

> **Tú:** Constrúyeme una ruptura del rango de apertura para MNQ en 5 minutos: rango de 9:30 a 9:35, un largo y un corto por día, stop de 30 ticks, objetivo de 60 ticks, sin posición a las 4 PM. Hazle un backtest en los últimos 90 días.
>
> **Claude:** *obtiene el contrato, escribe el Python, te muestra el código completo, lo valida, te pregunta o confirma el símbolo, la temporalidad y el rango, ejecuta el backtest y te informa los resultados, incluidas las métricas negativas.*
>
> **Tú:** Guárdala.
>
> **Claude:** *la guarda y te da el enlace: ya está en Mis estrategias de tu Builder, lista para más backtests o para activarla en una cuenta paper.*

## Cuotas y requisitos {#quotas-and-requirements}

- Requiere una **suscripción activa de Atomik** (cualquier plan)
- Los backtests desde el chat consumen la **misma cuota mensual** que los backtests en tu panel (Builder 30 / Pro 200 / Elite 500), con los mismos límites de símbolos y de rango de fechas por plan; consulta [Strategy Builder](./strategy-builder#symbols-and-data)
- La validación es gratis y no se mide: Claude tiene instrucciones de validar antes de gastar un backtest

## Por qué esto es mejor que copiar y pegar código {#why-this-beats-copy-pasting-code}

Sin el conector, un asistente de IA adivina la API de Atomik a partir de sus datos de entrenamiento: código que parece razonable pero falla con las interfaces reales. Con el conector, el asistente obtiene el *contrato actual real*, valida contra el *sandbox real* y prueba con *datos reales*. La diferencia es una estrategia que funciona desde la primera vez que la guardas, en lugar de tras la quinta ronda de depuración.

## Próximos pasos {#next-steps}

- [Strategy Builder](./strategy-builder): el mismo proceso en la interfaz web
- [Cómo funciona el backtesting](./backtesting): qué significan esos números del backtest
- [Estrategias de trading](./trading-strategies): activar una estrategia guardada en una cuenta
