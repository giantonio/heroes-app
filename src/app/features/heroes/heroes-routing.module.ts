import { RouterModule, Routes } from "@angular/router";
import { HeroesListPageComponent } from "./pages/heroes-list-page/heroes-list-page.component";
import { HeroEditPageComponent } from "./pages/hero-edit-page/hero-edit-page.component";
import { NgModule } from "@angular/core";
import { HeroFormPageComponent } from "./pages/hero-form-page/hero-form-page.component";

export const heroesRouters: Routes = [ 
    { path: '', component: HeroesListPageComponent},
    { path: 'new', component: HeroFormPageComponent},
    { path: 'edit/:id',component: HeroEditPageComponent}
];

@NgModule({
    imports: [RouterModule.forChild(heroesRouters)],  // 👈 aquí usamos la constante
    exports: [RouterModule]
  })
 export class HeroesRoutingModule {}