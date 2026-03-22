import { HttpClient } from '@angular/common/http';
import { AsyncPipe, JsonPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BehaviorSubject, Observable, combineLatest, interval, map, of, startWith, switchMap } from 'rxjs';
import { CounterPanelComponent } from '../../components/counter-panel/counter-panel.component';

interface Person {
  id: number;
  name: string;
  role: 'developer' | 'designer' | 'qa';
}

interface ContactFormValue {
  name: FormControl<string>;
  email: FormControl<string>;
  age: FormControl<number | null>;
}

interface ApiUser {
  id: number;
  name: string;
  email: string;
}

@Component({
  selector: 'app-exercises',
  imports: [ReactiveFormsModule, CounterPanelComponent, AsyncPipe, JsonPipe],
  templateUrl: './exercises.html',
  styleUrl: './exercises.css',
})
export class Exercises {
  private readonly http = inject(HttpClient);

  invertResult = signal('');
  frequentResult = signal(0);
  array: number[] = [1, 2, 3, 4, 6, 7, 7, 8, 9, 9, 9, 10];
  counter = signal(0);
  ticks$: Observable<number> = interval(1000);
  readonly people: ReadonlyArray<Person> = [
    { id: 1, name: 'Ana', role: 'developer' },
    { id: 2, name: 'Luis', role: 'designer' },
    { id: 3, name: 'Marta', role: 'developer' },
    { id: 4, name: 'Pedro', role: 'qa' },
    { id: 5, name: 'Sofia', role: 'qa' },
  ];
  groupedByRole = computed(() => {
    return this.people.reduce<Record<Person['role'], Person[]>>(
      (accumulator, person) => {
        accumulator[person.role].push(person);
        return accumulator;
      },
      { developer: [], designer: [], qa: [] }
    );
  });

  searchControl = new FormControl('', { nonNullable: true });
  private readonly itemsSubject = new BehaviorSubject<ReadonlyArray<string>>([
    'Angular',
    'TypeScript',
    'RxJS',
    'Signals',
    'Reactive Forms',
    'Standalone Components',
  ]);
  filteredItems$ = combineLatest([
    this.itemsSubject.asObservable(),
    this.searchControl.valueChanges.pipe(startWith(this.searchControl.value)),
  ]).pipe(
    map(([items, searchTerm]) => {
      const normalizedSearchTerm = searchTerm.trim().toLowerCase();
      return items.filter((item) => item.toLowerCase().includes(normalizedSearchTerm));
    })
  );

  contactForm = new FormGroup<ContactFormValue>({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    age: new FormControl<number | null>(null, {
      validators: [Validators.required, Validators.min(18)],
    }),
  });
  submittedValue = signal<{ name: string; email: string; age: number } | null>(null);
  apiUsers$ = this.http.get<ReadonlyArray<ApiUser>>('https://jsonplaceholder.typicode.com/users').pipe(
    switchMap((users) => of(users.slice(0, 5)))
  );

  invertString(str: string): void {
    this.invertResult.set(str.split('').reverse().join(''));
  }

  findArrayFrequentNumber(): void {
    let auxFrequents: number[] = [];
    let auxQuantities: number[] = [];

    this.array.map((a, index) => {
      const position: number = auxFrequents.findIndex((b) => b === a);
      if (position === -1) {
        auxFrequents[index] = a;
        auxQuantities[index] = 1;
      } else {
        auxQuantities[position] = auxQuantities[position] + 1;
      }
    });

    console.log(this.array);
    console.log(auxFrequents);
    console.log(auxQuantities);
    let max: number = 0;
    let maxIndex: number = 0;

    auxQuantities.map((a, index) => {
      if (a > max) {
        max = a;
        maxIndex = index;
      }
    });

    this.frequentResult.set(auxFrequents[maxIndex]);
  }

  onCounterChanged(nextValue: number): void {
    this.counter.set(nextValue);
  }

  saveContact(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    const { name, email, age } = this.contactForm.getRawValue();
    this.submittedValue.set({
      name,
      email,
      age: age ?? 0,
    });
  }
}
