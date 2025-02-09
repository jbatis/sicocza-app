import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgramadasComponent } from './programadas.component';

describe('ProgramadasComponent', () => {
  let component: ProgramadasComponent;
  let fixture: ComponentFixture<ProgramadasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProgramadasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProgramadasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
