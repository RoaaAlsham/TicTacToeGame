import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app'; // Updated to import AppComponent

bootstrapApplication(AppComponent, appConfig) // Updated to bootstrap AppComponent
  .catch((err) => console.error(err));