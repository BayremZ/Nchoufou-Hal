import { Component } from '@angular/core';
import { Navbar } from "../../layouts/navbar/navbar";
import { Footer } from "../../layouts/footer/footer";

@Component({
  selector: 'app-home',
  imports: [Navbar, Footer],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
