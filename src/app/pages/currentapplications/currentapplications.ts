import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-current-applications',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './currentapplications.html',
  styleUrls: ['./currentapplications.scss']
})
export class CurrentApplicationsComponent {

  applications = [
    {
      title: "Frontend Developer Intern",
      company: "Techhub Kenya",
      description:
        "We are looking for a motivated frontend developer intern to join our team.",
      location: "Nakuru",
      posted: "Posted Today",
      expiring: "30/5/25",
      applicants: 30
    },
    {
      title: "Frontend Developer Intern",
      company: "Techhub Kenya",
      description:
        "We are looking for a motivated frontend developer intern to join our team.",
      location: "Nakuru",
      posted: "Posted Today",
      expiring: "30/5/25",
      applicants: 30
    }
  ];

}
