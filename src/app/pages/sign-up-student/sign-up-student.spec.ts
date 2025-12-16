import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignUpStudent } from './sign-up-student';

describe('SignUpStudent', () => {
  let component: SignUpStudent;
  let fixture: ComponentFixture<SignUpStudent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignUpStudent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignUpStudent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
