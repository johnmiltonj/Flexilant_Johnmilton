import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Inp } from './inp';

describe('Inp', () => {
  let component: Inp;
  let fixture: ComponentFixture<Inp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Inp],
    }).compileComponents();

    fixture = TestBed.createComponent(Inp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
