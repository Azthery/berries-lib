import { Component, effect, ElementRef, input } from '@angular/core';

type TButtonType = 'filled' | 'outlined' | 'tonal' | 'link' | 'simple';
type TButtonSize = 'small' | 'normal' | 'large';

@Component({
  selector: 'button[ber-button]',
  imports: [],
  templateUrl: './ber-button.html',
  styleUrl: './ber-button.scss',
  host: {
    'class': 'ber-button',
    '[class.bsd-button-type--filled]': 'bsdType() === "filled"',
    '[class.bsd-button-type--outlined]': 'bsdType() === "outlined"',
    '[class.bsd-button-type--tonal]': 'bsdType() === "tonal"',
    '[class.bsd-button-type--link]': 'bsdType() === "link"',
    '[class.bsd-button-type--simple]': 'bsdType() === "simple"',
    '[class.bsd-button-size--small]': 'bsdSize() === "small"',
    '[class.bsd-button-size--normal]': 'bsdSize() === "normal"',
    '[class.bsd-button-size--large]': 'bsdSize() === "large"'
  }
})
export class BerButton {

  public bsdType = input<TButtonType>('filled');
  public bsdSize = input<TButtonSize>('normal');
  public disabled = input<boolean | ''>(false);

  constructor() { 
    console.log('BerButton loaded');
  }


}
