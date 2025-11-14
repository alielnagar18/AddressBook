import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {

  showLogout = true;

  constructor(public auth: AuthService, private router: Router) {}

  ngOnInit() {
    this.router.events.subscribe(() => {
      const currentUrl = this.router.url;

      // Hide logout button on login and signup
      if (currentUrl.includes('/login') || currentUrl.includes('/signup')) {
        this.showLogout = false;
      } else {
        this.showLogout = true;
      }
    });
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
