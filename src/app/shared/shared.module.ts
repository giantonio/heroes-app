import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';


import { ConfirmDialogComponent } from './components/confirm-dialog/confirm-dialog.component';
import { MaterialModule } from './material.module';
import { LoaderComponent } from './components/loader/loader.component';



@NgModule({
  declarations: [ConfirmDialogComponent,LoaderComponent],
  imports: [CommonModule,MaterialModule],
  exports:[
    MaterialModule,
    ConfirmDialogComponent,
    LoaderComponent
  ]
})
export class SharedModule { }
