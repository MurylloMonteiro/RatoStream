import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AD } from './ad';

describe('AD', () => {
  let component: AD;
  let fixture: ComponentFixture<AD>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AD]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AD);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
