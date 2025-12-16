import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Router,RouterModule } from '@angular/router';

@Component({
  selector: 'app-provider-signup',
  standalone: true,                            // <-- IMPORTANT
  imports: [ReactiveFormsModule, RouterLink],              // <-- REQUIRED for formGroup
  templateUrl: './sign-up-provider.html',
  styleUrls: ['./sign-up-provider.scss']
})
export class SignupProviderComponent {
  signupForm: FormGroup;
 form!: FormGroup; 
 
  constructor(private fb: FormBuilder,  private router: Router) {
    this.signupForm = this.fb.group({
      businessName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      confirm: ['', Validators.required],
    });
  }

 onSubmit() {
  if (this.signupForm.valid) {
    this.router.navigate(['/providerdashboard']);
  }
}
}
