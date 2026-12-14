import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BerCardBody } from './ber-card-body';

describe('BerCardBody', () => {
  let component: BerCardBody;
  let fixture: ComponentFixture<BerCardBody>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BerCardBody]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BerCardBody);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
