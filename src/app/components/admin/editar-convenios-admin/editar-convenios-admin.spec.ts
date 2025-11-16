import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditarConveniosAdmin } from './editar-convenios-admin';

describe('EditarConveniosAdmin', () => {
  let component: EditarConveniosAdmin;
  let fixture: ComponentFixture<EditarConveniosAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditarConveniosAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditarConveniosAdmin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
