import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  setToken(key: string, value: string) {
    sessionStorage.setItem(key, value);
  }

  getToken(key: string): string | null {
    return sessionStorage.getItem(key);
  }

  clearToken(key: string) {
    sessionStorage.removeItem(key);
  }

  clearTokens() {
    sessionStorage.clear();
  }

}
