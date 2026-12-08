import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Equine } from './equine';

describe('Equine', () => {
  let component: Equine;
  let fixture: ComponentFixture<Equine>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Equine],
    }).compileComponents();

    fixture = TestBed.createComponent(Equine);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
