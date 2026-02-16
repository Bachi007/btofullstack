import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminViewproductsComponent } from './admin-viewproducts.component';

describe('AdminViewproductsComponent', () => {
  let component: AdminViewproductsComponent;
  let fixture: ComponentFixture<AdminViewproductsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AdminViewproductsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AdminViewproductsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
