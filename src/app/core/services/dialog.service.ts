import { Injectable } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { map, Observable, take } from "rxjs";
import { ConfirmDialogComponent, ConfirmDialogData } from "../../shared/components/confirm-dialog/confirm-dialog.component";


@Injectable({
    providedIn: 'root'
})
export class DialogService {

  constructor(private dialog: MatDialog){        
  }
   
  confirm(title: string, message: string): Observable<boolean> {
      const dialogRef = this.dialog.open<ConfirmDialogComponent, ConfirmDialogData, boolean>(
        ConfirmDialogComponent,
        {
          width: '400px',
          data: { title, message }
        }
      );
      //return dialogRef.afterClosed(); // devuelve true o false
      return dialogRef.afterClosed().pipe(
          take(1),
          map(result => result === true)
        );
    }
}