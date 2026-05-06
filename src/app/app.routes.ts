import { Routes } from '@angular/router';
import { WeatherWidget } from './views/weather-widget/weather-widget';

export const routes: Routes = [
  {
    path: '',
    component: WeatherWidget,
  },
];
