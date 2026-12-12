import { Component, DestroyRef, effect, inject, PLATFORM_ID, signal } from '@angular/core';
import { MenuHeader } from './menu-header/menu-header';
import { MenuSidebar } from './menu-sidebar/menu-sidebar';
import { isPlatformBrowser } from '@angular/common';

const DESKTOP_BREAKPOINT = '(min-width: 1024px)';

@Component({
  selector: 'app-menu',
  imports: [MenuHeader, MenuSidebar],
  templateUrl: './menu.html',
  styleUrl: './menu.scss',
})
export class Menu {
  protected readonly sidebarOpen = signal(false);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const desktopQuery = window.matchMedia(DESKTOP_BREAKPOINT);
    this.sidebarOpen.set(desktopQuery.matches);

    const updateSidebar = (event: MediaQueryListEvent): void => {
      this.sidebarOpen.set(event.matches);
    };

    desktopQuery.addEventListener('change', updateSidebar);
    this.destroyRef.onDestroy(() => desktopQuery.removeEventListener('change', updateSidebar));
  }

  protected toggleSidebar(): void {
    this.sidebarOpen.update((open) => !open);
  }

  private sideBarOpenEffect(): void {
    effect(() => {
      const open = this.sidebarOpen();
      if(open) {
        console.log('Sidebar is: ', open);
      }
    });
  }
}
