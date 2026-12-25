import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ScrollService } from '../../services/scroll.service';

interface Reference {
  name: string;
  role: string;
  textKey: string;
  linkedin?: string;
}

@Component({
  selector: 'app-references',
  standalone: true,
  imports: [TranslatePipe],
  templateUrl: './references.component.html',
  styleUrl: './references.component.scss'
})
export class ReferencesComponent {
  constructor(private scrollService: ScrollService) {}

  references: Reference[] = [
    {
      name: 'Stefan Schmotzer',
      role: 'Full Stack Developer',
      textKey: 'references.stefan',
      linkedin: 'https://www.linkedin.com/in/stefan-schmotzer/'
    },
    {
      name: 'Patrick Wagner',
      role: 'Frontend Developer',
      textKey: 'references.patrick',
      linkedin: 'https://www.linkedin.com/in/patrickwagnerdev/'
    },
    {
      // Placeholder: replace with a real reference before submitting
      name: 'Lorem Ipsum',
      role: 'Team Partner',
      textKey: 'references.placeholder'
    }
  ];

  scrollToContact(): void {
    this.scrollService.scrollToSection('contact');
  }
}
