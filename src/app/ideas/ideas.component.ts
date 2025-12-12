import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IdeaService } from './idea.service';
import { marked } from 'marked';

@Component({
    selector: 'app-ideas',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './ideas.component.html',
    styleUrl: './ideas.component.css'
})
export class IdeasComponent {
    private ideaService = inject(IdeaService);

    ideas = this.ideaService.ideas;
    generatingIds = this.ideaService.generatingIds;
    visiblePromptIds = new Set<string>();
    newIdeaContent = '';

    constructor() {
        this.ideaService.loadIdeas();
    }

    addIdea() {
        if (this.newIdeaContent.trim()) {
            this.ideaService.addIdea(this.newIdeaContent);
            this.newIdeaContent = '';
        }
    }

    deleteIdea(id: string) {
        this.ideaService.deleteIdea(id);
    }

    generatePrompt(id: string) {
        this.ideaService.generatePrompt(id);
        this.visiblePromptIds.add(id); // Auto-show on generate
    }

    togglePromptVisibility(id: string) {
        if (this.visiblePromptIds.has(id)) {
            this.visiblePromptIds.delete(id);
        } else {
            this.visiblePromptIds.add(id);
        }
    }

    parseMarkdown(content: string): string {
        return marked.parse(content) as string;
    }
}
