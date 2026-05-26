import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-floating-support',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule],
  template: `
    <a routerLink="/support" class="fixed bottom-8 right-8 z-[200] p-4 bg-pink-600 text-white rounded-full shadow-2xl hover:bg-pink-700 transition-all transform hover:scale-110 active:scale-90 group">
      <lucide-icon name="help-circle" class="w-8 h-8"></lucide-icon>
      <span class="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-inherit px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
        ¿Necesitas ayuda?
      </span>
    </a>
  `
})
export class FloatingSupportComponent {}
