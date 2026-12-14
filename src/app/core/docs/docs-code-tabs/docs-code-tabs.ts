import { Component, Input } from '@angular/core';
import { DocsCode } from '../docs-code/docs-code';
import type { ICode } from '../../../shared/models/docs';

@Component({
  selector: 'docs-code-tabs',
  imports: [DocsCode],
  templateUrl: './docs-code-tabs.html',
  styleUrl: './docs-code-tabs.scss',
})
export class DocsCodeTabs {
  private codeFiles: ICode[] = [];

  @Input({ required: true })
  set codes(value: ICode[]) {
    this.codeFiles = value;
    this.selectedIndex = value.length ? Math.min(this.selectedIndex, value.length - 1) : 0;
  }

  get codes(): ICode[] {
    return this.codeFiles;
  }

  selectedIndex = 0;

  selectTab(index: number): void {
    if (index < 0 || index >= this.codeFiles.length) {
      return;
    }

    this.selectedIndex = index;
  }
}
