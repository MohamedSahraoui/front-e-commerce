import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AjoutPaymentComponent } from './ajout-payment.component';

describe('AjoutPaymentComponent', () => {
  let component: AjoutPaymentComponent;
  let fixture: ComponentFixture<AjoutPaymentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AjoutPaymentComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AjoutPaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
