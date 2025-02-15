import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-configurar-evaluacion-turnado',
  imports: [CommonModule, FormsModule],
  templateUrl: './configurar-evaluacion-turnado.component.html',
  styleUrl: './configurar-evaluacion-turnado.component.css'
})
export class ConfigurarEvaluacionTurnadoComponent {

  public evaluacion: string | null = null;

  constructor(private route: ActivatedRoute) {

    this.route.queryParams.subscribe(params => {
      this.evaluacion = params['evaluacion'] ? JSON.parse(params['evaluacion']) : null;
  });

  }

}
