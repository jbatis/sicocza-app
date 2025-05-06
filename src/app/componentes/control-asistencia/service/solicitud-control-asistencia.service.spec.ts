import { TestBed } from '@angular/core/testing';

import { SolicitudControlAsistenciaService } from './solicitud-control-asistencia.service';

describe('SolicitudControlAsistenciaService', () => {
  let service: SolicitudControlAsistenciaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SolicitudControlAsistenciaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
