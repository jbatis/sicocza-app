import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidarCandidatoComponent } from './validar-candidato.component';

describe('ValidarCandidatoComponent', () => {
  let component: ValidarCandidatoComponent;
  let fixture: ComponentFixture<ValidarCandidatoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValidarCandidatoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ValidarCandidatoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
