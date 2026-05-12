import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormTextareaInput } from './form-textarea-input';

describe('FormTextareaInput', () => {
  let component: FormTextareaInput;
  let fixture: ComponentFixture<FormTextareaInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormTextareaInput]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormTextareaInput);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
