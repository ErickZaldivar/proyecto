import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BolsaTrabajoAdmin } from './bolsa-trabajo-admin';

describe('BolsaTrabajoAdmin', () => {
  let component: BolsaTrabajoAdmin;
  let fixture: ComponentFixture<BolsaTrabajoAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BolsaTrabajoAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BolsaTrabajoAdmin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
