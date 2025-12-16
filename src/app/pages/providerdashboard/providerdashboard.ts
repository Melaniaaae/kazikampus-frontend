import { Component } from '@angular/core';
import { Listing } from '../../models/listing';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-provider-dashboard',
  standalone:true,
  imports: [CommonModule, RouterLink],
  templateUrl: './providerdashboard.html',
  styleUrls: ['./providerdashboard.scss']
})
export class Providerdashboard {
 
  providerListings = [
    {
      id: 1,
      title: 'Frontend Developer Intern',
      company: 'Techhub Kenya',
      description:
        'We are looking for a motivated frontend developer intern to join our team.',
      location: 'Nakuru',
      posted: 'Posted Today',
      expiring: '30/5/25',
      applicants: 30
    },
    {
      id: 2,
      title: 'Frontend Developer Intern',
      company: 'Techhub Kenya',
      description:
        'We are looking for a motivated frontend developer intern to join our team.',
      location: 'Nakuru',
      posted: 'Posted Today',
      expiring: '30/5/25',
      applicants: 30
    }
  ];
}