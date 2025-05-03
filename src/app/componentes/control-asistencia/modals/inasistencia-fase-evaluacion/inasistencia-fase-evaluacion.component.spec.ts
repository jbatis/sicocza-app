import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InasistenciaFaseEvaluacionComponent } from './inasistencia-fase-evaluacion.component';

describe('InasistenciaFaseEvaluacionComponent', () => {
  let component: InasistenciaFaseEvaluacionComponent;
  let fixture: ComponentFixture<InasistenciaFaseEvaluacionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InasistenciaFaseEvaluacionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InasistenciaFaseEvaluacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
