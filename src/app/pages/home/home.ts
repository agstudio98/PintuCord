import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeMainComponent } from './main';
import { HomeWhoComponent } from './who';
import { HomeSlogansComponent } from './slogans';
import { HomeTimelineComponent } from './timeline';
import { HomeTopComponent } from './top';
import { HomeEventsComponent } from './events';
import { HomePaysComponent } from './pays';
import { HomeCarrouselComponent } from './carrousel';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    HomeMainComponent,
    HomeWhoComponent,
    HomeSlogansComponent,
    HomeTimelineComponent,
    HomeTopComponent,
    HomeEventsComponent,
    HomePaysComponent,
    HomeCarrouselComponent
  ],
  template: `
    <div class="animate-fade-in space-y-24">
      <app-home-main></app-home-main>
      <app-home-carrousel></app-home-carrousel>
      <app-home-who></app-home-who>
      <app-home-slogans></app-home-slogans>
      <app-home-top></app-home-top>
      <app-home-timeline></app-home-timeline>
      <app-home-events></app-home-events>
      <app-home-pays></app-home-pays>
    </div>
  `
})
export class HomeComponent {}
