import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';

// 1. Get the modern routing strategy and provider
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular'; 
// 2. Get the UI Module from the lazy path so Angular recognizes your tags!
import { IonicModule } from '@ionic/angular/lazy';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    IonicModule, // Placed here so your <ion-tabs> and <ion-app> render properly
    AppRoutingModule
  ],
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular() // This replaces the old .forRoot() method
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}