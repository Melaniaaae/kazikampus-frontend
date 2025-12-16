import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { GigService } from '../../service/gigservice';
import { Gig } from '../../models/gig';


@Component({
  selector: 'app-studentdashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './studentdashboard.html',
  styleUrl: './studentdashboard.scss',
})
export class Studentdashboard {

  newGigs: Gig[] = [];
recommendedGigs: Gig[] = [];
savedGigs: Gig[] = [];

  constructor(private gigService: GigService) {}

  ngOnInit() {
    this.newGigs = this.gigService.getNewGigs();
    this.recommendedGigs = this.gigService.getRecommendedGigs();
    this.savedGigs = this.gigService.getSavedGigs();
  }
}
   