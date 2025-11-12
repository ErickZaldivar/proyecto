import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeMisOjos } from './se-mis-ojos';

describe('SeMisOjos', () => {
  let component: SeMisOjos;
  let fixture: ComponentFixture<SeMisOjos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SeMisOjos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeMisOjos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
