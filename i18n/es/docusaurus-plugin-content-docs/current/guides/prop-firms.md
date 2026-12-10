---
sidebar_position: 13
sidebar_label: "Cuentas de prop firm"
title: "Cuentas de prop firm y fondeadas"
description: "Automatiza cuentas de futuros fondeadas y de evaluación con Atomik: cuentas de prop firm con Tradovate, TopstepX, copy trading en varias cuentas y las reglas que debes revisar primero."
keywords: ["prop firm automation", "funded account automation", "TopstepX automation", "Tradovate prop firm", "evaluation account trading", "copy trading funded accounts", "automatizar prop firm", "cuenta fondeada", "cuenta de evaluación"]
---

# Cuentas de prop firm y fondeadas

Si operas cuentas de futuros de evaluación o fondeadas, Atomik puede ejecutar una estrategia en ellas igual que en cualquier cuenta a tu nombre. Con copy trading, una estrategia puede correr en varias de ellas, cada una con su propio tamaño. Primero, verifica que tu firma lo permita.

## Revisa primero las reglas de tu firma {#check-your-firms-rules-first}

Antes de automatizar cualquier cosa: **confirma que la automatización esté permitida según las reglas de tu programa específico.** Las políticas varían entre firmas, y entre la etapa de evaluación y la de cuenta fondeada dentro de la misma firma. Algunas permiten la automatización completa, otras permiten la semiautomatización y otras la prohíben. Si tu firma prohíbe la automatización, no conectes esa cuenta a Atomik. Atomik ejecuta lo que le indicas; mantenerte dentro de las reglas de tu firma es tu responsabilidad. Si tienes dudas, pregúntale a tu firma por escrito.

## Cómo se conectan las cuentas fondeadas {#how-funded-accounts-connect}

### Vía Tradovate (disponible ahora) {#via-tradovate-available-now}

Muchos programas de prop firms de futuros crean sus cuentas sobre la infraestructura de **Tradovate** y te dan un inicio de sesión de Tradovate. Si es tu caso, se conecta a Atomik como cualquier cuenta de Tradovate:

1. **Panel → Cuentas → + Conectar cuenta → Tradovate**
2. Inicia sesión con las credenciales de Tradovate que te dio tu firma y autoriza

La cuenta aparece en tu panel de Cuentas y funciona con todo: estrategias de webhook, estrategias de motor, copy trading y el panel de trading manual del gráfico.

### TopstepX (conexión directa) {#topstepx-direct-connection}

Las cuentas de TopstepX se conectan directamente con una API key: **Panel → Cuentas → + Conectar cuenta → TopstepX**, luego ingresa tu usuario de TopstepX y tu API key. Requiere una suscripción activa de acceso a la API de TopstepX del lado de Topstep, y una sola key trae todas las cuentas asociadas a ella (evaluación, combine, fondeada). Detalles en la [guía de conexión de bróker](./broker-connection#topstepx).

## Usar una estrategia en varias cuentas fondeadas {#running-one-strategy-across-multiple-funded-accounts}

Esto es [copy trading](./copy-trading), y es el flujo de trabajo central del trader con cuentas fondeadas:

1. Conecta cada cuenta fondeada o de evaluación
2. Activa la misma estrategia en cada una, con un tamaño de posición por cuenta
3. Una señal se ejecuta en todas: primero la líder, y las seguidoras en lotes dentro de 100 ms

Aquí importa el tamaño por cuenta: una evaluación con un trailing drawdown de $2,000 y una cuenta fondeada con un límite de $4,500 no deberían operar el mismo tamaño. Define la cantidad de cada cuenta respetando *sus* parámetros de riesgo.

Builder incluye copy trading dentro de sus 3 cuentas reales (una líder copiando a dos seguidoras). Para más cuentas, Pro cubre 3 grupos y 10 seguidoras en hasta 10 cuentas; Elite, 25 cuentas.

## Consejos prácticos {#practical-advice}

- **Ensaya primero el ciclo completo en paper.** Un webhook que falla no cuesta nada en una [cuenta paper](./paper-trading), pero en una cuenta real te cuesta la tarifa de una evaluación.
- **Respeta el límite de pérdida diaria en tu estrategia, no solo en tu cabeza.** Incluye salidas y una hora de cierre de posiciones en la automatización (consulta los [comentarios de salida](./webhook-setup#exit-comment-types)) para que un día descontrolado no rompa el límite de tu firma mientras estás lejos de la pantalla.
- **Observa las primeras sesiones en vivo.** La automatización elimina el trabajo de ejecución, no la supervisión.
- **Muchas firmas tienen reglas de consistencia** (porcentaje máximo de la ganancia en un solo día, mínimo de días operados). Tenlas en cuenta al decidir qué tan agresivo es el tamaño de tu estrategia.

## Costos {#costs}

En Atomik no hay cargos por cuenta: un plan Builder a $49/mes cubre 3 cuentas reales y un plan Pro a $129/mes hasta 10, y esa es la diferencia práctica entre Atomik y las herramientas que cobran por cuenta cuando acumulas evaluaciones. Consulta [Suscripción y precios](./subscription-pricing).

## Próximos pasos {#next-steps}

- [Conexión de bróker](./broker-connection): el flujo OAuth de Tradovate en detalle
- [Copy trading](./copy-trading): la mecánica de ejecución líder/seguidor
- [Configuración de webhooks](./webhook-setup): payloads, salidas y límites por señal
