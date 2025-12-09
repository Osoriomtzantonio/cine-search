import { Injectable } from '@angular/core';
import { Movie } from '../models/movie.model';

@Injectable({
  providedIn: 'root',
})
export class FavoritesService {
  private readonly STORAGE_KEY = 'cine-search-favorites';

  constructor() {}

  // Obtener todos los favoritos
  getFavorites(): Movie[] {
    const favoritesJson = localStorage.getItem(this.STORAGE_KEY);
    return favoritesJson ? JSON.parse(favoritesJson) : [];
  }

  // Agregar a favoritos
  addFavorite(movie: Movie): void {
    const favorites = this.getFavorites();
    const exists = favorites.some(fav => fav.id === movie.id);

    if (!exists) {
      favorites.push(movie);
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(favorites));
    }
  }

  // Eliminar de favoritos
  removeFavorite(movieId: number): void {
    const favorites = this.getFavorites();
    const filtered = favorites.filter(fav => fav.id !== movieId);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(filtered));
  }

  // Verificar si está en favoritos
  isFavorite(movieId: number): boolean {
    const favorites = this.getFavorites();
    return favorites.some(fav => fav.id === movieId);
  }

  // Alternar favorito
  toggleFavorite(movie: Movie): boolean {
    if (this.isFavorite(movie.id)) {
      this.removeFavorite(movie.id);
      return false;
    } else {
      this.addFavorite(movie);
      return true;
    }
  }

  // Limpiar todos los favoritos
  clearFavorites(): void {
    localStorage.removeItem(this.STORAGE_KEY);
  }
}
