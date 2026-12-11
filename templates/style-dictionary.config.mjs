// Style Dictionary v4+ config consuming the DTCG manifest above.
// Themes: light from $value, dark from $extensions["com.acme.theme"].dark via a preprocessor (register in build script).
export default {
  source: ['specs/system/tokens/**/*.tokens.json'],
  usesDtcg: true,
  platforms: {
    css: {
      transformGroup: 'css',
      prefix: 'acme',
      buildPath: 'packages/tokens/dist/css/',
      files: [{ destination: 'tokens.css', format: 'css/variables', options: { outputReferences: true, selector: ':root' } }],
    },
    scss: {
      transformGroup: 'scss',
      buildPath: 'packages/tokens/dist/scss/',
      files: [{ destination: '_tokens.scss', format: 'scss/variables', options: { outputReferences: true } }],
    },
    tailwind4: {
      transformGroup: 'css',
      prefix: 'acme',
      buildPath: 'packages/tokens/dist/tailwind/',
      files: [{ destination: 'tailwind.theme.css', format: 'acme/tailwind-v4-theme' }], // custom format: emits @theme { ... }
    },
    js: {
      transformGroup: 'js',
      buildPath: 'packages/tokens/dist/js/',
      files: [
        { destination: 'tokens.js', format: 'javascript/esm' },
        { destination: 'tokens.d.ts', format: 'typescript/es6-declarations' },
      ],
    },
    ios: {
      transformGroup: 'ios-swift',
      buildPath: 'packages/tokens/dist/ios/',
      files: [{ destination: 'AcmeTokens.swift', format: 'ios-swift/class.swift', options: { className: 'AcmeTokens' } }],
    },
    android: {
      transformGroup: 'compose',
      buildPath: 'packages/tokens/dist/android/',
      files: [{ destination: 'AcmeTokens.kt', format: 'compose/object', options: { className: 'AcmeTokens', packageName: 'dev.acme.tokens' } }],
    },
  },
};
