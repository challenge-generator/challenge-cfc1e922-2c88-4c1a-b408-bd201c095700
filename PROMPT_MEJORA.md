# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `src/app/core/domain/domain-entity.ts` — La pieza p1 (Abstracción y encapsulamiento en entidades de dominio, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/app/core/services/user.service.ts` — La pieza p3 (Herencia y polimorfismo en servicios de dominio, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/app/infrastructure/repositories/user.repository.ts` — La pieza p4 (Implementación concreta de repositorios y mapeo de errores, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/app/presentation/controllers/user.controller.ts` — La pieza p5 (Encapsulamiento y aislamiento de dependencias en controladores, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/app/infrastructure/adapters/database.client.ts` — absorbida: fuga de la pieza p1

## Herramientas

- **TypeScript**: Tecnologia pedida para este reto: forma parte del stack con el que se resuelve el ejercicio.

## Como saber que terminaste

```bash
npm install --no-audit --no-fund && npm run build
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Movil, Especialidad Desarrollador, Tecnología Ionic, Advanced L2

### Brecha de conocimiento
Examina las principales características de la POO (herencia, cohesión, abstracción, polimorfismo, acoplamiento y encapsulamiento) y las aplica para mejorar la calidad general del código. Profundizar en el entendimiento práctico las características fundamentales de la orientación a objetos y sus casos particulares de aplicación ante situaciones de modelado real del negocio

### Reto
- Tema: Técnicas de programación orientada a objetos
- Seniority: advanced-l2
- Tipo: practical
- Título: Mejora de la calidad del código mediante la aplicación de POO
- Tiempo estimado: 8 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Análisis del sistema actual — objetivo: Identificar áreas de mejora en el código existente utilizando principios de POO — entregable (NO resolver): Documento que detalla las áreas de mejora identificadas y las propuestas de cambios utilizando principios de POO.
- Fase 2: Implementación de mejoras utilizando POO — objetivo: Aplicar herencia, abstracción y encapsulamiento en el código — entregable (NO resolver): Implementación de las piezas de código diseñadas en la fase f1, aplicando herencia, abstracción y encapsulamiento
- Fase 3: Evaluación y ajustes finales — objetivo: Evaluar el código refactorizado y realizar ajustes necesarios — entregable (NO resolver): Código final refactorizado, documentado y con pruebas unitarias que validan las mejoras aplicadas

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: package.json ===
{
  "name": "reto-angular",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "ng": "ng",
    "build": "ng build"
  },
  "dependencies": {
    "@angular/animations": "19.2.25",
    "@angular/common": "19.2.25",
    "@angular/compiler": "19.2.25",
    "@angular/core": "19.2.25",
    "@angular/forms": "19.2.25",
    "@angular/platform-browser": "19.2.25",
    "@angular/platform-browser-dynamic": "19.2.25",
    "@angular/router": "19.2.25",
    "@capacitor/cli": "8.6.3",
    "rxjs": "7.8.2",
    "tslib": "2.9.1",
    "zone.js": "0.15.1"
  },
  "devDependencies": {
    "@angular-devkit/build-angular": "19.2.27",
    "@angular/cli": "19.2.27",
    "@angular/compiler-cli": "19.2.25",
    "typescript": "5.7.3"
  }
}

// === ARCHIVO: angular.json ===
{
  "$schema": "./node_modules/@angular/cli/lib/config/schema.json",
  "version": 1,
  "cli": {
    "analytics": false
  },
  "newProjectRoot": "projects",
  "projects": {
    "reto": {
      "projectType": "application",
      "root": "",
      "sourceRoot": "src",
      "prefix": "app",
      "architect": {
        "build": {
          "builder": "@angular-devkit/build-angular:application",
          "options": {
            "outputPath": "dist/reto",
            "index": "src/index.html",
            "browser": "src/main.ts",
            "polyfills": [
              "zone.js"
            ],
            "tsConfig": "tsconfig.app.json",
            "assets": [],
            "styles": [
              "src/styles.css"
            ]
          },
          "configurations": {
            "production": {
              "budgets": [
                {
                  "type": "initial",
                  "maximumWarning": "1MB",
                  "maximumError": "2MB"
                },
                {
                  "type": "anyComponentStyle",
                  "maximumWarning": "16kB",
                  "maximumError": "32kB"
                }
              ],
              "outputHashing": "all"
            }
          },
          "defaultConfiguration": "production"
        }
      }
    }
  }
}

// === ARCHIVO: tsconfig.json ===
{
  "compileOnSave": false,
  "compilerOptions": {
    "outDir": "./dist/out-tsc",
    "strict": true,
    "strictPropertyInitialization": false,
    "noImplicitOverride": true,
    "noPropertyAccessFromIndexSignature": false,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "skipLibCheck": true,
    "isolatedModules": true,
    "esModuleInterop": true,
    "experimentalDecorators": true,
    "moduleResolution": "bundler",
    "importHelpers": true,
    "target": "ES2022",
    "module": "ES2022",
    "lib": [
      "ES2022",
      "dom"
    ]
  },
  "angularCompilerOptions": {
    "enableI18nLegacyMessageIdFormat": false,
    "strictInjectionParameters": true,
    "strictInputAccessModifiers": true,
    "strictTemplates": true
  }
}

// === ARCHIVO: tsconfig.app.json ===
{
  "extends": "./tsconfig.json",
  "compilerOptions": {
    "outDir": "./out-tsc/app",
    "types": []
  },
  "files": [
    "src/main.ts"
  ],
  "include": [
    "src/**/*.d.ts"
  ],
  "exclude": [
    "src/**/*.spec.ts",
    "src/**/*.test.ts"
  ]
}

// === ARCHIVO: src/index.html ===
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Reto</title>
  <base href="/">
  <meta name="viewport" content="width=device-width, initial-scale=1">
</head>
<body>
  <app-root></app-root>
</body>
</html>

// === ARCHIVO: src/styles.css ===
/* estilos globales */

// === ARCHIVO: src/main.ts ===
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

bootstrapApplication(AppComponent, appConfig).catch((err) => console.error(err));

// === ARCHIVO: src/app/core/ports/base-repository.ts ===
import { Observable } from 'rxjs';

/**
 * Interfaz base abstracta para operaciones CRUD en repositorios.
 * Aplica abstracción y herencia para definir contratos comunes.
 */
export abstract class BaseRepository<T, ID> {
  /**
   * Crea una nueva entidad en el repositorio.
   * @param entity Entidad a crear
   * @returns Observable con la entidad creada
   */
  abstract create(entity: T): Observable<T>;

  /**
   * Busca una entidad por su identificador.
   * @param id Identificador de la entidad
   * @returns Observable con la entidad encontrada o null si no existe
   */
  abstract findById(id: ID): Observable<T | null>;

  /**
   * Actualiza una entidad existente.
   * @param id Identificador de la entidad a actualizar
   * @param entity Datos actualizados de la entidad
   * @returns Observable con la entidad actualizada
   */
  abstract update(id: ID, entity: T): Observable<T>;

  /**
   * Elimina una entidad por su identificador.
   * @param id Identificador de la entidad a eliminar
   * @returns Observable con un booleano indicando si la operación fue exitosa
   */
  abstract delete(id: ID): Observable<boolean>;

  /**
   * Busca todas las entidades del repositorio.
   * @returns Observable con un array de entidades
   */
  abstract findAll(): Observable<T[]>;

  /**
   * Verifica si existe una entidad con el identificador dado.
   * @param id Identificador a verificar
   * @returns Observable con un booleano indicando si existe
   */
  abstract existsById(id: ID): Observable<boolean>;
}

// === ARCHIVO: src/app/shared/models/user.model.ts ===
import { DomainEntity } from '../../core/domain/domain-entity';

/**
 * Modelo de dominio para la entidad User.
 * Aplica encapsulamiento y abstracción de propiedades.
 */
export class User extends DomainEntity<string> {
  private _username: string;
  private _email: string;
  private _password: string;
  private _firstName: string;
  private _lastName: string;
  private _isActive: boolean;
  private _createdAt: Date;
  private _updatedAt: Date;

  constructor(
    id: string,
    username: string,
    email: string,
    password: string,
    firstName: string,
    lastName: string,
    isActive: boolean = true,
    createdAt: Date = new Date(),
    updatedAt: Date = new Date()
  ) {
    super(id);
    this._username = username;
    this._email = email;
    this._password = password;
    this._firstName = firstName;
    this._lastName = lastName;
    this._isActive = isActive;
    this._createdAt = createdAt;
    this._updatedAt = updatedAt;
  }

  /**
   * Valida que el usuario cumpla con las reglas de negocio.
   * @returns true si el usuario es válido
   */
  validate(): boolean {
    if (!this._username || this._username.trim().length < 3) {
      return false;
    }
    if (!this._email || !this._email.includes('@')) {
      return false;
    }
    if (!this._firstName || this._firstName.trim().length === 0) {
      return false;
    }
    if (!this._lastName || this._lastName.trim().length === 0) {
      return false;
    }
    if (!this._password || this._password.length < 6) {
      return false;
    }
    return true;
  }

  // Getters
  get username(): string {
    return this._username;
  }

  get email(): string {
    return this._email;
  }

  get firstName(): string {
    return this._firstName;
  }

  get lastName(): string {
    return this._lastName;
  }

  get isActive(): boolean {
    return this._isActive;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  // Setters con validación básica
  set username(value: string) {
    if (!value || value.trim().length < 3) {
      throw new Error('Username must be at least 3 characters long');
    }
    this._username = value;
    this._updatedAt = new Date();
  }

  set email(value: string) {
    if (!value || !value.includes('@')) {
      throw new Error('Invalid email format');
    }
    this._email = value;
    this._updatedAt = new Date();
  }

  set firstName(value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error('First name cannot be empty');
    }
    this._firstName = value;
    this._updatedAt = new Date();
  }

  set lastName(value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error('Last name cannot be empty');
    }
    this._lastName = value;
    this._updatedAt = new Date();
  }

  set isActive(value: boolean) {
    this._isActive = value;
    this._updatedAt = new Date();
  }

  /**
   * Actualiza la contraseña del usuario.
   * @param oldPassword Contraseña actual para verificación
   * @param newPassword Nueva contraseña
   * @throws Error si la contraseña actual no coincide
   */
  updatePassword(oldPassword: string, newPassword: string): void {
    if (this._password !== oldPassword) {
      throw new Error('Current password is incorrect');
    }
    if (!newPassword || newPassword.length < 8) {
      throw new Error('Password must be at least 8 characters long');
    }
    this._password = newPassword;
    this._updatedAt = new Date();
  }

  /**
   * Obtiene el nombre completo del usuario.
   * @returns Nombre completo concatenado
   */
  getFullName(): string {
    return `${this._firstName} ${this._lastName}`;
  }

  /**
   * Convierte el usuario a un objeto plano para persistencia.
   * @returns Objeto con las propiedades del usuario
   */
  toPlainObject(): Record<string, unknown> {
    return {
      id: this.id,
      username: this._username,
      email: this._email,
      firstName: this._firstName,
      lastName: this._lastName,
      isActive: this._isActive,
      createdAt: this._createdAt,
      updatedAt: this._updatedAt
    };
  }

  /**
   * Crea una instancia de User desde un objeto plano.
   * @param plainObject Objeto plano con las propiedades del usuario
   * @returns Nueva instancia de User
   */
  static fromPlainObject(plainObject: Record<string, unknown>): User {
    return new User(
      plainObject['id'] as string,
      plainObject['username'] as string,
      plainObject['email'] as string,
      plainObject['password'] as string,
      plainObject['firstName'] as string,
      plainObject['lastName'] as string,
      plainObject['isActive'] as boolean,
      new Date(plainObject['createdAt'] as string),
      new Date(plainObject['updatedAt'] as string)
    );
  }
}

// === ARCHIVO: src/app/core/domain/domain-entity.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Observable } from 'rxjs';

/**
 * Clase abstracta base para todas las entidades de dominio.
 * Aplica los principios de abstracción y encapsulamiento.
 * @param T Tipo del identificador de la entidad
 */
export abstract class DomainEntity<T> {
  protected readonly id: T;

  /**
   * Constructor protegido para evitar instanciación directa.
   * Obliga a las clases derivadas a definir su propia lógica de validación.
   * @param id Identificador de la entidad
   */
  protected constructor(id: T) {
    if (id === null || id === undefined) {
      throw new Error('Entity ID cannot be null or undefined');
    }
    this.id = id;
  }

  /**
   * Método abstracto que debe ser implementado por las clases derivadas.
   * Define la lógica de validación específica de cada entidad.
   * @returns true si la entidad es válida, false en caso contrario
   */
  abstract validate(): boolean;

  /**
   * Obtiene el identificador de la entidad.
   * @returns El identificador de tipo T
   */
  getId(): T {
    return this.id;
  }

  /**
   * Verifica si la entidad tiene un identificador válido.
   * @returns true si el ID es válido, false en caso contrario
   */
  protected hasValidId(): boolean {
    throw new Error('TODO(reto): hasValidId');
  }

  /**
   * Compara dos entidades por su identificador.
   * @param other Otra entidad a comparar
   * @returns true si los identificadores son iguales
   */
  equals(other: DomainEntity<T>): boolean {
    throw new Error('TODO(reto): equals');
  }

  /**
   * Método abstracto para convertir la entidad a un objeto plano.
   * Las clases derivadas deben implementar su propia serialización.
   * @returns Objeto con las propiedades de la entidad
   */
  abstract toPlainObject(): Record<string, unknown>;
}

// === ARCHIVO: src/app/core/services/user.service.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { BaseRepository } from '../ports/base-repository';
import { User } from '../../shared/models/user.model';

/**
 * Servicio de dominio para operaciones CRUD de usuarios.
 * Aplica herencia de BaseRepository y polimorfismo para especializar el comportamiento.
 */
@Injectable({
  providedIn: 'root'
})
export class UserService extends BaseRepository<User, string> {
  
  constructor(private repository: BaseRepository<User, string>) {
    super();
  }

  /**
   * Guarda un usuario validado en el repositorio.
   * Aplica validación antes de delegar al repositorio.
   * @param user Usuario a guardar
   * @returns Observable con el usuario guardado
   */
  save(user: User): Observable<User> {
    throw new Error('TODO(reto): save');
  }

  /**
   * Busca un usuario por su identificador.
   * @param id Identificador del usuario
   * @returns Observable con el usuario encontrado o null
   */
  findById(id: string): Observable<User | null> {
    throw new Error('TODO(reto): findById');
  }

  /**
   * Implementación del método create de BaseRepository.
   * Delega en el repositorio inyectado.
   * @param entity Usuario a crear
   * @returns Observable con el usuario creado
   */
  create(entity: User): Observable<User> {
    throw new Error('TODO(reto): create');
  }

  /**
   * Implementación del método update de BaseRepository.
   * @param id Identificador del usuario
   * @param entity Datos actualizados
   * @returns Observable con el usuario actualizado
   */
  update(id: string, entity: User): Observable<User> {
    throw new Error('TODO(reto): update');
  }

  /**
   * Implementación del método delete de BaseRepository.
   * @param id Identificador del usuario
   * @returns Observable con resultado de la operación
   */
  delete(id: string): Observable<boolean> {
    throw new Error('TODO(reto): delete');
  }

  /**
   * Implementación del método findAll de BaseRepository.
   * @returns Observable con todos los usuarios
   */
  findAll(): Observable<User[]> {
    throw new Error('TODO(reto): findAll');
  }

  /**
   * Implementación del método existsById de BaseRepository.
   * @param id Identificador a verificar
   * @returns Observable con resultado de la verificación
   */
  existsById(id: string): Observable<boolean> {
    throw new Error('TODO(reto): existsById');
  }

  /**
   * Mapea errores del repositorio a errores de dominio.
   * @param error Error original del repositorio
   * @returns Error mapeado al dominio
   */
  private mapError(error: unknown): Error {
    throw new Error('TODO(reto): mapError');
  }
}

// === ARCHIVO: src/app/infrastructure/repositories/user.repository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { BaseRepository } from '../../core/ports/base-repository';
import { DatabaseClient } from '../adapters/database.client';
import { User } from '../../shared/models/user.model';

/**
 * Excepción personalizada para usuario duplicado.
 */
export class DuplicateUserException extends Error {
  constructor(message: string = 'User already exists') {
    super(message);
    this.name = 'DuplicateUserException';
  }
}

/**
 * Excepción personalizada para usuario no encontrado.
 */
export class UserNotFoundException extends Error {
  constructor(message: string = 'User not found') {
    super(message);
    this.name = 'UserNotFoundException';
  }
}

/**
 * Implementación concreta del repositorio de usuarios.
 * Maneja la persistencia y mapea errores específicos del dominio.
 */
@Injectable({
  providedIn: 'root'
})
export class UserRepository implements BaseRepository<User, string> {
  
  constructor(private databaseClient: DatabaseClient) {
    if (!databaseClient) {
      throw new Error('DatabaseClient is required for UserRepository');
    }
  }

  /**
   * Crea un nuevo usuario en la base de datos.
   * @param entity Usuario a crear
   * @returns Observable con el usuario creado
   */
  create(entity: User): Observable<User> {
    throw new Error('TODO(reto): create');
  }

  /**
   * Busca un usuario por su identificador.
   * @param id Identificador del usuario
   * @returns Observable con el usuario encontrado o null
   */
  findById(id: string): Observable<User | null> {
    throw new Error('TODO(reto): findById');
  }

  /**
   * Actualiza un usuario existente.
   * @param id Identificador del usuario
   * @param entity Datos actualizados
   * @returns Observable con el usuario actualizado
   */
  update(id: string, entity: User): Observable<User> {
    throw new Error('TODO(reto): update');
  }

  /**
   * Elimina un usuario por su identificador.
   * @param id Identificador del usuario
   * @returns Observable con resultado de la operación
   */
  delete(id: string): Observable<boolean> {
    throw new Error('TODO(reto): delete');
  }

  /**
   * Busca todos los usuarios.
   * @returns Observable con array de usuarios
   */
  findAll(): Observable<User[]> {
    throw new Error('TODO(reto): findAll');
  }

  /**
   * Verifica si existe un usuario con el identificador dado.
   * @param id Identificador a verificar
   * @returns Observable con resultado de la verificación
   */
  existsById(id: string): Observable<boolean> {
    throw new Error('TODO(reto): existsById');
  }

  /**
   * Determina si el error es de tipo duplicado.
   * @param error Error a verificar
   * @returns true si es un error de duplicado
   */
  private isDuplicateError(error: unknown): boolean {
    throw new Error('TODO(reto): isDuplicateError');
  }

  /**
   * Determina si el error es de tipo no encontrado.
   * @param error Error a verificar
   * @returns true si es un error de no encontrado
   */
  private isNotFoundError(error: unknown): boolean {
    throw new Error('TODO(reto): isNotFoundError');
  }
}

// === ARCHIVO: src/app/presentation/controllers/user.controller.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { BaseRepository } from '../../core/ports/base-repository';
import { User } from '../../shared/models/user.model';
import { CreateUserRequest } from '../../shared/models/create-user-request.model';
import { UserResponse } from '../../shared/models/user-response.model';

/**
 * Interfaz para respuestas HTTP del controlador.
 */
export interface HttpResponse<T> {
  status: number;
  data: T | null;
  error?: string;
}

/**
 * Controlador para exponer endpoints de usuarios.
 * Aplica encapsulamiento y aislamiento de dependencias mediante inyección de BaseRepository.
 */
@Injectable({
  providedIn: 'root'
})
export class UserController {
  
  constructor(private userService: BaseRepository<User, string>) {
    if (!userService) {
      throw new Error('UserService (BaseRepository) is required');
    }
  }

  /**
   * Crea un nuevo usuario a partir de una solicitud de creación.
   * @param req Solicitud de creación de usuario
   * @returns Observable con la respuesta del usuario creado
   */
  createUser(req: CreateUserRequest): Observable<HttpResponse<UserResponse>> {
    throw new Error('TODO(reto): createUser');
  }

  /**
   * Obtiene un usuario por su identificador.
   * @param id Identificador del usuario
   * @returns Observable con la respuesta del usuario
   */
  getUser(id: string): Observable<HttpResponse<UserResponse>> {
    throw new Error('TODO(reto): getUser');
  }

  /**
   * Valida una solicitud de creación de usuario.
   * @param req Solicitud a validar
   * @returns Mensaje de error si la validación falla, null si es válida
   */
  private validateCreateRequest(req: CreateUserRequest): string | null {
    throw new Error('TODO(reto): validateCreateRequest');
  }

  /**
   * Mapea una solicitud de creación a una entidad User.
   * @param req Solicitud de creación
   * @returns Nueva instancia de User
   */
  private mapRequestToUser(req: CreateUserRequest): User {
    throw new Error('TODO(reto): mapRequestToUser');
  }

  /**
   * Mapea una entidad User a una respuesta.
   * @param user Entidad User
   * @returns UserResponse
   */
  private mapUserToResponse(user: User): UserResponse {
    throw new Error('TODO(reto): mapUserToResponse');
  }

  /**
   * Mapea errores del servicio a respuestas HTTP.
   * @param error Error del servicio
   * @returns Respuesta HTTP con código de estado apropiado
   */
  private mapServiceError(error: unknown): HttpResponse<UserResponse> {
    throw new Error('TODO(reto): mapServiceError');
  }

  /**
   * Genera un identificador único para nuevos usuarios.
   * @returns Identificador único
   */
  private generateId(): string {
    throw new Error('TODO(reto): generateId');
  }
}

// === ARCHIVO: src/app/shared/models/create-user-request.model.ts ===
/**
 * Modelo de solicitud para la creación de usuarios.
 * Representa los datos que el cliente envía al endpoint de creación.
 */
export interface CreateUserRequest {
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

// === ARCHIVO: src/app/shared/models/user-response.model.ts ===
/**
 * Modelo de respuesta para datos de usuario.
 * Representa los datos que se devuelven al cliente tras operaciones exitosas.
 */
export interface UserResponse {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// === ARCHIVO: src/app/infrastructure/adapters/database.client.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';

/**
 * Cliente de base de datos para operaciones de persistencia.
 * Simula un almacenamiento persistente con operaciones CRUD básicas.
 */
export class DatabaseClient {
  private storage: Map<string, Record<string, unknown>> = new Map();

  /**
   * Inserta un nuevo registro en la base de datos.
   * @param collection Nombre de la colección/tabla
   * @param data Datos a insertar
   * @returns Observable con los datos insertados
   */
  insert(collection: string, data: Record<string, unknown>): Observable<Record<string, unknown>> {
    throw new Error('TODO(reto): insert');
  }

  /**
   * Actualiza un registro existente en la base de datos.
   * @param collection Nombre de la colección/tabla
   * @param id Identificador del registro
   * @param data Datos a actualizar
   * @returns Observable con los datos actualizados
   */
  update(collection: string, id: string, data: Record<string, unknown>): Observable<Record<string, unknown>> {
    const key = `${collection}:${id}`;
    
    if (!this.storage.has(key)) {
      return throwError(() => new Error(`Record not found in collection ${collection}`));
    }
    
    const updated = { ...this.storage.get(key), ...data };
    this.storage.set(key, updated);
    return of(updated).pipe(delay(50));
  }

  /**
   * Elimina un registro de la base de datos.
   * @param collection Nombre de la colección/tabla
   * @param id Identificador del registro
   * @returns Observable con true si se eliminó correctamente
   */
  delete(collection: string, id: string): Observable<boolean> {
    const key = `${collection}:${id}`;
    const existed = this.storage.has(key);
    this.storage.delete(key);
    return of(existed).pipe(delay(50));
  }

  /**
   * Recupera todos los registros de una colección.
   * @param collection Nombre de la colección/tabla
   * @returns Observable con array de registros
   */
  findAll(collection: string): Observable<Record<string, unknown>[]> {
    const results: Record<string, unknown>[] = [];
    const prefix = `${collection}:`;
    
    this.storage.forEach((value, key) => {
      if (key.startsWith(prefix)) {
        results.push({ ...value });
      }
    });
    
    return of(results).pipe(delay(50));
  }

  /**
   * Verifica si existe un registro con el identificador dado.
   * @param collection Nombre de la colección/tabla
   * @param id Identificador a verificar
   * @returns Observable con true si existe
   */
  existsById(collection: string, id: string): Observable<boolean> {
    const key = `${collection}:${id}`;
    return of(this.storage.has(key)).pipe(delay(50));
  }

  /**
   * Limpia todos los datos de la base de datos (útil para testing).
   */
  clear(): void {
    this.storage.clear();
  }
}

// === ARCHIVO: src/app/ionic.config.json ===
{
  "name": "reto-angular",
  "integrations": {
    "capacitor": {}
  },
  "type": "angular"
}

// === ARCHIVO: src/app/capacitor.config.ts ===
import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.banco.reto',
  appName: 'Reto Banco',
  webDir: 'dist/reto/browser',
  server: {
    androidScheme: 'https',
    cleartext: false,
    hostname: 'localhost'
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 3000,
      launchAutoHide: true,
      backgroundColor: '#ffffff',
      androidSplashResourceName: 'splash',
      androidScaleType: 'CENTER_CROP',
      showSpinner: true,
      spinnerColor: '#999999',
      splashFullScreen: true,
      splashImmersive: true
    },
    StatusBar: {
      style: 'LIGHT',
      backgroundColor: '#3871c2',
      overlaysWebView: true
    },
    Keyboard: {
      resize: 'body',
      scroll: true,
      hideFormAccessoryBar: true
    },
    LocalNotifications: {
      smallIcon: 'ic_launcher',
      iconColor: '#3871c2',
      sound: 'default'
    },
    BiometricAuth: {
      reason: 'Autenticación requerida para acceder a la aplicación',
      subtitle: 'Usa tu huella digital o Face ID',
      cancelButtonTitle: 'Cancelar',
      fallbackTitle: 'Usar contraseña'
    }
  },
  android: {
    buildToolsVersion: '34.0.0',
    minSdkVersion: 23,
    targetSdkVersion: 34,
    compileSdkVersion: 34,
    useAndroidX: true,
    allowMixedContent: true,
    webContentsDebuggingEnabled: false,
    gradleVersion: '8.4',
    kotlin: {
      version: '1.9.22'
    },
    signingConfig: {
      store: undefined,
      storePassword: undefined,
      alias: undefined,
      aliasPassword: undefined
    },
    variables: {
      androidMinSdkVersion: 23,
      androidTargetSdkVersion: 34,
      androidCompileSdkVersion: 34
    }
  },
  ios: {
    minVersion: '13.0',
    cordovaSwiftVersion: '5.0',
    minXcodeVersion: '15.0',
    cordovaPlugins: [],
    xcodeBuildConfig: {
      developmentTeam: undefined,
      codeSignIdentity: 'Apple Development',
      provisioningProfile: undefined
    },
    scheme: {
      environment: 'development'
    }
  },
  cordova: {
    preferences: {
      ScrollEnabled: 'false',
      Orientation: 'portrait',
      'android-minSdkVersion': '23',
      'android-targetSdkVersion': '34'
    }
  },
  logger: {
    level: 'error',
    maxLogSize: 10485760,
    maxFiles: 5
  },
  experimental: {
    legacyBranding: false,
    animate: true
  }
};

export default config;

// === ARCHIVO: src/app/app.module.ts ===
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { UserService } from './core/services/user.service';
import { UserRepository } from './infrastructure/repositories/user.repository';
import { UserController } from './presentation/controllers/user.controller';
import { DatabaseClient } from './infrastructure/adapters/database.client';

@NgModule({
  imports: [
    CommonModule,
    HttpClientModule
  ],
  providers: [
    DatabaseClient,
    UserRepository,
    UserService,
    UserController
  ]
})
export class AppModule {}

// === ARCHIVO: src/app/app.config.ts ===
import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    provideRouter([])
  ]
};

// === ARCHIVO: src/app/app.component.ts ===
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from './core/services/user.service';
import { User } from './shared/models/user.model';
import { CreateUserRequest } from './shared/models/create-user-request.model';
import { UserResponse } from './shared/models/user-response.model';
import { UserController, HttpResponse } from './presentation/controllers/user.controller';
import { DatabaseClient } from './infrastructure/adapters/database.client';
import { UserRepository } from './infrastructure/repositories/user.repository';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="app-container">
      <header class="app-header">
        <h1>Banco App - Gestión de Cuentas</h1>
        <nav class="app-nav">
          <button (click)="showUsers = true" [class.active]="showUsers">Usuarios</button>
          <button (click)="showUsers = false" [class.active]="!showUsers">Cuentas</button>
        </nav>
      </header>
      
      <main class="app-content">
        <section *ngIf="showUsers" class="users-section">
          <h2>Gestión de Usuarios</h2>
          
          <div class="user-form" *ngIf="showCreateForm">
            <h3>Crear Nuevo Usuario</h3>
            <form (ngSubmit)="onCreateUser()">
              <div class="form-group">
                <label for="username">Usuario:</label>
                <input type="text" id="username" [(ngModel)]="newUser.username" name="username" required>
              </div>
              <div class="form-group">
                <label for="email">Email:</label>
                <input type="email" id="email" [(ngModel)]="newUser.email" name="email" required>
              </div>
              <div class="form-group">
                <label for="password">Contraseña:</label>
                <input type="password" id="password" [(ngModel)]="newUser.password" name="password" required>
              </div>
              <div class="form-group">
                <label for="firstName">Nombre:</label>
                <input type="text" id="firstName" [(ngModel)]="newUser.firstName" name="firstName" required>
              </div>
              <div class="form-group">
                <label for="lastName">Apellido:</label>
                <input type="text" id="lastName" [(ngModel)]="newUser.lastName" name="lastName" required>
              </div>
              <div class="form-actions">
                <button type="submit" class="btn-primary">Crear</button>
                <button type="button" (click)="showCreateForm = false" class="btn-secondary">Cancelar</button>
              </div>
            </form>
          </div>
          
          <div class="users-list">
            <div class="list-header">
              <h3>Usuarios Registrados</h3>
              <button (click)="showCreateForm = true" class="btn-primary">+ Nuevo Usuario</button>
            </div>
            
            <div *ngIf="loading" class="loading">Cargando usuarios...</div>
            <div *ngIf="errorMessage" class="error-message">{{ errorMessage }}</div>
            
            <table *ngIf="!loading && users.length > 0" class="users-table">
              <thead>
                <tr>
                  <th>Usuario</th>
                  <th>Email</th>
                  <th>Nombre Completo</th>
                  <th>Estado</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let user of users">
                  <td>{{ user.username }}</td>
                  <td>{{ user.email }}</td>
                  <td>{{ user.getFullName() }}</td>
                  <td>
                    <span class="status-badge" [class.active]="user.isActive" [class.inactive]="!user.isActive">
                      {{ user.isActive ? 'Activo' : 'Inactivo' }}
                    </span>
                  </td>
                  <td class="actions">
                    <button (click)="viewUser(user)" class="btn-icon">Ver</button>
                    <button (click)="deleteUser(user)" class="btn-icon btn-danger">Eliminar</button>
                  </td>
                </tr>
              </tbody>
            </table>
            
            <div *ngIf="!loading && users.length === 0" class="empty-state">
              No hay usuarios registrados. Crea el primer usuario.
            </div>
          </div>
        </section>
        
        <section *ngIf="!showUsers" class="accounts-section">
          <h2>Gestión de Cuentas</h2>
          <div class="placeholder-content">
            <p>Selecciona una cuenta para ver los detalles</p>
            <div class="account-cards">
              <div class="account-card">
                <div class="account-type">Cuenta Corriente</div>
                <div class="account-balance">$ 0.00</div>
              </div>
              <div class="account-card">
                <div class="account-type">Cuenta de Ahorros</div>
                <div class="account-balance">$ 0.00</div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <footer class="app-footer">
        <p>&copy; 2024 Banco App - Sistema de Gestión</p>
      </footer>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
    }
    
    .app-header {
      background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
      color: white;
      padding: 1.5rem 2rem;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    }
    
    .app-header h1 {
      margin: 0 0 1rem 0;
      font-size: 1.75rem;
      font-weight: 600;
    }
    
    .app-nav {
      display: flex;
      gap: 0.5rem;
    }
    
    .app-nav button {
      background: rgba(255, 255, 255, 0.15);
      border: 1px solid rgba(255, 255, 255, 0.3);
      color: white;
      padding: 0.625rem 1.25rem;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.2s ease;
      font-weight: 500;
    }
    
    .app-nav button:hover {
      background: rgba(255, 255, 255, 0.25);
    }
    
    .app-nav button.active {
      background: white;
      color: #1e3c72;
    }
    
    .app-content {
      flex: 1;
      padding: 2rem;
      background-color: #f5f7fa;
    }
    
    .users-section h2, .accounts-section h2 {
      color: #1e3c72;
      margin: 0 0 1.5rem 0;
      font-size: 1.5rem;
    }
    
    .user-form {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
      margin-bottom: 2rem;
    }
    
    .user-form h3 {
      margin: 0 0 1rem 0;
      color: #333;
    }
    
    .form-group {
      margin-bottom: 1rem;
    }
    
    .form-group label {
      display: block;
      margin-bottom: 0.375rem;
      color: #555;
      font-weight: 500;
    }
    
    .form-group input {
      width: 100%;
      padding: 0.625rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
      box-sizing: border-box;
    }
    
    .form-group input:focus {
      outline: none;
      border-color: #2a5298;
      box-shadow: 0 0 0 3px rgba(42, 82, 152, 0.1);
    }
    
    .form-actions {
      display: flex;
      gap: 0.75rem;
      margin-top: 1.25rem;
    }
    
    .btn-primary {
      background: #2a5298;
      color: white;
      border: none;
      padding: 0.625rem 1.25rem;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 500;
      transition: background 0.2s ease;
    }
    
    .btn-primary:hover {
      background: #1e3c72;
    }
    
    .btn-secondary {
      background: #6c757d;
      color: white;
      border: none;
      padding: 0.625rem 1.25rem;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 500;
      transition: background 0.2s ease;
    }
    
    .btn-secondary:hover {
      background: #5a6268;
    }
    
    .list-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }
    
    .list-header h3 {
      margin: 0;
      color: #333;
    }
    
    .loading {
      text-align: center;
      padding: 2rem;
      color: #666;
    }
    
    .error-message {
      background: #f8d7da;
      color: #721c24;
      padding: 0.75rem;
      border-radius: 4px;
      margin-bottom: 1rem;
      border: 1px solid #f5c6cb;
    }
    
    .users-table {
      width: 100%;
      background: white;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    }
    
    .users-table thead {
      background: #f8f9fa;
    }
    
    .users-table th {
      padding: 1rem;
      text-align: left;
      font-weight: 600;
      color: #495057;
      border-bottom: 2px solid #dee2e6;
    }
    
    .users-table td {
      padding: 1rem;
      border-bottom: 1px solid #dee2e6;
    }
    
    .users-table tbody tr:hover {
      background: #f8f9fa;
    }
    
    .status-badge {
      display: inline-block;
      padding: 0.25rem 0.75rem;
      border-radius: 12px;
      font-size: 0.875rem;
      font-weight: 500;
    }
    
    .status-badge.active {
      background: #d4edda;
      color: #155724;
    }
    
    .status-badge.inactive {
      background: #f8d7da;
      color: #721c24;
    }
    
    .actions {
      display: flex;
      gap: 0.5rem;
    }
    
    .btn-icon {
      background: #e9ecef;
      border: none;
      padding: 0.375rem 0.75rem;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.875rem;
      transition: background 0.2s ease;
    }
    
    .btn-icon:hover {
      background: #dee2e6;
    }
    
    .btn-icon.btn-danger {
      background: #f8d7da;
      color: #721c24;
    }
    
    .btn-icon.btn-danger:hover {
      background: #f5c6cb;
    }
    
    .empty-state {
      text-align: center;
      padding: 3rem;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
      color: #6c757d;
    }
    
    .placeholder-content {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    }
    
    .placeholder-content p {
      color: #6c757d;
      margin-bottom: 1.5rem;
    }
    
    .account-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
    }
    
    .account-card {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
    
    .account-type {
      font-size: 0.875rem;
      opacity: 0.9;
      margin-bottom: 0.5rem;
    }
    
    .account-balance {
      font-size: 1.75rem;
      font-weight: 600;
    }
    
    .app-footer {
      background: #333;
      color: white;
      text-align: center;
      padding: 1rem;
      font-size: 0.875rem;
    }
  `]
})
export class AppComponent implements OnInit {
  showUsers = true;
  showCreateForm = false;
  loading = false;
  errorMessage = '';
  users: User[] = [];
  
  newUser: CreateUserRequest = {
    username: '',
    email: '',
    password: '',
    firstName: '',
    lastName: ''
  };

  private userController: UserController;

  constructor(private userService: UserService) {
    const databaseClient = new DatabaseClient();
    const userRepository = new UserRepository(databaseClient);
    this.userController = new UserController(userRepository);
  }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.errorMessage = '';
    
    this.userService.findAll().subscribe({
      next: (users) => {
        this.users = users;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Error al cargar usuarios: ' + err.message;
        this.loading = false;
      }
    });
  }

  onCreateUser(): void {
    if (!this.validateForm()) {
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.userController.createUser(this.newUser).subscribe({
      next: (response: HttpResponse<UserResponse>) => {
        if (response.status >= 200 && response.status < 300 && response.data) {
          const user = User.fromPlainObject({
            id: response.data.id,
            username: response.data.username,
            email: response.data.email,
            password: this.newUser.password,
            firstName: response.data.firstName,
            lastName: response.data.lastName,
            isActive: response.data.isActive,
            createdAt: response.data.createdAt,
            updatedAt: response.data.updatedAt
          });
          this.users = [...this.users, user];
          this.showCreateForm = false;
          this.resetForm();
        } else {
          this.errorMessage = response.error || 'Error al crear usuario';
        }
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Error al crear usuario: ' + err.message;
        this.loading = false;
      }
    });
  }

  viewUser(user: User): void {
    alert(`Usuario: ${user.getFullName()}\nEmail: ${user.email}\nEstado: ${user.isActive ? 'Activo' : 'Inactivo'}`);
  }

  deleteUser(user: User): void {
    if (!confirm(`¿Estás seguro de eliminar al usuario ${user.username}?`)) {
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    this.userService.delete(user.getId()).subscribe({
      next: (deleted) => {
        if (deleted) {
          this.users = this.users.filter(u => u.getId() !== user.getId());
        }
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Error al eliminar usuario: ' + err.message;
        this.loading = false;
      }
    });
  }

  private validateForm(): boolean {
    if (!this.newUser.username || !this.newUser.email || !this.newUser.password ||
        !this.newUser.firstName || !this.newUser.lastName) {
      this.errorMessage = 'Todos los campos son requeridos';
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.newUser.email)) {
      this.errorMessage = 'El email no es válido';
      return false;
    }

    if (this.newUser.password.length < 6) {
      this.errorMessage = 'La contraseña debe tener al menos 6 caracteres';
      return false;
    }

    return true;
  }

  private resetForm(): void {
    this.newUser = {
      username: '',
      email: '',
      password: '',
      firstName: '',
      lastName: ''
    };
  }
}
```
