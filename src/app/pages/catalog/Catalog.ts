import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CatalogMainComponent } from './Main';
import { CatalogFilterComponent } from './Filter';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, CatalogMainComponent, CatalogFilterComponent, TranslateModule],
  template: `
    <div class="max-w-7xl mx-auto px-4 py-16 animate-fade-in">
      <header class="mb-16 text-center">
        <h1 class="text-6xl font-heading font-bold uppercase tracking-widest text-pink-500 mb-4">{{ 'CATALOG.MAIN_TITLE' | translate }}</h1>
        <p class="opacity-60 uppercase tracking-[0.3em] text-sm">{{ 'CATALOG.SUBTITLE' | translate }}</p>
      </header>
      
      <app-catalog-filter (search)="onSearch($event)" (category)="onCategory($event)"></app-catalog-filter>
      <app-catalog-main [query]="searchQuery" [category]="activeCategory"></app-catalog-main>
    </div>
  `
})
export class CatalogComponent {
  searchQuery = '';
  activeCategory = 'ALL';

  onSearch(query: string) {
    this.searchQuery = query;
  }

  onCategory(category: string) {
    this.activeCategory = category;
  }
}
