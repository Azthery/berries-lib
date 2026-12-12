import { DOCUMENT } from '@angular/common';
import { Directive, HostListener, OnInit, inject, output, signal } from '@angular/core';

export type BreakpointMode = 'mobile' | 'tablet' | 'desktop';

export interface BreakpointRange {
  min: number;
  max: number | null;
}

export interface BreakpointEvent {
  mode: BreakpointMode;
  resolution: number;
  range: BreakpointRange;
}

@Directive({
  selector: '[ber-breakpoints]',
  standalone: true,
})
export class BerBreakpoints implements OnInit {
  public readonly breakpoint = signal<BreakpointEvent | null>(null);
  public readonly breakpointChange = output<BreakpointEvent>();

  private readonly document = inject(DOCUMENT);

  public ngOnInit(): void {
    this.updateBreakpoint();
  }

  @HostListener('window:resize')
  public onResize(): void {
    this.updateBreakpoint();
  }

  private updateBreakpoint(): void {
    const resolution = this.document.defaultView?.innerWidth;
    if (resolution === undefined) {
      return;
    }

    const event: BreakpointEvent = resolution <= 767
      ? { mode: 'mobile', resolution, range: { min: 0, max: 767 } }
      : resolution <= 1023
        ? { mode: 'tablet', resolution, range: { min: 768, max: 1023 } }
        : { mode: 'desktop', resolution, range: { min: 1024, max: null } };

    this.breakpoint.set(event);
    this.breakpointChange.emit(event);
  }
}
