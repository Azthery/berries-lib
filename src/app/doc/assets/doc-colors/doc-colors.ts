import { Component } from '@angular/core';

@Component({
  selector: 'doc-colors',
  imports: [],
  templateUrl: './doc-colors.html',
  styleUrl: './doc-colors.scss',
})
export class DocColors {
  public colors: {
    name: string;
    tokens: { tokenName: string; nombre: string; hex: string }[];
  }[] = [
    {
      name: 'blueberry',
      tokens: [
        { tokenName: 'ber-color-blueberry--900', nombre: 'blueberry--900', hex: '#1b2b44' },
        { tokenName: 'ber-color-blueberry--800', nombre: 'blueberry--800', hex: '#243753' },
        { tokenName: 'ber-color-blueberry--700', nombre: 'blueberry--700', hex: '#2d456b' },
        { tokenName: 'ber-color-blueberry--600', nombre: 'blueberry--600', hex: '#323f78' },
        { tokenName: 'ber-color-blueberry--500', nombre: 'blueberry--500', hex: '#383a84' },
        { tokenName: 'ber-color-blueberry--400', nombre: 'blueberry--400', hex: '#494d94' },
        { tokenName: 'ber-color-blueberry--300', nombre: 'blueberry--300', hex: '#5a64a5' },
        { tokenName: 'ber-color-blueberry--200', nombre: 'blueberry--200', hex: '#486ba3' },
        { tokenName: 'ber-color-blueberry--100', nombre: 'blueberry--100', hex: '#366aa1' },
        { tokenName: 'ber-color-blueberry--50', nombre: 'blueberry--50', hex: '#7fa9d8' },
      ],
    },
    {
      name: 'strawberry',
      tokens: [
        { tokenName: 'ber-color-strawberry--900', nombre: 'strawberry--900', hex: '#3d0304' },
        { tokenName: 'ber-color-strawberry--800', nombre: 'strawberry--800', hex: '#690506' },
        { tokenName: 'ber-color-strawberry--700', nombre: 'strawberry--700', hex: '#970708' },
        { tokenName: 'ber-color-strawberry--600', nombre: 'strawberry--600', hex: '#c40405' },
        { tokenName: 'ber-color-strawberry--500', nombre: 'strawberry--500', hex: '#f10201' },
        { tokenName: 'ber-color-strawberry--400', nombre: 'strawberry--400', hex: '#e53939' },
        { tokenName: 'ber-color-strawberry--300', nombre: 'strawberry--300', hex: '#ed4848' },
        { tokenName: 'ber-color-strawberry--200', nombre: 'strawberry--200', hex: '#f65454' },
        { tokenName: 'ber-color-strawberry--100', nombre: 'strawberry--100', hex: '#fd5f5f' },
        { tokenName: 'ber-color-strawberry--50', nombre: 'strawberry--50', hex: '#fe9292' },
      ],
    },
    {
      name: 'blackberry',
      tokens: [
        { tokenName: 'ber-color-blackberry--900', nombre: 'blackberry--900', hex: '#090d12' },
        { tokenName: 'ber-color-blackberry--800', nombre: 'blackberry--800', hex: '#111821' },
        { tokenName: 'ber-color-blackberry--700', nombre: 'blackberry--700', hex: '#1a202a' },
        { tokenName: 'ber-color-blackberry--600', nombre: 'blackberry--600', hex: '#222b3a' },
        { tokenName: 'ber-color-blackberry--500', nombre: 'blackberry--500', hex: '#2a3549' },
        { tokenName: 'ber-color-blackberry--400', nombre: 'blackberry--400', hex: '#313f5d' },
        { tokenName: 'ber-color-blackberry--300', nombre: 'blackberry--300', hex: '#384a69' },
        { tokenName: 'ber-color-blackberry--200', nombre: 'blackberry--200', hex: '#3f5374' },
        { tokenName: 'ber-color-blackberry--100', nombre: 'blackberry--100', hex: '#95acca' },
        { tokenName: 'ber-color-blackberry--50', nombre: 'blackberry--50', hex: '#cbd6e5' },
      ],
    },
    {
      name: 'cranberry',
      tokens: [
        { tokenName: 'ber-color-cranberry--900', nombre: 'cranberry--900', hex: '#2f1113' },
        { tokenName: 'ber-color-cranberry--800', nombre: 'cranberry--800', hex: '#3f171a' },
        { tokenName: 'ber-color-cranberry--700', nombre: 'cranberry--700', hex: '#4f1d20' },
        { tokenName: 'ber-color-cranberry--600', nombre: 'cranberry--600', hex: '#732b2e' },
        { tokenName: 'ber-color-cranberry--500', nombre: 'cranberry--500', hex: '#99393b' },
        { tokenName: 'ber-color-cranberry--400', nombre: 'cranberry--400', hex: '#bb4a4c' },
        { tokenName: 'ber-color-cranberry--300', nombre: 'cranberry--300', hex: '#c96f71' },
        { tokenName: 'ber-color-cranberry--200', nombre: 'cranberry--200', hex: '#d69496' },
        { tokenName: 'ber-color-cranberry--100', nombre: 'cranberry--100', hex: '#e5b9ba' },
        { tokenName: 'ber-color-cranberry--50', nombre: 'cranberry--50', hex: '#f2dddd' },
      ],
    },
    {
      name: 'goldberry',
      tokens: [
        { tokenName: 'ber-color-goldberry--900', nombre: 'goldberry--900', hex: '#68460e' },
        { tokenName: 'ber-color-goldberry--800', nombre: 'goldberry--800', hex: '#895c12' },
        { tokenName: 'ber-color-goldberry--700', nombre: 'goldberry--700', hex: '#be8019' },
        { tokenName: 'ber-color-goldberry--600', nombre: 'goldberry--600', hex: '#c5871c' },
        { tokenName: 'ber-color-goldberry--500', nombre: 'goldberry--500', hex: '#cc8f1f' },
        { tokenName: 'ber-color-goldberry--400', nombre: 'goldberry--400', hex: '#d79e2b' },
        { tokenName: 'ber-color-goldberry--300', nombre: 'goldberry--300', hex: '#e1aa35' },
        { tokenName: 'ber-color-goldberry--200', nombre: 'goldberry--200', hex: '#e1af40' },
        { tokenName: 'ber-color-goldberry--100', nombre: 'goldberry--100', hex: '#e2b34c' },
        { tokenName: 'ber-color-goldberry--50', nombre: 'goldberry--50', hex: '#f1d9a5' },
      ],
    },
    {
      name: 'kiwiberry',
      tokens: [
        { tokenName: 'ber-color-kiwiberry--900', nombre: 'kiwiberry--900', hex: '#48620f' },
        { tokenName: 'ber-color-kiwiberry--800', nombre: 'kiwiberry--800', hex: '#6b9317' },
        { tokenName: 'ber-color-kiwiberry--700', nombre: 'kiwiberry--700', hex: '#8ec41f' },
        { tokenName: 'ber-color-kiwiberry--600', nombre: 'kiwiberry--600', hex: '#9abf35' },
        { tokenName: 'ber-color-kiwiberry--500', nombre: 'kiwiberry--500', hex: '#a5d04c' },
        { tokenName: 'ber-color-kiwiberry--400', nombre: 'kiwiberry--400', hex: '#bbdc79' },
        { tokenName: 'ber-color-kiwiberry--300', nombre: 'kiwiberry--300', hex: '#d2e7a5' },
        { tokenName: 'ber-color-kiwiberry--200', nombre: 'kiwiberry--200', hex: '#ddecc0' },
        { tokenName: 'ber-color-kiwiberry--100', nombre: 'kiwiberry--100', hex: '#e8f3d2' },
        { tokenName: 'ber-color-kiwiberry--50', nombre: 'kiwiberry--50', hex: '#f5f9e9' },
      ],
    },
    {
      name: 'cloudberry',
      tokens: [
        { tokenName: 'ber-color-cloudberry--900', nombre: 'cloudberry--900', hex: '#803e00' },
        { tokenName: 'ber-color-cloudberry--800', nombre: 'cloudberry--800', hex: '#bf6000' },
        { tokenName: 'ber-color-cloudberry--700', nombre: 'cloudberry--700', hex: '#ff9636' },
        { tokenName: 'ber-color-cloudberry--600', nombre: 'cloudberry--600', hex: '#ffa14f' },
        { tokenName: 'ber-color-cloudberry--500', nombre: 'cloudberry--500', hex: '#ffb169' },
        { tokenName: 'ber-color-cloudberry--400', nombre: 'cloudberry--400', hex: '#ffc896' },
        { tokenName: 'ber-color-cloudberry--300', nombre: 'cloudberry--300', hex: '#ffe1c7' },
        { tokenName: 'ber-color-cloudberry--200', nombre: 'cloudberry--200', hex: '#fff0e3' },
        { tokenName: 'ber-color-cloudberry--100', nombre: 'cloudberry--100', hex: '#fff9f3' },
        { tokenName: 'ber-color-cloudberry--50', nombre: 'cloudberry--50', hex: '#fffcfa' },
      ],
    },
    {
      name: 'white',
      tokens: [{ tokenName: 'ber-color-white', hex: '#ffffff', nombre: 'white' }],
    },
  ];
}
