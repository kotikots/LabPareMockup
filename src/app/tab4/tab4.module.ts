import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// 1. Fixed the import path by adding "/lazy" at the end
import { IonicModule } from '@ionic/angular/lazy'; 

import { Tab4PageRoutingModule } from './tab4-routing.module';
import { Tab4Page } from './tab4.page';

// 2. Your custom reusable badge component
import { StatusBadgeComponent } from '../components/status-badge/status-badge.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule, // Now this will work perfectly!
    Tab4PageRoutingModule,
    StatusBadgeComponent 
  ],
  declarations: [Tab4Page]
})
export class Tab4PageModule {}