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

  it('should expose primitive color tokens grouped by name', () => {
    expect(component.colors.length).toBe(8);
    expect(component.colors[0].name).toBe('blueberry');
    expect(component.colors[0].tokens[0]).toEqual({
      nombre: 'ber-color-blueberry--900',
      hex: '#1b2b44',
    });
    expect(component.colors[7]).toEqual({
      name: 'white',
      tokens: [{ nombre: 'ber-color-white', hex: '#ffffff' }],
    });
    expect(component.colors.reduce((count, group) => count + group.tokens.length, 0)).toBe(71);
  });
});
