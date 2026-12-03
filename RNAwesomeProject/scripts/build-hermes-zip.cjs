const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const {createHash} = require('node:crypto');

const platform = process.argv[2] || 'android';
if (!['android', 'ios'].includes(platform)) {
  throw new Error('Usage: node scripts/build-hermes-zip.cjs [android|ios]');
}
const root = path.resolve(__dirname, '..');
const pkg = require('../package.json');
const app = require('../app.json');
const rnRoot = path.dirname(require.resolve('react-native/package.json'));
const compilerRoot = path.dirname(require.resolve('hermes-compiler/package.json'));
const compilerVersion = require('hermes-compiler/package.json').version;
const hostBin = {darwin: 'osx-bin', linux: 'linux64-bin'}[process.platform];
if (!hostBin) {
  throw new Error('This packaging script requires macOS or Linux and the zip command.');
}
const hermesc = path.join(compilerRoot, 'hermesc', hostBin, 'hermesc');
const work = path.join(root, 'build', `hermes-zip-${platform}`);
const staging = path.join(work, 'package');
const output = path.join(root, 'outputs');
const bundleName = `business.${platform}.jsbundle.hbc`;
const archive = path.join(output, `${pkg.name}-${platform}-hermes-${pkg.version}.zip`);
const finalMap = path.join(output, `${pkg.name}-${platform}-hermes-${pkg.version}.map`);

function run(command, args, cwd = root) {
  execFileSync(command, args, {cwd, stdio: 'inherit'});
}

function filesIn(dir) {
  return fs.readdirSync(dir, {withFileTypes: true}).flatMap(entry => {
    const absolute = path.join(dir, entry.name);
    return entry.isDirectory() ? filesIn(absolute) : [absolute];
  }).sort();
}

fs.mkdirSync(work, {recursive: true});
fs.rmSync(staging, {recursive: true, force: true});
fs.mkdirSync(staging, {recursive: true});
fs.mkdirSync(output, {recursive: true});

// Use the project's Metro configuration without requiring a Watchman daemon.
const metroConfig = path.join(work, 'metro.config.cjs');
fs.writeFileSync(metroConfig, [
  `const {mergeConfig} = require('@react-native/metro-config');`,
  `const config = require('../../metro.config.js');`,
  `module.exports = mergeConfig(config, {resolver: {useWatchman: false}});`,
  '',
].join('\n'));

const jsBundle = path.join(work, `business.${platform}.jsbundle`);
const metroMap = `${jsBundle}.map`;
const hbc = path.join(staging, bundleName);

console.log(`1/4 Bundling ${platform} JavaScript and assets with Metro`);
run(process.execPath, [path.join(rnRoot, 'cli.js'), 'bundle',
  '--platform', platform, '--dev', 'false', '--minify', 'false',
  '--entry-file', 'index.js', '--config', metroConfig, '--max-workers', '2',
  '--bundle-output', jsBundle, '--assets-dest', staging,
  '--sourcemap-output', metroMap,
]);

console.log('2/4 Compiling Hermes bytecode');
const compilerInfo = execFileSync(hermesc, ['-version'], {encoding: 'utf8'});
console.log(compilerInfo.trim());
run(hermesc, ['-O', '-emit-binary', '-output-source-map', '-out', hbc, jsBundle]);
run(process.execPath, [path.join(rnRoot, 'scripts', 'compose-source-maps.js'),
  metroMap, `${hbc}.map`, '-o', finalMap,
]);
fs.renameSync(`${hbc}.map`, path.join(work, 'hermes.compiler.map'));

// The first eight bytes identify a Hermes bytecode file, regardless of suffix.
const bytecode = fs.readFileSync(hbc);
if (bytecode.subarray(0, 8).toString('hex') !== 'c61fbc03c103191f') {
  throw new Error('Compiler output does not contain the Hermes bytecode magic.');
}
const bytecodeVersion = bytecode.readUInt32LE(8);

console.log('3/4 Writing the demo package manifest');
// This is our demo schema, not an implementation of Xiaohongshu's loader protocol.
const manifest = {
  version: '1.0.0',
  appName: app.name,
  bundleVersion: pkg.version,
  platform,
  entryFile: bundleName,
  reactNativeVersion: require('react-native/package.json').version,
  hermes: {compilerVersion, bytecodeVersion},
  hashAlgorithm: 'sha256',
  files: filesIn(staging).map(absolute => {
    const bytes = fs.readFileSync(absolute);
    return {
      path: path.relative(staging, absolute).split(path.sep).join('/'),
      size: bytes.length,
      contentHash: createHash('sha256').update(bytes).digest('hex'),
    };
  }),
  chunks: [],
  remote: {chunks: {}, preload: [], prefetch: []},
};
fs.writeFileSync(path.join(staging, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');

console.log('4/4 Creating and checking the ZIP');
fs.rmSync(archive, {force: true});
run('zip', ['-q', '-r', archive, '.'], staging);
run('unzip', ['-t', archive]);
console.log(JSON.stringify({archive, sourceMap: finalMap,
  bytecodeVersion, bytecodeBytes: bytecode.length,
  zipBytes: fs.statSync(archive).size, files: manifest.files.length + 1}, null, 2));
