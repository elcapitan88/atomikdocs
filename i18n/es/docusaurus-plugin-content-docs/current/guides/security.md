---
sidebar_position: 7
title: "Buenas prácticas de seguridad"
description: "Protege tu cuenta de Atomik Trading, tus webhooks, tus conexiones de bróker y tus API keys con estas buenas prácticas de seguridad."
keywords: ["trading security", "webhook security", "account protection", "API key security", "broker security", "seguridad de trading", "seguridad de webhooks", "protección de cuenta"]
---

# Buenas prácticas de seguridad

Esta guía explica cómo proteger tu cuenta de Atomik Trading, tus webhooks y tus conexiones de bróker.

## Seguridad de la cuenta {#account-security}

### Contraseñas seguras {#strong-passwords}

- Usa una contraseña única de al menos 12 caracteres
- Incluye mayúsculas, minúsculas, números y caracteres especiales
- Nunca reutilices contraseñas de otros servicios
- Usa un administrador de contraseñas (1Password, Bitwarden, etc.)

### Iniciar sesión con Google {#sign-in-with-google}

Atomik permite **iniciar sesión con Google**. Si lo usas, tu inicio de sesión en Atomik hereda todas las protecciones de tu cuenta de Google, incluida la verificación en dos pasos de Google y las alertas de inicio de sesión. Para la mayoría de las personas, es la protección de cuenta práctica más sólida disponible hoy.

### Seguridad de la sesión {#session-security}

Atomik usa tokens JWT para la autenticación:

- Los **tokens de acceso** expiran después de 90 minutos
- Los **tokens de actualización** expiran después de 7 días
- Ante un `401 Unauthorized`, se cierra tu sesión automáticamente y se te redirige al inicio de sesión
- Los tokens se guardan en `localStorage`: cierra sesión siempre en computadoras compartidas

## Seguridad de los webhooks {#webhook-security}

Los webhooks son el punto de entrada para la ejecución de operaciones, así que protegerlos es fundamental.

### Validación de la clave secreta {#secret-key-validation}

Cada webhook tiene una clave secreta que se genera al crearlo. De forma predeterminada, todas las solicitudes entrantes deben incluir el secreto correcto como parámetro de consulta:

```
https://api.atomiktrading.io/api/v1/webhooks/{token}?secret={secret-key}
```

Las solicitudes sin secreto o con un secreto incorrecto reciben `401 Unauthorized`.

**Importante:** la clave secreta solo se muestra una vez, al crearla. Si la pierdes, elimina el webhook y crea uno nuevo.

### Lista de IP permitidas {#ip-allowlisting}

Restringe qué direcciones IP pueden disparar tu webhook:

1. Edita tu webhook en el panel
2. Agrega las IP permitidas como una lista separada por comas
3. Cualquier solicitud desde una IP que no esté en la lista recibe `403 Forbidden`

Si usas TradingView, agrega sus direcciones IP de webhook (listadas en la documentación de TradingView) a tu lista de permitidas.

### Límite de solicitudes {#rate-limiting}

Los webhooks tienen un límite de **10 solicitudes por segundo** con una **ventana de idempotencia de 1 segundo** para evitar ejecuciones duplicadas. Esto protege contra avalanchas accidentales de señales y a la vez admite estrategias de alta frecuencia.

## Seguridad de la conexión con el bróker {#broker-connection-security}

### Manejo de tokens OAuth {#oauth-token-handling}

Cuando conectas un bróker como Tradovate, Atomik usa **OAuth 2.0**: autorizas el acceso a través de la propia página de inicio de sesión del bróker. Atomik nunca ve la contraseña de tu bróker.

- Los tokens OAuth se guardan cifrados en la base de datos
- El servicio de renovación de tokens (Token Refresh Service) los renueva automáticamente
- Atomik solo puede realizar acciones dentro del alcance de **trading** que autorizaste

### Desconectar un bróker {#disconnecting-a-broker}

Para revocar el acceso de Atomik a una cuenta de bróker:

1. Ve a **Configuración > Cuentas de bróker**
2. Haz clic en **Desconectar** en la cuenta
3. Esto invalida de inmediato todos los tokens y deja la cuenta inactiva

Para mayor seguridad, también puedes revocar el acceso a la API desde la página de configuración de tu propio bróker.

### Lo que Atomik puede y no puede hacer {#what-atomik-can-and-cant-do}

| Puede hacer | No puede hacer |
|--------|-----------|
| Colocar órdenes de mercado en tu nombre | Retirar fondos |
| Leer saldos y posiciones de la cuenta | Cambiar la configuración de la cuenta |
| Monitorear órdenes abiertas | Acceder a otras cuentas de bróker |

## Credenciales que proporcionas {#credentials-you-provide}

Algunas conexiones usan credenciales que tú proporcionas (por ejemplo, una API key de TopstepX), y los asistentes de IA conectados tienen tokens de acceso con alcance limitado:

- **Trata las API keys del bróker como contraseñas**: nunca las pegues en ningún lugar excepto en la ventana de conexión de Atomik, y nunca las guardes en código ni en notas
- **Revoca las keys que no uses desde su origen**: si dejas de usar una conexión, revoca también la key del lado del bróker, no solo en Atomik
- **Revisa los asistentes de IA conectados**: todo lo que esté conectado mediante el [conector MCP](./mcp-connector) aparece en **Configuración > Cuentas conectadas > IA conectadas**, donde puedes revocar el acceso en cualquier momento

## Si tu cuenta está comprometida {#if-your-account-is-compromised}

Sigue estos pasos de inmediato:

1. **Cambia tu contraseña** de inmediato
2. **Elimina todos los webhooks y crea nuevos**: esto cambia los secretos y detiene cualquier ejecución de señales no autorizada
3. **Desconecta todas las cuentas de bróker**: revoca el acceso de trading
4. **Revoca los asistentes de IA conectados** en Configuración > Cuentas conectadas
5. **Revisa las operaciones recientes**: verifica que no haya actividad no autorizada en tu cuenta de bróker
6. **Contacta a soporte** en [support@atomiktrading.io](mailto:support@atomiktrading.io) para una investigación más a fondo

## Lista de verificación de seguridad {#security-checklist}

- [ ] Contraseña segura y única con un administrador de contraseñas (o inicio de sesión con Google)
- [ ] Claves secretas de los webhooks guardadas de forma segura
- [ ] Lista de IP permitidas en los webhooks (sobre todo para TradingView)
- [ ] Conexiones de bróker revisadas periódicamente
- [ ] Asistentes de IA conectados revisados periódicamente
- [ ] Ninguna credencial en repositorios de código ni en notas

## Próximos pasos {#next-steps}

- [Configuración de webhooks](./webhook-setup): configura las opciones de seguridad de los webhooks
- [Conexión de bróker](./broker-connection): conecta y administra cuentas de bróker
- [Preguntas frecuentes](./faq): preguntas comunes sobre seguridad
