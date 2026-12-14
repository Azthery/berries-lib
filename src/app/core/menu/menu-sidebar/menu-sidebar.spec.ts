import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuSidebar } from './menu-sidebar';

describe('MenuSidebar', () => {
  let component: MenuSidebar;
  let fixture: ComponentFixture<MenuSidebar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuSidebar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MenuSidebar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should build navigation sections from route metadata', () => {
    expect(component.sections).toContain(
      jasmine.objectContaining({
        title: 'Componentes',
        links: jasmine.arrayContaining([
          jasmine.objectContaining({ title: 'Button', url: '/componentes/button' }),
          jasmine.objectContaining({ title: 'Card', url: '/componentes/card' }),
        ]),
      }),
    );
  });
});
