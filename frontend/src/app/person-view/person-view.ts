import { Component, input, output } from '@angular/core';
import { Person } from '../models/person.model';

@Component({
  selector: 'app-person-view',
  templateUrl: './person-view.html',
  host: {
    '(document:keydown.escape)': 'close()',
  },
})
export class PersonView {
  readonly person = input.required<Person>();

  readonly closed = output<void>();

  protected close(): void {
    this.closed.emit();
  }
}
