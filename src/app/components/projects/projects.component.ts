import { AfterViewInit, Component, ElementRef, OnDestroy } from '@angular/core';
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
export class PortfolioComponent implements AfterViewInit, OnDestroy {
  projects: Project[] = [
    {
      id: 1,
      name: 'Join',
      descriptionKey: 'portfolio.projects.join',
      technologies: ['Angular', 'TypeScript', 'HTML', 'CSS', 'Firebase'],
      image: './projects/join.png',
      github: 'https://github.com/naiba19/Join',
      // Temporary live link until the own domain is set up
      demo: 'https://join-3328.developerakademie.net/#/login'
    },
    {
      id: 2,
      name: 'El Pollo Loco',
      descriptionKey: 'portfolio.projects.pollo',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      image: './projects/el-pollo-loco.jpg',
      github: 'https://github.com/naiba19/El_Pollo_Loco',
      demo: 'https://naibaradshabov.developerakademie.net/El_Pollo_Loco/El_Pollo_Loco/index.html'
    },
    {
      id: 3,
      name: 'Pokédex',
      descriptionKey: 'portfolio.projects.pokedex',
      technologies: ['HTML', 'CSS', 'JavaScript', 'REST API'],
      image: './projects/pokedex.jpg',
      github: 'https://github.com/naiba19/Pokedex',
      demo: 'https://naibaradshabov.developerakademie.net/Pokedex/index.html'
    }
  ];

  private observer?: IntersectionObserver;

  constructor(private host: ElementRef<HTMLElement>) {}

  /** Touch screens play the Figma mobile reveal once per project, when
   *  most of it is on screen (the CSS uses .is-revealed under hover: none). */
  ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined') return;
    this.observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.closest('.project')?.classList.add('is-revealed');
          this.observer?.unobserve(entry.target);
        }
      }
    }, { threshold: 0.6 });
    this.host.nativeElement.querySelectorAll('.project-image-container')
      .forEach(el => this.observer!.observe(el));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
