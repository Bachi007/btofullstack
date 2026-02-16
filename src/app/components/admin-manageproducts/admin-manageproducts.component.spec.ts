import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminManageproductsComponent } from './admin-manageproducts.component';

describe('AdminManageproductsComponent', () => {
  let component: AdminManageproductsComponent;
  let fixture: ComponentFixture<AdminManageproductsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AdminManageproductsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AdminManageproductsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
