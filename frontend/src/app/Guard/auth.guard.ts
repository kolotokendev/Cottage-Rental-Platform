import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router, private authService: AuthService) {}

// canActivate(route: ActivatedRouteSnapshot): boolean {
//   const tokenKey = Object.keys(route.data).find(key => key.startsWith('authToken'));
//   const result = tokenKey
//     ? ((route.data[tokenKey] === this.authService.getToken(tokenKey)) && this.authService.isAuthenticated())
//     : this.authService.isAuthenticated();

//   if (!result) {
//     this.router.navigate(['']);
//     return false;
//   }
//   return true;
// }


canActivate(route: ActivatedRouteSnapshot): boolean {
  const tokenKeys = Object.keys(route.data).filter(key => key.startsWith('authToken'));

  const allTokensValid = tokenKeys.every(key =>
    route.data[key] === this.authService.getToken(key)
  );

  const result = allTokensValid ;

  if (!result) {
    this.router.navigate(['']);
    return false;
  }

  return true;
}



}
