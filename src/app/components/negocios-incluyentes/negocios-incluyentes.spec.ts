import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NegociosIncluyentes } from './negocios-incluyentes';

describe('NegociosIncluyentes', () => {
  let component: NegociosIncluyentes;
  let fixture: ComponentFixture<NegociosIncluyentes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NegociosIncluyentes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NegociosIncluyentes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
