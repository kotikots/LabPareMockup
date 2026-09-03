import { Injectable } from '@angular/core';

export interface Bus { id: number; plateNumber: string; driverName: string; status: string; }
export interface Trip { id: number; route: string; passengerCount: number; status: string; }
export interface Driver { id: number; name: string; contact: string; status: string; }
export interface Admin { id: number; name: string; email: string; status: string; }
export interface Revenue { id: number; reportDate: string; totalAmount: number; }

// @Injectable tells Angular this file is a shared Service.
// 'providedIn: root' means all 5 tabs connect to this exact same file.

@Injectable({ providedIn: 'root' })
export class FleetService {
  // We store our static/sample data here, fulfilling the rubric requirement.
  private buses: Bus[] = [
    { id: 1, plateNumber: 'ABC-1234', driverName: 'Juan Dela Cruz', status: 'Active' },
    { id: 2, plateNumber: 'XYZ-9876', driverName: 'Pedro Penduko', status: 'Maintenance' },
    { id: 3, plateNumber: 'LMN-4567', driverName: 'Unassigned', status: 'Offline' }
  ];

  private trips: Trip[] = [
    { id: 101, route: 'Cabanatuan - Rizal', passengerCount: 42, status: 'Ongoing' },
    { id: 102, route: 'Rizal - Cabanatuan', passengerCount: 6, status: 'Delayed' }
  ];

  private drivers: Driver[] = [
    { id: 1, name: 'Khian Angelo Vivar', contact: '0917-123-4567', status: 'Active' },
    { id: 2, name: 'Arvin Joshua Cunanan', contact: '0918-987-6543', status: 'Resting' },
    { id: 3, name: 'Angel Mey Atayde', contact: '0919-111-2222', status: 'Leave' },
    { id: 4, name: 'Maxene Anne Gokungwey Marigmen', contact: '0918-111-2222', status: 'Leave' },
    { id: 5, name: 'Mel Bin Serrano', contact: '0917-111-2222', status: 'Leave' }
  ];

  private admins: Admin[] = [
    { id: 1, name: 'Khian Vivar', email: 'khian@system.com', status: 'Online' },
    { id: 2, name: 'Koti Vivar', email: 'koti@system.com', status: 'Offline' },
    { id: 3, name: 'Kots Vivar', email: 'kots@system.com', status: 'Online' }
  ];

  private revenue: Revenue[] = [
    { id: 1, reportDate: 'Today', totalAmount: 24500 },
    { id: 2, reportDate: 'Yesterday', totalAmount: 18200 }
  ];

  // Tabs call this function to retrieve a copy of the data.
  getAdmins(): Admin[] { return this.admins; }
  getRevenue(): Revenue[] { return this.revenue; }

  getBuses(): Bus[] { return this.buses; }
  getTrips(): Trip[] { return this.trips; }
  getDrivers(): Driver[] { return this.drivers; }

  forceEndTrip(tripId: number): void {
    const trip = this.trips.find(t => t.id === tripId);
    if (trip) {
      trip.status = 'Completed';
    }
  }
}