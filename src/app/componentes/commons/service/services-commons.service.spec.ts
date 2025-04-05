import { TestBed } from '@angular/core/testing';
import { ServicesCommonsService } from './services-commons.service';


describe('ServicesCommonsService', () => {
  let service: ServicesCommonsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServicesCommonsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
