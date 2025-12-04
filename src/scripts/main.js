import 'virtual:svg-icons-register';

import { updateCatalog } from './modules/update-catalog';
document.addEventListener(
  'DOMContentLoaded',
  () => {
    updateCatalog();
  },
  true
);
