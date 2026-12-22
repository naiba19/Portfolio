import { Component } from '@angular/core';
import { AsyncPipe, Location } from '@angular/common';
import { Router } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { LegalPage } from '../legal-page';

@Component({
  selector: 'app-legal-notice',
  standalone: true,
  imports: [AsyncPipe, TranslatePipe],
  templateUrl: './legal-notice.component.html'
})
export class LegalNoticeComponent extends LegalPage {
  constructor(translate: TranslateService, location: Location, router: Router) {
    super(translate, location, router, 'legalNotice.sections');
  }
}
