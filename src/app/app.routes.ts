import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Equine } from './pages/equine/equine';
import { Assistance } from './pages/assistance/assistance';
import { Developpement } from './pages/developpement/developpement';
import { Contact } from './pages/contact/contact';
import { Histoire } from './pages/histoire/histoire';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'services-equins', component: Equine },
  { path: 'assistance-informatique', component: Assistance },
  { path: 'developpement', component: Developpement },
  { path: 'contact', component: Contact },
  { path: 'histoire', component: Histoire },
  { path: '**', redirectTo: '' }
];