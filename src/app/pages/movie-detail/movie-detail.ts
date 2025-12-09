import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MovieDetail as MovieDetailModel } from '../../models/movie.model';
import { TmdbService } from '../../services/tmdb';
import { FavoritesService } from '../../services/favorites';

@Component({
  selector: 'app-movie-detail',
  imports: [CommonModule],
  templateUrl: './movie-detail.html',
  styleUrl: './movie-detail.css',
})
export class MovieDetail implements OnInit {
  movie: MovieDetailModel | null = null;
  isLoading: boolean = true;
  mediaType: string = 'movie';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private tmdbService: TmdbService,
    private favoritesService: FavoritesService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = +params['id'];
      this.mediaType = this.route.snapshot.url[0].path;
      this.loadMovieDetails(id);
    });
  }

  loadMovieDetails(id: number): void {
    this.isLoading = true;
    const request = this.mediaType === 'tv'
      ? this.tmdbService.getTVDetails(id)
      : this.tmdbService.getMovieDetails(id);

    request.subscribe({
      next: (data) => {
        this.movie = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al cargar detalles:', error);
        this.isLoading = false;
      }
    });
  }

  getImageUrl(path: string, size: string = 'original'): string {
    return this.tmdbService.getImageUrl(path, size);
  }

  getTitle(): string {
    if (!this.movie) return '';
    return (this.movie as any).title || (this.movie as any).name || 'Sin titulo';
  }

  getYear(): string {
    if (!this.movie) return '';
    const date = this.movie.release_date || (this.movie as any).first_air_date;
    return date ? new Date(date).getFullYear().toString() : 'N/A';
  }

  isFavorite(): boolean {
    return this.movie ? this.favoritesService.isFavorite(this.movie.id) : false;
  }

  toggleFavorite(): void {
    if (this.movie) {
      this.favoritesService.toggleFavorite(this.movie as any);
    }
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}
