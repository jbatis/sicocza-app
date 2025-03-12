import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TurnadoComponent } from './turnado.component';

describe('TurnadoComponent', () => {
  let component: TurnadoComponent;
  let fixture: ComponentFixture<TurnadoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TurnadoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TurnadoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
