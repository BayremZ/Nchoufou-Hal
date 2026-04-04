import { Component } from '@angular/core';
import { AppRoutingModule } from "../../app.routes";
import { Navbar } from "../../layouts/navbar/navbar";
import { Footer } from "../../layouts/footer/footer";

@Component({
  selector: 'app-main-layout',
  imports: [AppRoutingModule, Navbar, Footer],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout {

}
