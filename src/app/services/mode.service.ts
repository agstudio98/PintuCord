import { Injectable, signal, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class ModeService {
  isDarkMode = signal(false);

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  toggleMode() {
    this.isDarkMode.set(!this.isDarkMode());
    this.updateBodyClass();
  }

  updateBodyClass() {
    // Comprobación doble para evitar errores en SSR de Angular 17+
    if (isPlatformBrowser(this.platformId) && typeof document !== 'undefined') {
      if (this.isDarkMode()) {
        document.body.classList.add('night-mode');
        document.body.classList.remove('day-mode');
      } else {
        document.body.classList.add('day-mode');
        document.body.classList.remove('night-mode');
      }
    }
  }
}
