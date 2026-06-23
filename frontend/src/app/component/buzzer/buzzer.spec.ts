import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Buzzer } from './buzzer';

describe('Buzzer', () => {
  let component: Buzzer;
  let fixture: ComponentFixture<Buzzer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Buzzer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Buzzer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
