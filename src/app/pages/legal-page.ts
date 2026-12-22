import { Location } from '@angular/common';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Observable, map } from 'rxjs';
import { LEGAL_INFO } from './legal-info';

export interface LegalSection {
  title: string;
  paragraphs?: string[];
  list?: string[];
}

/** Shared logic for the Legal Notice and Privacy Policy pages. */
export abstract class LegalPage {
  readonly info = LEGAL_INFO;
  readonly sections$: Observable<LegalSection[]>;

  protected constructor(
    translate: TranslateService,
    private location: Location,
    private router: Router,
    sectionsKey: string
  ) {
    // translate.stream returns the key itself until the file is loaded,
    // so fall back to an empty list instead of iterating over a string.
    this.sections$ = translate
      .stream(sectionsKey)
      .pipe(map(value => (Array.isArray(value) ? (value as LegalSection[]) : [])));
  }

  goBack(): void {
    if (window.history.length > 1) {
      this.location.back();
    } else {
      this.router.navigate(['/']);
    }
  }
}
