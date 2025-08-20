import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

type User = { email: string; password: string };

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
})
export class Login {
  model = { email: '', password: '' };
  loginError = false;

  private users: User[] = [
    { email: 'john@demo.com', password: '123' },
    { email: 'jane@demo.com', password: 'abc' },
    { email: 'admin@demo.com', password: 'admin' }
  ];

  constructor(private router: Router) {}

  onLogin() {
    const email = this.model.email.trim().toLowerCase();
    const pass = this.model.password;

    const isValid = this.users.some(u => u.email === email && u.password === pass);

    if (isValid) {
      this.loginError = false;
      this.router.navigate(['/profile']);
    } else {
      this.loginError = true;
    }
  }
}
