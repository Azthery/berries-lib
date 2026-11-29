import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'doc-page',
  templateUrl: './doc-page.html',
  styleUrl: './doc-page.scss',
})
export class DocPage {
  private readonly route = inject(ActivatedRoute);

  public readonly title = this.route.snapshot.data['title'] as string;
  public readonly description = this.route.snapshot.data['description'] as string;
}
