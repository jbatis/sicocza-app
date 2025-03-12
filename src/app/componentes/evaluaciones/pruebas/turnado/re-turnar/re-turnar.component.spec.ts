import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReTurnarComponent } from './re-turnar.component';

describe('ReTurnarComponent', () => {
  let component: ReTurnarComponent;
  let fixture: ComponentFixture<ReTurnarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReTurnarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReTurnarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
