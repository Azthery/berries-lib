import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-menu-header',
  imports: [],
  templateUrl: './menu-header.html',
  styleUrl: './menu-header.scss',
})
export class MenuHeader {
  public readonly sidebarOpen = input(false);
  public readonly toggleSidebar = output<void>();
}
