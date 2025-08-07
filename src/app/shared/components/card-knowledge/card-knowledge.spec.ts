import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardKnowledge } from './card-knowledge';

describe('CardKnowledge', () => {
  let component: CardKnowledge;
  let fixture: ComponentFixture<CardKnowledge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardKnowledge]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardKnowledge);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
