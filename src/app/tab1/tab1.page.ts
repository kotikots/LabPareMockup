import { Component } from '@angular/core';
import { FleetService, Bus, Trip } from '../services/fleet';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  standalone: false 
})
export class Tab1Page {
  // 1. Declare empty arrays first so the HTML doesn't crash looking for them
  buses: Bus[] = [];
  trips: Trip[] = [];

  // 2. Safely inject the service and load the data inside the constructor
  constructor(private fleetService: FleetService) {
    this.buses = this.fleetService.getBuses();
    this.trips = this.fleetService.getTrips();
  }
}