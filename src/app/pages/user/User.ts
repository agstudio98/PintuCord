import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserFormComponent } from './Form';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule, UserFormComponent],
  template: `
    <div class="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <app-user-form class="w-full"></app-user-form>
    </div>
  `
})
export class UserComponent {}
