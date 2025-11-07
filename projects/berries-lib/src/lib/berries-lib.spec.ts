import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BerriesLib } from './berries-lib';

describe('BerriesLib', () => {
  let component: BerriesLib;
  let fixture: ComponentFixture<BerriesLib>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BerriesLib]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BerriesLib);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
