import { createApp } from '@backstage/frontend-defaults';
import catalogPlugin from '@backstage/plugin-catalog/alpha';
import { navModule } from './modules/nav';
import { homeModule } from './modules/home';
import { testPageModule } from './modules/test-page';
import translationModule from './translations';

export default createApp({
  features: [
    catalogPlugin,
    navModule,
    homeModule,
    testPageModule,
    translationModule,
  ],
});
