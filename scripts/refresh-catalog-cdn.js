'use strict';
const fs = require('node:fs');
const {execFileSync} = require('node:child_process');
const {isDeepStrictEqual: same} = require('node:util');
const {setTimeout: sleep} = require('node:timers/promises');
const base = '/gh/huoguotiankong/asset-core-7f3@main/';
const index = 'catalog-index.json';

function targets(before, after, changed) {
  const paths = [index, 'manifest.json'];
  for (const [path, data] of Object.entries(after.channels)) {
    if (!/^(apps|shared)\/[\w./-]+\/channels[\w.-]*\.json$/.test(path) || path.includes('..'))
      throw Error('Unexpected channel path: ' + path);
    if (!same(before.channels[path], data) || changed.includes(path)) paths.push(path);
  }
  return paths;
}

async function json(host, path) {
  const r = await fetch('https://' + host + base + path, {signal: AbortSignal.timeout(12000)});
  if (!r.ok) throw Error(host + ' HTTP ' + r.status);
  return r.json();
}

async function refresh(path, request=json, wait=sleep) {
  const expected = JSON.parse(fs.readFileSync(path,'utf8'));
  for (let attempt=1; attempt<=5; attempt++) {
    try {
      const purge = await request('purge.jsdelivr.net',path);
      if (purge.status !== 'finished') throw Error('Purge pending');
      await wait(4000);
      const actual = await request('cdn.jsdelivr.net',path+'?t='+Date.now());
      if (!same(actual,expected)) throw Error('CDN content differs from published file');
      console.log('Verified',path);
      return;
    } catch (e) {
      console.warn(path,attempt,e.message);
      if (attempt===5) throw e;
      await wait(8000*attempt);
    }
  }
}

async function main() {
  const read = path => JSON.parse(fs.readFileSync(path,'utf8'));
  const before = process.env.BEFORE_SHA;
  const changed = /^[0-9a-f]{40}$/.test(before||'') && !/^0+$/.test(before)
    ? execFileSync('git',['diff','--name-only',before,'HEAD'],{encoding:'utf8'}).split('\n') : [];
  const queue = targets(read(process.argv[2]), read(index), changed);
  const failures = [];
  async function worker() {
    while(queue.length) {
      const path = queue.shift();
      try {await refresh(path);} catch(e) {failures.push(path+' '+e.message);}
    }
  }
  await Promise.all([worker(),worker(),worker()]);
  if (failures.length) throw Error(failures.join('\n'));
}
if (require.main===module) main().catch(e=>{console.error(e);process.exitCode=1;});
module.exports={targets,refresh};
