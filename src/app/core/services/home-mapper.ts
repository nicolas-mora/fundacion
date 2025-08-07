import { inject, Injectable } from '@angular/core';
import { map } from 'rxjs';
import { Rescued } from '../interfaces/rescued-data';
import { RescuedApi } from '../../api/services/rescued-api';

@Injectable({
  providedIn: 'root'
})
export class HomeMapper {

  private readonly rescued = inject(RescuedApi);

  getRescued() {
    return this.rescued.getAllRescued().pipe(
      map(res => {
        return res.map(rescued => {
          const resc: Rescued = {
            rescuedImage: rescued.image,
            rescuedName: rescued.name,
            rescuedGenre: rescued.genre,
            rescuedAge: rescued.age
          }
          return resc;
        })
      })
    )
  }
}
