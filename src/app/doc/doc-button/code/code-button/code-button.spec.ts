import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CodeButton } from './code-button';

describe('CodeButton', () => {
  let component: CodeButton;
  let fixture: ComponentFixture<CodeButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CodeButton]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CodeButton);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
