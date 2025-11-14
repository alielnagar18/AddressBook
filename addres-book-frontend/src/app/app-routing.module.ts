import { Routes } from '@angular/router';
import { LoginComponent } from './components/login.component';
import { SignupComponent } from './components/signup.component';
import { ContactsListComponent } from './components/contacts-list.component';
import { ContactFormComponent } from './components/contact-form.component';
import { AuthGuard } from './services/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },

  { path: 'contacts', component: ContactsListComponent, canActivate: [AuthGuard] },
  { path: 'contacts/add', component: ContactFormComponent, canActivate: [AuthGuard] },
  { path: 'contacts/edit/:id', component: ContactFormComponent, canActivate: [AuthGuard] },

  { path: '', redirectTo: 'login', pathMatch: 'full' }
];
