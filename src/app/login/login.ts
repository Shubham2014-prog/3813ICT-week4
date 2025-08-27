import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common'; 

type LoginResponse = {
  valid: boolean;
  username?: string;
  birthdate?: string;
  age?: number;
  email?: string;
};

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule, HttpClientModule], // ✅ add CommonModule + HttpClientModule
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  model = { email: '', password: '' };
  loginError = false;
  loading = false;

  constructor(private http: HttpClient, private router: Router) {}

  onLogin() {
    this.loginError = false;
    this.loading = true;

    this.http.post<LoginResponse>('http://localhost:4000/api/auth', {
      email: this.model.email,
      password: this.model.password
    }).subscribe({
      next: (res) => {
        this.loading = false;
        if (res.valid) {
          // store user in localStorage (as a string)
          const user = {
            username: res.username!,
            birthdate: res.birthdate!,
            age: res.age!,
            email: res.email!,
            valid: true
          };
          localStorage.setItem('currentUser', JSON.stringify(user));
          this.router.navigate(['/profile']);
        } else {
          this.loginError = true;
        }
      },
      error: () => {
        this.loading = false;
        this.loginError = true;
      }
    });
  }
}


// import { Component } from '@angular/core';
// import { FormsModule } from '@angular/forms';
// import { Router } from '@angular/router';

// type User = { email: string; password: string };

// @Component({
//   selector: 'app-login',
//   standalone: true,
//   imports: [FormsModule],
//   templateUrl: './login.html',
// })
// export class Login {
//   model = { email: '', password: '' };
//   loginError = false;

//   private users: User[] = [
//     { email: 'john@demo.com', password: '123' },
//     { email: 'jane@demo.com', password: 'abc' },
//     { email: 'admin@demo.com', password: 'admin' }
//   ];

//   constructor(private router: Router) {}

//   onLogin() {
//     const email = this.model.email.trim().toLowerCase();
//     const pass = this.model.password;

//     const isValid = this.users.some(u => u.email === email && u.password === pass);

//     if (isValid) {
//       this.loginError = false;
//       this.router.navigate(['/profile']);
//     } else {
//       this.loginError = true;
//     }
//   }
// }
