import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Gigdetails } from './gigdetails';

describe('Gigdetails', () => {
  let component: Gigdetails;
  let fixture: ComponentFixture<Gigdetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Gigdetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Gigdetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
