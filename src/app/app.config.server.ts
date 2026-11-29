import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering } from '@angular/platform-server';
import { provideServerRouting } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';
import { provideTranslateLoader } from '@ngx-translate/core';
import { ServerTranslateLoader } from './server-translate-loader';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(),
    provideServerRouting(serverRoutes),
    provideTranslateLoader(ServerTranslateLoader)
  ]
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
