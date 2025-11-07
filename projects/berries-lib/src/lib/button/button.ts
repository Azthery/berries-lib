import { Component } from '@angular/core';

@Component({
  selector: 'button[ber-button]',
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.scss',
})
export class BerButton {

  constructor() { 
    console.log('BerButton loaded');
  }
}
