import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PorTurnarComponent } from './por-turnar.component';

describe('PorTurnarComponent', () => {
  let component: PorTurnarComponent;
  let fixture: ComponentFixture<PorTurnarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PorTurnarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PorTurnarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
