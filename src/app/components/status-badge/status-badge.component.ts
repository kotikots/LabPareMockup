import { Component, Input } from '@angular/core';
import { IonicModule } from '@ionic/angular/lazy'; // <-- Added "/lazy" here!

@Component({
  selector: 'app-status-badge',
  templateUrl: './status-badge.component.html',
  standalone: true,
  imports: [IonicModule]
})
export class StatusBadgeComponent {
  @Input() status: string = '';

  get statusColor(): string {
    const text = this.status.toLowerCase();
    
    switch (text) {
      // Success (Green)
      case 'active':
      case 'online':
      case 'ongoing':
      case 'completed':
        return 'success';
      
      // Warning (Yellow)
      case 'resting':
      case 'delayed':
      case 'maintenance':
        return 'warning';
        
      // Medium (Gray)
      case 'offline':
      case 'leave':
        return 'medium';
        
      // Danger (Red) is the default fallback
      default:
        return 'danger';
    }
  }
}