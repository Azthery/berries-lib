import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuFooter } from './menu-footer';

describe('MenuFooter', () => {
  let component: MenuFooter;
  let fixture: ComponentFixture<MenuFooter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuFooter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MenuFooter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
