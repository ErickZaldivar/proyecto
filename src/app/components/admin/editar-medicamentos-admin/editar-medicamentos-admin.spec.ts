import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditarMedicamentosAdmin } from './editar-medicamentos-admin';

describe('EditarMedicamentosAdmin', () => {
  let component: EditarMedicamentosAdmin;
  let fixture: ComponentFixture<EditarMedicamentosAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditarMedicamentosAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditarMedicamentosAdmin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
