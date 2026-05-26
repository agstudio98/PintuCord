import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-home-slogans',
  standalone: true,
  imports: [CommonModule, TranslateModule, LucideAngularModule],
  template: `
    <section class="py-16 bg-pink-500/5">
      <div class="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="flex flex-col items-center text-center p-8 rounded-2xl border border-pink-500/10 hover:bg-pink-500/10 transition-colors">
          <lucide-icon name="shopping-bag" class="w-12 h-12 text-pink-500 mb-4"></lucide-icon>
          <h3 class="text-xl font-bold uppercase tracking-widest mb-2">{{ 'SLOGANS.T1' | translate }}</h3>
          <p class="opacity-70 text-sm">{{ 'SLOGANS.D1' | translate }}</p>
        </div>
        <div class="flex flex-col items-center text-center p-8 rounded-2xl border border-pink-500/10 hover:bg-pink-500/10 transition-colors">
          <lucide-icon name="palette" class="w-12 h-12 text-pink-500 mb-4"></lucide-icon>
          <h3 class="text-xl font-bold uppercase tracking-widest mb-2">{{ 'SLOGANS.T2' | translate }}</h3>
          <p class="opacity-70 text-sm">{{ 'SLOGANS.D2' | translate }}</p>
        </div>
        <div class="flex flex-col items-center text-center p-8 rounded-2xl border border-pink-500/10 hover:bg-pink-500/10 transition-colors">
          <lucide-icon name="send" class="w-12 h-12 text-pink-500 mb-4"></lucide-icon>
          <h3 class="text-xl font-bold uppercase tracking-widest mb-2">{{ 'SLOGANS.T3' | translate }}</h3>
          <p class="opacity-70 text-sm">{{ 'SLOGANS.D3' | translate }}</p>
        </div>
      </div>
    </section>
  `
})
export class HomeSlogansComponent {}
