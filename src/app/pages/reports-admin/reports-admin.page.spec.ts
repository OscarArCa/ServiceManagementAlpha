import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReportsAdminPage } from './reports-admin.page';

describe('ReportsAdminPage', () => {
  let component: ReportsAdminPage;
  let fixture: ComponentFixture<ReportsAdminPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportsAdminPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
