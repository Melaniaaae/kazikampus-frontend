import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-provider-applicants',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './applicants.html',
  styleUrls: ['./applicants.scss']
})
export class Applicants{

  jobId: number | null = null;

  applicants = [
    {
      name: "Melanie Asiko",
      university: "Egerton University",
      cv: "mycv.jpeg",
      coverLetter: "mycoverletter",
      skills: "My skills include communication skills and design."
    },
    {
      name: "Melisa Gakii",
      university: "University of Nairobi",
      cv: "mycv.jpeg",
      coverLetter: "mycoverletter",
      skills: "My skills include drawing and design."
    }
  ];

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    this.jobId = Number(this.route.snapshot.paramMap.get('jobId'));
    console.log("Applicants for job:", this.jobId);
  }
}
