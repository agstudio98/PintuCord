import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { LucideAngularModule } from 'lucide-angular';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-catalog-filter',
  standalone: true,
  imports: [CommonModule, TranslateModule, LucideAngularModule, FormsModule],
  template: `
    <div class="mb-12 flex flex-col md:flex-row gap-4 items-center justify-between bg-pink-500/5 p-6 rounded-3xl border border-pink-500/10">
      <div class="relative w-full md:w-96">
        <lucide-icon name="search" class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-pink-500 opacity-50"></lucide-icon>
        <input 
          type="text" 
          [(ngModel)]="searchQuery" 
          (input)="onSearch()"
          class="w-full pl-12 pr-4 py-3 rounded-2xl bg-white/5 border border-pink-500/20 focus:border-pink-500 outline-none transition-all font-body text-zinc-900 dark:text-white"
          [placeholder]="'CATALOG.SEARCH_PLACEHOLDER' | translate"
        >
      </div>
      <div class="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
        <button 
          *ngFor="let cat of categories" 
          (click)="selectCategory(cat.key)"
          [class.bg-pink-500]="activeCategory === cat.key"
          [class.text-white]="activeCategory === cat.key"
          [class.shadow-lg]="activeCategory === cat.key"
          [class.shadow-pink-500/30]="activeCategory === cat.key"
          class="px-6 py-2 rounded-full border border-pink-500/20 text-[10px] font-black uppercase tracking-widest hover:border-pink-500 transition-all whitespace-nowrap"
        >
          {{ 'CATALOG.CAT_' + cat.key | translate }}
        </button>
      </div>
    </div>
  `
})
export class CatalogFilterComponent {
  searchQuery = '';
  activeCategory = 'ALL';
  categories = [
    { key: 'ALL' },
    { key: 'PAINTS' },
    { key: 'TOOLS' },
    { key: 'ACCESSORIES' },
    { key: 'EXTERIOR' },
    { key: 'INTERIOR' }
  ];

  @Output() search = new EventEmitter<string>();
  @Output() category = new EventEmitter<string>();

  onSearch() {
    this.search.emit(this.searchQuery);
  }

  selectCategory(key: string) {
    this.activeCategory = key;
    this.category.emit(key);
  }
}
