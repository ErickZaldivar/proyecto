import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicamentosAdmin } from './medicamentos-admin';

describe('MedicamentosAdmin', () => {
  let component: MedicamentosAdmin;
  let fixture: ComponentFixture<MedicamentosAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MedicamentosAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MedicamentosAdmin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
