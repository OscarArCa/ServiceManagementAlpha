import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReportDetailsAdminPage } from './report-details-admin.page';

describe('ReportDetailsAdminPage', () => {
  let component: ReportDetailsAdminPage;
  let fixture: ComponentFixture<ReportDetailsAdminPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportDetailsAdminPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
