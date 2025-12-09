import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Movie } from '../../models/movie.model';
import { TmdbService } from '../../services/tmdb';
import { FavoritesService } from '../../services/favorites';

@Component({
  selector: 'app-movie-card',
  imports: [CommonModule, RouterLink],
  templateUrl: './movie-card.html',
  styleUrl: './movie-card.css',
})
export class MovieCard {
  @Input() movie!: Movie;

  constructor(
    private tmdbService: TmdbService,
    private favoritesService: FavoritesService
  ) {}

  getImageUrl(path: string): string {
    return this.tmdbService.getImageUrl(path);
  }

  getTitle(): string {
    return this.movie.title || this.movie.name || 'Sin titulo';
  }

  getYear(): string {
    const date = this.movie.release_date || this.movie.first_air_date;
    return date ? new Date(date).getFullYear().toString() : 'N/A';
  }

  getRouterLink(): string {
    const mediaType = this.movie.media_type || 'movie';
    return `/${mediaType}/${this.movie.id}`;
  }

  isFavorite(): boolean {
    return this.favoritesService.isFavorite(this.movie.id);
  }

  toggleFavorite(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.favoritesService.toggleFavorite(this.movie);
  }
}
