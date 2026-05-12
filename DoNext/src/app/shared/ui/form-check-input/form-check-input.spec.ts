import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormCheckInput } from './form-check-input';

describe('FormCheckInput', () => {
  let component: FormCheckInput;
  let fixture: ComponentFixture<FormCheckInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormCheckInput]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormCheckInput);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
