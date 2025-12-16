import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-browse-gigs',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './browsegigs.html',
  styleUrls: ['./browsegigs.scss']
})
export class BrowseGigsComponent {

  gigs = [
    {
      id: 1,
      title: "Frontend Developer Intern",
      company: "Techhub Kenya",
      description: "We are looking for a motivated frontend developer intern to join our team.",
      location: "Nakuru",
      posted: "Posted Today",
      applicants: 30
    },
    {
      id: 2,
      title: "UI/UX Designer",
      company: "Creative Hub Africa",
      description: "Assist in UI/UX design tasks and prototypes",
      location: "Nairobi",
      posted: "Posted Yesterday",
      applicants: 22
    },
    {
      id: 3,
      title: "Data Entry Clerk",
      company: "Office Pro",
      description: "Simple data entry tasks for office systems.",
      location: "Mombasa",
      posted: "Posted 3 days Ago",
      applicants: 10
    }
  ];
}
