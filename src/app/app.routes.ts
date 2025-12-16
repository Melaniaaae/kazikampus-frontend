import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { SignupStudentComponent } from './pages/sign-up-student/sign-up-student';
import { SignupProviderComponent } from './pages/sign-up-provider/sign-up-provider';
import { Studentdashboard } from './pages/studentdashboard/studentdashboard';
import { BrowseGigsComponent } from './pages/browsegigs/browsegigs'; 
import { GigDetailsComponent } from './pages/gigdetails/gigdetails';
import { CurrentApplicationsComponent } from './pages/currentapplications/currentapplications';
import { Profile } from './pages/profile/profile';
import { Providerdashboard } from './pages/providerdashboard/providerdashboard';
import { Postlistings } from './pages/postlistings/postlistings';
import { Applicants } from './pages/applicants/applicants';
import { ProviderProfileComponent } from './pages/providerprofile/providerprofile';

export const routes: Routes = [
    // Default route: Redirect empty path to login
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Your pages
  { path: 'login', component: LoginComponent },
  { path: 'sign-up-student', component: SignupStudentComponent },
  { path: 'sign-up-provider', component: SignupProviderComponent },
  {path:'studentdashboard', component: Studentdashboard},
  {path:'browsegigs', component:BrowseGigsComponent},
  {path:'gigdetails/:id', component:GigDetailsComponent},
  {path:'currentapplications', component:CurrentApplicationsComponent},
  {path:'profile', component:Profile},
  {path:'providerdashboard', component:Providerdashboard},
  {path:'postlistings', component:Postlistings},
  {path:'applicants/:jobId', component:Applicants},
  {path:'providerprofile', component:ProviderProfileComponent},

  // Wildcard route: Redirect unknown URLs to login (optional)
  { path: '**', redirectTo: 'login'}
];
