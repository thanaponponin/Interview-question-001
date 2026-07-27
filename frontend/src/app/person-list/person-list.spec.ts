import { TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { By } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { PersonList } from './person-list';
import { PersonForm } from '../person-form/person-form';
import { environment } from '../../environments/environment';
import { Person } from '../models/person.model';

const MOCK_PERSONS: Person[] = [
  {
    id: 1,
    firstName: 'สมชาย',
    lastName: 'ใจดี',
    fullName: 'สมชาย ใจดี',
    birthDate: '1985-03-12',
    age: 41,
    address: '12 ถนนสุขุมวิท กรุงเทพฯ 10110',
  },
  {
    id: 2,
    firstName: 'สมหญิง',
    lastName: 'รักเรียน',
    fullName: 'สมหญิง รักเรียน',
    birthDate: '1990-07-25',
    age: 36,
    address: '45/7 หมู่ 3 สมุทรปราการ 10540',
  },
];

describe('PersonList', () => {
  let httpMock: HttpTestingController;

  async function createComponent() {
    const fixture = TestBed.createComponent(PersonList);
    httpMock.expectOne(`${environment.apiBaseUrl}/persons`).flush(MOCK_PERSONS);
    await fixture.whenStable();
    return fixture;
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [PersonList],
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should show every person returned by the api', async () => {
    const fixture = await createComponent();
    const rows = fixture.nativeElement.querySelectorAll('tbody tr');

    expect(rows.length).toBe(2);
    expect(rows[0].textContent).toContain('สมชาย ใจดี');
    expect(rows[0].textContent).toContain('12/03/1985');
    expect(rows[0].textContent).toContain('41');
  });

  it('should append a saved person to the end of the table', async () => {
    const fixture = await createComponent();

    fixture.nativeElement.querySelector('.btn-add').click();
    await fixture.whenStable();

    const form = fixture.debugElement.query(By.directive(PersonForm))
      .componentInstance as PersonForm;

    form.saved.emit({
      firstName: 'ธนพล',
      lastName: 'ตั้งใจดี',
      birthDate: '1996-06-15',
      address: '25/9 ถนนรัชดาภิเษก กรุงเทพฯ 10400',
    });

    const request = httpMock.expectOne(`${environment.apiBaseUrl}/persons`);
    expect(request.request.method).toBe('POST');

    request.flush({
      id: 3,
      firstName: 'ธนพล',
      lastName: 'ตั้งใจดี',
      fullName: 'ธนพล ตั้งใจดี',
      birthDate: '1996-06-15',
      age: 30,
      address: '25/9 ถนนรัชดาภิเษก กรุงเทพฯ 10400',
    } satisfies Person);
    await fixture.whenStable();

    const rows = fixture.nativeElement.querySelectorAll('tbody tr');
    expect(rows.length).toBe(3);
    expect(rows[2].textContent).toContain('ธนพล ตั้งใจดี');
    expect(fixture.nativeElement.querySelector('app-person-form')).toBeNull();
  });

  it('should keep the table unchanged when the add form is cancelled', async () => {
    const fixture = await createComponent();

    fixture.nativeElement.querySelector('.btn-add').click();
    await fixture.whenStable();

    const form = fixture.debugElement.query(By.directive(PersonForm))
      .componentInstance as PersonForm;
    form.cancelled.emit();
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('app-person-form')).toBeNull();
    expect(fixture.nativeElement.querySelectorAll('tbody tr').length).toBe(2);
  });

  it('should open a read only dialog when view is clicked', async () => {
    const fixture = await createComponent();

    fixture.nativeElement.querySelectorAll('.btn-view')[1].click();
    httpMock.expectOne(`${environment.apiBaseUrl}/persons/2`).flush(MOCK_PERSONS[1]);
    await fixture.whenStable();

    const dialog = fixture.nativeElement.querySelector('app-person-view');
    expect(dialog).not.toBeNull();
    expect(dialog.textContent).toContain('36');

    const editableFields = [...dialog.querySelectorAll('input, textarea')].filter(
      (field) => !(field as HTMLInputElement).disabled,
    );
    expect(editableFields.length).toBe(0);
  });

  it('should show an error message when loading fails', async () => {
    const fixture = TestBed.createComponent(PersonList);
    httpMock
      .expectOne(`${environment.apiBaseUrl}/persons`)
      .flush('error', { status: 500, statusText: 'Server Error' });
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.status-message.error')).not.toBeNull();
  });
});
