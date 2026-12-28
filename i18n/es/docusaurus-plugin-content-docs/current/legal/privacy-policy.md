---
sidebar_position: 1
---

# Política de privacidad

:::info Traducción de cortesía
Esta traducción al español se ofrece solo por conveniencia. Si hay alguna diferencia entre esta traducción y la [versión en inglés](https://docs.atomiktrading.io/legal/privacy-policy), prevalece la versión en inglés.
:::

*Última actualización: 27 de diciembre de 2026*

## 1. Introducción {#1-introduction}

Atomik Trading Inc ("Atomik Trading", "nosotros", "nuestro" o "nos") opera la plataforma Atomik Trading, un servicio de automatización de operaciones que permite a los usuarios conectar alertas de trading con cuentas de brókers y exchanges. Esta Política de privacidad explica cómo recopilamos, usamos, divulgamos, almacenamos y protegemos tu información personal cuando accedes o usas nuestro sitio web atomiktrading.io, nuestra plataforma y cualquier servicio relacionado (en conjunto, el "Servicio").

Al crear una cuenta o usar el Servicio, reconoces que has leído y comprendido esta Política de privacidad. Si no estás de acuerdo con estas prácticas, no uses el Servicio.

## 2. Información que recopilamos {#2-information-we-collect}

### 2.1 Información que tú proporcionas {#21-information-you-provide}

- **Información de la cuenta:** nombre, dirección de correo, nombre de usuario y contraseña cuando creas una cuenta. Las contraseñas se almacenan como hashes criptográficos; no almacenamos tu contraseña real en texto plano.
- **Información de pago:** los datos de facturación los procesa Whop, nuestro procesador de pagos externo, en las páginas de pago del propio Whop. Algunas suscripciones antiguas se cobran a través de PayPal. No almacenamos en nuestros servidores el número completo de tu tarjeta de crédito, el CVV ni los datos completos de tu tarjeta de pago. Whop y PayPal manejan tus datos de pago según sus propias políticas de privacidad y nos informan el estado de tu suscripción y tus pagos.
- **Datos de conexión con brókers:** claves de API y credenciales de autenticación que proporcionas para conectar tus cuentas de bróker o de exchange (por ejemplo, Tradovate, NinjaTrader, Binance, Apex). Estas credenciales se cifran en reposo con cifrado AES-256.
- **Configuración de trading:** URLs de webhook, configuraciones de alertas, ajustes de estrategias y reglas de automatización que creas en la plataforma.
- **Información del perfil en el marketplace:** si participas como creador en nuestro Strategy Marketplace, la información adicional de perfil que decidas proporcionar, como una biografía o una descripción de tu trading.
- **Comunicaciones:** la información que proporcionas cuando contactas a nuestro equipo de soporte o participas en nuestra comunidad de Discord.

### 2.2 Información recopilada automáticamente {#22-information-collected-automatically}

- **Datos de uso:** páginas visitadas, funciones usadas, acciones realizadas dentro de la plataforma, duración de la sesión y patrones de interacción.
- **Registros de ejecución de operaciones:** registros de las ejecuciones automatizadas de operaciones procesadas a través de la plataforma, incluidas las marcas de tiempo, los detalles de las órdenes y el estado de ejecución.
- **Información del dispositivo y del navegador:** dirección IP, tipo y versión del navegador, sistema operativo, identificadores del dispositivo y resolución de pantalla.
- **Cookies y tecnologías de seguimiento:** consulta la Sección 6 para conocer los detalles de nuestras prácticas sobre cookies.
- **Datos de registro:** registros del servidor, incluidos los horarios de acceso, las URLs de referencia y los informes de errores.

### 2.3 Información de terceros {#23-information-from-third-parties}

- **Datos de brókers y exchanges:** estado de la cuenta, información de saldo y confirmaciones de ejecución de operaciones recibidas a través de las APIs de los brókers conectados.
- **Proveedores de autenticación:** si inicias sesión a través de un servicio de autenticación de terceros, recibimos la información básica de perfil que dicho servicio autorice.

## 3. Cómo usamos tu información {#3-how-we-use-your-information}

Usamos la información que recopilamos para:

- **Prestar el Servicio:** procesar y enrutar ejecuciones de operaciones, gestionar conexiones de webhook y operar la plataforma de automatización.
- **Mantener tu cuenta:** gestionar el registro, la autenticación, la facturación y el estado de la suscripción.
- **Operar el marketplace:** facilitar las conexiones entre creadores de estrategias y suscriptores. Ten en cuenta que, si te suscribes a la estrategia de un creador, el creador puede ver tu nombre y tu dirección de correo.
- **Mejorar el Servicio:** analizar patrones de uso para identificar errores, optimizar el rendimiento y desarrollar nuevas funciones.
- **Comunicarnos contigo:** enviar correos transaccionales, incluidas confirmaciones de cuenta, notificaciones de operaciones, alertas de seguridad, recibos de facturación y actualizaciones del servicio.
- **Garantizar la seguridad:** detectar, prevenir y responder a fraudes, accesos no autorizados y otros incidentes de seguridad.
- **Cumplir con obligaciones legales:** mantener registros según lo exijan las leyes y regulaciones aplicables, responder a solicitudes legales y hacer cumplir nuestros Términos de servicio.

**No** usamos tu información para dar asesoría de inversión, recomendar valores ni tomar decisiones de trading en tu nombre.

## 4. Cómo compartimos tu información {#4-how-we-share-your-information}

No vendemos tu información personal. Compartimos tu información solo en las siguientes circunstancias:

### 4.1 Proveedores de servicios {#41-service-providers}

Compartimos información con proveedores de servicios externos que nos ayudan a operar la plataforma:

| Proveedor | Finalidad | Datos compartidos |
|----------|---------|-------------|
| **Whop** | Procesamiento de pagos | Nombre de facturación, correo, datos del método de pago |
| **PayPal** | Procesamiento de pagos de algunas suscripciones antiguas | Nombre de facturación, correo, datos del método de pago |
| **Railway** | Alojamiento de la aplicación y base de datos (PostgreSQL) | Todos los datos de la plataforma (cifrados en tránsito y en reposo) |
| **DigitalOcean** | Alojamiento de infraestructura | Datos operativos limitados |
| **Google Analytics** | Analítica del sitio web | Datos de uso anonimizados, dirección IP (anonimizada), páginas vistas |
| **BetterStack** | Monitoreo de la plataforma y seguimiento de disponibilidad | Registros del servidor, informes de errores, métricas de rendimiento |
| **Discord** | Comunicación con la comunidad | Nombre de usuario y mensajes que publicas en nuestro servidor de Discord |

### 4.2 APIs de brókers y exchanges {#42-broker-and-exchange-apis}

Cuando conectas una cuenta de bróker o de exchange, tus credenciales de API se transmiten de forma segura al bróker correspondiente para ejecutar operaciones en tu nombre. Solo enviamos los datos necesarios para la ejecución de operaciones. Cada bróker o exchange tiene su propia política de privacidad que rige los datos que recibe.

### 4.3 Strategy Marketplace {#43-strategy-marketplace}

Si te suscribes a una estrategia en nuestro marketplace, el creador de la estrategia puede ver tu nombre y tu dirección de correo. Los creadores están sujetos a nuestros Términos de servicio y no pueden usar los datos de los suscriptores para fines ajenos a la plataforma Atomik.

### 4.4 Requisitos legales {#44-legal-requirements}

Podemos divulgar tu información si la ley, una regulación, un proceso legal o una solicitud gubernamental nos lo exige, o si creemos de buena fe que la divulgación es necesaria para proteger nuestros derechos, tu seguridad o la seguridad de otras personas.

### 4.5 Transferencias empresariales {#45-business-transfers}

Si Atomik Trading participa en una fusión, adquisición o venta de activos, tu información podrá transferirse como parte de esa transacción. Te notificaremos cualquier cambio de este tipo por correo o mediante un aviso destacado en nuestra plataforma.

## 5. Seguridad de los datos {#5-data-security}

Aplicamos las siguientes medidas de seguridad para proteger tu información:

- **Cifrado en reposo:** las claves de API de los brókers y las credenciales sensibles se cifran con cifrado AES-256 antes de almacenarse en nuestra base de datos.
- **Cifrado en tránsito:** todos los datos que se transmiten entre tu navegador y nuestros servidores están protegidos con cifrado TLS (Transport Layer Security).
- **Autenticación:** admitimos la autenticación de dos factores (2FA) para el acceso a la cuenta.
- **Controles de acceso:** el acceso de empleados y sistemas a los datos de los usuarios está restringido según la necesidad de conocerlos.
- **Seguridad de la infraestructura:** nuestros proveedores de alojamiento (Railway, DigitalOcean) mantienen sus propias certificaciones de seguridad y controles de seguridad física.
- **Monitoreo:** usamos BetterStack para el monitoreo de la plataforma en tiempo real y la detección de incidentes.

Aunque aplicamos medidas de seguridad comercialmente razonables, ningún método de transmisión o almacenamiento electrónico es completamente seguro. No podemos garantizar la seguridad absoluta de tus datos.

## 6. Cookies y tecnologías de seguimiento {#6-cookies-and-tracking-technologies}

### 6.1 Cookies que usamos {#61-cookies-we-use}

- **Cookies esenciales:** necesarias para que la plataforma funcione, incluidas la gestión de sesiones y la autenticación. No se pueden desactivar.
- **Cookies de analítica:** cookies de Google Analytics que nos ayudan a entender cómo interactúan los usuarios con nuestro sitio web. Recopilan datos anonimizados sobre páginas vistas, duración de la sesión y flujo de usuarios.

### 6.2 Gestión de cookies {#62-managing-cookies}

Puedes controlar las cookies desde la configuración de tu navegador. La mayoría de los navegadores te permiten bloquear o eliminar cookies. Sin embargo, bloquear las cookies esenciales puede impedir que la plataforma funcione correctamente.

### 6.3 Do Not Track {#63-do-not-track}

Actualmente no respondemos a las señales "Do Not Track" (No rastrear) de los navegadores, ya que no existe una interpretación estándar de la industria para esta señal.

## 7. Conservación de datos {#7-data-retention}

Conservamos tu información durante los siguientes periodos:

- **Datos de la cuenta:** se conservan mientras tu cuenta esté activa. Al eliminar la cuenta, la información personal se elimina en un plazo de 30 días, salvo que la ley exija lo contrario.
- **Registros de ejecución de operaciones:** se conservan durante un mínimo de **5 años** desde la fecha de la actividad, de acuerdo con los requisitos aplicables de conservación de registros financieros.
- **Registros de webhooks y automatización:** se conservan durante un mínimo de **5 años** desde la fecha de la actividad.
- **Registros de facturación:** se conservan durante un mínimo de **7 años** para el cumplimiento fiscal y contable.
- **Registros del servidor:** se conservan hasta **12 meses** con fines de seguridad y depuración, y después se eliminan o anonimizan.

Una vez vencido el periodo de conservación aplicable, los datos se eliminan de forma permanente o se anonimizan para que ya no puedan asociarse contigo.

## 8. Tus derechos {#8-your-rights}

Según tu ubicación, puedes tener los siguientes derechos sobre tu información personal:

### 8.1 Todos los usuarios {#81-all-users}

- **Acceso:** solicitar una copia de los datos personales que tenemos sobre ti.
- **Rectificación:** solicitar la corrección de datos inexactos o incompletos.
- **Eliminación:** solicitar la eliminación de tus datos personales, sujeta a nuestras obligaciones legales de conservación descritas en la Sección 7.
- **Exportación de datos:** solicitar una exportación de tus datos en un formato legible por máquina.
- **Exclusión del marketing:** darte de baja de los correos de marketing en cualquier momento mediante el enlace incluido en cualquier correo de marketing o contactándonos.
- **Revocar el acceso del bróker:** desconectar tus claves de API del bróker en cualquier momento desde la configuración de tu cuenta.

### 8.2 Residentes del Espacio Económico Europeo (EEE) y del Reino Unido {#82-european-economic-area-eea-and-uk-residents}

Si te encuentras en el EEE o en el Reino Unido, tienes derechos adicionales conforme al Reglamento General de Protección de Datos (RGPD):

- **Base jurídica:** tratamos tus datos con base en: (a) la ejecución de un contrato (para prestar el Servicio), (b) intereses legítimos (para mejorar el Servicio y garantizar la seguridad) y (c) tu consentimiento (para las cookies de analítica y las comunicaciones de marketing).
- **Derecho a la limitación del tratamiento:** solicitar que limitemos la forma en que usamos tus datos.
- **Derecho de oposición:** oponerte al tratamiento basado en intereses legítimos.
- **Derecho a la portabilidad:** recibir tus datos en un formato estructurado y legible por máquina.
- **Derecho a retirar el consentimiento:** retirar tu consentimiento en cualquier momento cuando el tratamiento se base en el consentimiento.
- **Derecho a presentar una reclamación:** presentar una reclamación ante tu autoridad local de protección de datos.

**Transferencias internacionales:** tus datos se almacenan en servidores ubicados en los Estados Unidos. Si te encuentras fuera de los EE. UU., tus datos se transferirán a los EE. UU. para su tratamiento. Nos basamos en cláusulas contractuales tipo y otros mecanismos lícitos de transferencia para garantizar que tus datos estén protegidos de acuerdo con esta Política de privacidad.

### 8.3 Residentes de California {#83-california-residents}

Si eres residente de California, la Ley de Privacidad del Consumidor de California (CCPA) te otorga derechos adicionales:

- **Derecho a saber:** solicitar detalles sobre las categorías y los datos específicos de información personal que hemos recopilado sobre ti.
- **Derecho a eliminar:** solicitar la eliminación de la información personal que hemos recopilado, sujeta a las excepciones legales.
- **Derecho a la no discriminación:** no te discriminaremos por ejercer tus derechos conforme a la CCPA.
- **Shine the Light:** puedes solicitar información sobre cualquier divulgación de información personal a terceros para sus propios fines de marketing directo.

**No** vendemos información personal según la definición de la CCPA.

Para ejercer cualquiera de estos derechos, contáctanos en support@atomiktrading.io. Responderemos a las solicitudes verificadas en un plazo de 30 días (o de 45 días si es necesaria una prórroga, previo aviso).

## 9. Privacidad de menores {#9-childrens-privacy}

El Servicio no está dirigido a personas menores de 18 años. No recopilamos a sabiendas información personal de ninguna persona menor de 18 años. Si descubrimos que hemos recopilado información de una persona menor de 18 años, eliminaremos esa información de inmediato. Si crees que un menor nos ha proporcionado información personal, contáctanos en support@atomiktrading.io.

## 10. Enlaces de terceros {#10-third-party-links}

El Servicio puede contener enlaces a sitios web o servicios de terceros, incluidas plataformas de brókers, TradingView y nuestro sitio de documentación. No somos responsables de las prácticas de privacidad de estos terceros. Te recomendamos revisar las políticas de privacidad de cualquier servicio de terceros al que accedas a través de la plataforma o en relación con ella.

## 11. Servicios de API de YouTube {#11-youtube-api-services}

Atomik Trading usa los Servicios de API de YouTube (la YouTube Data API) en una herramienta interna de publicación que sube los videos educativos propios de Atomik Trading al canal de YouTube de Atomik Trading. Nunca se pide a los clientes de Atomik Trading que conecten una cuenta de YouTube, y el Servicio no lee, almacena ni comparte datos de YouTube sobre nuestros usuarios o espectadores.

- **A qué accede la herramienta:** solo a la información básica del canal de Atomik Trading (para confirmar a qué canal está conectada) y al permiso para subir videos a ese canal. No accede al historial de reproducciones, comentarios, suscripciones ni a ningún otro dato de la cuenta de YouTube.
- **Términos de servicio de YouTube:** al usar cualquier parte del Servicio que use los Servicios de API de YouTube, aceptas quedar sujeto a los [Términos de servicio de YouTube](https://www.youtube.com/t/terms).
- **Política de privacidad de Google:** los Servicios de API de YouTube son proporcionados por Google. La forma en que Google maneja los datos se describe en la [Política de privacidad de Google](http://www.google.com/policies/privacy).
- **Qué almacenamos:** solo la autorización que permite a la herramienta subir videos al canal de Atomik Trading, guardada de forma cifrada en la computadora propia de Atomik Trading. Nunca se comparte con terceros y no se usa para ningún otro fin.
- **Revocar el acceso:** la autorización puede revocarse en cualquier momento en la página de configuración de seguridad de Google: [https://security.google.com/settings/security/permissions](https://security.google.com/settings/security/permissions).
- **Eliminación:** cuando se revoca el acceso, o previa solicitud a support@atomiktrading.io, eliminamos la autorización almacenada en un plazo de 7 días. No conservamos ningún otro dato obtenido a través de los Servicios de API de YouTube.

## 12. Cambios a esta Política de privacidad {#12-changes-to-this-privacy-policy}

Podemos actualizar esta Política de privacidad de vez en cuando para reflejar cambios en nuestras prácticas, en la tecnología, en los requisitos legales o en otros factores. Cuando hagamos cambios importantes:

- Actualizaremos la fecha de "Última actualización" en la parte superior de esta página.
- Te lo notificaremos por correo o mediante un aviso destacado en la plataforma antes de que los cambios entren en vigor.

El uso continuado del Servicio después de cualquier cambio indica que aceptas la Política de privacidad actualizada.

## 13. Contáctanos {#13-contact-us}

Si tienes preguntas, inquietudes o solicitudes sobre esta Política de privacidad o nuestras prácticas de datos, contáctanos en:

- **Correo:** support@atomiktrading.io
- **Empresa:** Atomik Trading Inc

Para consultas sobre protección de datos desde el EEE o el Reino Unido, también puedes contactarnos en la dirección de correo indicada arriba con el asunto "GDPR Request".
