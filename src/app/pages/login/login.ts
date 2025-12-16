import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router'

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent {

  form!: FormGroup;  // <-- declared but not yet initialized

  constructor(private fb: FormBuilder, private router: Router) {   // <-- fb is initialized here
    this.form = this.fb.group({            // <-- form is safely initialized here
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    console.log(this.form.value);
    this.router.navigate(['/studentdashboard']);
  }
}
