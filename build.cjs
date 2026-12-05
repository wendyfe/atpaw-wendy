const { createHash } = require('node:crypto');
const { readFileSync } = require('node:fs');
const { build } = require('esbuild');

const buildID = createHash('sha256');
for (const file of ['build.cjs', 'source.cjs', 'setup.html', 'package-lock.json']) {
  buildID.update(file + '\0').update(readFileSync(file));
}
const version = buildID.digest('hex').slice(0, 10);

build({
  define: { CATPAW_BUILD_ID: JSON.stringify(version) },
  entryPoints: ['source.cjs'],
  bundle: true,
  platform: 'node',
  format: 'cjs',
  loader: { '.html': 'text' },
  outfile: './index.js',
  plugins: [{
    name: 'javascript-websocket-dependencies',
    setup(builder) {
      builder.onResolve({ filter: /^(bufferutil|utf-8-validate)$/ }, args => ({
        path: require.resolve(args.path + '/fallback.js'),
      }));
    },
  }],
}).then(() => require('./checksum.cjs')).catch(() => { process.exitCode = 1; });
