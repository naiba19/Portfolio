import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { SkillsComponent } from './components/skills/skills.component';
import { PortfolioComponent } from './components/projects/projects.component';
import { ReferencesComponent } from './components/references/references.component';
import { ContactComponent } from './components/contact/contact.component';
import { LEGAL_PAGE_PATHS } from './app.routes';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    HeaderComponent,
    FooterComponent,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    PortfolioComponent,
    ReferencesComponent,
    ContactComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit, OnDestroy {
  title = 'naiba-portfolio';
  isLegalPage = false;
  private routerSubscription?: Subscription;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.routerSubscription = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(event => {
        const path = event.urlAfterRedirects.split('?')[0].split('#')[0];
        this.isLegalPage = LEGAL_PAGE_PATHS.includes(path);
      });
  }

  ngOnDestroy(): void {
    this.routerSubscription?.unsubscribe();
  }

  /** Figma mobile "while pressing" (buttons Variant4, menu links): mobile
   *  browsers apply :active unreliably, so a finger on one is marked with .is-touching. */
  @HostListener('document:pointerdown', ['$event'])
  onButtonPointerDown(event: PointerEvent): void {
    if (event.pointerType !== 'touch') return;
    const button = (event.target as HTMLElement | null)?.closest<HTMLElement>('.btn-primary, .btn-secondary, .menu-item');
    if (button && !button.matches(':disabled')) button.classList.add('is-touching');
  }

  @HostListener('document:pointerup')
  @HostListener('document:pointercancel')
  onButtonPointerUp(): void {
    document.querySelectorAll('.is-touching').forEach(el => el.classList.remove('is-touching'));
  }

  /** Figma button Variant3: after a click the button stays filled for 400ms. */
  @HostListener('document:click', ['$event'])
  onButtonClick(event: MouseEvent): void {
    const button = (event.target as HTMLElement | null)?.closest<HTMLElement>('.btn-primary, .btn-secondary');
    if (!button || button.matches(':disabled')) return;
    button.classList.add('is-pressed');
    setTimeout(() => button.classList.remove('is-pressed'), 400);
  }
}
