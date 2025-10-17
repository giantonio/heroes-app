import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroEditPageComponent } from './hero-edit-page.component';

describe('HeroEditPageComponent', () => {
  let component: HeroEditPageComponent;
  let fixture: ComponentFixture<HeroEditPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroEditPageComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(HeroEditPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
