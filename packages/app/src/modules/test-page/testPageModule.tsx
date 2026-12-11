import {
  createFrontendModule,
  createRouteRef,
  createTranslationMessages,
  createTranslationRef,
  createTranslationResource,
  PageBlueprint,
  useTranslationRef,
} from '@backstage/frontend-plugin-api';
import { TranslationBlueprint } from '@backstage/plugin-app-react';
import { Container, Flex, Text } from '@backstage/ui';
import TestPageIcon from '@material-ui/icons/Description';

// English messages are the defaults of the translation ref.
const testPageTranslationRef = createTranslationRef({
  id: 'app-test-page',
  messages: {
    page: {
      title: 'Test page',
    },
    content: {
      text: 'This is the content of the test page.',
      single: 'This is not a var: {var}.',
      double: 'This uses a var: {{var}}.',
      escape: 'This shows double { {\\{var}}.',
      html: 'The {{bold}} should be shown bold!',
    },
  },
});

const testPageMessagesDe = createTranslationMessages({
  ref: testPageTranslationRef,
  full: true,
  messages: {
    'page.title': 'Testseite',
    'content.text': 'Das ist der Inhalt der Testseite.',
    'content.single': 'Das ist keine Variable: {var}.',
    'content.double': 'Das nutzt eine Variable: {{var}}.',
    'content.escape': 'Das zeigt doppelete { an: {{var}}.',
    'content.html': 'Der {{bold}} sollte hervorgehoben werden.',
  },
});

const testPageTranslationResource = createTranslationResource({
  ref: testPageTranslationRef,
  translations: {
    de: async () => ({ default: testPageMessagesDe }),
  },
});

const testPageTranslation = TranslationBlueprint.make({
  name: 'test-page',
  params: { resource: testPageTranslationResource },
});

const TestPageContent = () => {
  const { t } = useTranslationRef(testPageTranslationRef);
  return (
    <Container>
      <Flex direction="column">
        <Text as="p">{t('content.text')}</Text>
        <Text as="p">{t('content.single')}</Text>
        <Text as="p">{t('content.double', { var: 'VAR-VALUE' })}</Text>
        <Text as="p">{t('content.escape')}</Text>
        <Text as="p">{t('content.html', { bold: <strong>BOLD-VALUE</strong> })}</Text>
      </Flex>
    </Container>
  );
};

const testPageRouteRef = createRouteRef();

const testPage = PageBlueprint.make({
  name: 'test-page',
  params: {
    path: '/test-page',
    title: testPageTranslationRef('page.title'),
    icon: <TestPageIcon />,
    routeRef: testPageRouteRef,
    loader: async () => <TestPageContent />,
  },
});

export const testPageModule = createFrontendModule({
  pluginId: 'app',
  extensions: [testPage, testPageTranslation],
});
