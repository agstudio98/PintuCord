import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { LucideAngularModule } from 'lucide-angular';
import { ModeService } from '../services/mode.service';
import { LanguageService } from '../services/language.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, TranslateModule, LucideAngularModule],
  template: `
    <nav class="fixed top-0 left-0 w-full flex items-center justify-between p-4 shadow-lg z-[100] bg-white/70 dark:bg-black/70 backdrop-blur-md border-b border-gray-700/20 transition-all duration-300">
      <div class="flex items-center gap-4">
        <a routerLink="/" class="logo-font text-3xl font-bold tracking-tighter hover:scale-105 transition-transform text-pink-500">
          PintuCord
        </a>
      </div>

      <div class="hidden md:flex items-center gap-8">
        <a routerLink="/catalog" routerLinkActive="font-bold border-b-2" class="hover:text-pink-500 transition-colors uppercase tracking-widest text-sm">
          {{ 'NAV.CATALOG' | translate }}
        </a>
        <a routerLink="/support" routerLinkActive="font-bold border-b-2" class="hover:text-pink-500 transition-colors uppercase tracking-widest text-sm">
          {{ 'SUPPORT.TITLE' | translate }}
        </a>
      </div>

      <div class="flex items-center gap-2 sm:gap-4">
        <!-- Language Toggle -->
        <button (click)="langService.toggleLanguage()" class="p-2 rounded-full hover:bg-gray-500/10 transition-colors flex items-center gap-1" title="Change Language">
          <lucide-icon name="globe" class="w-5 h-5"></lucide-icon>
          <span class="text-xs font-bold uppercase">{{ langService.currentLang() }}</span>
        </button>

        <!-- Mode Toggle -->
        <button (click)="modeService.toggleMode()" class="p-2 rounded-full hover:bg-gray-500/10 transition-colors" title="Toggle Mode">
          <lucide-icon [name]="modeService.isDarkMode() ? 'sun' : 'moon'" class="w-5 h-5"></lucide-icon>
        </button>

        <!-- User Profile -->
        <a routerLink="/user" class="p-2 rounded-full hover:bg-gray-500/10 transition-colors" title="User Profile">
          <lucide-icon name="user" class="w-5 h-5"></lucide-icon>
        </a>
      </div>

      <!-- Mobile Menu Icons -->
      <div class="md:hidden flex items-center gap-1">
         <a routerLink="/catalog" class="p-2" title="Catalog">
            <lucide-icon name="palette" class="w-5 h-5"></lucide-icon>
         </a>
         <a routerLink="/support" class="p-2" [title]="'SUPPORT.NEED_HELP' | translate">
            <lucide-icon name="help-circle" class="w-5 h-5"></lucide-icon>
         </a>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  constructor(public modeService: ModeService, public langService: LanguageService) {}
}
