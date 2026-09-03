import { Component } from '@angular/core';
import { FleetService, Admin, Revenue } from '../services/fleet';

@Component({
  selector: 'app-tab5',
  templateUrl: './tab5.page.html',
  standalone: false 
})
export class Tab5Page {
  admins: Admin[] = [];
  revenueList: Revenue[] = [];

  // Initialize the data safely inside the constructor
  constructor(private fleetService: FleetService) {
    this.admins = this.fleetService.getAdmins();
    this.revenueList = this.fleetService.getRevenue();
  }
}