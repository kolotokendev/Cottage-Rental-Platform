import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { SharedService } from './services/shared.service';
import { AuthService } from './Guard/auth.service';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ CommonModule, RouterOutlet, RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent  {

  isOwner:boolean=false;
  isTourist:boolean=false;
  isAdmin:boolean=false;
  isGuest:boolean=false;
  //currentRoute: string = '';
  constructor(private router: Router, private shared: SharedService, private authService: AuthService){}

  ngAfterViewInit() {
    this.shared.showOwnerMenu$.subscribe(v => { this.isOwner = v;  });
    this.shared.showTouristMenu$.subscribe(v => { this.isTourist = v;  });
    this.shared.showAdminMenu$.subscribe(v => { this.isAdmin = v;  });
    this.shared.showGuestMenu$.subscribe(v => { this.isGuest = v;  });
 }

 menuOpen = false;

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

 logout() {
  this.isOwner = false;
  this.isTourist = false;
  this.isAdmin = false;
  this.isGuest = false;
  localStorage.removeItem('currentUser');
  this.authService.clearTokens();
}
}
