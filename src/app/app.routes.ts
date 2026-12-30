import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Equine } from './pages/equine/equine';
import { Assistance } from './pages/assistance/assistance';
import { Developpement } from './pages/developpement/developpement';
import { Contact } from './pages/contact/contact';
import { Histoire } from './pages/histoire/histoire';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Céline EquiTech Services — Services équins, informatique et développement à Wandignies-Hamage',
    data: {
      description:
        "Céline EquiTech Services à Wandignies-Hamage : prestations équestres (garde et soins de chevaux), assistance informatique et développement d'applications Java / Angular.",
    },
  },
  {
    path: 'services-equins',
    component: Equine,
    title: 'Garde et soins de chevaux à Wandignies-Hamage | Céline EquiTech Services',
    data: {
      description:
        "Prestations équestres à Wandignies-Hamage et alentours (Orchies, Douai, Valenciennes, Pévèle, frontière belge) : sortie des chevaux, paillage, foin, soins courants, relais d'absence. Disponibilités en janvier 2027.",
    },
  },
  {
    path: 'assistance-informatique',
    component: Assistance,
    title: 'Assistance informatique à domicile dans le Nord | Céline EquiTech Services',
    data: {
      description:
        'Assistance informatique à domicile et à distance dans le Nord : dépannage, démarches en ligne, accompagnement des particuliers et des professionnels.',
    },
  },
  {
    path: 'developpement',
    component: Developpement,
    title: "Développeuse Java / Angular — plus de 15 ans d'expérience | Céline EquiTech Services",
    data: {
      description:
        "Développeuse Java / Spring Boot et Angular, plus de 15 ans d'expérience : applications web sur mesure, API REST, SQL, Git.",
    },
  },
  {
    path: 'contact',
    component: Contact,
    title: 'Contact | Céline EquiTech Services — Wandignies-Hamage',
    data: {
      description:
        "Contacter Céline EquiTech Services à Wandignies-Hamage : téléphone, e-mail et zone d'intervention (Orchies, Douai, Valenciennes, Pévèle, frontière belge).",
    },
  },
  {
    path: 'histoire',
    component: Histoire,
    title: 'Mon histoire | Céline EquiTech Services',
    data: {
      description:
        "Mon histoire : le parcours de Céline, groom de spectacle équestre et de concours, fondatrice de Céline EquiTech Services à Wandignies-Hamage.",
    },
  },
  { path: '**', redirectTo: '' },
];
