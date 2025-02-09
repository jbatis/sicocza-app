import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SolicitudEvaluacionComponent } from './solicitud-evaluacion.component';

describe('SolicitudEvaluacionComponent', () => {
  let component: SolicitudEvaluacionComponent;
  let fixture: ComponentFixture<SolicitudEvaluacionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SolicitudEvaluacionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SolicitudEvaluacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
