import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AsignarEvaluadorComponent } from './asignar-evaluador.component';

describe('AsignarEvaluadorComponent', () => {
  let component: AsignarEvaluadorComponent;
  let fixture: ComponentFixture<AsignarEvaluadorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AsignarEvaluadorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AsignarEvaluadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
