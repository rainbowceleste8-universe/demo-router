import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EnvoyezUnMessage } from './envoyez-un-message';

describe('EnvoyezUnMessage', () => {
  let component: EnvoyezUnMessage;
  let fixture: ComponentFixture<EnvoyezUnMessage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnvoyezUnMessage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EnvoyezUnMessage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
