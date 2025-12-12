import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private http = inject(HttpClient);
    private router = inject(Router);
    private apiUrl = 'http://localhost:3006/api/auth';


    isAuthenticated = signal<boolean>(!!localStorage.getItem('token'));

    login(credentials: any) {
        return this.http.post<{ token: string }>(`${this.apiUrl}/login`, credentials).pipe(
            tap(res => {
                localStorage.setItem('token', res.token);
                this.isAuthenticated.set(true);
                this.router.navigate(['/']);
            })
        );
    }

    register(credentials: any) {
        return this.http.post(`${this.apiUrl}/register`, credentials);
    }

    logout() {
        localStorage.removeItem('token');
        this.isAuthenticated.set(false);
        this.router.navigate(['/login']);
    }

    getToken() {
        return localStorage.getItem('token');
    }
}
