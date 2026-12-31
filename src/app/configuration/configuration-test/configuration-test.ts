import { Component, OnInit } from '@angular/core';
import { TestService } from '../../services/test.service';
import { Router } from '@angular/router';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

declare module '../../services/test.service' {
  interface TestService {
    getConfig(): any[];
    saveConfig(values: any[]): void;
    resetFormData(): void;
  }
}

@Component({
  imports: [ FormsModule, RouterOutlet ],
  selector: 'app-configuration-test',
  styleUrl: './configuration-test.scss',
  templateUrl: './configuration-test.html',
})



export class ConfigurationTest {
  private valuesTest: ReturnType<TestService['getConfig']> = [];

  
  constructor(
    private router: Router,
    private testService: TestService) { }
   

  ngOnInit() {
    this.valuesTest = this.testService.getConfig();
  }

  ngOnDestroy() {
    this.testService.resetFormData?.();
  }

 
  public buttonClick() {
    this.testService.saveConfig(this.valuesTest);
    
    this.router.navigate(['/exercisetest']);
    
  }

}

