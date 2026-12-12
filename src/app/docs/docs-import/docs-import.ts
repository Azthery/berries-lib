import { Component, Input } from '@angular/core';

@Component({
  selector: 'docs-import',
  imports: [],
  templateUrl: './docs-import.html',
  styleUrl: './docs-import.scss',
})
export class DocsImport {
  @Input({ required: true }) import = '';

  get componentName(): string {
    return this.import.match(/\{\s*([^}]*)\s*\}/)?.[1]?.trim() || 'Component';
  }

  get packageName(): string {
    return this.import.match(/from\s+['"]([^'"]+)['"]/)?.[1] || '@berries-lib';
  }
}
