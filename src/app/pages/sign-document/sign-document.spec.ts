import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignDocument } from './sign-document';

describe('SignDocument', () => {
  let component: SignDocument;
  let fixture: ComponentFixture<SignDocument>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignDocument]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignDocument);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
