import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  template: `
    <footer class="p-8 mt-12 border-t border-gray-700/20 text-center">
      <div class="max-w-4xl mx-auto space-y-4">
        <h3 class="logo-font text-2xl text-pink-500">PintuCord</h3>
        <p class="text-sm opacity-70 tracking-widest uppercase">
          {{ 'FOOTER.DESIGN_BY' | translate }}
        </p>
        <div class="flex justify-center gap-6 opacity-50">
           <a href="#" class="hover:text-pink-500">Instagram</a>
           <a href="#" class="hover:text-pink-500">Facebook</a>
           <a href="#" class="hover:text-pink-500">WhatsApp</a>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {}
