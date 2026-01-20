import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotreEquipe } from './notre-equipe';

describe('NotreEquipe', () => {
  let component: NotreEquipe;
  let fixture: ComponentFixture<NotreEquipe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotreEquipe]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NotreEquipe);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
