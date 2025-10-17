import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroesListComponent } from './components/heroes-list/heroes-list.component';
import { HeroFormComponent } from './components/hero-form/hero-form.component';
import { HeroesListPageComponent } from './pages/heroes-list-page/heroes-list-page.component';
import { HeroEditPageComponent } from './pages/hero-edit-page/hero-edit-page.component';
import { SharedModule } from '../../shared/shared.module';
import { ReactiveFormsModule } from '@angular/forms';
import { HeroesRoutingModule } from './heroes-routing.module';
import { HeroFormPageComponent } from './pages/hero-form-page/hero-form-page.component';
import { HeroFilterComponent } from './components/hero-filter/hero-filter.component';
import { CapitalizePipe } from '../../shared/pipes/capitalize.pipe';



@NgModule({
  declarations: [
    HeroesListComponent,
    HeroFormComponent,    
    HeroesListPageComponent,
    HeroEditPageComponent,
    HeroFormPageComponent,    
    HeroFilterComponent
  ],
  imports: [
    CommonModule,    
    SharedModule,
    ReactiveFormsModule,
    HeroesRoutingModule,
    CapitalizePipe
]
})
export class HeroesModule { }
