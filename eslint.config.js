import react from 'eslint-plugin-react';

export default [
  {
    files: ['src/**/*.{js,jsx,mjs}'],
    plugins: { react },
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    settings: { react: { version: 'detect' } },
    rules: {
      ...react.configs.recommended.rules,
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
      'max-len': [2, 160, 4, { ignoreUrls: true, ignoreStrings: true }],
    },
  },
];
