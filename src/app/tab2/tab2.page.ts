import { Component, inject } from '@angular/core';
import { FleetService, Bus } from '../services/fleet';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  standalone: false // This is the magic line for modern Angular!
})
export class Tab2Page {
  fleetService = inject(FleetService);
 // 2. We inject the shared FleetService into this specific page's constructor.
  buses: Bus[] = this.fleetService.getBuses();
  // 3. We ask the service for the data and store it in our local array.
}