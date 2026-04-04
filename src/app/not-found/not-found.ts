import { Component } from '@angular/core';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [],
  templateUrl: './not-found.html',
  styleUrl: './not-found.css',
})
export class NotFound {

  imageSrc: string = '';

  images: string[] = [
    "https://media.tenor.com/xRF_8aickxwAAAAM/silly-cat-silly-car.gif",
    "https://media.tenor.com/BiEdW2zVchkAAAAM/cat.gif",
    "https://media1.tenor.com/m/vVGJ0bNQecIAAAAd/looks-around-scared-cat.gif"
  ];

  ngOnInit(): void {
    const randomIndex = Math.floor(Math.random() * this.images.length);
    this.imageSrc = this.images[randomIndex];
  }
}

