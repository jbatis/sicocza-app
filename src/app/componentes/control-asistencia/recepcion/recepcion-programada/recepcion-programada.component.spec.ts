import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecepcionProgramadaComponent } from './recepcion-programada.component';

describe('RecepcionProgramadaComponent', () => {
  let component: RecepcionProgramadaComponent;
  let fixture: ComponentFixture<RecepcionProgramadaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecepcionProgramadaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecepcionProgramadaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
