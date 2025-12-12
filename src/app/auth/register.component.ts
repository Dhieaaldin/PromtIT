import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth/auth.service';
import { Router, RouterLink } from '@angular/router';

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterLink],
    template: `
    <div class="auth-container">
      <div class="card auth-card">
        <h2>Create Account</h2>
        <form (ngSubmit)="onSubmit()">
          <input 
            type="text" 
            [(ngModel)]="username" 
            name="username" 
            placeholder="Username" 
            class="input"
            required
          >
          <input 
            type="password" 
            [(ngModel)]="password" 
            name="password" 
            placeholder="Password" 
            class="input"
            required
          >
          <button type="submit" class="btn btn-primary w-full">Sign Up</button>
        </form>
        <p class="mt-4 text-center text-sm">
          Already have an account? <a routerLink="/login" class="text-primary">Login</a>
        </p>
      </div>
    </div>
  `,
    styles: [`
    .auth-container { display: flex; justify-content: center; align-items: center; min-height: 80vh; }
    .auth-card { width: 100%; max-width: 400px; }
    .w-full { width: 100%; }
    .text-center { text-align: center; }
    .text-sm { font-size: 0.875rem; }
    .text-primary { color: var(--primary-color); text-decoration: none; font-weight: 500; }
  `]
})
export class RegisterComponent {
    username = '';
    password = '';
    private authService = inject(AuthService);
    private router = inject(Router);

    onSubmit() {
        this.authService.register({ username: this.username, password: this.password })
            .subscribe({
                next: () => {
                    alert('Registration successful! Please login.');
                    this.router.navigate(['/login']);
                },
                error: () => alert('Registration failed. Username might be taken.')
            });
    }
}
