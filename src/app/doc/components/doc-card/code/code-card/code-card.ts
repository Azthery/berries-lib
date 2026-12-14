import { Component } from '@angular/core';
import { BerCard, BerCardBody, BerCardFooter, BerCardHeader } from '@berries-lib';

@Component({
  selector: 'code-card',
  imports: [BerCard, BerCardHeader, BerCardBody, BerCardFooter],
  templateUrl: './code-card.html',
  styleUrl: './code-card.scss',
})
export class CodeCard {}
