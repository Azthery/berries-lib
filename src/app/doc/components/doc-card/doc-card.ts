import { Component } from '@angular/core';
import { CodeCard } from './code/code-card/code-card';
import { IDoc } from '@shared/models/docs';
import {
  DocsHeader,
  DocsImport,
  DocsCodeTabs,
  DocsAttributes,
} from '@core/docs/docs-module';

@Component({
  selector: 'doc-card',
  imports: [CodeCard, DocsHeader, DocsImport, DocsCodeTabs, DocsAttributes],
  templateUrl: './doc-card.html',
  styleUrl: './doc-card.scss',
})
export class DocCard {
  public doc: IDoc = {
    title: 'Card',
    description: 'Contenedor flexible para agrupar contenido relacionado en una superficie con bordes y separación.',
    section: 'Componentes',
    import: "import { BerCard, BerCardHeader, BerCardBody, BerCardFooter } from '@berries-lib';",
    code: [
      {
        name: 'HTML',
        url: 'doc/components/doc-card/code/code-card/code-card.html',
        lenguage: 'html',
      },
      {
        name: 'TypeScript',
        url: 'doc/components/doc-card/code/code-card/code-card.ts',
        lenguage: 'ts',
      },
      {
        name: 'SCSS',
        url: 'doc/components/doc-card/code/code-card/code-card.scss',
        lenguage: 'scss',
      },
    ],
    attributes: [
      {
        name: 'ber-card-header',
        description: 'Proyecta el encabezado de la tarjeta.',
        type: 'ng-content',
        default: 'No aplica',
        requered: false,
      },
      {
        name: 'ber-card-body',
        description: 'Proyecta el contenido principal de la tarjeta.',
        type: 'ng-content',
        default: 'No aplica',
        requered: false,
      },
      {
        name: 'ber-card-footer',
        description: 'Proyecta el pie de la tarjeta.',
        type: 'ng-content',
        default: 'No aplica',
        requered: false,
      },
      {
        name: 'contenido arbitrario',
        description: 'Permite proyectar cualquier elemento adicional dentro de ber-card.',
        type: 'ng-content',
        default: 'No aplica',
        requered: false,
      },
    ],
  };
}
