import { Component, ElementRef, HostListener, inject, ViewChild } from '@angular/core';
import { UserService } from '../../login/componentes/user.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReplaceUnderscorePipe } from '../pipes/replace-underscore.pipe';

@Component({
  selector: 'app-header-user-data',
  imports: [CommonModule, ReplaceUnderscorePipe],
  templateUrl: './header-user-data.component.html',
  styleUrl: './header-user-data.component.css'
})
export class HeaderUserDataComponent {

  public mostrarDetalle = false;

  readonly router = inject(Router);

  @ViewChild('detallePanel') 
  public detallePanelRef!: ElementRef;

  constructor(
    private userService: UserService, 
    private elementRef: ElementRef) {}

  get usuario() {
    return this.userService.getUsuario();
  }

  get estaLogueado(): boolean {
    return this.usuario !== null;
  }

  toggleDetalle() {
    this.mostrarDetalle = !this.mostrarDetalle;
  }

  cerrarSesion() {
    this.userService.clear();
    this.router.navigateByUrl('/login');
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent): void {
    const target = event.target as HTMLElement;

    if (
      this.mostrarDetalle &&
      this.detallePanelRef &&
      !this.detallePanelRef.nativeElement.contains(target) &&
      !this.elementRef.nativeElement.contains(target)
    ) {
      this.mostrarDetalle = false;
    }
  }

}
