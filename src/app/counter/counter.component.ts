import { ChangeDetectionStrategy, Component, inject, NgZone, OnInit, signal } from '@angular/core';

import { InfoMessageComponent } from '../info-message/info-message.component';

@Component({
  selector: 'app-counter',
  standalone: true,
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.css',
  imports: [InfoMessageComponent],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CounterComponent implements OnInit {

  count = signal(0);
  private zone = inject(NgZone);

  get debugOutput() {
    console.log('[Counter] "debugOutput" binding re-evaluated.');

    // During developing mode, Angular will execute two times change detection cycles, so the random number will be different each time.
    // So, Angular will raise an exception that will help us to identify possible issues.
    // In production mode, Angular will execute only one change detection cycle.
    // return Math.random().toString();

    return 'Counter Component Debug Output';
  }

  ngOnInit(): void {
    setTimeout(() => {
      this.count.set(0);
    }, 4000);

    // This function will be executed outside Angular's zone, so Angular will not be aware of the changes made inside this function.
    this.zone.runOutsideAngular(() => {
      setTimeout(() => {
        console.log('Timer expired');
      }, 5000);
    });
  }

  onDecrement() {
    this.count.update((prevCount) => prevCount - 1);
  }

  onIncrement() {
    this.count.update((prevCount) => prevCount + 1);
  }
}
