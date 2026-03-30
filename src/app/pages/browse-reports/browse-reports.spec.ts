import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BrowseReports } from './browse-reports';

describe('BrowseReports', () => {
  let component: BrowseReports;
  let fixture: ComponentFixture<BrowseReports>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrowseReports]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BrowseReports);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
