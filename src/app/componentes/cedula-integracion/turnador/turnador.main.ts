import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { TieneAccesoDirective } from '../../commons/directives/tiene-acceso.directive';

@Component({
  selector: 'app-tunador-cedula-integracion-main',
  imports: [
    RouterModule,
    CommonModule, 
    TieneAccesoDirective],
  templateUrl: './turnador.main.html',
  styleUrl: './turnador.main.css'
})
export class TunadorCedulaIntegracionMainComponent {

  public tipoMenu = [
    { tipo:'integracion', titulo: 'Turnado para Integración de Cédulas', subtitulo: 'Módulo que permite turnar para integración de cédulas.', imagen: '/turnado.jpg' },
    { tipo:'revision', titulo: 'Returnar a Revisión de Integración de Cédulas', subtitulo: 'Módulo que permite turnar a revisión de integración de cédulas.', imagen: '/turnado-revision.jpg' },
    { tipo:'autorizacion', titulo: 'Returnar a Supervisión de Integración de Cédulas', subtitulo: 'Módulo que permite turnar a supervisión de integración de cédulas.', imagen: '/turnado-supervision.jpg' },
    { tipo:'validacion', titulo: 'Returnar a Validación de Integración de Cédulas', subtitulo: 'Módulo que permite turnar a validación de integración de cédulas.', imagen: '/turnar.jpg' },
  ];

  constructor(private router: Router) { }

  public doSend(menu: any) {
    const origen = menu.tipo;
    this.router.navigate(
      ['/turnado-integracion', origen === 'integracion' ? 'turnado' : 'reTurnado', origen]
    );
  }

}
