// node tools/pack.mjs OUTDIR   packs the project once, so several renders can run at the same time (SERVE=OUTDIR)
import {bundle} from '@remotion/bundler'; import path from 'node:path';
await bundle({entryPoint: path.resolve('src/index.ts'), publicDir: path.resolve('public'), outDir: path.resolve(process.argv[2])}); console.log('packed'); process.exit(0);
