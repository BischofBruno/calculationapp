import { Routes } from '@angular/router';
import { Home } from './home/home';

import { ConfigurationNormal } from './configuration/configuration-normal/configuration-normal';
import { ConfigurationTest } from './configuration/configuration-test/configuration-test';
import { ConfigurationLevels } from './configuration/configuration-levels/configuration-levels';
import { ConfigurationTestLevels } from './configuration/configuration-test-levels/configuration-test-levels';

import { MenuReihen } from './reihen/menu-reihen/menu-reihen';
import { ConfigurationReihen1 } from './reihen/configuration-reihen/configuration-reihen1/configuration-reihen1';
import { ExerciseReihen1 } from './reihen/exercise-reihen/exercise-reihen1/exercise-reihen1';
import { ConfigurationReihen2 } from './reihen/configuration-reihen/configuration-reihen2/configuration-reihen2';
import { ExerciseReihen2 } from './reihen/exercise-reihen/exercise-reihen2/exercise-reihen2';
import { ExerciseReihen3 } from './reihen/exercise-reihen/exercise-reihen3/exercise-reihen3';
import { ExerciseReihen4 } from './reihen/exercise-reihen/exercise-reihen4/exercise-reihen4';

import { ExerciseNormal } from './exercise/exercise-normal/exercise-normal/exercise-normal';
import { ExerciseTest } from './exercise/exercise-test/exercise-test';
import { ExerciseLevels } from './exercise/exercise-levels/exercise-levels';
import { ExerciseTestLevels } from './exercise/exercise-test-levels/exercise-test-levels';

import { ResultsNormal } from './results/results-normal/results-normal';
import { ResultsTest } from './results/results-test/results-test';
import { ResultsLevels } from './results/results-levels/results-levels';
import { ResultsTestLevels } from './results/results-test-levels/results-test-levels';

import { Timer } from './time/timer/timer';
import { Counter } from './time/counter/counter';
import { CounterTestLevel } from './time/counter-test-level/counter-test-level';


export const routes: Routes = [ 
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home },
  
     
  { path: 'configurationnormal', component: ConfigurationNormal },
  { path: 'configurationtest', component: ConfigurationTest },
  { path: 'configurationlevels', component: ConfigurationLevels },
  { path: 'configurationtestlevels', component: ConfigurationTestLevels },

  { path: 'menu-reihen', component: MenuReihen },
  { path: 'configurationreihen1', component: ConfigurationReihen1 },
  { path: 'exercise-reihen1/:reihe', component: ExerciseReihen1 },
  { path: 'configurationreihen2', component: ConfigurationReihen2 },
  { path: 'exercise-reihen2/:reihe', component: ExerciseReihen2 },
  { path: 'exercisereihen3', component: ExerciseReihen3 },
  { path: 'exercisereihen4', component: ExerciseReihen4 },
  
  { path: 'exercisenormal', component: ExerciseNormal },
  { path: 'exercisetest', component: ExerciseTest },
  { path: 'exerciselevels', component:  ExerciseLevels },
  { path: 'exercisetestlevels', component:  ExerciseTestLevels },
  
    
  { path: 'resultsnormal', component: ResultsNormal },
  { path: 'resultstest', component: ResultsTest },
  { path: 'resultslevels', component: ResultsLevels },
  { path: 'resultstestlevels', component: ResultsTestLevels },

  { path: 'timer' , component: Timer },
  { path: 'counter' , component: Counter },
  { path: 'countertestlevel' , component: CounterTestLevel },

  { path: '**', redirectTo: '' },      
 
];
