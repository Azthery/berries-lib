import { Component } from '@angular/core';
import { CodeButton } from './code/code-button/code-button';
import { IDoc } from '@shared/models/docs';
import { 
  DocsHeader, 
  DocsImport,
  DocsCodeTabs,
  DocsAttributes 
} from '@core/docs/docs-module';

@Component({
  selector: 'doc-button',
  imports: [CodeButton, DocsHeader, DocsImport, DocsCodeTabs, DocsAttributes],
  templateUrl: './doc-button.html',
  styleUrl: './doc-button.scss',
})
export class DocButton {
  public doc: IDoc = {
    title: 'Button',
    description: 'Botones principales para acciones de alto nivel dentro de la interfaz.',
    section: 'Componentes',
    import: "import { BerButton } from '@berries-lib';",
    code: [
      {
        name: 'HTML',
        url: 'doc/components/doc-button/code/code-button/code-button.html',
        lenguage: 'html',
      },
      {
        name: 'TypeScript',
        url: 'doc/components/doc-button/code/code-button/code-button.ts',
        lenguage: 'ts',
      },
      {
        name: 'SCSS',
        url: 'doc/components/doc-button/code/code-button/code-button.scss',
        lenguage: 'scss',
      },
    ],
    attributes: [
      {
        name: 'bsdType',
        description: 'Define la variante visual del boton.',
        type: "'filled' | 'outlined' | 'tonal' | 'link' | 'simple'",
        default: "'filled'",
        requered: false,
      },
      {
        name: 'bsdSize',
        description: 'Define el tamaño del boton.',
        type: "'small' | 'normal' | 'large'",
        default: "'normal'",
        requered: false,
      },
      {
        name: 'disabled',
        description: 'Deshabilita la interacción del boton.',
        type: 'boolean',
        default: 'false',
      },
    ],
  };
}
