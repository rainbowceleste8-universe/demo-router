import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotreApproche } from './notre-approche';

describe('NotreApproche', () => {
  let component: NotreApproche;
  let fixture: ComponentFixture<NotreApproche>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotreApproche]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NotreApproche);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
