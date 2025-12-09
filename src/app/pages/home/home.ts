import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchBar } from '../../components/search-bar/search-bar';
import { MovieList } from '../../components/movie-list/movie-list';
import { Movie } from '../../models/movie.model';
import { TmdbService } from '../../services/tmdb';

@Component({
  selector: 'app-home',
  imports: [CommonModule, SearchBar, MovieList],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  popularMovies: Movie[] = [];
  topRatedMovies: Movie[] = [];
  upcomingMovies: Movie[] = [];
  searchResults: Movie[] = [];
  isSearching: boolean = false;
  isLoading: boolean = true;
  activeCategory: string = 'popular';

  constructor(private tmdbService: TmdbService) {}

  ngOnInit(): void {
    this.loadMovies();
  }

  loadMovies(): void {
    this.isLoading = true;
    this.tmdbService.getPopularMovies().subscribe({
      next: (response) => {
        this.popularMovies = response.results;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al cargar peliculas populares:', error);
        this.isLoading = false;
      }
    });

    this.tmdbService.getTopRatedMovies().subscribe({
      next: (response) => {
        this.topRatedMovies = response.results;
      },
      error: (error) => {
        console.error('Error al cargar peliculas mejor calificadas:', error);
      }
    });

    this.tmdbService.getUpcomingMovies().subscribe({
      next: (response) => {
        this.upcomingMovies = response.results;
      },
      error: (error) => {
        console.error('Error al cargar proximos estrenos:', error);
      }
    });
  }

  onSearch(query: string): void {
    if (query) {
      this.isSearching = true;
      this.tmdbService.searchMulti(query).subscribe({
        next: (response) => {
          this.searchResults = response.results;
        },
        error: (error) => {
          console.error('Error en la busqueda:', error);
          this.searchResults = [];
        }
      });
    } else {
      this.isSearching = false;
      this.searchResults = [];
    }
  }

  setCategory(category: string): void {
    this.activeCategory = category;
  }

  getCurrentMovies(): Movie[] {
    switch(this.activeCategory) {
      case 'popular':
        return this.popularMovies;
      case 'top-rated':
        return this.topRatedMovies;
      case 'upcoming':
        return this.upcomingMovies;
      default:
        return this.popularMovies;
    }
  }

  getCurrentTitle(): string {
    switch(this.activeCategory) {
      case 'popular':
        return 'Peliculas Populares';
      case 'top-rated':
        return 'Mejor Calificadas';
      case 'upcoming':
        return 'Proximos Estrenos';
      default:
        return 'Peliculas Populares';
    }
  }
}
