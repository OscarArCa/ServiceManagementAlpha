import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ServicesAdminPage } from './services-admin.page';

describe('ServicesAdminPage', () => {
  let component: ServicesAdminPage;
  let fixture: ComponentFixture<ServicesAdminPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ServicesAdminPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
