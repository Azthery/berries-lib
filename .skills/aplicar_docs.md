# Crear una página de documentación

Actúa como desarrollador del proyecto Berries y crea o completa una página de documentación siguiendo las convenciones existentes. Para una página de componente, usa como plantilla principal el scaffold de esta instrucción. Consulta `src/app/app.routes.ts`, `src/app/shared/models/docs.ts` y los componentes compartidos de documentación antes de implementar.

## Información de entrada

El usuario puede proporcionar:

- El componente completo que quiere documentar (TypeScript, template y estilos, si existen).
- Una descripción o requisitos, sin el código del componente.
- El tipo de documentación: `Componentes`, `Inicio`, `Utilidades` o `Assets`.
- El nombre del componente o página.

Antes de empezar, infiere el tipo y el nombre a partir del código o de la solicitud cuando sea claro. Si falta el tipo o no se puede determinar con seguridad, pregunta si corresponde a `Componentes`, `Inicio`, `Utilidades` o `Assets`. Si no se proporcionó el componente y tampoco se indicó un nombre, pregunta cuál es. No preguntes por información que ya esté clara en la entrada.

Si el usuario no entrega el componente, crea una documentación genérica usando únicamente la información disponible. No inventes propiedades, eventos, valores por defecto ni detalles de implementación; cuando falten, usa ejemplos neutrales y deja claras las suposiciones relevantes.

## Ubicación y rutas

Guarda cada página bajo `src/app/doc`, usando la carpeta correspondiente al tipo:

- `Componentes`: `src/app/doc/components/doc-{nombre}/`
- `Inicio`: `src/app/doc/inicio/doc-{nombre}/`
- `Assets`: `src/app/doc/assets/doc-{nombre}/`
- `Utilidades`: sigue la estructura que ya exista bajo `src/app/doc/utils/`; no crees una estructura paralela sin necesidad.

Usa nombres de archivo y selectores coherentes con las páginas existentes, por ejemplo `doc-{nombre}.ts`, `doc-{nombre}.html` y `doc-{nombre}.scss`. Revisa `src/app/app.routes.ts` y registra o adapta la ruta necesaria, conservando el estilo de carga lazy y los redireccionamientos existentes. Ten en cuenta que la ruta actual de `Utilidades` carga `doc/utils/doc-page/doc-page` con metadatos en `data`; intégrate con ese patrón si corresponde y evita refactorizar rutas no relacionadas.

## Plantilla para páginas de componentes

Usa el siguiente HTML como estructura de la página y el TypeScript como plantilla para su componente. Cada texto entre `[[` y `]]` es una indicación: reemplázalo con el valor obtenido del componente y nunca lo dejes literalmente en el código generado. Adapta nombres, imports, atributos, contenido y archivos de ejemplo al caso concreto. Mantén la sección de ejemplo, código y atributos cuando sean pertinentes.

HTML:

```html
<article class="doc-[[nombre]]">
  <docs-header [doc]="doc"></docs-header>
  <docs-import [import]="doc.import"></docs-import>

  <section class="doc-[[nombre]]__showcase">
    <h2 class="doc-[[nombre]]__showcase-title">Ejemplo</h2>
    <code-[[nombre]]></code-[[nombre]]>
  </section>

  <section class="doc-[[nombre]]__code">
    <docs-code-tabs [codes]="doc.code"></docs-code-tabs>
  </section>

  <section class="doc-[[nombre]]__attributes">
    <h2 class="doc-[[nombre]]__showcase-title">Atributos</h2>
    <docs-attributes [attributes]="doc.attributes"></docs-attributes>
  </section>
</article>
```

TypeScript:

```ts
import { Component } from '@angular/core';
import { Code[[Nombre]] } from './code/code-[[nombre]]/code-[[nombre]]';
import { IDoc } from '@shared/models/docs';
import {
  DocsHeader,
  DocsImport,
  DocsCodeTabs,
  DocsAttributes,
} from '@core/docs/docs-module';

@Component({
  selector: 'doc-[[nombre]]',
  imports: [Code[[Nombre]], DocsHeader, DocsImport, DocsCodeTabs, DocsAttributes],
  templateUrl: './doc-[[nombre]].html',
  styleUrl: './doc-[[nombre]].scss',
})
export class Doc[[Nombre]] {
  public doc: IDoc = {
    title: '[[nombre legible]]',
    description: '[[descripción precisa basada en el componente]]',
    section: 'Componentes',
    import: "import { [[nombre de exportación real]] } from '@berries-lib';",
    code: [
      {
        name: 'HTML',
        url: 'doc/[[tipo]]/doc-[[nombre]]/code/code-[[nombre]]/code-[[nombre]].html',
        lenguage: 'html',
      },
      {
        name: 'TypeScript',
        url: 'doc/[[tipo]]/doc-[[nombre]]/code/code-[[nombre]]/code-[[nombre]].ts',
        lenguage: 'ts',
      },
      {
        name: 'SCSS',
        url: 'doc/[[tipo]]/doc-[[nombre]]/code/code-[[nombre]]/code-[[nombre]].scss',
        lenguage: 'scss',
      },
    ],
    attributes: [
      {
        name: '[[nombre del atributo]]',
        description: '[[descripción del atributo]]',
        type: '[[tipo real del atributo o mecanismo: @Input, input, @Output, output, ng-content o elemento nativo y valor de entrada o salida: boleano, number, string, null, undefined, object, valores de un type, valores de un interface, etc]]',
        default: '[[valor por defecto o indicación de que no aplica]]',
        requered: [[true o false según el componente]],
      },
    ],
  };
}
```

Adapta la plantilla si el componente no tiene código en alguno de esos lenguajes, no tiene atributos documentables o no necesita un componente de ejemplo separado. En ese caso, elimina las entradas/secciones innecesarias sin dejar rutas ficticias ni atributos inventados. Genera el template y los estilos de la página con nombres de clase específicos. La demostración debe usar el componente real cuando esté disponible; no dupliques ni alteres su implementación funcional.

Para páginas de `Inicio`, `Utilidades` o `Assets`, conserva la organización y los componentes compartidos que correspondan a esa categoría. No fuerces el scaffold de componente si el contenido no es un componente; mantén consistencia con las rutas y páginas existentes.

## Datos `IDoc`

Define en el componente de la página una propiedad `doc` tipada como `IDoc` y complétala con la información obtenida:

- `title`: nombre legible de la página o componente.
- `description`: descripción breve y precisa.
- `section`: una de las etiquetas permitidas por el modelo: `'Inicio'`, `'Assets'`, `'Utilidades'` o `'Componentes'`.
- `import`: instrucción de importación correcta cuando aplique; si no aplica, usa un valor que represente claramente esa situación sin inventar un paquete.
- `code`: lista de archivos de ejemplo o código mostrado, con `name`, `url` y `lenguage` según `ICode`.
- `attributes`: propiedades, entradas, opciones o atributos relevantes, con `name`, `description`, `type` y `default`; añade `requered` cuando se pueda determinar si es obligatorio.

Obtén tipos, valores por defecto, obligatoriedad y comportamiento del componente proporcionado, no de suposiciones. El campo `type` es una cadena que describe el tipo o mecanismo del atributo. `requered` debe ser un booleano real, y solo debe ser `true` cuando la fuente confirme que el atributo es obligatorio. Si no existen atributos documentables o no hay código disponible, representa la información de forma coherente con `IDoc` y los componentes de presentación existentes; no incluyas valores de ejemplo ficticios.

Respeta los nombres exactos del modelo actual, incluidos `lenguage` y `requered`, aunque su ortografía parezca inusual. No cambies `IDoc` ni los componentes compartidos para resolver una página individual.

## Implementación y verificación

- Inspecciona los archivos vecinos y reutiliza sus convenciones de imports, templates y estilos.
- Mantén los cambios limitados a la página solicitada y a su integración necesaria con las rutas.
- Comprueba que las rutas de los archivos listados en `doc.code` correspondan a los archivos creados.
- Ejecuta la validación más pequeña disponible que cubra los cambios y reporta cualquier limitación o error.
- Al terminar, resume qué página se creó o actualizó y dónde quedó registrada su ruta.