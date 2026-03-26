import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClinicLocator } from './clinic-locator';

describe('ClinicLocator', () => {
  let component: ClinicLocator;
  let fixture: ComponentFixture<ClinicLocator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClinicLocator]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClinicLocator);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
