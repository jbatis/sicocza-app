import { Injectable, signal } from '@angular/core';
import { Usuario } from '../../componentes/commons/models/permiso-response.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly rawToken = signal<string | null>(null);
  private readonly usuario = signal<Usuario | null>(null);

  constructor() {
    // Al crear el servicio, intenta cargar si ya hay token guardado
    this.loadToken();
    this.loadUsuario();
  }

  // Método para establecer el token y guardarlo en localStorage
  private loadToken() {
    const stored = this.getStoredToken();
    if (stored) {
      this.rawToken.set(stored);
    }
  }

  // Método para establecer el usuario y guardarlo en localStorage
  private loadUsuario() {
    const raw = localStorage.getItem('usuario');
    if (raw) {
      try {
        this.usuario.set(JSON.parse(raw));
      } catch (e) {
        console.error('Error al cargar usuario desde storage', e);
        this.usuario.set(null);
      }
    }
  }
  
  public refreshTokenFromStorage(): void {
    // Puede llamarse desde AppComponent después de setear el token
    this.loadToken();
    this.loadUsuario();
  }

  public setUsuario(usuario: Usuario): void {
    localStorage.setItem('usuario', JSON.stringify(usuario));
    this.usuario.set(usuario);
  }

  public getUsuario(): Usuario | null {
    return this.usuario();
  }

  private getStoredToken(): string | null {
    return localStorage.getItem('access_token');
  }

  public getTransaction(): string | null {
    return localStorage.getItem('transaction');
  }

  public getToken(): string | null {
    return this.rawToken();
  }

  public getDecodedToken(): any | null {
    const token = this.getToken();
    if (!token) {
      return null;
    }

    const payload = token.split('.')[1];
    try {
      const decodedJson = atob(payload);
      return JSON.parse(decodedJson);
    } catch (error) {
      console.error('Error al decodificar el token JWT:', error);
      return null;
    }
  }

  public get curp(): string | null {
    return this.getDecodedToken()?.curp ?? null;
  }

  public get idUsuario(): number | null {
    return this.getDecodedToken()?.idUsuario ?? null;
  }

  public get fecha(): string | null {
    return this.getDecodedToken()?.FECHA ?? null;
  }

  public setPerfilUsuario(perfil: string): void {
    const usuario = this.getUsuario();
    if (usuario) {
      usuario.perfilUsuario = perfil;
      this.setUsuario(usuario);
    }
  }

  // Verifica si el token ha expirado
  // Basado en el campo 'exp' del token JWT
  // Retorna true si el token ha expirado, false en caso contrario
  public get isExpired(): boolean {
    const decodeToken = this.getDecodedToken();
    const exp = decodeToken?.exp;
    if (!exp) {
      return true;
    }
    const now = Math.floor(Date.now() / 1000);
    return now >= exp;
  }

  // Limpia el token y el usuario del localStorage
  // También actualiza los signals para reflejar el cambio a null.
  public clear(): void {
    localStorage.removeItem('access_token');
    localStorage.removeItem('transaction');
    localStorage.removeItem('usuario');
    this.rawToken.set(null);
    this.usuario.set(null);
  }
}
