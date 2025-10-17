import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroFormPageComponent } from './hero-form-page.component';

describe('HeroFormPageComponent', () => {
  let component: HeroFormPageComponent;
  let fixture: ComponentFixture<HeroFormPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroFormPageComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(HeroFormPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
