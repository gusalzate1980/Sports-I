
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor() {}

  /**
   * Intenta autenticar automáticamente al usuario.
   *
   * TODO:
   * Reemplazar la simulación por una petición
   * al backend para validar o renovar el token.
   */
  async tryAutoLogin(): Promise<boolean> {

    try {

      // Simular petición al servidor
      await new Promise(resolve =>
        setTimeout(resolve, 1000)
      );

      // Obtener token almacenado
      const token = localStorage.getItem('sports_i_token');

      // Simular validación del token
      if (!token) {
        return false;
      }

      // TODO: Validar token contra el backend
      return true;

    } catch (error) {

      console.error('Auto login failed:', error);

      return false;
    }
  }

}
