import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LoginService {
  constructor() {}

  private platformId = inject(PLATFORM_ID);

  login(email: string, password: string) {
    // Perform login logic here (e.g., API call, authentication)
    // For demonstration purposes, let's assume a simple validation
    //we suppose we have sucessful loggedin and got a token from the backend
    //we will store the token in local storage for future use
    localStorage.setItem('token', Math.random() + '');
  }

  isLoggedIn(): boolean {
    // Check if the user is logged in (e.g., check for a valid token)
    // For demonstration purposes, let's assume the user is logged in if a token exists in local storage
    if (!isPlatformBrowser(this.platformId)) {
    return false;
  }
  return Boolean(localStorage.getItem('token'));
  }
}
