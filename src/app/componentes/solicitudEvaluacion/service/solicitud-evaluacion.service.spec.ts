import { TestBed } from '@angular/core/testing';

import { SolicitudEvaluacionServiceService } from './solicitud-evaluacion.service';

describe('SolicitudEvaluacionServiceService', () => {
  let service: SolicitudEvaluacionServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SolicitudEvaluacionServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
