import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Providerprofile } from './providerprofile';

describe('Providerprofile', () => {
  let component: Providerprofile;
  let fixture: ComponentFixture<Providerprofile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Providerprofile]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Providerprofile);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
