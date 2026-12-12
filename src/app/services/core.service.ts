
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { ExerciseConfig } from '../interfaces/exercise-config';
import { FormType } from '../configuration/form-type';
import { signal } from '@angular/core';


@Injectable({
  providedIn: 'root',
})

export class CoreService {
  
  private defaultValues: FormType[];

  constructor(private http: HttpClient) {
    this.defaultValues = [];
    this.defaultValues.push(new FormType('Gib hier deinen Namen ein', "NoName"));
    this.defaultValues.push(new FormType('Wie gross sollen die Summanden mindestens sein?', "10"));
    this.defaultValues.push(new FormType('Wie gross dürfen die Summanden höchstens sein?', "400"));
    this.defaultValues.push(new FormType('Wie gross soll der Minuend mindestens sein?', "30"));
    this.defaultValues.push(new FormType('Wie gross darf der Minuend höchstens sein?', "300"));
    this.defaultValues.push(new FormType('Wie gross darf der Subtrahend mindestens sein?', "5"));
    this.defaultValues.push(new FormType('Wie gross darf der Subtrahend höchstens sein?', "60"));
    this.defaultValues.push(new FormType('Wie gross dürfen die Faktoren mindestens sein?', "3"));
    this.defaultValues.push(new FormType('Wie gross dürfen die Faktoren höchstens sein?', "20"));
    this.defaultValues.push(new FormType('Wie gross darf der Divisor mindestens sein?', "2"));
    this.defaultValues.push(new FormType('Wie gross darf der Divisor höchstens sein?', "15"));
    this.defaultValues.push(new FormType('alle(4), ohne Div(3), Add/Subt(2), nur Add(1)', "4"));
  }

  
  public getExercise(): Promise<ExerciseConfig> {
    return firstValueFrom(this.http.get<ExerciseConfig>('/assets/exercise-config.json'));
  }

  public saveConfig(values: FormType[]) {
    sessionStorage.setItem('values', JSON.stringify(values));
    }

  public getConfig(): FormType[] {
    const values = sessionStorage.getItem('values');
    if (values !== null && values !== undefined && values.length > 0) {
      return JSON.parse(values) as FormType[];
    }
    return this.defaultValues;
  }

  private valuesSignal = signal<FormType[]>(this.getConfig());

  public getValuesSignal() {
  return this.valuesSignal.asReadonly();
  }
}
