import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { Hero } from '../../models/hero.model';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HeroService } from '../../../../core/services/hero.service';
import { BehaviorSubject, map } from 'rxjs';

@Component({
  selector: 'app-hero-form',  
  templateUrl: './hero-form.component.html',
  styleUrls: ['./hero-form.component.scss']  
})
export class HeroFormComponent implements OnChanges{  

  @Input() hero?: Hero;
  @Output() save = new EventEmitter<Hero>();
  public estaNombre$!: BehaviorSubject<Hero[]>

  form!: FormGroup;

  constructor(private fb: FormBuilder,
              private heroService:HeroService,
              private router:Router) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: [this.hero?.name ?? '', [Validators.required, Validators.minLength(2)]],
      power: [this.hero?.power ?? '', Validators.required],
      universe: [this.hero?.universe ?? '', Validators.required],
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
      if(changes['hero']&&this.hero){
        this.form.patchValue(this.hero);
      }
  }

  onSubmit() {
   
    console.log('campo name:',this.form.value.name)

    const hero: Hero = {
      ...this.hero,
      ...this.form.value,
      name: this.form.value.name.toUpperCase(), 
    };
    console.log('Guardar heroe',hero)
    
    if (this.form.valid) {      
      this.save.emit(hero);
    } else {
      this.form.markAllAsTouched();      
      this.save.emit(hero);
    }
    this.router.navigate(['/heroes']);
  }

}
