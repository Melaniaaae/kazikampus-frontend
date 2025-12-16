import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Browsegigs } from './browsegigs';

describe('Browsegigs', () => {
  let component: Browsegigs;
  let fixture: ComponentFixture<Browsegigs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Browsegigs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Browsegigs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
