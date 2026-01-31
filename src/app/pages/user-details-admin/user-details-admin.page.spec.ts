import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserDetailsAdminPage } from './user-details-admin.page';

describe('UserDetailsAdminPage', () => {
  let component: UserDetailsAdminPage;
  let fixture: ComponentFixture<UserDetailsAdminPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(UserDetailsAdminPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
