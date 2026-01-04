import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservationPartThreeComponent } from './reservation-part-three.component';

describe('ReservationPartThreeComponent', () => {
  let component: ReservationPartThreeComponent;
  let fixture: ComponentFixture<ReservationPartThreeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReservationPartThreeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReservationPartThreeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
