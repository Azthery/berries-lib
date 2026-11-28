import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BerriesLib } from '@berries-lib';
import { BerButton, ClickMenu, ClickMenuButton } from '@berries-lib';
import { DocColors } from './doc/doc-colors/doc-colors';

@Component({
  selector: 'app-root',
  imports: [BerButton, ClickMenu, ClickMenuButton, DocColors],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('berries');
}
