import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { CategoriesType } from '../models/spending-data/categories-type';
import { SpendingData } from '../static-data/spending-data';

@Injectable({
  providedIn: 'root'
})
export class SpendingDataService {
  public getCategories(): Observable<CategoriesType[]> {
    return of(SpendingData['CategoriesType']);
  }
}
