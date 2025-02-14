import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReprogramarSolicitudesComponent } from './reprogramar-solicitudes.component';

describe('ReprogramarSolicitudesComponent', () => {
  let component: ReprogramarSolicitudesComponent;
  let fixture: ComponentFixture<ReprogramarSolicitudesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReprogramarSolicitudesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReprogramarSolicitudesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
