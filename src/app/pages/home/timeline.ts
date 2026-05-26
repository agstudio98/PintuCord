import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-home-timeline',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  template: `
    <section class="py-24 max-w-4xl mx-auto px-4">
      <h2 class="text-4xl font-heading text-center mb-16 uppercase tracking-widest animate-fade-in">
        {{ 'HOME.TIMELINE_TITLE' | translate }}
      </h2>
      <div class="space-y-12">
        <div *ngFor="let event of events" class="flex gap-8 items-start border-l-2 border-pink-500 pl-8 relative group transition-all duration-300 hover:pl-10">
          <div class="absolute -left-2 top-0 w-4 h-4 bg-pink-500 rounded-full group-hover:scale-125 transition-transform"></div>
          <div>
            <span class="text-pink-500 font-bold text-2xl">{{ event.year }}</span>
            <h3 class="text-xl font-bold mt-1 uppercase tracking-tight">
              {{ 'TIMELINE.' + event.key + '_TITLE' | translate }}
            </h3>
            <p class="opacity-70 mt-2">
              {{ 'TIMELINE.' + event.key + '_DESC' | translate }}
            </p>
          </div>
        </div>
      </div>
    </section>
  `
})
export class HomeTimelineComponent {
  events = [
    { year: '2005', key: 'T1' },
    { year: '2012', key: 'T2' },
    { year: '2026', key: 'T3' }
  ];
}
