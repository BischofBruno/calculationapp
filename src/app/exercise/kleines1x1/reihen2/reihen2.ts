import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { signal } from '@angular/core';



@Component({
  imports: [RouterOutlet, FormsModule],
  selector: 'app-reihen2',
  styleUrl: './reihen2.scss',
  templateUrl: './reihen2.html',
})
  

export class Reihen2 {
  protected formData = signal({
    result1: '',
    result2: '',
    result3: '',
    result4: '',
    result5: '',
    result6: '',
    result7: '',
    result8: '',
    result9: '',
    result10: ''
  });
  
    
  
  private arrayReihe: string[] = ['..', '..', '..', '..', '..', '..', '..', '..', '..', '..'];
  private arrayFaktor: string[] = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];
  private reihe: string = '..';

  
  constructor() {  }
    
  private initialize2erReihe() {
    this.formData.update(data => ({ ...data, result1: '', result2: '', result3: '',result4: '',result5: '',result6: '',result7: '',result8: '',result9: '',result10: '', }));
    this.reihe = '2';
    this.arrayReihe = [2, 4, 6, 8, 10, 12, 14, 16, 18, 20].map(String);
  }
    private initialize3erReihe() {
      this.formData.update(data => ({ ...data, result1: '', result2: '', result3: '',result4: '',result5: '',result6: '',result7: '',result8: '',result9: '',result10: '', }));
      this.reihe = '3';
      this.arrayReihe = [3, 6, 9, 12, 15, 18, 21, 24, 27, 30].map(String);
    }
    private initialize4erReihe() {
     this.formData.update(data => ({ ...data, result1: '', result2: '', result3: '',result4: '',result5: '',result6: '',result7: '',result8: '',result9: '',result10: '', }));
      this.reihe = '4';
      this.arrayReihe = [4, 8, 12, 16, 20, 24, 28, 32, 36, 40].map(String);
    }
    private initialize5erReihe() {
      this.formData.update(data => ({ ...data, result1: '', result2: '', result3: '',result4: '',result5: '',result6: '',result7: '',result8: '',result9: '',result10: '', }));
      this.reihe = '5';
      this.arrayReihe = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50].map(String);
    }
    private initialize6erReihe() {
      this.formData.update(data => ({ ...data, result1: '', result2: '', result3: '',result4: '',result5: '',result6: '',result7: '',result8: '',result9: '',result10: '', }));
      this.reihe = '6';
      this.arrayReihe = [6, 12, 18, 24, 30, 36, 42, 48, 54, 60].map(String);
    }
    private initialize7erReihe() {
      this.formData.update(data => ({ ...data, result1: '', result2: '', result3: '',result4: '',result5: '',result6: '',result7: '',result8: '',result9: '',result10: '', }));
      this.reihe = '7';
      this.arrayReihe = [7, 14, 21, 28, 35, 42, 49, 56, 63, 70].map(String);
    }
    private initialize8erReihe() {
      this.formData.update(data => ({ ...data, result1: '', result2: '', result3: '',result4: '',result5: '',result6: '',result7: '',result8: '',result9: '',result10: '', }));
      this.reihe = '8';
      this.arrayReihe = [8, 16, 24, 32, 40, 48, 56, 64, 72, 80].map(String);
    }
    private initialize9erReihe() {
      this.formData.update(data => ({ ...data, result1: '', result2: '', result3: '',result4: '',result5: '',result6: '',result7: '',result8: '',result9: '',result10: '', }));
      this.reihe = '9';
      this.arrayReihe = [9, 18, 27, 36, 45, 54, 63, 72, 81, 90].map(String);
    }
    private initialize10erReihe() {
      this.formData.update(data => ({ ...data, result1: '', result2: '', result3: '',result4: '',result5: '',result6: '',result7: '',result8: '',result9: '',result10: '', }));
      this.reihe = '10';
      this.arrayReihe = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map(String);
    }
    private checkResults() {

    if (this.formData().result1 == this.arrayReihe[0] && this.formData().result2 == this.arrayReihe[1] && this.formData().result3 == this.arrayReihe[2] && this.formData().result4 == this.arrayReihe[3] && this.formData().result5 == this.arrayReihe[4] && this.formData().result6 == this.arrayReihe[5] && this.formData().result7 == this.arrayReihe[6] && this.formData().result8 == this.arrayReihe[7] && this.formData().result9 == this.arrayReihe[8] && this.formData().result10 == this.arrayReihe[9]) {
      const messageBody = document.querySelector('#message-right');
      if (messageBody) {
        messageBody.classList.remove('is-hidden');
      }
      {const messageBody = document.querySelector('#message-false');
      if (messageBody) {
        messageBody.classList.add('is-hidden');
      };}
    }
  }
}