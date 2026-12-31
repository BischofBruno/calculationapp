import { Component, OnInit, Injectable } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { finalize } from 'rxjs';
import { CoreService } from '../../services/core.service';
import { FormsModule } from '@angular/forms';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Router } from '@angular/router';

declare module '../../services/core.service' {
  interface CoreService {
    getConfig(): any[];
    saveConfig(values: any[]): void;
    resetFormData(): void;
  }
}

@Injectable({
  providedIn: 'root'
})


@Component({
  imports: [ FormsModule, RouterOutlet, RouterLink ],
  selector: 'app-configuration-normal',
  styleUrl: './configuration-normal.scss',
  templateUrl: './configuration-normal.html',
})


export class ConfigurationNormal implements OnInit {

  private values: ReturnType<CoreService['getConfig']> = [];

  constructor(
    
    private router: Router,
    private coreService: CoreService) { }

    ngOnInit() {
    this.values = this.coreService.getConfig();
    
  }

  ngOnDestroy() {
    this.coreService.resetFormData?.();
  }

  public buttonClick() {
    this.coreService.saveConfig(this.values);
    // console.log('Values: ' + JSON.stringify(this.values));

    this.router.navigate(['/exercisenormal']);
    
    
    
  }

}
