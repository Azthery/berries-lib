import { Component } from '@angular/core';
import { CodeButton } from './code/code-button/code-button';
import { DocsHeader } from '../../docs/docs-header/docs-header';
import { DocsImport } from '../../docs/docs-import/docs-import';
import { DocsCode } from '../../docs/docs-code/docs-code';
import { DocsAttributes } from '../../docs/docs-attributes/docs-attributes';
import { IDoc } from '../../shared/models/docs';

@Component({
  selector: 'doc-button',
  imports: [CodeButton, DocsHeader, DocsImport, DocsCode, DocsAttributes],
  templateUrl: './doc-button.html',
  styleUrl: './doc-button.scss',
})
export class DocButton {
  readonly doc: IDoc = {
    title: 'Button',
    description: 'Botones principales para acciones de alto nivel dentro de la interfaz.',
    section: 'Componentes',
    import: "import { BerButton } from '@berries-lib';",
    code: [],
    attributes: [],
  };
}
