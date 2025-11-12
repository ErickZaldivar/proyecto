import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicamentosDisponibles } from './medicamentos-disponibles';

describe('MedicamentosDisponibles', () => {
  let component: MedicamentosDisponibles;
  let fixture: ComponentFixture<MedicamentosDisponibles>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MedicamentosDisponibles]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MedicamentosDisponibles);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
