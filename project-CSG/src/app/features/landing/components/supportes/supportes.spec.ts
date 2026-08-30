import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Supportes } from './supportes';

describe('Supportes', () => {
  let component: Supportes;
  let fixture: ComponentFixture<Supportes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Supportes],
    }).compileComponents();

    fixture = TestBed.createComponent(Supportes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
