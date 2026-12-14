import { Component, Input } from '@angular/core';
import { IAttribute } from '../../../shared/models/docs';

@Component({
  selector: 'docs-attributes,docs-attributoes',
  imports: [],
  templateUrl: './docs-attributes.html',
  styleUrl: './docs-attributes.scss',
})
export class DocsAttributes {
  private attributeInput: IAttribute[] = [];

  @Input()
  set attributes(value: IAttribute[] | IAttribute | null | undefined) {
    this.attributeInput = value
      ? Array.isArray(value)
        ? value
        : [value]
      : [];
  }
  get attributes(): IAttribute[] {
    return this.attributeInput;
  }
}
