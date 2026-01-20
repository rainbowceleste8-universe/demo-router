import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NosRealisations } from './nos-realisations';

describe('NosRealisations', () => {
  let component: NosRealisations;
  let fixture: ComponentFixture<NosRealisations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NosRealisations]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NosRealisations);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
