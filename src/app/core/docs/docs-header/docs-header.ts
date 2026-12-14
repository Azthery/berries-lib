import { Component, Input } from '@angular/core';
import { IDoc } from '../../../shared/models/docs';

@Component({
  selector: 'docs-header',
  imports: [],
  templateUrl: './docs-header.html',
  styleUrl: './docs-header.scss',
})
export class DocsHeader {
  @Input({ required: true }) doc!: IDoc;
  @Input() section = '';
}
