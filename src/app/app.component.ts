import { CommonModule } from '@angular/common';
import { Component, HostListener, inject, OnInit } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { BreadcrumbComponent } from './breadcrumb/breadcrumb.component';
import { UserService } from './login/componentes/user.service';
import { HeaderUserDataComponent } from './componentes/header-user-data/header-user-data.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, BreadcrumbComponent, RouterModule, HeaderUserDataComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {

  private readonly router = inject(Router);

  public isMenuHidden = false; // Estado del menú
  public isVisibleMenu = false;
  readonly userService = inject(UserService);

  /**
   * Alterna entre visible y oculto
   */
  public toggleMenu() {
    this.isMenuHidden = !this.isMenuHidden;
  }

  ngOnInit() {
    const queryParams = new URLSearchParams(window.location.search);

    const transaction = queryParams.get('transaction');
    if (transaction) {
      localStorage.setItem('transaction', transaction);
    }

    let rawToken = queryParams.get('access_token');
    if (rawToken) {
      rawToken = decodeURIComponent(rawToken);
      //const token = rawToken.replace('Bearer%20', '').replace('Bearer ', '');
      const token = rawToken.replace(/^Bearer\s?/i, '').trim();
      localStorage.setItem('access_token', token);
      this.userService.refreshTokenFromStorage();
      // limpiar query params de la URL
      window.history.replaceState({}, '', '/');
      // navegar al inicio
      this.router.navigateByUrl('/');
    }

    this.router.events.subscribe(() => {
      const rutaActual = this.router.url;
      this.isVisibleMenu = rutaActual !== '/login' && this.userService.isExpired !== true;
    });

    this.adjustMenuVisibility(); // Verifica tamaño de pantalla al iniciar

    setInterval(() => {
      if (this.userService.isExpired) {
        this.userService.clear();
        this.router.navigateByUrl('/login');
      }
    }, 60000); // Verifica cada minuto si expiró

  }

  @HostListener('window:resize', ['$event'])
  onResize() {
    this.adjustMenuVisibility(); // Ajusta el menú al cambiar tamaño de pantalla
  }

  adjustMenuVisibility() {
    this.isMenuHidden = window.innerWidth < 768; // Ocultar si la pantalla es menor a 768px
  }

}
