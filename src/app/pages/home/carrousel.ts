import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-home-carrousel',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, TranslateModule],
  template: `
    <section class="relative h-[600px] w-full overflow-hidden group">
      <div class="flex h-full transition-transform duration-700 ease-in-out" [style.transform]="'translateX(-' + currentSlide * 100 + '%)'">
        <div *ngFor="let slide of slides" class="min-w-full h-full relative">
          <img [src]="slide.img" class="w-full h-full object-cover" alt="Carousel image">
          <div class="absolute inset-0 bg-black/40 flex items-center justify-center">
             <div class="text-center text-white px-4">
               <h2 class="text-5xl md:text-7xl font-heading font-bold uppercase tracking-tighter mb-4 animate-fade-in-up">
                 {{ slide.title | translate }}
               </h2>
               <p class="text-xl md:text-2xl opacity-80 max-w-2xl mx-auto uppercase tracking-widest animate-fade-in">
                 {{ slide.desc | translate }}
               </p>
             </div>
          </div>
        </div>
      </div>

      <!-- Controls -->
      <button (click)="prev()" class="absolute left-4 top-1/2 -translate-y-1/2 p-4 rounded-full bg-white/10 backdrop-blur hover:bg-white/20 transition-all opacity-0 group-hover:opacity-100">
        <lucide-icon name="chevron-left" class="w-6 h-6 text-white"></lucide-icon>
      </button>
      <button (click)="next()" class="absolute right-4 top-1/2 -translate-y-1/2 p-4 rounded-full bg-white/10 backdrop-blur hover:bg-white/20 transition-all opacity-0 group-hover:opacity-100">
        <lucide-icon name="chevron-right" class="w-6 h-6 text-white"></lucide-icon>
      </button>

      <!-- Indicators -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4">
        <button *ngFor="let slide of slides; let i = index" (click)="currentSlide = i" class="w-3 h-3 rounded-full transition-all" [class.bg-pink-500]="currentSlide === i" [class.bg-white/30]="currentSlide !== i" [class.scale-125]="currentSlide === i"></button>
      </div>
    </section>
  `
})
export class HomeCarrouselComponent implements OnInit, OnDestroy {
  slides = [
    {
      img: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?q=80&w=2070&auto=format&fit=crop',
      title: 'CARROUSEL.TITLE_1',
      desc: 'CARROUSEL.DESC_1'
    },
    {
      img: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070&auto=format&fit=crop',
      title: 'CARROUSEL.TITLE_2',
      desc: 'CARROUSEL.DESC_2'
    }
  ];
  currentSlide = 0;
  interval: any;

  ngOnInit() {
    this.startAutoSlide();
  }

  ngOnDestroy() {
    if (this.interval) clearInterval(this.interval);
  }

  startAutoSlide() {
    this.interval = setInterval(() => this.next(), 6000);
  }

  next() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  prev() {
    this.currentSlide = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
  }
}
