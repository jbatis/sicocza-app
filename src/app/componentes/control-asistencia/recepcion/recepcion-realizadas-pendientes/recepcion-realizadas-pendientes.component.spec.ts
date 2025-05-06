import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecepcionRealizadasPendientesComponent } from './recepcion-realizadas-pendientes.component';

describe('RecepcionRealizadasPendientesComponent', () => {
  let component: RecepcionRealizadasPendientesComponent;
  let fixture: ComponentFixture<RecepcionRealizadasPendientesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecepcionRealizadasPendientesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecepcionRealizadasPendientesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
