import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-home-main',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  template: `
    <section class="min-h-screen flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
      <div class="absolute inset-0 z-0 opacity-10 pointer-events-none">
         <img src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2070&auto=format&fit=crop" class="w-full h-full object-cover" alt="Background">
      </div>
      <div class="z-10 animate-fade-in">
        <h1 class="logo-font text-7xl md:text-9xl text-pink-500 drop-shadow-2xl">PintuCord</h1>
        <p class="text-xl md:text-3xl font-heading tracking-[0.2em] uppercase mt-4 opacity-80">
          {{ 'HOME.SLOGAN' | translate }}
        </p>
        <div class="mt-12 flex gap-4 justify-center">
           <button class="px-8 py-3 bg-pink-600 text-white rounded-full font-bold hover:bg-pink-700 transition-all transform hover:scale-105 shadow-xl">
             {{ 'NAV.CATALOG' | translate }}
           </button>
        </div>
      </div>
    </section>
  `
})
export class HomeMainComponent {}
