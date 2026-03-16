import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nosostros } from './nosostros';

describe('Nosostros', () => {
  let component: Nosostros;
  let fixture: ComponentFixture<Nosostros>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nosostros],
    }).compileComponents();

    fixture = TestBed.createComponent(Nosostros);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
