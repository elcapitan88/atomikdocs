---
sidebar_position: 1
title: "Introducción a Atomik Trading"
description: "Resumen de Atomik Trading, la plataforma de trading automatizado con webhooks. Conoce sus funciones principales, los brókers compatibles y cómo empezar."
keywords: ["Atomik Trading", "trading automation", "webhook trading", "automated trading platform", "copy trading", "trading automatizado", "plataforma de trading automatizado", "automatizar TradingView"]
---

# Introducción a Atomik Trading

Te damos la bienvenida a Atomik Trading. Atomik ejecuta estrategias de trading automatizado en una cuenta de futuros a tu nombre. La estrategia que eliges trabaja el mercado. Tú sigues con tu día.

## ¿Qué es Atomik Trading? {#what-is-atomik-trading}

Eliges una estrategia del marketplace por su historial, creas la tuya con IA o envías señales desde TradingView (mediante webhooks). Atomik abre y cierra las operaciones en tu cuenta conectada, desde sus propios servidores, tengas la laptop abierta o no. El dinero se queda en tu bróker, a tu nombre, y puedes apagar cualquier estrategia desde tu panel.

**Funciones principales:**

- **Automatización con webhooks**: recibe señales de TradingView o de cualquier fuente HTTP y ejecuta operaciones al instante
- **AI Strategy Builder**: describe una estrategia en lenguaje natural; Atomik escribe el Python, lo valida y le hace un backtest
- **Backtesting**: prueba estrategias con hasta dos años de datos reales de futuros antes de arriesgar dinero
- **Paper trading**: una cuenta simulada ($100k virtuales) en todos los planes, con el mismo proceso de ejecución que la cuenta real
- **Copy trading**: ejecuta una estrategia en varias de tus cuentas a la vez
- **Marketplace de estrategias**: explora estrategias, suscríbete a una o [vende las tuyas](https://atomiktrading.io/es/sell). Cada una tiene un solo historial, con todas las operaciones de sus señales en vivo
- **Asistente de IA y MCP**: ARIA en el panel, además de un [conector MCP](./guides/mcp-connector) para que Claude cree estrategias y les haga backtest en tu cuenta
- **Panel en tiempo real**: gráfico, posiciones, P&L y estado de ejecución en vivo

## Cómo funciona {#how-it-works}

```
1. Crea tu cuenta    → Elige un plan (garantía de devolución de 7 días)
2. Conecta tu cuenta → Vincula Tradovate o TopstepX, o empieza con la cuenta paper integrada
3. Crea un webhook   → Obtén una URL única para recibir señales de trading
4. Envía señales     → Configura alertas de TradingView (o de cualquier fuente) hacia tu webhook
5. Ejecución automática → Atomik coloca las operaciones en tu cuenta del bróker en milisegundos
```

## Brókers compatibles {#supported-brokers}

| Cuenta | Mercados | Conexión |
|---------|---------|------------|
| **Tradovate** | Futuros (ES, NQ, MNQ, MES, etc.), incluidas muchas cuentas de prop firm / fondeadas | OAuth 2.0 |
| **Atomik Paper** | Futuros simulados, datos de mercado en vivo | Integrada, con un clic |
| **Interactive Brokers** | Futuros | Usuario y contraseña de IB |
| **TopstepX** | Futuros fondeados | API key |

Las reglas de tu firma sobre el trading automatizado son un asunto entre tú y la firma, así que revísalas antes de activar cualquier cosa. Consulta la [guía de conexión de brókers](./guides/broker-connection) para las instrucciones de configuración y [Cuentas de prop firms](./guides/prop-firms) para los detalles de las cuentas fondeadas.

## Planes de suscripción {#subscription-tiers}

| | Builder | Pro | Elite |
|---|---|---|---|
| **Precio** | $49/mes | $129/mes | $349/mes |
| **Cuentas reales** | 3 | 10 | 25 |
| **Cuentas paper** | 5 | 15 | 30 |
| **Estrategias por webhook** | 3 | 10 | 30 |
| **Tus propias estrategias en el motor de Atomik** | 3 | 15 | 30 |
| **Copy trading** | 1 líder, 2 seguidores | 3 grupos | Ilimitado |
| **Marketplace** | [Vender, si te aprobamos](https://atomiktrading.io/es/sell) | Suscribirse + vender | Suscribirse + vender |
| **ARIA Research e Interactive Brokers** | No | Sí | Sí |
| **Done for You (lo hacemos por ti)** | No | No | Sí |
| **Garantía de devolución** | 7 días | 7 días | 7 días |

Builder automatiza tus propias señales. Pro suma estrategias con un historial en vivo que puedes revisar. Todos los planes incluyen una cuenta paper, y tu primer pago tiene una garantía de devolución de 7 días. Consulta [Suscripción y precios](./guides/subscription-pricing) para ver todos los detalles, incluidos los precios anuales.

## Qué hay en esta documentación {#whats-in-these-docs}

### Guías {#guides}
- **[Tu primera operación automatizada](./guides/first-trade)**: recorrido paso a paso, en una cuenta paper
- **[Conexión de brókers](./guides/broker-connection)**: conecta y administra tus cuentas de bróker
- **[Paper trading](./guides/paper-trading)**: la cuenta simulada integrada
- **[Cuentas de prop firms](./guides/prop-firms)**: automatiza cuentas fondeadas y de evaluación
- **[Configuración de webhooks](./guides/webhook-setup)**: crea webhooks y configura los payloads
- **[Estrategias de trading](./guides/trading-strategies)**: tipos de estrategia, activación y salidas
- **[Strategy Builder](./guides/strategy-builder)**: estrategias escritas por IA a partir de lenguaje natural
- **[Backtesting](./guides/backtesting)**: cómo funcionan los backtests de Atomik, con honestidad
- **[Copy trading](./guides/copy-trading)**: ejecución en varias cuentas
- **[Marketplace](./guides/marketplace)**: explora estrategias, suscríbete y vende
- **[Conector MCP](./guides/mcp-connector)**: usa Claude para crear estrategias en tu cuenta
- **[Seguridad](./guides/security)**: buenas prácticas de seguridad para tu cuenta y tus webhooks
- **[Suscripción y precios](./guides/subscription-pricing)**: planes, facturación y cambios de plan
- **[Preguntas frecuentes](./guides/faq)**: preguntas comunes y solución de problemas

### Legal {#legal}
- [Política de privacidad](./legal/privacy-policy)
- [Términos de servicio](./legal/terms-of-service)
- [Política de cookies](./legal/cookie-policy)

## Inicio rápido {#quick-start}

**Ejecuta una estrategia del marketplace:**

1. Abre el [marketplace](https://atomiktrading.io/marketplace) y lee el historial de una estrategia
2. Haz clic en **Suscribirme** si tiene un precio mensual o anual: desde $29 al mes, [no necesitas un plan](./guides/marketplace#without-a-plan). Las estrategias gratuitas y de un solo pago necesitan un plan Pro o Elite (garantía de devolución de 7 días)
3. Ejecuta primero la estrategia en tu cuenta paper y, cuando estés listo, [conecta tu bróker](./guides/broker-connection)

**Envía tus propias señales de TradingView:**

1. [Crea una cuenta](https://atomiktrading.io) y elige un plan (Builder cubre tus propias señales)
2. [Conecta tu bróker](./guides/broker-connection) o usa la cuenta paper integrada
3. [Crea un webhook](./guides/webhook-setup)
4. [Configura una alerta de TradingView](./guides/first-trade) que apunte a tu webhook
5. La operación se coloca automáticamente

## ¿Necesitas ayuda? {#need-help}

- Revisa las [preguntas frecuentes](./guides/faq) para las dudas más comunes
- Escribe a [support@atomiktrading.io](mailto:support@atomiktrading.io)
