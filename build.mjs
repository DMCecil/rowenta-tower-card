import { build, context } from 'esbuild';

const options = {
  entryPoints: ['src/index.js'],
  bundle: true,
  format: 'esm',
  target: ['es2022'],
  minify: true,
  legalComments: 'none',
  outfile: 'dist/rowenta-tower-card.js',
  banner: {
    js: '/*! rowenta-tower-card v1.1.0 - Tower heater / purifier card for Rowenta & SEB Eclipse 3in1 */',
  },
};

if (process.argv.includes('--watch')) {
  const ctx = await context(options);
  await ctx.watch();
  console.log('watching src/ ...');
} else {
  await build(options);
  console.log('built dist/rowenta-tower-card.js');
}
