import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NosInformations } from './nos-informations';

describe('NosInformations', () => {
  let component: NosInformations;
  let fixture: ComponentFixture<NosInformations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NosInformations]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NosInformations);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
