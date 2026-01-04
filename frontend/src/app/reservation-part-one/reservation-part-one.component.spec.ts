import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservationPartOneComponent } from './reservation-part-one.component';

describe('ReservationPartOneComponent', () => {
  let component: ReservationPartOneComponent;
  let fixture: ComponentFixture<ReservationPartOneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReservationPartOneComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReservationPartOneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
