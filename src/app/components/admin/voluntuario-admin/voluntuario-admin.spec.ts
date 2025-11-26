import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VoluntuarioAdmin } from './voluntuario-admin';

describe('VoluntuarioAdmin', () => {
  let component: VoluntuarioAdmin;
  let fixture: ComponentFixture<VoluntuarioAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VoluntuarioAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VoluntuarioAdmin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
