import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { App } from './app';
import { Home } from './home/home';

import { Configuration } from './configuration/normal/configuration';
import { Configurationtest } from './configuration/configurationtest/configurationtest';
import { Levels } from './configuration/levels/levels';
import { Configurationtestlevels } from './configuration/configurationtestlevels/configurationtestlevels';

import { Reihen1 } from './exercise/kleines1x1/reihen1/reihen1';
import { Reihen2 } from './exercise/kleines1x1/reihen2/reihen2';
import { Reihen3 } from './exercise/kleines1x1/reihen3/reihen3';

import { Exercise } from './exercise/normal/exercise/exercise';
import { Exercisetest } from './exercise/exercisetest/exercisetest';
import { Exerciselevels } from './exercise/exerciselevels/exerciselevels';
import { Exercisetestlevels } from './exercise/exercisetestlevels/exercisetestlevels';

import { Normal } from './results/normal/normal';
import { Resultstest } from './results/resultstest/resultstest';
import { Resultslevels } from './results/resultslevels/resultslevels';
import { Resultstestlevels } from './results/resultstestlevels/resultstestlevels';

import { Timer } from './time/timer/timer';
import { Counter } from './time/counter/counter';
import { Countertestlevel } from './time/countertestlevel/countertestlevel';


export const routes: Routes = [ 
  { path: '', component: App }, 
  { path: 'home', component: Home },
  
  { path: 'configuration', component: Configuration },
  { path: 'configurationtest', component: Configurationtest },
  { path: 'configurationlevels', component: Levels },
  { path: 'configurationtestlevels', component: Configurationtestlevels },

  { path: 'exercise', component: Exercise },
  { path: 'exercisetest', component: Exercisetest },
  { path: 'exerciselevels', component:  Exerciselevels },
  { path: 'exercisetestlevels', component:  Exercisetestlevels },
  
  { path: 'reihen1', component: Reihen1 },
  { path: 'reihen2', component: Reihen2 },
  { path: 'reihen3', component: Reihen3 },
  
  { path: 'resultsnormal', component: Normal },
  { path: 'resultstest', component: Resultstest },
  { path: 'resultslevels', component: Resultslevels },
  { path: 'resultstestlevels', component: Resultstestlevels },

  { path: 'timer' , component: Timer },
  { path: 'counter' , component: Counter },
  { path: 'countertestlevel' , component: Countertestlevel },
  
  { path: '**', redirectTo: '' },      
 
];
