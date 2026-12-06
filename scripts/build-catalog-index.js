'use strict';
// Self-contained Tiankong catalog-index.json generator for public distribution repo (asset-core-7f3).
// Reads ONLY public manifest.json and referenced channels JSON files, validates entry paths,
// and emits schema-2 catalog-index.json compatible with「我的规则仓库」V4+.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const util = require('node:util');

function computeIndexUpdatedAt(manifest, channels) {
  const candidates = [];
  if (manifest && manifest.updated) candidates.push(String(manifest.updated).trim());
  if (manifest && manifest.updatedAt) candidates.push(String(manifest.updatedAt).trim());
  for (const item of (manifest && manifest.items) || []) {
    if (item && item.updatedAt) candidates.push(String(item.updatedAt).trim());
  }
  for (const chObj of Object.values(channels || {})) {
    if (chObj && chObj.updatedAt) candidates.push(String(chObj.updatedAt).trim());
    for (const ch of (chObj && chObj.channels) || []) {
      if (ch && ch.updatedAt) candidates.push(String(ch.updatedAt).trim());
    }
  }
  candidates.sort();
  return candidates.length ? candidates[candidates.length - 1] : '';
}

function assertInsideRepo(rootDir, relPath, label) {
  const abs = path.resolve(rootDir, relPath);
  if (!abs.startsWith(rootDir + path.sep)) {
    throw new Error('非法路径 (' + label + '): ' + relPath);
  }
  if (!fs.existsSync(abs)) {
    throw new Error('引用文件不存在 (' + label + '): ' + relPath);
  }
  return abs;
}

function buildFromRepo(rootDir, sourceCommit = '') {
  const absRoot = path.resolve(rootDir);
  const manifestPath = path.join(absRoot, 'manifest.json');
  const rawManifest = fs.readFileSync(manifestPath, 'utf8').replace(/\r\n/g, '\n');
  const manifestBuf = Buffer.from(rawManifest, 'utf8');
  const manifest = JSON.parse(rawManifest);
  if (!manifest || !Array.isArray(manifest.items) || manifest.items.length === 0) {
    throw new Error('manifest.json 格式无效或为空');
  }

  for (const item of manifest.items) {
    if (item && item.path) assertInsideRepo(absRoot, item.path, 'manifest.item:' + (item.id || ''));
  }

  const channelPaths = [...new Set(manifest.items.map(x => x && x.channelsPath).filter(Boolean))].sort();
  const channels = {};
  for (const p of channelPaths) {
    const absCh = assertInsideRepo(absRoot, p, 'channelsPath');
    const parsed = JSON.parse(fs.readFileSync(absCh, 'utf8'));
    if (!parsed || !Array.isArray(parsed.channels)) {
      throw new Error('频道文件格式无效: ' + p);
    }
    for (const ch of parsed.channels) {
      if (ch && ch.path) assertInsideRepo(absRoot, ch.path, p + ':' + (ch.channel || ch.id || ''));
    }
    channels[p] = parsed;
  }

  const index = {
    schema: 2,
    sourceCommit: String(sourceCommit || ''),
    sourceMode: sourceCommit ? 'public-actions' : 'worktree',
    revision: String(manifest.revision || ''),
    updated: String(manifest.updated || ''),
    indexUpdatedAt: computeIndexUpdatedAt(manifest, channels),
    manifestSha256: crypto.createHash('sha256').update(manifestBuf).digest('hex'),
    channelCount: channelPaths.length,
    manifest,
    channels
  };
  const json = JSON.stringify(index, null, 2) + '\n';
  const sha256 = crypto.createHash('sha256').update(Buffer.from(json, 'utf8')).digest('hex');
  return { index, json, sha256 };
}

function isSemanticallyEqual(existingPath, nextIndex) {
  if (!fs.existsSync(existingPath)) return false;
  try {
    const prev = JSON.parse(fs.readFileSync(existingPath, 'utf8'));
    const keys = ['schema', 'revision', 'updated', 'indexUpdatedAt', 'manifestSha256', 'channelCount', 'manifest', 'channels'];
    return keys.every(k => util.isDeepStrictEqual(prev[k], nextIndex[k]));
  } catch (_) {
    return false;
  }
}

if (require.main === module) {
  try {
    const args = process.argv.slice(2);
    let root = process.cwd();
    let out = path.join(root, 'catalog-index.json');
    let commit = '';
    let skipIfUnchanged = false;
    for (let i = 0; i < args.length; i++) {
      if (args[i] === '--root' && args[i + 1]) root = args[++i];
      else if (args[i] === '--output' && args[i + 1]) out = args[++i];
      else if (args[i] === '--commit' && args[i + 1]) commit = args[++i];
      else if (args[i] === '--skip-if-unchanged') skipIfUnchanged = true;
    }
    const res = buildFromRepo(root, commit);
    if (skipIfUnchanged && isSemanticallyEqual(out, res.index)) {
      console.log('catalog-index.json 内容已与最新源一致，跳过写入。');
      process.exit(0);
    }
    fs.writeFileSync(out, res.json, 'utf8');
    console.log(
      '已生成集中索引(schema 2): ' +
      res.index.manifest.items.length + ' 项规则, ' +
      res.index.channelCount + ' 组频道, indexUpdatedAt=' +
      res.index.indexUpdatedAt + ', sha256=' + res.sha256
    );
  } catch (e) {
    console.error(String((e && e.message) || e));
    process.exitCode = 1;
  }
}

module.exports = { buildFromRepo, isSemanticallyEqual };
