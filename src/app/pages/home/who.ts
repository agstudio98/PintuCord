import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-home-who',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  template: `
    <section class="max-w-6xl mx-auto py-24 px-4 grid md:grid-cols-2 gap-12 items-center">
      <div class="relative group">
         <img src="https://images.unsplash.com/photo-1595113316349-9fa4ee24f884?q=80&w=2072&auto=format&fit=crop" class="rounded-2xl shadow-2xl transition-transform duration-500 group-hover:scale-105" [alt]="'HOME.TITLE' | translate">
         <div class="absolute -bottom-6 -right-6 bg-pink-600 text-white p-6 rounded-xl hidden md:block">
            <p class="text-4xl font-bold">20+</p>
            <p class="text-xs uppercase tracking-widest">{{ 'HOME.EXPERIENCE' | translate }}</p>
         </div>
      </div>
      <div class="space-y-6">
        <h2 class="text-5xl font-heading text-pink-500 font-bold uppercase tracking-tighter">
          {{ 'HOME.WHO_WE_ARE' | translate }}
        </h2>
        <p class="text-lg leading-relaxed opacity-80">
          {{ 'HOME.WHO_WE_ARE_TEXT' | translate }}
        </p>
        <div class="flex gap-4 grayscale opacity-60 hover:grayscale-0 transition-all">
           <span class="font-bold border px-4 py-2 rounded-lg border-gray-500/20">FADEPA</span>
           <span class="font-bold border px-4 py-2 rounded-lg border-gray-500/20">NELSON</span>
           <span class="font-bold border px-4 py-2 rounded-lg border-gray-500/20">TERSUAVE</span>
        </div>
      </div>
    </section>
  `
})
export class HomeWhoComponent {}
