// 黄桃短剧 (huangtao) · 海阔视界本地核心 · Pure Rhino ES5
// Version: 1.0.0-test.1 (Build 10001)
(function () {
  var VERSION = '1.0.0-test.1';
  var BUILD = 10001;
  var APP_NAME = '黄桃短剧';
  var DEFAULT_BASE = 'https://aihuangdou.com';
  var EMPTY = 'hiker://empty';
  var UA = 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36';
  // Semicolon-free UA for Hiker native video player headers
  var PLAY_UA = 'Mozilla/5.0 (Linux Android 13) AppleWebKit/537.36 Chrome/126.0.0.0 Mobile Safari/537.36';
  var ICONS = {"logo":"iVBORw0KGgoAAAANSUhEUgAAALQAAAC0CAMAAAAKE/YAAAAAxlBMVEUMCwsHCAsUEgsmIQs8MgpKPglRRQpNQgdEOQkiHgsQDws0LApsWgmihgfJpQTZsgXmvQTpvgLWsQa8mwWUegZZSwkuKAvhuAKligh1YQeVfAj4zAT+zwLwxAPLqAh+aAl7ZgnrwQOeggaPeAnBngX+0AORdwWDbAcdGQtXSQnTrQRkVAmZfQUZFgt7ZgdYSQezlAWliQZfUAmLdAiBawjOqQRBNgnnwAPJpgg8MwdEOQepjQmukQffuAR+agdSRAdyXwacgQiYPgr2AAAEhUlEQVR42u2cf3+bNhDGE5lfNjYIY0gNYgl1qbGddGFe0q5tuvX9v6l6az9t44BOhpyF1/v+/3z0IE4ISXc6OyMIgiAIgiAIgiAIgiAIgiAIgiAIgng+zs87qY/ulw0M07IdY9hKPRq6jm2bxoAd0bE7nng+DwI+DWdRPDpQHkezcHrBA+57L+bGcXwzM5mm4jvZb5fxQZavvPyHOvVf2kewHS988ZjsVaTcLovCrHgs568Peug2mGEq9imCZammHi65eIpnoVoerdaijnyh5LpMslr5NMI0bU1FPdmlQoSwZVqvLtaIfe16ogmu0Fkb3ij3XCzP5UvRTAgOp9iTyK9vkExvckmr2RySv0klcv47UkffChnhoENHC1HhdLUVSFvNgaj+I5fKuYlieiHkbKXzOZsB8j8xPJch0Oqt9Fs9DAtAjhEf7hQwfSf9bLlrSI4xm9scaNU3ZPJ7UH6PYHqVA61yRyY330JyW4tp6fi3QTmZfibTUExzG2HVCJoOpF11mqYD0PTze+4aHqaOnj7HH4gY4QG+35M0LY/pfpruPBB1fD3kP9QdPz5YpoV0wTVP5eJCk+mJZBuBVaKfpmX/pobfU9Ni29jVbJH21bTfuFFkQR2NZDqCTYt3DQFieKC0QPn3UDEtwr/qpA60Jv4XDNPnSqbF3ebJorrcQGtaPNMKMf3fW75+/2g4lvYEmgsxTau1vWv9w9gYsJ1zdjMwxh+5KJRkGANR3bQQmR9OZttFUoV+pizS9cnrhJ4fJjL9C5tW/OS1J0A4LMI2XeQYJ1xkugYU02r/Hu3BiGl4Nf4rmtb3P9030/iTC4XHcUwHWvby+mgafyDq72m1NVaPTBcizR+ma5+rL7a0/08HXrIxDTd2nWgZQkct/TDNq9VP6SpDewbuiH17VH3TeBqu9jIomHkLbT5+Na1tGs+TmgSIwVYlRrSZzupTIdknBS1OeMANp02JamUCR4iumH7VmFsTg/umSJvqoOls3KzegO9J0w+TJ8nMi8FtdU2mZ7Ik2S1sWsfkIouOXXxAQ1HPykW+B2D188S244G+JtOnmMNEpvthWksOE3q2GM5qvKNpQF700jTQ0zhn410Tr3pqulOKW9HLFLeT7OluGXItif6fGZDyyUVLev3fHU3DMyKCabDVC2khw/0FJMeovgALVdY9rHMB6s2ECKX12ENoE6FCKRBeAq3OOtVupVcYns8c+fYnVCUHbKvJ65Faw66lrXpATAI7H9dI5ePvZWMJrvz8R3IuUPiOioMWjK4kzcI1tgPJSM6u0Or0h5OmHZfCV9jztBuLA9NJu5sglIiretcFH6tc49BUg51WqDcLxC/SWs9zpbfLxg91J3XpB7Sq8a8MP/n7R4SF8FRvcGCR9/ShH5YDNXUHnGrvJfvJAZ9Yd7v30LyyjnHFR2nP7vJvHZbm3tY5qFHmLDz+XX332VK8sKIzLLbezKrq4+T13Dr4IpVdiJnzpNqRXK7iI14As2PEyrJ9i4zd3LDDH5cgCIIgCIIgCIIgCIIgCIIgCIIgTo4v4ocK1GdyS9cAAAAASUVORK5CYII=","rank":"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","topic":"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","novel":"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","tags":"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","fav":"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","heartOff":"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","heartOn":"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","laterOff":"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","laterOn":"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","web":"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"};
  var _iconCache = {};
  var _imgSuffix;

  // Brand Palette (Peach Amber #D97706, light-mode high-contrast pills)
  var PRIMARY = '#D97706';
  var ACTIVE_BG = '#FEF3C7';
  var ACTIVE_TEXT = '#92400E';
  var PILL_BG = '#F3F4F6';
  var PILL_TEXT = '#334155';
  var INK = '#111827';
  var MUTED = '#6B7280';

  // Storage keys
  var NS = 'huangtao.';
  var K_BASE = NS + 'base';
  var K_FOL = NS + 'follow';
  var K_FAV = NS + 'fav';
  var K_LATER = NS + 'later';
  var K_HIST = NS + 'hist';
  var K_QUERIES = NS + 'queries';
  var K_PROGRESS = NS + 'progress';
  var K_NOVEL_PROG = NS + 'novelProg';
  var K_LAYOUT = NS + 'layout';
  var K_RECORD = NS + 'record';
  var K_EP_MODE = NS + 'epMode';
  var K_HOME_TAB = NS + 'homeTab';

  var MAX_LIST = 200;
  var MAX_QUERIES = 20;

  // Hard safety redline filter
  var UNSAFE_RE = /(高[一二三]|初[一二三]|[一二三四五六七八九]年级|高中生|初中生|小学生|中学生|学生妹|校园学生|未成年|未满18|未滿18|幼女|幼童|幼齿|幼儿|儿童|萝莉|蘿莉|强奸|強姦|强暴|迷奸|睡奸|下药|迷药|性侵|兽交|人兽|恋童|偷拍|偷录|针孔|换脸|换臉|私密照|裸贷|乱伦|近亲|开盒|人肉搜索|\b(?:rape|raped|rapist|underage|minor|loli|shota|csam|incest|bestiality|zoophilia|voyeur|upskirt|molest|drugged)\b)/i;

  var BLOCKED_TAG_SLUGS = {
    xiaoyuan: 1
  };

  var HOME_TABS = [
    { key: 'home', title: '精选首页', path: '/' },
    { key: 'duanju', title: 'AI短剧', path: '/ai-duanju/' },
    { key: 'manju', title: 'AI漫剧', path: '/ai-manju/' },
    { key: 'mogai', title: 'AI魔改', path: '/ai-mogai/' },
    { key: 'meinv', title: 'AI美女', path: '/ai-meinv/' },
    { key: 'rank', title: '排行榜', path: '/rankings/' },
    { key: 'topics', title: '专题', path: '/topics/' },
    { key: 'posts', title: '社区', path: '/posts/' },
    { key: 'novels', title: '小说', path: '/novels/' }
  ];

  var HOT_KEYWORDS = ['少爷', '系统', '都市', '古风', '乡村', '逆袭', '悬疑', '甜宠', '豪门', '人妻'];

  // --- Basic ES5 Helpers ---
  function trim(s) {
    return String(s == null ? '' : s).replace(/^\s+|\s+$/g, '');
  }

  function safeEnc(s) {
    return encodeURIComponent(String(s == null ? '' : s)).replace(/[!'()*]/g, function (c) {
      return '%' + c.charCodeAt(0).toString(16).toUpperCase();
    });
  }

  function safeDec(s) {
    var raw = String(s == null ? '' : s);
    try { return decodeURIComponent(raw); } catch (e) { return raw; }
  }

  function decodeEntities(s) {
    return String(s == null ? '' : s)
      .replace(/&amp;/gi, '&')
      .replace(/&quot;|&#34;/gi, '"')
      .replace(/&#0*39;|&apos;/gi, "'")
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/&nbsp;|&#160;/gi, ' ');
  }

  function cleanText(s) {
    return decodeEntities(
      String(s == null ? '' : s)
        .replace(/<(script|style|svg)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
        .replace(/<[^>]+>/g, ' ')
    ).replace(/‘‘’’|““””|[<>]/g, '').replace(/\s+/g, ' ').replace(/^\s+|\s+$/g, '');
  }

  function cleanParagraphs(s) {
    return decodeEntities(
      String(s == null ? '' : s)
        .replace(/<(script|style|svg)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/p>/gi, '\n')
        .replace(/<[^>]+>/g, ' ')
    ).replace(/‘‘’’|““””/g, '').replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').replace(/^\s+|\s+$/g, '');
  }

  function cap(s, re) {
    var m = re.exec(String(s == null ? '' : s));
    return m && m[1] != null ? m[1] : '';
  }

  function attr(tag, name) {
    return decodeEntities(cap(tag, new RegExp('\\s' + name + '="([^"]*)"', 'i')) || cap(tag, new RegExp('\\s' + name + "='([^']*)'", 'i')));
  }

  function isSafeText(s) {
    if (s == null) return true;
    var t = cleanText(s).replace(/\s+/g, '');
    if (!t) return true;
    return !UNSAFE_RE.test(t);
  }

  function normalizeOrigin(raw) {
    var m = /^(?:https?:\/\/)?((?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63})\/?(?:\?[^#\s]*)?$/i.exec(trim(raw));
    if (!m || m[1].length > 253) return '';
    if (/(?:^|\.)(?:localhost|local|internal|lan|home|arpa|invalid)$/i.test(m[1])) return '';
    return 'https://' + m[1].toLowerCase();
  }

  function hostOf(u) {
    var m = /^https?:\/\/([^/]+)/i.exec(String(u || ''));
    return m ? m[1] : 'aihuangdou.com';
  }

  function resolveUrl(u, base) {
    var s = decodeEntities(trim(u));
    if (!s) return '';
    if (/^https?:\/\//i.test(s)) return s;
    if (s.indexOf('//') === 0) return 'https:' + s;
    if (s.charAt(0) === '/') return (base || getBase()) + s;
    return (base || getBase()) + '/' + s;
  }

  function isUsableImg(u) {
    var s = trim(u);
    if (!s || !/^https?:\/\//i.test(s)) return false;
    if (/drama-loading\.png|blank\.gif|loading\.gif|\.svg(?:[?#]|$)/i.test(s)) return false;
    return true;
  }

  // --- Safe Hiker Host Wrappers ---
  function safeGetItem(k, def) {
    try { var v = getItem(k, def); return v == null ? def : String(v); } catch (e) { return def; }
  }
  function safeSetItem(k, v) { try { setItem(k, String(v)); } catch (e) {} }
  function safeGetMyVar(k, def) {
    try { var v = getMyVar(k, def); return v == null ? def : String(v); } catch (e) { return def; }
  }
  function safePutMyVar(k, v) { try { putMyVar(k, String(v)); } catch (e) {} }
  function safeClearMyVar(k) { try { clearMyVar(k); } catch (e) {} }

  function getParamSafe(key, def) {
    var v = '';
    try { if (typeof getParam === 'function') v = getParam(key) || ''; } catch (e) {}
    if (!v) {
      try { if (typeof MY_PARAMS !== 'undefined' && MY_PARAMS && MY_PARAMS[key] != null) v = MY_PARAMS[key]; } catch (e2) {}
    }
    if (!v) {
      try {
        if (typeof MY_URL !== 'undefined' && MY_URL) {
          var m = new RegExp('[?&]' + key + '=([^&#]*)').exec(String(MY_URL));
          if (m) v = m[1];
        }
      } catch (e3) {}
    }
    v = String(v == null ? '' : v);
    return v ? safeDec(v) : (def || '');
  }

  function getPageNum() {
    var p = 1;
    try { p = parseInt(typeof MY_PAGE === 'undefined' ? getParamSafe('page', '1') : MY_PAGE, 10); } catch (e) {}
    return (!p || isNaN(p) || p < 1) ? 1 : p;
  }

  function getBase() { return normalizeOrigin(safeGetItem(K_BASE, DEFAULT_BASE)) || DEFAULT_BASE; }
  function isRecordOn() { return safeGetItem(K_RECORD, '1') === '1'; }
  function isGridMode() { return safeGetItem(K_LAYOUT, 'grid') !== 'list'; }
  function isEpCompact() { return safeGetItem(K_EP_MODE, 'grid') === 'grid'; }

  function readJson(k, fb) {
    var raw = safeGetItem(k, '');
    if (!raw) return fb;
    try { var p = JSON.parse(raw); return p == null ? fb : p; } catch (e) { return fb; }
  }
  function writeJson(k, val) { try { safeSetItem(k, JSON.stringify(val)); } catch (e) {} }
  function readList(k) { var a = readJson(k, []); return Array.isArray(a) ? a : []; }

  function upsertList(k, item, maxLen) {
    if (!item || !item.id || !item.kind) return false;
    var key = item.kind + ':' + item.id;
    var arr = readList(k), next = [item], existed = false;
    for (var i = 0; i < arr.length; i++) {
      var x = arr[i];
      if (!x) continue;
      if ((x.kind + ':' + x.id) === key) { existed = true; continue; }
      next.push(x);
      if (next.length >= (maxLen || MAX_LIST)) break;
    }
    writeJson(k, next);
    return existed;
  }

  function toggleList(k, item) {
    if (!item || !item.id || !item.kind) return false;
    var key = item.kind + ':' + item.id;
    var arr = readList(k), kept = [], removed = false;
    for (var i = 0; i < arr.length; i++) {
      var x = arr[i];
      if (!x) continue;
      if ((x.kind + ':' + x.id) === key) { removed = true; continue; }
      kept.push(x);
    }
    if (!removed) {
      kept.unshift(item);
      if (kept.length > MAX_LIST) kept = kept.slice(0, MAX_LIST);
    }
    writeJson(k, kept);
    return !removed;
  }

  function hasInList(k, kind, id) {
    var key = kind + ':' + id, arr = readList(k);
    for (var i = 0; i < arr.length; i++) if (arr[i] && (arr[i].kind + ':' + arr[i].id) === key) return true;
    return false;
  }

  function getMapVal(k, key) {
    var obj = readJson(k, {});
    return obj && obj[key] ? (parseInt(obj[key], 10) || 0) : 0;
  }

  function setMapVal(k, key, val) {
    if (!isRecordOn() || !key || !val) return;
    var obj = readJson(k, {});
    if (!obj || typeof obj !== 'object') obj = {};
    obj[String(key)] = parseInt(val, 10) || 1;
    var keys = Object.keys(obj);
    if (keys.length > 200) {
      var trimmed = {};
      for (var i = keys.length - 200; i < keys.length; i++) trimmed[keys[i]] = obj[keys[i]];
      obj = trimmed;
    }
    writeJson(k, obj);
  }

  function saveQuery(kw) {
    if (!isRecordOn()) return;
    var q = trim(kw);
    if (!q || !isSafeText(q)) return;
    var arr = readList(K_QUERIES), next = [q];
    for (var i = 0; i < arr.length; i++) {
      if (arr[i] && arr[i] !== q) next.push(arr[i]);
      if (next.length >= MAX_QUERIES) break;
    }
    writeJson(K_QUERIES, next);
  }

  // --- Local PNG Icon Cache ---
  function b64Decode(str) {
    var cleanStr = String(str || '').replace(/\s+/g, '');
    try {
      if (typeof Packages !== 'undefined' && Packages.android && Packages.android.util && Packages.android.util.Base64) {
        return Packages.android.util.Base64.decode(cleanStr, 0);
      }
    } catch (e1) {}
    return Packages.java.util.Base64.getDecoder().decode(cleanStr);
  }

  function getIcon(name) {
    if (!ICONS || !ICONS[name]) return '';
    if (_iconCache[name]) return _iconCache[name];
    try {
      if (typeof getPath !== 'function') return '';
      var p = String(getPath('hiker://files/tiankong/' + APP_NAME + '/icons/' + name + '-' + BUILD + '.png')).replace(/^file:\/\//, '');
      if (p.charAt(0) !== '/') return '';
      var f = new Packages.java.io.File(p), bytes = b64Decode(ICONS[name]);
      if (!f.exists() || Number(f.length()) !== bytes.length) {
        var parent = f.getParentFile();
        if (parent && parent.mkdirs) parent.mkdirs();
        var fos = new Packages.java.io.FileOutputStream(f);
        try { fos.write(bytes); } finally { fos.close(); }
      }
      _iconCache[name] = 'file://' + p;
      return _iconCache[name];
    } catch (e) { return ''; }
  }

  // --- AES-128-CBC Image Decryption (zero &&, zero $.require, Packages.java.* only) ---
  function decryptPic(imgUrl) {
    var u = resolveUrl(imgUrl, getBase());
    if (!isUsableImg(u)) return '';
    if (_imgSuffix === undefined) {
      _imgSuffix = '';
      try {
        var rule = $().image(function () {
          var io = Packages.java.io;
          var lang = Packages.java.lang;
          var crypto = Packages.javax.crypto;
          function known(a) {
            if (a.length < 12) return false;
            function four(i) {
              return ((a[i] & 255) << 24 | (a[i + 1] & 255) << 16 | (a[i + 2] & 255) << 8 | (a[i + 3] & 255)) >>> 0;
            }
            var h = four(0);
            if (h === 0x52494646) return four(8) === 0x57454250;
            if ((h >>> 8) === 0xffd8ff) return true;
            if (h === 0x89504e47) return true;
            if ((h >>> 8) === 0x474946) return true;
            if ((h >>> 16) === 0x424d) return true;
            return false;
          }
          try {
            var out = new io.ByteArrayOutputStream();
            var buf = lang.reflect.Array.newInstance(lang.Byte.TYPE, 16384);
            var n;
            while ((n = Number(input.read(buf))) > 0) {
              if (out.size() + n > 10485760) throw Error('too_large');
              out.write(buf, 0, n);
            }
            var bytes = out.toByteArray();
            if (!bytes.length || bytes.length % 16 !== 0 || known(bytes)) {
              return new io.ByteArrayInputStream(bytes);
            }
            var cipher = crypto.Cipher.getInstance('AES/CBC/NoPadding');
            var key = new crypto.spec.SecretKeySpec(new lang.String('f5d965df75336270').getBytes('UTF-8'), 'AES');
            var iv = new crypto.spec.IvParameterSpec(new lang.String('97b60394abc2fbe1').getBytes('UTF-8'));
            cipher.init(crypto.Cipher.DECRYPT_MODE, key, iv);
            var decoded = cipher.doFinal(bytes);
            return new io.ByteArrayInputStream(known(decoded) ? decoded : bytes);
          } finally {
            try { input.close(); } catch (ec) {}
          }
        });
        _imgSuffix = String(rule);
      } catch (e) {}
    }
    return u + '@Referer=' + getBase() + '/' + _imgSuffix;
  }

  // --- Networking (no manual Accept-Encoding, always withStatusCode: true) ---
  function parseFetchResp(raw) {
    if (raw == null || raw === '' || raw === 'null') return { status: 0, body: '', emptyRaw: true };
    var s = String(raw), t = trim(s);
    if (!t || t === 'null') return { status: 0, body: '', emptyRaw: true };
    if (t.charAt(0) === '{' && t.indexOf('"statusCode"') >= 0) {
      try {
        var obj = JSON.parse(t);
        if (obj && typeof obj === 'object' && Object.prototype.hasOwnProperty.call(obj, 'statusCode')) {
          var code = (obj.statusCode != null && !isNaN(Number(obj.statusCode))) ? Number(obj.statusCode) : 200;
          return { status: code, body: String(obj.body == null ? '' : obj.body), emptyRaw: false };
        }
      } catch (e) {}
    }
    return { status: 200, body: s, emptyRaw: false };
  }

  function isBlockedHtml(body) {
    var s = String(body == null ? '' : body);
    if (!s) return false;
    if (/cf-chl-|challenges\.cloudflare|cf-browser-verification/i.test(s)) return true;
    var tm = /<title\b[^>]*>([\s\S]*?)<\/title>/i.exec(s);
    return !!(tm && /(just a moment|attention required|access denied|403 forbidden|验证码)/i.test(tm[1]));
  }

  function httpGet(pathOrUrl, timeoutMs) {
    var base = getBase();
    var url = /^https?:\/\//i.test(pathOrUrl) ? pathOrUrl : (base + pathOrUrl);
    var hd = { 'User-Agent': UA, 'Referer': base + '/', 'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8' };
    var raw;
    try {
      raw = fetch(url, { headers: hd, timeout: timeoutMs || 12000, withStatusCode: true });
    } catch (e) {
      return { ok: false, status: 0, body: '', error: '网络异常：' + String(e && e.message || e).slice(0, 60) };
    }
    var r = parseFetchResp(raw);
    if (r.emptyRaw || r.status <= 0) return { ok: false, status: r.status, body: '', error: '无响应或连接被拒 (status=' + r.status + ')' };
    if (r.status === 403 || r.status === 503) return { ok: false, status: r.status, body: r.body, error: 'HTTP ' + r.status + (isBlockedHtml(r.body) ? '（风控拦截）' : '（拒绝访问）') };
    if (r.status < 200 || r.status >= 400) return { ok: false, status: r.status, body: r.body, error: 'HTTP ' + r.status };
    if (!trim(r.body)) return { ok: false, status: r.status, body: '', error: 'HTTP ' + r.status + '（返回为空）' };
    if (isBlockedHtml(r.body)) return { ok: false, status: r.status, body: r.body, error: '触发站点验证' };
    return { ok: true, status: r.status, body: r.body, error: '' };
  }

  function httpPostJson(pathOrUrl, bodyObj, timeoutMs) {
    var base = getBase();
    var url = /^https?:\/\//i.test(pathOrUrl) ? pathOrUrl : (base + pathOrUrl);
    var hd = { 'User-Agent': UA, 'Referer': base + '/', 'Origin': base, 'Accept': 'application/json,text/plain,*/*', 'Content-Type': 'application/json' };
    var raw;
    try {
      raw = fetch(url, { method: 'POST', body: JSON.stringify(bodyObj || {}), headers: hd, timeout: timeoutMs || 12000, rejectCoding: true, withStatusCode: true });
    } catch (e) {
      return { ok: false, status: 0, data: null, error: '网络异常：' + String(e && e.message || e).slice(0, 60) };
    }
    var r = parseFetchResp(raw);
    if (r.emptyRaw || r.status <= 0) return { ok: false, status: r.status, data: null, error: '无响应 (status=' + r.status + ')' };
    if (r.status < 200 || r.status >= 400) return { ok: false, status: r.status, data: null, error: 'HTTP ' + r.status };
    try {
      var parsed = JSON.parse(r.body);
      var data = (parsed && parsed.data !== undefined) ? parsed.data : parsed;
      return { ok: true, status: r.status, data: data, error: '' };
    } catch (e2) {
      return { ok: false, status: r.status, data: null, error: '响应非 JSON' };
    }
  }

  function buildCdnHeaders(cdn, refPath) {
    var hd = { 'User-Agent': PLAY_UA, 'Referer': getBase() + (refPath || '/') };
    if (cdn && typeof cdn === 'object') {
      if (cdn.authKey && cdn.authValue) hd[String(cdn.authKey)] = String(cdn.authValue);
      if (cdn.app) hd['x-cdn-app'] = String(cdn.app);
    }
    return hd;
  }

  // --- Routing & UI Helpers ---
  function routeUrl(pageName, params, withPage) {
    var parts = [], p = params || {};
    for (var k in p) {
      if (Object.prototype.hasOwnProperty.call(p, k) && p[k] !== undefined && p[k] !== null && p[k] !== '') {
        parts.push(k + '=' + safeEnc(p[k]));
      }
    }
    if (withPage) parts.push('page=fypage');
    parts.push('rule=');
    parts.push('simple=true');
    return 'hiker://page/' + pageName + '?' + parts.join('&');
  }

  function lazyAct(action, payload) {
    var target = (action === 'playEp' || action === 'diag' || action === 'diagPlay') ? EMPTY : (EMPTY + '#noLoading#');
    return $(target).lazyRule(function (actName, jsonStr) {
      var data = {};
      try { data = JSON.parse(jsonStr || '{}'); } catch (e) {}
      return $.require('ruleRepoCore').act(actName, data);
    }, String(action), JSON.stringify(payload || {}));
  }

  function pushSection(d, title) {
    d.push({ col_type: 'blank_block' });
    d.push({ title: '▍ ' + cleanText(title), col_type: 'text_1', url: EMPTY, extra: { lineVisible: false, textColor: PRIMARY } });
  }

  function pushPill(d, title, url, active, col) {
    var ct = col || 'scroll_button', t = cleanText(title);
    if (active && (ct === 'scroll_button' || ct === 'flex_button') && t.indexOf('● ') !== 0) t = '● ' + t;
    d.push({
      title: t, url: url || EMPTY, col_type: ct,
      extra: { lineVisible: false, backgroundColor: active ? ACTIVE_BG : PILL_BG, textColor: active ? ACTIVE_TEXT : PILL_TEXT }
    });
  }

  function pushHead(d, title) {
    d.push({ title: cleanText(title), url: EMPTY, col_type: 'text_1', extra: { lineVisible: false, textColor: INK } });
  }

  function pushNote(d, text) {
    var s = cleanParagraphs(text);
    if (!s) return;
    d.push({ title: s, url: EMPTY, col_type: 'long_text', extra: { lineVisible: false, textColor: MUTED } });
  }

  // CRITICAL: Hiker 8.83 col_type:'input' MUST use $.toString!
  function pushSearchBox(d, defaultKw) {
    d.push({
      title: '搜索',
      desc: '搜索黄桃短剧、题材或关键词',
      col_type: 'input',
      extra: { defaultValue: defaultKw || '', titleVisible: true },
      url: $.toString(function () {
        var kw = String(typeof input === 'undefined' ? '' : input).replace(/^\s+|\s+$/g, '');
        if (!kw) return 'toast://请输入搜索关键词';
        return 'hiker://page/search?kw=' + encodeURIComponent(kw) + '&page=fypage&rule=&simple=true';
      })
    });
  }

  function pushError(d, msg) {
    pushHead(d, '页面加载失败');
    if (msg) pushNote(d, msg);
    pushPill(d, '重新加载', lazyAct('refresh', {}), true, 'text_center_1');
    pushPill(d, '前往设置切换域名 / 网络诊断', routeUrl('settings', {}, false), false, 'text_1');
  }

  // --- Parsers ---
  function extractImgFromBlock(html) {
    var m = /<img\b[^>]*>/gi;
    var tag;
    while ((tag = m.exec(String(html || '')))) {
      var u = attr(tag[0], 'data-src') || attr(tag[0], 'src');
      if (isUsableImg(u)) return resolveUrl(u, getBase());
    }
    return '';
  }

  function parseDramaCards(html) {
    var out = [], seen = {}, re = /<article\b[^>]*class="[^"]*drama-card[^"]*"[^>]*>([\s\S]*?)<\/article>/gi, m;
    while ((m = re.exec(String(html || '')))) {
      var block = m[1];
      var id = cap(block, /href="\/drama\/(\d+)\/"/i) || attr(cap(block, /(<a\b[^>]*data-track-item-id="[^"]*"[^>]*>)/i), 'data-track-item-id');
      if (!id || seen[id]) continue;
      var title = cleanText(
        cap(block, /<h[23][^>]*>([\s\S]*?)<\/h[23]>/i) ||
        attr(cap(block, /(<a\b[^>]*data-track-item-name="[^"]*"[^>]*>)/i), 'data-track-item-name')
      );
      if (!title || !isSafeText(title)) continue;
      var img = extractImgFromBlock(block);
      var meta = cleanText(cap(block, /class="[^"]*(?:card-meta|drama-meta|card-sub)[^"]*"[^>]*>([\s\S]*?)<\/p>/i));
      var score = cleanText(cap(block, /class="[^"]*card-score[^"]*"[^>]*>([\s\S]*?)<\/[^>]+>/i));
      var ep = cleanText(cap(block, /class="[^"]*(?:card-ep|card-status|card-badge)[^"]*"[^>]*>([\s\S]*?)<\/[^>]+>/i));
      var desc = [score, meta || ep].filter(Boolean).join(' · ').slice(0, 60);
      seen[id] = 1;
      out.push({ kind: 'drama', id: String(id), title: title, img: img, desc: desc });
    }
    return out;
  }

  function parseRankItems(html) {
    var out = [], seen = {}, src = String(html || '');
    var mainIdx = src.indexOf('<main');
    if (mainIdx >= 0) src = src.slice(mainIdx);
    var re = /<(?:article|li)\b[^>]*class="[^"]*\brank-(?:lead|runner|row)\b[^"]*"[^>]*>([\s\S]*?)<\/(?:article|li)>/gi, m;
    var rank = 0;
    while ((m = re.exec(src))) {
      var block = m[1];
      var id = cap(block, /href="\/drama\/(\d+)\/"/i);
      if (!id || seen[id]) continue;
      var title = cleanText(cap(block, /<h[23][^>]*>([\s\S]*?)<\/h[23]>/i) || attr(block, 'data-track-item-name'));
      if (!title || !isSafeText(title)) continue;
      rank++;
      seen[id] = 1;
      var no = cleanText(cap(block, /class="rank-no"[^>]*>([\s\S]*?)<\/span>/i)) || String(rank);
      var meta = cleanText(cap(block, /class="rank-(?:lead|runner|row)-meta"[^>]*>([\s\S]*?)<\/p>/i));
      out.push({ kind: 'drama', id: String(id), title: no.replace(/^0+/, '') + '. ' + title, img: extractImgFromBlock(block), desc: meta });
    }
    return out;
  }

  function parseTopicCards(html) {
    var out = [], seen = {}, src = String(html || '');
    var mainIdx = src.indexOf('<main');
    if (mainIdx >= 0) src = src.slice(mainIdx);
    var re = /<a\b[^>]*class="[^"]*topic-card[^"]*"[^>]*href="\/topic\/([^"/?#]+)\/?"[^>]*>([\s\S]*?)<\/a>/gi, m;
    while ((m = re.exec(src))) {
      var slug = m[1], block = m[2];
      if (!slug || seen[slug]) continue;
      var title = cleanText(cap(block, /<h2[^>]*>([\s\S]*?)<\/h2>/i));
      if (!title || !isSafeText(title)) continue;
      var desc = cleanText(cap(block, /<p[^>]*>([\s\S]*?)<\/p>/i));
      seen[slug] = 1;
      out.push({ slug: slug, title: title, img: extractImgFromBlock(block), desc: desc });
    }
    return out;
  }

  function parsePostCards(html) {
    var out = [], seen = {}, re = /<article\b[^>]*class="[^"]*post-card[^"]*"[^>]*>([\s\S]*?)<\/article>/gi, m;
    while ((m = re.exec(String(html || '')))) {
      var block = m[1];
      var id = cap(block, /href="\/posts\/(\d+)\/"/i);
      if (!id || seen[id]) continue;
      var title = cleanText(cap(block, /<h[23][^>]*>([\s\S]*?)<\/h[23]>/i));
      if (!title || !isSafeText(title)) continue;
      var desc = cleanText(cap(block, /<p[^>]*>([\s\S]*?)<\/p>/i)).slice(0, 60);
      seen[id] = 1;
      out.push({ kind: 'post', id: String(id), title: title, img: extractImgFromBlock(block), desc: desc });
    }
    return out;
  }

  function parseNovelCards(html) {
    var out = [], seen = {}, re = /<article\b[^>]*class="[^"]*novel-card[^"]*"[^>]*>([\s\S]*?)<\/article>/gi, m;
    while ((m = re.exec(String(html || '')))) {
      var block = m[1];
      var id = cap(block, /href="\/novel\/(\d+)\/"/i);
      if (!id || seen[id]) continue;
      var title = cleanText(cap(block, /<h[23][^>]*>([\s\S]*?)<\/h[23]>/i));
      if (!title || !isSafeText(title)) continue;
      var meta = cleanText(cap(block, /<small[^>]*>([\s\S]*?)<\/small>/i));
      var desc = cleanText(cap(block, /<p[^>]*>([\s\S]*?)<\/p>/i));
      if (!isSafeText(desc)) continue;
      seen[id] = 1;
      out.push({ kind: 'novel', id: String(id), title: title, img: extractImgFromBlock(block), desc: meta || desc.slice(0, 50) });
    }
    return out;
  }

  function parseTags(html) {
    var out = [], seen = {}, re = /<a\b[^>]*href="\/tag\/([^"/?#]+)\/?"[^>]*>([\s\S]*?)<\/a>/gi, m;
    while ((m = re.exec(String(html || '')))) {
      var slug = m[1];
      if (!slug || BLOCKED_TAG_SLUGS[slug] || seen[slug]) continue;
      var name = cleanText(m[2]).replace(/^\d+\s+/, '').replace(/\s+[\d.]+万?$/, '');
      if (!name || !isSafeText(name) || name.length > 16) continue;
      seen[slug] = 1;
      out.push({ slug: slug, name: name });
    }
    return out;
  }

  function pushCard(d, item, forceWide) {
    if (!item || !item.id || !item.title || !isSafeText(item.title)) return;
    var pic = item.img ? decryptPic(item.img) : '';
    var col = pic ? ((forceWide || !isGridMode()) ? 'movie_1_left_pic' : 'movie_2') : 'text_1';
    var pageName = item.kind === 'post' ? 'post' : (item.kind === 'novel' ? 'novel' : 'drama');
    d.push({
      title: cleanText(item.title),
      desc: cleanText(item.desc || ''),
      pic_url: pic, img: pic, col_type: col,
      url: routeUrl(pageName, { id: item.id, title: item.title }, false),
      extra: { lineVisible: !pic, pageTitle: cleanText(item.title) }
    });
  }

  function findTab(key) {
    for (var i = 0; i < HOME_TABS.length; i++) if (HOME_TABS[i].key === key) return HOME_TABS[i];
    return HOME_TABS[0];
  }

  // --- Pages ---
  function home() {
    var d = [], pg = getPageNum();
    var tabKey = safeGetMyVar(K_HOME_TAB, 'home') || 'home';
    var tab = findTab(tabKey);

    if (pg === 1) {
      try { setPageTitle(APP_NAME); } catch (e) {}
      var logo = getIcon('logo');
      if (logo) {
        d.push({
          title: APP_NAME + ' · 原站同步',
          desc: 'AI短剧 · AI漫剧 · 专题榜单 · 社区与小说 · ' + hostOf(getBase()),
          img: logo, pic_url: logo, col_type: 'icon_1_left_pic',
          extra: { lineVisible: false },
          url: routeUrl('settings', {}, false)
        });
      }
      pushSearchBox(d, '');
      var dock = [
        { title: '排行', icon: 'rank', url: lazyAct('setTab', { tab: 'rank' }) },
        { title: '专题', icon: 'topic', url: lazyAct('setTab', { tab: 'topics' }) },
        { title: '小说', icon: 'novel', url: lazyAct('setTab', { tab: 'novels' }) },
        { title: '标签', icon: 'tags', url: routeUrl('tags', {}, false) },
        { title: '我的', icon: 'fav', url: routeUrl('space', { tab: 'follow' }, false) }
      ];
      for (var di = 0; di < dock.length; di++) {
        var ic = getIcon(dock[di].icon);
        d.push({ title: dock[di].title, img: ic, pic_url: ic, col_type: ic ? 'icon_5' : 'scroll_button', url: dock[di].url });
      }
      d.push({ col_type: 'blank_block' });
      for (var ti = 0; ti < HOME_TABS.length; ti++) {
        pushPill(d, HOME_TABS[ti].title, lazyAct('setTab', { tab: HOME_TABS[ti].key }), HOME_TABS[ti].key === tab.key, 'scroll_button');
      }
      d.push({ col_type: 'blank_block' });
    }

    if (tab.key === 'rank' && pg > 1) { setResult(d); return; }
    if (tab.key === 'home' && pg > 1) { setResult(d); return; }

    var path = tab.path + (pg > 1 ? (pg + '/') : '');
    var r = httpGet(path, 12000);
    if (!r.ok) { if (pg === 1) pushError(d, r.error); setResult(d); return; }

    if (tab.key === 'home') {
      var lastHist = isRecordOn() ? readList(K_HIST)[0] : null;
      if (lastHist && isSafeText(lastHist.title)) {
        pushSection(d, '继续观看');
        pushCard(d, lastHist, true);
      }
      var list = parseDramaCards(r.body);
      if (list.length) {
        pushSection(d, '精选推荐 · ' + list.length);
        for (var i = 0; i < list.length; i++) pushCard(d, list[i], false);
      } else {
        pushNote(d, '暂无可展示的短剧');
      }
      pushPill(d, '查看今日热播榜 ›', lazyAct('setTab', { tab: 'rank' }), false, 'text_2');
      pushPill(d, '浏览全部专题 ›', lazyAct('setTab', { tab: 'topics' }), false, 'text_2');
      setResult(d);
      return;
    }

    if (tab.key === 'rank') {
      var ranks = parseRankItems(r.body);
      for (var ri = 0; ri < ranks.length; ri++) pushCard(d, ranks[ri], true);
      if (!ranks.length) pushNote(d, '暂无榜单数据');
      setResult(d);
      return;
    }

    if (tab.key === 'topics') {
      var tps = parseTopicCards(r.body);
      for (var tp = 0; tp < tps.length; tp++) {
        var pic = tps[tp].img ? decryptPic(tps[tp].img) : '';
        d.push({
          title: tps[tp].title, desc: tps[tp].desc,
          pic_url: pic, img: pic, col_type: pic ? 'movie_1_left_pic' : 'text_1',
          url: routeUrl('topic', { slug: tps[tp].slug, title: tps[tp].title }, true),
          extra: { lineVisible: !pic }
        });
      }
      if (!tps.length && pg === 1) pushNote(d, '暂无专题');
      setResult(d);
      return;
    }

    if (tab.key === 'posts') {
      var ps = parsePostCards(r.body);
      for (var pi = 0; pi < ps.length; pi++) pushCard(d, ps[pi], true);
      if (!ps.length && pg === 1) pushNote(d, '暂无社区帖子');
      setResult(d);
      return;
    }

    if (tab.key === 'novels') {
      var ns = parseNovelCards(r.body);
      for (var ni = 0; ni < ns.length; ni++) pushCard(d, ns[ni], false);
      if (!ns.length && pg === 1) pushNote(d, '暂无符合条件的小说');
      setResult(d);
      return;
    }

    var dramas = parseDramaCards(r.body);
    for (var di2 = 0; di2 < dramas.length; di2++) pushCard(d, dramas[di2], false);
    if (!dramas.length && pg === 1) pushNote(d, '本页暂无内容');
    setResult(d);
  }

  function drama() {
    var d = [], id = trim(getParamSafe('id', ''));
    if (!/^[1-9]\d*$/.test(id)) { pushError(d, '无效的短剧编号'); setResult(d); return; }
    var r = httpGet('/drama/' + id + '/', 12000);
    if (!r.ok) { pushError(d, r.error); setResult(d); return; }
    var html = r.body;
    var title = cleanText(cap(html, /<h1[^>]*>([\s\S]*?)<\/h1>/i) || getParamSafe('title', '短剧详情'));
    if (!isSafeText(title)) { pushHead(d, '该内容已按安全策略过滤'); setResult(d); return; }
    try { setPageTitle(title); } catch (e) {}

    var intro = cleanParagraphs(cap(html, /id="nineDetailIntro"[^>]*>([\s\S]*?)<\/p>/i));
    var coverRaw = extractImgFromBlock(html.split('class="detail-related')[0]);
    var coverPic = coverRaw ? decryptPic(coverRaw) : '';

    // Parse episodes (/video/<id>/ and /video/<id>/<ep>/)
    var eps = [], seenEp = {};
    var epRe = new RegExp('<a\\b[^>]*href="\\/video\\/' + id + '\\/(?:(\\d+)\\/)?"[^>]*>([\\s\\S]*?)<\\/a>', 'gi'), em;
    while ((em = epRe.exec(html))) {
      var epNo = em[1] ? parseInt(em[1], 10) : 1;
      var label = cleanText(em[2]);
      if (/立即播放|直接播放/.test(label) && seenEp[epNo]) continue;
      if (seenEp[epNo]) continue;
      seenEp[epNo] = 1;
      eps.push({ ep: epNo, title: label && !/^\d+$/.test(label) && !/立即播放|直接播放/.test(label) ? label : ('第 ' + epNo + ' 集') });
    }
    eps.sort(function (a, b) { return a.ep - b.ep; });
    if (!eps.length) eps.push({ ep: 1, title: '第 1 集' });

    var lastEp = getMapVal(K_PROGRESS, id);
    var primaryEp = lastEp || eps[0].ep;
    var storeItem = { kind: 'drama', id: id, title: title, img: coverRaw, desc: '共 ' + eps.length + ' 集' };
    if (isRecordOn()) upsertList(K_HIST, storeItem, MAX_LIST);

    var primaryAct = lazyAct('playEp', { id: id, ep: primaryEp, title: title, img: coverRaw });
    if (coverPic) {
      d.push({ title: title, desc: '共 ' + eps.length + ' 集 · 点击播放第 ' + primaryEp + ' 集', pic_url: coverPic, img: coverPic, col_type: 'movie_1_left_pic', extra: { lineVisible: false }, url: primaryAct });
    } else {
      pushHead(d, title);
    }
    if (intro) pushNote(d, intro.length > 220 ? (intro.slice(0, 220) + '…') : intro);

    var isFol = hasInList(K_FOL, 'drama', id), isFav = hasInList(K_FAV, 'drama', id), isLat = hasInList(K_LATER, 'drama', id);
    var iFol = getIcon('rank'), iFav = getIcon(isFav ? 'heartOn' : 'heartOff'), iLat = getIcon(isLat ? 'laterOn' : 'laterOff'), iWeb = getIcon('web');
    var tCol = (iFol && iFav && iLat && iWeb) ? 'icon_4' : 'text_4';
    d.push({ title: isFol ? '已追更' : '追更', img: iFol, pic_url: iFol, col_type: tCol, url: lazyAct('toggleFol', storeItem), extra: { lineVisible: false } });
    d.push({ title: isFav ? '已收藏' : '收藏', img: iFav, pic_url: iFav, col_type: tCol, url: lazyAct('toggleFav', storeItem), extra: { lineVisible: false } });
    d.push({ title: isLat ? '已稍看' : '稍看', img: iLat, pic_url: iLat, col_type: tCol, url: lazyAct('toggleLater', storeItem), extra: { lineVisible: false } });
    d.push({ title: '原站', img: iWeb, pic_url: iWeb, col_type: tCol, url: 'web://' + getBase() + '/drama/' + id + '/', extra: { lineVisible: false } });

    d.push({ col_type: 'blank_block' });
    var rev = safeGetMyVar(NS + 'epRev', '0') === '1', compact = isEpCompact();
    pushPill(d, lastEp ? ('▶ 继续播放 · 第' + lastEp + '集') : ('▶ 从第' + eps[0].ep + '集播放'), primaryAct, true, 'text_center_1');
    pushPill(d, (rev ? '⇅ 切换正序' : '⇅ 切换倒序') + ' · ' + eps.length + '集', lazyAct('toggleEpRev', {}), false, 'text_2');
    pushPill(d, compact ? '☰ 列表模式' : '⊞ 精简网格', lazyAct('toggleEpMode', {}), false, 'text_2');

    pushSection(d, '选集（点击直接播放）');
    var ordered = rev ? eps.slice().reverse() : eps;
    for (var oi = 0; oi < ordered.length; oi++) {
      var ep = ordered[oi], isCur = ep.ep === lastEp;
      var epAct = lazyAct('playEp', { id: id, ep: ep.ep, title: title, img: coverRaw });
      if (compact) pushPill(d, (isCur ? '● ' : '') + '第' + ep.ep + '集', epAct, isCur, 'text_4');
      else d.push({ title: (isCur ? '● ' : '▶ ') + ep.title, col_type: 'text_1', url: epAct, extra: { lineVisible: true, textColor: isCur ? PRIMARY : INK } });
    }

    var tags = parseTags(html.split('class="detail-related')[0]);
    if (tags.length) {
      pushSection(d, '题材标签');
      for (var ti = 0; ti < tags.length; ti++) pushPill(d, tags[ti].name, routeUrl('tag', { slug: tags[ti].slug, name: tags[ti].name }, true), false, 'flex_button');
    }

    var rel = parseDramaCards(html);
    var shownRel = 0;
    for (var ri = 0; ri < rel.length; ri++) {
      if (rel[ri].id === id) continue;
      if (!shownRel) pushSection(d, '相关推荐');
      pushCard(d, rel[ri], false);
      shownRel++;
    }
    setResult(d);
  }

  function topic() {
    var d = [], pg = getPageNum(), slug = trim(getParamSafe('slug', ''));
    if (!slug || !/^[\w-]+$/.test(slug)) { pushError(d, '无效的专题'); setResult(d); return; }
    if (pg === 1) { try { setPageTitle(getParamSafe('title', '专题')); } catch (e) {} }
    var r = httpGet('/topic/' + slug + '/' + (pg > 1 ? (pg + '/') : ''), 12000);
    if (!r.ok) { if (pg === 1) pushError(d, r.error); setResult(d); return; }
    var items = parseDramaCards(r.body);
    for (var i = 0; i < items.length; i++) pushCard(d, items[i], false);
    if (!items.length && pg === 1) pushNote(d, '专题下暂无内容');
    setResult(d);
  }

  function tags() {
    var d = [];
    try { setPageTitle('热门标签 · ' + APP_NAME); } catch (e) {}
    var r = httpGet('/tags/', 12000);
    if (!r.ok) { pushError(d, r.error); setResult(d); return; }
    var list = parseTags(r.body);
    if (!list.length) pushNote(d, '暂无标签');
    else {
      pushSection(d, '热门标签 · ' + list.length);
      for (var i = 0; i < list.length; i++) pushPill(d, list[i].name, routeUrl('tag', { slug: list[i].slug, name: list[i].name }, true), false, 'flex_button');
    }
    setResult(d);
  }

  function tag() {
    var d = [], pg = getPageNum(), slug = trim(getParamSafe('slug', '')), name = cleanText(getParamSafe('name', slug));
    if (!slug || !/^[\w%-]+$/.test(slug) || BLOCKED_TAG_SLUGS[slug] || !isSafeText(name)) {
      pushError(d, '无效或受限的标签'); setResult(d); return;
    }
    if (pg === 1) { try { setPageTitle(name + ' · ' + APP_NAME); } catch (e) {} pushHead(d, name); }
    var r = httpGet('/tag/' + slug + '/' + (pg > 1 ? (pg + '/') : ''), 12000);
    if (!r.ok) { if (pg === 1) pushError(d, r.error); setResult(d); return; }
    var items = parseDramaCards(r.body);
    for (var i = 0; i < items.length; i++) pushCard(d, items[i], false);
    if (!items.length && pg === 1) pushNote(d, '该标签下暂无内容');
    setResult(d);
  }

  function post() {
    var d = [], id = trim(getParamSafe('id', ''));
    if (!/^[1-9]\d*$/.test(id)) { pushError(d, '无效的帖子编号'); setResult(d); return; }
    var r = httpGet('/posts/' + id + '/', 12000);
    if (!r.ok) { pushError(d, r.error); setResult(d); return; }
    var art = cap(r.body, /<article\b[^>]*>([\s\S]*?)<\/article>/i) || r.body;
    var title = cleanText(cap(art, /<h1[^>]*>([\s\S]*?)<\/h1>/i) || getParamSafe('title', '社区帖子'));
    if (!isSafeText(title)) { pushHead(d, '该内容已按安全策略过滤'); setResult(d); return; }
    try { setPageTitle(title); } catch (e) {}

    pushHead(d, title);
    var bodyTxt = cleanParagraphs(art.replace(/<header[\s\S]*?<\/header>/i, ''));
    if (bodyTxt) { pushSection(d, '正文'); pushNote(d, bodyTxt); }

    var imgRe = /<img\b[^>]*>/gi, im, seen = {}, count = 0;
    while ((im = imgRe.exec(art)) && count < 20) {
      var u = attr(im[0], 'data-src') || attr(im[0], 'src');
      if (!isUsableImg(u)) continue;
      var abs = resolveUrl(u, getBase());
      if (seen[abs]) continue;
      seen[abs] = 1;
      var dec = decryptPic(abs);
      if (!dec) continue;
      if (!count) pushSection(d, '配图');
      d.push({ pic_url: dec, img: dec, col_type: 'pic_1_full', url: 'pics://' + dec, extra: { lineVisible: false } });
      count++;
    }
    pushPill(d, '在原站查看', 'web://' + getBase() + '/posts/' + id + '/', false, 'text_1');
    setResult(d);
  }

  function novel() {
    var d = [], id = trim(getParamSafe('id', ''));
    if (!/^[1-9]\d*$/.test(id)) { pushError(d, '无效的小说编号'); setResult(d); return; }
    var r = httpGet('/novel/' + id + '/', 12000);
    if (!r.ok) { pushError(d, r.error); setResult(d); return; }
    var html = r.body;
    var title = cleanText(cap(html, /<h1[^>]*>([\s\S]*?)<\/h1>/i) || getParamSafe('title', '小说详情'));
    if (!isSafeText(title)) { pushHead(d, '该内容已按安全策略过滤'); setResult(d); return; }
    try { setPageTitle(title); } catch (e) {}

    var chapters = [], seen = {};
    var re = new RegExp('<a\\b[^>]*href="\\/novel\\/' + id + '\\/(\\d+)\\/"[^>]*>([\\s\\S]*?)<\\/a>', 'gi'), m;
    while ((m = re.exec(html))) {
      var num = parseInt(m[1], 10);
      var cname = cleanText(m[2]);
      if (seen[num] || /开始阅读/.test(cname)) continue;
      seen[num] = 1;
      chapters.push({ ch: num, title: cname || ('第 ' + num + ' 章') });
    }
    chapters.sort(function (a, b) { return a.ch - b.ch; });

    var lastCh = getMapVal(K_NOVEL_PROG, id) || (chapters[0] ? chapters[0].ch : 1);
    pushHead(d, title);
    var storeItem = { kind: 'novel', id: id, title: title, img: extractImgFromBlock(html), desc: '共 ' + chapters.length + ' 章' };
    if (isRecordOn()) upsertList(K_HIST, storeItem, MAX_LIST);
    if (chapters.length) {
      pushPill(d, '▶ 继续阅读 · 第' + lastCh + '章', routeUrl('chapter', { id: id, ch: lastCh, total: chapters.length, title: title }, false), true, 'text_center_1');
      pushSection(d, '章节目录 · ' + chapters.length);
      for (var i = 0; i < chapters.length; i++) {
        var c = chapters[i];
        d.push({
          title: (c.ch === lastCh ? '● ' : '') + c.title,
          col_type: 'text_1',
          url: routeUrl('chapter', { id: id, ch: c.ch, total: chapters.length, title: title }, false),
          extra: { lineVisible: true, textColor: c.ch === lastCh ? PRIMARY : INK }
        });
      }
    } else pushNote(d, '未解析到章节目录');
    setResult(d);
  }

  function chapter() {
    var d = [], id = trim(getParamSafe('id', '')), ch = parseInt(getParamSafe('ch', '1'), 10) || 1;
    var total = parseInt(getParamSafe('total', '0'), 10) || 0;
    if (!/^[1-9]\d*$/.test(id)) { pushError(d, '无效的章节参数'); setResult(d); return; }
    var r = httpGet('/novel/' + id + '/' + ch + '/', 12000);
    if (!r.ok) { pushError(d, r.error); setResult(d); return; }
    setMapVal(K_NOVEL_PROG, id, ch);
    var html = r.body;
    var cTitle = cleanText(cap(html, /<h1[^>]*>([\s\S]*?)<\/h1>/i) || ('第 ' + ch + ' 章'));
    try { setPageTitle(cTitle); } catch (e) {}
    var bodyRaw = cap(html, /class="reader-content"[^>]*>([\s\S]*?)<\/div>/i) || cap(html, /<article\b[^>]*>([\s\S]*?)<\/article>/i);
    pushHead(d, cTitle);
    pushNote(d, bodyRaw || '正文解析失败，可在原站阅读');
    d.push({ col_type: 'blank_block' });
    if (ch > 1) pushPill(d, '← 上一章', routeUrl('chapter', { id: id, ch: ch - 1, total: total }, false), false, 'text_3');
    else pushPill(d, '已是第一章', EMPTY, false, 'text_3');
    pushPill(d, '目录', routeUrl('novel', { id: id }, false), false, 'text_3');
    if (!total || ch < total) pushPill(d, '下一章 →', routeUrl('chapter', { id: id, ch: ch + 1, total: total }, false), true, 'text_3');
    else pushPill(d, '已到末章', EMPTY, false, 'text_3');
    setResult(d);
  }

  function search() {
    var d = [], pg = getPageNum(), rawKw = '';
    try { rawKw = String((typeof MY_KEYWORD === 'undefined' ? '' : MY_KEYWORD) || getParamSafe('kw', '')); } catch (e) {}
    var kw = cleanText(safeDec(rawKw)).slice(0, 80);
    if (pg === 1) { try { setPageTitle(kw ? ('搜索 · ' + kw) : ('搜索 · ' + APP_NAME)); } catch (e2) {} pushSearchBox(d, kw); }
    if (!kw || /^\.{1,2}$/.test(kw)) {
      if (pg === 1) {
        pushSection(d, '热门搜索');
        for (var hi = 0; hi < HOT_KEYWORDS.length; hi++) pushPill(d, HOT_KEYWORDS[hi], routeUrl('search', { kw: HOT_KEYWORDS[hi] }, true), false, 'flex_button');
        var qs = readList(K_QUERIES);
        if (qs.length) {
          pushSection(d, '最近搜索');
          for (var qi = 0; qi < qs.length; qi++) if (isSafeText(qs[qi])) pushPill(d, qs[qi], routeUrl('search', { kw: qs[qi] }, true), false, 'flex_button');
        }
      }
      setResult(d); return;
    }
    if (!isSafeText(kw)) {
      if (pg === 1) { pushHead(d, '该搜索词已按安全策略过滤'); pushPill(d, '返回热门搜索', routeUrl('search', { kw: '' }, true), false, 'text_center_1'); }
      setResult(d); return;
    }
    if (pg === 1) saveQuery(kw);
    var r = httpGet('/search/?q=' + safeEnc(kw) + (pg > 1 ? ('&page=' + pg) : ''), 12000);
    if (!r.ok) { if (pg === 1) pushError(d, r.error); setResult(d); return; }
    var items = parseDramaCards(r.body);
    for (var i = 0; i < items.length; i++) pushCard(d, items[i], false);
    if (!items.length && pg === 1) pushNote(d, '未找到匹配的短剧');
    setResult(d);
  }

  function space() {
    var d = [], tab = safeGetMyVar(NS + 'spaceTab', getParamSafe('tab', 'follow')) || 'follow';
    try { setPageTitle('我的 · ' + APP_NAME); } catch (e) {}
    var fols = readList(K_FOL), favs = readList(K_FAV), laters = readList(K_LATER), hists = readList(K_HIST);
    var tabs = [
      { k: 'follow', t: '追更 ' + fols.length },
      { k: 'fav', t: '收藏 ' + favs.length },
      { k: 'later', t: '稍看 ' + laters.length },
      { k: 'hist', t: '历史 ' + hists.length }
    ];
    for (var i = 0; i < tabs.length; i++) pushPill(d, tabs[i].t, lazyAct('setSpaceTab', { tab: tabs[i].k }), tab === tabs[i].k, 'flex_button');
    pushPill(d, '设置与诊断', routeUrl('settings', {}, false), false, 'text_1');
    if (tab === 'hist') {
      var qs = readList(K_QUERIES);
      if (qs.length) {
        pushSection(d, '最近搜索');
        for (var qi = 0; qi < qs.length; qi++) pushPill(d, qs[qi], routeUrl('search', { kw: qs[qi] }, true), false, 'flex_button');
      }
      pushPill(d, '清空观看历史', lazyAct('clear', { key: 'hist' }), false, 'text_2');
      pushPill(d, '清空搜索记录', lazyAct('clear', { key: 'queries' }), false, 'text_2');
    } else if (tab === 'later' && laters.length) {
      pushPill(d, '清空稍看列表', lazyAct('clear', { key: 'later' }), false, 'text_center_1');
    }
    var list = tab === 'follow' ? fols : (tab === 'fav' ? favs : (tab === 'later' ? laters : hists));
    if (!list.length) pushNote(d, '暂无内容');
    else for (var li = 0; li < list.length; li++) pushCard(d, list[li], false);
    setResult(d);
  }

  function settings() {
    var d = [], base = getBase();
    try { setPageTitle('设置与诊断 · ' + APP_NAME); } catch (e) {}
    pushSection(d, '站点域名');
    d.push({
      title: '保存', desc: '当前生效：' + base + '（支持自定义 HTTPS 域名）',
      col_type: 'input', extra: { defaultValue: base, titleVisible: true },
      url: $.toString(function () { return $.require('ruleRepoCore').setDomain(typeof input === 'undefined' ? '' : input); })
    });
    pushPill(d, '恢复默认域名 (' + hostOf(DEFAULT_BASE) + ')', lazyAct('resetDomain', {}), false, 'text_1');
    pushPill(d, '官方地址页', 'web://' + DEFAULT_BASE + '/go-home/', false, 'text_1');

    pushSection(d, '网络与播放诊断');
    pushPill(d, '站点连通性诊断', lazyAct('diag', {}), true, 'text_center_1');
    pushPill(d, '原生播放链路诊断', lazyAct('diagPlay', {}), false, 'text_1');

    pushSection(d, '显示与隐私');
    pushPill(d, '列表样式 · ' + (isGridMode() ? '双列封面' : '左图列表'), lazyAct('toggleLayout', {}), false, 'text_1');
    pushPill(d, '默认选集模式 · ' + (isEpCompact() ? '精简网格' : '列表模式'), lazyAct('toggleEpMode', {}), false, 'text_1');
    pushPill(d, '记录浏览与搜索 · ' + (isRecordOn() ? '开启' : '暂停'), lazyAct('toggleRecord', {}), false, 'text_1');
    pushPill(d, '清空观看历史', lazyAct('clear', { key: 'hist' }), false, 'text_2');
    pushPill(d, '清空搜索记录', lazyAct('clear', { key: 'queries' }), false, 'text_2');

    pushSection(d, '版本信息');
    pushNote(d, APP_NAME + ' · ' + VERSION + ' (Build ' + BUILD + ')');
    setResult(d);
  }

  // --- Playback & Diagnostics ---
  function playEp(payload) {
    var id = trim(payload && payload.id);
    var ep = parseInt(payload && payload.ep || 1, 10) || 1;
    if (!/^[1-9]\d*$/.test(id)) return 'toast://播放参数无效';
    var endpoint = ep > 1 ? ('/api/videos/' + id + '/episodes/' + ep + '/playback') : ('/api/videos/' + id + '/playback');
    var r = httpPostJson(endpoint, {}, 12000);
    if ((!r.ok || !r.data) && ep === 1) r = httpPostJson('/api/videos/' + id + '/episodes/1/playback', {}, 12000);
    if (!r.ok || !r.data) return 'toast://播放失败[api]：' + (r.error || '无返回');
    var streams = r.data.streams || {}, urls = [], names = [], hdList = [];
    var hd = buildCdnHeaders(r.data.cdn, '/video/' + id + '/');
    if (streams.main && /^https?:\/\//i.test(streams.main)) { urls.push(streams.main + '#isVideo=true#'); names.push('高清主线'); hdList.push(hd); }
    if (streams.hevc && /^https?:\/\//i.test(streams.hevc)) { urls.push(streams.hevc + '#isVideo=true#'); names.push('HEVC'); hdList.push(hd); }
    if (!urls.length && streams.preview && /^https?:\/\//i.test(streams.preview)) { urls.push(streams.preview + '#isVideo=true#'); names.push('预览流'); hdList.push(hd); }
    if (!urls.length) return 'toast://播放失败[streams]：未获取到有效播放地址';
    setMapVal(K_PROGRESS, id, ep);
    if (isRecordOn() && payload.title) {
      upsertList(K_HIST, { kind: 'drama', id: id, title: cleanText(payload.title), img: payload.img || '', desc: '看到第' + ep + '集' }, MAX_LIST);
    }
    return JSON.stringify({ urls: urls, names: names, headers: hdList });
  }

  function diagnose() {
    var t0 = Date.now(), r = httpGet('/ai-duanju/', 9000), ms = Date.now() - t0;
    if (!r.ok) return { ok: false, message: '连接失败 (' + ms + 'ms)：' + r.error };
    var cnt = parseDramaCards(r.body).length;
    return { ok: cnt > 0, message: '正常 · ' + hostOf(getBase()) + ' (' + ms + 'ms, HTTP ' + r.status + ', 卡片=' + cnt + ')' };
  }

  function diagPlay() {
    var hr = httpGet('/ai-duanju/', 9000);
    var list = hr.ok ? parseDramaCards(hr.body) : [];
    if (!list.length) return { ok: false, message: '播放诊断失败[列表]：无样本' };
    var pb = httpPostJson('/api/videos/' + list[0].id + '/episodes/1/playback', {}, 9000);
    if (!pb.ok || !pb.data || !pb.data.streams || !pb.data.streams.main) {
      return { ok: false, message: '播放诊断失败[接口]：' + (pb.error || '无流地址') };
    }
    var hd = buildCdnHeaders(pb.data.cdn, '/video/' + list[0].id + '/');
    try {
      var mr = parseFetchResp(fetch(pb.data.streams.main, { headers: hd, timeout: 9000, withStatusCode: true }));
      var ok = mr.status >= 200 && mr.status < 300 && /^#EXTM3U/.test(trim(mr.body));
      return { ok: ok, message: '样本 #' + list[0].id + ' · HTTP ' + mr.status + (ok ? ' · m3u8 正常' : ' · 非标准清单') };
    } catch (e) {
      return { ok: false, message: '播放诊断失败[m3u8]：' + String(e && e.message || e).slice(0, 50) };
    }
  }

  function setDomain(raw) {
    var norm = normalizeOrigin(raw);
    if (!norm) return 'toast://请输入有效的 HTTPS 域名';
    safeSetItem(K_BASE, norm);
    try { refreshPage(true); } catch (e) {}
    return 'toast://域名已保存：' + hostOf(norm);
  }

  function act(name, data) {
    var p = data || {};
    if (name === 'playEp') return playEp(p);
    if (name === 'setTab') { safePutMyVar(K_HOME_TAB, p.tab || 'home'); try { refreshPage(true); } catch (e) {} return EMPTY; }
    if (name === 'setSpaceTab') { safePutMyVar(NS + 'spaceTab', p.tab || 'follow'); try { refreshPage(true); } catch (e2) {} return EMPTY; }
    if (name === 'toggleEpRev') { safePutMyVar(NS + 'epRev', safeGetMyVar(NS + 'epRev', '0') === '1' ? '0' : '1'); try { refreshPage(false); } catch (e3) {} return EMPTY; }
    if (name === 'toggleEpMode') { safeSetItem(K_EP_MODE, isEpCompact() ? 'full' : 'grid'); try { refreshPage(false); } catch (e4) {} return 'toast://已切换选集显示模式'; }
    if (name === 'toggleFol') { var af = toggleList(K_FOL, p); try { refreshPage(false); } catch (e5) {} return 'toast://' + (af ? '已追更' : '已取消追更'); }
    if (name === 'toggleFav') { var av = toggleList(K_FAV, p); try { refreshPage(false); } catch (e6) {} return 'toast://' + (av ? '已收藏' : '已取消收藏'); }
    if (name === 'toggleLater') { var al = toggleList(K_LATER, p); try { refreshPage(false); } catch (e7) {} return 'toast://' + (al ? '已加入稍看' : '已移出稍看'); }
    if (name === 'toggleLayout') { safeSetItem(K_LAYOUT, isGridMode() ? 'list' : 'grid'); try { refreshPage(false); } catch (e8) {} return 'toast://已切换为' + (isGridMode() ? '双列封面' : '左图列表'); }
    if (name === 'toggleRecord') { safeSetItem(K_RECORD, isRecordOn() ? '0' : '1'); try { refreshPage(false); } catch (e9) {} return 'toast://浏览与搜索记录已' + (isRecordOn() ? '开启' : '暂停'); }
    if (name === 'resetDomain') return setDomain(DEFAULT_BASE);
    if (name === 'diag') return 'toast://' + diagnose().message;
    if (name === 'diagPlay') return 'toast://' + diagPlay().message;
    if (name === 'clear') {
      var ck = p.key;
      if (ck !== 'hist' && ck !== 'later' && ck !== 'queries') return EMPTY;
      var confirmKey = NS + 'confirm.' + ck;
      if (Number(safeGetMyVar(confirmKey, '0')) < Date.now()) {
        safePutMyVar(confirmKey, String(Date.now() + 5000));
        return 'toast://5 秒内再次点击确认清空';
      }
      safeClearMyVar(confirmKey); safeSetItem(NS + ck, '[]');
      try { refreshPage(false); } catch (e10) {}
      return 'toast://已清空';
    }
    if (name === 'refresh') { try { refreshPage(true); } catch (e11) {} return EMPTY; }
    return EMPTY;
  }

  return {
    VERSION: VERSION, BUILD: BUILD, HOME_TABS: HOME_TABS,
    home: home, drama: drama, topic: topic, tags: tags, tag: tag, post: post, novel: novel, chapter: chapter, search: search, space: space, settings: settings,
    act: act, setDomain: setDomain, decryptPic: decryptPic,
    parseDramaCards: parseDramaCards, parseRankItems: parseRankItems, parseTopicCards: parseTopicCards, parsePostCards: parsePostCards, parseNovelCards: parseNovelCards, parseTags: parseTags,
    parseFetchResp: parseFetchResp, buildCdnHeaders: buildCdnHeaders, diagnose: diagnose, diagPlay: diagPlay, isSafeText: isSafeText
  };
})();
