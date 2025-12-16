import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignUpProvider } from './sign-up-provider';

describe('SignUpProvider', () => {
  let component: SignUpProvider;
  let fixture: ComponentFixture<SignUpProvider>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignUpProvider]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignUpProvider);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
