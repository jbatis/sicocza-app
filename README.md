# SicoczaApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.1.4.

## Development server

To start a local development server, run:

```bash
ng serve
ng serve --configuration development
ng serve --configuration qa
ng serve --configuration production
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## Para pruebas locales orientadas solo al front se implementa ocupando *json-server*

Para instalarlo:

```bash
npm install -g json-server
```

La base de datos temporal, se almacena en el archivo: db.json en la raíz de tu proyecto, la cual almacena los datos de ejemplo.


Para levantar el servidor, ejecuta el siguiente comando para iniciar el servidor en el puerto 3000:

```bash
json-server --watch db.json --port 3000
```

# Scripts para la ejecución y compilación del proyecto.

```bash
npm run start:local
```

## Para entorno de desarrollo

```bash
npm run start:dev
npm run build:dev
```

## Para entorno de QA

```bash
npm run start:qa
npm run build:qa
```

## Para entorno de producción

```bash
npm run start:prod
npm run build:prod
```

## Para empaquetar y distribuir los proyectos.

```bash
npm run zip:prod     # Comprime el build de producción
npm run zip:qa       # Comprime el build QA
npm run zip:dev      # Comprime el build desarrollo
```
