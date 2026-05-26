import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-home-events',
  standalone: true,
  imports: [CommonModule, TranslateModule, LucideAngularModule],
  template: `
    <section class="py-24 bg-pink-600 text-white">
      <div class="max-w-6xl mx-auto px-4">
        <h2 class="text-4xl font-heading mb-12 uppercase tracking-widest text-center">
          {{ 'HOME.EVENTS' | translate }}
        </h2>
        <div class="grid md:grid-cols-2 gap-8">
           <div *ngFor="let event of events" class="bg-white/10 p-8 rounded-3xl backdrop-blur-lg flex gap-6 items-center border border-white/20 transition-all duration-300 hover:bg-white/20">
              <div class="bg-white text-pink-600 p-4 rounded-2xl text-center min-w-[80px]">
                 <span class="block text-3xl font-bold">{{ 'EVENTS.' + event.key + '_DATE' | translate }}</span>
                 <span class="text-xs uppercase font-bold">{{ 'EVENTS.' + event.key + '_MONTH' | translate }}</span>
              </div>
              <div>
                 <h3 class="text-2xl font-bold mb-2 uppercase">{{ 'EVENTS.' + event.key + '_TITLE' | translate }}</h3>
                 <p class="opacity-80 text-sm">{{ 'EVENTS.' + event.key + '_DESC' | translate }}</p>
              </div>
           </div>
        </div>
      </div>
    </section>
  `
})
export class HomeEventsComponent {
  events = [
    { key: 'E1' },
    { key: 'E2' }
  ];
}
