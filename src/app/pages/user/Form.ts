import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { LucideAngularModule } from 'lucide-angular';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, TranslateModule, LucideAngularModule, FormsModule],
  template: `
    <div class="max-w-md mx-auto bg-inherit border border-pink-500/20 p-8 sm:p-12 rounded-[50px] shadow-2xl animate-fade-in relative overflow-hidden">
      <div class="absolute top-0 left-0 w-full h-2 bg-pink-600"></div>
      
      <div class="text-center mb-10">
        <h2 class="text-4xl font-heading font-bold uppercase tracking-widest text-pink-500 mb-2">{{ isLogin ? 'INGRESAR' : 'REGISTRARSE' }}</h2>
        <p class="text-[10px] opacity-60 uppercase font-bold tracking-[0.2em]">Accede a beneficios exclusivos</p>
      </div>

      <form (submit)="showMaintenance()" class="space-y-6">
        <div class="space-y-2">
           <label class="text-[10px] font-bold uppercase tracking-widest opacity-60 ml-4">Email</label>
           <input type="email" class="w-full bg-pink-500/5 border border-pink-500/20 rounded-2xl px-6 py-4 outline-none focus:border-pink-500 transition-all font-body">
        </div>
        <div class="space-y-2">
           <label class="text-[10px] font-bold uppercase tracking-widest opacity-60 ml-4">Password</label>
           <input type="password" class="w-full bg-pink-500/5 border border-pink-500/20 rounded-2xl px-6 py-4 outline-none focus:border-pink-500 transition-all font-body">
        </div>

        <button type="submit" class="w-full py-4 bg-pink-600 text-white rounded-2xl font-bold uppercase tracking-[0.2em] hover:bg-pink-700 transition-all shadow-xl transform hover:scale-[1.02] active:scale-95">
           {{ isLogin ? 'Continuar' : 'Crear Cuenta' }}
        </button>
      </form>

      <div class="mt-8">
         <div class="relative flex items-center justify-center mb-8">
            <div class="absolute w-full h-px bg-pink-500/20"></div>
            <span class="relative bg-inherit px-4 text-[10px] font-bold uppercase opacity-40">O</span>
         </div>

         <button (click)="showMaintenance()" class="w-full py-4 border border-pink-500/20 rounded-2xl flex items-center justify-center gap-4 hover:bg-pink-500/5 transition-all group">
            <lucide-icon name="globe" class="w-5 h-5 group-hover:text-pink-500"></lucide-icon>
            <span class="text-xs font-bold uppercase tracking-widest">{{ 'USER.GOOGLE_LOGIN' | translate }}</span>
         </button>
      </div>

      <p class="mt-8 text-center text-xs opacity-60">
        {{ isLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?' }}
        <button (click)="isLogin = !isLogin" class="text-pink-500 font-bold uppercase tracking-widest ml-2 hover:underline">
          {{ isLogin ? 'Regístrate' : 'Ingresa' }}
        </button>
      </p>

      <!-- Maintenance Dialog -->
      <div *ngIf="maintenance" class="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
         <div class="bg-inherit border border-pink-500/40 p-10 rounded-[40px] max-w-sm w-full text-center shadow-2xl space-y-6">
            <lucide-icon name="info" class="w-16 h-16 text-pink-500 mx-auto animate-bounce"></lucide-icon>
            <h3 class="text-2xl font-heading font-bold uppercase tracking-widest text-pink-500">Mantenimiento</h3>
            <p class="opacity-80 text-sm leading-relaxed">{{ 'USER.MAINTENANCE' | translate }}</p>
            <button (click)="maintenance = false" class="w-full py-3 bg-pink-600 text-white rounded-xl font-bold uppercase text-xs tracking-widest">Entendido</button>
         </div>
      </div>
    </div>
  `
})
export class UserFormComponent {
  isLogin = true;
  maintenance = false;

  showMaintenance() {
    this.maintenance = true;
  }
}
