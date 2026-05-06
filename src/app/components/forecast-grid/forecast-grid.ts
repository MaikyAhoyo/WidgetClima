import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KelvinToCelsiusPipe } from '../../shared/pipes/kelvin-to-celsius-pipe';

@Component({
  selector: 'app-forecast-grid',
  standalone: true,
  imports: [CommonModule, KelvinToCelsiusPipe],
  templateUrl: './forecast-grid.html',
  styleUrl: './forecast-grid.css',
})
export class ForecastGrid implements OnChanges {
  @Input() forecast: any;
  dailyForecast: any[] = [];

  ngOnChanges() {
    if (this.forecast && this.forecast.list) {
      this.dailyForecast = this.forecast.list.filter((item: any) =>
        item.dt_txt.includes('12:00:00'),
      );
    }
  }
}
