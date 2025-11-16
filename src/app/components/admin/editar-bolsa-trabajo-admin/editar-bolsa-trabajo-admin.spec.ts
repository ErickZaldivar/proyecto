import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditarBolsaTrabajoAdmin } from './editar-bolsa-trabajo-admin';

describe('EditarBolsaTrabajoAdmin', () => {
  let component: EditarBolsaTrabajoAdmin;
  let fixture: ComponentFixture<EditarBolsaTrabajoAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditarBolsaTrabajoAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditarBolsaTrabajoAdmin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
