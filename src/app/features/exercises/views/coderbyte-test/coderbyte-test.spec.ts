import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoderbyteTest } from './coderbyte-test';

describe('CoderbyteTest', () => {
  let component: CoderbyteTest;
  let fixture: ComponentFixture<CoderbyteTest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoderbyteTest]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CoderbyteTest);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
