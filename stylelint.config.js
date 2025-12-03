export default {
  extends: ['stylelint-config-standard-scss'],
  plugins: ['stylelint-scss'],
  overrides: [
    {
      files: ['**/*.scss'],
      customSyntax: 'postcss-scss',
    },
  ],
  ignoreFiles: ['**/node_modules/**', '**/dist/**'],

  rules: {
    'color-hex-length': 'long',
    'color-no-invalid-hex': true,
    'font-family-name-quotes': 'always-unless-keyword',
    'value-keyword-case': 'lower',
    'scss/dollar-variable-colon-space-after': 'always', // $color:
    'scss/dollar-variable-empty-line-before': null,
    'at-rule-no-unknown': null,
    'scss/at-rule-no-unknown': true,
    'at-rule-empty-line-before': null,
    'custom-property-empty-line-before': null,
    'declaration-empty-line-before': null,
    'rule-empty-line-before': [
      'always',
      {
        except: ['first-nested'],
        ignore: ['after-comment'],
      },
    ],
    'no-descending-specificity': null,
    'no-empty-source': null,
  },
};
