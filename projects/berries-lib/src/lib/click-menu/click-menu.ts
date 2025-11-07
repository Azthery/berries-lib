import { Component, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Component({
  selector: 'ber-click-menu',
  imports: [],
  templateUrl: './click-menu.html',
  styleUrl: './click-menu.scss',
})
export class ClickMenu {

  public displayMenu: boolean = false;
  public cordinates: { x: number, y: number } = { x: 0, y: 0 };

  @HostListener('document:contextmenu', ['$event']) onRightClick(event: MouseEvent): void {
    console.log(event);
    event.preventDefault(); // Evita que se abra el menú de contexto por defecto
    event.stopPropagation(); // Evita que el evento se propague a otros elementos
    this.closeMenu();
    this.openMenu(); // Abre el menú personalizado
    this.setCordinates(event);
  }

  @HostListener('document:click', ['$event']) onClick(event: MouseEvent): void {
    this.closeMenu();
  }

  constructor(private elementRef: ElementRef, private renderer: Renderer2) { }

  public openMenu(event?: any): void {
    this.displayMenu = true;
    if(event) {
      this.setCordinates(event);
    }
  }

  public closeMenu(): void {
    this.displayMenu = false;
  }

  private setCordinates(event: MouseEvent): void {
    if(!event) return;
    this.cordinates.x = event.clientX;
    this.cordinates.y = event.clientY;

    if(this.cordinates.x + 250 > window.innerWidth) {
      this.renderer.setStyle(this.elementRef.nativeElement, 'flex-direction', 'row-reverse');
    } else {
      this.renderer.setStyle(this.elementRef.nativeElement, 'flex-direction', 'row');
    }

    this.renderer.setStyle(this.elementRef.nativeElement, 'left', `${this.cordinates.x}px`);
    this.renderer.setStyle(this.elementRef.nativeElement, 'top', `${this.cordinates.y}px`);
  }

}