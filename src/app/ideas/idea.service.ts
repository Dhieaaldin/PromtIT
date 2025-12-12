import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Idea } from './idea.model';
import { AuthService } from '../auth/auth.service';

@Injectable({
    providedIn: 'root'
})
export class IdeaService {
    private http = inject(HttpClient);
    private authService = inject(AuthService);
    private apiUrl = 'http://localhost:3000/api/ideas';

    ideas = signal<Idea[]>([]);
    generatingIds = signal<Set<string>>(new Set());

    private get headers() {
        return new HttpHeaders({
            'Authorization': `Bearer ${this.authService.getToken()}`
        });
    }

    loadIdeas() {
        this.http.get<Idea[]>(this.apiUrl, { headers: this.headers })
            .subscribe(ideas => this.ideas.set(ideas));
    }

    addIdea(content: string) {
        this.http.post<Idea>(this.apiUrl, { content }, { headers: this.headers })
            .subscribe(newIdea => {
                this.ideas.update(ideas => [newIdea, ...ideas]);
            });
    }

    deleteIdea(id: string) {
        this.http.delete(`${this.apiUrl}/${id}`, { headers: this.headers })
            .subscribe(() => {
                this.ideas.update(ideas => ideas.filter(i => i.id !== id));
            });
    }

    generatePrompt(id: string) {
        this.generatingIds.update(ids => {
            const newIds = new Set(ids);
            newIds.add(id);
            return newIds;
        });

        this.http.post<Idea>(`${this.apiUrl}/${id}/generate`, {}, { headers: this.headers })
            .subscribe({
                next: (updatedIdea) => {
                    this.ideas.update(ideas =>
                        ideas.map(idea => idea.id === id ? updatedIdea : idea)
                    );
                    this.generatingIds.update(ids => {
                        const newIds = new Set(ids);
                        newIds.delete(id);
                        return newIds;
                    });
                },
                error: () => {
                    this.generatingIds.update(ids => {
                        const newIds = new Set(ids);
                        newIds.delete(id);
                        return newIds;
                    });
                    alert('Failed to generate prompt');
                }
            });
    }
}
