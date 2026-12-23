import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class InactivityService {
  private timeout: any;
  private readonly timeoutDuration = 10 * 60 * 1000; // 10 minutes in milliseconds
    //  private readonly timeoutDuration = 2 * 60 * 1000; // 2 minutes in milliseconds

  constructor(private router: Router) {
    this.startInactivityTimer();
    this.addEventListeners();
  }

  private startInactivityTimer() {
    this.clearTimeout();
    this.timeout = setTimeout(() => {
      this.logout();
    }, this.timeoutDuration);
  }

  private clearTimeout() {
    if (this.timeout) {
      clearTimeout(this.timeout);
    }
  }

  private addEventListeners() {
    const events = ['mousemove', 'mousedown', 'keypress', 'touchstart'];
    events.forEach((event) =>
      window.addEventListener(event, () => this.resetTimer())
    );
  }

  private resetTimer() {
    this.startInactivityTimer();
  }

  private logout() {
    // Clear any user-related data here, e.g., localStorage, sessionStorage
    localStorage.clear();

    // Redirect to the login page
    this.router.navigate(['/login']);
  }
}
