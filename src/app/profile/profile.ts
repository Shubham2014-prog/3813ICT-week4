// src/app/profile/profile.ts
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

type ProfileModel = {
  username: string;
  birthdate: string;
  age: number | null;
  email: string;
  valid: boolean;
};

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class Profile implements OnInit {
  model: ProfileModel = {
    username: '',
    birthdate: '',
    age: null,
    email: '',
    valid: false
  };

  constructor(private router: Router) {}

  ngOnInit() {
    const raw = localStorage.getItem('currentUser');
    if (!raw) {
      this.router.navigate(['/login']);
      return;
    }
    try {
      const user = JSON.parse(raw);
      this.model = { ...user };
    } catch {
      localStorage.removeItem('currentUser');
      this.router.navigate(['/login']);
    }
  }

  save() {
    // save edits back to localStorage
    localStorage.setItem('currentUser', JSON.stringify(this.model));
    alert('Profile saved!');
  }
}
