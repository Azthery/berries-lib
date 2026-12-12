# Berries

Showcase y documentación de la biblioteca Berries, desarrollado con Angular 20.3.9.

## Requisitos

- Node.js compatible con Angular 20 (por ejemplo, 20.19.x, 22.12.x o 24.x).
- npm, incluido con Node.js.
- Git para clonar el repositorio.

Comprueba que Node.js y npm estén disponibles:

```bash
node --version
npm --version
```

Consulta las [versiones de Node.js compatibles con Angular](https://angular.dev/reference/versions).

## Instalación rápida

### Windows

1. Instala Node.js desde [nodejs.org](https://nodejs.org/) y Git desde [git-scm.com](https://git-scm.com/), si aún no los tienes.
2. Abre PowerShell y ejecuta:

```powershell
npm install -g @angular/cli@20.3.9
git clone https://github.com/Azthery/berries-lib.git
cd berries-lib
npm ci
```

### Linux

1. Instala una versión compatible de Node.js y Git usando el gestor de paquetes de tu distribución, o instala Node.js desde [nodejs.org](https://nodejs.org/).
2. Abre una terminal y ejecuta:

```bash
npm install -g @angular/cli@20.3.9
git clone https://github.com/Azthery/berries-lib.git
cd berries-lib
npm ci
```

Si tu sistema no permite instalaciones globales de npm, puedes omitir la instalación global de Angular CLI: los comandos del proyecto usan la versión local instalada por `npm ci`.

## Ejecutar y visualizar el showcase

Desde la carpeta del proyecto, inicia el servidor de desarrollo:

```bash
npm start
```

Abre [http://localhost:4200](http://localhost:4200). La página inicial redirige a la guía de instalación; desde el menú puedes explorar los colores, utilidades y componentes disponibles. El servidor recarga la aplicación cuando cambian los archivos fuente.

## Compilar y desplegar

Genera la compilación optimizada para producción:

```bash
npm run build
```

La aplicación se genera en `dist/berries`, incluyendo el servidor SSR en `dist/berries/server/server.mjs`. Para probar localmente la compilación o ejecutar el showcase en un servidor Node.js:

```bash
npm run serve:ssr:berries
```

Abre [http://localhost:4000](http://localhost:4000). En producción, despliega el contenido generado junto con un entorno Node.js compatible y ejecuta el servidor SSR con `npm run serve:ssr:berries` (o directamente con `node dist/berries/server/server.mjs`). El servidor escucha en el puerto `4000` por defecto y acepta la variable de entorno `PORT` para configurar otro puerto.

## Pruebas

Ejecuta las pruebas unitarias con:

```bash
npm test
```

## Biblioteca `berries-lib`

Este workspace también incluye una biblioteca Angular:

- Ubicación: `projects/berries-lib`
- API pública: `projects/berries-lib/src/public-api.ts`
- Salida de compilación: `dist/berries-lib`

### Compilar la biblioteca

```bash
npm run build:lib
```

### Usar la biblioteca dentro de la aplicación

1. Compila la biblioteca al menos una vez.
2. Importa y usa su componente standalone:

```ts
// src/app/app.ts
import { BerriesLib } from 'berries-lib';

@Component({
  imports: [BerriesLib],
})
export class App {}
```

```html
<!-- src/app/app.html -->
<lib-berries-lib></lib-berries-lib>
```

### Generar elementos de la biblioteca

Indica `--project=berries-lib` al generar componentes o servicios:

```bash
npx ng generate component hello --project=berries-lib --export
npx ng generate service api --project=berries-lib
```

La opción `--export` añade el componente a la API pública de la biblioteca.

### Publicar la biblioteca (opcional)

Después de compilarla, puedes publicar el paquete desde `dist/berries-lib` en un registro como npm:

```bash
cd dist/berries-lib
npm publish --access public
```

Necesitas una cuenta de npm y un nombre de paquete único en el registro.

## Recursos

- [Angular CLI: guía y referencia de comandos](https://angular.dev/tools/cli)
- [Versiones de Node.js compatibles con Angular](https://angular.dev/reference/versions)
