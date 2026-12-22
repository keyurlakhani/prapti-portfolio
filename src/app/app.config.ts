import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideGsap } from '@angular-gsap/core';
import { provideNgtRenderer } from 'angular-three/dom';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'top' })),
    provideNgtRenderer(),
    provideGsap({ defaults: { ease: 'power3.out' } }),
  ],
};
