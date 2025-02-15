import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfigurarEvaluacionTurnadoComponent } from './configurar-evaluacion-turnado.component';

describe('ConfigurarEvaluacionTurnadoComponent', () => {
  let component: ConfigurarEvaluacionTurnadoComponent;
  let fixture: ComponentFixture<ConfigurarEvaluacionTurnadoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfigurarEvaluacionTurnadoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfigurarEvaluacionTurnadoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
