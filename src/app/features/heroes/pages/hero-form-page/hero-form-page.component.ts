import { Component, OnInit } from '@angular/core';
import { Hero } from '../../models/hero.model';
import { ActivatedRoute, Router } from '@angular/router';
import { HeroService } from '../../../../core/services/hero.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

interface NewHero{
  id:number;
  name:string;
  power:string;
  universe:string;
}

@Component({
  selector: 'app-hero-form-page',  
  templateUrl: './hero-form-page.component.html',
  styleUrl: './hero-form-page.component.scss'
})
export class HeroFormPageComponent implements OnInit{        

  form!: FormGroup;
  newForm!: NewHero;
  heroId?: number;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private heroesService: HeroService,
    private router: Router,
    private routeActive: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.initForm();    
    this.routeActive.params.subscribe(
      (param)=>{
        this.heroId = param['id'];
      }
    );        
  }

  private initForm() {
    this.form = this.fb.group({
      name: [''],
      power: [''],
      universe:['']
    });
  }

  save() {
    console.log('Nuevo héroe');
    if (this.form.invalid) return;   

    this.loading = true;

    const id = this.heroesService.getHeroesCount();
    this.newForm = {
      id: (id+1),
      name: this.form.get('name')?.value.toUpperCase(),
      power: this.form.get('power')?.value,
      universe: this.form.get('universe')?.value
    }
    
    this.heroesService.add(this.newForm);
    this.router.navigate(['heroes']);
  }


}
