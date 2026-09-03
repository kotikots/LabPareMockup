import { IonicModule } from '@ionic/angular/lazy'; // Updated v9 lazy path
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Tab2Page } from './tab2.page';
import { ExploreContainerComponentModule } from '../explore-container/explore-container.module';
import { Tab2PageRoutingModule } from './tab2-routing.module';

// Import your custom standalone badge
import { StatusBadgeComponent } from '../components/status-badge/status-badge.component';

@NgModule({
  imports: [
    IonicModule,
    CommonModule,
    FormsModule,
    ExploreContainerComponentModule,
    Tab2PageRoutingModule,
    StatusBadgeComponent // Added here
  ],
  declarations: [Tab2Page]
})
export class Tab2PageModule {}