import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';

interface Project {
  id: number;
  name: string;
  descriptionKey: string;
  technologies: string[];
  image?: string;
  github?: string;
  demo?: string;
}

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class PortfolioComponent {
  projects: Project[] = [
    {
      id: 1,
      name: 'Join',
      descriptionKey: 'portfolio.projects.join',
      technologies: ['Angular', 'TypeScript', 'HTML', 'CSS', 'Firebase'],
      image: './projects/join.png',
      github: 'https://github.com/naiba19/Join',
      demo: ''
    },
    {
      id: 2,
      name: 'El Pollo Loco',
      descriptionKey: 'portfolio.projects.pollo',
      technologies: ['JavaScript', 'HTML', 'CSS'],
      image: './projects/el_pollo_loco.png',
      github: 'https://github.com/naiba19/El_Pollo_Loco',
      demo: 'https://naibaradshabov.developerakademie.net/El_Pollo_Loco/El_Pollo_Loco/index.html'
    },
    {
      id: 3,
      name: 'Pokédex',
      descriptionKey: 'portfolio.projects.pokedex',
      technologies: ['JavaScript', 'HTML', 'CSS', 'Api'],
      image: './projects/pokedex.png',
      github: 'https://github.com/naiba19/Pokedex',
      demo: 'https://naibaradshabov.developerakademie.net/Pokedex/index.html'
    }
  ];

}
