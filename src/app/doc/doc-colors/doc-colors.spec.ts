import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocColors } from './doc-colors';

describe('DocColors', () => {
  let component: DocColors;
  let fixture: ComponentFixture<DocColors>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocColors]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DocColors);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should expose all primitive color tokens', () => {
    expect(component.colors.length).toBe(71);
    expect(component.colors[0]).toEqual({
      nombre: 'ber-color-blueberry--900',
      hex: '#1b2b44',
    });
    expect(component.colors[70]).toEqual({
      nombre: 'ber-color-white',
      hex: '#ffffff',
    });
  });
});
