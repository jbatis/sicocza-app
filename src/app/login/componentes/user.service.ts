import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly rawToken = signal<string | null>(null);

  constructor() {
    // Al crear el servicio, intenta cargar si ya hay token guardado
    this.loadToken();
  }

  private loadToken() {
    const stored = this.getStoredToken();
    if (stored) {
      this.rawToken.set(stored);
    }
  }
  
  public refreshTokenFromStorage(): void {
    // Puede llamarse desde AppComponent después de setear el token
    this.loadToken();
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

  public get isExpired(): boolean {
    const decodeToken = this.getDecodedToken();
    const exp = decodeToken?.exp;
    if (!exp) {
      return true;
    }
    const now = Math.floor(Date.now() / 1000);
    return now >= exp;
  }

  public clear(): void {
    localStorage.removeItem('access_token');
    localStorage.removeItem('transaction');
    this.rawToken.set(null);
  }
}
