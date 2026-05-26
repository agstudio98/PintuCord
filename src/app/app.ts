import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/Navbar';
import { FooterComponent } from './components/Footer';
import { FloatingSupportComponent } from './components/Soporte';
import { ModeService } from './services/mode.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent, FooterComponent, FloatingSupportComponent],
  template: `
    <div class="min-h-screen flex flex-col transition-colors duration-500">
      <app-navbar></app-navbar>
      <main class="flex-grow">
        <router-outlet></router-outlet>
      </main>
      <app-footer></app-footer>
      <app-floating-support></app-floating-support>
    </div>
  `
})
export class App implements OnInit {
  constructor(private modeService: ModeService) {}

  ngOnInit() {
    this.modeService.updateBodyClass();
  }
}
