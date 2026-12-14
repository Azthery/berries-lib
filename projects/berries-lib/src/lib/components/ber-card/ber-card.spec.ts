import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BerCard } from './ber-card';
import { BerCardBody } from './ber-card-body/ber-card-body';
import { BerCardFooter } from './ber-card-footer/ber-card-footer';
import { BerCardHeader } from './ber-card-header/ber-card-header';

@Component({
  imports: [BerCard, BerCardHeader, BerCardBody, BerCardFooter],
  template: `
    <ber-card>
      <ber-card-header>Header</ber-card-header>
      <ber-card-body>Body</ber-card-body>
      <ber-card-footer>Footer</ber-card-footer>
      <span class="custom-content">Custom content</span>
    </ber-card>
  `,
})
class BerCardHost { }

describe('BerCard', () => {
  let component: BerCard;
  let fixture: ComponentFixture<BerCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BerCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BerCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should project its sections and arbitrary content in order', async () => {
    await TestBed.configureTestingModule({
      imports: [BerCardHost],
    }).compileComponents();

    const hostFixture = TestBed.createComponent(BerCardHost);
    hostFixture.detectChanges();

    const card = hostFixture.nativeElement.querySelector('ber-card');
    expect(Array.from(card.children, (element: Element) => element.tagName.toLowerCase()))
      .toEqual(['ber-card-header', 'ber-card-body', 'ber-card-footer', 'span']);
    expect(card.querySelector('.custom-content')).not.toBeNull();
  });
});
