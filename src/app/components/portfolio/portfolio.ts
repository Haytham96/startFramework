import { Star } from './../star/star';
import { Component } from '@angular/core';

@Component({
  selector: 'app-portfolio',
  imports: [Star],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css',
})
export class Portfolio {
  portfoSrc: string[] = [
    '/2.....png',
    '/3.....png',
    '/2.....png',
    '/3.....png',
    '/2.....png',
    '/2.....png',
  ];
  flag: boolean = true;

  modelImg: string = '';

  hideModel(element: EventTarget | null, img: HTMLImageElement): void {
    if (element == img) return;
    this.flag = true;
  }
}
