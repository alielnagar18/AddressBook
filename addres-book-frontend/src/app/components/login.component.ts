import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {
  username = '';
  password = '';
  error = '';

  constructor(private auth: AuthService, private router: Router){}

  submit(){
    this.auth.login(this.username, this.password).subscribe({
      next: () => this.router.navigate(['/contacts']),
      error: () => this.error = 'Invalid username or password'
    });
  }
}
