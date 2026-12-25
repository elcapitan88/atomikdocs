---
sidebar_position: 9
title: "Preguntas frecuentes"
description: "Preguntas frecuentes sobre Atomik, la plataforma de trading automatizado de futuros: qué es, paper trading, NinjaTrader, VPS, la garantía de devolución, webhooks, conexión de brókers y facturación."
keywords: ["Atomik FAQ", "what is Atomik", "automated futures trading platform", "automate NinjaTrader", "paper trade strategy", "trading bot VPS", "money-back guarantee", "webhook help", "broker connection help", "preguntas frecuentes Atomik", "qué es Atomik", "trading automatizado de futuros", "automatizar NinjaTrader"]
---

# Preguntas frecuentes

## Cuenta y primeros pasos {#account--getting-started}

### ¿Qué es Atomik? {#what-is-atomik}

Atomik es una plataforma de trading automatizado de futuros. Crea una estrategia describiéndola en lenguaje natural, haz un backtest y ejecútala automáticamente en tu propia cuenta de bróker, o elige una del marketplace, donde cada estrategia tiene un historial real. La desarrolla Atomik Trading Inc. Los planes son Builder ($49 al mes), Pro ($129) y Elite ($349). Consulta [Suscripción y precios](./subscription-pricing).

### ¿Necesito un VPS o dejar mi computadora encendida? {#do-i-need-a-vps-or-to-leave-my-computer-on}

No. Las estrategias se ejecutan en los servidores de Atomik y las órdenes se envían desde ahí a tu bróker, así que nada corre en tu computadora. Puedes cerrar tu laptop y tus estrategias siguen funcionando.

### ¿Puedo hacer paper trading con una estrategia antes de operar en real? {#can-i-paper-trade-a-strategy-before-going-live}

Sí. Todos los planes incluyen una cuenta paper con dinero simulado y precios reales del mercado. Activa primero una estrategia en la cuenta paper, observa cómo opera y luego cámbiala a una cuenta real cuando estés listo. Consulta [Paper trading](./paper-trading).

### ¿Cómo creo una cuenta? {#how-do-i-create-an-account}

Elige un plan en la [página de precios](https://atomiktrading.io/pricing) y completa el pago; tu cuenta se activa de inmediato. Todos los planes incluyen una cuenta paper.

¿Vas a comprar la estrategia de un creador sin un plan? Creas tu cuenta en el camino al pago: consulta [¿Necesito un plan para operar una estrategia del marketplace?](#do-i-need-a-plan-to-run-a-marketplace-strategy)

### ¿Puedo probar Atomik antes de pagar? {#can-i-try-atomik-before-i-pay}

No hay plan gratuito ni periodo de prueba. En su lugar, todos los planes (Builder, Pro, Elite) tienen **acceso completo desde el primer día con una garantía de devolución de 7 días**: dentro de los 7 días posteriores a tu primer pago, solicita el reembolso desde **Configuración → Facturación**, o escribe a [support@atomiktrading.io](mailto:support@atomiktrading.io). Todos los planes incluyen una cuenta paper, con dinero simulado y precios reales del mercado, para que puedas probar antes de operar una cuenta real.

### ¿Builder o Pro? {#builder-or-pro}

Builder automatiza tus propias señales: estrategias que creas con IA y señales que envías desde TradingView o cualquier otro lugar. Pro agrega estrategias del marketplace con un historial real que puedes revisar. Consulta [Suscripción y precios](./subscription-pricing).

### ¿Qué brókers soportan? {#what-brokers-do-you-support}

- **Tradovate y NinjaTrader** — Futuros (ES, NQ, MNQ, MES, etc.). NinjaTrader es dueño de Tradovate, y las cuentas de NinjaTrader usan el mismo inicio de sesión. Es la conexión más usada en Atomik y la vía de entrada para muchas cuentas de prop firms y cuentas fondeadas
- **Atomik Paper** — cuenta simulada integrada, no necesitas bróker
- **TopstepX** — Cuentas de futuros fondeadas (API key). Las reglas de tu firma sobre el trading automatizado son un asunto entre tú y la firma, así que revísalas antes de activar cualquier cosa
- **Interactive Brokers** — Futuros (usuario y contraseña de IB), en los planes Pro y Elite

Consulta la [Guía de conexión de brókers](./broker-connection) para ver las instrucciones de configuración.

### ¿Puedo usar Atomik con una cuenta demo o de paper trading? {#can-i-use-atomik-with-a-demopaper-trading-account}

Sí, de dos formas: la cuenta integrada **Atomik Paper** ($100k en fondos virtuales, un clic, sin bróker — consulta [Paper trading](./paper-trading)), o el entorno **Demo** de Tradovate al conectar Tradovate. Te recomendamos mucho probar en paper antes de operar en real.

### ¿Atomik funciona con mi prop firm o cuenta fondeada? {#can-atomik-work-with-my-prop-firm--funded-account}

Si tu cuenta fondeada viene con un inicio de sesión de Tradovate —como ofrecen muchos programas de prop firms de futuros—, se conecta como cualquier cuenta de Tradovate. Las cuentas de TopstepX se conectan directamente con una API key. Consulta [Cuentas de prop firms](./prop-firms).

## Webhooks {#webhooks}

### Mi webhook se dispara pero no se ejecuta ninguna operación. ¿Qué pasa? {#my-webhook-fires-but-no-trade-executes-whats-wrong}

Revisa esto en orden:

1. **Logs del webhook** — Ve a la pestaña Logs de tu webhook para ver si la solicitud llegó y si hay mensajes de error
2. **Clave secreta** — Verifica que el secret en tu URL de TradingView coincida con el secret del webhook
3. **Estrategia activada** — Confirma que haya una estrategia activa y vinculada a una cuenta de bróker para este webhook
4. **Conexión del bróker** — Asegúrate de que la cuenta de bróker vinculada esté conectada y activa
5. **Estado de la suscripción** — Tu suscripción debe estar activa

### Me están llegando operaciones duplicadas. ¿Cómo lo soluciono? {#im-getting-duplicate-trades-how-do-i-fix-this}

Atomik tiene una ventana de idempotencia de 1 segundo que evita la mayoría de los duplicados. Si todavía los ves:

- Configura las alertas de TradingView en **"Once Per Bar Close"** (una vez por cierre de vela) en lugar de "Every Tick" (cada tick)
- Verifica que no tengas varias alertas apuntando al mismo webhook
- Revisa tu Pine Script en busca de condiciones que puedan dispararse varias veces por vela

### ¿Qué formato de payload espera el webhook? {#what-payload-format-does-the-webhook-expect}

```json
{
  "action": "BUY",
  "comment": "EXIT_50"
}
```

- `action` (obligatorio): `"BUY"` o `"SELL"`
- `comment` (opcional): Tipo de salida como `EXIT_50`, `EXIT_25`, `EXIT_FINAL` o `ENTRY`

Consulta la [Guía de configuración de webhooks](./webhook-setup) para ver la documentación completa del payload.

### ¿Cuáles son los límites de frecuencia? {#what-are-the-rate-limits}

Los webhooks permiten **10 solicitudes por segundo**. Si superas ese límite, recibes `429 Too Many Requests`.

### ¿Puedo usar webhooks desde fuentes distintas a TradingView? {#can-i-use-webhooks-from-sources-other-than-tradingview}

Sí. Cualquier sistema que pueda enviar una solicitud HTTP POST con un cuerpo JSON puede activar un webhook de Atomik. Esto incluye scripts propios, otras plataformas de trading y herramientas de automatización como Zapier.

## Conexión de brókers {#broker-connections}

### ¿Puedo automatizar NinjaTrader? {#can-i-automate-ninjatrader}

Sí, tu cuenta de NinjaTrader. NinjaTrader es dueño de Tradovate, y las cuentas de NinjaTrader usan el mismo inicio de sesión, así que la conectas mediante la conexión de Tradovate (consulta la [Guía de conexión de brókers](./broker-connection#connecting-tradovate-recommended)) y Atomik coloca las órdenes de tu estrategia en ella desde los servidores de Atomik. Atomik no se ejecuta dentro del programa de escritorio de NinjaTrader. Si ya tienes una estrategia en NinjaScript, puede enviar sus señales a Atomik por [webhook](./webhook-setup), y Atomik coloca las órdenes. Más información sobre la [automatización de NinjaTrader](https://atomiktrading.io/ninjatrader-automation).

### La conexión con mi bróker se desconecta a cada rato. {#my-broker-connection-keeps-disconnecting}

Para Tradovate: el servicio de renovación de tokens (Token Refresh Service) mantiene las conexiones activas automáticamente. Si aun así se desconecta, prueba esto:
1. Desconecta la cuenta en Configuración
2. Borra las cookies del navegador
3. Vuelve a conectarla mediante OAuth

Para TopstepX: verifica que tu API key no haya sido revocada y que tu acceso a la API de TopstepX siga activo.

### ¿Atomik puede retirar fondos de mi cuenta de bróker? {#can-atomik-withdraw-funds-from-my-broker-account}

No. El acceso de Atomik a tu bróker está limitado al alcance de **trading**: puede colocar y cancelar órdenes y leer saldos y posiciones. No puede transferir fondos, cambiar la configuración ni acceder a otras cuentas.

### Llegué al límite de cuentas. ¿Qué hago? {#i-hit-my-account-limit-what-do-i-do}

Desconecta una cuenta que no uses o mejora tu plan:
- Builder: 3 cuentas
- Pro: 10 cuentas
- Elite: 25 cuentas

Sin un plan, las estrategias que compras operan en hasta 2 cuentas reales y 1 cuenta paper en total.

## Estrategias y trading {#strategies--trading}

### ¿Qué es una "estrategia activada"? {#whats-an-activated-strategy}

Una estrategia activada vincula una fuente de señales (un webhook o una suscripción del marketplace) con una cuenta de bróker específica. Cuando llega una señal, Atomik ejecuta la operación en esa cuenta con el tamaño de posición configurado.

### ¿Cómo funcionan las salidas parciales? {#how-do-partial-exits-work}

Usa el campo `comment` en el payload de tu webhook:
- `EXIT_50` — Cierra el 50% de tu posición
- `EXIT_25` — Cierra el 25%
- `EXIT_FINAL` — Cierra el 100%

Las cantidades se redondean hacia arriba (por ejemplo, `EXIT_50` con 7 contratos = cierra 4).

### ¿Puedo ejecutar la misma estrategia en varias cuentas? {#can-i-run-the-same-strategy-on-multiple-accounts}

Sí, eso es [copy trading](./copy-trading). Activa el mismo webhook en varias cuentas de bróker y las señales se ejecutan en todas ellas. La cuenta líder opera primero; las seguidoras se procesan en lotes con ventanas de 100 ms.

## Marketplace {#marketplace}

### ¿Cómo me suscribo a una estrategia del marketplace? {#how-do-i-subscribe-to-a-marketplace-strategy}

Abre el historial de la estrategia en el [Marketplace](https://atomiktrading.io/marketplace) y haz clic en **Suscribirme**; una estrategia de pago pasa primero por el pago. Luego, en **Estrategias**, vincula la estrategia a la cuenta en la que debe operar: tu cuenta paper o una real.

### ¿Necesito un plan para operar una estrategia del marketplace? {#do-i-need-a-plan-to-run-a-marketplace-strategy}

Depende del precio de la estrategia:

- **Mensual o anual, desde $29 al mes o $290 al año:** no necesitas un plan. Pagas el precio del creador y puedes operarla en hasta 2 cuentas reales de Tradovate o NinjaTrader, más una cuenta paper
- **Mensual o anual, por debajo de eso:** cualquier plan
- **Gratis o de un solo pago:** Pro o Elite

Consulta [Operar una estrategia sin un plan](./marketplace#without-a-plan).

### ¿Puedo obtener un reembolso de una estrategia del marketplace? {#can-i-get-a-refund-on-a-marketplace-strategy}

Lo decide el creador de la estrategia, que es quien la vende y paga cualquier reembolso. La garantía de devolución de 7 días de Atomik cubre los planes de Atomik, no las estrategias. Consulta [Cancelaciones y reembolsos](./marketplace#cancelling-and-refunds).

### ¿De dónde salen los números del marketplace? {#where-do-the-marketplace-numbers-come-from}

De las propias señales en vivo de cada estrategia, registradas cuando se dispara la señal, al precio de la señal. No de un backtest, ni de las ejecuciones de los suscriptores en sus brókers. Cada historial sigue un mercado fijo, con 1 contrato y antes de comisiones y slippage, y las operaciones perdedoras y las semanas perdedoras se quedan en él. Más detalles en [Cómo se lleva el historial](./marketplace#how-the-record-is-kept).

### ¿Cómo vendo mi estrategia? {#how-do-i-sell-my-strategy}

Con Pro y Elite puedes vender en el marketplace. Con Builder, o sin plan, [solicita vender](https://atomiktrading.io/es/sell): la cuenta de creador aprobada no tiene costo. Después:
1. Ve a **Configuración > Creador > Estrategias** y agrega tu estrategia
2. Córrela en paper para construir su historial
3. Publícala gratis, o configura tus pagos y cobra un precio

Consulta la [Guía del marketplace](./marketplace) para ver todos los detalles.

### ¿Qué comisión cobra Atomik a los creadores? {#what-fee-does-atomik-take-from-creators}

El 20% de cada venta, igual para todos los creadores. Te quedas con el 80%. Whop, nuestro proveedor de pagos, puede cobrar sus propias comisiones.

## Facturación y suscripciones {#billing--subscriptions}

### ¿Cómo subo o bajo de plan? {#how-do-i-upgrade-or-downgrade-my-plan}

Ve a **Configuración > Facturación > Cambiar plan**. Un plan mayor empieza en cuanto lo pagas, a su precio completo, y el tiempo que te quede en el plan anterior no se reembolsa ni se acredita. Un plan menor empieza cuando termina el tiempo que ya pagaste. Consulta [Mejorar o bajar de plan](./subscription-pricing#upgrade-or-downgrade).

### ¿Qué pasa si falla mi pago? {#what-happens-if-my-payment-fails}

Tienes un periodo de gracia con acceso completo mientras reintentamos el cobro. Si no se resuelve, recibirás correos de aviso y, con el tiempo, tu cuenta se suspende. Actualiza tu método de pago en Configuración para recuperar el acceso de inmediato.

### ¿Atomik tiene garantía de devolución? {#does-atomik-have-a-money-back-guarantee}

Sí. Todos los planes tienen una **garantía de devolución de 7 días** sobre tu primer pago, una vez por miembro. No hay plan gratuito ni periodo de prueba, así que esta es la forma de probarlo: consulta [¿Puedo obtener un reembolso?](#can-i-get-a-refund) para saber cómo solicitarla.

### ¿Puedo obtener un reembolso? {#can-i-get-a-refund}

Todos los planes tienen una **garantía de devolución de 7 días** sobre tu primer pago: dentro de los 7 días posteriores, solicita el reembolso desde **Configuración → Facturación**, o escribe a [support@atomiktrading.io](mailto:support@atomiktrading.io). Para problemas de facturación fuera de ese plazo (cargos duplicados, errores), contacta a soporte y lo resolveremos.

Las estrategias que compras en el marketplace no están cubiertas: consulta [¿Puedo obtener un reembolso de una estrategia del marketplace?](#can-i-get-a-refund-on-a-marketplace-strategy)

### ¿Los planes anuales se renuevan automáticamente? {#do-yearly-plans-auto-renew}

Sí. Cancela cuando quieras antes de la renovación desde el portal de facturación.

## Seguridad {#security}

### ¿Cómo se protegen mis datos? {#how-is-my-data-protected}

- Los tokens OAuth de los brókers se guardan cifrados
- Toda la comunicación usa HTTPS/TLS
- Los secrets de los webhooks se guardan con hash después de mostrarse por primera vez
- Los tokens de acceso JWT expiran a los 90 minutos

### ¿Qué hago si mi cuenta está comprometida? {#what-should-i-do-if-my-account-is-compromised}

1. Cambia tu contraseña de inmediato
2. Elimina o regenera todos los secrets de tus webhooks
3. Desconecta todas tus cuentas de bróker
4. Activa la verificación en dos pasos (2FA)
5. Contacta a [support@atomiktrading.io](mailto:support@atomiktrading.io)

Consulta la [Guía de seguridad](./security) para ver todos los detalles.

## Strategy Builder e IA {#strategy-builder--ai}

### ¿Atomik puede escribir una estrategia de trading por mí? {#can-atomik-write-a-trading-strategy-for-me}

Sí. El [Strategy Builder](./strategy-builder) convierte una descripción en lenguaje natural en código de estrategia en Python que funciona, lo valida y le hace un backtest con hasta dos años de datos reales del mercado. Crearla cuesta 3 créditos de IA, cada ajuste cuesta 1 y las preguntas sobre tu estrategia no cuestan nada.

### ¿Puedo usar Claude u otro asistente de IA con Atomik? {#can-i-use-claude-or-another-ai-assistant-with-atomik}

Sí. Atomik tiene un [conector MCP](./mcp-connector): conéctalo a Claude y tu IA podrá escribir, validar, hacer backtest y guardar estrategias de Atomik directamente desde un chat, usando las cuotas de tu cuenta. Pasar a real siempre se hace en la app de Atomik, nunca desde el chat.

### ¿Puedo ejecutar mi propia estrategia en Python en Atomik? {#can-i-run-my-own-python-strategy-on-atomik}

Sí. Elige **Engine Strategy** en el flujo de creación del panel, o escríbela en el [Strategy Builder](./strategy-builder). Tu código se valida en el mismo sandbox en el que corre el motor en vivo, se le hace un backtest y luego se puede activar en una cuenta paper o real. Consulta [Estrategias de trading](./trading-strategies).

## ¿Todavía necesitas ayuda? {#still-need-help}

- Revisa las demás [guías](/intro) de esta documentación
- Escribe a [support@atomiktrading.io](mailto:support@atomiktrading.io)
