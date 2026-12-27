import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { ScrollService } from '../../services/scroll.service';

interface Skill {
  icon: string;
  iconColored?: string;
  label: string;
  category: 'frontend' | 'backend' | 'devops';
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  constructor(
    private scrollService: ScrollService,
    private cdr: ChangeDetectorRef
  ) {}

  animatingIcons = new Set<number>();

  skills: Skill[] = [
    { icon: './skills/angular.svg', iconColored: './skills/skills_alt/angular.png', label: 'Angular', category: 'frontend' },
    { icon: './skills/typescript.svg', iconColored: './skills/skills_alt/typescript.png', label: 'TypeScript', category: 'frontend' },
    { icon: './skills/javascript.svg', iconColored: './skills/skills_alt/javascript.png', label: 'JavaScript', category: 'frontend' },
    { icon: './skills/html.svg', iconColored: './skills/skills_alt/html.png', label: 'HTML', category: 'frontend' },
    { icon: './skills/css.svg', iconColored: './skills/skills_alt/css.png', label: 'CSS', category: 'frontend' },
    { icon: './skills/supabase.svg', iconColored: './skills/skills_alt/supabase.png', label: 'Supabase', category: 'backend' },
    { icon: './skills/git.svg', iconColored: './skills/skills_alt/git.png', label: 'Git', category: 'devops' },
    { icon: './skills/scrum.svg', iconColored: './skills/skills_alt/scrum.png', label: 'Scrum', category: 'devops' },
    { icon: './skills/rest-api.svg', iconColored: './skills/skills_alt/rest-api.png', label: 'REST-API', category: 'backend' },
    { icon: './skills/material-design-icon.svg', label: 'Material Design', category: 'frontend' },
  ];

  /** Icons tapped on a touch screen: they play the slide once, then reset. */
  tappedIcons = new Set<number>();

  onIconPointerEnter(event: PointerEvent, index: number): void {
    if (event.pointerType !== 'touch') {
      this.animatingIcons.add(index);
    }
  }

  onIconPointerLeave(event: PointerEvent, index: number): void {
    if (event.pointerType !== 'touch') {
      this.animatingIcons.delete(index);
    }
  }

  /** Figma "54. Icon + Name s3 mobile": a tap turns the name blue, slides the
   *  icon out right and back in from the left, holds 800ms, then resets. */
  onIconPointerDown(event: PointerEvent, index: number): void {
    if (event.pointerType !== 'touch' || this.tappedIcons.has(index)) {
      return;
    }
    this.tappedIcons.add(index);
    // No zone.js: tell Angular to re-render when the timer ends
    setTimeout(() => {
      this.tappedIcons.delete(index);
      this.cdr.markForCheck();
    }, 1050);
  }

  isTapped(index: number): boolean {
    return this.tappedIcons.has(index);
  }

  isAnimating(index: number): boolean {
    return this.animatingIcons.has(index) || this.tappedIcons.has(index);
  }

  scrollToPortfolio(): void {
    this.scrollService.scrollToSection('portfolio');
  }
}
