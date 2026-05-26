import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-home-pays',
  standalone: true,
  imports: [CommonModule, TranslateModule, LucideAngularModule],
  template: `
    <section class="py-24 max-w-6xl mx-auto px-4 text-center">
      <h2 class="text-4xl font-heading mb-12 uppercase tracking-[0.2em] font-bold">
        {{ 'HOME.PAY_METHODS' | translate }}
      </h2>
      <div class="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
         <div class="flex flex-col items-center gap-2">
            <lucide-icon name="credit-card" class="w-12 h-12"></lucide-icon>
            <span class="text-xs font-bold uppercase tracking-widest">{{ 'HOME.PAY_MASTERCARD' | translate }}</span>
         </div>
         <div class="flex flex-col items-center gap-2">
            <lucide-icon name="shopping-bag" class="w-12 h-12"></lucide-icon>
            <span class="text-xs font-bold uppercase tracking-widest">{{ 'HOME.PAY_MERCADOPAGO' | translate }}</span>
         </div>
         <div class="flex flex-col items-center gap-2">
            <lucide-icon name="calendar" class="w-12 h-12"></lucide-icon>
            <span class="text-xs font-bold uppercase tracking-widest">{{ 'HOME.PAY_CORDOBESA' | translate }}</span>
         </div>
      </div>
      <p class="mt-12 text-pink-500 font-bold tracking-widest uppercase">{{ 'HOME.PAY_INSTALLMENTS' | translate }}</p>
    </section>
  `
})
export class HomePaysComponent {}
