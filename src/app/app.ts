import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BerButton, BerriesLib, ClickMenu, ClickMenuButton } from 'berries-lib';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BerriesLib, BerButton, ClickMenu, ClickMenuButton],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('berries');
}
