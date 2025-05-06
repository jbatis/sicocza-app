import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CancelarSolicitudEvaluacionComponent } from './cancelar-solicitud-evaluacion.component';

describe('CancelarSolicitudEvaluacionComponent', () => {
  let component: CancelarSolicitudEvaluacionComponent;
  let fixture: ComponentFixture<CancelarSolicitudEvaluacionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CancelarSolicitudEvaluacionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CancelarSolicitudEvaluacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
