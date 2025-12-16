import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-student-signup',
  standalone: true,                           // <-- REQUIRED for standalone apps
  imports: [ReactiveFormsModule, RouterLink],             // <-- REQUIRED for formGroup & formControlName
  templateUrl: './sign-up-student.html',
  styleUrls: ['./sign-up-student.scss']
})
export class SignupStudentComponent {
  signupForm: FormGroup;
  router: any;

  constructor(private fb: FormBuilder) {
    this.signupForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      confirm: ['', Validators.required],
    });
  }

  onSubmit() {
  if (this.signupForm.valid) {
    this.router.navigate(['/studentdashboard']);
  }
}
}