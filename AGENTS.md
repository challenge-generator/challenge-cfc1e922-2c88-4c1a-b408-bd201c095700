# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Mejora de la calidad del código mediante la aplicación de POO**.

| | |
|---|---|
| Tema | Técnicas de programación orientada a objetos |
| Nivel | advanced-l2 |
| Chapter | Móvil |
| Especialidad | Ionic |
| Stack | TypeScript / Angular 19 |
| Patron arquitectonico | capas estándar (presentación, dominio, datos) con inyección de dependencias y separación de responsabilidades |
| Tiempo estimado | 8 horas |

## Herramientas

- **TypeScript**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.

## Receta del stack

Esqueleto obligatorio:

- `package.json, ionic.config.json y capacitor.config.ts en la raiz`
- `src/main.ts como bootstrap`
- `src/app con las rutas y paginas`
- `src/services con los clientes HTTP`
- `src/models del dominio`

Dependencias:

- @angular/animations 19.2.25
- @angular/common 19.2.25
- @angular/compiler 19.2.25
- @angular/core 19.2.25
- @angular/forms 19.2.25
- @angular/platform-browser 19.2.25
- @angular/platform-browser-dynamic 19.2.25
- @angular/router 19.2.25
- @capacitor/cli 8.6.3
- rxjs 7.8.2
- tslib 2.9.1
- zone.js 0.15.1
- @angular-devkit/build-angular 19.2.27
- @angular/cli 19.2.27
- @angular/compiler-cli 19.2.25
- typescript 5.7.3

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Corre `npm install --no-audit --no-fund && npm run build` y mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `npm install --no-audit --no-fund && npm run build` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Análisis del sistema actual**: Documento que detalla las áreas de mejora identificadas y las propuestas de cambios utilizando principios de POO.
- **Fase 2 — Implementación de mejoras utilizando POO**: Implementación de las piezas de código diseñadas en la fase f1, aplicando herencia, abstracción y encapsulamiento
- **Fase 3 — Evaluación y ajustes finales**: Código final refactorizado, documentado y con pruebas unitarias que validan las mejoras aplicadas

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `src/app/core/domain/domain-entity.ts` — La pieza p1 (Abstracción y encapsulamiento en entidades de dominio, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/app/core/services/user.service.ts` — La pieza p3 (Herencia y polimorfismo en servicios de dominio, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/app/infrastructure/repositories/user.repository.ts` — La pieza p4 (Implementación concreta de repositorios y mapeo de errores, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/app/presentation/controllers/user.controller.ts` — La pieza p5 (Encapsulamiento y aislamiento de dependencias en controladores, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/app/infrastructure/adapters/database.client.ts` — absorbida: fuga de la pieza p1

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Análisis del sistema actual | Abstracción y encapsulamiento en entidades de dominio | `src/app/core/domain/domain-entity.ts:DomainEntity` | Se identifican al menos tres áreas de mejora en el código existente relacionadas con POO; Se proponen soluciones concretas para cada área de mejora utilizando herencia, abstracción, encapsulamiento o polimorfismo; Se diseñan las piezas de código que implementarán las mejoras, con sus responsabilidades exclusivas y colaboradores | — | — |
| f2 — Implementación de mejoras utilizando POO | Abstracción de operaciones CRUD y herencia | — | El código implementado aplica herencia, abstracción y encapsulamiento según lo diseñado; Cada pieza cumple con sus responsabilidades exclusivas y casos de aceptación; Las pruebas de aceptación pasan para todos los casos definidos | — | — |
| f2 — Implementación de mejoras utilizando POO | Herencia y polimorfismo en servicios de dominio | `src/app/core/services/user.service.ts:UserService` | El código implementado aplica herencia, abstracción y encapsulamiento según lo diseñado; Cada pieza cumple con sus responsabilidades exclusivas y casos de aceptación; Las pruebas de aceptación pasan para todos los casos definidos | — | — |
| f2 — Implementación de mejoras utilizando POO | Implementación concreta de repositorios y mapeo de errores | `src/app/infrastructure/repositories/user.repository.ts:UserRepository` | El código implementado aplica herencia, abstracción y encapsulamiento según lo diseñado; Cada pieza cumple con sus responsabilidades exclusivas y casos de aceptación; Las pruebas de aceptación pasan para todos los casos definidos | — | — |
| f3 — Evaluación y ajustes finales | Encapsulamiento y aislamiento de dependencias en controladores | `src/app/presentation/controllers/user.controller.ts:UserController` | El código final cumple con los principios de POO aplicados; Todas las pruebas de aceptación pasan, incluyendo casos de error o borde; El código está documentado y las decisiones de diseño son claras | — | — |

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Restricciones del pedido

| Restriccion | Donde se cumple | Estado |
|-------------|-----------------|--------|
| Profundizar en el entendimiento práctico las características fundamentales de la orientación a objetos y sus casos particulares de aplicación ante situaciones de modelado real del negocio | `src/app/core/domain/domain-entity.ts:DomainEntity` | Verificada |

## Lo que falta y tenes que completar

No se detectaron huecos: estan los archivos declarados, el boilerplate del stack y ninguna referencia quedo colgando. Igual corre el comando de verificacion — que los archivos existan no garantiza que compilen.

### Presentes (21)

- `package.json`
- `angular.json`
- `tsconfig.json`
- `tsconfig.app.json`
- `src/index.html`
- `src/styles.css`
- `src/main.ts`
- `src/app/core/ports/base-repository.ts`
- `src/app/shared/models/user.model.ts`
- `src/app/core/domain/domain-entity.ts`
- `src/app/core/services/user.service.ts`
- `src/app/infrastructure/repositories/user.repository.ts`
- `src/app/presentation/controllers/user.controller.ts`
- `src/app/shared/models/create-user-request.model.ts`
- `src/app/shared/models/user-response.model.ts`
- `src/app/infrastructure/adapters/database.client.ts`
- `src/app/ionic.config.json`
- `src/app/capacitor.config.ts`
- `src/app/app.module.ts`
- `src/app/app.config.ts`
- `src/app/app.component.ts`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `src/app/core/domain` (presente)
- `src/app/core/ports` (presente)
- `src/app/core/services` (presente)
- `src/app/infrastructure/repositories` (presente)
- `src/app/infrastructure/adapters` (presente)
- `src/app/presentation/controllers` (presente)
- `src/app/shared/models` (presente)

## Verificacion

```bash
npm install --no-audit --no-fund && npm run build
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- El patron es **capas estándar (presentación, dominio, datos) con inyección de dependencias y separación de responsabilidades**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Movil, Especialidad Desarrollador, Tecnología Ionic, Advanced L2
- Brecha que el reto ataca: Examina las principales características de la POO (herencia, cohesión, abstracción, polimorfismo, acoplamiento y encapsulamiento) y las aplica para mejorar la calidad general del código. Profundizar en el entendimiento práctico las características fundamentales de la orientación a objetos y sus casos particulares de aplicación ante situaciones de modelado real del negocio

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
