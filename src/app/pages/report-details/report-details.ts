import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-report-details',
  imports: [RouterLink],
  templateUrl: './report-details.html',
  styleUrl: './report-details.css',
})
export class ReportDetails {
  voted = false;

  toggleUpvote() {
    this.voted = !this.voted;
  }
}
