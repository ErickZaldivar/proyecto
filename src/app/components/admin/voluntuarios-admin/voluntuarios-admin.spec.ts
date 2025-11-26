import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VoluntuariosAdmin } from './voluntuarios-admin';

describe('VoluntuariosAdmin', () => {
  let component: VoluntuariosAdmin;
  let fixture: ComponentFixture<VoluntuariosAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VoluntuariosAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VoluntuariosAdmin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
