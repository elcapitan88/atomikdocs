---
sidebar_position: 2
sidebar_label: "Conexión de bróker"
title: "Guía de conexión de bróker"
description: "Conecta tu cuenta de bróker a Atomik Trading: Tradovate vía OAuth, cuentas fondeadas, TopstepX, la cuenta paper integrada y la situación de Interactive Brokers."
keywords: ["broker connection", "Tradovate setup", "prop firm automation", "TopstepX", "connect broker", "futures trading account", "conectar bróker", "cuenta de futuros", "configurar Tradovate"]
---

# Guía de conexión de bróker

Antes de que Atomik pueda ejecutar operaciones, necesitas al menos una cuenta conectada. Puede ser una cuenta real de un bróker o la cuenta integrada **Atomik Paper**, que no necesita ningún bróker.

Todas las conexiones empiezan en el mismo lugar: **Panel → Cuentas → + Conectar cuenta**.

![Ventana de selección de bróker](/img/screenshots/broker-select.png)

## Qué puedes conectar {#what-you-can-connect}

| Cuenta | Mercados | Conexión | Estado |
|---------|---------|------------|--------|
| **Tradovate** | Futuros (ES, NQ, MNQ, MES, GC, CL, …) | OAuth 2.0, ~2 minutos | Disponible: el bróker más usado en Atomik |
| **Atomik Paper** | Futuros (simulados, datos de mercado en vivo) | Un clic | Disponible |
| **TopstepX** | Cuentas de futuros fondeadas | API key | Disponible |
| **Interactive Brokers** | Futuros | Usuario y contraseña de IB | Disponible |

No hay cargos por cuenta: el límite de cuentas de tu plan es la única restricción. Interactive Brokers viene con los planes Pro y Elite; Tradovate, TopstepX y la cuenta paper funcionan en todos los planes. Si compraste la estrategia de un creador sin un plan, puedes conectar Tradovate o NinjaTrader (hasta 2 cuentas reales) y 1 cuenta paper.

## Conectar Tradovate (recomendado) {#connecting-tradovate-recommended}

Tradovate usa OAuth 2.0: autorizas a Atomik en la propia página de inicio de sesión de Tradovate, y Atomik nunca ve tu contraseña.

1. Haz clic en **+ Conectar cuenta** y selecciona **Tradovate**
2. Elige tu entorno:
   - **Demo**: el entorno paper de Tradovate (bueno para probar con una conexión real a un bróker)
   - **Live**: dinero real
3. Inicia sesión en la página de autorización de Tradovate y haz clic en **Authorize**
4. Se te redirige de vuelta y la cuenta aparece en tu panel de Cuentas

El acceso de Atomik se limita al alcance de **trading**: puede colocar y cancelar órdenes y leer saldos y posiciones. No puede retirar fondos ni cambiar la configuración de tu cuenta.

**Mantenerte conectado:** el servicio de renovación de tokens de Atomik mantiene viva la conexión OAuth automáticamente. No tendrás que volver a autorizar a menos que te desconectes explícitamente.

### Cuentas fondeadas y de prop firm {#funded-and-prop-firm-accounts}

Si tu cuenta de evaluación o fondeada viene con un **inicio de sesión de Tradovate**, como ocurre en muchos programas de prop firms de futuros, se conecta exactamente igual que cualquier otra cuenta de Tradovate. Consulta la [guía de cuentas de prop firm](./prop-firms) para más detalles, incluido cómo usar una estrategia en varias cuentas fondeadas.

## Atomik Paper {#atomik-paper}

Selecciona **Atomik Paper** en la ventana de conexión y obtienes al instante una cuenta simulada con **$100,000 en fondos virtuales**: sin registrarte en un bróker, sin API keys. Opera contra datos de mercado en vivo a través del mismo flujo de ejecución que las cuentas reales. Todos los detalles en la [guía de paper trading](./paper-trading).

## TopstepX {#topstepx}

Las cuentas de evaluación y fondeadas de TopstepX se conectan directamente con una API key:

1. Haz clic en **+ Conectar cuenta** y selecciona **TopstepX**
2. Ingresa tu usuario de TopstepX y tu API key
3. Las cuentas asociadas a esa key (evaluación, combine, fondeada) aparecen en tu panel de Cuentas

Requiere una suscripción activa de acceso a la API de TopstepX del lado de Topstep. Las reglas de tu firma sobre el trading automatizado son un asunto entre tú y la firma, así que revísalas antes de activar cualquier cosa. Ten en cuenta que muchas cuentas del ecosistema Topstep también se pueden conectar por la vía de Tradovate descrita arriba.

## Interactive Brokers {#interactive-brokers}

Interactive Brokers viene con los planes Pro y Elite.

1. Haz clic en **+ Conectar cuenta** y selecciona **Interactive Brokers**
2. Ingresa tu usuario y contraseña de IB
3. Aprueba el inicio de sesión en IB Key

Un segundo usuario de IB solo para Atomik evita que te cierre la sesión en tus propias apps de IB. IB te pide aprobar el inicio de sesión en IB Key aproximadamente una vez por semana.

## Administrar varias cuentas {#managing-multiple-accounts}

Conecta tantas cuentas como permita tu plan, del mismo bróker o combinadas:

- **Copy trading**: usa una estrategia en varias cuentas ([guía](./copy-trading))
- **Separación**: dedica cuentas distintas a estrategias distintas
- **Varias cuentas de prop firm**: múltiples cuentas fondeadas con una sola señal

Cada cuenta conectada aparece en el panel de Cuentas con su saldo, estado y modo (Manual / Auto / Leader / Following).

### Límites de cuentas por plan {#account-limits-by-plan}

| Plan | Cuentas reales | Cuentas paper |
|------|---------------|----------------|
| Builder ($49/mes) | 3 | 3 |
| Pro ($129/mes) | 10 | 3 |
| Elite ($349/mes) | 25 | 3 |

## Desconectar una cuenta {#disconnecting-an-account}

Abre el menú de opciones de la cuenta (⋮ en su tarjeta) y desconéctala. Esto invalida de inmediato los tokens guardados y desactiva las estrategias vinculadas a esa cuenta. Para mayor seguridad, también puedes revocar el acceso de Atomik desde la página de configuración de tu propio bróker.

## Solución de problemas {#troubleshooting}

| Problema | Solución |
|---------|----------|
| La cuenta aparece desconectada después de haber funcionado | Lo más probable es que el token haya expirado o se haya revocado del lado del bróker. Vuelve a conectarla vía OAuth. |
| "Account limit reached" | Llegaste al límite de tu plan: desconecta una cuenta que no uses o mejora tu plan. |
| Bucle en la autorización de Tradovate | Borra las cookies del navegador y vuelve a intentarlo. Si persiste, desconecta la cuenta por completo y vuelve a conectarla. |
| Las operaciones no se ejecutan en una cuenta conectada | Confirma que la cuenta esté conectada **y** que la estrategia esté activada en esa cuenta específica con su interruptor encendido. |

## Próximos pasos {#next-steps}

- [Tu primera operación automatizada](./first-trade): el recorrido completo de principio a fin
- [Cuentas de prop firm](./prop-firms): detalles de las cuentas fondeadas
- [Configuración de webhooks](./webhook-setup): conecta tus señales
- [Seguridad](./security): cómo se protegen las credenciales y los tokens
