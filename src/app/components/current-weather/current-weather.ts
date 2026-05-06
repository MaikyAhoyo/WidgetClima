import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KelvinToCelsiusPipe } from '../../shared/pipes/kelvin-to-celsius-pipe';

@Component({
  selector: 'app-current-weather',
  standalone: true,
  imports: [CommonModule, KelvinToCelsiusPipe],
  templateUrl: './current-weather.html',
  styleUrl: './current-weather.css',
})
export class CurrentWeather {
  @Input() weather: any;
}
