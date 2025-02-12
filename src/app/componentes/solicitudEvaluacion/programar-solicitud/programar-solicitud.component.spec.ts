import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgramarSolicitudComponent } from './programar-solicitud.component';

describe('ProgramarSolicitudComponent', () => {
  let component: ProgramarSolicitudComponent;
  let fixture: ComponentFixture<ProgramarSolicitudComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgramarSolicitudComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProgramarSolicitudComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
