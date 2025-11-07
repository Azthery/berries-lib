import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClickMenuButton } from './click-menu-button';

describe('ClickMenuButton', () => {
  let component: ClickMenuButton;
  let fixture: ComponentFixture<ClickMenuButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClickMenuButton]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClickMenuButton);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
