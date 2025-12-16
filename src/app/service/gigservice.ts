import { Injectable } from '@angular/core';
import { Gig } from '../models/gig';

@Injectable({
  providedIn: 'root'   // auto available everywhere
})
export class GigService {

  // 🔥 MASTER LIST OF ALL GIGS (New, Recommended, Saved, etc.)
  gigs: Gig[] = [
    {
      id: 1,
      title: "Frontend Developer Intern",
      company: "Techhub Kenya",
      description:
        "We are looking for a motivated frontend developer intern to join our team...",
      salary: "20,000",
      location: "Nakuru",
      posted: "Posted Today",
      expiring: "30/5/25",
      applicants: 30,
      category: "new"
    },
    {
      id: 2,
      title: "UI/UX Designer",
      company: "Creative Hub Africa",
      description: "Assist in UI/UX design tasks and prototypes.",
      salary: "18,000",
      location: "Nairobi",
      posted: "Posted Yesterday",
      expiring: "2/6/25",
      applicants: 22,
      category: "recommended"
    },
    {
      id: 3,
      title: "Data Entry Clerk",
      company: "OfficePro",
      description: "Simple data entry tasks for office systems...",
      salary: "12,000",
      location: "Mombasa",
      posted: "Posted 3 Days Ago",
      expiring: "3/6/25",
      applicants: 10,
      category: "saved"
    }
  ];

  // 🔥 Get ALL gigs
  getAllGigs() {
    return this.gigs;
  }

  getNewGigs(): Gig[] {
  return this.gigs.filter(g => g.category === 'new');
}

getRecommendedGigs(): Gig[] {
  return this.gigs.filter(g => g.category === 'recommended');
}

getSavedGigs(): Gig[] {
  return this.gigs.filter(g => g.category === 'saved');
}

getGigById(id: number): Gig | undefined {
  return this.gigs.find(g => g.id === id);
}
}