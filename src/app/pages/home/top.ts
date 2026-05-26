import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-home-top',
  standalone: true,
  imports: [CommonModule, TranslateModule, LucideAngularModule],
  template: `
    <section class="py-24 max-w-7xl mx-auto px-4">
      <h2 class="text-4xl font-heading text-center mb-12 uppercase tracking-[0.2em] font-bold">
        {{ 'HOME.TOP_PROMOS' | translate }}
      </h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <div *ngFor="let product of products" class="group relative overflow-hidden rounded-3xl border border-pink-500/10 hover:border-pink-500/50 transition-all duration-500 hover:shadow-2xl bg-inherit">
           <div class="aspect-square overflow-hidden">
             <img [src]="product.img" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Product">
           </div>
           <div class="p-6">
              <div class="flex justify-between items-center mb-2">
                <span class="text-xs font-bold uppercase tracking-widest text-pink-500">Premium</span>
                <lucide-icon name="star" class="w-4 h-4 text-yellow-500"></lucide-icon>
              </div>
              <h3 class="text-xl font-bold uppercase tracking-tight h-14 line-clamp-2">
                {{ 'TOP_PROMOS.' + product.key + '_NAME' | translate }}
              </h3>
              <p class="text-2xl font-bold text-pink-600 mt-2">
                $ {{ 'TOP_PROMOS.' + product.key + '_PRICE' | translate }}
              </p>
              <button class="w-full mt-4 py-3 rounded-xl border border-pink-500/30 font-bold uppercase text-xs tracking-widest hover:bg-pink-500 hover:text-white transition-all">
                {{ 'TOP_PROMOS.VIEW_DETAILS' | translate }}
              </button>
           </div>
        </div>
      </div>
    </section>
  `
})
export class HomeTopComponent {
  products = [
    { id: 1, key: 'P1', img: 'https://images.unsplash.com/photo-1562184552-997c461abbe6?q=80&w=400&auto=format&fit=crop' },
    { id: 2, key: 'P2', img: 'https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?q=80&w=400&auto=format&fit=crop' },
    { id: 3, key: 'P3', img: 'https://images.unsplash.com/photo-1615840287214-7ff58936c4cf?q=80&w=400&auto=format&fit=crop' },
    { id: 4, key: 'P4', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=400&auto=format&fit=crop' },
    { id: 5, key: 'P5', img: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=400&auto=format&fit=crop' },
    { id: 6, key: 'P6', img: 'https://images.unsplash.com/photo-1562619425-c307bb83bc42?q=80&w=400&auto=format&fit=crop' }
  ];
}
