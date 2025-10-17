import { Component, OnInit } from '@angular/core';
import { Hero } from '../../models/hero.model';
import { Router } from '@angular/router';
import { HeroService } from '../../../../core/services/hero.service';
import { BehaviorSubject, Observable, Subject, subscribeOn } from 'rxjs';
import { NotificationService } from '../../../../core/services/notification.service';
import { DialogService } from '../../../../core/services/dialog.service';

@Component({
  selector: 'app-heroes-list-page',  
  templateUrl: './heroes-list-page.component.html',
  styleUrls: ['./heroes-list-page.component.scss']
})
export class HeroesListPageComponent implements OnInit {

  heroesCount:number=0;
  heroes: Hero[] = [];
  heroe?:Hero;
  isLoading = true;
  filteredHeroes$ = this.heroService.getAll(); 

  constructor(private router: Router,
              private heroService:HeroService,
              private notificacionService:NotificationService,
              private dialogService: DialogService  ) {}

  ngOnInit(): void {     
    this.heroService.getAll().subscribe(
      {
        next:heroes=>{
          this.heroes=heroes
          this.isLoading = false;
        },
        error: ()=>{
          this.notificacionService.error('Error al cargar héroes');
      this.isLoading = false;
        }
      }
    );
  }
  
  onCreate() {
    this.router.navigate(['/heroes/new']);
  }

  onEdit(hero: Hero) {
    const id = (hero.id==undefined) ? this.heroService.getHeroesCount() : hero.id;           
    this.router.navigate(['/heroes/edit', id]);
  }

  onDelete(hero: Hero) {
    //this. heroes$ = this. heroes$.filter(h => h.id !== hero.id);
    this.dialogService.confirm('Confirmar eliminación', `¿Deseas eliminar a ${hero.name}?`)
      .subscribe(
        (confirm)=>{
          this.heroService.delete(hero.id).subscribe(() => {
            this.notificacionService.success(`Héroe ${hero.name} eliminado`);
          });
        }
      );    
  }

  onFilterChange(name:string):void{
    console.log('nombre',name)
    this.heroService.getHeroesByName(name).subscribe(
      (value)=>{
        if(value.length==1){
          this.heroes=value
        }else{
          this.heroService.getAll().subscribe((valor)=>this.heroes=valor);
        }                  
      }
    );
  }

}
