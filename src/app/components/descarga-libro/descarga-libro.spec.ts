import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DescargaLibro } from './descarga-libro';

describe('DescargaLibro', () => {
  let component: DescargaLibro;
  let fixture: ComponentFixture<DescargaLibro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DescargaLibro]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DescargaLibro);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
