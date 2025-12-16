import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-provider-profile',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './providerprofile.html',
  styleUrls: ['./providerprofile.scss']
})
export class ProviderProfileComponent {

  provider = {
    name: 'Techhub Kenya',
    email: 'techhub@gmail.com',
    phone: '0735649760',
    password: 'tech.Hub4'
  };
userName: any;

   changeEmail() {
    console.log('Change email clicked');
  }
  changePhone() {
    console.log('Change phone number clicked');
  }

  changePassword() {
    console.log('Change password clicked');
  }
}
