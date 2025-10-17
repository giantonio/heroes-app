import { Injectable } from "@angular/core";
import { BehaviorSubject, delay, map, Observable, of } from "rxjs";
import { Hero } from "../../features/heroes/models/hero.model";

@Injectable({
    providedIn: 'root'
  })
  export class HeroService {

    private heroes$: BehaviorSubject<Hero[]> = new BehaviorSubject<Hero[]>([        

        /*{ id: 1, name: 'Batman', power: 'Inteligencia', universe: 'DC' },
        { id: 2, name: 'Spider-Man', power: 'Agilidad', universe: 'Marvel' },
        { id: 3, name: 'Wonder Woman', power: 'Fuerza', universe: 'DC' },*/
      ]);     

      constructor() {}

      getAll(): Observable<Hero[]> {
        return this.heroes$.asObservable().pipe(delay(500));
      }

      getHeroById(id:number): Observable<Hero | undefined> {
        return this.heroes$.pipe(
          map(heroes => heroes.find(h => h.id === id)),
          delay(500)
        );
      }

      add(hero: Hero): void {
        console.log('hero',hero)
        const currentHeroes = this.heroes$.value;
        const newHeroes = [...currentHeroes, hero]       
        this.heroes$.next(newHeroes);        
      }

      update(hero: Hero): Observable<Hero> {
        const current = this.heroes$.value.map(h => (h.id === hero.id ? hero : h));
        this.heroes$.next(current);
        return of(hero).pipe(delay(500));
      }
    
      delete(id: number): Observable<boolean> {
        const current = this.heroes$.value.filter(h => h.id !== id);
        this.heroes$.next(current);
        return of(true).pipe(delay(500));
      }

      getHeroesCount(): number {
        return (this.heroes$.value.length);
      }

      getHeroesByName(name: string): Observable<Hero[]> {
        return this.getAll().pipe(
          map(heroes=>
            heroes.filter(h=>h.name.toLowerCase().includes(name.toLowerCase())
            ) )         
        );
      }

  }