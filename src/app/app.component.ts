import { CommonModule } from '@angular/common';
import { Component, HostListener, inject, OnInit } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { BreadcrumbComponent } from './breadcrumb/breadcrumb.component';
import { UserService } from './login/componentes/user.service';
import { HeaderUserDataComponent } from './componentes/header-user-data/header-user-data.component';
import { MenuPrincipalComponent } from './componentes/menu-principal/menu-principal.component';
import { PersonalizaSesionComponent } from './login/personaliza-sesion/personaliza-sesion.component';
import { PerfilItem } from './componentes/commons/models/permiso-response.model';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet, 
    CommonModule, 
    BreadcrumbComponent, 
    RouterModule, 
    HeaderUserDataComponent, 
    MenuPrincipalComponent,
  PersonalizaSesionComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {

  public perfilUsuario: string = '';
  public isMenuHidden = false; // Estado del menú
  public isVisibleMenu = false;
  // Controla la visibilidad del modal de personalización de sesión
  public mostrarModal: boolean = false; 

  private readonly userService = inject(UserService);
  private readonly router = inject(Router);

  /**
   * Alterna entre visible y oculto
   */
  public toggleMenu() {
    this.isMenuHidden = !this.isMenuHidden;
  }

  ngOnInit() {
    this.mostrarModal = false;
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
      this.mostrarModal = true;
    }

    this.router.events.subscribe(() => {
      const rutaActual = this.router.url;
      this.isVisibleMenu = rutaActual !== '/login' && this.userService.isExpired !== true;
    });

    this.adjustMenuVisibility(); // Verifica tamaño de pantalla al iniciar

    // valida si se relizo un refesh de la pagina, en este caso, debe de pedir de nuevo el acceso.
    if (this.mostrarModal == false && this.perfilUsuario == '') {
        this.userService.clear();
        this.router.navigateByUrl('/login');
    }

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

  private adjustMenuVisibility() {
    this.isMenuHidden = window.innerWidth < 768; // Ocultar si la pantalla es menor a 768px
  }

  public doAjustaMenu(perfilUsuario: PerfilItem) {
    this.perfilUsuario = perfilUsuario.perfil;
    this.userService.setPerfilUsuario(this.perfilUsuario);
  }

  /**
   * Cierra el modal de cancelación.
   */
  public cerrarModal() {
    this.mostrarModal = false;
  }
}
