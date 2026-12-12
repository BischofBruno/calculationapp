import { Component, OnInit } from '@angular/core';
import { CoreService } from '../../services/core.service';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Router } from '@angular/router';


@Component({
  imports: [ FormsModule, RouterOutlet ],
  selector: 'app-configuration',
  styleUrl: './configuration.scss',
  templateUrl: './configuration.html',
})
export class Configuration implements OnInit {

  public values: ReturnType<CoreService['getConfig']> = [];

  constructor(
    private router: Router,
    private coreService: CoreService) { }

    ngOnInit() {
    this.values = this.coreService.getConfig();
    
  }

  public buttonClick() {
    this.coreService.saveConfig(this.values);
    // console.log('Values: ' + JSON.stringify(this.values));

    this.router.navigate(['/exercise']);
    
    
    
  }

}
