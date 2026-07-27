import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { PersonForm } from './person-form';
import { CreatePersonRequest } from '../models/person.model';

describe('PersonForm', () => {
  let fixture: ComponentFixture<PersonForm>;

  async function setValue(selector: string, value: string) {
    const field = fixture.nativeElement.querySelector(selector) as HTMLInputElement;
    field.value = value;
    field.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  }

  async function submitForm() {
    const form = fixture.nativeElement.querySelector('form') as HTMLFormElement;
    form.dispatchEvent(new Event('submit'));
    await fixture.whenStable();
  }

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [PersonForm],
      providers: [provideZonelessChangeDetection()],
    });
    fixture = TestBed.createComponent(PersonForm);
    await fixture.whenStable();
  });

  it('should calculate the age from the birth date', async () => {
    await setValue('#birthDate', `${new Date().getFullYear() - 30}-06-15`);

    expect(fixture.nativeElement.querySelector('.age-value').textContent.trim()).toBe('30');
  });

  it('should not emit when required fields are empty', async () => {
    let emitted = false;
    fixture.componentInstance.saved.subscribe(() => (emitted = true));

    await submitForm();

    expect(emitted).toBe(false);
    expect(fixture.nativeElement.querySelector('.form-error')).not.toBeNull();
  });

  it('should emit trimmed values when the form is valid', async () => {
    const emitted: CreatePersonRequest[] = [];
    fixture.componentInstance.saved.subscribe((request) => emitted.push(request));

    await setValue('#firstName', '  ธนพล  ');
    await setValue('#lastName', '  ตั้งใจดี  ');
    await setValue('#birthDate', '1996-06-15');
    await setValue('#address', '  25/9 ถนนรัชดาภิเษก กรุงเทพฯ 10400  ');
    await submitForm();

    expect(emitted).toEqual([
      {
        firstName: 'ธนพล',
        lastName: 'ตั้งใจดี',
        birthDate: '1996-06-15',
        address: '25/9 ถนนรัชดาภิเษก กรุงเทพฯ 10400',
      },
    ]);
  });

  it('should emit cancelled when the cancel button is clicked', async () => {
    let cancelled = false;
    fixture.componentInstance.cancelled.subscribe(() => (cancelled = true));

    fixture.nativeElement.querySelector('.btn-danger').click();
    await fixture.whenStable();

    expect(cancelled).toBe(true);
  });
});
