import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BerBreakpoints, BreakpointEvent } from './ber-breakpoints';

@Component({
  standalone: true,
  imports: [BerBreakpoints],
  template: '<div ber-breakpoints (breakpointChange)="events.push($event)"></div>',
})
class TestHost {
  public events: BreakpointEvent[] = [];
}

describe('BerBreakpoints', () => {
  let fixture: ComponentFixture<TestHost>;

  function createAtWidth(width: number): void {
    spyOnProperty(window, 'innerWidth', 'get').and.returnValue(width);
    fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();
  });

  it('emits the mobile range at 767px', () => {
    createAtWidth(767);

    expect(fixture.componentInstance.events[0]).toEqual({
      mode: 'mobile',
      resolution: 767,
      range: { min: 0, max: 767 },
    });
  });

  it('emits the tablet range at 768px', () => {
    createAtWidth(768);

    expect(fixture.componentInstance.events[0]).toEqual({
      mode: 'tablet',
      resolution: 768,
      range: { min: 768, max: 1023 },
    });
  });

  it('updates and emits the desktop range on resize', () => {
    let resolution = 1023;
    spyOnProperty(window, 'innerWidth', 'get').and.callFake(() => resolution);
    fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();

    resolution = 1024;
    window.dispatchEvent(new Event('resize'));

    expect(fixture.componentInstance.events[1]).toEqual({
      mode: 'desktop',
      resolution: 1024,
      range: { min: 1024, max: null },
    });
    expect(fixture.debugElement.children[0].injector.get(BerBreakpoints).breakpoint()).toEqual(
      fixture.componentInstance.events[1],
    );
  });
});
