import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Currentapplications } from './currentapplications';

describe('Currentapplications', () => {
  let component: Currentapplications;
  let fixture: ComponentFixture<Currentapplications>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Currentapplications]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Currentapplications);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
