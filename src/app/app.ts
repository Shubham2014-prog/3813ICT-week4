// import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';

// @Component({
//   selector: 'app-root',
//   imports: [RouterOutlet],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {
//   protected readonly title = signal('week3');
// }

// import { Component, signal } from '@angular/core';
// import { RouterOutlet, RouterLink } from '@angular/router';

// @Component({
//   selector: 'app-root',
//   standalone: true,      
//   imports: [RouterOutlet, RouterLink],  // ✅ add RouterLink here
//   templateUrl: './app.html',
//   styleUrls: ['./app.css']  
// })
// export class App {
//   protected readonly title = signal('week3');
// }
// src/app/app.ts
import { Component, signal } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';   // ✅ for *ngIf / *ngFor

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule], // ✅ add CommonModule
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('week3');

  constructor(private router: Router) {}

  get isLoggedIn() {
    return !!localStorage.getItem('currentUser');
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }
}
