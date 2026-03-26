import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WeatherTips } from './weather-tips';

describe('WeatherTips', () => {
  let component: WeatherTips;
  let fixture: ComponentFixture<WeatherTips>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WeatherTips]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WeatherTips);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
