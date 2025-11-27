import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Bucket } from './cesta';

describe('Cesta', () => {
  let component: Bucket;
  let fixture: ComponentFixture<Bucket>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Bucket]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Bucket);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
