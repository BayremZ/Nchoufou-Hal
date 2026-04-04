import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Navbar } from "./layouts/navbar/navbar";
import { Footer } from "./layouts/footer/footer";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, Navbar, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Nchoufou_Hal');
}
