import { Component, computed, inject, input, output, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CreatePersonRequest } from '../models/person.model';
import { calculateAge, todayAsIsoDate } from '../shared/date.util';

@Component({
  selector: 'app-person-form',
  imports: [ReactiveFormsModule],
  templateUrl: './person-form.html',
  host: {
    '(document:keydown.escape)': 'cancel()',
  },
})
export class PersonForm {
  readonly saving = input(false);

  readonly saved = output<CreatePersonRequest>();
  readonly cancelled = output<void>();

  private readonly formBuilder = inject(FormBuilder).nonNullable;

  protected readonly form = this.formBuilder.group({
    firstName: ['', [Validators.required, Validators.maxLength(100)]],
    lastName: ['', [Validators.required, Validators.maxLength(100)]],
    birthDate: ['', [Validators.required]],
    address: ['', [Validators.required, Validators.maxLength(500)]],
  });

  protected readonly maxBirthDate = todayAsIsoDate();

  private readonly birthDate = toSignal(this.form.controls.birthDate.valueChanges, {
    initialValue: '',
  });

  private readonly formStatus = toSignal(this.form.statusChanges, {
    initialValue: this.form.status,
  });

  private readonly submitAttempted = signal(false);

  protected readonly age = computed(() => calculateAge(this.birthDate()));

  protected readonly showRequiredMessage = computed(
    () => this.submitAttempted() && this.formStatus() === 'INVALID',
  );

  protected submit(): void {
    this.submitAttempted.set(true);

    if (this.saving()) {
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();

    this.saved.emit({
      firstName: value.firstName.trim(),
      lastName: value.lastName.trim(),
      birthDate: value.birthDate,
      address: value.address.trim(),
    });
  }

  protected cancel(): void {
    this.cancelled.emit();
  }

  protected isInvalid(controlName: 'firstName' | 'lastName' | 'birthDate' | 'address'): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.touched || this.submitAttempted());
  }
}
