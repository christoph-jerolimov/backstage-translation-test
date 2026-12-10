import { createFrontendModule } from '@backstage/frontend-plugin-api';
import { TranslationBlueprint } from '@backstage/plugin-app-react';

import translationResources from './resources';

export default createFrontendModule({
  pluginId: 'app',
  extensions: translationResources.map(resource =>
    TranslationBlueprint.make({
      name: resource.id, // must be unique within the module
      params: { resource },
    }),
  ),
});
