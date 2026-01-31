import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetailServiceAdminPage } from './detail-service-admin.page';

describe('DetailServiceAdminPage', () => {
  let component: DetailServiceAdminPage;
  let fixture: ComponentFixture<DetailServiceAdminPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DetailServiceAdminPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
