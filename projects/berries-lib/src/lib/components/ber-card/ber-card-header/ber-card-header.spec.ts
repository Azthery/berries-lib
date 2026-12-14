import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BerCardHeader } from './ber-card-header';

describe('BerCardHeader', () => {
  let component: BerCardHeader;
  let fixture: ComponentFixture<BerCardHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BerCardHeader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BerCardHeader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
