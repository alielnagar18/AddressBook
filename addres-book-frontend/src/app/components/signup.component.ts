import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html'
})
export class SignupComponent {
  username = '';
  password = '';
  error = '';
  message = '';

  constructor(private auth: AuthService, private router: Router){}

  submit(){
    this.auth.register(this.username, this.password).subscribe({
      next: () => {
        this.message = 'Account created successfully!';
        setTimeout(() => this.router.navigate(['/login']), 1000);
      },
      error: () => this.error = 'Registration failed'
    });
  }
}
