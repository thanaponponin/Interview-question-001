import { Component, inject, signal } from '@angular/core';
import { CreatePersonRequest, Person } from '../models/person.model';
import { PersonService } from '../services/person.service';
import { formatDisplayDate } from '../shared/date.util';
import { PersonForm } from '../person-form/person-form';
import { PersonView } from '../person-view/person-view';

@Component({
  selector: 'app-person-list',
  imports: [PersonForm, PersonView],
  templateUrl: './person-list.html',
  styleUrl: './person-list.css',
})
export class PersonList {
  private readonly personService = inject(PersonService);

  protected readonly persons = signal<Person[]>([]);
  protected readonly loading = signal(true);
  protected readonly saving = signal(false);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly addFormOpen = signal(false);
  protected readonly viewedPerson = signal<Person | null>(null);

  protected readonly displayDate = formatDisplayDate;

  constructor() {
    this.loadPersons();
  }

  protected loadPersons(): void {
    this.loading.set(true);
    this.errorMessage.set(null);
    this.personService.getPersons().subscribe({
      next: (persons) => {
        this.persons.set(persons);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('ไม่สามารถโหลดข้อมูลได้ กรุณาลองใหม่อีกครั้ง');
        this.loading.set(false);
      },
    });
  }

  protected openAddForm(): void {
    this.errorMessage.set(null);
    this.addFormOpen.set(true);
  }

  protected closeAddForm(): void {
    this.addFormOpen.set(false);
    this.saving.set(false);
  }

  protected savePerson(request: CreatePersonRequest): void {
    this.saving.set(true);
    this.errorMessage.set(null);
    this.personService.createPerson(request).subscribe({
      next: (person) => {
        this.persons.update((current) => [...current, person]);
        this.saving.set(false);
        this.addFormOpen.set(false);
      },
      error: () => {
        this.errorMessage.set('บันทึกข้อมูลไม่สำเร็จ กรุณาลองใหม่อีกครั้ง');
        this.saving.set(false);
      },
    });
  }

  protected openView(person: Person): void {
    this.errorMessage.set(null);
    this.viewedPerson.set(person);
    this.personService.getPerson(person.id).subscribe({
      next: (latest) => this.viewedPerson.set(latest),
      error: () => this.errorMessage.set('ไม่สามารถโหลดข้อมูลของรายการนี้ได้'),
    });
  }

  protected closeView(): void {
    this.viewedPerson.set(null);
  }
}
