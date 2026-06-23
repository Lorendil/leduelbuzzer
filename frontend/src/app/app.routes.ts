import { Routes } from '@angular/router';
import { Test } from './component/test/test';
import { AppComponent } from './app';
import { Buzzer } from './component/buzzer/buzzer';

export const routes: Routes = [
    {path: '', component: Buzzer},
    {path:'test', component: Test}
];
