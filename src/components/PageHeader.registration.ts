import type { RegisteredComponent } from '@builder.io/sdk-vue';
import { urlFieldValidationHandler } from '~vue/composables/cms/use-cms';
import PageHeader from '~vue/components/PageHeader/PageHeader.ts.vue';

const config: RegisteredComponent = {
  component: PageHeader,
  name: 'Page Header',
  canHaveChildren: false,
  inputs: [
    {
      name: 'title',
      type: 'string',
      helperText: 'The H1 text',
    },
    {
      name: 'subtitle',
      type: 'string',
      helperText: 'The H2 text',
    },
    {
      name: 'showBreadcrumbs',
      type: 'boolean',
      defaultValue: false,
      helperText: 'Enable to show breadcrumbs',
    },
    {
      name: 'breadcrumbs',
      type: 'list',
      helperText: 'Enter each crumb, no need to create home it\'ll be auto generated',
      subFields: [
        {
          name: 'title',
          type: 'string',
          defaultValue: '',
          helperText: 'Enter the user-facing title of the link (e.g. Your Path)',
        },
        {
          name: 'slug',
          type: 'string',
          defaultValue: '',
          helperText: 'Enter the url path e.g. /your-url-path/',
          regex: urlFieldValidationHandler,
        },
      ],
    },
  ],
};

export default config;
