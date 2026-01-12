import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from './../services/auth';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard implements CanActivate {

  constructor(private auth: AuthService, private router: Router) {}

  canActivate(): boolean {
    const isAdmin = this.auth.isAdmin();

    if (!isAdmin) {
      this.router.navigate(['/home']); // 🚫 Si no es admin lo regresamos a home
      return false;
    }

    return true;
  }
}
