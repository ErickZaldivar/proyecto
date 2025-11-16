import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgregarConveniosAdmin } from './agregar-convenios-admin';

describe('AgregarConveniosAdmin', () => {
  let component: AgregarConveniosAdmin;
  let fixture: ComponentFixture<AgregarConveniosAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgregarConveniosAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgregarConveniosAdmin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
