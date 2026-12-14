import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BerCardFooter } from './ber-card-footer';

describe('BerCardFooter', () => {
  let component: BerCardFooter;
  let fixture: ComponentFixture<BerCardFooter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BerCardFooter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BerCardFooter);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
