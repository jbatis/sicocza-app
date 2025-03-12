import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { BreadcrumbComponent } from './breadcrumb/breadcrumb.component';
import { provideHttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, BreadcrumbComponent, RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {

  public isMenuHidden = false; // Estado del menú

  /**
   * Alterna entre visible y oculto
   */
  public toggleMenu() {
    this.isMenuHidden = !this.isMenuHidden;
    console.info('this.isMenuHidden: ', this.isMenuHidden);
  }

  ngOnInit() {
    this.adjustMenuVisibility(); // Verifica tamaño de pantalla al iniciar
  }

  @HostListener('window:resize', ['$event'])
  onResize() {
    this.adjustMenuVisibility(); // Ajusta el menú al cambiar tamaño de pantalla
  }

  adjustMenuVisibility() {
    this.isMenuHidden = window.innerWidth < 768; // Ocultar si la pantalla es menor a 768px
  }

}
