import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuHeader } from './core/menu/menu-header/menu-header';
import { MenuSidebar } from './core/menu/menu-sidebar/menu-sidebar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MenuHeader, MenuSidebar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly sidebarOpen = signal(true);

  protected toggleSidebar(): void {
    this.sidebarOpen.update((open) => !open);
  }
}
