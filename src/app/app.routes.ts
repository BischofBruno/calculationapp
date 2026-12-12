import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { App } from './app';
import { Home } from './home/home';

import { Configuration } from './configuration/normal/configuration';
import { Configurationtest } from './configuration/configurationtest/configurationtest';

import { Reihen1 } from './exercise/kleines1x1/reihen1/reihen1';
import { Reihen2 } from './exercise/kleines1x1/reihen2/reihen2';
import { Reihen3 } from './exercise/kleines1x1/reihen3/reihen3';

import { Exercise } from './exercise/normal/exercise/exercise';

import { Normal } from './results/normal/normal';

import { Timer } from './time/timer/timer';


export const routes: Routes = [ 
  { path: '', component: App }, 
  { path: 'home', component: Home },
  { path: 'exercise', component: Exercise },
  { path: 'configuration', component: Configuration },
  { path: 'configurationtest', component: Configurationtest },
  { path: 'reihen1', component: Reihen1 },
  { path: 'reihen2', component: Reihen2 },
  { path: 'reihen3', component: Reihen3 },
  
  { path: 'resultsnormal', component: Normal },

  { path: 'timer' , component: Timer },
  
  { path: '**', redirectTo: '' },      
 
];
