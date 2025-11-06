import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FirebaseTableKxpLibComponent } from './firebase-table-kxp-lib.component';

describe('FirebaseTableKxpLibComponent', () => {
  let component: FirebaseTableKxpLibComponent;
  let fixture: ComponentFixture<FirebaseTableKxpLibComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FirebaseTableKxpLibComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FirebaseTableKxpLibComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
