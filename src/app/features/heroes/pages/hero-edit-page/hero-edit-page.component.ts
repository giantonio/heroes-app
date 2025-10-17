import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HeroService } from '../../../../core/services/hero.service';
import { Hero } from '../../models/hero.model';

interface NewHero{
  id:number;
  name:string;
  power:string;
  universe:string;
}

@Component({
  selector: 'app-hero-edit-page',  
  templateUrl: './hero-edit-page.component.html',
  styles: ``
})
export class HeroEditPageComponent {

  hero?: Hero;  

  constructor(
    private fb: FormBuilder,
    private heroesService: HeroService,
    private router: Router,
    private routeActive: ActivatedRoute
  ) {}

  ngOnInit(): void {

    const id = this.routeActive.snapshot.paramMap.get('id');
    this.heroesService.getHeroById(Number(id)).subscribe(
      (data)=>{
        this.hero=data;
      }
    );    
  } 

  onSave(hero:Hero) {       
    const id = this.heroesService.getHeroesCount();  
    this.heroesService.update(hero);
    this.router.navigate(['heroes']);
  }

}
