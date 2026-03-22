import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-counter-panel',
  standalone: true,
  templateUrl: './counter-panel.component.html',
  styleUrl: './counter-panel.component.css',
})
export class CounterPanelComponent {
  @Input({ required: true }) title = '';
  @Input() count = 0;
  @Output() countChanged = new EventEmitter<number>();

  increase(): void {
    this.countChanged.emit(this.count + 1);
  }

  decrease(): void {
    this.countChanged.emit(this.count - 1);
  }
}
