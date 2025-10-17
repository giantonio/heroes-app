import { render, screen } from '@testing-library/angular';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeaderComponent } from './header.component';

describe('HeaderComponent (sinh karma)', () => {
  //let component: HeaderComponent;
  //let fixture: ComponentFixture<HeaderComponent>;
  it('debería renderizar el título correspondiente',async ()=>{
    await render(HeaderComponent);
    expect(screen.getByText('Heroes App')).toBeTruthy();
  })

  it('debería contener los botones de navegacion',async ()=>{
    await render(HeaderComponent);
    const heroesBtn = screen.getByText('Héroes');
    const newBtn = screen.getByText('Nuevo');

    expect(heroesBtn).toBeTruthy();
    expect(newBtn).toBeTruthy();

  })

  /*beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });*/

  /*it('should create', () => {
    expect(component).toBeTruthy();
  });*/
});
