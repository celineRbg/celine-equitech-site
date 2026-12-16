import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink],
  templateUrl: './site-header.html',
  styleUrl: './site-header.css'
})
export class SiteHeader {

  private router = inject(Router);

  private pageConfig = {
    '/': {
      title: 'Céline EquiTech Services',
      subtitle: 'Services équins • Assistance informatique • Développement d’applications',
      logo: 'images/logo_general.png'
    },

    '/services-equins': {
      title: 'Services équins',
      subtitle: 'Soins, grooming et assistance auprès des chevaux',
      logo: 'images/logo_equin.png'
    },

    '/assistance-informatique': {
      title: 'Assistance informatique',
      subtitle: 'Accompagnement numérique et aide aux démarches en ligne',
      logo: 'images/logo_info.png'
    },

    '/developpement': {
      title: 'Développement d’applications',
      subtitle: 'Java • Spring Boot • Angular',
      logo: 'images/logo_dev.png'
    },

    '/contact': {
      title: 'Contact',
      subtitle: 'Échangeons sur votre projet ou votre besoin',
      logo: 'images/logo_general.png'
    },

    '/histoire': {
      title: 'Histoire',
      subtitle: 'Du monde équestre au développement logiciel, un parcours guidé par la passion et l\'envie d\'accompagner.',
      logo: 'images/logo_general.png'
    }
  };

  get page() {
    return this.pageConfig[this.router.url as keyof typeof this.pageConfig]
      ?? this.pageConfig['/'];
  }

}