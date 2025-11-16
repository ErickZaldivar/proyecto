import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgregarBolsaTrabajoAdmin } from './agregar-bolsa-trabajo-admin';

describe('AgregarBolsaTrabajoAdmin', () => {
  let component: AgregarBolsaTrabajoAdmin;
  let fixture: ComponentFixture<AgregarBolsaTrabajoAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgregarBolsaTrabajoAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgregarBolsaTrabajoAdmin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
