import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SupportFilterComponent } from './Filter';
import { SupportChatComponent } from './Chat';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-support',
  standalone: true,
  imports: [CommonModule, SupportFilterComponent, SupportChatComponent, TranslateModule],
  template: `
    <div class="max-w-7xl mx-auto px-4 py-16 animate-fade-in">
      <header class="mb-16 text-center">
        <h1 class="text-6xl font-heading font-bold uppercase tracking-widest text-pink-500 mb-4">{{ 'SUPPORT.TITLE' | translate }}</h1>
        <p class="opacity-60 uppercase tracking-[0.3em] text-sm font-bold">{{ 'SUPPORT.SUBTITLE' | translate }}</p>
      </header>
      
      <div class="grid lg:grid-cols-2 gap-12 items-start">
         <app-support-filter></app-support-filter>
         <app-support-chat></app-support-chat>
      </div>
    </div>
  `
})
export class SupportComponent {}
