import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListarSeries } from './listar-series';

describe('ListarSeries', () => {
  let component: ListarSeries;
  let fixture: ComponentFixture<ListarSeries>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListarSeries]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListarSeries);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
