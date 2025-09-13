import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FirstModule } from './first-module';

describe('FirstModule', () => {
  let component: FirstModule;
  let fixture: ComponentFixture<FirstModule>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FirstModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FirstModule);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
