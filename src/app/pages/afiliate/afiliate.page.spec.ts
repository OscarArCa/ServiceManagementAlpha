import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AfiliatePage } from './afiliate.page';

describe('AfiliatePage', () => {
  let component: AfiliatePage;
  let fixture: ComponentFixture<AfiliatePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AfiliatePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
