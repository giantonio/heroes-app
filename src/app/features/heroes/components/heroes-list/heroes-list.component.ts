import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Hero } from '../../models/hero.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-heroes-list', 
  templateUrl: './heroes-list.component.html',
  styleUrls: ['./heroes-list.component.scss']
})
export class HeroesListComponent {
  
  @Input() heroes: Hero[] = [];

  @Output() edit = new EventEmitter<Hero>();
  @Output() delete = new EventEmitter<Hero>();
  @Output() save = new EventEmitter<Hero>();

  onEdit(hero: Hero) {
    this.edit.emit(hero);
  }

  onDelete(hero: Hero) {
    this.delete.emit(hero);
  }

}
