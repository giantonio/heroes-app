import { Component, EventEmitter, OnDestroy, OnInit, Output } from '@angular/core';
import { FormControl } from '@angular/forms';
import { debounce, debounceTime, distinctUntilChanged, pipe, Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-hero-filter',  
  templateUrl: './hero-filter.component.html',
  styleUrl: './hero-filter.component.scss'
})
export class HeroFilterComponent implements OnInit, OnDestroy{

  @Output() filterChange = new EventEmitter<string>();

  searchControl = new FormControl('');
  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(400),
        distinctUntilChanged(), 
        takeUntil(this.destroy$)
      )
      .subscribe(value=>this.filterChange.emit(value||''))
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }



}
