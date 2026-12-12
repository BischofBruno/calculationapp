import { Component, OnInit } from '@angular/core';
import { TestService } from '../../services/test.service';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule, RouterOutlet],
  selector: 'app-configurationtest',
  styleUrl: './configurationtest.scss',
  templateUrl: './configurationtest.html',
})
export class Configurationtest {
  private values: ReturnType<TestService['getConfig']> = [];

  
  constructor(
    private router: Router,
    private testService: TestService) { }
   

  ngOnInit() {
    this.values = this.testService.getConfig();
  }

 
  public buttonClick() {
    this.testService.saveConfig(this.values);
    
    this.router.navigate(['/exercisetest']);
    
  }

}

