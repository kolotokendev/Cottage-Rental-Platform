import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservationPartTwoComponent } from './reservation-part-two.component';

describe('ReservationPartTwoComponent', () => {
  let component: ReservationPartTwoComponent;
  let fixture: ComponentFixture<ReservationPartTwoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReservationPartTwoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReservationPartTwoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
