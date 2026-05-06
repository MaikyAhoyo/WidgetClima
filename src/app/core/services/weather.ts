import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError, catchError, forkJoin } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  private readonly API_KEY = environment.weatherApiKey;
  private readonly BASE_URL = 'https://api.openweathermap.org/data/2.5';

  private recentSearchesSubject = new BehaviorSubject<string[]>(this.loadRecentSearches());
  recentSearches$ = this.recentSearchesSubject.asObservable();

  constructor(private http: HttpClient) {}

  getWeatherAndForecast(city: string): Observable<any> {
    const weatherUrl = `${this.BASE_URL}/weather?q=${city}&appid=${this.API_KEY}&lang=es`;
    const forecastUrl = `${this.BASE_URL}/forecast?q=${city}&appid=${this.API_KEY}&lang=es`;

    return forkJoin({
      current: this.http.get(weatherUrl),
      forecast: this.http.get(forecastUrl),
    }).pipe(catchError(this.handleError));
  }

  saveSearch(city: string) {
    let searches = this.recentSearchesSubject.value;
    searches = searches.filter((c) => c.toLowerCase() !== city.toLowerCase());
    searches.unshift(city);
    if (searches.length > 5) searches.pop();

    localStorage.setItem('recentSearches', JSON.stringify(searches));
    this.recentSearchesSubject.next(searches);
  }

  private loadRecentSearches(): string[] {
    const saved = localStorage.getItem('recentSearches');
    return saved ? JSON.parse(saved) : [];
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Ocurrió un error desconocido';
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error de red: ${error.error.message}`;
    } else {
      if (error.status === 404) errorMessage = 'Ciudad no encontrada.';
      else if (error.status === 0) errorMessage = 'Sin conexión a internet.';
      else errorMessage = `Error del servidor: ${error.status}`;
    }
    return throwError(() => new Error(errorMessage));
  }
}
