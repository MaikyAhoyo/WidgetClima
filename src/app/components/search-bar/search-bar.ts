import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService } from '../../core/services/weather';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {
  @Output() onSearch = new EventEmitter<string>();
  searchTerm = '';

  recentSearches$: any;

  constructor(private weatherService: WeatherService) {
    this.recentSearches$ = this.weatherService.recentSearches$;
  }

  emitSearch() {
    if (this.searchTerm.trim()) {
      this.onSearch.emit(this.searchTerm.trim());
    }
  }
}
