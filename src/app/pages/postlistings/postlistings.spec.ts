import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Postlistings } from './postlistings';

describe('Postlistings', () => {
  let component: Postlistings;
  let fixture: ComponentFixture<Postlistings>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Postlistings]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Postlistings);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
