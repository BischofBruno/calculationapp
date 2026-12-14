import { Injectable} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { ExerciseConfig } from '../interfaces/exercise-config';
import { FormType } from '../configuration/form-type';
import { signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})

export class TestlevelsService {
    private defaultValues: FormType[];
  
    constructor(private http: HttpClient) {
      this.defaultValues = [];
      this.defaultValues.push(new FormType('Gib hier deinen Namen ein', "NoName"));
  }

  public getExercise(): Promise<ExerciseConfig> {
    return firstValueFrom(this.http.get<ExerciseConfig>('/assets/exercise-config.json'));
  }

  public saveConfig(values: FormType[]) {
    sessionStorage.setItem('valuesTestLevels', JSON.stringify(values));
    }

  public getConfig(): FormType[] {
    const values = sessionStorage.getItem('valuesTestLevels');
    if (values !== null && values !== undefined && values.length > 0) {
      return JSON.parse(values) as FormType[];
    }
    return this.defaultValues;
  }

  public valuesSignal = signal<FormType[]>(this.getConfig());

  public getValuesSignal() {
  return this.valuesSignal.asReadonly();
  }
}

