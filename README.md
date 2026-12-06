# Mejora de la calidad del código mediante la aplicación de POO

En el contexto de la aplicación móvil de un banco, se requiere mejorar la calidad del código utilizando las principales características de la programación orientada a objetos (POO). El sistema actual gestiona cuentas bancarias y permite a los usuarios realizar transacciones. Los actores involucrados son el Cliente, el Sistema de Gestión de Cuentas y el Proveedor de Pagos Externo. El objetivo es aplicar herencia, cohesión, abstracción, polimorfismo, acoplamiento y encapsulamiento para mejorar la estructura y mantenibilidad del código.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Técnicas de programación orientada a objetos |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 8 horas |

## Stack

- **Lenguaje:** TypeScript
- **Framework:** Angular 19
- **Version:** Node 20

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y verificar que compila y arranca antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y compila ejecutando `npm install --no-audit --no-fund && npm run build` en la raíz del repositorio.
- Confirma que el comando termina sin errores: el proyecto arranca y sus pruebas corren.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** El proyecto compila/arranca sin errores con `npm install --no-audit --no-fund && npm run build`.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Análisis del sistema actual

**Objetivo:** Identificar áreas de mejora en el código existente utilizando principios de POO

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Revisar el código fuente del sistema de gestión de cuentas y transacciones.
- Identificar oportunidades para aplicar herencia y abstracción en las clases existentes.
- Documentar las áreas identificadas y proponer cambios.

**Entregable:** Documento que detalla las áreas de mejora identificadas y las propuestas de cambios utilizando principios de POO.

<details>
<summary>Pistas de conocimiento</summary>

- Considera cómo la herencia puede reducir la duplicación de código.
- Piensa en cómo la abstracción puede ocultar detalles de implementación innecesarios.

</details>

### Fase 2: Implementación de mejoras utilizando POO

**Objetivo:** Aplicar herencia, abstracción y encapsulamiento en el código

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Implementar la pieza `DomainEntity` en `core` con sus responsabilidades exclusivas de abstracción y encapsulamiento
- Implementar la pieza `BaseRepository` en `core` como abstracción para operaciones CRUD
- Implementar la pieza `UserService` en `core` aplicando herencia y polimorfismo sobre `BaseRepository`
- Asegurar que cada pieza cumpla con sus casos de aceptación definidos, incluyendo casos de error o borde

**Entregable:** Implementación de las piezas de código diseñadas en la fase f1, aplicando herencia, abstracción y encapsulamiento

<details>
<summary>Pistas de conocimiento</summary>

- Recuerda que la encapsulamiento protege los datos y la abstracción define interfaces claras.
- Utiliza TypeScript para implementar las mejoras.

</details>

### Fase 3: Evaluación y ajustes finales

**Objetivo:** Evaluar el código refactorizado y realizar ajustes necesarios

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Implementar la pieza `UserController` en `inbound-adapter` para exponer las operaciones de `UserService`
- Asegurar que `UserController` aísle correctamente las dependencias mediante inyección de puertos
- Validar que todas las piezas cumplan con sus casos de aceptación, incluyendo casos de error o borde
- Documentar las decisiones de diseño tomadas durante la refactorización

**Entregable:** Código final refactorizado, documentado y con pruebas unitarias que validan las mejoras aplicadas

<details>
<summary>Pistas de conocimiento</summary>

- Verifica que las nuevas clases y métodos cumplan con los principios de POO.
- Realiza pruebas unitarias para asegurar el funcionamiento correcto.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son los principios de POO y cómo se aplican en este reto?
- **paraQueSirve**: ¿Para qué sirven los principios de POO en la mejora de la calidad del código?
- **comoSeUsa**: ¿Cómo se utilizan los principios de POO en la implementación de mejoras en el código?
- **erroresComunes**: ¿Cuáles son los errores comunes al aplicar principios de POO y cómo se pueden evitar?
- **queDecisionesImplica**: ¿Qué decisiones implica la aplicación de principios de POO en la refactorización del código?

## Criterios de Evaluacion

- Identificación correcta de áreas de mejora en el código existente utilizando principios de POO.
- Implementación correcta de herencia, abstracción y encapsulamiento en el código refactorizado.
- Realización de pruebas unitarias para verificar el funcionamiento correcto de las nuevas clases y métodos.
- Evaluación y ajustes finales del código refactorizado para mejorar la cohesión y reducir el acoplamiento.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Análisis del sistema actual | Abstracción y encapsulamiento en entidades de dominio | `src/app/core/domain/domain-entity.ts:DomainEntity` | Se identifican al menos tres áreas de mejora en el código existente relacionadas con POO; Se proponen soluciones concretas para cada área de mejora utilizando herencia, abstracción, encapsulamiento o polimorfismo; Se diseñan las piezas de código que implementarán las mejoras, con sus responsabilidades exclusivas y colaboradores | — | — |
| f2 — Implementación de mejoras utilizando POO | Abstracción de operaciones CRUD y herencia | — | El código implementado aplica herencia, abstracción y encapsulamiento según lo diseñado; Cada pieza cumple con sus responsabilidades exclusivas y casos de aceptación; Las pruebas de aceptación pasan para todos los casos definidos | — | — |
| f2 — Implementación de mejoras utilizando POO | Herencia y polimorfismo en servicios de dominio | `src/app/core/services/user.service.ts:UserService` | El código implementado aplica herencia, abstracción y encapsulamiento según lo diseñado; Cada pieza cumple con sus responsabilidades exclusivas y casos de aceptación; Las pruebas de aceptación pasan para todos los casos definidos | — | — |
| f2 — Implementación de mejoras utilizando POO | Implementación concreta de repositorios y mapeo de errores | `src/app/infrastructure/repositories/user.repository.ts:UserRepository` | El código implementado aplica herencia, abstracción y encapsulamiento según lo diseñado; Cada pieza cumple con sus responsabilidades exclusivas y casos de aceptación; Las pruebas de aceptación pasan para todos los casos definidos | — | — |
| f3 — Evaluación y ajustes finales | Encapsulamiento y aislamiento de dependencias en controladores | `src/app/presentation/controllers/user.controller.ts:UserController` | El código final cumple con los principios de POO aplicados; Todas las pruebas de aceptación pasan, incluyendo casos de error o borde; El código está documentado y las decisiones de diseño son claras | — | — |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

## Restricciones del pedido

| Restriccion | Donde se cumple | Estado |
|-------------|-----------------|--------|
| Profundizar en el entendimiento práctico las características fundamentales de la orientación a objetos y sus casos particulares de aplicación ante situaciones de modelado real del negocio | `src/app/core/domain/domain-entity.ts:DomainEntity` | Verificada |

## Herramientas

- **TypeScript**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.

## Verificacion

El proyecto esta listo para trabajar cuando este comando corre sin errores:

```bash
npm install --no-audit --no-fund && npm run build
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
