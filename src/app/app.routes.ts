import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import {Normal} from './configuration/normal/normal';
import { App } from './app';







export const routes: Routes = [ 
  { path: '', component: App },        // Statische Pfade zuerst
  { path: 'configuration', component: Normal },  
  { path: '**', redirectTo: '' },      
 
];
