import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RowMoveis } from './row-moveis';

describe('RowMoveis', () => {
  let component: RowMoveis;
  let fixture: ComponentFixture<RowMoveis>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RowMoveis]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RowMoveis);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
