import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgregarMedicamentosAdmin } from './agregar-medicamentos-admin';

describe('AgregarMedicamentosAdmin', () => {
  let component: AgregarMedicamentosAdmin;
  let fixture: ComponentFixture<AgregarMedicamentosAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgregarMedicamentosAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgregarMedicamentosAdmin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
