import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  imports: [FormsModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {
  @Output() searchEvent = new EventEmitter<string>();
  searchQuery: string = '';

  onSearch(): void {
    if (this.searchQuery.trim()) {
      this.searchEvent.emit(this.searchQuery.trim());
    }
  }

  onInputChange(): void {
    if (!this.searchQuery.trim()) {
      this.searchEvent.emit('');
    }
  }
}
