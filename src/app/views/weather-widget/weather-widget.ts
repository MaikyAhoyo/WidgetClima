import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherService } from '../../core/services/weather';
import { SearchBar } from '../../components/search-bar/search-bar';
import { CurrentWeather } from '../../components/current-weather/current-weather';
import { ForecastGrid } from '../../components/forecast-grid/forecast-grid';

@Component({
  selector: 'app-weather-widget',
  standalone: true,
  imports: [CommonModule, SearchBar, CurrentWeather, ForecastGrid],
  templateUrl: './weather-widget.html',
  styleUrl: './weather-widget.css',
})
export class WeatherWidget {
  weatherData: any = null;
  isLoading = false;
  errorMessage = '';

  constructor(private weatherService: WeatherService) {}

  searchCity(city: string) {
    if (!city) return;
    this.isLoading = true;
    this.errorMessage = '';
    this.weatherData = null;

    this.weatherService.getWeatherAndForecast(city).subscribe({
      next: (data) => {
        this.weatherData = data;
        this.weatherService.saveSearch(city);
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = err.message;
        this.isLoading = false;
      },
    });
  }
}
