import { Routes } from '@angular/router';
import { CoderbyteTest } from './features/exercises/views/coderbyte-test/coderbyte-test';
import { Exercises } from './features/exercises/views/exercises/exercises';

export const routes: Routes = [
  {
    path: '',
    component: Exercises,
  },
  {
    path: 'coderbyte',
    component: CoderbyteTest
  }
];
