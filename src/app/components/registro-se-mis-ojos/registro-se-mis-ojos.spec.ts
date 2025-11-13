import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistroSeMisOjos } from './registro-se-mis-ojos';

describe('RegistroSeMisOjos', () => {
  let component: RegistroSeMisOjos;
  let fixture: ComponentFixture<RegistroSeMisOjos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroSeMisOjos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistroSeMisOjos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
