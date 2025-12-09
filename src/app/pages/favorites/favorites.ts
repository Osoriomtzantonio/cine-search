import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MovieList } from '../../components/movie-list/movie-list';
import { Movie } from '../../models/movie.model';
import { FavoritesService } from '../../services/favorites';

@Component({
  selector: 'app-favorites',
  imports: [CommonModule, MovieList, RouterLink],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css',
})
export class Favorites implements OnInit {
  favoriteMovies: Movie[] = [];

  constructor(private favoritesService: FavoritesService) {}

  ngOnInit(): void {
    this.loadFavorites();
  }

  loadFavorites(): void {
    this.favoriteMovies = this.favoritesService.getFavorites();
  }

  clearAll(): void {
    if (confirm('¿Estas seguro de eliminar todos los favoritos?')) {
      this.favoritesService.clearFavorites();
      this.loadFavorites();
    }
  }
}
