import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClickMenu } from './click-menu';

describe('ClickMenu', () => {
  let component: ClickMenu;
  let fixture: ComponentFixture<ClickMenu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClickMenu]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClickMenu);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
