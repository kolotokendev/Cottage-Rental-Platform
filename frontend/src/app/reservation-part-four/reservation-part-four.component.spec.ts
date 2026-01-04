import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservationPartFourComponent } from './reservation-part-four.component';

describe('ReservationPartFourComponent', () => {
  let component: ReservationPartFourComponent;
  let fixture: ComponentFixture<ReservationPartFourComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReservationPartFourComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReservationPartFourComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
