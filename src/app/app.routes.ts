import { Routes } from '@angular/router';
import { PrivacyComponent } from './pages/privacy/privacy.component';
import { LegalNoticeComponent } from './pages/legal-notice/legal-notice.component';

/**
 * The home page sections are rendered directly in app.html.
 * Only the legal pages are separate routes.
 */
export const routes: Routes = [
  { path: '', pathMatch: 'full', children: [] },
  { path: 'privacy', component: PrivacyComponent, title: 'Privacy Policy | Naiba Radshabov' },
  { path: 'legal-notice', component: LegalNoticeComponent, title: 'Legal Notice | Naiba Radshabov' },
  { path: '**', redirectTo: '' }
];

export const LEGAL_PAGE_PATHS = ['/privacy', '/legal-notice'];
