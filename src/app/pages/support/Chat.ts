import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { LucideAngularModule } from 'lucide-angular';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-support-chat',
  standalone: true,
  imports: [CommonModule, TranslateModule, LucideAngularModule, FormsModule],
  template: `
    <div class="bg-inherit border border-pink-500/20 rounded-[40px] overflow-hidden flex flex-col h-[600px] shadow-2xl">
      <div class="p-6 bg-pink-600 text-white flex items-center justify-between">
         <div class="flex items-center gap-4">
            <div class="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
               <lucide-icon name="help-circle" class="w-6 h-6"></lucide-icon>
            </div>
            <div>
               <h3 class="font-bold uppercase tracking-widest">{{ 'SUPPORT.CHAT' | translate }}</h3>
               <p class="text-[10px] opacity-80 uppercase font-bold">{{ 'SUPPORT.CHAT_AVG_RESPONSE' | translate }}</p>
            </div>
         </div>
         <div class="flex gap-2">
            <div class="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
            <span class="text-[10px] uppercase font-bold">{{ 'SUPPORT.CHAT_ONLINE' | translate }}</span>
         </div>
      </div>
      
      <div class="flex-1 p-6 space-y-4 overflow-y-auto bg-pink-500/5">
         <div *ngFor="let msg of messages" class="flex flex-col" [class.items-end]="msg.from === 'user'">
            <div class="max-w-[80%] p-4 rounded-3xl text-sm" [class.bg-pink-600]="msg.from === 'user'" [class.text-white]="msg.from === 'user'" [class.bg-white/10]="msg.from === 'support'" [class.border]="msg.from === 'support'" [class.border-pink-500/10]="msg.from === 'support'">
               {{ msg.translate ? (msg.text | translate) : msg.text }}
            </div>
            <span class="text-[10px] opacity-40 mt-1 uppercase font-bold">{{msg.time}}</span>
         </div>
      </div>

      <div class="p-6 border-t border-pink-500/10">
         <form (submit)="sendMessage()" class="flex gap-4">
            <input 
              type="text" 
              [(ngModel)]="newMessage" 
              name="newMessage"
              [placeholder]="'SUPPORT.CHAT_PLACEHOLDER' | translate"
              class="flex-1 bg-inherit border border-pink-500/20 rounded-2xl px-6 py-3 outline-none focus:border-pink-500 transition-all font-body text-sm"
            >
            <button type="submit" class="p-4 bg-pink-600 text-white rounded-2xl hover:bg-pink-700 transition-all shadow-lg transform hover:scale-105 active:scale-95">
               <lucide-icon name="send" class="w-5 h-5"></lucide-icon>
            </button>
         </form>
      </div>
    </div>
  `
})
export class SupportChatComponent {
  messages = [
    { from: 'support', text: 'SUPPORT.CHAT_MSG_WELCOME', translate: true, time: '10:00 AM' },
    { from: 'user', text: 'SUPPORT.CHAT_MSG_USER_DEFAULT', translate: true, time: '10:05 AM' }
  ];
  newMessage = '';

  constructor(private translate: TranslateModule) {} // Nota: Solo para referencia, translate pipe se usa en template

  sendMessage() {
    if (!this.newMessage.trim()) return;
    this.messages.push({
      from: 'user',
      text: this.newMessage,
      translate: false,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    const sentMsg = this.newMessage;
    this.newMessage = '';
    
    // Auto response mock
    setTimeout(() => {
      this.messages.push({
        from: 'support',
        text: 'SUPPORT.CHAT_MSG_SUPPORT_AUTO',
        translate: true,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
    }, 1500);
  }
}
