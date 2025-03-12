import { Component, inject } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { TurnadoShareDataService } from './turnado.share.data.service';

@Component({
  selector: 'app-turnado',
  imports: [RouterOutlet, RouterModule],
  templateUrl: './turnado.component.html',
  styleUrl: './turnado.component.css'
})
export class TurnadoComponent {

  public evaluacion: string | null = '';

  constructor(private turnadoShareDataService: TurnadoShareDataService) {
    this.evaluacion = turnadoShareDataService.prueba 
  }
  
}
