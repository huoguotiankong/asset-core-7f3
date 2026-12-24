/* Tiankong 磁力君.简 V2.0.0-test.2 (Build 2026122401) — Hybrid Local-First Runtime */
var MagnetJun = (function(){
  var VERSION = "2.0.0-test.2";
  var BUILD = 2026122401;
  var DIR = "hiker://files/tiankong/MagnetJun";
  var RULE_NAME = "磁力君.简";
  var ICON_B64 = {"logo":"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","mode":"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","sources":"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","fav":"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","meta":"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","settings":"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","history":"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","search":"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"};

  var BRAND = '#4F46E5';
  var BRAND_LIGHT = '#EEF2FF';
  var CYAN = '#0891B2';
  var IDLE = '#0A777785';

  var SOURCE_STATE_KEY = 'magnetjun_source_state_v1';
  var CUSTOM_RULES_KEY = 'magnetjun_custom_rules_v2';
  var CUSTOM_RULES_PATH = DIR + '/custom-rules.json';
  var SOURCE_ORDER_KEY = 'magnetjun_source_order_v2';
  var CUSTOM_CATS_KEY = 'magnetjun_categories_v2';
  var SOURCE_CATS_KEY = 'magnetjun_source_cats_v2';
  var SOURCE_FILTER_KEY = 'magnetjun_sources_filter_v2';
  var MODE_KEY = 'magnetjun_open_mode_v1';
  var HISTORY_KEY = 'magnetjun_search_history_v1';
  var SEARCH_SCOPE_KEY = 'magnetjun_scope_v2';
  var SORT_KEY = 'magnetjun_sort_v2';
  var FILTER_PRECISE_KEY = 'magnetjun_search_mode_v1';
  var FILTER_SIZE_KEY = 'magnetjun_filter_size_v2';
  var FILTER_HQ_KEY = 'magnetjun_filter_hq_v2';
  var TIMEOUT_KEY = 'magnetjun_timeout_ms_v2';
  var TRACKER_KEY = 'magnetjun_trackers_v2';
  var FAV_KEY = 'magnetjun_favorites_v2';
  var LEGACY_OPT_KEY = 'magnetjun_use_legacy_v2';
  var LEGACY_CONFIG = 'hiker://files/rules/LoyDgIk/ciliSimpleRules.json';
  var CACHE_PATH = DIR + '/search-cache.json';
  var CACHE_TTL_MS = 5 * 60 * 1000;
  var CACHE_MAX_ENTRIES = 8;

  var UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
  var FAST_TRACKERS = [
    'udp://tracker.opentrackr.org:1337/announce',
    'udp://open.stealth.si:80/announce',
    'udp://tracker.torrent.eu.org:451/announce',
    'udp://exodus.desync.com:6969/announce',
    'udp://open.demonii.com:1337/announce'
  ];

  var _iconCache = {};
  var _memCache = null;

  /* ---------------- Local PNG Icon Cache ---------------- */
  function localIcon(name){
    name = String(name || 'logo');
    if(_iconCache[name]) return _iconCache[name];
    var b64 = ICON_B64[name] || ICON_B64.logo;
    var hikerPath = DIR + '/icons/' + name + '.png';
    try{
      if(typeof getPath === 'function' && typeof Packages !== 'undefined' && Packages.java && Packages.android){
        var realPath = String(getPath(hikerPath) || '').replace(/^file:\/\//i, '');
        if(realPath){
          var f = new Packages.java.io.File(realPath);
          if(!f.exists() || Number(f.length()) < 100){
            var parent = f.getParentFile();
            if(parent && !parent.exists()) parent.mkdirs();
            var bytes = Packages.android.util.Base64.decode(b64, 0);
            var fos = new Packages.java.io.FileOutputStream(f);
            try{ fos.write(bytes); fos.flush(); }finally{ try{ fos.close(); }catch(_c){} }
          }
          if(f.exists() && Number(f.length()) >= 100){
            _iconCache[name] = 'file://' + realPath;
            return _iconCache[name];
          }
        }
      }
    }catch(e){}
    _iconCache[name] = 'data:image/png;base64,' + b64;
    return _iconCache[name];
  }

  /* ---------------- Core Helpers (Pure ES5, Rhino-safe) ---------------- */
  function s(v){ return v === undefined || v === null ? '' : String(v); }
  function trim(v){ return s(v).replace(/^\s+|\s+$/g, ''); }
  function isArr(v){ return Object.prototype.toString.call(v) === '[object Array]'; }
  function enc(v){ return encodeURIComponent(s(v)); }
  function dec(v){ try{ return decodeURIComponent(s(v)); }catch(e){ return s(v); } }
  function gi(k, d){ try{ var x = getItem(k, d == null ? '' : String(d)); return x == null ? (d == null ? '' : String(d)) : String(x); }catch(e){ return d == null ? '' : String(d); } }
  function si(k, v){ try{ setItem(k, String(v == null ? '' : v)); }catch(e){} }
  function ci(k){ try{ clearItem(k); }catch(e){} }
  function rj(k, def){ try{ var x = JSON.parse(gi(k, '')); return x == null ? def : x; }catch(e){ return def; } }
  function wj(k, v){ si(k, JSON.stringify(v)); }
  function parseJson(txt, def){ try{ var x = JSON.parse(String(txt || '')); return x == null ? def : x; }catch(e){ return def; } }
  function setTitle(t){ try{ if(t) setPageTitle(s(t)); }catch(e){} }
  function toastMsg(m){ try{ if(typeof toast === 'function') toast(s(m)); }catch(e){} }
  function safeRefresh(soft){ try{ refreshPage(soft === undefined ? false : soft); }catch(e){ try{ refreshPage(); }catch(e2){} } }

  function route(page, params){
    var u = 'hiker://page/' + page + '?rule=&simple=true';
    if(params){
      for(var k in params){
        if(Object.prototype.hasOwnProperty.call(params, k) && params[k] !== undefined && params[k] !== null && s(params[k]) !== ''){
          u += '&' + enc(k) + '=' + enc(params[k]);
        }
      }
    }
    return u;
  }

  function param(name, dflt){
    var v = '';
    try{ v = s(getParam(name, '')); }catch(e){}
    if(v){
      if(/%[0-9A-Fa-f]{2}/.test(v)) v = dec(v.replace(/\+/g, ' '));
      return v;
    }
    try{
      if(typeof MY_PARAMS === 'object' && MY_PARAMS && MY_PARAMS[name] !== undefined && MY_PARAMS[name] !== null && s(MY_PARAMS[name]) !== ''){
        var mv = s(MY_PARAMS[name]);
        return /%[0-9A-Fa-f]{2}/.test(mv) ? dec(mv) : mv;
      }
    }catch(e2){}
    return dflt === undefined ? '' : s(dflt);
  }

  function pageNo(){
    var n = 1;
    try{ if(typeof MY_PAGE !== 'undefined' && MY_PAGE !== null && MY_PAGE !== ''){ var p = parseInt(MY_PAGE, 10); if(!isNaN(p) && p > 0) n = p; } }catch(e){}
    if(n === 1){
      try{ var p2 = s(getParam('page', '')); if(/^\d+$/.test(p2) && parseInt(p2, 10) > 0) n = parseInt(p2, 10); }catch(e2){}
    }
    return n;
  }

  /* ---------------- Text / Entity / Size / Date / Hash Helpers ---------------- */
  var ENTITY_MAP = {
    amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
    mdash: '-', ndash: '-', hellip: '...', times: 'x'
  };
  function decodeEntities(str){
    str = s(str);
    if(str.indexOf('&') < 0) return str;
    return str.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, function(m, code){
      if(code.charAt(0) === '#'){
        var cp = (code.charAt(1) === 'x' || code.charAt(1) === 'X')
          ? parseInt(code.slice(2), 16)
          : parseInt(code.slice(1), 10);
        if(!isNaN(cp) && cp > 0 && cp <= 0x10FFFF){
          if(cp <= 0xFFFF) return String.fromCharCode(cp);
          cp -= 0x10000;
          return String.fromCharCode(0xD800 + (cp >> 10), 0xDC00 + (cp & 0x3FF));
        }
        return m;
      }
      var low = code.toLowerCase();
      return ENTITY_MAP[low] !== undefined ? ENTITY_MAP[low] : m;
    });
  }

  function stripCdata(str){
    str = s(str);
    var m = /^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/i.exec(str);
    return m ? m[1] : str;
  }

  function stripHtml(str){
    return trim(decodeEntities(stripCdata(str).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')));
  }

  function cleanTitle(str){
    return stripHtml(str).replace(/[\u201c\u201d]{2}/g, '').replace(/\s+/g, ' ');
  }

  function base32ToHex(str){
    var alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
    var t = trim(str).toUpperCase().replace(/=+$/g, '');
    if(t.length !== 32) return '';
    var bits = '';
    for(var i = 0; i < t.length; i++){
      var idx = alpha.indexOf(t.charAt(i));
      if(idx < 0) return '';
      bits += ('00000' + idx.toString(2)).slice(-5);
    }
    var out = '';
    for(var j = 0; j + 8 <= bits.length; j += 8){
      out += ('0' + parseInt(bits.slice(j, j + 8), 2).toString(16)).slice(-2);
    }
    return out.length === 40 ? out.toLowerCase() : '';
  }

  function normalizeHash(raw){
    var t = trim(raw);
    if(!t) return '';
    t = decodeEntities(t);
    var m = /btih:([A-Za-z0-9]+)/i.exec(t);
    var cand = m ? m[1] : t;
    if(/^[0-9a-f]{40}$/i.test(cand)) return cand.toLowerCase();
    if(/^[A-Za-z2-7]{32}$/.test(cand)) return base32ToHex(cand);
    var mh = /([0-9a-f]{40})/i.exec(cand);
    return mh ? mh[1].toLowerCase() : '';
  }

  function isTrackersOn(){ return gi(TRACKER_KEY, '0') === '1'; }
  function buildMagnet(hash, title, forceTrackers){
    var h = normalizeHash(hash);
    if(!h) return '';
    var u = 'magnet:?xt=urn:btih:' + h;
    var dn = trim(title);
    if(dn) u += '&dn=' + encodeURIComponent(dn.slice(0, 120));
    if(forceTrackers || isTrackersOn()){
      for(var i = 0; i < FAST_TRACKERS.length; i++){
        u += '&tr=' + encodeURIComponent(FAST_TRACKERS[i]);
      }
    }
    return u;
  }

  function parseSizeToBytes(str){
    var t = decodeEntities(s(str)).replace(/\u00a0/g, ' ').replace(/,/g, '');
    var m = /([0-9]+(?:\.[0-9]+)?)\s*(TiB|TB|GiB|GB|MiB|MB|KiB|KB|Bytes|B)\b/i.exec(t);
    if(!m) return 0;
    var n = parseFloat(m[1]);
    if(isNaN(n) || n <= 0) return 0;
    var u = m[2].toUpperCase();
    var mult = 1;
    if(u === 'KIB' || u === 'KB') mult = 1024;
    else if(u === 'MIB' || u === 'MB') mult = 1024 * 1024;
    else if(u === 'GIB' || u === 'GB') mult = 1024 * 1024 * 1024;
    else if(u === 'TIB' || u === 'TB') mult = 1024 * 1024 * 1024 * 1024;
    return Math.round(n * mult);
  }

  function formatBytes(n){
    n = Number(n || 0);
    if(!isFinite(n) || n <= 0) return '';
    var units = ['B', 'KB', 'MB', 'GB', 'TB'], i = 0;
    while(n >= 1024 && i < units.length - 1){ n /= 1024; i++; }
    return (n >= 100 ? n.toFixed(0) : (n >= 10 ? n.toFixed(1) : n.toFixed(2))) + ' ' + units[i];
  }

  function pad2(n){ return (n < 10 ? '0' : '') + n; }
  function fmtDateObj(d){
    if(!d || isNaN(d.getTime())) return '';
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function parseDateInfo(val){
    if(val === undefined || val === null || val === '') return { text: '', ts: 0 };
    if(typeof val === 'number' || /^\d{9,13}$/.test(trim(val))){
      var num = Number(val);
      if(num > 0 && num < 1000000000000) num *= 1000;
      var d0 = new Date(num);
      return isNaN(d0.getTime()) ? { text: '', ts: 0 } : { text: fmtDateObj(d0), ts: d0.getTime() };
    }
    var t = trim(stripHtml(val));
    if(!t) return { text: '', ts: 0 };
    var ym = /(\d{4})-(\d{1,2})-(\d{1,2})/.exec(t);
    if(ym){
      var d1 = new Date(parseInt(ym[1], 10), parseInt(ym[2], 10) - 1, parseInt(ym[3], 10));
      return { text: ym[1] + '-' + pad2(parseInt(ym[2], 10)) + '-' + pad2(parseInt(ym[3], 10)), ts: d1.getTime() };
    }
    // RFC2822 e.g. "Tue,28 Jul 2026 12:31:31 -0000" (note missing space after comma on BT4G)
    var norm = t.replace(/,(\S)/, ', $1');
    var parsed = Date.parse(norm);
    if(!isNaN(parsed) && parsed > 0){
      return { text: fmtDateObj(new Date(parsed)), ts: parsed };
    }
    // Relative Chinese date e.g. "5 年 前找到"
    var rel = /(\d+)\s*(年|个月|月|周|天|小时|分钟)\s*前/.exec(t);
    if(rel){
      var amt = parseInt(rel[1], 10), unit = rel[2], days = 1;
      if(unit === '年') days = 365;
      else if(unit === '个月' || unit === '月') days = 30;
      else if(unit === '周') days = 7;
      else if(unit === '天') days = 1;
      else days = 0.04;
      var est = Date.now() - amt * days * 86400000;
      return { text: amt + unit + '前', ts: Math.max(0, Math.round(est)) };
    }
    return { text: t.slice(0, 12), ts: 0 };
  }

  function tagXml(block, tag){
    var open = '<' + tag, close = '</' + tag + '>';
    var idx = block.indexOf(open);
    while(idx >= 0){
      var ch = block.charAt(idx + open.length);
      if(ch === '>' || ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r'){
        var gt = block.indexOf('>', idx);
        if(gt < 0) return '';
        var end = block.indexOf(close, gt + 1);
        if(end < 0) return '';
        return block.slice(gt + 1, end);
      }
      idx = block.indexOf(open, idx + 1);
    }
    return '';
  }

  function isSpamTitle(title){
    var t = s(title);
    return /(赌博|博彩|乐鱼|开云|星空体育|首存送|注册送|买球|棋牌|福利站|裸聊|1024最新地址|草榴最新)/i.test(t);
  }

  function hasCjk(str){ return /[\u4e00-\u9fff]/.test(s(str)); }

  function detectBadges(title){
    var t = s(title);
    var tags = [];
    if(/\b(2160p|4k|uhd)\b/i.test(t)) tags.push('4K');
    else if(/\b1080p\b/i.test(t) || /fhd/i.test(t)) tags.push('1080P');
    else if(/\b720p\b/i.test(t)) tags.push('720P');
    if(/(中字|中文字幕|简繁|双语|简体|繁体|chi|chs|cht|[-_\s]c\b)/i.test(t)) tags.push('中字');
    else if(/(无码|uncensored|破解|流出)/i.test(t)) tags.push('无码');
    if(!tags.length) return '';
    return tags.slice(0, 2);
  }

  function isHqOrSub(title){
    return /(2160p|4k|uhd|1080p|fhd|中字|中文字幕|简繁|双语|简体|繁体|chs|cht|[-_\s]c\b|无码|uncensored)/i.test(s(title));
  }

  function preciseMatch(title, kw){
    var t = s(title).toLowerCase(), q = trim(kw).toLowerCase();
    if(!q) return true;
    var parts = q.split(/[\s._\-]+/);
    for(var i = 0; i < parts.length; i++){
      if(parts[i] && t.indexOf(parts[i]) < 0) return false;
    }
    return true;
  }

  /* ---------------- HTTP Transport ---------------- */
  function getTimeoutMs(){
    var v = parseInt(gi(TIMEOUT_KEY, '6500'), 10);
    if(v !== 4500 && v !== 6500 && v !== 10000) v = 6500;
    return v;
  }

  function httpFetch(url, opts){
    opts = opts || {};
    var timeout = opts.timeout || getTimeoutMs();
    var headers = {
      'User-Agent': UA,
      'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8'
    };
    if(opts.headers){
      for(var k in opts.headers){
        if(Object.prototype.hasOwnProperty.call(opts.headers, k)) headers[k] = opts.headers[k];
      }
    }
    var reqOpts = { headers: headers, timeout: timeout };
    if(opts.method) reqOpts.method = opts.method;
    if(opts.body !== undefined) reqOpts.body = opts.body;
    var text = '';
    try{
      if(typeof fetch === 'function') text = String(fetch(url, reqOpts) || '');
      else if(typeof request === 'function') text = String(request(url, reqOpts) || '');
    }catch(e){
      var msg = s(e && e.message || e);
      if(/timeout|timed out/i.test(msg)) throw new Error('请求超时');
      throw new Error(msg || '网络异常');
    }
    if(!text) throw new Error('空响应或超时');
    if(/just a moment|cf-challenge|verify you are human|attention required/i.test(text.slice(0, 1500))){
      throw new Error('被风控拦截');
    }
    return text;
  }

  /* ---------------- 11 Live-Verified Direct-Magnet Parsers ---------------- */
  function makeItem(o){
    var hash = normalizeHash(o.hash || o.magnet || '');
    var title = cleanTitle(o.title || '未命名资源');
    if(!hash) return null;
    var magnet = (o.magnet && s(o.magnet).indexOf('magnet:?') === 0 && !isTrackersOn())
      ? decodeEntities(o.magnet)
      : buildMagnet(hash, title, false);
    if(!magnet) magnet = buildMagnet(hash, title, false);
    var di = parseDateInfo(o.date || '');
    var bytes = Number(o.bytes || 0);
    if(!isFinite(bytes) || bytes < 0) bytes = 0;
    return {
      hash: hash,
      title: title || ('BTIH ' + hash.slice(0, 12)),
      magnet: magnet,
      rawUrl: magnet,
      bytes: bytes,
      sizeText: bytes > 0 ? formatBytes(bytes) : trim(o.sizeText || ''),
      seeders: (o.seeders !== undefined && o.seeders !== null && Number(o.seeders) >= 0) ? Math.floor(Number(o.seeders)) : -1,
      peers: (o.peers !== undefined && o.peers !== null && Number(o.peers) >= 0) ? Math.floor(Number(o.peers)) : -1,
      hot: (o.hot !== undefined && o.hot !== null && Number(o.hot) > 0) ? Math.floor(Number(o.hot)) : 0,
      files: (o.files !== undefined && o.files !== null && Number(o.files) > 0) ? Math.floor(Number(o.files)) : 0,
      date: di.text,
      dateTs: di.ts,
      category: trim(o.category || ''),
      source: s(o.source || ''),
      sources: o.source ? [s(o.source)] : []
    };
  }

  function parseKnaben(text){
    var obj = parseJson(text, null);
    if(!obj || !isArr(obj.hits)) throw new Error('返回格式异常');
    var out = [];
    for(var i = 0; i < obj.hits.length; i++){
      var h = obj.hits[i] || {};
      var it = makeItem({
        hash: h.hash || h.magnetUrl,
        magnet: h.magnetUrl || '',
        title: h.title,
        bytes: h.bytes,
        seeders: h.seeders,
        peers: h.peers,
        date: h.date || h.lastSeen || '',
        category: h.category || h.cachedOrigin || '',
        source: 'Knaben'
      });
      if(it) out.push(it);
    }
    return out;
  }

  function parseBT4GRss(text){
    if(text.indexOf('<item>') < 0 && text.indexOf('<item ') < 0){
      if(text.indexOf('<rss') >= 0 || text.indexOf('<channel') >= 0) return [];
      throw new Error('RSS 返回异常');
    }
    var out = [], pos = 0, limit = 40;
    while(out.length < limit){
      var start = text.indexOf('<item', pos);
      if(start < 0) break;
      var end = text.indexOf('</item>', start);
      if(end < 0) break;
      var block = text.slice(start, end + 7);
      pos = end + 7;
      var title = tagXml(block, 'title');
      var link = decodeEntities(stripCdata(tagXml(block, 'link')));
      var pubDate = tagXml(block, 'pubDate');
      var descRaw = stripCdata(tagXml(block, 'description'));
      var descParts = descRaw.split(/<br\s*\/?>/i);
      var sizeText = descParts.length >= 2 ? stripHtml(descParts[1]) : '';
      var cat = descParts.length >= 3 ? stripHtml(descParts[2]) : '';
      var descHash = descParts.length >= 4 ? stripHtml(descParts[3]) : '';
      var it = makeItem({
        hash: descHash || link,
        magnet: link.indexOf('magnet:?') === 0 ? link : '',
        title: title,
        bytes: parseSizeToBytes(sizeText || descRaw),
        sizeText: sizeText,
        date: pubDate,
        category: cat,
        source: 'BT4G'
      });
      if(it) out.push(it);
    }
    return out;
  }

  function parseApiBay(text, page){
    var arr = parseJson(text, null);
    if(!isArr(arr)) throw new Error('返回格式异常');
    if(arr.length === 1 && s(arr[0] && arr[0].name).indexOf('No results') >= 0) return [];
    var all = [];
    for(var i = 0; i < arr.length; i++){
      var h = arr[i] || {};
      var ih = trim(h.info_hash);
      if(!ih || /^0+$/.test(ih)) continue;
      var it = makeItem({
        hash: ih,
        title: h.name,
        bytes: Number(h.size || 0),
        seeders: Number(h.seeders || 0),
        peers: Number(h.leechers || 0),
        date: h.added ? Number(h.added) : '',
        source: 'PirateBay'
      });
      if(it) all.push(it);
    }
    all.sort(function(a, b){ return (b.seeders - a.seeders) || (b.bytes - a.bytes); });
    var size = 25, start = (Math.max(1, page || 1) - 1) * size;
    return all.slice(start, start + size);
  }

  function parseYTS(text){
    var obj = parseJson(text, null);
    if(!obj || obj.status !== 'ok') throw new Error('返回格式异常');
    var movies = (obj.data && isArr(obj.data.movies)) ? obj.data.movies : [];
    var out = [];
    for(var i = 0; i < movies.length; i++){
      var m = movies[i] || {};
      var torrents = isArr(m.torrents) ? m.torrents : [];
      var baseTitle = trim(m.title_long || m.title || '');
      for(var j = 0; j < torrents.length; j++){
        var t = torrents[j] || {};
        if(!t.hash) continue;
        var specs = [];
        if(t.quality) specs.push(t.quality);
        if(t.type) specs.push(String(t.type).toUpperCase());
        if(t.video_codec) specs.push(t.video_codec);
        var it = makeItem({
          hash: t.hash,
          title: baseTitle + (specs.length ? (' [' + specs.join(' ') + ']') : ''),
          bytes: Number(t.size_bytes || 0) || parseSizeToBytes(t.size || ''),
          sizeText: t.size || '',
          seeders: Number(t.seeds || 0),
          peers: Number(t.peers || 0),
          date: t.date_uploaded || t.date_uploaded_unix || '',
          category: (isArr(m.genres) && m.genres.length) ? m.genres[0] : 'Movie',
          source: 'YTS'
        });
        if(it) out.push(it);
      }
    }
    return out;
  }

  function parseCiLiDuo(text){
    if(text.indexOf('ssbox') < 0){
      if(/没有找到|无相关|0\s*条/i.test(text)) return [];
      return [];
    }
    var out = [], pos = 0, limit = 40;
    while(out.length < limit){
      var start = text.indexOf('class="ssbox"', pos);
      if(start < 0) start = text.indexOf("class='ssbox'", pos);
      if(start < 0) break;
      var next = text.indexOf('class="ssbox"', start + 13);
      if(next < 0) next = text.indexOf("class='ssbox'", start + 13);
      var block = next > 0 ? text.slice(start, next) : text.slice(start, start + 3000);
      pos = next > 0 ? next : text.length;
      var mm = /magnet:\?xt=urn:btih:[A-Za-z0-9]{32,40}[^"'<\s]*/i.exec(block);
      var hm = /\/doc\/([0-9a-f]{40})/i.exec(block);
      var hash = mm ? normalizeHash(mm[0]) : (hm ? hm[1].toLowerCase() : '');
      if(!hash) continue;
      var h3 = /<h3[^>]*>([\s\S]*?)<\/h3>/i.exec(block);
      var title = h3 ? stripHtml(h3[1]).replace(/^\[[^\]]{1,8}\]\s*/, '') : '';
      var sm = /大小[：:]\s*<[^>]*>([^<]+)</i.exec(block) || /大小[：:]\s*([0-9.]+\s*[KMGT]?i?B)/i.exec(block);
      var dm = /添加时间[：:]\s*<[^>]*>([^<]+)</i.exec(block) || /添加时间[：:]\s*(\d{4}-\d{1,2}-\d{1,2})/i.exec(block);
      var fm = /文件数[：:]\s*<[^>]*>(\d+)</i.exec(block) || /文件数[：:]\s*(\d+)/i.exec(block);
      var rm = /热度[：:]\s*<[^>]*>(\d+)</i.exec(block) || /热度[：:]\s*(\d+)/i.exec(block);
      var it = makeItem({
        hash: hash,
        magnet: mm ? decodeEntities(mm[0]) : '',
        title: title,
        bytes: sm ? parseSizeToBytes(sm[1]) : 0,
        sizeText: sm ? trim(sm[1]) : '',
        date: dm ? dm[1] : '',
        files: fm ? parseInt(fm[1], 10) : 0,
        hot: rm ? parseInt(rm[1], 10) : 0,
        source: '磁力多'
      });
      if(it) out.push(it);
    }
    return out;
  }

  function parseSoFan(text){
    if(text.indexOf('list-unstyled') < 0) return [];
    var out = [], pos = 0, limit = 40;
    while(out.length < limit){
      var start = text.indexOf('list-unstyled', pos);
      if(start < 0) break;
      var ulStart = text.lastIndexOf('<ul', start);
      if(ulStart < 0) ulStart = start;
      var end = text.indexOf('</ul>', start);
      if(end < 0) break;
      var block = text.slice(ulStart, end + 5);
      pos = end + 5;
      var idm = /\bid="([0-9a-f]{40})"/i.exec(block) || /\/hash\/([0-9a-f]{40})/i.exec(block);
      if(!idm) continue;
      var tm = /<h3[^>]*>([\s\S]*?)<\/h3>/i.exec(block) || /result-resource-title[^>]*>([\s\S]*?)<\/a>/i.exec(block);
      var sm = /文件大小[：:]\s*(?:&nbsp;|\s)*<[^>]*>([^<]+)</i.exec(block) || /([0-9.]+\s*(?:GB|MB|KB|TB))/i.exec(block);
      var fm = /文件数量[：:]\s*(?:&nbsp;|\s)*<[^>]*>(\d+)</i.exec(block);
      var dm = /收录时间[：:]\s*(?:&nbsp;|\s)*<[^>]*>([^<]+)</i.exec(block);
      var rm = /热度[：:]\s*(?:&nbsp;|\s)*<[^>]*>(\d+)</i.exec(block);
      var it = makeItem({
        hash: idm[1],
        title: tm ? stripHtml(tm[1]) : '',
        bytes: sm ? parseSizeToBytes(sm[1]) : 0,
        sizeText: sm ? trim(sm[1]) : '',
        files: fm ? parseInt(fm[1], 10) : 0,
        date: dm ? dm[1] : '',
        hot: rm ? parseInt(rm[1], 10) : 0,
        source: '搜番'
      });
      if(it) out.push(it);
    }
    return out;
  }

  function parseNyaaRss(text, sourceName){
    if(text.indexOf('<item') < 0){
      if(text.indexOf('<rss') >= 0 || text.indexOf('<channel') >= 0) return [];
      throw new Error('RSS 返回异常');
    }
    var out = [], pos = 0, limit = 40;
    while(out.length < limit){
      var start = text.indexOf('<item', pos);
      if(start < 0) break;
      var end = text.indexOf('</item>', start);
      if(end < 0) break;
      var block = text.slice(start, end + 7);
      pos = end + 7;
      var hash = trim(tagXml(block, 'nyaa:infoHash'));
      if(!hash) continue;
      var title = tagXml(block, 'title');
      var sizeText = stripHtml(tagXml(block, 'nyaa:size'));
      var seeders = parseInt(stripHtml(tagXml(block, 'nyaa:seeders')), 10);
      var peers = parseInt(stripHtml(tagXml(block, 'nyaa:leechers')), 10);
      var pubDate = tagXml(block, 'pubDate');
      var cat = stripHtml(tagXml(block, 'nyaa:category'));
      var it = makeItem({
        hash: hash,
        title: title,
        bytes: parseSizeToBytes(sizeText),
        sizeText: sizeText,
        seeders: isNaN(seeders) ? -1 : seeders,
        peers: isNaN(peers) ? -1 : peers,
        date: pubDate,
        category: cat,
        source: sourceName
      });
      if(it) out.push(it);
    }
    return out;
  }

  function parseBTDigg(text){
    if(text.indexOf('one_result') < 0) return [];
    var out = [], pos = 0, limit = 30;
    while(out.length < limit){
      var start = text.indexOf('class="one_result"', pos);
      if(start < 0) break;
      var next = text.indexOf('class="one_result"', start + 18);
      var block = next > 0 ? text.slice(start, next) : text.slice(start, start + 6000);
      pos = next > 0 ? next : text.length;
      var mm = /magnet:\?xt=urn:btih:[A-Za-z0-9]{32,40}[^"'<\s]*/i.exec(block);
      var hm = /btdig\.com\/([0-9a-f]{40})/i.exec(block);
      var hash = mm ? normalizeHash(mm[0]) : (hm ? hm[1].toLowerCase() : '');
      if(!hash) continue;
      var nm = /class="torrent_name"[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>/i.exec(block);
      var sm = /class="torrent_size"[^>]*>([\s\S]*?)<\/span>/i.exec(block);
      var fm = /class="torrent_files"[^>]*>(\d+)/i.exec(block);
      var am = /class="torrent_age"[^>]*>([\s\S]*?)<\/span>/i.exec(block);
      var it = makeItem({
        hash: hash,
        magnet: mm ? decodeEntities(mm[0]) : '',
        title: nm ? stripHtml(nm[1]) : '',
        bytes: sm ? parseSizeToBytes(stripHtml(sm[1])) : 0,
        sizeText: sm ? stripHtml(sm[1]).replace(/\u00a0/g, ' ') : '',
        files: fm ? parseInt(fm[1], 10) : 0,
        date: am ? stripHtml(am[1]) : '',
        source: 'BTDigg'
      });
      if(it) out.push(it);
    }
    return out;
  }

  function parseMikanRss(text){
    if(text.indexOf('<item') < 0){
      if(text.indexOf('<rss') >= 0 || text.indexOf('<channel') >= 0) return [];
      throw new Error('RSS 返回异常');
    }
    var out = [], pos = 0, limit = 30;
    while(out.length < limit){
      var start = text.indexOf('<item', pos);
      if(start < 0) break;
      var end = text.indexOf('</item>', start);
      if(end < 0) break;
      var block = text.slice(start, end + 7);
      pos = end + 7;
      var link = stripHtml(tagXml(block, 'link'));
      var hm = /\/Episode\/([0-9a-f]{40})/i.exec(link) || /\/([0-9a-f]{40})\.torrent/i.exec(block);
      if(!hm) continue;
      var title = tagXml(block, 'title');
      var lenStr = stripHtml(tagXml(block, 'contentLength'));
      var encLen = /length="(\d+)"/i.exec(block);
      var bytes = parseInt(lenStr || (encLen ? encLen[1] : '0'), 10) || 0;
      var pubDate = tagXml(block, 'pubDate');
      var it = makeItem({
        hash: hm[1],
        title: title,
        bytes: bytes,
        date: pubDate,
        category: 'Anime',
        source: '蜜柑计划'
      });
      if(it) out.push(it);
    }
    return out;
  }

  function parseDmhyRss(text){
    if(text.indexOf('<item') < 0){
      if(text.indexOf('<rss') >= 0 || text.indexOf('<channel') >= 0) return [];
      throw new Error('RSS 返回异常');
    }
    // Cap at first 30 items via indexOf — stays <2ms even on 1.2MB RSS XML
    var out = [], pos = 0, limit = 30;
    while(out.length < limit){
      var start = text.indexOf('<item', pos);
      if(start < 0) break;
      var end = text.indexOf('</item>', start);
      if(end < 0) break;
      var block = text.slice(start, end + 7);
      pos = end + 7;
      var em = /url="(magnet:\?xt=urn:btih:[^"]+)"/i.exec(block);
      if(!em) continue;
      var rawMag = decodeEntities(em[1]);
      var title = tagXml(block, 'title');
      var pubDate = tagXml(block, 'pubDate');
      var it = makeItem({
        hash: rawMag,
        magnet: '', // always normalize Base32 BTIH -> 40-char hex for dedup
        title: title,
        date: pubDate,
        category: 'Anime',
        source: '动漫花园'
      });
      if(it) out.push(it);
    }
    return out;
  }

  /* ---------------- 11 Curated Built-in Engines ---------------- */
  function builtInAdapters(){
    return [
      {
        id: 'knaben', name: 'Knaben', scope: 'general', page: true, tag: '综合API',
        desc: '聚合多源 JSON 接口，带准确做种数与体积',
        find: function(q, page){
          var size = 30;
          var body = JSON.stringify({
            query: String(q || ''),
            order_by: 'seeders',
            order_direction: 'desc',
            from: (Math.max(1, page || 1) - 1) * size,
            size: size,
            hide_unsafe: false,
            hide_xxx: false
          });
          var text = httpFetch('https://api.knaben.org/v1', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: body
          });
          return parseKnaben(text);
        }
      },
      {
        id: 'bt4g', name: 'BT4G', scope: 'general', page: false, tag: 'RSS直链',
        desc: 'RSS 高速直连（规避 HTML 403），中英文俱佳',
        find: function(q){
          var text = httpFetch('https://bt4gprx.com/search?q=' + enc(q) + '&page=rss');
          return parseBT4GRss(text);
        }
      },
      {
        id: 'apibay', name: 'PirateBay', scope: 'general', page: true, tag: '综合API',
        desc: 'TPB 官方 JSON 接口，响应快且做种数据准',
        find: function(q, page){
          var text = httpFetch('https://apibay.org/q.php?q=' + enc(q) + '&cat=0');
          return parseApiBay(text, page);
        }
      },
      {
        id: 'yts', name: 'YTS', scope: 'general', page: true, tag: '高清影视',
        desc: '英文电影 720P/1080P/4K JSON 直链',
        find: function(q, page){
          var p = Math.max(1, page || 1);
          var qs = '?query_term=' + enc(q) + '&limit=15&page=' + p;
          var text = '';
          try{ text = httpFetch('https://movies-api.accel.li/api/v2/list_movies.json' + qs); }
          catch(e){ text = httpFetch('https://yts.pw/api/v2/list_movies.json' + qs); }
          return parseYTS(text);
        }
      },
      {
        id: 'ciliduo', name: '磁力多', scope: 'cn', page: true, tag: '中文直链',
        desc: '中文资源与番号覆盖广，列表直出磁链与热度',
        find: function(q, page){
          var text = httpFetch('https://doc2.htmcdn.com:39988/search?word=' + enc(q) + '&sort=&page=' + Math.max(1, page || 1), {
            headers: { Referer: 'https://doc.htmcdn.com:39988' }
          });
          return parseCiLiDuo(text);
        }
      },
      {
        id: 'sofan', name: '搜番', scope: 'cn', page: true, tag: '中文直链',
        desc: '列表直提 40 位 Hash（零二次请求，点击秒开）',
        find: function(q, page){
          var text = httpFetch('https://cdn.sofan.one:65533/s?word=' + enc(q) + '&page=' + Math.max(1, page || 1), {
            headers: { Referer: 'https://cdn.sofan.one/' }
          });
          return parseSoFan(text);
        }
      },
      {
        id: 'sukebei', name: 'Sukebei', scope: 'jav', page: true, tag: '番号RSS',
        desc: 'Nyaa 成人分区 RSS，番号清晰无广告',
        find: function(q, page){
          var text = httpFetch('https://sukebei.nyaa.si/?page=rss&q=' + enc(q) + '&p=' + Math.max(1, page || 1));
          return parseNyaaRss(text, 'Sukebei');
        }
      },
      {
        id: 'nyaa', name: 'Nyaa', scope: 'anime', page: true, tag: '动漫RSS',
        desc: '全球动漫/生肉/熟肉主力 RSS 源',
        find: function(q, page){
          var text = httpFetch('https://nyaa.si/?page=rss&q=' + enc(q) + '&p=' + Math.max(1, page || 1));
          return parseNyaaRss(text, 'Nyaa');
        }
      },
      {
        id: 'btdig', name: 'BTDigg', scope: 'cn', page: true, tag: 'DHT索引',
        desc: '老牌全球 DHT 索引，冷门资源补充',
        find: function(q, page){
          var text = httpFetch('https://www.btdig.com/search?q=' + enc(q) + '&p=' + (Math.max(1, page || 1) - 1) + '&order=0');
          return parseBTDigg(text);
        }
      },
      {
        id: 'mikan', name: '蜜柑计划', scope: 'anime', page: false, tag: '动漫RSS',
        desc: '中文新番字幕组 RSS，直提 Hash 与准确字节数',
        find: function(q){
          var text = httpFetch('https://mikanani.me/RSS/Search?searchstr=' + enc(q));
          return parseMikanRss(text);
        }
      },
      {
        id: 'dmhy', name: '动漫花园', scope: 'anime', page: false, tag: '动漫RSS',
        desc: '经典中文动漫 RSS，Base32 自动转标准 Hex',
        find: function(q){
          var text = httpFetch('https://share.dmhy.org/topics/rss/rss.xml?keyword=' + enc(q));
          return parseDmhyRss(text);
        }
      }
    ];
  }

  var BUILTIN_CATS = [
    { key: 'general', title: '综合', builtin: true },
    { key: 'cn', title: '中文', builtin: true },
    { key: 'jav', title: '番号', builtin: true },
    { key: 'anime', title: '动漫', builtin: true }
  ];

  var SCOPE_MAP = {
    general: ['knaben', 'bt4g', 'apibay', 'yts'],
    cn: ['ciliduo', 'sofan', 'btdig'],
    jav: ['sukebei', 'ciliduo', 'sofan', 'knaben'],
    anime: ['nyaa', 'mikan', 'dmhy', 'knaben']
  };

  /* ---------------- Hybrid Rule Management: Custom Rules / Ordering / Categories ---------------- */
  var _adapters = null;

  function shortHash(str){
    str = s(str);
    var h = 2166136261;
    for(var i = 0; i < str.length; i++){
      h ^= str.charCodeAt(i);
      h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24);
    }
    return (h >>> 0).toString(16);
  }

  function makeCustomId(raw){
    var existing = trim(raw && raw.id);
    if(existing && existing.indexOf('custom_') === 0) return existing;
    var name = trim(raw && raw.name || 'rule');
    var slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 16) || 'src';
    var seed = name + '|' + trim(raw && (raw.searchUrl || raw.url || raw.find || ''));
    return 'custom_' + slug + '_' + shortHash(seed).slice(0, 8);
  }

  function getByDotPath(obj, pathStr){
    if(!pathStr) return obj;
    var parts = String(pathStr).split('.'), cur = obj;
    for(var i = 0; i < parts.length; i++){
      if(cur === null || cur === undefined) return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }

  function applyUrlTpl(tpl, q, page){
    var p = Math.max(1, page || 1);
    return String(tpl || '')
      .replace(/\{q\}/g, enc(q))
      .replace(/\{rawQ\}/g, s(q))
      .replace(/\{page0\}/g, String(p - 1))
      .replace(/\{page\}/g, String(p));
  }

  function readCustomRulesRaw(){
    var arr = rj(CUSTOM_RULES_KEY, null);
    if(isArr(arr)) return arr;
    try{
      if(typeof fileExist === 'function' && fileExist(CUSTOM_RULES_PATH)){
        var f = parseJson(readFile(CUSTOM_RULES_PATH), []);
        if(isArr(f)){ wj(CUSTOM_RULES_KEY, f); return f; }
      }
    }catch(e){}
    return [];
  }

  function writeCustomRulesRaw(arr){
    arr = isArr(arr) ? arr : [];
    wj(CUSTOM_RULES_KEY, arr);
    try{
      if(typeof writeFile === 'function') writeFile(CUSTOM_RULES_PATH, JSON.stringify(arr, null, 2));
    }catch(e){}
  }

  function getCustomCategories(){
    var a = rj(CUSTOM_CATS_KEY, []);
    return isArr(a) ? a : [];
  }

  function saveCustomCategories(arr){
    wj(CUSTOM_CATS_KEY, isArr(arr) ? arr : []);
  }

  function allCategories(){
    return BUILTIN_CATS.concat(getCustomCategories());
  }

  function categoryTitle(key){
    var cats = allCategories();
    for(var i = 0; i < cats.length; i++) if(cats[i].key === key) return cats[i].title;
    return '';
  }

  function defaultCategoriesForEngine(ad){
    if(ad && isArr(ad.categories) && ad.categories.length) return ad.categories.slice();
    var out = [];
    for(var k in SCOPE_MAP){
      if(!Object.prototype.hasOwnProperty.call(SCOPE_MAP, k)) continue;
      var ids = SCOPE_MAP[k];
      for(var i = 0; i < ids.length; i++){
        if(ids[i] === ad.id && out.indexOf(k) < 0) out.push(k);
      }
    }
    if(!out.length && ad && ad.scope && ad.scope !== 'custom' && ad.scope !== 'all') out.push(ad.scope);
    return out;
  }

  function getSourceCatsMap(){
    var m = rj(SOURCE_CATS_KEY, {});
    return (m && typeof m === 'object') ? m : {};
  }

  function getEngineCategories(ad){
    var map = getSourceCatsMap();
    if(Object.prototype.hasOwnProperty.call(map, ad.id) && isArr(map[ad.id])){
      return map[ad.id].slice();
    }
    return defaultCategoriesForEngine(ad);
  }

  function engineCatLabels(ad){
    var keys = getEngineCategories(ad), labels = [];
    for(var i = 0; i < keys.length; i++){
      var t = categoryTitle(keys[i]);
      if(t) labels.push(t);
    }
    return labels;
  }

  function addCategory(title){
    title = trim(title).slice(0, 12);
    if(!title) return { ok: false, error: '分类名不能为空' };
    var all = allCategories();
    for(var i = 0; i < all.length; i++){
      if(all[i].title === title) return { ok: false, error: '分类已存在' };
    }
    var key = 'cat_' + shortHash(title + '_' + Date.now()).slice(0, 8);
    var list = getCustomCategories();
    list.push({ key: key, title: title, builtin: false });
    saveCustomCategories(list);
    return { ok: true, key: key, title: title };
  }

  function deleteCategory(key){
    var list = getCustomCategories(), next = [], removed = false;
    for(var i = 0; i < list.length; i++){
      if(list[i] && list[i].key === key){ removed = true; continue; }
      next.push(list[i]);
    }
    if(!removed) return { ok: false, error: '内置分类不可删除' };
    saveCustomCategories(next);
    var cmap = getSourceCatsMap(), changed = false;
    for(var id in cmap){
      if(!Object.prototype.hasOwnProperty.call(cmap, id) || !isArr(cmap[id])) continue;
      var filtered = [];
      for(var j = 0; j < cmap[id].length; j++){
        if(cmap[id][j] !== key) filtered.push(cmap[id][j]);
        else changed = true;
      }
      cmap[id] = filtered;
    }
    if(changed) wj(SOURCE_CATS_KEY, cmap);
    if(gi(SEARCH_SCOPE_KEY, 'all') === key) si(SEARCH_SCOPE_KEY, 'all');
    if(gi(SOURCE_FILTER_KEY, 'all') === key) si(SOURCE_FILTER_KEY, 'all');
    return { ok: true };
  }

  function toggleEngineCategory(id, catKey){
    var ad = findAdapter(id);
    if(!ad) return { ok: false, error: '引擎不存在' };
    if(!categoryTitle(catKey)) return { ok: false, error: '分类不存在' };
    var cur = getEngineCategories(ad), idx = cur.indexOf(catKey);
    if(idx >= 0) cur.splice(idx, 1);
    else cur.push(catKey);
    var map = getSourceCatsMap();
    map[ad.id] = cur;
    wj(SOURCE_CATS_KEY, map);
    clearSearchCache();
    return { ok: true, categories: cur, active: idx < 0 };
  }

  function getSourceOrder(){
    var a = rj(SOURCE_ORDER_KEY, []);
    return isArr(a) ? a : [];
  }

  function saveSourceOrder(ids){
    wj(SOURCE_ORDER_KEY, isArr(ids) ? ids : []);
    _adapters = null;
    clearSearchCache();
  }

  function resetSourceOrder(){
    ci(SOURCE_ORDER_KEY);
    _adapters = null;
    clearSearchCache();
  }

  function moveSource(id, action){
    var list = loadAdapters();
    var ids = [];
    for(var i = 0; i < list.length; i++) ids.push(list[i].id);
    var idx = ids.indexOf(id);
    if(idx < 0) return { ok: false, error: '引擎不存在' };
    var targetIdx = idx;
    if(action === 'top') targetIdx = 0;
    else if(action === 'up') targetIdx = Math.max(0, idx - 1);
    else if(action === 'down') targetIdx = Math.min(ids.length - 1, idx + 1);
    else if(action === 'bottom') targetIdx = ids.length - 1;
    if(targetIdx !== idx){
      ids.splice(idx, 1);
      ids.splice(targetIdx, 0, id);
      saveSourceOrder(ids);
    }
    return { ok: true, index: targetIdx };
  }

  function parseGenericRss(text, sourceName){
    if(text.indexOf('<item') < 0 && text.indexOf('<entry') < 0){
      if(text.indexOf('<rss') >= 0 || text.indexOf('<feed') >= 0 || text.indexOf('<channel') >= 0) return [];
      throw new Error('RSS 返回异常');
    }
    var out = [], pos = 0, limit = 40;
    var isAtom = text.indexOf('<item') < 0 && text.indexOf('<entry') >= 0;
    var openTag = isAtom ? '<entry' : '<item', closeTag = isAtom ? '</entry>' : '</item>';
    while(out.length < limit){
      var start = text.indexOf(openTag, pos);
      if(start < 0) break;
      var end = text.indexOf(closeTag, start);
      if(end < 0) break;
      var block = text.slice(start, end + closeTag.length);
      pos = end + closeTag.length;
      var title = tagXml(block, 'title');
      var link = decodeEntities(stripCdata(tagXml(block, 'link')));
      var encM = /url="(magnet:\?xt=urn:btih:[^"]+)"/i.exec(block);
      var ihTag = trim(tagXml(block, 'nyaa:infoHash') || tagXml(block, 'infoHash'));
      var desc = stripCdata(tagXml(block, 'description') || tagXml(block, 'summary'));
      var hashCand = ihTag || (encM ? decodeEntities(encM[1]) : '') || (link.indexOf('magnet:?') === 0 ? link : '') || '';
      if(!hashCand){
        var hm = /magnet:\?xt=urn:btih:[A-Za-z0-9]{32,40}/i.exec(block) || /([0-9a-f]{40})/i.exec(link + ' ' + desc);
        if(hm) hashCand = hm[1] || hm[0];
      }
      var sizeTag = stripHtml(tagXml(block, 'nyaa:size'));
      var lenTag = stripHtml(tagXml(block, 'contentLength'));
      var bytes = lenTag ? (parseInt(lenTag, 10) || 0) : parseSizeToBytes(sizeTag || desc);
      var seeders = parseInt(stripHtml(tagXml(block, 'nyaa:seeders')), 10);
      var pubDate = tagXml(block, 'pubDate') || tagXml(block, 'updated');
      var it = makeItem({
        hash: hashCand,
        magnet: encM ? decodeEntities(encM[1]) : (link.indexOf('magnet:?') === 0 ? link : ''),
        title: title,
        bytes: bytes,
        sizeText: sizeTag || (bytes > 0 ? formatBytes(bytes) : ''),
        seeders: isNaN(seeders) ? -1 : seeders,
        date: pubDate,
        source: sourceName
      });
      if(it) out.push(it);
    }
    return out;
  }

  function parseGenericHtml(text, sourceName){
    var out = [], seen = {}, pos = 0, limit = 40;
    var re = /magnet:\?xt=urn:btih:[A-Za-z0-9]{32,40}[^"'<\s]*/ig, m;
    while(out.length < limit && (m = re.exec(text)) !== null){
      var rawMag = decodeEntities(m[0]);
      var h = normalizeHash(rawMag);
      if(!h || seen[h]) continue;
      seen[h] = 1;
      var winStart = Math.max(0, m.index - 500);
      var winEnd = Math.min(text.length, m.index + m[0].length + 350);
      var ctx = text.slice(winStart, winEnd);
      var titleM = /<h[1-4][^>]*>([\s\S]*?)<\/h[1-4]>/i.exec(ctx) ||
                   /title="([^"]{4,160})"/i.exec(ctx) ||
                   /dn=([^&"'<\s]+)/i.exec(rawMag);
      var title = titleM ? (titleM[0].indexOf('dn=') === 0 ? dec(titleM[1].replace(/\+/g, ' ')) : stripHtml(titleM[1])) : ('BTIH ' + h.slice(0, 12));
      var sizeM = /([0-9]+(?:\.[0-9]+)?\s*(?:TiB|TB|GiB|GB|MiB|MB|KiB|KB))/i.exec(ctx);
      var dateM = /(\d{4}-\d{1,2}-\d{1,2})/.exec(ctx);
      var it = makeItem({
        hash: h,
        magnet: rawMag,
        title: title,
        bytes: sizeM ? parseSizeToBytes(sizeM[1]) : 0,
        sizeText: sizeM ? trim(sizeM[1]) : '',
        date: dateM ? dateM[1] : '',
        source: sourceName
      });
      if(it) out.push(it);
    }
    return out;
  }

  function normalizeRuleCats(x){
    var out = [];
    if(isArr(x.categories)){
      for(var i = 0; i < x.categories.length; i++){
        var c = trim(x.categories[i]);
        if(c && out.indexOf(c) < 0) out.push(c);
      }
    } else if(x.category){
      var c2 = trim(x.category);
      if(c2) out.push(c2);
    } else if(x.scope && x.scope !== 'custom' && x.scope !== 'all'){
      out.push(trim(x.scope));
    }
    if(!out.length) out.push('general');
    return out;
  }

  function compileCustomRule(x, isLegacy){
    if(!x || !trim(x.name)) return null;
    var name = trim(x.name);
    var type = trim(x.type || (x.find ? 'script' : ''));
    var tplUrl = trim(x.searchUrl || x.url || '');
    if(!type){
      if(tplUrl) type = 'rss';
      else return null;
    }
    var r = {
      id: isLegacy ? ('legacy_' + shortHash(name).slice(0, 8)) : makeCustomId(x),
      name: name,
      type: type,
      builtin: false,
      custom: true,
      legacy: !!isLegacy,
      page: x.page !== false,
      categories: normalizeRuleCats(x),
      desc: trim(x.desc || tplUrl || '自定义规则'),
      rawRule: x
    };

    if(type === 'rss'){
      if(!/^https?:\/\//i.test(tplUrl)) return null;
      r.tag = isLegacy ? '旧规则' : '自定义RSS';
      r.find = function(q, page){
        var text = httpFetch(applyUrlTpl(tplUrl, q, page), { headers: x.headers || {} });
        return parseGenericRss(text, name);
      };
      return r;
    }

    if(type === 'html'){
      if(!/^https?:\/\//i.test(tplUrl)) return null;
      r.tag = '自定义HTML';
      r.find = function(q, page){
        var h = {};
        if(x.headers && typeof x.headers === 'object'){
          for(var hk in x.headers) if(Object.prototype.hasOwnProperty.call(x.headers, hk)) h[hk] = x.headers[hk];
        }
        if(x.referer) h.Referer = x.referer;
        var text = httpFetch(applyUrlTpl(tplUrl, q, page), { headers: h });
        return parseGenericHtml(text, name);
      };
      return r;
    }

    if(type === 'json'){
      if(!/^https?:\/\//i.test(tplUrl)) return null;
      r.tag = '自定义JSON';
      r.find = function(q, page){
        var method = trim(x.method || 'GET').toUpperCase();
        var opts = { method: method, headers: x.headers || {} };
        if(method === 'POST' && x.body !== undefined){
          opts.body = typeof x.body === 'string'
            ? applyUrlTpl(x.body, q, page)
            : applyUrlTpl(JSON.stringify(x.body), q, page);
          if(!opts.headers['Content-Type']) opts.headers['Content-Type'] = 'application/json';
        }
        var text = httpFetch(applyUrlTpl(tplUrl, q, page), opts);
        var obj = parseJson(text, null);
        var list = x.listPath ? getByDotPath(obj, x.listPath) : obj;
        if(!isArr(list)) throw new Error('JSON 列表路径无效');
        var tf = x.titleField || 'title';
        var hf = x.hashField || 'hash';
        var mf = x.magnetField || 'magnet';
        var sf = x.sizeField || 'size';
        var sdf = x.seedersField || 'seeders';
        var df = x.dateField || 'date';
        var out = [];
        for(var i = 0; i < list.length && out.length < 40; i++){
          var row = list[i] || {};
          var rawSz = row[sf];
          var bytes = typeof rawSz === 'number' ? rawSz : (/^\d+$/.test(s(rawSz)) ? Number(rawSz) : parseSizeToBytes(rawSz));
          var sd = row[sdf] !== undefined ? Number(row[sdf]) : -1;
          var it = makeItem({
            hash: row[hf] || row[mf] || row.info_hash || row.btih || '',
            magnet: row[mf] || row.magnetUrl || '',
            title: row[tf] || row.name || '',
            bytes: isFinite(bytes) ? bytes : 0,
            sizeText: typeof rawSz === 'string' ? rawSz : '',
            seeders: isFinite(sd) ? sd : -1,
            date: row[df] || row.added || '',
            source: name
          });
          if(it) out.push(it);
        }
        return out;
      };
      return r;
    }

    if(type === 'script' && typeof x.find === 'string'){
      r.tag = isLegacy ? '旧规则' : '自定义脚本';
      try{
        var f = new Function('s', 'page', 'user', 'basicUrl', x.find);
        r.find = function(q, page){
          var rawList = f(q, page, x.user || {}, x.basicUrl || '') || [];
          var out = [];
          for(var i = 0; i < rawList.length; i++){
            var ri = rawList[i] || {};
            var it = makeItem({
              hash: ri.hash || ri.magnet || ri.url,
              magnet: ri.magnet || (s(ri.url).indexOf('magnet:?') === 0 ? ri.url : ''),
              title: ri.title || ri.name,
              bytes: ri.bytes || parseSizeToBytes(ri.desc || ''),
              sizeText: ri.sizeText || '',
              date: ri.date || '',
              source: name
            });
            if(it) out.push(it);
            else if(ri.url){
              out.push({
                hash: '', title: cleanTitle(ri.title || ri.name || '未命名'),
                magnet: '', rawUrl: s(ri.url), bytes: 0, sizeText: trim(ri.desc || ''),
                seeders: -1, peers: -1, hot: 0, files: 0, date: '', dateTs: 0,
                category: '', source: name, sources: [name]
              });
            }
          }
          return out;
        };
      }catch(e){ return null; }
      try{
        if(x.findAliUrl && typeof x.findAliUrl === 'string'){
          var fa = new Function('input', 'basicUrl', x.findAliUrl);
          r.findAliUrl = function(input){ return fa(input, x.basicUrl || ''); };
        }
      }catch(e2){}
      return r;
    }

    return null;
  }

  function importCustomRules(rawInput){
    var txt = trim(rawInput);
    if(!txt) return { ok: false, error: '内容不能为空' };
    if(/^https?:\/\//i.test(txt)){
      try{ txt = httpFetch(txt, { timeout: 8000 }); }
      catch(e){ return { ok: false, error: '拉取规则链接失败：' + s(e && e.message || e) }; }
    }
    var parsed = parseJson(txt, null);
    if(!parsed) return { ok: false, error: 'JSON 格式无效，请检查规则文本' };
    var incoming = isArr(parsed) ? parsed : (isArr(parsed.rules) ? parsed.rules : [parsed]);
    var cur = readCustomRulesRaw();
    var added = 0, updated = 0, skipped = 0;
    for(var i = 0; i < incoming.length; i++){
      var raw = incoming[i];
      var compiled = compileCustomRule(raw, false);
      if(!compiled){ skipped++; continue; }
      var saveObj = {};
      for(var k in raw) if(Object.prototype.hasOwnProperty.call(raw, k)) saveObj[k] = raw[k];
      saveObj.id = compiled.id;
      saveObj.type = compiled.type;
      saveObj.name = compiled.name;
      var foundIdx = -1;
      for(var j = 0; j < cur.length; j++){
        if(cur[j] && (cur[j].id === saveObj.id || trim(cur[j].name) === saveObj.name)){ foundIdx = j; break; }
      }
      if(foundIdx >= 0){ cur[foundIdx] = saveObj; updated++; }
      else { cur.push(saveObj); added++; }
    }
    if(!added && !updated) return { ok: false, error: '未识别到有效规则（请确认含 name 及 searchUrl/find）' };
    writeCustomRulesRaw(cur);
    _adapters = null;
    clearSearchCache();
    return { ok: true, added: added, updated: updated, skipped: skipped, total: cur.length };
  }

  function deleteCustomRule(id){
    var ad = findAdapter(id);
    if(ad && ad.builtin) return { ok: false, error: '内置源不可删除，可选择停用' };
    var cur = readCustomRulesRaw(), next = [], removed = false;
    for(var i = 0; i < cur.length; i++){
      if(cur[i] && (cur[i].id === id || makeCustomId(cur[i]) === id)){ removed = true; continue; }
      next.push(cur[i]);
    }
    if(!removed) return { ok: false, error: '未找到该自定义源' };
    writeCustomRulesRaw(next);
    var ord = getSourceOrder(), nOrd = [];
    for(var oi = 0; oi < ord.length; oi++) if(ord[oi] !== id) nOrd.push(ord[oi]);
    if(nOrd.length !== ord.length) wj(SOURCE_ORDER_KEY, nOrd);
    var cmap = getSourceCatsMap();
    if(Object.prototype.hasOwnProperty.call(cmap, id)){ delete cmap[id]; wj(SOURCE_CATS_KEY, cmap); }
    var st = sourceState();
    if(Object.prototype.hasOwnProperty.call(st, id)){ delete st[id]; saveSourceState(st); }
    if(gi(SEARCH_SCOPE_KEY, 'all') === 'engine:' + id) si(SEARCH_SCOPE_KEY, 'all');
    _adapters = null;
    clearSearchCache();
    return { ok: true };
  }

  function exportCustomRules(){
    var cur = readCustomRulesRaw();
    return cur.length ? JSON.stringify(cur, null, 2) : '';
  }

  function loadAdapters(forceReload){
    if(_adapters && !forceReload) return _adapters;
    var builtins = builtInAdapters();
    var out = [], seenId = {}, seenName = {};
    for(var i = 0; i < builtins.length; i++){
      builtins[i].builtin = true;
      builtins[i].custom = false;
      seenId[builtins[i].id] = 1;
      seenName[builtins[i].name] = 1;
      out.push(builtins[i]);
    }
    var customRaw = readCustomRulesRaw();
    for(var ci2 = 0; ci2 < customRaw.length; ci2++){
      var cr = compileCustomRule(customRaw[ci2], false);
      if(cr && !seenId[cr.id]){
        seenId[cr.id] = 1;
        out.push(cr);
      }
    }
    if(gi(LEGACY_OPT_KEY, '0') === '1'){
      try{
        if(typeof fileExist === 'function' && fileExist(LEGACY_CONFIG)){
          var legacy = parseJson(readFile(LEGACY_CONFIG), []);
          if(isArr(legacy)){
            for(var j = 0; j < legacy.length; j++){
              var lr = compileCustomRule(legacy[j], true);
              if(lr && !seenId[lr.id] && !seenName[lr.name]){ seenId[lr.id] = 1; seenName[lr.name] = 1; out.push(lr); }
            }
          }
        }
      }catch(e){}
    }
    // Apply user custom sort order
    var ord = getSourceOrder();
    if(ord.length){
      var posMap = {};
      for(var oi = 0; oi < ord.length; oi++) posMap[ord[oi]] = oi;
      out.sort(function(a, b){
        var pa = Object.prototype.hasOwnProperty.call(posMap, a.id) ? posMap[a.id] : 99999;
        var pb = Object.prototype.hasOwnProperty.call(posMap, b.id) ? posMap[b.id] : 99999;
        return pa - pb;
      });
    }
    _adapters = out;
    return out;
  }

  function sourceState(){ var x = rj(SOURCE_STATE_KEY, {}); return (x && typeof x === 'object') ? x : {}; }
  function saveSourceState(x){ wj(SOURCE_STATE_KEY, x || {}); }
  function isEngineEnabled(ad, st){
    st = st || sourceState();
    if(st[ad.id] === false || st[ad.name] === false) return false;
    return true;
  }
  function findAdapter(idOrName){
    var a = loadAdapters();
    for(var i = 0; i < a.length; i++){
      if(a[i].id === idOrName || a[i].name === idOrName) return a[i];
    }
    return null;
  }

  function selectEnginesForScope(scope, page){
    var all = loadAdapters(), st = sourceState(), out = [];
    if(scope && scope.indexOf('engine:') === 0){
      var eid = scope.slice(7);
      var one = findAdapter(eid);
      if(one) out.push(one);
      return out;
    }
    for(var i = 0; i < all.length; i++){
      var ad = all[i];
      if(!isEngineEnabled(ad, st)) continue;
      if(scope && scope !== 'all'){
        if(scope === '__custom__'){ if(!ad.custom) continue; }
        else {
          var cats = getEngineCategories(ad);
          if(cats.indexOf(scope) < 0) continue;
        }
      }
      if(page > 1 && ad.page === false) continue;
      out.push(ad);
    }
    return out;
  }

  function probeSingleEngine(id){
    var ad = findAdapter(id);
    if(!ad) return { ok: false, error: '引擎不存在', ms: 0, count: 0 };
    var t0 = Date.now(), res;
    try{
      var arr = ad.find('Avengers', 1) || [];
      res = { id: ad.id, name: ad.name, ok: true, ms: Date.now() - t0, count: arr.length };
    }catch(e){
      res = { id: ad.id, name: ad.name, ok: false, ms: Date.now() - t0, count: 0, error: s(e && e.message || e) };
    }
    var list = rj('magnetjun_last_probe_v2', []);
    if(!isArr(list)) list = [];
    var found = false;
    for(var i = 0; i < list.length; i++){
      if(list[i] && list[i].id === ad.id){ list[i] = res; found = true; break; }
    }
    if(!found) list.push(res);
    wj('magnetjun_last_probe_v2', list);
    return res;
  }

  /* ---------------- Deduplication, Merging & Smart Ranking ---------------- */
  function chooseBetterTitle(a, b){
    if(!a) return b;
    if(!b) return a;
    var aSpam = isSpamTitle(a), bSpam = isSpamTitle(b);
    if(aSpam && !bSpam) return b;
    if(bSpam && !aSpam) return a;
    var aCjk = hasCjk(a), bCjk = hasCjk(b);
    if(bCjk && !aCjk) return b;
    if(aCjk && !bCjk) return a;
    return b.length > a.length + 4 ? b : a;
  }

  function mergeAndDedup(list){
    var byKey = {}, order = [];
    for(var i = 0; i < (list || []).length; i++){
      var it = list[i];
      if(!it) continue;
      var key = it.hash ? ('h:' + it.hash) : ('u:' + trim(it.magnet || it.rawUrl).toLowerCase());
      if(!key || key === 'u:') continue;
      if(!byKey[key]){
        var copy = {};
        for(var k in it) if(Object.prototype.hasOwnProperty.call(it, k)) copy[k] = it[k];
        copy.sources = isArr(it.sources) && it.sources.length ? it.sources.slice() : (it.source ? [it.source] : []);
        byKey[key] = copy;
        order.push(key);
      } else {
        var cur = byKey[key];
        var srcList = isArr(it.sources) ? it.sources : (it.source ? [it.source] : []);
        for(var si2 = 0; si2 < srcList.length; si2++){
          var sn = srcList[si2];
          if(sn && cur.sources.indexOf(sn) < 0) cur.sources.push(sn);
        }
        cur.source = cur.sources.join('+');
        cur.title = chooseBetterTitle(cur.title, it.title);
        if(Number(it.bytes || 0) > Number(cur.bytes || 0)){ cur.bytes = Number(it.bytes); cur.sizeText = formatBytes(cur.bytes) || it.sizeText; }
        else if(!cur.sizeText && it.sizeText) cur.sizeText = it.sizeText;
        if(Number(it.seeders) > Number(cur.seeders)) cur.seeders = Number(it.seeders);
        if(Number(it.peers) > Number(cur.peers)) cur.peers = Number(it.peers);
        if(Number(it.hot || 0) > Number(cur.hot || 0)) cur.hot = Number(it.hot);
        if(Number(it.files || 0) > Number(cur.files || 0)) cur.files = Number(it.files);
        if((!cur.date || (it.dateTs > 0 && cur.dateTs > 0 && it.dateTs < cur.dateTs)) && it.date){
          cur.date = it.date; cur.dateTs = it.dateTs;
        } else if(!cur.dateTs && it.dateTs > 0){
          cur.dateTs = it.dateTs;
        }
        if(!cur.category && it.category) cur.category = it.category;
      }
    }
    var out = [];
    for(var oi = 0; oi < order.length; oi++) out.push(byKey[order[oi]]);
    return out;
  }

  function smartScore(it, kw){
    var score = 0;
    var t = s(it.title).toLowerCase(), q = trim(kw).toLowerCase();
    if(q){
      if(t.indexOf(q) >= 0) score += 35;
      else if(preciseMatch(it.title, kw)) score += 22;
    }
    var sc = isArr(it.sources) ? it.sources.length : 1;
    if(sc > 1) score += (sc - 1) * 18;
    if(it.seeders > 0) score += Math.min(40, Math.log(it.seeders + 1) * 8);
    if(it.hot > 0) score += Math.min(28, Math.log(it.hot + 1) * 3.5);
    var mb = Number(it.bytes || 0) / (1024 * 1024);
    if(mb >= 200 && mb <= 25600) score += 10;
    if(isHqOrSub(it.title)) score += 8;
    if(isSpamTitle(it.title)) score -= 45;
    return score;
  }

  function applyFilters(items, kw){
    var precise = gi(FILTER_PRECISE_KEY, '0') === '1';
    var min500 = gi(FILTER_SIZE_KEY, '0') === '1';
    var hqOnly = gi(FILTER_HQ_KEY, '0') === '1';
    var out = [];
    for(var i = 0; i < (items || []).length; i++){
      var it = items[i];
      if(!it) continue;
      if(precise && !preciseMatch(it.title, kw)) continue;
      if(min500 && Number(it.bytes || 0) < 500 * 1024 * 1024) continue;
      if(hqOnly && !isHqOrSub(it.title)) continue;
      out.push(it);
    }
    return out;
  }

  function rankItems(items, kw, sortMode){
    var arr = (items || []).slice();
    sortMode = sortMode || gi(SORT_KEY, 'smart');
    arr.sort(function(a, b){
      if(sortMode === 'seeders'){
        var ah = a.seeders >= 0 ? a.seeders * 1000 : a.hot;
        var bh = b.seeders >= 0 ? b.seeders * 1000 : b.hot;
        return (bh - ah) || (Number(b.bytes || 0) - Number(a.bytes || 0));
      }
      if(sortMode === 'size'){
        return (Number(b.bytes || 0) - Number(a.bytes || 0)) || ((b.seeders || 0) - (a.seeders || 0));
      }
      if(sortMode === 'date'){
        return (Number(b.dateTs || 0) - Number(a.dateTs || 0)) || ((b.seeders || 0) - (a.seeders || 0));
      }
      return (smartScore(b, kw) - smartScore(a, kw)) || (Number(b.seeders || 0) - Number(a.seeders || 0)) || (Number(b.bytes || 0) - Number(a.bytes || 0));
    });
    return arr;
  }

  /* ---------------- 5-Minute Session Cache (File + Memory) ---------------- */
  function readCacheMap(){
    if(_memCache && typeof _memCache === 'object') return _memCache;
    try{
      if(typeof fileExist === 'function' && fileExist(CACHE_PATH)){
        var data = parseJson(readFile(CACHE_PATH), {});
        if(data && typeof data === 'object'){ _memCache = data; return _memCache; }
      }
    }catch(e){}
    _memCache = {};
    return _memCache;
  }

  function writeCacheMap(map){
    _memCache = map || {};
    var keys = Object.keys(_memCache);
    if(keys.length > CACHE_MAX_ENTRIES){
      keys.sort(function(a, b){ return ((_memCache[b] && _memCache[b].at) || 0) - ((_memCache[a] && _memCache[a].at) || 0); });
      var trimmed = {};
      for(var i = 0; i < CACHE_MAX_ENTRIES; i++) trimmed[keys[i]] = _memCache[keys[i]];
      _memCache = trimmed;
    }
    try{
      if(typeof writeFile === 'function') writeFile(CACHE_PATH, JSON.stringify(_memCache));
    }catch(e){}
  }

  function cacheKey(kw, scope, page){
    return trim(kw).toLowerCase() + '|' + s(scope || 'all') + '|' + Math.max(1, page || 1);
  }

  function getCachedSearch(kw, scope, page){
    var map = readCacheMap();
    var entry = map[cacheKey(kw, scope, page)];
    if(!entry || !entry.at) return null;
    if(Date.now() - Number(entry.at) > CACHE_TTL_MS) return null;
    return entry;
  }

  function putCachedSearch(kw, scope, page, entry){
    var map = readCacheMap();
    entry = entry || {};
    entry.at = Date.now();
    map[cacheKey(kw, scope, page)] = entry;
    writeCacheMap(map);
  }

  function removeCachedSearch(kw, scope, page){
    var map = readCacheMap();
    delete map[cacheKey(kw, scope, page)];
    writeCacheMap(map);
  }

  function clearSearchCache(){
    _memCache = {};
    try{ if(typeof writeFile === 'function') writeFile(CACHE_PATH, '{}'); }catch(e){}
  }

  /* ---------------- History & Favorites ---------------- */
  function history(){ var a = rj(HISTORY_KEY, []); return isArr(a) ? a : []; }
  function recordHistory(q){
    q = trim(q); if(!q) return;
    var a = history(), out = [q];
    for(var i = 0; i < a.length && out.length < 20; i++) if(a[i] !== q) out.push(a[i]);
    wj(HISTORY_KEY, out);
  }

  function favs(){ var a = rj(FAV_KEY, []); return isArr(a) ? a : []; }
  function isFav(hashOrMag){
    var key = normalizeHash(hashOrMag) || trim(hashOrMag).toLowerCase();
    if(!key) return false;
    var a = favs();
    for(var i = 0; i < a.length; i++){
      var ak = normalizeHash(a[i] && (a[i].hash || a[i].magnet)) || trim(a[i] && a[i].magnet).toLowerCase();
      if(ak === key) return true;
    }
    return false;
  }
  function toggleFav(item){
    if(!item) return 'toast://缺少资源';
    var hash = normalizeHash(item.hash || item.magnet || '');
    var mag = item.magnet || buildMagnet(hash, item.title || '', false);
    var key = hash || trim(mag).toLowerCase();
    if(!key) return 'toast://缺少磁力链接';
    var a = favs(), found = false, out = [];
    for(var i = 0; i < a.length; i++){
      var ak = normalizeHash(a[i] && (a[i].hash || a[i].magnet)) || trim(a[i] && a[i].magnet).toLowerCase();
      if(ak === key){ found = true; continue; }
      out.push(a[i]);
    }
    if(!found){
      out.unshift({
        hash: hash,
        title: cleanTitle(item.title || '未命名资源').slice(0, 180),
        magnet: mag,
        bytes: Number(item.bytes || 0),
        sizeText: s(item.sizeText || formatBytes(item.bytes)),
        source: s(item.source || ''),
        date: s(item.date || ''),
        favAt: Date.now()
      });
      if(out.length > 200) out = out.slice(0, 200);
    }
    wj(FAV_KEY, out);
    return found ? 'toast://已取消收藏' : 'toast://已收藏到磁力君.简';
  }

  /* ---------------- Cloud Handoff (100% Preserved Contracts) ---------------- */
  function getMode(){
    var m = gi(MODE_KEY, 'PikPak');
    if(m === 'PIKPAK') m = 'PikPak';
    if(m === '115生活') m = '115';
    if(m === '迅雷下载') m = '迅雷';
    return m;
  }
  function setMode(m){ si(MODE_KEY, m); return m; }

  function appInfo(rule){
    var raw = '';
    try{ raw = String(request('hiker://home@' + rule) || ''); }
    catch(e){ try{ raw = String(fetch('hiker://home@' + rule) || ''); }catch(e2){ raw = ''; } }
    if(!raw || raw === 'null') return null;
    var str = raw, p = str.indexOf('￥home_rule￥');
    if(p >= 0) str = str.substring(p + '￥home_rule￥'.length);
    else { p = str.indexOf('{'); if(p >= 0) str = str.substring(p); }
    return { name: rule, raw: raw, obj: parseJson(str, null) };
  }
  function installed(rule){ return !!appInfo(rule); }
  function appPages(inst){
    var p = inst && inst.obj && inst.obj.pages;
    if(!p) return [];
    return isArr(p) ? p : parseJson(p, []);
  }
  function bestPage(kind, inst){
    var ps = appPages(inst), best = null, score = -1;
    for(var i = 0; i < ps.length; i++){
      var x = ps[i] || {}, n = s(x.name), p = s(x.path);
      var txt = (n + ' ' + p + ' ' + s(x.rule)).toLowerCase(), v = 0;
      if(kind === 'guangya'){
        if(p.toLowerCase() === 'magnet') v += 120;
        if(/磁力|云添加|离线/.test(n)) v += 90;
        if(/magnet|cloud.?add|offline|addtask|add|diaoyong|fxlj/.test(txt)) v += 50;
      } else if(kind === '123'){
        if(/diaoyong|download|offline/.test(txt)) v += 80;
        if(/123|磁力|离线/.test(n + txt)) v += 40;
      }
      if(v > score && p){ score = v; best = x; }
    }
    return best;
  }
  function pageUrl(path, rule, params){
    var u = 'hiker://page/' + path + '?rule=' + rule + '&page=fypage';
    for(var k in params){
      if(Object.prototype.hasOwnProperty.call(params, k)) u += '&' + k + '=' + enc(params[k]);
    }
    return u;
  }

  function handoffUrl(magnet, mode){
    var m = trim(magnet).replace(/&amp;/gi, '&');
    if(!m) return 'toast://磁链为空';
    mode = mode || getMode();
    if(mode === '复制磁链') return 'copy://' + m;
    if(mode === '海阔视界') return m;
    if(mode === '查询元数据') return route('magnetMeta', { curl: m });
    if(mode === '115' || mode === '115.简'){
      var a115 = appInfo('115.简') || appInfo('115');
      if(!a115) return 'toast://未安装 115.简 小程序';
      return 'hiker://page/115Offline?rule=' + a115.name + '&page=fypage&add=' + enc(m);
    }
    if(mode === '迅雷'){
      if(!installed('迅雷')) return 'toast://未安装 迅雷 小程序';
      return 'hiker://page/diaoyong?rule=迅雷&page=fypage#' + m;
    }
    if(mode === 'PikPak'){
      if(!installed('PikPak')) return 'toast://未安装 PikPak 小程序';
      return 'hiker://page/fxlj?rule=PikPak&realurl=' + enc(m);
    }
    if(mode === '光鸭'){
      var gy = appInfo('光鸭云盘') || appInfo('光鸭');
      if(!gy) return 'toast://未安装 光鸭 小程序';
      try{ if(typeof setClipBoard === 'function') setClipBoard(m); else if(typeof copy === 'function') copy(m); }catch(e){}
      var pg = bestPage('guangya', gy);
      if(pg && pg.path) return pageUrl(pg.path, gy.name, { realurl: m, url: m, add: m, magnet: m, input: m });
      return 'hiker://search?s=' + m + '&rule=' + gy.name;
    }
    if(mode === '123'){
      var p123 = appInfo('123云盘') || appInfo('123网盘');
      if(!p123) return 'toast://未安装 123 云盘小程序';
      var p = bestPage('123', p123);
      if(p && p.path) return pageUrl(p.path, p123.name, { realurl: m, url: m, add: m, magnet: m, input: m, shareurl: m });
      return 'hiker://search?s=' + m + '&rule=' + p123.name;
    }
    return m;
  }

  function openResult(sourceName, itObj, mode){
    itObj = itObj || {};
    var m = trim(itObj.magnet || itObj.url || '');
    if(!m && itObj.hash) m = buildMagnet(itObj.hash, itObj.title || '', false);
    if(!m) return 'toast://资源链接为空';
    if(m.indexOf('magnet:?') !== 0 && m.indexOf('ed2k://') !== 0){
      var rule = findAdapter(sourceName);
      if(rule && rule.findAliUrl){
        try{
          var r = rule.findAliUrl(m);
          if(typeof r === 'string') m = r;
          else if(r && typeof r === 'object' && r.ciliUrl) m = r.ciliUrl;
        }catch(e){ return 'toast://' + sourceName + ' 解析失败：' + s(e && e.message || e); }
      }
    }
    if(!m) return 'toast://未解析到磁力链接';
    if(m.indexOf('magnet:?') !== 0 && m.indexOf('ed2k://') !== 0) return m.indexOf('http') === 0 ? 'web://' + m : m;
    return handoffUrl(m, mode || getMode());
  }

  function resultLongClicks(it){
    var payload = {
      hash: s(it.hash || ''),
      magnet: s(it.magnet || it.rawUrl || ''),
      title: s(it.title || ''),
      bytes: Number(it.bytes || 0),
      sizeText: s(it.sizeText || ''),
      source: s(it.source || ''),
      date: s(it.date || '')
    };
    var acts = [
      { title: '115.简', mode: '115' },
      { title: 'PikPak', mode: 'PikPak' },
      { title: '迅雷', mode: '迅雷' },
      { title: '光鸭', mode: '光鸭' },
      { title: '123', mode: '123' },
      { title: '查看元数据与截图', mode: '查询元数据' },
      { title: isFav(payload.hash || payload.magnet) ? '取消收藏' : '收藏磁链', fav: true },
      { title: '复制磁链', mode: '复制磁链' }
    ];
    var out = [];
    for(var i = 0; i < acts.length; i++){
      if(acts[i].fav){
        out.push({
          title: acts[i].title,
          js: $.toString(function(p){ return $.require('magnetjun').toggleFav(p); }, payload)
        });
      } else {
        out.push({
          title: acts[i].title,
          js: $.toString(function(src, p, md){ return $.require('magnetjun').openResult(src, p, md); }, payload.source, payload, acts[i].mode)
        });
      }
    }
    return out;
  }

  /* ---------------- UI Components ---------------- */
  function chip(title, active, url){
    return {
      title: s(title),
      url: url,
      col_type: 'scroll_button',
      extra: {
        lineVisible: false,
        backgroundColor: active ? BRAND : IDLE,
        textColor: active ? '#FFFFFF' : ''
      }
    };
  }

  function renderResultCard(it){
    var badges = detectBadges(it.title);
    var prefix = badges.length ? ('[' + badges.join('/') + '] ') : '';
    var title = prefix + cleanTitle(it.title || '未命名资源');
    var meta = [];
    if(it.source) meta.push(it.source);
    if(it.sizeText) meta.push(it.sizeText);
    if(it.seeders >= 0) meta.push('做种 ' + it.seeders);
    else if(it.hot > 0) meta.push('热度 ' + it.hot);
    if(it.files > 0) meta.push(it.files + ' 文件');
    if(it.date) meta.push(it.date);
    if(it.category && meta.length < 5) meta.push(it.category);
    var payload = {
      hash: s(it.hash || ''),
      magnet: s(it.magnet || it.rawUrl || ''),
      title: s(it.title || ''),
      bytes: Number(it.bytes || 0),
      sizeText: s(it.sizeText || ''),
      source: s(it.source || ''),
      date: s(it.date || '')
    };
    return {
      title: title,
      desc: meta.join(' · ') || '点击发送至 ' + getMode(),
      url: $('#noLoading#').lazyRule(function(src, p){
        return $.require('magnetjun').openResult(src, p);
      }, payload.source, payload),
      col_type: 'text_1',
      extra: {
        lineVisible: true,
        longClick: resultLongClicks(it)
      }
    };
  }

  function renderHeader(d, kw){
    var mode = getMode();
    var all = loadAdapters(), st = sourceState(), enCnt = 0;
    for(var i = 0; i < all.length; i++) if(isEngineEnabled(all[i], st)) enCnt++;

    d.push({
      title: '磁力君.简 · ' + enCnt + '/' + all.length + ' 引擎在线',
      desc: '点击直达 ' + mode + ' · 长按任意结果切换云盘或查截图',
      pic_url: localIcon('logo'),
      img: localIcon('logo'),
      col_type: 'icon_1_left_pic',
      url: route('magnetSources'),
      extra: { lineVisible: false }
    });
    d.push({
      title: '搜索',
      desc: '输入片名、番号、关键词或粘贴 magnet:// 链接',
      col_type: 'input',
      url: $.toString(function(){
        var q = String(input || '').trim();
        if(!q) return 'hiker://empty';
        if(/^magnet:\?/i.test(q) || /^[0-9a-f]{40}$/i.test(q)){
          var mag = /^magnet:\?/i.test(q) ? q : ('magnet:?xt=urn:btih:' + q.toLowerCase());
          return 'hiker://page/magnetMeta?rule=&simple=true&curl=' + encodeURIComponent(mag);
        }
        putMyVar('magnetjun_q', q);
        refreshPage(false);
        return 'hiker://empty';
      }),
      extra: {
        id: 'magnetjun_search_input',
        onChange: "putMyVar('magnetjun_q',input)",
        defaultValue: kw,
        titleVisible: true,
        backgroundColor: BRAND_LIGHT
      }
    });

    var icons = [
      { title: mode, icon: 'mode', url: 'select://' + JSON.stringify({
        title: '默认打开方式',
        options: ['PikPak', '115', '迅雷', '光鸭', '123', '复制磁链', '查询元数据', '海阔视界'],
        col: 2,
        js: $.toString(function(){
          setItem('magnetjun_open_mode_v1', input);
          refreshPage(false);
          return 'toast://已切换默认目标：' + input;
        })
      }) },
      { title: '搜索源', icon: 'sources', url: route('magnetSources') },
      { title: '收藏', icon: 'fav', url: route('magnetFavorites') },
      { title: '元数据', icon: 'meta', url: $('', '粘贴磁链或 40 位 Hash 查询信息与截图').input(function(){
        var v = String(input || '').trim();
        if(!v) return 'hiker://empty';
        if(/^[0-9a-f]{40}$/i.test(v)) v = 'magnet:?xt=urn:btih:' + v.toLowerCase();
        return 'hiker://page/magnetMeta?rule=&simple=true&curl=' + encodeURIComponent(v);
      }) },
      { title: '设置', icon: 'settings', url: route('magnetSettings') }
    ];
    for(var ii = 0; ii < icons.length; ii++){
      var ic = icons[ii];
      d.push({
        title: ic.title,
        pic_url: localIcon(ic.icon),
        img: localIcon(ic.icon),
        col_type: 'icon_5',
        url: ic.url,
        extra: { lineVisible: false }
      });
    }
  }

  function renderScopeBar(d, scope){
    d.push(chip('全部', scope === 'all', $('#noLoading#').lazyRule(function(){
      setItem('magnetjun_scope_v2', 'all');
      refreshPage(false);
      return 'hiker://empty';
    })));
    var cats = allCategories();
    for(var i = 0; i < cats.length; i++){
      var sc = cats[i];
      d.push(chip(sc.title, scope === sc.key, $('#noLoading#').lazyRule(function(k){
        setItem('magnetjun_scope_v2', k);
        refreshPage(false);
        return 'hiker://empty';
      }, sc.key)));
    }
    var all = loadAdapters(), st = sourceState();
    for(var j = 0; j < all.length; j++){
      var ad = all[j];
      if(!isEngineEnabled(ad, st)) continue;
      var ek = 'engine:' + ad.id;
      d.push(chip(ad.name, scope === ek, $('#noLoading#').lazyRule(function(k){
        setItem('magnetjun_scope_v2', k);
        refreshPage(false);
        return 'hiker://empty';
      }, ek)));
    }
  }

  function renderSortAndFilterBar(d, kw, scope, page){
    var sortMode = gi(SORT_KEY, 'smart');
    var sorts = [
      { k: 'smart', t: '综合' },
      { k: 'seeders', t: '热度/做种' },
      { k: 'size', t: '体积' },
      { k: 'date', t: '最新' }
    ];
    for(var i = 0; i < sorts.length; i++){
      d.push(chip(sorts[i].t, sortMode === sorts[i].k, $('#noLoading#').lazyRule(function(k){
        setItem('magnetjun_sort_v2', k);
        refreshPage(false);
        return 'hiker://empty';
      }, sorts[i].k)));
    }
    var pOn = gi(FILTER_PRECISE_KEY, '0') === '1';
    var sOn = gi(FILTER_SIZE_KEY, '0') === '1';
    var hOn = gi(FILTER_HQ_KEY, '0') === '1';
    d.push(chip('精准匹配', pOn, $('#noLoading#').lazyRule(function(){
      setItem('magnetjun_search_mode_v1', getItem('magnetjun_search_mode_v1', '0') === '1' ? '0' : '1');
      refreshPage(false);
      return 'hiker://empty';
    })));
    d.push(chip('≥500MB', sOn, $('#noLoading#').lazyRule(function(){
      setItem('magnetjun_filter_size_v2', getItem('magnetjun_filter_size_v2', '0') === '1' ? '0' : '1');
      refreshPage(false);
      return 'hiker://empty';
    })));
    d.push(chip('中字/高清', hOn, $('#noLoading#').lazyRule(function(){
      setItem('magnetjun_filter_hq_v2', getItem('magnetjun_filter_hq_v2', '0') === '1' ? '0' : '1');
      refreshPage(false);
      return 'hiker://empty';
    })));
    d.push(chip('刷新重搜', false, $('#noLoading#').lazyRule(function(q, sc, pg){
      $.require('magnetjun').removeCache(q, sc, pg);
      refreshPage(false);
      return 'toast://正在重新并发搜索';
    }, kw, scope, page)));
  }

  function renderEmptyHome(d){
    var h = history();
    if(h.length){
      d.push({
        title: '最近搜索',
        desc: '点击立即重搜 · 点右侧可清空',
        col_type: 'text_1',
        url: 'confirm://清空全部搜索历史？.js:' + $.toString(function(){
          clearItem('magnetjun_search_history_v1');
          refreshPage(false);
          return 'toast://已清空搜索历史';
        }),
        extra: { lineVisible: false }
      });
      for(var i = 0; i < Math.min(h.length, 10); i++){
        d.push(chip(h[i], false, $('#noLoading#').lazyRule(function(q){
          putMyVar('magnetjun_q', q);
          refreshPage(false);
          return 'hiker://empty';
        }, h[i])));
      }
    }
    var favList = favs();
    if(favList.length){
      d.push({
        title: '我的收藏（' + favList.length + '）',
        desc: '点击管理已收藏的磁力资源',
        pic_url: localIcon('fav'),
        img: localIcon('fav'),
        col_type: 'icon_1_left_pic',
        url: route('magnetFavorites'),
        extra: { lineVisible: false }
      });
    }
    d.push({
      title: '11 个直链高速引擎已就绪',
      desc: '已移除 7 个失效/拦截旧源；新增 Knaben、PirateBay、YTS、Sukebei、Nyaa、蜜柑计划、动漫花园，并将 BT4G 升级为 RSS、搜番升级为零二次请求直提 Hash。输入关键词即可并发搜索。',
      col_type: 'text_1',
      url: route('magnetSources'),
      extra: { lineVisible: false }
    });
  }

  function queryFromContext(){
    var q = '';
    try{ q = trim(getMyVar('magnetjun_q', '')); }catch(e){}
    if(!q) q = trim(param('searchTerms', ''));
    if(!q) q = trim(param('s', ''));
    if(!q) q = trim(param('kw', ''));
    if(!q) q = trim(param('q', ''));
    return q;
  }

  /* ---------------- Main Pages ---------------- */
  function search(){
    addListener('onClose', $.toString(function(){ clearMyVar('magnetjun_q'); }));
    var page = pageNo();
    var kw = queryFromContext();
    if(kw) putMyVar('magnetjun_q', kw);
    var scope = gi(SEARCH_SCOPE_KEY, 'all') || 'all';
    if(scope !== 'all' && !categoryTitle(scope) && scope.indexOf('engine:') !== 0){ scope = 'all'; si(SEARCH_SCOPE_KEY, 'all'); }

    var d = [];
    if(page === 1){
      renderHeader(d, kw);
      renderScopeBar(d, scope);
      if(!kw){
        renderEmptyHome(d);
        setResult(d);
        return;
      }
      recordHistory(kw);
      renderSortAndFilterBar(d, kw, scope, page);
    } else if(!kw){
      setResult([]);
      return;
    }

    var engines = selectEnginesForScope(scope, page);
    if(!engines.length){
      if(page === 1){
        d.push({
          title: page > 1 ? '当前源不支持翻页' : '没有可用搜索源',
          desc: '点击进入搜索源管理启用至少一个引擎',
          url: route('magnetSources'),
          col_type: 'text_1',
          extra: { lineVisible: false }
        });
      }
      setResult(d);
      return;
    }

    // Check 5-min session cache for instant sort/filter/mode re-render (0 network!)
    var cached = getCachedSearch(kw, scope, page);
    if(cached && isArr(cached.items)){
      var filtered = rankItems(applyFilters(cached.items, kw), kw, gi(SORT_KEY, 'smart'));
      if(page === 1){
        var ageSec = Math.max(0, Math.round((Date.now() - Number(cached.at || 0)) / 1000));
        d.push({
          title: '共 ' + filtered.length + ' 条结果（去重池 ' + cached.items.length + ' 条）',
          desc: '命中本地缓存（' + ageSec + 's 前 · 原耗时 ' + ((Number(cached.elapsedMs || 0) / 1000).toFixed(1)) + 's · 成功 ' + (cached.okCount || 0) + '/' + (cached.totalCount || engines.length) + ' 源）· 切换排序/筛选秒级重排',
          col_type: 'text_1',
          url: $('#noLoading#').lazyRule(function(q, sc, pg){
            $.require('magnetjun').removeCache(q, sc, pg);
            refreshPage(false);
            return 'hiker://empty';
          }, kw, scope, page),
          extra: { lineVisible: false }
        });
      }
      if(!filtered.length && page === 1){
        d.push({
          title: '当前筛选条件下无匹配结果',
          desc: '点击上方关闭「精准匹配」「≥500MB」或「中字/高清」查看全部 ' + cached.items.length + ' 条',
          col_type: 'text_1',
          url: 'hiker://empty',
          extra: { lineVisible: false }
        });
      } else {
        for(var ci2 = 0; ci2 < filtered.length; ci2++) d.push(renderResultCard(filtered[ci2]));
      }
      if(cached.errors && cached.errors.length && page === 1){
        d.push({
          title: '部分来源异常（' + cached.errors.length + '）',
          desc: cached.errors.join('；'),
          col_type: 'text_1',
          url: route('magnetSources'),
          extra: { lineVisible: false }
        });
      }
      setResult(d);
      return;
    }

    // Live concurrent streaming search
    var marker = 'magnetjun_loading_' + page + '_' + Date.now();
    d.push({
      title: '正在并发搜索 ' + engines.length + ' 个引擎…',
      desc: '第 ' + page + ' 页 · 结果按返回速度实时上屏',
      col_type: 'text_1',
      url: 'hiker://empty',
      extra: { id: marker, lineVisible: false }
    });
    setResult(d);

    var tasks = [];
    for(var j = 0; j < engines.length; j++){
      tasks.push({
        id: 'src@' + engines[j].id,
        param: { id: engines[j].id, name: engines[j].name, kw: kw, page: page },
        func: function(p){
          var t0 = Date.now();
          try{
            var ad = $.require('magnetjun').findAdapter(p.id);
            if(!ad) return { ok: false, id: p.id, name: p.name, ms: Date.now() - t0, error: '引擎不存在', list: [] };
            var list = ad.find(p.kw, p.page) || [];
            return { ok: true, id: p.id, name: p.name, ms: Date.now() - t0, list: list };
          }catch(e){
            return { ok: false, id: p.id, name: p.name, ms: Date.now() - t0, error: String(e && e.message || e), list: [] };
          }
        }
      });
    }

    var stateObj = {
      done: 0, total: tasks.length, okCount: 0,
      startAt: Date.now(), seen: {}, raw: [], errors: [], shown: 0,
      marker: marker, kw: kw, scope: scope, page: page
    };

    batchExecute(tasks, {
      param: stateObj,
      func: function(paramObj, id, error, res){
        paramObj.done++;
        if(res && res.ok && isArr(res.list)){
          paramObj.okCount++;
          var fresh = [];
          for(var k = 0; k < res.list.length; k++){
            var it = res.list[k];
            if(!it) continue;
            paramObj.raw.push(it);
            var key = it.hash ? ('h:' + it.hash) : ('u:' + trim(it.magnet || it.rawUrl).toLowerCase());
            if(!key || key === 'u:' || paramObj.seen[key]) continue;
            paramObj.seen[key] = 1;
            fresh.push(it);
          }
          var filteredFresh = applyFilters(fresh, paramObj.kw);
          if(filteredFresh.length){
            var cards = [];
            for(var fi = 0; fi < filteredFresh.length; fi++) cards.push(renderResultCard(filteredFresh[fi]));
            paramObj.shown += cards.length;
            addItemBefore(paramObj.marker, cards);
          }
        } else {
          var errName = (res && res.name) ? res.name : String(id || '').replace(/^src@/, '');
          var errMsg = (res && res.error) ? res.error : String(error || '请求失败');
          paramObj.errors.push(errName + '：' + errMsg);
        }

        if(paramObj.done >= paramObj.total){
          var merged = mergeAndDedup(paramObj.raw);
          var elapsedMs = Date.now() - paramObj.startAt;
          if(merged.length){
            putCachedSearch(paramObj.kw, paramObj.scope, paramObj.page, {
              elapsedMs: elapsedMs,
              okCount: paramObj.okCount,
              totalCount: paramObj.total,
              errors: paramObj.errors,
              items: merged
            });
          }
          var summaryCard = {
            title: merged.length
              ? ('搜索完成 · 去重 ' + merged.length + ' 条（' + (elapsedMs / 1000).toFixed(1) + 's）')
              : '没有搜索到资源',
            desc: (merged.length
              ? ('成功 ' + paramObj.okCount + '/' + paramObj.total + ' 源 · 点击上方「热度/体积/最新」立即秒排')
              : (paramObj.errors.length ? ('失败 ' + paramObj.errors.length + ' 源：' + paramObj.errors.join('；')) : '建议换个关键词或切换「全部」分组')) +
              (merged.length && paramObj.errors.length ? (' · 异常源：' + paramObj.errors.join('；')) : ''),
            col_type: 'text_1',
            url: merged.length ? 'hiker://empty' : route('magnetSources'),
            extra: { lineVisible: false }
          };
          if(paramObj.page === 1 && paramObj.shown === 0){
            addItemAfter('magnetjun_search_input', summaryCard);
          } else {
            addItemBefore(paramObj.marker, [summaryCard]);
          }
          try{ deleteItem(paramObj.marker); }catch(e1){}
        }
      }
    });
  }

  function home(){ search(); }

  function externalSearch(){
    var q = '';
    try{ q = trim(MY_KEYWORD); }catch(e){}
    if(!q) q = trim(param('searchTerms', ''));
    setResult([{
      title: '聚合搜索：' + q,
      desc: '在磁力君.简（11 个直链高速引擎）中并发搜索',
      pic_url: localIcon('logo'),
      img: localIcon('logo'),
      col_type: 'icon_1_left_pic',
      url: route('magnetSearch', { page: 'fypage', searchTerms: q }),
      extra: { lineVisible: false }
    }]);
  }

  function sourceAction(id, op){
    var ad = findAdapter(id);
    if(!ad) return 'toast://引擎不存在';
    if(op === 'toggle' || op === '启用' || op === '停用'){
      var st = sourceState();
      st[ad.id] = !isEngineEnabled(ad, st);
      saveSourceState(st);
      clearSearchCache();
      safeRefresh(false);
      return 'toast://' + (st[ad.id] ? '已启用 ' : '已停用 ') + ad.name;
    }
    if(op === 'top' || op === '置顶'){ moveSource(ad.id, 'top'); safeRefresh(false); return 'toast://已置顶 ' + ad.name; }
    if(op === 'up' || op === '上移一位' || op === '上移'){ moveSource(ad.id, 'up'); safeRefresh(false); return 'hiker://empty'; }
    if(op === 'down' || op === '下移一位' || op === '下移'){ moveSource(ad.id, 'down'); safeRefresh(false); return 'hiker://empty'; }
    if(op === 'bottom' || op === '置底'){ moveSource(ad.id, 'bottom'); safeRefresh(false); return 'hiker://empty'; }
    if(op === 'probe' || op === '立即测速'){
      var pr = probeSingleEngine(ad.id);
      safeRefresh(false);
      return pr.ok ? ('toast://' + ad.name + ' 正常 · ' + pr.ms + 'ms / ' + pr.count + ' 条') : ('toast://' + ad.name + ' 异常：' + pr.error);
    }
    if(op === 'copy' || op === '复制规则 JSON'){
      if(!ad.custom || !ad.rawRule) return 'toast://内置引擎无需导出';
      return 'copy://' + JSON.stringify(ad.rawRule, null, 2);
    }
    if(op === 'delete' || op === '删除自定义源' || op === '删除'){
      var dr = deleteCustomRule(ad.id);
      if(!dr.ok) return 'toast://' + dr.error;
      safeRefresh(false);
      return 'toast://已删除 ' + ad.name;
    }
    if(op === 'cats' || op === '修改分类'){
      var cats = allCategories(), cur = getEngineCategories(ad), opts = [];
      for(var i = 0; i < cats.length; i++){
        opts.push((cur.indexOf(cats[i].key) >= 0 ? '[✓] ' : '[ ] ') + cats[i].title);
      }
      return 'select://' + JSON.stringify({
        title: ad.name + ' · 所属分类',
        options: opts,
        col: 2,
        js: $.toString(function(eid){
          var title = String(input || '').replace(/^\[[^\]]*\]\s*/, '');
          return $.require('magnetjun').categoryToggleAction(eid, title);
        }, ad.id)
      });
    }
    return 'hiker://empty';
  }

  function categoryToggleAction(id, catTitle){
    var cats = allCategories(), targetKey = '';
    for(var i = 0; i < cats.length; i++){
      if(cats[i].title === catTitle){ targetKey = cats[i].key; break; }
    }
    if(!targetKey) return 'toast://未找到分类';
    var res = toggleEngineCategory(id, targetKey);
    if(!res.ok) return 'toast://' + res.error;
    safeRefresh(false);
    return 'toast://' + (res.active ? '已加入「' : '已移出「') + catTitle + '」';
  }

  var RULE_TEMPLATE = JSON.stringify({
    name: '示例RSS源',
    type: 'rss',
    searchUrl: 'https://example.com/search?q={q}&page={page}',
    categories: ['general'],
    page: true,
    desc: '支持 type: rss / json / html / script；JSON 可选 listPath/titleField/hashField/sizeField/seedersField'
  }, null, 2);

  function sources(){
    setTitle('磁力君.简 · 搜索源管理');
    var d = [], all = loadAdapters(), st = sourceState();
    var enCnt = 0, builtinCnt = 0, customCnt = 0;
    for(var i = 0; i < all.length; i++){
      if(isEngineEnabled(all[i], st)) enCnt++;
      if(all[i].builtin) builtinCnt++;
      else customCnt++;
    }

    var activeFilter = gi(SOURCE_FILTER_KEY, 'all') || 'all';
    if(activeFilter !== 'all' && activeFilter !== '__custom__' && !categoryTitle(activeFilter)){
      activeFilter = 'all'; si(SOURCE_FILTER_KEY, 'all');
    }

    d.push({
      title: '已启用 ' + enCnt + ' / ' + all.length + '（内置 ' + builtinCnt + ' · 自定义 ' + customCnt + '）',
      desc: '混合模式：内置 11 源稳定保底，支持单独导入、删除、排序与自定义分类。点击任意源打开操作菜单。',
      pic_url: localIcon('sources'),
      img: localIcon('sources'),
      col_type: 'icon_1_left_pic',
      url: 'hiker://empty',
      extra: { lineVisible: false }
    });

    var probeMarker = 'magnetjun_probe_marker';
    d.push(chip('＋ 导入规则', true, $('', '粘贴规则 JSON（单条/数组）或 HTTPS 订阅链接').input(function(){
      var r = $.require('magnetjun').importCustomRules(input);
      if(!r.ok) return 'toast://' + r.error;
      refreshPage(false);
      return 'toast://导入完成：新增 ' + r.added + '，更新 ' + r.updated + (r.skipped ? ('，跳过 ' + r.skipped) : '');
    })));
    d.push(chip('＋ 新建分类', false, $('', '输入新分类名称（如：私藏、纪录片）').input(function(){
      var r = $.require('magnetjun').addCategory(input);
      if(!r.ok) return 'toast://' + r.error;
      refreshPage(false);
      return 'toast://已创建分类：' + r.title;
    })));
    d.push(chip('并发测速', false, $('#noLoading#').lazyRule(function(){
      setItem('magnetjun_run_probe_once', '1');
      refreshPage(false);
      return 'hiker://empty';
    })));
    d.push(chip('禁用失效源', false, $('#noLoading#').lazyRule(function(){
      var raw = getItem('magnetjun_last_probe_v2', '');
      var res = null;
      try{ res = JSON.parse(raw || 'null'); }catch(e){}
      if(!res || !res.length) return 'toast://请先点击「并发测速」';
      var st2 = {};
      try{ st2 = JSON.parse(getItem('magnetjun_source_state_v1', '{}')); }catch(e2){}
      var disabled = 0;
      for(var i2 = 0; i2 < res.length; i2++){
        if(!res[i2].ok){ st2[res[i2].id] = false; disabled++; }
      }
      setItem('magnetjun_source_state_v1', JSON.stringify(st2));
      refreshPage(false);
      return 'toast://已禁用 ' + disabled + ' 个失效源';
    })));
    d.push(chip('全部启用', false, $('#noLoading#').lazyRule(function(){
      setItem('magnetjun_source_state_v1', '{}');
      refreshPage(false);
      return 'toast://已全部启用';
    })));
    d.push(chip('导出自定义', false, $('#noLoading#').lazyRule(function(){
      var txt = $.require('magnetjun').exportCustomRules();
      if(!txt) return 'toast://暂无自定义规则';
      copy(txt);
      return 'toast://已复制自定义规则 JSON';
    })));
    d.push(chip('恢复默认', false, 'confirm://重置启用状态、排序和分类覆盖？（保留自定义规则）.js:' + $.toString(function(){
      clearItem('magnetjun_source_state_v1');
      clearItem('magnetjun_source_order_v2');
      clearItem('magnetjun_source_cats_v2');
      clearItem('magnetjun_use_legacy_v2');
      clearItem('magnetjun_last_probe_v2');
      refreshPage(false);
      return 'toast://已恢复内置默认状态与顺序';
    })));

    // Category filter bar inside Sources Manager
    d.push(chip('全部 ' + all.length, activeFilter === 'all', $('#noLoading#').lazyRule(function(){
      setItem('magnetjun_sources_filter_v2', 'all');
      refreshPage(false);
      return 'hiker://empty';
    })));
    var cats = allCategories();
    for(var fci = 0; fci < cats.length; fci++){
      var cc = cats[fci];
      var cItem = chip(cc.title, activeFilter === cc.key, $('#noLoading#').lazyRule(function(k){
        setItem('magnetjun_sources_filter_v2', k);
        refreshPage(false);
        return 'hiker://empty';
      }, cc.key));
      if(!cc.builtin){
        cItem.extra.longClick = [{
          title: '删除分类「' + cc.title + '」',
          js: $.toString(function(k, t){
            var r = $.require('magnetjun').deleteCategory(k);
            if(!r.ok) return 'toast://' + r.error;
            refreshPage(false);
            return 'toast://已删除分类：' + t;
          }, cc.key, cc.title)
        }];
      }
      d.push(cItem);
    }
    d.push(chip('自定义 ' + customCnt, activeFilter === '__custom__', $('#noLoading#').lazyRule(function(){
      setItem('magnetjun_sources_filter_v2', '__custom__');
      refreshPage(false);
      return 'hiker://empty';
    })));

    var lastProbe = rj('magnetjun_last_probe_v2', []);
    var probeMap = {};
    if(isArr(lastProbe)){
      for(var pi = 0; pi < lastProbe.length; pi++) probeMap[lastProbe[pi].id] = lastProbe[pi];
    }

    var shouldProbe = gi('magnetjun_run_probe_once', '0') === '1';
    if(shouldProbe){
      ci('magnetjun_run_probe_once');
      d.push({
        title: '正在并发测速 ' + all.length + ' 个引擎…',
        desc: '使用关键词 "Avengers" 检测可用性与耗时',
        col_type: 'text_1',
        url: 'hiker://empty',
        extra: { id: probeMarker, lineVisible: false }
      });
    }

    var shown = 0;
    for(var j = 0; j < all.length; j++){
      var ad = all[j];
      if(activeFilter === '__custom__' && !ad.custom) continue;
      if(activeFilter !== 'all' && activeFilter !== '__custom__'){
        if(getEngineCategories(ad).indexOf(activeFilter) < 0) continue;
      }
      shown++;
      var on = isEngineEnabled(ad, st);
      var pr = probeMap[ad.id];
      var catLabels = engineCatLabels(ad);
      var pText = pr ? (pr.ok ? ('测速 ' + pr.ms + 'ms/' + pr.count + '条') : ('异常：' + pr.error)) : '';
      var descParts = [];
      descParts.push('分类：' + (catLabels.length ? catLabels.join('/') : '未分类'));
      if(ad.desc) descParts.push(ad.desc + (ad.page === false ? '（仅第1页）' : ''));
      if(pText) descParts.push(pText);

      var menuOpts = [on ? '停用' : '启用', '置顶', '上移一位', '下移一位', '修改分类', '立即测速'];
      if(ad.custom) menuOpts.push('复制规则 JSON', '删除自定义源');
      var lc = [
        { title: on ? '停用' : '启用', js: $.toString(function(id){ return $.require('magnetjun').sourceAction(id, 'toggle'); }, ad.id) },
        { title: '置顶', js: $.toString(function(id){ return $.require('magnetjun').sourceAction(id, 'top'); }, ad.id) },
        { title: '上移', js: $.toString(function(id){ return $.require('magnetjun').sourceAction(id, 'up'); }, ad.id) },
        { title: '下移', js: $.toString(function(id){ return $.require('magnetjun').sourceAction(id, 'down'); }, ad.id) },
        { title: '立即测速', js: $.toString(function(id){ return $.require('magnetjun').sourceAction(id, 'probe'); }, ad.id) }
      ];
      if(ad.custom) lc.push({ title: '删除', js: $.toString(function(id){ return $.require('magnetjun').sourceAction(id, 'delete'); }, ad.id) });

      d.push({
        title: '#' + (j + 1) + ' ' + (on ? '[启用] ' : '[停用] ') + ad.name + (ad.tag ? (' · ' + ad.tag) : ''),
        desc: descParts.join(' · '),
        col_type: 'text_1',
        url: 'select://' + JSON.stringify({
          title: ad.name + (ad.builtin ? '（内置源）' : '（自定义源）'),
          options: menuOpts,
          col: 2,
          js: $.toString(function(id){ return $.require('magnetjun').sourceAction(id, input); }, ad.id)
        }),
        extra: { lineVisible: true, longClick: lc }
      });
    }

    if(!shown){
      d.push({
        title: activeFilter === '__custom__' ? '暂未导入自定义规则' : '该分类下暂无引擎',
        desc: '点击上方「＋ 导入规则」粘贴 JSON 或订阅链接，或在任意引擎菜单中点「修改分类」',
        col_type: 'text_1',
        url: 'hiker://empty',
        extra: { lineVisible: false }
      });
    }

    d.push({
      title: '复制简易规则模板（RSS / JSON / HTML）',
      desc: '免写代码直接导入新磁力站；也兼容旧版 ciliSimpleRules JSON 脚本',
      col_type: 'text_1',
      url: 'copy://' + RULE_TEMPLATE,
      extra: { lineVisible: false }
    });
    setResult(d);

    if(shouldProbe && typeof batchExecute === 'function'){
      var pTasks = [];
      for(var k = 0; k < all.length; k++){
        pTasks.push({
          id: all[k].id,
          param: { id: all[k].id, name: all[k].name },
          func: function(p){
            var t0 = Date.now();
            try{
              var ad2 = $.require('magnetjun').findAdapter(p.id);
              var arr = ad2.find('Avengers', 1) || [];
              return { id: p.id, name: p.name, ok: true, ms: Date.now() - t0, count: arr.length };
            }catch(e){
              return { id: p.id, name: p.name, ok: false, ms: Date.now() - t0, count: 0, error: String(e && e.message || e) };
            }
          }
        });
      }
      batchExecute(pTasks, {
        param: { done: 0, total: pTasks.length, list: [], marker: probeMarker },
        func: function(po, id, err, res){
          po.done++;
          po.list.push(res || { id: id, ok: false, ms: 0, count: 0, error: String(err || '失败') });
          if(po.done >= po.total){
            setItem('magnetjun_last_probe_v2', JSON.stringify(po.list));
            try{ deleteItem(po.marker); }catch(e){}
            try{ refreshPage(false); }catch(e2){}
          }
        }
      });
    }
  }

  function favorites(){
    setTitle('磁力君.简 · 收藏夹');
    var d = [], list = favs();
    d.push({
      title: '我的收藏（' + list.length + '）',
      desc: '点击直接发送至 ' + getMode() + ' · 长按可切换云盘或取消收藏',
      pic_url: localIcon('fav'),
      img: localIcon('fav'),
      col_type: 'icon_1_left_pic',
      url: list.length ? ('confirm://清空全部收藏？.js:' + $.toString(function(){
        clearItem('magnetjun_favorites_v2');
        refreshPage(false);
        return 'toast://已清空收藏';
      })) : 'hiker://empty',
      extra: { lineVisible: false }
    });
    if(!list.length){
      d.push({
        title: '暂无收藏的磁力资源',
        desc: '在搜索结果上长按选择「收藏磁链」即可加入这里',
        col_type: 'text_center_1',
        url: 'hiker://empty',
        extra: { lineVisible: false }
      });
    } else {
      for(var i = 0; i < list.length; i++){
        d.push(renderResultCard(list[i]));
      }
    }
    setResult(d);
  }

  function settings(){
    setTitle('磁力君.简 · 设置');
    var d = [];
    d.push({
      title: '磁力君.简 V' + VERSION,
      desc: 'Build ' + BUILD + ' · 本地优先单文件核心 · 11 个直链高速引擎',
      pic_url: localIcon('logo'),
      img: localIcon('logo'),
      col_type: 'icon_1_left_pic',
      url: 'hiker://empty',
      extra: { lineVisible: false }
    });
    d.push({
      title: '默认打开方式',
      desc: getMode(),
      col_type: 'text_1',
      url: 'select://' + JSON.stringify({
        title: '默认打开方式',
        options: ['PikPak', '115', '迅雷', '光鸭', '123', '复制磁链', '查询元数据', '海阔视界'],
        col: 2,
        js: $.toString(function(){ setItem('magnetjun_open_mode_v1', input); refreshPage(false); return 'toast://已切换：' + input; })
      })
    });
    var sortMap = { smart: '综合', seeders: '热度/做种', size: '体积最大', date: '最新发布' };
    d.push({
      title: '默认排序方式',
      desc: sortMap[gi(SORT_KEY, 'smart')] || '综合',
      col_type: 'text_1',
      url: 'select://' + JSON.stringify({
        title: '默认排序方式',
        options: ['综合', '热度/做种', '体积最大', '最新发布'],
        col: 2,
        js: $.toString(function(){
          var m = { '综合': 'smart', '热度/做种': 'seeders', '体积最大': 'size', '最新发布': 'date' };
          setItem('magnetjun_sort_v2', m[input] || 'smart');
          refreshPage(false);
          return 'toast://已切换排序：' + input;
        })
      })
    });
    d.push({
      title: '单源请求超时',
      desc: (getTimeoutMs() / 1000).toFixed(1) + ' 秒',
      col_type: 'text_1',
      url: 'select://' + JSON.stringify({
        title: '单源超时时间',
        options: ['4.5 秒（极速）', '6.5 秒（均衡）', '10.0 秒（稳妥）'],
        col: 1,
        js: $.toString(function(){
          var v = input.indexOf('4.5') >= 0 ? '4500' : (input.indexOf('10.0') >= 0 ? '10000' : '6500');
          setItem('magnetjun_timeout_ms_v2', v);
          refreshPage(false);
          return 'toast://已设置超时：' + (Number(v) / 1000).toFixed(1) + 's';
        })
      })
    });
    d.push({
      title: '磁链附加公共 Tracker：' + (isTrackersOn() ? '已开启' : '已关闭（推荐）'),
      desc: '关闭时输出精简磁链，云盘调用更快；开启适合本地 BT 软件下载',
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(){
        var on = getItem('magnetjun_trackers_v2', '0') === '1';
        setItem('magnetjun_trackers_v2', on ? '0' : '1');
        refreshPage(false);
        return 'toast://' + (on ? '已关闭 Tracker 附加' : '已开启公共 Tracker 附加');
      })
    });
    d.push({
      title: '搜索源管理',
      desc: '启停 11 个内置直链引擎与并发测速',
      col_type: 'text_1',
      url: route('magnetSources')
    });
    d.push({
      title: '加载旧版 ciliSimpleRules 自定义源：' + (gi(LEGACY_OPT_KEY, '0') === '1' ? '已开启' : '已关闭'),
      desc: '默认关闭以免旧失效源拖慢并发搜索',
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(){
        var on = getItem('magnetjun_use_legacy_v2', '0') === '1';
        setItem('magnetjun_use_legacy_v2', on ? '0' : '1');
        refreshPage(false);
        return 'toast://' + (on ? '已关闭旧版配置' : '已开启旧版配置兼容');
      })
    });
    d.push({
      title: '清空 5 分钟搜索缓存',
      desc: '立即释放本地缓存并重查最新数据',
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(){
        $.require('magnetjun').clearSearchCache();
        return 'toast://已清空搜索缓存';
      })
    });
    d.push({
      title: '清空搜索历史',
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(){
        clearItem('magnetjun_search_history_v1');
        return 'toast://已清空搜索历史';
      })
    });
    d.push({
      title: '外部搜索调用合同',
      desc: 'hiker://page/magnetSearch?rule=磁力君.简&page=fypage&searchTerms=<关键词>',
      col_type: 'text_1',
      url: 'copy://hiker://page/magnetSearch?rule=磁力君.简&page=fypage&searchTerms=',
      extra: { lineVisible: false }
    });
    setResult(d);
  }

  function meta(){
    setTitle('磁力君.简 · 元数据预览');
    var raw = param('curl', '');
    var hash = normalizeHash(raw);
    var m = /^magnet:\?/i.test(raw) ? raw : buildMagnet(hash, '', false);
    var d = [];
    if(!m){
      d.push({ title: '缺少磁力链接', desc: '请从搜索结果长按或手动粘贴磁链进入', col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } });
      setResult(d);
      return;
    }

    var infoName = '', infoSize = 0, infoCount = 0, infoType = '';
    var shots = [];
    var errMsg = '';
    try{
      var json = parseJson(httpFetch('https://whatslink.info/api/v1/link?url=' + enc(m), { timeout: 7000 }), null);
      if(json && json.name){
        infoName = cleanTitle(json.name);
        infoSize = Number(json.size || 0);
        infoCount = Number(json.count || 0);
        infoType = s(json.type || json.file_type || '');
        if(isArr(json.screenshots)){
          for(var i = 0; i < json.screenshots.length; i++){
            var sc = json.screenshots[i] && json.screenshots[i].screenshot;
            if(sc) shots.push(sc);
          }
        }
      } else if(json && json.error){
        errMsg = s(json.error);
      }
    }catch(e){
      errMsg = s(e && e.message || e);
    }

    d.push({
      title: infoName || (hash ? ('BTIH ' + hash) : '磁力链接'),
      desc: [infoSize > 0 ? ('大小 ' + formatBytes(infoSize)) : '', infoCount > 0 ? (infoCount + ' 个文件') : '', infoType].filter(Boolean).join(' · ') || (errMsg ? ('元数据暂不可用：' + errMsg) : '暂无元数据'),
      col_type: 'text_1',
      url: 'copy://' + m,
      extra: { lineVisible: false }
    });

    var payload = { hash: hash, magnet: m, title: infoName || ('BTIH ' + hash.slice(0, 12)), bytes: infoSize, sizeText: formatBytes(infoSize), source: '元数据' };
    var btns = [
      { title: '115.简', url: $('#noLoading#').lazyRule(function(p){ return $.require('magnetjun').openResult('元数据', p, '115'); }, payload), hi: true },
      { title: 'PikPak', url: $('#noLoading#').lazyRule(function(p){ return $.require('magnetjun').openResult('元数据', p, 'PikPak'); }, payload), hi: true },
      { title: '迅雷', url: $('#noLoading#').lazyRule(function(p){ return $.require('magnetjun').openResult('元数据', p, '迅雷'); }, payload), hi: false },
      { title: isFav(hash || m) ? '取消收藏' : '收藏', url: $('#noLoading#').lazyRule(function(p){ return $.require('magnetjun').toggleFav(p); }, payload), hi: false },
      { title: '复制磁链', url: 'copy://' + m, hi: false }
    ];
    for(var bi = 0; bi < btns.length; bi++){
      d.push({
        title: btns[bi].title,
        url: btns[bi].url,
        col_type: 'flex_button',
        extra: { lineVisible: false, backgroundColor: btns[bi].hi ? BRAND : IDLE, textColor: btns[bi].hi ? '#FFFFFF' : '' }
      });
    }

    if(shots.length){
      d.push({ title: '云端预览图（' + shots.length + '）', col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } });
      for(var si2 = 0; si2 < shots.length; si2++){
        d.push({ title: '预览 ' + (si2 + 1), pic_url: shots[si2], url: shots[si2], col_type: 'pic_1_full', extra: { lineVisible: false } });
      }
    }
    setResult(d);
  }

  function info(){
    return {
      version: VERSION,
      build: BUILD,
      name: RULE_NAME,
      builtinSources: builtInAdapters().length,
      legacyConfig: (typeof fileExist === 'function' ? fileExist(LEGACY_CONFIG) : false)
    };
  }

  function module(){
    return {
      home: home,
      search: search,
      externalSearch: externalSearch,
      sources: sources,
      favorites: favorites,
      settings: settings,
      meta: meta,
      openResult: openResult,
      handoffUrl: handoffUrl,
      toggleFav: toggleFav,
      findAdapter: findAdapter,
      loadAdapters: loadAdapters,
      importCustomRules: importCustomRules,
      deleteCustomRule: deleteCustomRule,
      exportCustomRules: exportCustomRules,
      moveSource: moveSource,
      resetSourceOrder: resetSourceOrder,
      allCategories: allCategories,
      getEngineCategories: getEngineCategories,
      addCategory: addCategory,
      deleteCategory: deleteCategory,
      toggleEngineCategory: toggleEngineCategory,
      probeSingleEngine: probeSingleEngine,
      sourceAction: sourceAction,
      categoryToggleAction: categoryToggleAction,
      removeCache: removeCachedSearch,
      clearSearchCache: clearSearchCache,
      info: info,
      version: VERSION,
      build: BUILD,
      _engines: builtInAdapters,
      _parsers: {
        knaben: parseKnaben,
        bt4g: parseBT4GRss,
        apibay: parseApiBay,
        yts: parseYTS,
        ciliduo: parseCiLiDuo,
        sofan: parseSoFan,
        nyaa: parseNyaaRss,
        btdig: parseBTDigg,
        mikan: parseMikanRss,
        dmhy: parseDmhyRss
      },
      _helpers: {
        normalizeHash: normalizeHash,
        base32ToHex: base32ToHex,
        buildMagnet: buildMagnet,
        parseSizeToBytes: parseSizeToBytes,
        formatBytes: formatBytes,
        parseDateInfo: parseDateInfo,
        mergeAndDedup: mergeAndDedup,
        rankItems: rankItems,
        applyFilters: applyFilters,
        selectEnginesForScope: selectEnginesForScope,
        detectBadges: detectBadges,
        isSpamTitle: isSpamTitle
      }
    };
  }

  return { module: module, info: info, version: VERSION, build: BUILD };
})();
var MagnetJunLocal = MagnetJun;
