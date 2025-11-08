import { Routes } from '@angular/router';
import {AiCahtComponent} from './module/ai-caht/ai-caht';

export const routes: Routes = [
  {
    path: '',
    component: AiCahtComponent
  },
  {
    path: '**',
    redirectTo: ''
  },
];
