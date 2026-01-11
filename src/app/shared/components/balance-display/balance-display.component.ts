import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-balance-display',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './balance-display.component.html',
  styleUrl: './balance-display.component.css'
})
export class BalanceDisplayComponent {
  @Input() balance: number = 0;
  @Input() isLoading: boolean = false;

  formatBalance(balance: number): string {
    return new Intl.NumberFormat('fr-MA', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(balance);
  }
}
