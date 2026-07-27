import { Component } from '@angular/core';
import { PersonList } from './person-list/person-list';

@Component({
  selector: 'app-root',
  imports: [PersonList],
  templateUrl: './app.html',
})
export class App {}
