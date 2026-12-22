import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, withHashLocation, withInMemoryScrolling } from '@angular/router';
import { provideTranslateLoader, provideTranslateService } from '@ngx-translate/core';
import { TranslateHttpLoader, provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // 'enabled': open legal pages at the top, restore the position when going back
    provideRouter(routes, withHashLocation(), withInMemoryScrolling({ scrollPositionRestoration: 'enabled' })),
    provideHttpClient(),
    ...provideTranslateHttpLoader({
      prefix: './i18n/',
      suffix: '.json'
    }),
    ...provideTranslateService({
      lang: 'en',
      fallbackLang: 'en',
      langs: ['en', 'de'],
      loader: provideTranslateLoader(TranslateHttpLoader)
    })
  ]
};
