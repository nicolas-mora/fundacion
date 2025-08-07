// import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { RescuedResponse } from '../interfaces/rescued-api-data';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class RescuedApi {

  private readonly http = inject(HttpClient);

  getAllRescued(): Observable<RescuedResponse[]> {
    const rescued: RescuedResponse[] = [
      {
        image: 'Image1',
        name: 'Name1',
        genre: 'Genre1',
        age: 'Age1'
      },
      {
        image: 'Image2',
        name: 'Name2',
        genre: 'Genre2',
        age: 'Age2'
      },
    ]
    return of(rescued);
  }

  getRescuedDetail() {
    return of({})
  }
}
