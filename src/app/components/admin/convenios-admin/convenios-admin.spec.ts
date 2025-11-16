import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConveniosAdmin } from './convenios-admin';

describe('ConveniosAdmin', () => {
  let component: ConveniosAdmin;
  let fixture: ComponentFixture<ConveniosAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConveniosAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConveniosAdmin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
