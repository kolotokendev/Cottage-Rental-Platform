import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CottageManageComponent } from './cottage-manage.component';

describe('CottageManageComponent', () => {
  let component: CottageManageComponent;
  let fixture: ComponentFixture<CottageManageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CottageManageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CottageManageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
