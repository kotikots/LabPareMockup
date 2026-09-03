import { Component, inject } from '@angular/core';
import { FleetService, Driver } from '../services/fleet';

@Component({
  selector: 'app-tab4',
  templateUrl: './tab4.page.html',
  standalone: false // Keeping the Angular 19 compiler happy!
})
export class Tab4Page {
  fleetService = inject(FleetService);
  drivers: Driver[] = this.fleetService.getDrivers();
}