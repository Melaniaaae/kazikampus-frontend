import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-post-listing',
  standalone:true,
  templateUrl: './postlistings.html',
  styleUrls: ['./postlistings.scss'],
  imports:[FormsModule, RouterLink],
})
export class Postlistings {

  form: any = {
    job: '',
    business: '',
    shortDesc: '',
    fullDesc: '',
    location: '',
    payment: '',
    expiry: ''
  };

  constructor(private router: Router) {}

  submitListing() {
    console.log('Listing posted:', this.form);
    this.router.navigate(['/providerdashboard']);
  }
}