import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { GigService } from '../../service/gigservice';
import { Gig } from '../../models/gig';

@Component({
  selector: 'app-gig-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './gigdetails.html',
  styleUrls: ['./gigdetails.scss']
})
export class GigDetailsComponent {

  gig!: Gig;


  constructor(
    private route: ActivatedRoute,
    private gigService: GigService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
     this.gig = this.gigService.getGigById(id)!;

    console.log("GigDetails Loaded:", this.gig);
  }
}
