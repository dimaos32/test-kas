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
    'at-rule-empty-line-before': null,
    'at-rule-no-unknown': null,
    'color-hex-length': 'long',
    'color-no-invalid-hex': true,
    'custom-property-empty-line-before': null,
    'declaration-block-no-redundant-longhand-properties': null,
    'declaration-empty-line-before': null,
    'font-family-name-quotes': 'always-unless-keyword',
    'no-descending-specificity': null,
    'no-empty-source': null,
    'rule-empty-line-before': [
      'always',
      {
        except: ['first-nested'],
        ignore: ['after-comment'],
      },
    ],
    'scss/at-rule-no-unknown': true,
    'scss/dollar-variable-colon-space-after': 'always',
    'scss/dollar-variable-empty-line-before': null,
    'value-keyword-case': 'lower',
  },
};
