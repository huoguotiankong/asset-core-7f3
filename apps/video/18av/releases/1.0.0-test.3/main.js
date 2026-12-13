(function(){
var iconData={"video":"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","comic":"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","photo":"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","novel":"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","mine":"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"};
var core=(function(){var module={exports:{}},exports=module.exports;
/* Native 18AV public-page data core (ES5, Rhino & Node VM compatible).
 * Supports multi-domain switching, official publish-page discovery, Video / Comic / Photo / Novel,
 * encrypted mvarr player resolution, and highest-quality stream selection. */
var AV18Core = (function () {
  'use strict';

  var DEFAULT_SITES = [
    { id: '18av', name: '主站 18av.mm-cg.com', base: 'https://18av.mm-cg.com' },
    { id: 'mjv015', name: '备用 mjv015.com', base: 'https://mjv015.com' },
    { id: 'mjv008', name: '备用 mjv008.com', base: 'https://mjv008.com' },
    { id: 'mjv006', name: '备用 mjv006.com', base: 'https://mjv006.com' },
    { id: 'mjv005', name: '备用 mjv005.com', base: 'https://mjv005.com' }
  ];
  var PUBLISH_PAGES = [
    'https://mm18vd.com/',
    'https://mm18vb.com/',
    'https://mm18va.com/'
  ];
  var PUBLISH_KEY = 'qwer1234tyui4567';
  var PUBLISH_IV = 'asdf1234ghjk4567';
  var ACTIVE_HOST_RE = /^(?:mjv\d{3}|18av\.mm-cg)\.com$/i;
  var LEGACY_HOST_RE = /^(?:mjv\d{3}|18av\.mm-cg|18h\.mm-cg)\.com$/i;

  var SITES = DEFAULT_SITES.slice();
  var activeBase = SITES[0].base;

  var VIDEO_CHANNELS = [
    { id: 'chinese', name: '中文字幕', path: '/zh/chinese_list/all/1.html', randPath: '/zh/chinese_random/all/index.html', slug: 'chinese' },
    { id: 'news', name: '每日更新', type: 'news' },
    { id: 'censored', name: '有码AV', path: '/zh/censored_list/all/1.html', randPath: '/zh/censored_random/all/index.html', slug: 'censored' },
    { id: 'reducing-mosaic', name: '无码破解', path: '/zh/reducing-mosaic_list/all/1.html', randPath: '/zh/reducing-mosaic_random/all/index.html', slug: 'reducing-mosaic' },
    { id: 'uncensored', name: '无码AV', path: '/zh/uncensored_list/all/1.html', randPath: '/zh/uncensored_random/all/index.html', slug: 'uncensored' },
    { id: 'amateurjav', name: '素人AV', path: '/zh/amateurjav_list/all/1.html', randPath: '/zh/amateurjav_random/all/index.html', slug: 'amateurjav' },
    { id: 'animation', name: 'H动画', path: '/zh/animation_list/all/1.html', randPath: '/zh/animation_random/all/index.html', slug: 'animation' },
    { id: 'dt', name: '国产自拍', path: '/zh/dt_list/all/1.html', randPath: '/zh/dt_random/all/index.html', slug: 'dt' },
    { id: 'genres', name: '类别库', path: '/zh/chinese_categorylist/list/index.html', type: 'genres' }
  ];

  var VIDEO_SUBS = [
    { group: '无码厂商', name: '一本道', path: '/zh/uncensored_makersr/32/一本道(1pondo)/1.html' },
    { group: '无码厂商', name: '加勒比', path: '/zh/uncensored_makersr/30/カリビアンコム(Caribbeancom)/1.html' },
    { group: '无码厂商', name: '加勒比PPV', path: '/zh/uncensored_makersr/40/カリビアンコムPPV(Caribbeancompr)/1.html' },
    { group: '无码厂商', name: '天然むすめ', path: '/zh/uncensored_makersr/31/天然むすめ(10musume)/1.html' },
    { group: '无码厂商', name: 'HEYZO', path: '/zh/uncensored_makersr/17/HEYZO/1.html' },
    { group: '无码厂商', name: '东京热', path: '/zh/uncensored_makersr/29/東京熱(Tokyo Hot)/1.html' },
    { group: '无码厂商', name: 'Gachinco', path: '/zh/uncensored_makersr/35/ガチん娘！(Gachinco)/1.html' },
    { group: '无码厂商', name: 'Pacopacomama', path: '/zh/uncensored_makersr/36/パコパコママ(pacopacomama)/1.html' },
    { group: '无码厂商', name: '4610', path: '/zh/uncensored_makersr/34/エッチな4610/1.html' },
    { group: '无码厂商', name: '0930', path: '/zh/uncensored_makersr/39/エッチな0930/1.html' },
    { group: '无码厂商', name: 'XXX-AV', path: '/zh/uncensored_makersr/126/トリプルエックス (XXX-AV)/1.html' },
    { group: '动画细分', name: '有码动画', path: '/zh/CensoredAnimation_list/all/1.html' },
    { group: '动画细分', name: '无码动画', path: '/zh/UncensoredAnimation_list/all/1.html' },
    { group: '动画细分', name: '3D动画', path: '/zh/tdAnimation_list/all/1.html' }
  ];

  var COMIC_CHANNELS = [
    { id: '18H', name: '18H长篇', path: '/zh/18H_list/all/1.html', randPath: '/zh/18H_random/all/index.html', slug: '18H' },
    { id: 'doujin', name: '短篇同人', path: '/zh/doujin_list/all/1.html', randPath: '/zh/doujin_random/all/index.html', slug: 'doujin' }
  ];

  var PHOTO_CHANNELS = [
    { id: 'cg', name: '写真图片', path: '/zh/cg_list/all/1.html', randPath: '/zh/cg_random/all/index.html', slug: 'cg' },
    { id: 'cwp', name: '国产写真', path: '/zh/cwp_list/all/1.html', randPath: '/zh/cwp_random/all/index.html', slug: 'cwp' },
    { id: 'cg_sbra', name: 'Sabra.net', path: '/zh/cg_search/all/Sabra.net/1.html' },
    { group: 'photo', id: 'cg_ys', name: 'YS Web', path: '/zh/cg_search/all/YS Web/1.html' },
    { id: 'cg_scute', name: 'S-Cute', path: '/zh/cg_search/all/S-Cute/1.html' },
    { id: 'cg_graphis', name: 'Graphis Gals', path: '/zh/cg_search/all/Graphis Gals/1.html' },
    { id: 'cg_xcity', name: 'X-City', path: '/zh/cg_search/all/X-City/1.html' },
    { id: 'cg_dgc', name: 'DGC', path: '/zh/cg_search/all/DGC/1.html' },
    { id: 'cwp_rosi', name: 'ROSI写真', path: '/zh/cwp_search/all/ROSI寫真/1.html' },
    { id: 'cwp_ru1mm', name: 'RU1MM如壹', path: '/zh/cwp_search/all/RU1MM 如壹寫真/1.html' },
    { id: 'cwp_disi', name: 'DISI第四印象', path: '/zh/cwp_search/all/DISI第四印象/1.html' },
    { id: 'cwp_3agirl', name: '3AGirl女郎', path: '/zh/cwp_search/all/3AGirl AAA女郎/1.html' }
  ];

  var NOVEL_CHANNELS = [
    { id: 'novel', name: '全部小说', path: '/zh/novel_list/all/1.html', randPath: '/zh/novel_random/all/index.html' },
    { id: 'n_campus', name: '学生校园', path: '/zh/novel_search/all/學生校園/1.html' },
    { id: 'n_office', name: '职场激情', path: '/zh/novel_search/all/職場激情/1.html' },
    { id: 'n_exp', name: '经验故事', path: '/zh/novel_search/all/經驗故事/1.html' },
    { id: 'n_mature', name: '人妻熟女', path: '/zh/novel_search/all/人妻熟女/1.html' },
    { id: 'n_affair', name: '不伦恋情', path: '/zh/novel_search/all/不倫戀情/1.html' },
    { id: 'n_group', name: '群体换伴', path: '/zh/novel_search/all/群體換伴/1.html' },
    { id: 'n_serial', name: '长篇连载', path: '/zh/novel_search/all/長篇連載/1.html' },
    { id: 'n_fantasy', name: '玄幻仙侠', path: '/zh/novel_search/all/玄幻仙俠/1.html' },
    { id: 'n_scifi', name: '科学幻想', path: '/zh/novel_search/all/科學幻想/1.html' },
    { id: 'n_anime', name: '动漫修改', path: '/zh/novel_search/all/動漫修改/1.html' },
    { id: 'n_violence', name: '暴力虐待', path: '/zh/novel_search/all/暴力虐待/1.html' },
    { id: 'n_other', name: '其他故事', path: '/zh/novel_search/all/其他故事/1.html' }
  ];

  var SEARCH_SCOPES = [
    { id: 'fc', name: '全部影片' },
    { id: 'chineseonly', name: '中文字幕' },
    { id: 'censoredonly', name: '有码AV' },
    { id: 'reducing-mosaiconly', name: '无码破解' },
    { id: 'uncensoredonly', name: '无码AV' },
    { id: 'amateurjavonly', name: '素人AV' },
    { id: 'animationonly', name: 'H动画' },
    { id: 'dt', name: '国产自拍' },
    { id: '18H', name: '18H长篇' },
    { id: 'doujin', name: '18H短篇' },
    { id: 'cg', name: '写真图片' },
    { id: 'cwp', name: '国产写真' },
    { id: 'novel', name: '成人小说' }
  ];

  /* -------------------- Pure ES5 FIPS-197 AES-128-CBC PKCS7 -------------------- */
  var SBOX = [
    99,124,119,123,242,107,111,197,48,1,103,43,254,215,171,118,
    202,130,201,125,250,89,71,240,173,212,162,175,156,164,114,192,
    183,253,147,38,54,63,247,204,52,165,229,241,113,216,49,21,
    4,199,35,195,24,150,5,154,7,18,128,226,235,39,178,117,
    9,131,44,26,27,110,90,160,82,59,214,179,41,227,47,132,
    83,209,0,237,32,252,177,91,106,203,190,57,74,76,88,207,
    208,239,170,251,67,77,51,133,69,249,2,127,80,60,159,168,
    81,163,64,143,146,157,56,245,188,182,218,33,16,255,243,210,
    205,12,19,236,95,151,68,23,196,167,126,61,100,93,25,115,
    96,129,79,220,34,42,144,136,70,238,184,20,222,94,11,219,
    224,50,58,10,73,6,36,92,194,211,172,98,145,149,228,121,
    231,200,55,109,141,213,78,169,108,86,244,234,101,122,174,8,
    186,120,37,46,28,166,180,198,232,221,116,31,75,189,139,138,
    112,62,181,102,72,3,246,14,97,53,87,185,134,193,29,158,
    225,248,152,17,105,217,142,148,155,30,135,233,206,85,40,223,
    140,161,137,13,191,230,66,104,65,153,45,15,176,84,187,22
  ];
  var INV_SBOX = new Array(256);
  var RCON = [1, 2, 4, 8, 16, 32, 64, 128, 27, 54];
  var B64_ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  var B64_MAP = {};
  (function initTables() {
    var i;
    for (i = 0; i < 256; i++) INV_SBOX[SBOX[i]] = i;
    for (i = 0; i < B64_ALPHA.length; i++) B64_MAP[B64_ALPHA.charAt(i)] = i;
  })();

  function gmul(a, b) {
    var p = 0, i;
    for (i = 0; i < 8; i++) {
      if (b & 1) p ^= a;
      var hi = a & 128;
      a = (a << 1) & 255;
      if (hi) a ^= 27;
      b >>= 1;
    }
    return p;
  }

  function expandAesKey128(keyBytes) {
    var w = new Array(176), i, temp = new Array(4);
    for (i = 0; i < 16; i++) w[i] = keyBytes[i] & 255;
    var bytesGen = 16, rconIdx = 0;
    while (bytesGen < 176) {
      for (i = 0; i < 4; i++) temp[i] = w[bytesGen - 4 + i];
      if (bytesGen % 16 === 0) {
        var t0 = temp[0];
        temp[0] = SBOX[temp[1]] ^ RCON[rconIdx++];
        temp[1] = SBOX[temp[2]];
        temp[2] = SBOX[temp[3]];
        temp[3] = SBOX[t0];
      }
      for (i = 0; i < 4; i++) {
        w[bytesGen] = w[bytesGen - 16] ^ temp[i];
        bytesGen++;
      }
    }
    return w;
  }

  function decryptAesBlock128(block, w) {
    var s = block.slice(0, 16), round, i;
    function addRoundKey(off) {
      for (i = 0; i < 16; i++) s[i] ^= w[off + i];
    }
    function invShiftRows() {
      var t;
      t = s[13]; s[13] = s[9]; s[9] = s[5]; s[5] = s[1]; s[1] = t;
      t = s[2]; s[2] = s[10]; s[10] = t;
      t = s[6]; s[6] = s[14]; s[14] = t;
      t = s[3]; s[3] = s[7]; s[7] = s[11]; s[11] = s[15]; s[15] = t;
    }
    function invSubBytes() {
      for (i = 0; i < 16; i++) s[i] = INV_SBOX[s[i]];
    }
    function invMixColumns() {
      var c, a0, a1, a2, a3;
      for (c = 0; c < 4; c++) {
        i = c * 4;
        a0 = s[i]; a1 = s[i + 1]; a2 = s[i + 2]; a3 = s[i + 3];
        s[i]     = gmul(a0, 14) ^ gmul(a1, 11) ^ gmul(a2, 13) ^ gmul(a3, 9);
        s[i + 1] = gmul(a0, 9)  ^ gmul(a1, 14) ^ gmul(a2, 11) ^ gmul(a3, 13);
        s[i + 2] = gmul(a0, 13) ^ gmul(a1, 9)  ^ gmul(a2, 14) ^ gmul(a3, 11);
        s[i + 3] = gmul(a0, 11) ^ gmul(a1, 13) ^ gmul(a2, 9)  ^ gmul(a3, 14);
      }
    }
    addRoundKey(160);
    for (round = 9; round >= 1; round--) {
      invShiftRows();
      invSubBytes();
      addRoundKey(round * 16);
      invMixColumns();
    }
    invShiftRows();
    invSubBytes();
    addRoundKey(0);
    return s;
  }

  function decodeBase64Bytes(str) {
    var s = String(str || '').replace(/\s+/g, '');
    var out = [], i, len = s.length;
    for (i = 0; i < len; i += 4) {
      var c0 = B64_MAP[s.charAt(i)];
      var c1 = B64_MAP[s.charAt(i + 1)];
      var ch2 = s.charAt(i + 2);
      var ch3 = s.charAt(i + 3);
      var c2 = ch2 && ch2 !== '=' ? B64_MAP[ch2] : 0;
      var c3 = ch3 && ch3 !== '=' ? B64_MAP[ch3] : 0;
      if (c0 === undefined || c1 === undefined) break;
      out.push((c0 << 2) | (c1 >> 4));
      if (ch2 && ch2 !== '=') out.push(((c1 & 15) << 4) | (c2 >> 2));
      if (ch3 && ch3 !== '=') out.push(((c2 & 3) << 6) | c3);
    }
    return out;
  }

  function asciiBytes(str) {
    var out = [], i;
    for (i = 0; i < str.length; i++) out.push(str.charCodeAt(i) & 255);
    return out;
  }

  function utf8BytesToString(bytes) {
    var pct = '', i;
    for (i = 0; i < bytes.length; i++) {
      var b = bytes[i] & 255;
      pct += '%' + (b < 16 ? '0' : '') + b.toString(16);
    }
    try {
      return decodeURIComponent(pct);
    } catch (e) {
      var fallback = '';
      for (i = 0; i < bytes.length; i++) fallback += String.fromCharCode(bytes[i]);
      return fallback;
    }
  }

  function aes128CbcDecryptUtf8(base64Cipher, keyStr, ivStr) {
    var cipher = decodeBase64Bytes(base64Cipher);
    if (!cipher.length || cipher.length % 16 !== 0) throw new Error('无效 AES 密文长度');
    var keyBytes = asciiBytes(String(keyStr || ''));
    var ivBytes = asciiBytes(String(ivStr || ''));
    if (keyBytes.length !== 16 || ivBytes.length !== 16) throw new Error('AES 密钥或 IV 长度非 16 字节');
    var w = expandAesKey128(keyBytes);
    var prev = ivBytes, plain = [], off, j;
    for (off = 0; off < cipher.length; off += 16) {
      var blk = cipher.slice(off, off + 16);
      var dec = decryptAesBlock128(blk, w);
      for (j = 0; j < 16; j++) plain.push(dec[j] ^ prev[j]);
      prev = blk;
    }
    var pad = plain[plain.length - 1];
    if (pad < 1 || pad > 16) throw new Error('PKCS7 填充校验失败');
    for (j = plain.length - pad; j < plain.length; j++) {
      if (plain[j] !== pad) throw new Error('PKCS7 填充字节无效');
    }
    return utf8BytesToString(plain.slice(0, plain.length - pad));
  }

  function decryptPlayerId(enc, hc, ha, keyStr, ivStr) {
    var radix = hc <= 25 ? hc : hc % 25;
    if (radix < 2 || radix > 36) throw new Error('播放器编码进制无效');
    var sep = String.fromCharCode(radix + 97);
    var parts = String(enc || '').split(sep);
    var b64 = '', i;
    for (i = 0; i < parts.length; i++) {
      if (!parts[i]) continue;
      var code = parseInt(parts[i], radix) ^ ha;
      b64 += String.fromCharCode(code);
    }
    return aes128CbcDecryptUtf8(b64, keyStr, ivStr);
  }

  /* -------------------- Generic Helpers & URL Management -------------------- */
  function error(code, message) {
    return { ok: false, code: code, message: message };
  }

  function pageNumber(n) {
    return typeof n === 'number' && n >= 1 && n <= 10000 && n % 1 === 0 ? n : 0;
  }

  function clean(s) {
    return String(s || '')
      .replace(/<[^>]*>/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&quot;/g, '"')
      .replace(/&#0?39;|&apos;/g, "'")
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&nbsp;/g, ' ')
      .replace(/\s+/g, ' ')
      .replace(/^\s+|\s+$/g, '');
  }

  function attr(tag, name) {
    var m = String(tag || '').match(new RegExp('\\b' + name + '\\s*=\\s*(["\'])([\\s\\S]*?)\\1', 'i'));
    return m ? clean(m[2]) : '';
  }

  function trimChars(s, ch) {
    s = String(s || '');
    while (s.length && s.charAt(0) === ch) s = s.slice(1);
    while (s.length && s.charAt(s.length - 1) === ch) s = s.slice(0, -1);
    return s;
  }

  function siteOrigin(url) {
    var m = String(url || '').match(/^(https?:\/\/([a-z0-9.-]+))(?:\/|$)/i);
    if (m && ACTIVE_HOST_RE.test(m[2])) return 'https://' + m[2].toLowerCase();
    return activeBase;
  }

  function isKnownSiteHost(host) {
    if (!host) return false;
    if (LEGACY_HOST_RE.test(host)) return true;
    for (var i = 0; i < SITES.length; i++) {
      if (SITES[i].base.toLowerCase() === 'https://' + host.toLowerCase()) return true;
    }
    return false;
  }

  function setBase(url) {
    var m = String(url || '').match(/^https?:\/\/([a-z0-9.-]+)\/?$/i);
    if (!m || !ACTIVE_HOST_RE.test(m[1])) {
      return activeBase;
    }
    activeBase = 'https://' + m[1].toLowerCase();
    return activeBase;
  }

  function setSites(bases) {
    if (!Array.isArray(bases) || !bases.length) return SITES.slice();
    var seen = {}, next = [];
    for (var i = 0; i < bases.length; i++) {
      var m = String(bases[i] || '').match(/^https?:\/\/(mjv\d{3}\.com)\/?$/i);
      if (!m) continue;
      var host = m[1].toLowerCase();
      if (seen[host]) continue;
      seen[host] = true;
      next.push({
        id: host.split('.')[0],
        name: (next.length === 0 ? '推荐 ' : '备用 ') + host,
        base: 'https://' + host
      });
    }
    if (next.length) {
      SITES = [DEFAULT_SITES[0]].concat(next);
      var stillValid = false;
      for (i = 0; i < SITES.length; i++) {
        if (SITES[i].base === activeBase) stillValid = true;
      }
      if (!stillValid) activeBase = SITES[0].base;
    }
    return SITES.slice();
  }

  function normalizeUrl(raw, baseOverride) {
    var targetBase = baseOverride ? siteOrigin(baseOverride) : activeBase;
    raw = clean(String(raw || '')).replace(/&amp;/g, '&');
    if (!raw || /[\x00-\x1f\x7f]/.test(raw)) return '';
    if (raw.indexOf('//') === 0) raw = 'https:' + raw;
    if (/^\/(?!\/)/.test(raw)) return targetBase + raw;
    var m = /^https?:\/\/([a-z0-9.-]+)(\/[^\r\n#]*)?$/i.exec(raw);
    if (!m || !isKnownSiteHost(m[1])) return '';
    var p = m[2] || '/zh/';
    if (p.charAt(0) !== '/') p = '/' + p;
    return targetBase + p;
  }

  function detectKind(url) {
    var u = String(url || '');
    if (/\/(?:18H|doujin)_(?:content|list|random|search)/i.test(u)) return 'comic';
    if (/\/(?:cg|cwp)_(?:content|list|random|search)/i.test(u)) return 'photo';
    if (/\/novel_(?:content|list|random|search)/i.test(u)) return 'novel';
    if (/\/chinese_categorylist\//i.test(u)) return 'genres';
    return 'video';
  }

  function formatDateYmd(d) {
    var dt = d || new Date();
    var y = dt.getFullYear();
    var m = dt.getMonth() + 1;
    var day = dt.getDate();
    return y + '-' + (m < 10 ? '0' + m : String(m)) + '-' + (day < 10 ? '0' + day : String(day));
  }

  function channelUrl(ch, page, mode) {
    var p = pageNumber(page) || 1;
    var base = activeBase;
    if (!ch) return '';
    if (ch.type === 'news') {
      return base + '/zh/content_news/all/' + formatDateYmd(new Date()) + '.html';
    }
    if (mode === 'random' && ch.randPath && p === 1) {
      return base + ch.randPath;
    }
    if (ch.path) {
      return pageUrl(base + ch.path, p);
    }
    return '';
  }

  function pageUrl(rawUrl, page) {
    var p = pageNumber(page) || 1;
    var u = normalizeUrl(rawUrl);
    if (!u) return '';
    if (u.indexOf('_random/all/index.html') >= 0) {
      if (p === 1) return u;
      return u.replace('_random/all/index.html', '_list/all/' + p + '.html');
    }
    if (/\/content_news\/all\/\d{4}-\d{2}-\d{2}\.html$/i.test(u)) {
      if (p <= 1) return u;
      var m = /(\d{4})-(\d{2})-(\d{2})\.html$/.exec(u);
      var dt = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]) - (p - 1));
      return u.replace(/\d{4}-\d{2}-\d{2}\.html$/, formatDateYmd(dt) + '.html');
    }
    if (/\/chinese_categorylist\/list\/index\.html$/i.test(u)) return u;
    if (/\/\d+\.html$/i.test(u)) return u.replace(/\/\d+\.html$/i, '/' + p + '.html');
    if (/\/index\.html$/i.test(u)) return u.replace(/\/index\.html$/i, '/' + p + '.html');
    return u;
  }

  function buildSearchUrl(scope, query, page) {
    var p = pageNumber(page) || 1;
    var q = String(query || '').replace(/^\s+|\s+$/g, '').slice(0, 120);
    if (!q) return '';
    var sc = String(scope || 'fc').replace(/[^a-zA-Z0-9_-]/g, '') || 'fc';
    return activeBase + '/zh/' + sc + '_search/all/' + encodeURIComponent(q) + '/' + p + '.html';
  }

  /* -------------------- HTTP Request Wrapper -------------------- */
  function request(fetchFn, url, referer) {
    if (typeof fetchFn !== 'function') return error('adapter', '需要公开网页请求适配器');
    var r;
    try {
      r = fetchFn(url, referer || '');
    } catch (e) {
      return error('network', '网络请求失败：' + (e && e.message ? String(e.message).slice(0, 80) : '无法连接当前线路'));
    }
    if (!r || typeof r !== 'object' || typeof r.status !== 'number' || typeof r.body !== 'string') {
      return error('adapter', '请求适配器返回格式无效');
    }
    if (r.status === 401 || r.status === 403 || r.status === 429) {
      return error('restricted', '站点返回 HTTP ' + r.status + '，请尝试切换线路');
    }
    if (r.status < 200 || r.status >= 300) {
      return error('http', '请求失败 HTTP ' + r.status);
    }
    if (r.body.length > 2500000) {
      return error('format', '页面内容过大，已停止解析');
    }
    if (/scale_button|scale_content/i.test(r.body) && !/_content\/|Large_cgurl\s*\[/i.test(r.body)) {
      return error('confirmation', '站点返回确认页，请打开站点完成确认，返回后重新加载');
    }
    var visible = r.body.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, '').replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi, '');
    if (/cf-chl-|challenges\.cloudflare/i.test(r.body) || /\bcaptcha\b|verify you are human|just a moment|checking your browser|人机验证/i.test(visible)) {
      return error('verification', '当前线路触发验证，请切换其他线路或稍后重试');
    }
    return { ok: true, body: r.body, url: String(r.url || url) };
  }

  function parsePublishPageDomains(html) {
    var m = String(html || '').match(/encryptedHtml\s*=\s*["']([^"']+)["']/);
    if (!m) return { ok: false, domains: [], message: '发布页未包含密文数据' };
    var cipher = m[1].replace(/\\\//g, '/');
    var plain;
    try {
      plain = aes128CbcDecryptUtf8(cipher, PUBLISH_KEY, PUBLISH_IV);
    } catch (e) {
      return { ok: false, domains: [], message: '发布页解密失败：' + e.message };
    }
    var secIdx = plain.indexOf('18AV 視頻站');
    var scope = secIdx >= 0 ? plain.slice(secIdx, plain.indexOf('JavBooks', secIdx) > secIdx ? plain.indexOf('JavBooks', secIdx) : secIdx + 1500) : plain;
    var seen = {}, domains = [], re = /https?:\/\/(mjv\d{3}\.com)/gi, hm;
    while ((hm = re.exec(scope))) {
      var origin = 'https://' + hm[1].toLowerCase();
      if (!seen[origin]) {
        seen[origin] = true;
        domains.push(origin);
      }
    }
    if (!domains.length) return { ok: false, domains: [], message: '发布页未解析到可用视频线路' };
    return { ok: true, domains: domains };
  }

  function discoverSites(fetchFn) {
    var i, lastErr = '未连接到官方发布页';
    for (i = 0; i < PUBLISH_PAGES.length; i++) {
      var res = request(fetchFn, PUBLISH_PAGES[i], PUBLISH_PAGES[i]);
      if (!res.ok) {
        lastErr = res.message;
        continue;
      }
      var parsed = parsePublishPageDomains(res.body);
      if (parsed.ok && parsed.domains.length) {
        var updated = setSites(parsed.domains);
        return { ok: true, domains: parsed.domains, sites: updated, activeBase: activeBase, source: PUBLISH_PAGES[i] };
      }
      lastErr = parsed.message;
    }
    return error('discover', lastErr);
  }

  /* -------------------- Title Badges & Code Extraction -------------------- */
  function parseTitleMeta(rawTitle, href) {
    var t = clean(rawTitle);
    var badges = [];
    function takeTag(re, label) {
      if (re.test(t)) {
        badges.push(label);
        t = t.replace(re, ' ');
      }
    }
    takeTag(/\[\s*(?:中字|中文字幕)\s*\]/gi, '中字');
    takeTag(/\[\s*(?:無碼破解|无码破解)\s*\]/gi, '无码破解');
    takeTag(/\[\s*(?:無碼|无码)\s*\]/gi, '无码');
    takeTag(/\[\s*H\s*[有碼|無碼|有码|无码]*\s*\]/gi, '');

    if (badges.indexOf('中字') < 0 && /\/chinese_(?:content|list)/i.test(String(href || ''))) badges.push('中字');
    if (badges.indexOf('无码破解') < 0 && /\/reducing-mosaic_content/i.test(String(href || ''))) badges.push('无码破解');
    if (badges.indexOf('无码') < 0 && badges.indexOf('无码破解') < 0 && /\/uncensored_content/i.test(String(href || ''))) badges.push('无码');
    if (/\/animation_content/i.test(String(href || ''))) badges.push('动画');
    if (/\/dt_content/i.test(String(href || ''))) badges.push('国产');

    t = t.replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
    var code = '';
    var cm = /^([A-Za-z0-9]{2,10}-[A-Za-z0-9]{2,10}|[0-9]{6}[_-][0-9]{2,4})\b/.exec(t);
    if (cm) code = cm[1].toUpperCase();
    return { cleanTitle: t || clean(rawTitle), code: code, badges: badges };
  }

  /* -------------------- List & Genre Parsers -------------------- */
  function imageUrl(raw) {
    var u = clean(String(raw || '')).replace(/&amp;/g, '&').replace(/\\\//g, '/').replace(/ /g, '%20');
    if (!u || /[\x00-\x20\x7f]/.test(u)) return '';
    if (u.indexOf('//') === 0) u = 'https:' + u;
    if (/^\/(?!\/)/.test(u)) u = activeBase + u;
    return /^https?:\/\/[^\s"'<>]+$/i.test(u) ? u : '';
  }

  function extractPostsFromHtml(html, base, kindHint) {
    var src = String(html || '').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '');
    var items = [], seen = {}, starts = [], m;
    var tag = /<(?:div|article|li)\b[^>]*>/gi;
    while ((m = tag.exec(src))) {
      if (/(?:^|\s)post(?:\s|$)/i.test(attr(m[0], 'class'))) starts.push(m.index);
    }
    function content(tagText) {
      var href = attr(tagText, 'href').replace(/^\.\.?\//, '/').replace(/^zh\//i, '/zh/');
      var url = normalizeUrl(href, base);
      return /^https:\/\/[^/]+\/zh\/[\w-]+_content\/[^?#]+/i.test(url) ? url : '';
    }
    function read(block) {
      var links = /<a\b[^>]*>/gi, a, first = -1, url = '', label = '', caption = '';
      while ((a = links.exec(block))) {
        var link = content(a[0]);
        if (!link || (url && link !== url)) continue;
        if (first < 0) first = a.index;
        url = link;
        var t = attr(a[0], 'title');
        if (t.length > label.length) label = t;
        var end = block.indexOf('</a>', links.lastIndex);
        if (end >= 0) {
          var txt = clean(block.slice(links.lastIndex, end));
          if (txt.length > caption.length) caption = txt;
        }
      }
      if (!url || seen[url]) return;
      var head = block.match(/<h[2-4]\b[^>]*>([\s\S]*?)<\/h[2-4]>/i);
      var title = head && clean(head[1]) || caption || label;
      var im = block.slice(first).match(/<img\b[^>]*>/i), cover = '', alt = '';
      if (im) {
        alt = attr(im[0], 'alt');
        var keys = ['data-original','data-src','data-lazy-src','src'];
        for (var k = 0; k < keys.length && !cover; k++) {
          var v = im[0].match(new RegExp('\\s'+keys[k]+'\\s*=\\s*(["\'])(.*?)\\1','i'));
          if (v) cover = imageUrl(v[2]);
        }
      }
      if (!title) title = alt;
      if (!title) return;
      if (/^YS\s*Web$/i.test(title)) {
        var altTitle = [caption,label,alt].filter(function(t){ return !/^YS\s*Web$/i.test(t); }).sort(function(a,b){return b.length-a.length;})[0];
        var id = url.match(/_content\/(\d+)/i);
        title = altTitle || title + (id ? ' · '+id[1] : '');
      }
      var dm = block.match(/<div\b[^>]*class\s*=\s*(["'])meta\1[^>]*>([\s\S]*?)<\/div>/i);
      var meta = parseTitleMeta(title, url);
      seen[url] = true;
      items.push({title:title,cleanTitle:meta.cleanTitle,code:meta.code,badges:meta.badges,
        url:url,cover:cover,date:dm ? clean(dm[2]) : '',kind:kindHint || detectKind(url)});
    }
    for (var i=0;i<starts.length;i++) read(src.slice(starts[i],Math.min(starts[i]+12000,starts[i+1] || src.length)));
    if (!starts.length) {
      var anchor = /<a\b[^>]*>[\s\S]*?<\/a>/gi;
      while ((m=anchor.exec(src))) if (/<img\b/i.test(m[0])) read(m[0]);
    }
    return items;
  }

  function parsePagination(html, currentPage) {
    var pgIdx = String(html || '').indexOf('page-number');
    var slice = pgIdx >= 0 ? html.slice(Math.max(0, pgIdx - 2500), pgIdx + 400) : '';
    var maxPage = currentPage || 1, hasNext = false, m;
    var re = /<a\b[^>]+href\s*=\s*["'][^"']*\/(\d+)\.html["'][^>]*>([\s\S]*?)<\/a>/gi;
    while ((m = re.exec(slice))) {
      var n = Number(m[1]);
      if (isFinite(n) && n > maxPage && n < 100000) maxPage = n;
      var label = clean(m[2]);
      if (label === '>' || label === '»' || /下一/i.test(label) || n > (currentPage || 1)) {
        hasNext = true;
      }
    }
    return { totalPages: maxPage, hasNext: hasNext || maxPage > (currentPage || 1) };
  }

  function parseList(html, base, kindHint, currentPage) {
    var items = extractPostsFromHtml(html, base, kindHint);
    var pg = parsePagination(html, currentPage || 1);
    return {
      ok: true,
      items: items,
      totalPages: pg.totalPages,
      hasNext: pg.hasNext || (items.length >= 20)
    };
  }

  function parseGenres(html, base) {
    var src = String(html || '');
    var items = [], seen = {}, m;
    var re = /<a\b[^>]+href\s*=\s*(["'])([^"']*\/chinese_category\/[^"']+)\1[^>]*>([\s\S]*?)<\/a>/gi;
    while ((m = re.exec(src))) {
      var url = normalizeUrl(m[2], base);
      var name = clean(m[3]);
      if (!url || !name || seen[url]) continue;
      seen[url] = true;
      items.push({ name: name, url: url });
    }
    return { ok: true, items: items };
  }

  /* -------------------- Video Detail & Encrypted mvarr Player -------------------- */
  function parseJsonLd(html) {
    var re = /<script\b[^>]+type\s*=\s*(["'])application\/ld\+json\1[^>]*>([\s\S]*?)<\/script>/gi, m;
    while ((m = re.exec(String(html || '')))) {
      try {
        var obj = JSON.parse(m[2].replace(/^\s+|\s+$/g, ''));
        if (obj && (obj['@type'] === 'VideoObject' || obj.name || obj.thumbnailUrl)) return obj;
      } catch (e) {}
    }
    return null;
  }

  function extractMvarrServers(html, pageUrlStr, origin) {
    var h = String(html || '');
    var mKey = h.match(/var\s+argdeqweqweqwe\s*=\s*['"]([^'"]+)['"]/);
    var mIv = h.match(/var\s+hdddedg252\s*=\s*['"]([^'"]+)['"]/);
    var mHa = h.match(/hadeedg252\s*=\s*(\d+)/);
    var mHc = h.match(/hcdeedg252\s*=\s*(\d+)/);
    if (!mKey || !mIv || !mHa || !mHc) return [];

    var fnToKey = {}, fm;
    var fnRe = /function\s+([A-Za-z0-9_]+)\s*\(\)\s*\{[^}]*jfun_show_mvinnerHTML\s*\(\s*['"]([^'"]+)['"]\s*\)/g;
    while ((fm = fnRe.exec(h))) fnToKey[fm[2]] = fm[1];

    var fnToLabel = {}, bm;
    var btnRe = /href\s*=\s*["']JavaScript:([A-Za-z0-9_]+)\(\)["'][^>]*>([^<]+)<\/a>/gi;
    while ((bm = btnRe.exec(h))) fnToLabel[bm[1]] = clean(bm[2]);

    var servers = [], seenSrc = {}, mm;
    var mvRe = /mvarr\['([^']+)'\]\s*=\s*\[\s*\['([^']*)','([^']*)','[^']*','([^']*)','([^']*)'/g;
    while ((mm = mvRe.exec(h))) {
      var key = mm[1], enc = mm[3], prefix = mm[4], suffix = mm[5];
      try {
        var dec = decryptPlayerId(enc, Number(mHc[1]), Number(mHa[1]), mKey[1], mIv[1]);
        var src = prefix + dec + suffix;
        if (src.indexOf('//') === 0) src = 'https:' + src;
        if (/^\//.test(src)) src = origin + src;
        src = normalizeUrl(src, origin) || src;
        if (!/^https:\/\/[^\s"'<>]+$/i.test(src) || seenSrc[src]) continue;
        seenSrc[src] = true;
        var label = (fnToKey[key] && fnToLabel[fnToKey[key]]) || ('线路 ' + (servers.length + 1));
        servers.push({ key: key, name: label, playUrl: src, referer: pageUrlStr });
      } catch (e) {}
    }
    return servers;
  }

  function parseVideoDetail(html, pageUrlStr, base) {
    var h = String(html || '');
    var origin = siteOrigin(pageUrlStr || base);
    var normPage = normalizeUrl(pageUrlStr, origin) || pageUrlStr;
    var ld = parseJsonLd(h) || {};

    var h1M = h.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
    var titleM = h.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    var rawTitle = clean((h1M && h1M[1]) || ld.name || (titleM && titleM[1]) || '');
    var titleMeta = parseTitleMeta(rawTitle, normPage);
    var cover = imageUrl(ld.thumbnailUrl || '');
    if (!cover) {
      var ogM = h.match(/property\s*=\s*["']og:image["'][^>]+content\s*=\s*["']([^"']+)["']/i);
      if (ogM) cover = imageUrl(ogM[1]);
    }
    var date = clean(ld.uploadDate || '');

    var code = titleMeta.code, duration = '', directors = [], issuers = [], makers = [], tags = [], actors = [];

    var metaIdx = h.indexOf('posts-inner-details-text');
    if (metaIdx >= 0) {
      var metaEnd = h.indexOf('actor-right-details-images', metaIdx);
      if (metaEnd < 0 || metaEnd - metaIdx > 12000) metaEnd = Math.min(h.length, metaIdx + 6000);
      var metaBlock = h.slice(metaIdx, metaEnd);

      var liPairs = metaBlock.match(/<li\b[^>]*class=['"]posts-headline['"][^>]*>[\s\S]*?<\/li>\s*<li\b[^>]*class=['"]posts-message['"][^>]*>[\s\S]*?<\/li>/gi) || [];
      for (var i = 0; i < liPairs.length; i++) {
        var pair = liPairs[i];
        var hM = pair.match(/<li[^>]*class=['"]posts-headline['"][^>]*>([\s\S]*?)<\/li>/i);
        var vM = pair.match(/<li[^>]*class=['"]posts-message['"][^>]*>([\s\S]*?)<\/li>/i);
        if (!hM || !vM) continue;
        var label = clean(hM[1]).replace(/[:：]/g, '');
        var valHtml = vM[1];
        var valText = clean(valHtml);
        if (label.indexOf('番') >= 0 && valText) code = valText;
        else if (label.indexOf('時長') >= 0 || label.indexOf('时长') >= 0) duration = valText;
        else {
          var aRe = /<a\b[^>]+href\s*=\s*(["'])([^"']+)\1[^>]*>([\s\S]*?)<\/a>/gi, am;
          while ((am = aRe.exec(valHtml))) {
            var linkUrl = normalizeUrl(am[2], origin);
            var linkName = clean(am[3]);
            if (!linkUrl || !linkName) continue;
            var obj = { name: linkName, url: linkUrl };
            if (label.indexOf('導演') >= 0 || label.indexOf('导演') >= 0) directors.push(obj);
            else if (label.indexOf('發行') >= 0 || label.indexOf('发行') >= 0) issuers.push(obj);
            else if (label.indexOf('製作') >= 0 || label.indexOf('制作') >= 0) makers.push(obj);
            else tags.push(obj);
          }
        }
      }
    }

    var actIdx = h.indexOf('actor-right-details-images');
    if (actIdx >= 0) {
      var actEndRaw = h.indexOf('</div></div>', actIdx);
      var actEnd = actEndRaw >= 0 && actEndRaw - actIdx <= 8000 ? (actEndRaw + 12) : Math.min(h.length, actIdx + 6000);
      var actBlock = h.slice(actIdx, actEnd);
      var actM;
      var seenAct = {};
      var actLiRe = /<div\b[^>]*class=['"]actor-right-images-part['"][^>]*>([\s\S]*?)<\/div>/gi;
      while ((actM = actLiRe.exec(actBlock))) {
        var box = actM[1];
        var au = box.match(/<a\b[^>]+href\s*=\s*(["'])([^"']+)\1[^>]*>/i);
        var an = box.match(/<p[^>]*>\s*<a\b[^>]*>([\s\S]*?)<\/a>/i);
        var ai = box.match(/<img\b[^>]+src\s*=\s*(["'])([^"']+)\1/i);
        if (au && an) {
          var aUrl = normalizeUrl(au[2], origin);
          var aName = clean(an[1]);
          var aPic = ai && ai[2].indexOf('nowprinting') < 0 ? imageUrl(ai[2]) : '';
          if (aUrl && aName && !seenAct[aUrl]) {
            seenAct[aUrl] = true;
            actors.push({ name: aName, url: aUrl, pic: aPic });
          }
        }
      }
    }

    var servers = extractMvarrServers(h, normPage, origin);

    var mv2Idx = h.indexOf('mvspan_2');
    var tailHtml = mv2Idx >= 0 ? h.slice(mv2Idx) : h;
    var related = extractPostsFromHtml(tailHtml, origin, 'video').filter(function (x) {
      return x.url !== normPage;
    }).slice(0, 16);

    if (!cover && related.length && titleMeta.code) {
      // keep empty if none
    }

    return {
      ok: true,
      kind: 'video',
      title: rawTitle || code || '未命名影片',
      cleanTitle: titleMeta.cleanTitle,
      badges: titleMeta.badges,
      code: code,
      duration: duration,
      date: date,
      cover: cover,
      url: normPage,
      directors: directors,
      issuers: issuers,
      makers: makers,
      tags: tags,
      actors: actors,
      servers: servers,
      related: related
    };
  }

  function parsePlayPage(html, pageUrlStr) {
    var h = String(html || '');
    var origin = siteOrigin(pageUrlStr);
    var sources = [], seen = {};
    var vsIdx = h.indexOf('videoSources');
    if (vsIdx >= 0) {
      var bracketStart = h.indexOf('[', vsIdx);
      var bracketEnd = h.indexOf(']', bracketStart);
      if (bracketStart >= 0 && bracketEnd > bracketStart) {
        var block = h.slice(bracketStart, bracketEnd + 1);
        var objRe = /\{([^}]+)\}/g, om;
        while ((om = objRe.exec(block))) {
          var entry = om[1];
          var srcM = entry.match(/src\s*:\s*(['"])([^'"]+)\1/i);
          var sizeM = entry.match(/size\s*:\s*['"]?(\d{3,4})['"]?/i);
          if (srcM) {
            var u = clean(srcM[2]).replace(/\\\//g, '/');
            var sz = sizeM ? Number(sizeM[1]) : 0;
            if (/^https?:\/\//i.test(u) && !seen[u]) {
              seen[u] = true;
              sources.push({
                url: u,
                size: sz,
                label: sz ? (sz + 'P') : '高清'
              });
            }
          }
        }
      }
    }
    if (!sources.length) {
      var mRe = /https?:\/\/[^\s"'<>\\]+?\.(?:m3u8|mp4)(?:\?[^\s"'<>\\]*)?/gi, mm;
      while ((mm = mRe.exec(h))) {
        var mu = clean(mm[0]).replace(/\\\//g, '/');
        if (!seen[mu]) {
          seen[mu] = true;
          sources.push({ url: mu, size: 0, label: '线路' + (sources.length + 1) });
        }
      }
    }
    sources.sort(function (a, b) { return (b.size || 0) - (a.size || 0); });
    return {
      ok: sources.length > 0,
      sources: sources,
      referer: origin + '/'
    };
  }

  /* -------------------- Comic / Photo / Novel Detail Parsers -------------------- */
  function parseGalleryDetail(html, pageUrlStr, base, kindHint) {
    var h = String(html || '');
    var origin = siteOrigin(pageUrlStr || base);
    var normPage = normalizeUrl(pageUrlStr, origin) || pageUrlStr;
    var kind = kindHint || detectKind(normPage);

    var h1M = h.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
    var titleM = h.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    var title = clean((h1M && h1M[1]) || (titleM && titleM[1]) || '').replace(/\s*-\s*18[A-Za-z].*$/, '');

    var indexed = [], seen = {}, pages = {};
    function collectVar(varName) {
      var re = new RegExp("\\b" + varName + '\\s*\\[\\s*(\\d+)\\s*\\]\\s*=\\s*(["\'])([^"\']+)\\2', 'gi'), m;
      while ((m = re.exec(h))) {
        var idx = Number(m[1]);
        var img = imageUrl(m[3]);
        if (img && !seen[img] && !pages[idx]) {
          pages[idx] = true;
          seen[img] = true;
          indexed.push({ idx: idx, url: img });
        }
      }
    }
    collectVar('Large_cgurl');
    collectVar('cgurl');
    indexed.sort(function (a, b) { return a.idx - b.idx; });

    var images = [];
    for (var i = 0; i < indexed.length; i++) images.push(indexed[i].url);

    if (!images.length) return error('format','未取得图片地址，请重试或切换线路');
    var related = extractPostsFromHtml(h, origin, kind).filter(function (x) {
      return x.url !== normPage;
    }).slice(0, 12);

    return {
      ok: true,
      kind: kind,
      title: title || '图集',
      url: normPage,
      cover: images[0] || '',
      images: images,
      total: images.length,
      related: related
    };
  }

  function parseNovelDetail(html, pageUrlStr, base) {
    var h = String(html || '');
    var origin = siteOrigin(pageUrlStr || base);
    var normPage = normalizeUrl(pageUrlStr, origin) || pageUrlStr;

    var h1M = h.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
    var titleM = h.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    var title = clean((h1M && h1M[1]) || (titleM && titleM[1]) || '')
      .replace(/^小說名稱[：:]\s*/i, '')
      .replace(/\s*-\s*18av.*$/i, '');

    var startMarker = h.indexOf('novel_content_txtsize');
    var paragraphs = [];
    if (startMarker >= 0) {
      var gt = h.indexOf('>', startMarker);
      var endDiv = gt >= 0 ? h.indexOf('</div>', gt) : -1;
      if (gt >= 0 && endDiv > gt) {
        var rawBody = h.slice(gt + 1, endDiv)
          .replace(/<br\s*\/?>/gi, '\n')
          .replace(/<\/p>/gi, '\n')
          .replace(/<[^>]+>/g, '');
        var lines = rawBody.split(/\r?\n/);
        for (var i = 0; i < lines.length; i++) {
          var line = clean(lines[i]);
          if (line) paragraphs.push(line);
        }
      }
    }

    var related = extractPostsFromHtml(h, origin, 'novel').filter(function (x) {
      return x.url !== normPage;
    }).slice(0, 12);

    return {
      ok: true,
      kind: 'novel',
      title: title || '小说正文',
      url: normPage,
      paragraphs: paragraphs,
      related: related
    };
  }

  /* -------------------- High-Level Facade API -------------------- */
  return {
    getSites: function () { return SITES.slice(); },
    getBase: function () { return activeBase; },
    setBase: setBase,
    setSites: setSites,
    getVideoChannels: function () { return VIDEO_CHANNELS.slice(); },
    getVideoSubs: function () { return VIDEO_SUBS.slice(); },
    getComicChannels: function () { return COMIC_CHANNELS.slice(); },
    getPhotoChannels: function () { return PHOTO_CHANNELS.slice(); },
    getNovelChannels: function () { return NOVEL_CHANNELS.slice(); },
    getSearchScopes: function () { return SEARCH_SCOPES.slice(); },
    getPublishPages: function () { return PUBLISH_PAGES.slice(); },

    aes128CbcDecryptUtf8: aes128CbcDecryptUtf8,
    decryptPlayerId: decryptPlayerId,
    parsePublishPageDomains: parsePublishPageDomains,
    discoverSites: discoverSites,
    normalizeUrl: normalizeUrl,
    detectKind: detectKind,
    channelUrl: channelUrl,
    pageUrl: pageUrl,
    buildSearchUrl: buildSearchUrl,
    parseTitleMeta: parseTitleMeta,
    parseList: parseList,
    parseGenres: parseGenres,
    parseVideoDetail: parseVideoDetail,
    parsePlayPage: parsePlayPage,
    parseGalleryDetail: parseGalleryDetail,
    parseNovelDetail: parseNovelDetail,

    fetchList: function (fetchFn, url, kindHint, page) {
      var target = pageUrl(url, page || 1) || normalizeUrl(url);
      if (!target) return error('url', '无效的列表地址');
      var res = request(fetchFn, target.replace(/ /g, '%20'), activeBase + '/zh/');
      if (!res.ok) return res;
      var parsed = parseList(res.body, res.url, kindHint, page || 1);
      if (!parsed.items.length && Number(page || 1) === 1 && !/_search\//i.test(target)) {
        return error('format', /scale_button|scale_content/i.test(res.body) ?
          '站点返回确认页，未取得列表。请在站点完成确认后重试' : '未识别到列表，请重试或切换线路');
      }
      parsed.url = target;
      return parsed;
    },

    fetchGenres: function (fetchFn) {
      var target = activeBase + '/zh/chinese_categorylist/list/index.html';
      var res = request(fetchFn, target, activeBase + '/zh/');
      if (!res.ok) return res;
      return parseGenres(res.body, res.url);
    },

    fetchDetail: function (fetchFn, url) {
      var target = normalizeUrl(url);
      if (!target) return error('url', '无效的详情地址');
      var kind = detectKind(target);
      var res = request(fetchFn, target, activeBase + '/zh/');
      if (!res.ok) return res;
      if (kind === 'comic' || kind === 'photo') {
        return parseGalleryDetail(res.body, target, res.url, kind);
      }
      if (kind === 'novel') {
        return parseNovelDetail(res.body, target, res.url);
      }
      return parseVideoDetail(res.body, target, res.url);
    },

    fetchPlaySources: function (fetchFn, detailOrPlayUrl, refererUrl) {
      var target = normalizeUrl(detailOrPlayUrl) || String(detailOrPlayUrl || '');
      if (!target) return error('url', '无效的播放地址');
      var origin = siteOrigin(target);
      if (/\/js\/player\/play\.php/i.test(target)) {
        var pr = request(fetchFn, target, refererUrl || (origin + '/zh/'));
        if (!pr.ok) return pr;
        return parsePlayPage(pr.body, target);
      }
      var dr = request(fetchFn, target, origin + '/zh/');
      if (!dr.ok) return dr;
      var vd = parseVideoDetail(dr.body, target, dr.url);
      if (!vd.servers || !vd.servers.length) {
        return error('play', '未解析到播放线路');
      }
      var allSources = [], seenUrl = {}, i, j;
      for (i = 0; i < vd.servers.length; i++) {
        var srv = vd.servers[i];
        var sres = request(fetchFn, srv.playUrl, target);
        if (!sres.ok) continue;
        var parsed = parsePlayPage(sres.body, srv.playUrl);
        if (parsed.sources && parsed.sources.length) {
          for (j = 0; j < parsed.sources.length; j++) {
            var s = parsed.sources[j];
            if (!seenUrl[s.url]) {
              seenUrl[s.url] = true;
              allSources.push({
                url: s.url,
                size: s.size,
                label: (srv.name ? srv.name + ' · ' : '') + s.label
              });
            }
          }
          break;
        }
      }
      allSources.sort(function (a, b) { return (b.size || 0) - (a.size || 0); });
      return {
        ok: allSources.length > 0,
        sources: allSources,
        referer: origin + '/',
        detail: vd
      };
    }
  };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = AV18Core;
}

;return typeof AV18Core!=="undefined"?AV18Core:module.exports;})();
var ui=(function(){var module={exports:{}},exports=module.exports;
/* Native 18AV UI (ES5, HikerView 8.83 & Node VM compatible).
 * Provider and host are injected; serialized callbacks call $.require('hiker://page/ruleRepoCore?rule=18AV'). */
var AV18UI = (function () {
  'use strict';

  var EMPTY = 'hiker://empty';
  var CORE_MOD = 'hiker://page/ruleRepoCore?rule=18AV';
  var ACCENT = '#FF4D6D';
  var TAG_COLORS = ['#7C3AED', '#0D9488', '#2563EB', '#DB2777', '#D97706', '#059669', '#4F46E5', '#E11D48'];
  var MAX_GALLERY_BATCH = 20;

  var NAV_ITEMS = [
    { id: 'video', title: '视频', icon: 'video' },
    { id: 'comic', title: '漫画', icon: 'comic' },
    { id: 'photo', title: '写真', icon: 'photo' },
    { id: 'novel', title: '小说', icon: 'novel' },
    { id: 'mine',  title: '我的', icon: 'mine' }
  ];

  var DEFAULT_SCOPE_BY_TAB = {
    video: 'fc',
    comic: '18H',
    photo: 'cg',
    novel: 'novel',
    mine:  'fc'
  };

  function text(value) {
    return String(value == null ? '' : value)
      .replace(/[\x00-\x1f\x7f]/g, ' ')
      .replace(/[<>]/g, function (c) { return c === '<' ? '＜' : '＞'; })
      .replace(/&/g, '＆')
      .slice(0, 1000);
  }

  function escapeHtmlText(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function indexValue(value, length) {
    var n = Number(value);
    return n >= 0 && n < length && n % 1 === 0 ? n : 0;
  }

  function clampPage(value) {
    var n = Number(value);
    return isFinite(n) && n >= 1 ? Math.floor(n) : 1;
  }

  function pillTitle(label, active) {
    return active ? ('‘‘’’<b><font color="#FFFFFF">' + text(label) + '</font></b>') : text(label);
  }

  function createUI(provider, host) {
    if (!provider || !host || typeof host.$ !== 'function') {
      throw new Error('AV18 UI requires provider and host');
    }

    function readPref(key, fallback) {
      try {
        if (host.read) {
          var v = host.read(key, '');
          if (v !== '' && v != null) return String(v);
        }
      } catch (e) {}
      try {
        var mv = host.getMyVar(key, '');
        if (mv !== '' && mv != null) return String(mv);
      } catch (e2) {}
      return fallback;
    }

    function writePref(key, val) {
      var s = String(val == null ? '' : val);
      try { if (host.write) host.write(key, s); } catch (e) {}
      try { host.putMyVar(key, s); } catch (e2) {}
    }

    function initSavedSite() {
      var savedSites = readPref('av18_pref_sites_json_v2', '');
      if (savedSites) {
        try {
          var arr = JSON.parse(savedSites);
          if (Array.isArray(arr) && arr.length && typeof provider.setSites === 'function') {
            provider.setSites(arr);
          }
        } catch (e) {}
      }
      var savedSite = readPref('av18_pref_site_v3', '');
      if (savedSite && typeof provider.setBase === 'function') {
        provider.setBase(savedSite);
      }
    }
    initSavedSite();

    function get(k, d) { return host.getMyVar(k, d); }
    function put(k, v) { host.putMyVar(k, String(v)); }

    function lazy(kind, payload) {
      return host.$(EMPTY + '#noLoading#').lazyRule(function (k, p) {
        try { return $.require('hiker://page/ruleRepoCore?rule=18AV').uiAction(k, p, typeof input === 'undefined' ? '' : input); }
        catch (e) { return 'toast://本地核心不可用'; }
      }, kind, payload);
    }

    function detailLink(url) {
      return host.$(EMPTY + '#noHistory#').rule(function (u) {
        try { $.require('hiker://page/ruleRepoCore?rule=18AV').uiDetail(u); }
        catch (e) { setResult([{ title: '本地核心不可用', url: 'hiker://empty', col_type: 'text_1' }]); }
      }, url);
    }

    function catalogLink(url, name) {
      return host.$(EMPTY + '#noHistory#').rule(function (u, n) {
        try { $.require('hiker://page/ruleRepoCore?rule=18AV').uiCatalog(u, n, typeof MY_PAGE === 'undefined' ? 1 : MY_PAGE); }
        catch (e) { setResult([{ title: '本地核心不可用', url: 'hiker://empty', col_type: 'text_1' }]); }
      }, url, name);
    }

    function searchLink(defaultScope) {
      return host.$.toString(function (sc) {
        try {
          var kw = typeof input === 'undefined' ? '' : input;
          return $.require('hiker://page/ruleRepoCore?rule=18AV').uiAction('search', sc, kw);
        } catch (e) {
          return 'toast://本地核心不可用';
        }
      }, defaultScope || 'fc');
    }

    function icon(name) {
      try {
        if (!host.icons || !host.icons[name] || typeof getPath !== 'function') return '';
        var file = String(getPath('hiker://files/tiankong/18AV/icons/' + name + '.png')).replace(/^file:\/\//, '');
        if (file.charAt(0) !== '/') return '';
        var target = new Packages.java.io.File(file);
        var encoded = host.icons[name];
        var size = Math.floor(encoded.replace(/=+$/, '').length * 3 / 4);
        if (target.exists() && Number(target.length()) === size) return 'file://' + file;
        var bytes = Packages.android.util.Base64.decode(host.icons[name], 0);
        if (!target.exists() || Number(target.length()) !== bytes.length) {
          target.getParentFile().mkdirs();
          var out = new Packages.java.io.FileOutputStream(target);
          try { out.write(bytes); } finally { out.close(); }
        }
        return 'file://' + file;
      } catch (e) {
        return '';
      }
    }

    var useRef = readPref('av18_image_mode_v1', 'direct') === 'ref';
    function imageButton() {
      return { title: useRef ? '切到直连' : '带来源加载', col_type: 'scroll_button', url: lazy('imageMode', '') };
    }
    function coverPic(img) {
      var u = String(img || '').split('#')[0];
      if (!/^https?:\/\/[^\/@\s]+\/[^\x00-\x1f"<>]+$/i.test(u)) return '';
      u = u.replace(/[ @{};]/g, encodeURIComponent).replace(/&&/g, '%26%26');
      return useRef ? u + '@Referer=' + encodeURIComponent(provider.getBase() + '/') : u;
    }

    function readListStore(key) {
      var raw = readPref(key, '[]');
      try {
        var arr = JSON.parse(raw || '[]');
        return Array.isArray(arr) ? arr : [];
      } catch (e) {
        return [];
      }
    }

    function writeListStore(key, items) {
      writePref(key, JSON.stringify(items));
    }

    function isFavorite(url) {
      var list = readListStore('av18_favorites_v1');
      var norm = provider.normalizeUrl(url) || url;
      for (var i = 0; i < list.length; i++) {
        if (list[i] && (list[i].url === url || (provider.normalizeUrl(list[i].url) || list[i].url) === norm)) {
          return true;
        }
      }
      return false;
    }

    function toggleFavorite(item) {
      if (!item || !item.url) return false;
      var list = readListStore('av18_favorites_v1');
      var norm = provider.normalizeUrl(item.url) || item.url;
      var next = [], removed = false;
      for (var i = 0; i < list.length; i++) {
        var x = list[i];
        if (!x || !x.url) continue;
        if (x.url === item.url || (provider.normalizeUrl(x.url) || x.url) === norm) {
          removed = true;
        } else {
          next.push(x);
        }
      }
      if (!removed) {
        next.unshift({
          title: text(item.title || item.cleanTitle || '未命名'),
          url: item.url,
          cover: item.cover || '',
          kind: item.kind || provider.detectKind(item.url),
          code: item.code || '',
          date: item.date || '',
          savedAt: Date.now()
        });
      }
      if (next.length > 300) next = next.slice(0, 300);
      writeListStore('av18_favorites_v1', next);
      return !removed;
    }

    function recordHistory(item) {
      if (!item || !item.url) return;
      try {
        var list = readListStore('av18_history_v1');
        var norm = provider.normalizeUrl(item.url) || item.url;
        var next = [];
        for (var i = 0; i < list.length; i++) {
          var x = list[i];
          if (!x || !x.url) continue;
          if (x.url !== item.url && (provider.normalizeUrl(x.url) || x.url) !== norm) {
            next.push(x);
          }
        }
        next.unshift({
          title: text(item.title || '未命名'),
          url: item.url,
          cover: item.cover || '',
          kind: item.kind || provider.detectKind(item.url),
          code: item.code || '',
          viewedAt: Date.now()
        });
        if (next.length > 150) next = next.slice(0, 150);
        writeListStore('av18_history_v1', next);
      } catch (e) {}
    }

    function getNovelFontSize() {
      var n = Number(readPref('av18_novel_font_v1', '18'));
      return isFinite(n) && n >= 14 && n <= 26 ? Math.floor(n) : 18;
    }

    /* -------------------- Shared UI Builders -------------------- */
    function appendNav(rows, activeTab) {
      for (var i = 0; i < NAV_ITEMS.length; i++) {
        var nav = NAV_ITEMS[i];
        var localIcon = icon(nav.icon);
        var isActive = nav.id === activeTab;
        rows.push({
          title: isActive ? ('‘‘’’<font color="' + ACCENT + '"><b>' + nav.title + '</b></font>') : nav.title,
          img: localIcon, pic_url: localIcon,
          col_type: 'icon_5',
          url: lazy('tab', nav.id)
        });
      }
    }

    function appendSearchInput(rows, activeTab, currentQuery) {
      var scope = get('AV18.ui.scope', DEFAULT_SCOPE_BY_TAB[activeTab] || 'fc');
      var scopes = provider.getSearchScopes();
      var scopeName = '全部影片';
      for (var i = 0; i < scopes.length; i++) {
        if (scopes[i].id === scope) { scopeName = scopes[i].name; break; }
      }
      rows.push({
        title: '搜索',
        desc: currentQuery ? '留空恢复浏览' : (activeTab === 'video' ? '番号 / 标题 / 演员' : '搜索' + scopeName),
        col_type: 'input',
        url: searchLink(scope),
        extra: { defaultValue: currentQuery || '', titleVisible: true }
      });
    }

    function appendListCards(rows, items, kindHint) {
      for (var i = 0; i < items.length; i++) {
        var item = items[i];
        var k = kindHint || item.kind || 'video';
        if (k === 'novel') {
          rows.push({
            title: text(item.cleanTitle || item.title),
            desc: item.date ? text(item.date) : '点击阅读正文',
            col_type: 'text_1',
            url: detailLink(item.url)
          });
        } else {
          var badgeLine = (item.badges && item.badges.length) ? ('[' + item.badges.join('·') + '] ') : '';
          var descStr = badgeLine + (item.code ? (item.code + ' ') : '') + (item.date || '');
          rows.push({
            title: text(item.cleanTitle || item.title),
            desc: text(descStr.replace(/^\s+|\s+$/g, '')),
            img: coverPic(item.cover), pic_url: coverPic(item.cover),
            col_type: (k === 'comic' || k === 'photo') ? 'movie_3' : 'movie_2',
            url: detailLink(item.url)
          });
        }
      }
    }

    function appendPager(rows, page, totalPages, hasNext, actionKind, actionBasePayload) {
      rows.push({ col_type: 'line_blank' });
      if (page > 1) {
        rows.push({
          title: '上一页',
          col_type: 'scroll_button',
          url: lazy(actionKind, JSON.stringify({ page: page - 1, base: actionBasePayload || '' }))
        });
      }
      var maxTxt = totalPages && totalPages > page ? (' / ' + totalPages) : '';
      rows.push({
        title: pillTitle('第 ' + page + ' 页' + maxTxt, true),
        col_type: 'scroll_button',
        url: lazy(actionKind, JSON.stringify({ page: page, base: actionBasePayload || '' })),
        extra: { backgroundColor: ACCENT }
      });
      if (hasNext) {
        rows.push({
          title: '下一页',
          col_type: 'scroll_button',
          url: lazy(actionKind, JSON.stringify({ page: page + 1, base: actionBasePayload || '' }))
        });
      }
    }

    function appendErrorPanel(rows, message) {
      if (/确认页/.test(message)) {
        rows.push({ title: '打开站点确认', col_type: 'text_1', url: provider.getBase() + '/zh/' });
      }
      rows.push({
        title: '加载失败：' + text(message || '网络请求异常'),
        desc: '当前线路：' + provider.getBase() + '（如无法访问请切换下方备用线路或刷新最新域名）',
        col_type: 'text_1',
        url: lazy('reload', '')
      });
      rows.push({
        title: pillTitle('🔄 重新加载', true),
        col_type: 'scroll_button',
        url: lazy('reload', ''),
        extra: { backgroundColor: ACCENT }
      });
      var sites = provider.getSites();
      for (var i = 0; i < sites.length; i++) {
        var s = sites[i];
        var isCur = s.base === provider.getBase();
        rows.push({
          title: pillTitle(s.name, isCur),
          col_type: 'scroll_button',
          url: lazy('site', s.base),
          extra: isCur ? { backgroundColor: '#0D9488' } : undefined
        });
      }
      rows.push({
        title: pillTitle('🌐 检测官方最新域名', true),
        col_type: 'scroll_button',
        url: lazy('discover', ''),
        extra: { backgroundColor: '#4F46E5' }
      });
    }

    /* -------------------- Tab Renderers -------------------- */
    function renderMine(rows) {
      var favs = readListStore('av18_favorites_v1');
      var hist = readListStore('av18_history_v1');
      var filter = get('AV18.ui.favFilter', 'all');
      var filterTabs = [
        { id: 'all', name: '全部(' + favs.length + ')' },
        { id: 'video', name: '视频' },
        { id: 'comic', name: '漫画' },
        { id: 'photo', name: '写真' },
        { id: 'novel', name: '小说' }
      ];

      rows.push({
        title: '线路与域名管理（当前：' + provider.getBase().replace('https://', '') + '）',
        col_type: 'text_center_1',
        url: EMPTY
      });
      var sites = provider.getSites();
      var i;
      for (i = 0; i < sites.length; i++) {
        var s = sites[i];
        var active = s.base === provider.getBase();
        rows.push({
          title: pillTitle(s.name, active),
          col_type: 'scroll_button',
          url: lazy('site', s.base),
          extra: active ? { backgroundColor: ACCENT } : undefined
        });
      }
      rows.push({
        title: pillTitle('🔄 从官方发布页刷新域名', true),
        col_type: 'scroll_button',
        url: lazy('discover', ''),
        extra: { backgroundColor: '#4F46E5' }
      });

      rows.push({ col_type: 'line_blank' });
      rows.push({
        title: '我的收藏（' + favs.length + '）' + (favs.length ? ' · 点右侧可清空' : ''),
        desc: '自动保留老版本 av18_favorites_v1 本地收藏数据',
        col_type: 'text_1',
        url: EMPTY
      });
      for (i = 0; i < filterTabs.length; i++) {
        var ft = filterTabs[i];
        rows.push({
          title: pillTitle(ft.name, filter === ft.id),
          col_type: 'scroll_button',
          url: lazy('favFilter', ft.id),
          extra: filter === ft.id ? { backgroundColor: '#7C3AED' } : undefined
        });
      }

      var filteredFavs = [];
      for (i = 0; i < favs.length; i++) {
        var f = favs[i];
        if (!f || !f.url) continue;
        var fk = f.kind || provider.detectKind(f.url);
        if (filter === 'all' || fk === filter) filteredFavs.push(f);
      }
      if (!filteredFavs.length) {
        rows.push({ title: '暂无该分类收藏，浏览详情页点击收藏即可保存', col_type: 'text_1', url: EMPTY });
      } else {
        for (i = 0; i < filteredFavs.length && i < 60; i++) {
          var fi = filteredFavs[i];
          var nUrl = provider.normalizeUrl(fi.url) || fi.url;
          var fkItem = fi.kind || provider.detectKind(nUrl);
          rows.push({
            title: text(fi.title || '未命名'),
            desc: (fkItem === 'comic' ? '[漫画]' : fkItem === 'photo' ? '[写真]' : fkItem === 'novel' ? '[小说]' : '[视频]') + (fi.code ? (' ' + fi.code) : ''),
            pic_url: coverPic(fi.cover),
            col_type: fi.cover ? 'movie_2' : 'text_1',
            url: detailLink(nUrl)
          });
        }
        rows.push({
          title: '🗑 清空全部收藏',
          col_type: 'scroll_button',
          url: lazy('clearFavs', '')
        });
      }

      rows.push({ col_type: 'line_blank' });
      rows.push({
        title: '最近浏览（' + hist.length + '）',
        desc: hist.length ? '点击记录可续看，底部可清空历史' : '暂无浏览记录',
        col_type: 'text_1',
        url: EMPTY
      });
      for (i = 0; i < hist.length && i < 30; i++) {
        var hi = hist[i];
        if (!hi || !hi.url) continue;
        var hUrl = provider.normalizeUrl(hi.url) || hi.url;
        rows.push({
          title: text(hi.title || '未命名'),
          desc: hi.code ? text(hi.code) : '继续查看',
          pic_url: coverPic(hi.cover),
          col_type: hi.cover ? 'movie_2' : 'text_1',
          url: detailLink(hUrl)
        });
      }
      if (hist.length) {
        rows.push({
          title: '🗑 清空浏览历史',
          col_type: 'scroll_button',
          url: lazy('clearHistory', '')
        });
      }
    }

    function home(pageArg, isAppendArg) {
      var page = clampPage(pageArg);
      var myPage = typeof MY_PAGE !== 'undefined' ? Number(MY_PAGE) : 1;
      var isAppend = Boolean(isAppendArg || myPage > 1);
      var rows = [];
      var tab = get('AV18.ui.tab', 'video');
      var query = String(get('AV18.ui.query', '') || '').replace(/^\s+|\s+$/g, '');

      if (tab === 'mine' && !query) {
        if (!isAppend) {
          appendNav(rows, 'mine');
          renderMine(rows);
        }
        host.setResult(rows);
        return rows;
      }

      if (!isAppend) {
        appendNav(rows, tab);
        appendSearchInput(rows, tab, query);
        if (tab === 'photo' || tab === 'comic') rows.push(imageButton());
      }

      /* Search Mode */
      if (query) {
        var activeScope = get('AV18.ui.scope', DEFAULT_SCOPE_BY_TAB[tab] || 'fc');
        var scopes = provider.getSearchScopes();
        if (!isAppend) {
          rows.push({
            title: '🔍 搜索 "' + text(query) + '" · 点击切换范围或退出搜索',
            col_type: 'scroll_button',
            url: lazy('clearSearch', '')
          });
          rows.push({
            title: pillTitle('✕ 退出搜索', true),
            col_type: 'scroll_button',
            url: lazy('clearSearch', ''),
            extra: { backgroundColor: '#64748B' }
          });
          for (var si = 0; si < scopes.length; si++) {
            var sc = scopes[si];
            var scActive = sc.id === activeScope;
            rows.push({
              title: pillTitle(sc.name, scActive),
              col_type: 'scroll_button',
              url: lazy('scope', sc.id),
              extra: scActive ? { backgroundColor: TAG_COLORS[si % TAG_COLORS.length] } : undefined
            });
          }
          rows.push({ col_type: 'line_blank' });
        }

        var sUrl = provider.buildSearchUrl(activeScope, query, page);
        var sKind = (activeScope === '18H' || activeScope === 'doujin') ? 'comic'
          : (activeScope === 'cg' || activeScope === 'cwp') ? 'photo'
          : activeScope === 'novel' ? 'novel' : 'video';
        var sRes = provider.fetchList(host.fetch, sUrl, sKind, page);
        if (!sRes.ok) {
          if (!isAppend) appendErrorPanel(rows, sRes.message);
          host.setResult(rows);
          return rows;
        }
        if (!sRes.items.length) {
          if (!isAppend) rows.push({ title: '未找到相关内容，可切换上方搜索范围重试', col_type: 'text_1', url: EMPTY });
          host.setResult(rows);
          return rows;
        }
        appendListCards(rows, sRes.items, sKind);
        if (!isAppend) appendPager(rows, page, sRes.totalPages, sRes.hasNext, 'page', '');
        host.setResult(rows);
        return rows;
      }

      /* Browse Mode by Tab */
      var sortMode = get('AV18.ui.sortMode', 'list');
      var targetUrl = '', kindHint = 'video', isGenresPage = false;

      if (tab === 'video') {
        var vChs = provider.getVideoChannels();
        var vSubs = provider.getVideoSubs();
        var vIdx = indexValue(get('AV18.ui.videoIdx', '0'), vChs.length);
        var vSubIdx = Number(get('AV18.ui.videoSubIdx', '-1'));
        var curV = vChs[vIdx];

        if (!isAppend) {
          for (var vi = 0; vi < vChs.length; vi++) {
            var vc = vChs[vi];
            var vAct = (vSubIdx < 0 && vi === vIdx);
            rows.push({
              title: pillTitle(vc.name, vAct),
              col_type: 'scroll_button',
              url: lazy('videoCat', vi),
              extra: vAct ? { backgroundColor: ACCENT } : undefined
            });
          }
          rows.push({ col_type: 'line_blank' });
          // Sort mode pills + Quick Uncensored Maker / Animation sub-filters when relevant or always reachable via 2nd row
          if (curV.type !== 'genres' && curV.type !== 'news' && vSubIdx < 0) {
            rows.push({
              title: pillTitle('最新发布', sortMode === 'list'),
              col_type: 'scroll_button',
              url: lazy('sort', 'list'),
              extra: sortMode === 'list' ? { backgroundColor: '#0D9488' } : undefined
            });
            rows.push({
              title: pillTitle('🎲 随机发现', sortMode === 'random'),
              col_type: 'scroll_button',
              url: lazy('sort', 'random'),
              extra: sortMode === 'random' ? { backgroundColor: '#D97706' } : undefined
            });
          }
          if (curV.id === 'uncensored' || (vSubIdx >= 0 && vSubs[vSubIdx] && vSubs[vSubIdx].group === '无码厂商')) {
            for (var ui = 0; ui < vSubs.length; ui++) {
              if (vSubs[ui].group !== '无码厂商') continue;
              rows.push({
                title: pillTitle(vSubs[ui].name, vSubIdx === ui),
                col_type: 'scroll_button',
                url: lazy('videoSub', ui),
                extra: vSubIdx === ui ? { backgroundColor: '#7C3AED' } : undefined
              });
            }
          } else if (curV.id === 'animation' || (vSubIdx >= 0 && vSubs[vSubIdx] && vSubs[vSubIdx].group === '动画细分')) {
            for (var ai = 0; ai < vSubs.length; ai++) {
              if (vSubs[ai].group !== '动画细分') continue;
              rows.push({
                title: pillTitle(vSubs[ai].name, vSubIdx === ai),
                col_type: 'scroll_button',
                url: lazy('videoSub', ai),
                extra: vSubIdx === ai ? { backgroundColor: '#7C3AED' } : undefined
              });
            }
          }
        }

        if (vSubIdx >= 0 && vSubs[vSubIdx]) {
          targetUrl = provider.pageUrl(provider.getBase() + vSubs[vSubIdx].path, page);
        } else if (curV.type === 'genres') {
          isGenresPage = true;
        } else {
          targetUrl = provider.channelUrl(curV, page, sortMode);
        }
      } else if (tab === 'comic') {
        kindHint = 'comic';
        var cChs = provider.getComicChannels();
        var cIdx = indexValue(get('AV18.ui.comicIdx', '0'), cChs.length);
        if (!isAppend) {
          for (var ci = 0; ci < cChs.length; ci++) {
            rows.push({
              title: pillTitle(cChs[ci].name, ci === cIdx),
              col_type: 'scroll_button',
              url: lazy('comicCat', ci),
              extra: ci === cIdx ? { backgroundColor: '#7C3AED' } : undefined
            });
          }
          rows.push({
            title: pillTitle('最新发布', sortMode === 'list'),
            col_type: 'scroll_button',
            url: lazy('sort', 'list'),
            extra: sortMode === 'list' ? { backgroundColor: '#0D9488' } : undefined
          });
          rows.push({
            title: pillTitle('🎲 随机发现', sortMode === 'random'),
            col_type: 'scroll_button',
            url: lazy('sort', 'random'),
            extra: sortMode === 'random' ? { backgroundColor: '#D97706' } : undefined
          });
        }
        targetUrl = provider.channelUrl(cChs[cIdx], page, sortMode);
      } else if (tab === 'photo') {
        kindHint = 'photo';
        var pChs = provider.getPhotoChannels();
        var pIdx = indexValue(get('AV18.ui.photoIdx', '0'), pChs.length);
        if (!isAppend) {
          for (var pi = 0; pi < pChs.length; pi++) {
            rows.push({
              title: pillTitle(pChs[pi].name, pi === pIdx),
              col_type: 'scroll_button',
              url: lazy('photoCat', pi),
              extra: pi === pIdx ? { backgroundColor: '#0EA5E9' } : undefined
            });
          }
        }
        targetUrl = provider.channelUrl(pChs[pIdx], page, pIdx < 2 ? sortMode : 'list');
      } else if (tab === 'novel') {
        kindHint = 'novel';
        var nChs = provider.getNovelChannels();
        var nIdx = indexValue(get('AV18.ui.novelIdx', '0'), nChs.length);
        if (!isAppend) {
          for (var ni = 0; ni < nChs.length; ni++) {
            rows.push({
              title: pillTitle(nChs[ni].name, ni === nIdx),
              col_type: 'scroll_button',
              url: lazy('novelCat', ni),
              extra: ni === nIdx ? { backgroundColor: '#F59E0B' } : undefined
            });
          }
        }
        targetUrl = provider.channelUrl(nChs[nIdx], page, nIdx === 0 ? sortMode : 'list');
      }

      if (isGenresPage) {
        if (!isAppend) {
          var gRes = provider.fetchGenres(host.fetch);
          if (!gRes.ok) {
            appendErrorPanel(rows, gRes.message);
          } else {
            rows.push({ title: '影片全部分类（共 ' + gRes.items.length + ' 项）', col_type: 'text_center_1', url: EMPTY });
            for (var gi = 0; gi < gRes.items.length; gi++) {
              var gItem = gRes.items[gi];
              rows.push({
                title: pillTitle(gItem.name, false),
                col_type: 'scroll_button',
                url: catalogLink(gItem.url, gItem.name),
                extra: { backgroundColor: TAG_COLORS[gi % TAG_COLORS.length] }
              });
            }
          }
        }
        host.setResult(rows);
        return rows;
      }

      var listRes = provider.fetchList(host.fetch, targetUrl, kindHint, page);
      if (!listRes.ok) {
        if (!isAppend) appendErrorPanel(rows, listRes.message);
        host.setResult(rows);
        return rows;
      }
      if (!listRes.items.length) {
        if (!isAppend) rows.push({ title: '本页暂无内容', col_type: 'text_1', url: EMPTY });
        host.setResult(rows);
        return rows;
      }
      appendListCards(rows, listRes.items, kindHint);
      if (!isAppend) appendPager(rows, page, listRes.totalPages, listRes.hasNext, 'page', '');
      host.setResult(rows);
      return rows;
    }

    function catalog(url, name, pageArg) {
      var page = clampPage(pageArg);
      var myPage = typeof MY_PAGE !== 'undefined' ? Number(MY_PAGE) : 1;
      var isAppend = myPage > 1;
      var rows = [];
      var target = provider.pageUrl(url, page);
      var kind = provider.detectKind(target);
      var res = provider.fetchList(host.fetch, target, kind, page);
      if (!isAppend && name) {
        rows.push({ title: text(name) + ' · 第 ' + page + ' 页', col_type: 'text_center_1', url: EMPTY });
      }
      if (!res.ok) {
        if (!isAppend) appendErrorPanel(rows, res.message);
        host.setResult(rows);
        return rows;
      }
      if (!res.items.length && !isAppend) {
        rows.push({ title: '暂无更多内容', col_type: 'text_1', url: EMPTY });
      } else {
        appendListCards(rows, res.items, kind);
      }
      host.setResult(rows);
      return rows;
    }

    /* -------------------- Detail Renderers -------------------- */
    function detail(url) {
      var rows = [];
      var normUrl = provider.normalizeUrl(url) || url;
      var d = provider.fetchDetail(host.fetch, normUrl);
      if (!d.ok) {
        appendErrorPanel(rows, d.message);
        host.setResult(rows);
        return rows;
      }

      var saved = isFavorite(d.url);
      var favPayload = JSON.stringify({
        url: d.url,
        title: d.cleanTitle || d.title,
        cover: d.cover || '',
        kind: d.kind,
        code: d.code || '',
        date: d.date || ''
      });

      if (d.kind === 'video') {
        recordHistory({ url: d.url, title: d.cleanTitle || d.title, cover: d.cover || '', kind: 'video', code: d.code || '' });

        var playPayload = JSON.stringify({ url: d.url, title: d.cleanTitle || d.title, cover: d.cover || '', code: d.code || '' });
        if (d.cover) {
          rows.push({
            title: text(d.title),
            pic_url: coverPic(d.cover),
            col_type: 'pic_1_full',
            url: lazy('play', playPayload)
          });
        }
        rows.push({
          title: text(d.title),
          col_type: 'text_1',
          url: EMPTY
        });

        var infoLines = [];
        if (d.code) infoLines.push('<b>番号：</b>' + escapeHtmlText(d.code));
        if (d.duration) infoLines.push('<b>时长：</b>' + escapeHtmlText(d.duration));
        if (d.date) infoLines.push('<b>日期：</b>' + escapeHtmlText(d.date));
        if (d.badges && d.badges.length) infoLines.push('<b>属性：</b>' + escapeHtmlText(d.badges.join(' / ')));
        if (infoLines.length) {
          rows.push({
            title: '<div style="line-height:1.65;">' + infoLines.join('　') + '</div>',
            col_type: 'rich_text',
            url: EMPTY
          });
        }

        // Primary Actions: Highest-Quality Play + Favorite + Individual Servers
        rows.push({
          title: pillTitle('▶ 立即播放（最高画质）', true),
          col_type: 'scroll_button',
          url: lazy('play', playPayload),
          extra: { backgroundColor: ACCENT }
        });
        rows.push({
          title: pillTitle(saved ? '★ 已收藏' : '☆ 收藏影片', saved),
          col_type: 'scroll_button',
          url: lazy('fav', favPayload),
          extra: saved ? { backgroundColor: '#F59E0B' } : undefined
        });
        var s;
        for (s = 0; s < d.servers.length; s++) {
          var srv = d.servers[s];
          var srvPayload = JSON.stringify({
            url: srv.playUrl,
            referer: srv.referer || d.url,
            detailUrl: d.url,
            title: d.cleanTitle || d.title,
            cover: d.cover || '',
            code: d.code || ''
          });
          rows.push({
            title: pillTitle('线路 ' + (s + 1) + ' (' + srv.name + ')', s === 0),
            col_type: 'scroll_button',
            url: lazy('play', srvPayload),
            extra: s === 0 ? { backgroundColor: '#0D9488' } : undefined
          });
        }

        if (d.actors && d.actors.length) {
          rows.push({ col_type: 'line_blank' });
          rows.push({ title: '参演女优（点击查看全部作品）', col_type: 'text_1', url: EMPTY });
          for (var ai = 0; ai < d.actors.length; ai++) {
            var act = d.actors[ai];
            rows.push({
              title: pillTitle('👩 ' + act.name, true),
              col_type: 'scroll_button',
              url: catalogLink(act.url, act.name),
              extra: { backgroundColor: '#DB2777' }
            });
          }
        }

        var credits = [].concat(d.directors || [], d.makers || [], d.issuers || []);
        if (credits.length) {
          rows.push({ col_type: 'line_blank' });
          for (var ci = 0; ci < credits.length; ci++) {
            rows.push({
              title: pillTitle(credits[ci].name, false),
              col_type: 'scroll_button',
              url: catalogLink(credits[ci].url, credits[ci].name)
            });
          }
        }

        if (d.tags && d.tags.length) {
          rows.push({ col_type: 'line_blank' });
          for (var ti = 0; ti < d.tags.length; ti++) {
            var tg = d.tags[ti];
            rows.push({
              title: pillTitle(tg.name, true),
              col_type: 'scroll_button',
              url: catalogLink(tg.url, tg.name),
              extra: { backgroundColor: TAG_COLORS[ti % TAG_COLORS.length] }
            });
          }
        }

        if (d.related && d.related.length) {
          rows.push({ col_type: 'line_blank' });
          rows.push({ title: '猜你喜欢', col_type: 'text_1', url: EMPTY });
          appendListCards(rows, d.related, 'video');
        }
      } else if (d.kind === 'comic' || d.kind === 'photo') {
        recordHistory({ url: d.url, title: d.title, cover: d.cover || '', kind: d.kind });
        if (get('AV18.ui.galleryUrl', '') !== d.url) {
          put('AV18.ui.galleryUrl', d.url);
          put('AV18.ui.galleryBatch', 0);
        }
        var total = d.images.length;
        var batchIdx = clampPage(Number(get('AV18.ui.galleryBatch', '0')) + 1) - 1;
        var totalBatches = Math.max(1, Math.ceil(total / MAX_GALLERY_BATCH));
        if (batchIdx >= totalBatches) batchIdx = 0;

        var picsArgs = [];
        for (var pi = 0; pi < d.images.length; pi++) picsArgs.push(coverPic(d.images[pi]));
        var picsUri = picsArgs.length ? ('pics://' + picsArgs.join('&&')) : EMPTY;

        rows.push({ title: text(d.title) + '（共 ' + total + ' 页）', col_type: 'text_1', url: EMPTY });
        rows.push({
          title: pillTitle('全屏阅读', true),
          col_type: 'scroll_button',
          url: picsUri,
          extra: { backgroundColor: ACCENT }
        });
        rows.push({
          title: pillTitle(saved ? '★ 已收藏' : '☆ 收藏', saved),
          col_type: 'scroll_button',
          url: lazy('fav', favPayload),
          extra: saved ? { backgroundColor: '#F59E0B' } : undefined
        });

        rows.push(imageButton());
        if (totalBatches > 1) {
          rows.push({ col_type: 'line_blank' });
          for (var bi = 0; bi < totalBatches; bi++) {
            var bStart = bi * MAX_GALLERY_BATCH + 1;
            var bEnd = Math.min(total, (bi + 1) * MAX_GALLERY_BATCH);
            rows.push({
              title: pillTitle(bStart + '-' + bEnd + 'P', bi === batchIdx),
              col_type: 'scroll_button',
              url: lazy('galleryBatch', bi),
              extra: bi === batchIdx ? { backgroundColor: '#7C3AED' } : undefined
            });
          }
        }

        var startIdx = batchIdx * MAX_GALLERY_BATCH;
        var endIdx = Math.min(total, startIdx + MAX_GALLERY_BATCH);
        for (var gi = startIdx; gi < endIdx; gi++) {
          rows.push({
            title: '第 ' + (gi + 1) + ' / ' + total + ' 页',
            img: picsArgs[gi], pic_url: picsArgs[gi],
            col_type: 'pic_1_full',
            url: 'pics://' + picsArgs.slice(gi, endIdx).join('&&')
          });
        }

        if (d.related && d.related.length) {
          rows.push({ col_type: 'line_blank' });
          rows.push({ title: '同类推荐', col_type: 'text_1', url: EMPTY });
          appendListCards(rows, d.related, d.kind);
        }
      } else if (d.kind === 'novel') {
        recordHistory({ url: d.url, title: d.title, kind: 'novel' });
        var fontSize = getNovelFontSize();
        rows.push({ title: text(d.title), col_type: 'text_1', url: EMPTY });
        rows.push({
          title: pillTitle(saved ? '★ 已收藏' : '☆ 收藏小说', saved),
          col_type: 'scroll_button',
          url: lazy('fav', favPayload),
          extra: saved ? { backgroundColor: '#F59E0B' } : undefined
        });
        rows.push({ title: 'A- 缩小字号', col_type: 'scroll_button', url: lazy('novelFont', -2) });
        rows.push({
          title: pillTitle('字号 ' + fontSize + 'px', true),
          col_type: 'scroll_button',
          url: EMPTY,
          extra: { backgroundColor: '#0D9488' }
        });
        rows.push({ title: 'A+ 放大字号', col_type: 'scroll_button', url: lazy('novelFont', 2) });
        rows.push({ col_type: 'line_blank' });

        if (!d.paragraphs.length) {
          rows.push({ title: '正文内容为空或加载不完整', col_type: 'text_1', url: EMPTY });
        } else {
          var buf = [];
          var charCount = 0;
          for (var pIdx = 0; pIdx < d.paragraphs.length; pIdx++) {
            var para = '<p style="font-size:' + fontSize + 'px;line-height:1.8;margin:0 0 12px 0;">　　' + escapeHtmlText(d.paragraphs[pIdx]) + '</p>';
            buf.push(para);
            charCount += d.paragraphs[pIdx].length;
            if (charCount >= 1600 || pIdx === d.paragraphs.length - 1) {
              rows.push({ title: buf.join(''), col_type: 'rich_text', url: EMPTY });
              buf = [];
              charCount = 0;
            }
          }
        }

        if (d.related && d.related.length) {
          rows.push({ col_type: 'line_blank' });
          rows.push({ title: '更多小说推荐', col_type: 'text_1', url: EMPTY });
          appendListCards(rows, d.related, 'novel');
        }
      }

      host.setResult(rows);
      return rows;
    }

    /* -------------------- Action Dispatcher -------------------- */
    function action(kind, payload, input) {
      if (kind === 'tab') {
        put('AV18.ui.tab', String(payload || 'video'));
        put('AV18.ui.page', '1');
        put('AV18.ui.query', '');
        put('AV18.ui.scope', DEFAULT_SCOPE_BY_TAB[String(payload || 'video')] || 'fc');
        host.refreshPage(true);
        return 'hiker://empty';
      }
      if (kind === 'videoCat') {
        put('AV18.ui.videoIdx', String(indexValue(payload, provider.getVideoChannels().length)));
        put('AV18.ui.videoSubIdx', '-1');
        put('AV18.ui.page', '1');
        put('AV18.ui.query', '');
        host.refreshPage(true);
        return 'hiker://empty';
      }
      if (kind === 'videoSub') {
        put('AV18.ui.videoSubIdx', String(indexValue(payload, provider.getVideoSubs().length)));
        put('AV18.ui.page', '1');
        put('AV18.ui.query', '');
        host.refreshPage(true);
        return 'hiker://empty';
      }
      if (kind === 'comicCat') {
        put('AV18.ui.comicIdx', String(indexValue(payload, provider.getComicChannels().length)));
        put('AV18.ui.page', '1');
        host.refreshPage(true);
        return 'hiker://empty';
      }
      if (kind === 'photoCat') {
        put('AV18.ui.photoIdx', String(indexValue(payload, provider.getPhotoChannels().length)));
        put('AV18.ui.page', '1');
        host.refreshPage(true);
        return 'hiker://empty';
      }
      if (kind === 'novelCat') {
        put('AV18.ui.novelIdx', String(indexValue(payload, provider.getNovelChannels().length)));
        put('AV18.ui.page', '1');
        host.refreshPage(true);
        return 'hiker://empty';
      }
      if (kind === 'sort') {
        put('AV18.ui.sortMode', payload === 'random' ? 'random' : 'list');
        put('AV18.ui.page', '1');
        host.refreshPage(true);
        return 'hiker://empty';
      }
      if (kind === 'search') {
        var kw = String(input == null ? '' : input).replace(/^\s+|\s+$/g, '').slice(0, 120);
        put('AV18.ui.query', kw);
        if (payload) put('AV18.ui.scope', String(payload));
        put('AV18.ui.page', '1');
        host.refreshPage(true);
        return 'hiker://empty';
      }
      if (kind === 'clearSearch') {
        put('AV18.ui.query', '');
        put('AV18.ui.page', '1');
        host.refreshPage(true);
        return 'hiker://empty';
      }
      if (kind === 'scope') {
        put('AV18.ui.scope', String(payload || 'fc'));
        put('AV18.ui.page', '1');
        host.refreshPage(true);
        return 'hiker://empty';
      }
      if (kind === 'page') {
        var pgObj = typeof payload === 'string' ? JSON.parse(payload) : (payload || {});
        put('AV18.ui.page', String(clampPage(pgObj.page)));
        host.refreshPage(true);
        return 'hiker://empty';
      }
      if (kind === 'reload') {
        host.refreshPage(true);
        return 'hiker://empty';
      }
      if (kind === 'site') {
        var nextBase = provider.setBase(String(payload || ''));
        writePref('av18_pref_site_v3', nextBase);
        host.refreshPage(true);
        return 'toast://已切换线路：' + nextBase.replace('https://', '');
      }
      if (kind === 'discover') {
        var dRes = provider.discoverSites(host.fetch);
        if (!dRes.ok) return 'toast://刷新域名失败：' + dRes.message;
        writePref('av18_pref_sites_json_v2', JSON.stringify(dRes.domains));
        writePref('av18_pref_site_v3', dRes.activeBase);
        host.refreshPage(true);
        return 'toast://已更新 ' + dRes.domains.length + ' 条官方线路：' + dRes.activeBase.replace('https://', '');
      }
      if (kind === 'favFilter') {
        put('AV18.ui.favFilter', String(payload || 'all'));
        host.refreshPage(false);
        return 'hiker://empty';
      }
      if (kind === 'fav') {
        var favItem = typeof payload === 'string' ? JSON.parse(payload) : payload;
        var added = toggleFavorite(favItem);
        host.refreshPage(false);
        return added ? 'toast://已加入收藏' : 'toast://已取消收藏';
      }
      if (kind === 'clearFavs') {
        writeListStore('av18_favorites_v1', []);
        host.refreshPage(false);
        return 'toast://已清空收藏';
      }
      if (kind === 'clearHistory') {
        writeListStore('av18_history_v1', []);
        host.refreshPage(false);
        return 'toast://已清空浏览历史';
      }
      if (kind === 'imageMode') {
        useRef = !useRef;
        writePref('av18_image_mode_v1', useRef ? 'ref' : 'direct');
        host.refreshPage(false);
        return EMPTY;
      }
      if (kind === 'galleryBatch') {
        put('AV18.ui.galleryBatch', String(Number(payload) || 0));
        host.refreshPage(false);
        return 'hiker://empty';
      }
      if (kind === 'novelFont') {
        var cur = getNovelFontSize();
        var nextSize = Math.max(14, Math.min(26, cur + (Number(payload) || 0)));
        writePref('av18_novel_font_v1', String(nextSize));
        host.refreshPage(false);
        return 'toast://字号已调整为 ' + nextSize + 'px';
      }
      if (kind === 'play') {
        var info = typeof payload === 'string' ? JSON.parse(payload) : (payload || {});
        var recUrl = info.detailUrl || info.url;
        if (recUrl) {
          recordHistory({ url: recUrl, title: info.title || '视频', cover: info.cover || '', kind: 'video', code: info.code || '' });
        }
        var pRes = provider.fetchPlaySources(host.fetch, info.url, info.referer || '');
        if (!pRes.ok || !pRes.sources || !pRes.sources.length) {
          return 'toast://播放解析失败：' + ((pRes && pRes.message) || '未获取到视频流');
        }
        var refHeader = {
          'Referer': pRes.referer || (provider.getBase() + '/'),
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        };
        var names = [], urls = [], headers = [];
        for (var i = 0; i < pRes.sources.length; i++) {
          names.push(pRes.sources[i].label || ('线路' + (i + 1)));
          urls.push(pRes.sources[i].url);
          headers.push(refHeader);
        }
        return JSON.stringify({ names: names, urls: urls, headers: headers });
      }
      return 'hiker://empty';
    }

    function results(query, page) {
      put('AV18.ui.query', String(query || '').replace(/^\s+|\s+$/g, ''));
      put('AV18.ui.page', String(clampPage(page)));
      return home(clampPage(page), false);
    }

    return {
      home: home,
      catalog: catalog,
      results: results,
      detail: detail,
      action: action
    };
  }

  return { createUI: createUI };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = AV18UI;
}

;return typeof AV18UI!=="undefined"?AV18UI:module.exports;})();
function publicFetch(url,ref){if(typeof url!=="string"||!/^https:\/\/(?:mjv\d{3}|18av\.mm-cg|mm18v[a-z]|mm18news)\.com(?:\/|$)/i.test(url)||/[\\\s]/.test(url))throw new Error("只允许固定站点 HTTPS URL");var hdr={"User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"};if(typeof getCookie==="function" && /^https:\/\/(?:mjv\d{3}|18av\.mm-cg)\.com\/zh\//i.test(url)){try{var flag=String(getCookie(url)||"").match(/(?:^|;\s*)(YES_Eighteen=[a-zA-Z0-9_.%-]{1,64})(?:;|$)/);if(flag)hdr.Cookie=flag[1];}catch(ignore){}}if(typeof ref==="string"&&/^https:\/\/(?:mjv\d{3}|18av\.mm-cg|mm18v[a-z]|mm18news)\.com\//i.test(ref)&&!/[\\\s]/.test(ref))hdr["Referer"]=ref;var raw=fetch(url,{withStatusCode:true,timeout:15000,headers:hdr});var text=raw==null?"":String(raw);if(!text||text==="null")throw new Error("空响应，请切换线路或检查网络");if(text.charAt(0)!=="{")return {status:200,body:text,url:url};var r;try{r=JSON.parse(text);}catch(e){return {status:200,body:text,url:url};}if(!r||typeof r.statusCode!=="number"||r.statusCode%1!==0||r.statusCode<100||r.statusCode>599||typeof r.body!=="string")throw new Error("请求结果格式无效");return {status:r.statusCode,body:r.statusCode>=200&&r.statusCode<300?r.body:"",url:(typeof r.url==="string"&&r.url)?r.url:url};}
function makeUI(){var host={icons:iconData,read:typeof getItem==="function"?getItem:null,write:typeof setItem==="function"?setItem:null,$:$,getMyVar:getMyVar,putMyVar:putMyVar,clearMyVar:clearMyVar,refreshPage:refreshPage,setResult:setResult,fetch:publicFetch};return ui.createUI(core,host);}
function currentPage(){var fallback=typeof MY_PAGE!=="undefined"?Number(MY_PAGE):1;var n=Number(getMyVar("AV18.ui.page","1"));var base=isFinite(n)&&n>=1?Math.floor(n):1;if(fallback>1)return base+Math.floor(fallback)-1;return base;}
var app={catalog:function(url,name,page){return makeUI().catalog(url,name,page);},uiCatalog:function(url,name,page){return makeUI().catalog(url,name,page);},results:function(q,p){return makeUI().results(q,p);},home:function(){var append=typeof MY_PAGE!=="undefined"&&Number(MY_PAGE)>1;return makeUI().home(currentPage(),append);},search:function(){var q=typeof MY_KEYWORD!=="undefined"&&MY_KEYWORD||typeof getParam==="function"&&getParam("kw");return q?makeUI().results(String(q),typeof MY_PAGE==="undefined"?1:MY_PAGE):makeUI().home(currentPage(),false);},detail:function(url){return makeUI().detail(url);},uiDetail:function(url){return makeUI().detail(url);},uiAction:function(kind,payload,input){return makeUI().action(kind,payload,input);}};
if(typeof $!=="undefined")$.exports=app;return app;
})()