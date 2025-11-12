import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NegociosAfiliados } from './negocios-afiliados';

describe('NegociosAfiliados', () => {
  let component: NegociosAfiliados;
  let fixture: ComponentFixture<NegociosAfiliados>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NegociosAfiliados]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NegociosAfiliados);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
