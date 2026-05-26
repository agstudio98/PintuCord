import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-support-filter',
  standalone: true,
  imports: [CommonModule, TranslateModule, LucideAngularModule],
  template: `
    <div class="bg-pink-500/5 p-8 rounded-[40px] border border-pink-500/10 h-full">
      <div class="flex items-center gap-4 mb-8">
        <lucide-icon name="history" class="w-8 h-8 text-pink-500"></lucide-icon>
        <h2 class="text-2xl font-heading font-bold uppercase tracking-widest">{{ 'SUPPORT.CLAIMS_HISTORY' | translate }}</h2>
      </div>
      
      <div class="space-y-4">
        <div *ngFor="let claim of claims" class="p-6 rounded-3xl bg-inherit border border-pink-500/10 hover:border-pink-500/30 transition-all group">
           <div class="flex justify-between items-start mb-2">
              <span class="text-xs font-bold px-3 py-1 bg-pink-500 text-white rounded-full uppercase tracking-widest">#{{claim.id}}</span>
              <span class="text-[10px] opacity-40 font-bold uppercase">{{claim.date}}</span>
           </div>
           <h3 class="font-bold mb-1 uppercase tracking-tight">{{ 'SUPPORT.' + claim.titleKey | translate }}</h3>
           <p class="text-sm opacity-60 line-clamp-2">{{ 'SUPPORT.' + claim.descKey | translate }}</p>
           <div class="mt-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest" [class.text-green-500]="claim.status === 'Resolved'" [class.text-yellow-500]="claim.status === 'In Progress'">
              <div class="w-2 h-2 rounded-full bg-current"></div>
              {{ 'SUPPORT.STATUS_' + claim.status.toUpperCase().replace(' ', '_') | translate }}
           </div>
        </div>
      </div>
    </div>
  `
})
export class SupportFilterComponent {
  claims = [
    { id: '1024', date: '2026-03-20', titleKey: 'CLAIM_DELAY_TITLE', descKey: 'CLAIM_DELAY_DESC', status: 'Resolved' },
    { id: '1025', date: '2026-04-01', titleKey: 'CLAIM_COLOR_TITLE', descKey: 'CLAIM_COLOR_DESC', status: 'In Progress' }
  ];
}
