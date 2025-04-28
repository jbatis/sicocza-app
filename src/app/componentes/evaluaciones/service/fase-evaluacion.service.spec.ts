import { TestBed } from '@angular/core/testing';

import { FaseEvaluacionService } from './fase-evaluacion.service';

describe('FaseEvaluacionService', () => {
  let service: FaseEvaluacionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FaseEvaluacionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
