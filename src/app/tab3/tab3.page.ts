import { Component, inject } from '@angular/core';
import { FleetService, Trip } from '../services/fleet';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  standalone: false // Keeping modern Angular happy!
})
export class Tab3Page {
  fleetService = inject(FleetService);
  trips: Trip[] = this.fleetService.getTrips();

  // Function to handle our (click) event binding
  endTrip(tripId: number) {
    this.fleetService.forceEndTrip(tripId);
  }
}