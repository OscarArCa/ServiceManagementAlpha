import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReciboAdminPage } from './recibo-admin.page';

describe('ReciboAdminPage', () => {
  let component: ReciboAdminPage;
  let fixture: ComponentFixture<ReciboAdminPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ReciboAdminPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
