(function(){

/* Tiankong MyAv V1.0.0-test.3 (Build 20003) — Midnight-Cobalt UI + 6 Channels + Full Magnet/Filter/Index Recovery + Shared JAV Playback Engine */
var MyAvV1 = (function(){
  var VERSION = "1.0.0-test.3";
  var BUILD = 20003;
  var DIR = "hiker://files/tiankong/MyAv";
  var CORE_PATH = "hiker://files/tiankong/MyAv/main.js";
  var SHARED_PB_PATH = "hiker://files/tiankong/shared/jav-playback/main.js";
  var UA = 'Mozilla/5.0 (Windows NT 10.0)';
  var ICON_B64 = {"logo":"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","filter":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAE4ElEQVR42u2dTW7bRhTHcwitKYnlDXSGJJsahj9i2VLYUldQC9hZqIfgDepj1FDWAtrsuoqrVLYsR0qXghNkkZn0MZQt2wr8hnxDjaX/A/6AN5aN3284M/wQ35MnKBQKhUIJVhBNvCAah0E0joNo3P3/534QjadBNFZBNNbBz/N5r39YlJ/u5vJ+wkUZ3c7LkfYX5uImzVtRfvNi6jcv+n7zous3h7HfHIZ+Y+i5Dr0URJN2EE16CeTvxW34dzL8lsZ1en5j2PYbw5I74Fs02idxEE1UEE30CsOfj/Ibw7i67KMiaE06N+DXBn6SapJzVT047ywDfC1o0VQzA7+W8HX14Dq96sF5rSj4YdCaH/VrD38WOhpC2/DbQWsePOAvSBvwlwffjoR02gH8A2b2zyih5IKLOd8MPkVV989qEgKw2zGHP0tPYp8P+Nngz9LJc4arAD8X/NlU5GW5thMDfm7431I/i7NcWFOALwJfV+sDVa0PSiYC2oAvBj9JpT5omwjoAb4ofEqPC98DfHH4s3gMAcmdLMCXh08JOQJiwLcCnxJzBHQB3wp8XdkbdDkC+oBvBT6lzxEwlYK/+dt/+uTNJ/3ps9KPreh/Pvnro9549V4Kvq7s/TvlCFBS8B8j+EUivivBDD5FcQSITDs08lel6EgQgJ/kYQFCc/4qjP75o0ACvqGAfAvuygrIAd9AQP7dzkpOQTnhMwXIbDU3Oyu2CAvAZwmQ3Odvdj6sxjZUCH7lRRYBOMkSg28uAPBF4ZsJAHxx+JUX75gCAN8KfJ4AwLcGP4MAwJeEbygA8KXhGwgAfBvwmQIA3xb88m4WAYAvBt9cgGX4zw8n+vj1R/336Is+/aAKDf3N4+6VfvbrZWHwzQQUAH8Z4BeJeLpIggX4fAEFTDs08pcNf5bfu1eFwC/v9hkCCprzXRj980dBEfAzCrCz4DopwDL8DALs7Xacm4IKgG8owO5W8/nh2J1F+JfLQuAbCChmn08SlrkNpZFfJPzyDksATrJswTcXAPii8M0EAL44fL4AwLcCnycA8K3BL+/887AAwLcHP6MAwJeCn0EA4EvCNxQA+NLwy9tsAYBvAz5TgDvw6cFYekA2y8O99Dt//HmlfzwaOQPfTIAD8CWeqqbPuCdhSfD5AhyYdmjkSxUdCS7A5wlwZM6X/E4BfZYL8HMKKHbBFRfgAHxv+zSrgOJ3O+JTkAPwuQKUC1vNjSPBRfhw5AR8b/tUcQRMXdnnbxxdJqM31zbUHfiUKUdAHydZVuBrb+u0zxHQBXwr8CldhoCkZwrgy8OnxBwBIeBbgU95+JVl1C0I8K3Ap/DeoJt2CwJ8Wfj8F3mnrZoAXw4+pW0ioJS2agJ8GfjK23pr1nss7ZMF+Pnha2/rrdnLu6moSVnaJwvw88Gn0Z+t4Rs1KQP8XPAp+Rq9pU3KAD8b/HwtTFIBtbRJGeCbwaepR6a7HnWIA3wj+BTZrnrUnAzw2fDtdNNLJAD+cuBfS9g/C9POQIB/f86328xzTkKNmpQB/s1uR2zBNRTRuT4a1vckq/iGznckeNQnK23VtE7XduLMZ7hWRNQHJWrVRN2CVvmSMl3VNL6wVnRRtyBqWEM9U6htB3WOoOYF9P78RwBf0dMLdAOd7uHSbUS6k8W+mYJCoVAoFLO+AiEM/ZuifQieAAAAAElFTkSuQmCC","actress":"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","rank":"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","category":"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","mine":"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","search":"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","play":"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","magnet":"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","settings":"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"};

  var DEFAULT_BASE = 'https://javlist.me';
  var DEFAULT_SUBHOSTS = {
    uncensored: 'https://myav.u10.mp23.top',
    fc2: 'https://fc2-bt.top',
    fc2Alt: 'https://myav.f04.ukt3.top',
    vod: 'https://myav.v03.tmak.top'
  };
  var BASE_KEY = 'myav_base_v1';
  var SUBHOSTS_KEY = 'myav_subhosts_v2';
  var FAVORITE_PATH = 'hiker://files/rules/MyAv/favorites.json';
  var ACTOR_FAVORITE_PATH = 'hiker://files/rules/MyAv/actor_favorites.json';
  var HISTORY_PATH = 'hiker://files/rules/MyAv/history.json';
  var HOME_CACHE_KEY = 'myav_home_html_v1';
  var HOME_CACHE_TS_KEY = 'myav_home_html_ts_v1';
  var SEARCH_HISTORY_KEY = 'myav_search_history_v1';
  var CUSTOM_SEARCH_KEY = 'myav_custom_search_v1';

  /* Local 96x96 PNG materializer */
  var _iconCache = {};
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
            try{ fos.write(bytes); fos.flush(); }finally{ try{ fos.close(); }catch(e0){} }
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

  function s(v){ return v===undefined||v===null ? '' : String(v); }
  function trim(v){ return s(v).replace(/^\s+|\s+$/g, ''); }
  function decode(v){
    return s(v)
      .replace(/&amp;/ig,'&').replace(/&#38;/ig,'&')
      .replace(/&quot;/ig,'"').replace(/&#39;|&apos;|&#x27;/ig,"'")
      .replace(/&nbsp;/ig,' ').replace(/&#x2F;/ig,'/')
      .replace(/&lt;/ig,'<').replace(/&gt;/ig,'>');
  }
  function strip(v){
    return trim(decode(s(v)
      .replace(/<br\s*\/?\s*>/ig, '\n')
      .replace(/<script\b[\s\S]*?<\/script>/ig, ' ')
      .replace(/<style\b[\s\S]*?<\/style>/ig, ' ')
      .replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' '));
  }
  function getBase(){
    try{
      var b = trim(getItem(BASE_KEY, DEFAULT_BASE));
      return /^https?:\/\//i.test(b) ? b.replace(/\/+$/, '') : DEFAULT_BASE;
    }catch(e){ return DEFAULT_BASE; }
  }
  function origin(u){ var m = s(u).match(/^(https?:\/\/[^\/?#]+)/i); return m ? m[1] : getBase(); }
  function abs(u, base){
    u = decode(trim(u)).replace(/\\\//g, '/');
    base = base || getBase();
    if(!u || /^javascript:/i.test(u) || u === '#' || u.charAt(0) === '#') return '';
    if(/^https?:\/\//i.test(u)) return u;
    if(/^\/\//.test(u)) return 'https:' + u;
    if(u.charAt(0) === '?') return s(base).replace(/[?#].*$/, '') + u;
    var o = origin(base);
    if(u.charAt(0) === '/') return o + u;
    return s(base).replace(/[?#].*$/, '').replace(/[^\/]*$/, '') + u;
  }
  function headers(ref){ return { 'User-Agent': UA, 'Referer': ref || (getBase() + '/'), 'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.6' }; }
  function image(u, ref){
    u = abs(u, ref || getBase());
    if(!u) return '';
    return u + '@headers=' + JSON.stringify({ 'User-Agent': UA, 'Referer': ref || (getBase() + '/') });
  }
  function safeDecode(v){ try{ return decodeURIComponent(s(v)); }catch(e){ return s(v); } }
  function param(name, def){
    try{
      if(typeof MY_PARAMS==='object' && MY_PARAMS && MY_PARAMS[name]!=null && s(MY_PARAMS[name])!==''){
        return s(MY_PARAMS[name]);
      }
    }catch(e){}
    try{
      if(typeof getParam === 'function'){
        var gp = s(getParam(name, ''));
        if(gp) return gp;
      }
    }catch(e2){}
    var u = s(typeof MY_URL==='undefined'?'':MY_URL);
    var re = new RegExp('[?&]' + name.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&') + '=([^&#]*)');
    var m = u.match(re);
    return m ? safeDecode(m[1].replace(/\+/g,' ')) : (def || '');
  }
  function page(path, params){
    var title = 'MyAv';
    try{ if(MY_RULE && MY_RULE.title) title = MY_RULE.title; }catch(e){}
    var a = ['rule=' + encodeURIComponent(title), 'simple=true'];
    params = params || {};
    for(var k in params){
      if(Object.prototype.hasOwnProperty.call(params, k) && params[k] !== undefined && params[k] !== null && s(params[k]) !== ''){
        a.push(encodeURIComponent(k) + '=' + encodeURIComponent(s(params[k])));
      }
    }
    return 'hiker://page/' + path + '?' + a.join('&');
  }
  function currentPage(){ try{ return parseInt(typeof MY_PAGE!=='undefined'?MY_PAGE:1, 10) || 1; }catch(e){ return 1; } }

  /* Pure-JS Base64 / Base64URL UTF-8 Decoder (Rhino & Node VM safe) */
  var B64_MAP = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
  function b64DecodeBytes(input){
    var str = s(input).replace(/[\r\n\s]/g, '').replace(/-/g, '+').replace(/_/g, '/');
    while(str.length % 4 !== 0) str += '=';
    var out = [], i = 0, a, b, c, d, bits;
    for(i=0;i<str.length;i+=4){
      a = B64_MAP.indexOf(str.charAt(i));
      b = B64_MAP.indexOf(str.charAt(i + 1));
      c = str.charAt(i + 2) === '=' ? -1 : B64_MAP.indexOf(str.charAt(i + 2));
      d = str.charAt(i + 3) === '=' ? -1 : B64_MAP.indexOf(str.charAt(i + 3));
      if(a < 0 || b < 0) continue;
      bits = (a << 18) | (b << 12) | ((c < 0 ? 0 : c) << 6) | (d < 0 ? 0 : d);
      out.push((bits >> 16) & 255);
      if(c >= 0) out.push((bits >> 8) & 255);
      if(d >= 0) out.push(bits & 255);
    }
    return out;
  }
  function b64DecodeUtf8(input){
    var bytes = b64DecodeBytes(input);
    if(!bytes.length) return '';
    var pct = '', i, h;
    for(i=0;i<bytes.length;i++){
      h = bytes[i].toString(16);
      pct += '%' + (h.length < 2 ? '0' + h : h);
    }
    try{ return decodeURIComponent(pct); }catch(e){
      var raw = '';
      for(i=0;i<bytes.length;i++) raw += String.fromCharCode(bytes[i]);
      return raw;
    }
  }
  function unboxHtml(html){
    var raw = s(html);
    if(!raw || raw.indexOf('atob(') < 0) return raw;
    return raw.replace(/<script\b[^>]*>([\s\S]*?)<\/script>/ig, function(whole, body){
      if(!/\batob\s*\(/i.test(body)) return whole;
      if(!/(?:innerHTML|document\.write|document\.title|decodedContent)/i.test(body)) return whole;
      var parts = [], re = /\batob\s*\(\s*["']([A-Za-z0-9+/=_-]{8,})["']\s*\)/ig, m, dec, hasTitle = /document\.title\s*=/i.test(body);
      while((m = re.exec(body)) !== null){
        dec = b64DecodeUtf8(m[1]);
        if(dec) parts.push(dec);
      }
      if(!parts.length) return whole;
      if(hasTitle && parts[0].indexOf('<') < 0){
        return '<title>' + parts[0] + '</title>' + (parts.length > 1 ? ('\n<!-- ' + parts.slice(1).join(' | ') + ' -->') : '');
      }
      return parts.join('\n');
    });
  }

  /* Dynamic Sub-Site Resolution (无码 u10 / FC2 f04 / VOD v03 via sexbt.top) */
  function readSubHosts(){
    var def = {
      uncensored: DEFAULT_SUBHOSTS.uncensored,
      fc2: DEFAULT_SUBHOSTS.fc2,
      fc2Alt: DEFAULT_SUBHOSTS.fc2Alt,
      vod: DEFAULT_SUBHOSTS.vod,
      ts: 0
    };
    try{
      var j = JSON.parse(getItem(SUBHOSTS_KEY, '') || '');
      if(j && typeof j === 'object'){
        if(/^https?:\/\//i.test(s(j.uncensored))) def.uncensored = s(j.uncensored).replace(/\/+$/, '');
        if(/^https?:\/\//i.test(s(j.fc2))) def.fc2 = s(j.fc2).replace(/\/+$/, '');
        if(/^https?:\/\//i.test(s(j.fc2Alt))) def.fc2Alt = s(j.fc2Alt).replace(/\/+$/, '');
        if(/^https?:\/\//i.test(s(j.vod))) def.vod = s(j.vod).replace(/\/+$/, '');
        def.ts = parseInt(j.ts, 10) || 0;
      }
    }catch(e){}
    return def;
  }
  function extractDynamicSubHost(html, markerRe){
    var m = s(html).match(markerRe);
    if(!m) return '';
    return 'https://myav.' + m[1];
  }
  function refreshSubHosts(){
    var cur = readSubHosts();
    var probes = [
      ['uncensored', 'https://aahgbb.sexbt.top/10/uncensoredabc.html', /\.(u10\.[a-z0-9.-]+)/i],
      ['fc2Alt',     'https://aahgbb.sexbt.top/04/abc.html',           /\.(f04\.[a-z0-9.-]+)/i],
      ['vod',        'https://aahgbb.sexbt.top/03/abc.html',           /\.(v03\.[a-z0-9.-]+)/i]
    ];
    for(var i=0;i<probes.length;i++){
      try{
        var r = s(fetch(probes[i][1], { timeout: 7000, headers: headers(probes[i][1]) }));
        var host = extractDynamicSubHost(r, probes[i][2]);
        if(host) cur[probes[i][0]] = host;
      }catch(e){}
    }
    cur.ts = new Date().getTime();
    try{ setItem(SUBHOSTS_KEY, JSON.stringify(cur)); }catch(e2){}
    return cur;
  }
  function getSubBase(kind, force){
    var cur = readSubHosts(), now = new Date().getTime();
    if(force || (cur.ts && now - cur.ts > 24 * 60 * 60 * 1000)){
      cur = refreshSubHosts();
    }
    if(kind === 'fc2') return cur.fc2 || cur.fc2Alt || DEFAULT_SUBHOSTS.fc2;
    if(kind === 'fc2Alt') return cur.fc2Alt || DEFAULT_SUBHOSTS.fc2Alt;
    if(kind === 'vod') return cur.vod || DEFAULT_SUBHOSTS.vod;
    return cur.uncensored || DEFAULT_SUBHOSTS.uncensored;
  }

  function isBadHtml(h){
    var raw = s(h), l = raw.toLowerCase();
    return raw.length < 200 || l.indexOf('just a moment') >= 0 || l.indexOf('cf-chl-') >= 0 || l.indexOf('attention required') >= 0;
  }
  function fetchHtml(url, timeout){
    var h = '';
    try{ h = s(fetch(url, { timeout: timeout || 9000, headers: headers(url) })); }catch(e){ h = ''; }
    if(isBadHtml(h)){
      try{ if(typeof fetchCodeByWebView === 'function') h = s(fetchCodeByWebView(url, { timeout: 14000, headers: headers(url) })); }catch(e2){}
    }
    return unboxHtml(h);
  }
  function fetchRendered(url){
    try{ if(typeof fetchCodeByWebView === 'function') return unboxHtml(s(fetchCodeByWebView(url, { timeout: 15000, headers: headers(url) }))); }catch(e){}
    return '';
  }

  function homeHtml(force){
    var now = new Date().getTime(), old = '', ts = 0;
    try{ old = getItem(HOME_CACHE_KEY, ''); ts = parseInt(getItem(HOME_CACHE_TS_KEY, '0'), 10) || 0; }catch(e){}
    if(!force && old && now - ts < 20 * 60 * 1000) return old;
    var h = fetchHtml(getBase() + '/');
    if(h && h.length > 500 && !isBadHtml(h)){
      try{ setItem(HOME_CACHE_KEY, h); setItem(HOME_CACHE_TS_KEY, String(now)); }catch(e2){}
      return h;
    }
    return old || h;
  }

  /* Image & HTML Helpers */
  function isPlaceholderImage(u){
    var x = decode(s(u)).toLowerCase();
    if(!x || /^data:image\/(?:gif|svg\+xml)/i.test(x)) return true;
    x = x.replace(/[?#].*$/, '');
    if(/\/themes\/thumbnail\.png$/i.test(x)) return true;
    return /(?:^|[\/_\-.])(loading|loader|lazy|placeholder|blank|spacer|transparent|noimage|no-image|no_image|nopic|no-pic|no_pic|default|favicon|logo|avatar)(?:[\/_\-.]|$)/i.test(x);
  }
  function attrValue(raw, name){
    var re = new RegExp('(?:^|\\s)' + name.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&') + '\\s*=\\s*["\\\']([^"\\\']+)["\\\']', 'i');
    var m = s(raw).match(re);
    return m ? decode(m[1]) : '';
  }
  function imageCandidates(raw, base){
    raw = s(raw); base = base || getBase();
    var out = [], seen = {}, attrs = ['data-original','data-src','data-lazy-src','data-lazy','data-url','data-echo','data-cover','data-thumb','src'], i, v;
    function add(x){ x = abs(trim(x), base); if(!x || seen[x]) return; seen[x] = 1; out.push(x); }
    for(i=0;i<attrs.length;i++){ v = attrValue(raw, attrs[i]); if(v) add(v); }
    v = attrValue(raw, 'srcset');
    if(v){
      var ss = v.split(','), j, part;
      for(j=ss.length-1;j>=0;j--){ part = trim(ss[j]).split(/\s+/)[0]; if(part) add(part); }
    }
    var sm = raw.match(/(?:background-image\s*:\s*url|url)\(\s*["']?([^"')]+)["']?\s*\)/i);
    if(sm) add(sm[1]);
    return out;
  }
  function attrImage(raw, base){
    var a = imageCandidates(raw, base), i;
    for(i=0;i<a.length;i++) if(!isPlaceholderImage(a[i])) return a[i];
    return a.length && !isPlaceholderImage(a[0]) ? a[0] : '';
  }
  function imagesIn(html, base){
    var out = [], seen = {}, re = /<img\b[^>]*>/ig, m, a, i, u;
    while((m = re.exec(s(html))) !== null){
      a = imageCandidates(m[0], base);
      for(i=0;i<a.length;i++){
        u = a[i];
        if(!u || seen[u] || isPlaceholderImage(u)) continue;
        seen[u] = 1;
        out.push({ url: u, tag: m[0], index: m.index });
      }
    }
    return out;
  }
  function bestImageFromHtml(html, base, code){
    var a = imagesIn(html, base), best = null, i, x, t, u, score, norm = s(code).toLowerCase().replace(/[^a-z0-9]/g, '');
    for(i=0;i<a.length;i++){
      x = a[i]; t = s(x.tag).toLowerCase(); u = s(x.url).toLowerCase(); score = 0;
      if(/data-original|data-src|data-lazy-src|data-cover/.test(t)) score += 60;
      if(/cover|poster|thumb|movie|detail|pic|image|myavimg/.test(t + u)) score += 30;
      if(norm && u.replace(/[^a-z0-9]/g, '').indexOf(norm) >= 0) score += 80;
      if(/sample|preview/.test(t + u)) score -= 25;
      if(!best || score > best.score) best = { url: x.url, score: score };
    }
    return best ? best.url : '';
  }

  function allAnchors(html, base){
    var raw = s(html), out = [], re = /<a\b([^>]*)href=["']([^"']+)["']([^>]*)>([\s\S]*?)<\/a>/ig, m;
    while((m = re.exec(raw)) !== null){
      var text = strip(m[4]), href = abs(m[2], base || getBase());
      if(!href || !text) continue;
      out.push({ text: text, href: href, raw: m[0], index: m.index });
    }
    return out;
  }
  function findLink(html, label, base){
    var a = allAnchors(html, base), i, exact = '', fuzzy = '';
    for(i=0;i<a.length;i++){
      if(a[i].text === label){ exact = a[i].href; break; }
      if(!fuzzy && a[i].text.indexOf(label) >= 0) fuzzy = a[i].href;
    }
    return exact || fuzzy || '';
  }
  function segment(html, start, end){
    var raw = s(html), i = raw.indexOf(start);
    if(i < 0) return '';
    var j = end ? raw.indexOf(end, i + start.length) : -1;
    if(j < 0) j = Math.min(raw.length, i + 18000);
    return raw.substring(i, j);
  }

  /* Balanced Tag Helper for Nested <div> Extraction */
  function extractDivBlocksByClass(html, classPart){
    var raw = s(html), out = [], openRe = new RegExp('<div\\b[^>]*class=["\'][^"\']*\\b' + classPart + '\\b[^"\']*["\'][^>]*>', 'ig'), m, tagRe = /<\/?div\b[^>]*>/ig, depth, t;
    while((m = openRe.exec(raw)) !== null){
      depth = 1;
      tagRe.lastIndex = m.index + m[0].length;
      while(depth > 0 && (t = tagRe.exec(raw)) !== null){
        if(/^<\/div/i.test(t[0])) depth--;
        else depth++;
      }
      if(depth === 0){
        out.push(raw.substring(m.index, tagRe.lastIndex));
        openRe.lastIndex = tagRe.lastIndex;
      }else{
        out.push(raw.substring(m.index, Math.min(raw.length, m.index + 16000)));
      }
    }
    return out;
  }

  /* Section & Movie Parsers (/c/, /c3/ domestic, /c4/ western, /cont/ uncensored, /cont.php?id= vod) */
  var detailPathRe = /\/(?:c(?:2|3|4)?\/|cont\/|cont\.php\?id=)/i;
  function sectionName(id){
    if(id === 'western') return '欧美';
    if(id === 'domestic') return '国产';
    if(id === 'uncensored') return '无码';
    if(id === 'fc2') return 'FC2';
    if(id === 'vod') return '在线视频';
    return '有码';
  }
  function sectionFallback(id){
    var b = getBase();
    if(id === 'western') return b + '/western.java';
    if(id === 'domestic') return b + '/domestic_index.js';
    if(id === 'uncensored') return getSubBase('uncensored') + '/index.php';
    if(id === 'fc2') return getSubBase('fc2') + '/default.cpp';
    if(id === 'vod') return getSubBase('vod') + '/index.php';
    return b + '/default.cpp';
  }
  function sectionUrl(id){
    id = id || 'normal';
    if(id === 'uncensored' || id === 'fc2' || id === 'vod') return sectionFallback(id);
    var h = homeHtml(false), u = '';
    u = findLink(segment(h,'分类:','年份:'), sectionName(id), getBase()) || findLink(h, sectionName(id), getBase());
    return u || sectionFallback(id);
  }
  function sectionForUrl(u, fallbackSec){
    var x = s(u);
    if(/u10\.|\/cont\/|uncensored/i.test(x)) return 'uncensored';
    if(/v03\.|\/cont\.php|\/list\.php/i.test(x)) return 'vod';
    if(/fc2|f04\./i.test(x)) return 'fc2';
    if(/western|\/c4\/|\/t4\//i.test(x)) return 'western';
    if(/domestic|\/c3\/|\/t3\//i.test(x)) return 'domestic';
    return fallbackSec || 'normal';
  }
  function detailFamily(href){
    href = s(href);
    if(/\/cont\.php\?id=/i.test(href) || /v03\./i.test(href)) return 'vod';
    if(/\/cont\//i.test(href) || /u10\./i.test(href)) return 'uncensored';
    if(/fc2|f04\./i.test(href)) return 'fc2';
    if(/\/c4\//i.test(href)) return 'western';
    if(/\/c3\//i.test(href)) return 'domestic';
    return 'normal';
  }
  function codeFromText(text){
    var m = s(text).match(/\b(?:fc2[-_ ]?(?:ppv[-_ ]?)?\d{4,}|\d{6}[-_]\d{2,4}|[a-z]{2,12}[-_. ]?\d{2,6}(?:[-_.][a-z0-9]+)*)\b/i);
    return m ? trim(m[0]).replace(/[ _]+/g, '-') : '';
  }
  function sectionCode(text, section){
    var cleanTxt = strip(text), m;
    if(section === 'western'){
      m = cleanTxt.match(/\b\d{2}\.\d{2}\.\d{2}\.[A-Za-z0-9][A-Za-z0-9._-]{1,100}\b/);
      if(m) return m[0];
    }
    if(section === 'domestic'){
      m = cleanTxt.match(/\b(?:EP\d{1,4}|(?:MD|MDSR|MFK|MGL|MCY|MAD|TZ|MDS|MDC|MDX|SWAG)[-_][A-Za-z0-9-]{2,30})\b/i);
      if(m) return m[0];
    }
    if(section === 'uncensored'){
      m = cleanTxt.match(/\b(?:\d{6}[-_]\d{2,4}|heyzo[-_ ]?\d{3,5}|n\d{4}|k\d{4}|[a-z]{2,10}[-_]\d{2,6})\b/i);
      if(m) return m[0];
    }
    return codeFromText(cleanTxt);
  }
  function hdImage(u, sec){
    u = s(u);
    if(!u || sec === 'domestic') return u;
    return u.replace(/\/thumbnail-/i, '/');
  }
  function parsePagination(html, base){
    var raw = s(html), m = raw.match(/<div\b[^>]*id=["']page["'][^>]*>([\s\S]*?)<\/div>/i);
    if(!m) return { nextUrl:'', maxPage:0, template:'' };
    var a = allAnchors(m[1], base || getBase()), nextUrl = '', maxPage = 0, template = '', i, n, mm;
    for(i=0;i<a.length;i++){
      if(/下一页|下一頁/.test(a[i].text) && !nextUrl) nextUrl = a[i].href;
      mm = a[i].text.match(/最大页\s*(\d+)/) || a[i].text.match(/最大頁\s*(\d+)/);
      if(mm){ n = parseInt(mm[1], 10) || 0; if(n > maxPage) maxPage = n; }
      if(/^\d+$/.test(a[i].text)){ n = parseInt(a[i].text, 10) || 0; if(n > maxPage) maxPage = n; }
      if(!template && /[?&]page=\d+/i.test(a[i].href) && a[i].text !== '首页' && a[i].text !== '1') template = a[i].href;
    }
    if(!template && nextUrl && /[?&]page=\d+/i.test(nextUrl)) template = nextUrl;
    return { nextUrl: nextUrl, maxPage: maxPage, template: template };
  }
  function page2Template(html, base){
    var pg = parsePagination(html, base);
    if(pg.template) return pg.template;
    var a = allAnchors(html, base), i, u;
    for(i=0;i<a.length;i++){ u = a[i].href; if(a[i].text === '2' && /[?&]page=2(?:&|$)/.test(u)) return u; }
    for(i=0;i<a.length;i++){ u = a[i].href; if(/[?&]page=2(?:&|$)/.test(u)) return u; }
    return '';
  }
  function paginatedUrl(base, pageNo, baseHtml){
    pageNo = parseInt(pageNo, 10) || 1;
    if(pageNo <= 1) return base;
    var pg = parsePagination(baseHtml || '', base);
    if(pg.maxPage > 0 && pageNo > pg.maxPage) return '';
    var u = pg.template || page2Template(baseHtml || '', base);
    if(!u && /[?&]page=\d+/.test(base)) u = base;
    if(u) return u.replace(/([?&]page=)\d+/, '$1' + pageNo);
    return base + (base.indexOf('?') >= 0 ? '&' : '?') + 'page=' + pageNo;
  }
  function replacePageParam(url, pageNo){
    url = s(url); pageNo = parseInt(pageNo, 10) || 1;
    if(/[?&]page=\d+/i.test(url)) return url.replace(/([?&]page=)\d+/i, '$1' + pageNo);
    return url + (url.indexOf('?') >= 0 ? '&' : '?') + 'page=' + pageNo;
  }

  function parseMovies(html, section, baseUrl){
    var raw = s(html), base = baseUrl ? origin(baseUrl) : getBase(), sec = section || sectionForUrl(baseUrl, 'normal');
    var posts = extractDivBlocksByClass(raw, 'post'), out = [], seenHref = {}, i;
    if(posts.length){
      for(i=0;i<posts.length;i++){
        var blk = posts[i], am = blk.match(/<a\b([^>]*)href=["']([^"']*(?:\/c(?:2|3|4)?\/|\/cont\/|\/cont\.php\?id=)[^"']*)["']([^>]*)>/i);
        if(!am) continue;
        var href = abs(am[2], base);
        if(!href || seenHref[href]) continue;
        seenHref[href] = 1;
        var fam = detailFamily(href), rowSec = (sec === 'normal' && fam !== 'normal') ? fam : (sec === 'vod' || fam === 'vod' ? 'vod' : sec);
        var hm = blk.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i), h3Title = hm ? strip(hm[1]) : '';
        var at = (am[1] + ' ' + am[3]).match(/title=["']([^"']+)["']/i), attrTitle = at ? trim(decode(at[1])) : '';
        var plain = strip(blk);
        var code = sectionCode(blk.replace(/<[^>]+>/g, ' '), rowSec);
        var dm = plain.match(/20\d{2}[-\/.]\d{1,2}[-\/.]\d{1,2}/), date = dm ? dm[0].replace(/[\/.]/g, '-') : '';
        var flags = [];
        if(/磁力下载|磁力下載|磁力资源|磁力鏈|磁力/.test(plain)) flags.push('磁力');
        if(/无码破解|無碼流出|无码/.test(plain)) flags.push('无码');
        if(/高清资源|高清資源|\bHD\b|\bFHD\b|高清/i.test(plain)) flags.push('高清');
        if(/中文字幕|中字|字幕/.test(plain)) flags.push('字幕');
        var ims = imagesIn(blk, href), rawImg = ims.length ? hdImage(ims[0].url, rowSec) : '';
        var title = h3Title || attrTitle || code || '影片';
        out.push({ href: href, key: href, title: title, code: code, date: date, section: rowSec, sectionName: sectionName(rowSec), flags: flags, img: rawImg ? image(rawImg, href) : '', rawImg: rawImg });
      }
      if(out.length) return out;
    }

    var groups = {}, order = [], re = /<a\b([^>]*)href=["']([^"']*(?:\/c(?:2|3|4)?\/|\/cont\/|\/cont\.php\?id=)[^"']+)["']([^>]*)>([\s\S]*?)<\/a>/ig, m, g, inner, txt, im, imCands, j;
    while((m = re.exec(raw)) !== null){
      href = abs(m[2], base);
      if(!href) continue;
      g = groups[href];
      if(!g){ g = groups[href] = { href: href, start: m.index, end: re.lastIndex, titles: [], images: [] }; order.push(g); }
      else{ if(m.index < g.start) g.start = m.index; if(re.lastIndex > g.end) g.end = re.lastIndex; }
      inner = m[4];
      txt = strip(inner);
      if(txt) g.titles.push(txt);
      at = (m[1] + ' ' + m[3]).match(/title=["']([^"']+)["']/i);
      if(at && trim(decode(at[1]))) g.titles.push(trim(decode(at[1])));
      im = inner.match(/<img\b[^>]*>/ig) || [];
      for(i=0;i<im.length;i++){
        at = im[i].match(/(?:alt|title)=["']([^"']+)["']/i);
        if(at && trim(decode(at[1]))) g.titles.push(trim(decode(at[1])));
        imCands = imageCandidates(im[i], href);
        for(j=0;j<imCands.length;j++) if(!isPlaceholderImage(imCands[j])) g.images.push(imCands[j]);
      }
    }
    var seenImg, ctxStart, ctxEnd, ctx, code, date, flags, title, cand, bestScore, score, img;
    for(i=0;i<order.length;i++){
      g = order[i];
      fam = detailFamily(g.href);
      rowSec = (sec === 'normal' && fam !== 'normal') ? fam : sec;
      ctxStart = Math.max(0, i > 0 ? order[i-1].end : g.start - 650);
      ctxEnd = Math.min(raw.length, i + 1 < order.length ? order[i+1].start : g.end + 850);
      if(ctxStart >= g.start) ctxStart = Math.max(0, g.start - 260);
      if(ctxEnd <= g.end) ctxEnd = Math.min(raw.length, g.end + 420);
      ctx = raw.substring(ctxStart, ctxEnd);
      plain = strip(ctx);
      code = sectionCode(plain, rowSec);
      dm = plain.match(/20\d{2}[-\/.]\d{1,2}[-\/.]\d{1,2}/);
      date = dm ? dm[0].replace(/[\/.]/g, '-') : '';
      flags = [];
      if(/磁力下载|磁力下載|磁力资源|磁力鏈/.test(plain)) flags.push('磁力');
      if(/无码破解|無碼流出|无码/.test(plain)) flags.push('无码');
      if(/高清资源|高清資源|\bHD\b|\bFHD\b/i.test(plain)) flags.push('高清');
      if(/中文字幕|中字|字幕/.test(plain)) flags.push('字幕');
      title = ''; bestScore = -9999;
      for(j=0;j<g.titles.length;j++){
        cand = trim(g.titles[j]);
        if(!cand || /^(有码|无码|歐美|欧美|国产|國產|详情|詳情)$/i.test(cand)) continue;
        score = cand.length;
        if(code && cand.toLowerCase() === code.toLowerCase()) score -= 100;
        if(/[\u3040-\u30ff\u3400-\u9fff]/.test(cand)) score += 35;
        if(cand.length > 12) score += 20;
        if(score > bestScore){ bestScore = score; title = cand; }
      }
      if(!code) for(j=0;j<g.titles.length && !code;j++) code = sectionCode(g.titles[j], rowSec);
      if(!title || title.length < 2) title = code || '影片';
      img = ''; seenImg = {};
      for(j=0;j<g.images.length;j++){
        if(!seenImg[g.images[j]]){ seenImg[g.images[j]] = 1; img = g.images[j]; break; }
      }
      if(!img) img = bestImageFromHtml(ctx, g.href, code);
      img = hdImage(img, rowSec);
      out.push({ href: g.href, key: g.href, title: title, code: code, date: date, section: rowSec, sectionName: sectionName(rowSec), flags: flags, img: img ? image(img, g.href) : '', rawImg: img || '' });
    }
    return out;
  }

  /* Structural .filter-item Parser (All 9 Dimensions on default.cpp?Ttype=2 + Sub-Sites) */
  function asFullFilterUrl(u){
    var root = getBase() + '/default.cpp?Ttype=2';
    u = s(u || root);
    if(u.indexOf('/default.cpp') < 0) return root;
    if(/[?&]Ttype=\d+/i.test(u)) return u.replace(/([?&]Ttype=)\d+/i, '$12');
    return u + (u.indexOf('?') >= 0 ? '&' : '?') + 'Ttype=2';
  }
  function parseFilterItems(html, base){
    var raw = s(html), b = base || getBase(), blocks = extractDivBlocksByClass(raw, 'filter-item'), groups = [], i, blk, sp, label, a, opts, seen, j, t, h;
    for(i=0;i<blocks.length;i++){
      blk = blocks[i];
      sp = blk.match(/<span\b[^>]*>([\s\S]*?)<\/span>/i);
      label = sp ? trim(strip(sp[1]).replace(/[:：]+$/, '')) : ('条件' + (i + 1));
      if(label === '分类' || label === '分類') continue;
      if(label === '其它' || label === '其他') label = '资源状态';
      a = allAnchors(blk, b);
      opts = []; seen = {};
      for(j=0;j<a.length;j++){
        t = trim(a[j].text);
        h = abs(a[j].href, b);
        if(!t || !h || /^(更多选项|更多選項|收起选项|收起選項|收起|更多)$/.test(t)) continue;
        var k = t + '|' + h;
        if(seen[k]) continue;
        seen[k] = 1;
        opts.push({ text: t, href: h, active: /class=["'][^"']*\bactive\b/i.test(a[j].raw || '') });
      }
      if(opts.length) groups.push({ label: label, options: opts });
    }
    return groups;
  }
  function fullFilterControl(resultUrl){
    var u = asFullFilterUrl(resultUrl), raw = fetchHtml(u), items = parseFilterItems(raw, u);
    if(items.length < 6){
      var wh = fetchRendered(u);
      if(wh && wh.length > 500){
        var wi = parseFilterItems(wh, u);
        if(wi.length > items.length) return { url: u, html: wh, items: wi, rendered: true };
      }
    }
    return { url: u, html: raw, items: items, rendered: false };
  }

  /* VOD Stream Extractor (Binary Double-Base64 inside initFluidPlayer / decodeBinaryString) */
  function decodeVodStream(html, baseUrl){
    var raw = s(html), m, bin = '', b, ascii = '', i, decoded = '', sm;
    m = raw.match(/initFluidPlayer\s*\([^,]+,\s*["']([01]{80,})["']\s*\)/i) ||
        raw.match(/decodeBinaryString\s*\(\s*["']([01]{80,})["']\s*\)/i) ||
        raw.match(/([01]{120,})/);
    if(m){
      bin = m[1];
      for(i=0;i+8<=bin.length;i+=8) ascii += String.fromCharCode(parseInt(bin.substr(i, 8), 2));
      decoded = b64DecodeUtf8(ascii) || ascii;
      if(/^[A-Za-z0-9+/=_-]{12,}$/.test(trim(decoded))){
        var d2 = b64DecodeUtf8(trim(decoded));
        if(d2) decoded = d2;
      }
      sm = decoded.match(/src=["']([^"']+)["']/i) || decoded.match(/(https?:\/\/[^\s"'<>]+?\.(?:m3u8|mp4)(?:\?[^\s"'<>]*)?)/i);
      if(sm) return abs(sm[1], baseUrl || getSubBase('vod'));
    }
    var vs = previewVideos(raw, baseUrl || getSubBase('vod'));
    return vs.length ? vs[0] : '';
  }
  function playVod(url){
    var h = fetchHtml(url), stream = decodeVodStream(h, url);
    if(!stream){
      var wh = fetchRendered(url);
      if(wh) stream = decodeVodStream(wh, url);
    }
    if(!stream) return 'toast://暂未解析到该在线视频播放流';
    var ref = origin(url) + '/';
    return stream + ';{Referer@' + ref + '}#isVideo=true#';
  }

  /* Detail Parsers (Scoped <td> metadata, cover, samples, preview videos, Base64URL magnets) */
  function titleFromHtml(html){
    var m = s(html).match(/<title[^>]*>([\s\S]*?)<\/title>/i), t = m ? strip(m[1]) : '';
    return t.replace(/^MyAv番号查询--/i, '').replace(/^MyAv番号查詢--/i, '').replace(/^FC2磁力查询--/i, '').replace(/^欧美番号查询--/i, '');
  }
  function formatDuration(rawDur){
    var t = strip(rawDur).replace(/^(?:時長|时长|長度)\s*[:：]?\s*/i, '');
    if(!t) return '';
    var sm = t.match(/^(\d{2,6})\s*秒$/);
    if(sm){
      var mins = Math.round((parseInt(sm[1], 10) || 0) / 60);
      if(mins > 0) return mins + '分钟 (' + t + ')';
    }
    return t;
  }
  function tdById(html, id){
    var safeId = id.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&');
    var re = new RegExp('<td\\b[^>]*id=["\']' + safeId + '["\'][^>]*>([\\s\\S]*?)<\\/td>', 'i');
    var m = s(html).match(re);
    return m ? m[1] : '';
  }
  function tdCellsByLabel(html, labels){
    var re = /<td\b[^>]*>([\s\S]*?)<\/td>/ig, m, out = '', txt, i, lb;
    labels = Array.isArray(labels) ? labels : [labels];
    while((m = re.exec(s(html))) !== null){
      txt = strip(m[1]);
      for(i=0;i<labels.length;i++){
        lb = labels[i];
        if(txt.indexOf(lb) === 0 || txt.indexOf(lb.replace(/[:：]$/, '') + ':') === 0 || txt.indexOf(lb.replace(/[:：]$/, '') + '：') === 0){
          out += ' ' + m[1];
          break;
        }
      }
    }
    return out;
  }
  function anchorsToEntities(seg, url){
    if(!seg) return [];
    var a = allAnchors(seg, url || getBase()), out = [], seen = {}, j, h;
    for(j=0;j<a.length;j++){
      h = s(a[j].href);
      if(!/^https?:\/\/[^\/]+\/(?:t(?:\d+)?|list)\//i.test(h)) continue;
      if(seen[h] || !trim(a[j].text)) continue;
      seen[h] = 1;
      out.push({ name: trim(a[j].text), href: h });
    }
    return out;
  }
  function fieldText(html, label, nextLabel){
    var seg = segment(html, label, nextLabel), t = strip(seg);
    if(!t) return '';
    t = t.replace(new RegExp('^.*?' + label.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&')), '');
    return trim(t.replace(/^[:：|\s]+/, ''));
  }
  function detailInfoScope(html){
    var raw = s(html), starts = ['番号:','番號:','番号：','番號：','发布时间:','發布時間:'], i, p = -1, q = -1, ends = ['故事简介','故事簡介','预览视频','預覽視頻','磁力地址','磁力資源','预览图片','預覽圖片'];
    for(i=0;i<starts.length;i++){ p = raw.indexOf(starts[i]); if(p >= 0) break; }
    if(p < 0) return '';
    for(i=0;i<ends.length;i++){ var x = raw.indexOf(ends[i], p + 1); if(x >= 0 && (q < 0 || x < q)) q = x; }
    if(q < 0) q = Math.min(raw.length, p + 18000);
    return raw.substring(p, q);
  }
  function detailFieldLinks(scope, labels, nextLabels, url){
    var raw = s(scope), p = -1, i, startLabel = '', q = -1;
    labels = Array.isArray(labels) ? labels : [labels];
    nextLabels = nextLabels || [];
    for(i=0;i<labels.length;i++){ p = raw.indexOf(labels[i]); if(p >= 0){ startLabel = labels[i]; break; } }
    if(p < 0) return [];
    for(i=0;i<nextLabels.length;i++){ var x = raw.indexOf(nextLabels[i], p + startLabel.length); if(x >= 0 && (q < 0 || x < q)) q = x; }
    if(q < 0) q = Math.min(raw.length, p + 2200);
    return anchorsToEntities(raw.substring(p + startLabel.length, q), url);
  }
  function metaImage(html, url){
    var raw = s(html), re = /<meta\b[^>]*>/ig, m, t, cm, u;
    while((m = re.exec(raw)) !== null){
      t = m[0];
      if(!/(?:og:image|twitter:image)/i.test(t)) continue;
      cm = t.match(/content=["']([^"']+)["']/i);
      if(!cm) continue;
      u = abs(cm[1], url);
      if(u && !isPlaceholderImage(u)) return u;
    }
    return '';
  }
  function coverImage(html, url, codeHint){
    var raw = s(html), vm = raw.match(/<div\b[^>]*id=["']video["'][^>]*>([\s\S]{0,900})/i), u = '';
    if(vm){
      var am = vm[1].match(/<a\b[^>]*href=["']([^"']+\.(?:jpg|jpeg|png|webp)(?:\?[^"']*)?)["']/i);
      if(am){ u = abs(am[1], url); if(u && !isPlaceholderImage(u)) return hdImage(u, detailFamily(url)); }
      u = bestImageFromHtml(vm[1], url, codeHint);
      if(u && !isPlaceholderImage(u)) return hdImage(u, detailFamily(url));
    }
    u = metaImage(raw, url);
    if(u) return hdImage(u, detailFamily(url));
    var cut = raw.search(/预览视频|預覽視頻|预览图片|預覽圖片|sample/i), prefix = cut > 0 ? raw.substring(0, cut) : raw.substring(0, Math.min(raw.length, 30000));
    u = bestImageFromHtml(prefix, url, codeHint);
    if(u && !isPlaceholderImage(u)) return hdImage(u, detailFamily(url));
    u = bestImageFromHtml(raw, url, codeHint);
    return (u && !isPlaceholderImage(u)) ? hdImage(u, detailFamily(url)) : '';
  }
  function previewImages(html, url){
    var fullRaw = s(html), p = fullRaw.search(/预览图片|預覽圖片|sample/i);
    var raw = p >= 0 ? fullRaw.substring(p) : fullRaw;
    var out = [], seen = {}, re = /(?:data-original|data-src|src)=["']([^"']+\.(?:jpg|jpeg|png|webp)(?:\?[^"']*)?)["']|(https?:\/\/[^"'<>\s]+?\.(?:jpg|jpeg|png|webp)(?:\?[^"'<>\s]*)?)/ig, m, u;
    while((m = re.exec(raw)) !== null){
      u = abs(m[1] || m[2], url);
      if(!u || seen[u] || isPlaceholderImage(u)) continue;
      seen[u] = 1;
      out.push(u);
      if(out.length >= 80) break;
    }
    var hm = fullRaw.match(/<div\b[^>]*id=["']hiddenButton["'][^>]*>([\s\S]*?)<\/div>/i);
    if(hm){
      var reH = /<a\b[^>]*href=["']([^"']+\.(?:jpg|jpeg|png|webp)(?:\?[^"']*)?)["']/ig, mh, uh, hiddenOut = [];
      while((mh = reH.exec(hm[1])) !== null){
        uh = abs(mh[1], url);
        if(!uh || isPlaceholderImage(uh)) continue;
        if(!seen[uh]){ seen[uh] = 1; hiddenOut.push(uh); }
      }
      if(hiddenOut.length) out = hiddenOut.concat(out).slice(0, 80);
    }
    return out;
  }
  function previewVideos(html, url){
    var raw = decode(s(html)).replace(/\\\//g, '/'), out = [], seen = {}, re = /(https?:\/\/[^\s"'<>]+?\.(?:m3u8|mp4)(?:\?[^\s"'<>]*)?)/ig, m, u;
    var sm = raw.match(/id=["']ssdd["'][\s\S]{0,1200}/i);
    if(sm){
      var vm = sm[0].match(/src=["']([^"']+\.(?:mp4|m3u8)(?:\?[^"']*)?)["']/i);
      if(vm){ u = abs(vm[1], url); if(u && !seen[u]){ seen[u] = 1; out.push(u); } }
    }
    while((m = re.exec(raw)) !== null){
      u = abs(m[1], url);
      if(u && !seen[u]){ seen[u] = 1; out.push(u); }
    }
    return out;
  }

  /* Enhanced Magnet Parser + Bytes for Filter/Sort */
  function magnetBlock(raw, start, end){
    var specs = [['<tr','</tr>'],['<li','</li>'],['<p','</p>'],['<div','</div>']], i, b, e;
    for(i=0;i<specs.length;i++){
      b = raw.lastIndexOf(specs[i][0], start);
      e = raw.indexOf(specs[i][1], end);
      if(b >= 0 && e > 0 && e - b < 5000) return raw.substring(b, e + specs[i][1].length);
    }
    return raw.substring(Math.max(0, start - 900), Math.min(raw.length, end + 900));
  }
  function cleanMagnetTitle(v){
    var t = strip(v).replace(/^\s*[\[【]?javlist\.me[\]】]?\s*/i, '').replace(/^\s*[\[【]?javlist[\]】]?\s*/i, '');
    t = trim(t.replace(/^(?:磁力(?:资源|下載|下载)?|下載|下载|复制)\s*[:：-]?\s*/i, ''));
    if(/^(?:(?:中文字幕|中字|字幕|高清|4K|FHD|HD|2160p|1080p)(?:\s+|·|\/|\|)*)+$/i.test(t)) return '';
    return t;
  }
  function magnetBytes(size){
    var m = s(size).match(/([\d.]+)\s*(TiB|GiB|MiB|KiB|TB|GB|MB|KB)/i);
    if(!m) return 0;
    var n = parseFloat(m[1]) || 0, u = m[2].toUpperCase().charAt(0);
    return n * (u==='T' ? 1099511627776 : u==='G' ? 1073741824 : u==='M' ? 1048576 : 1024);
  }
  function parseMagnets(html){
    var raw = decode(s(html)), out = [], seen = {}, m;
    function pushRow(link, innerText, badgeText, blockPlain){
      link = decode(link).replace(/&amp;/ig, '&').trim();
      if(!link || link.toLowerCase().indexOf('magnet:?') !== 0 || seen[link]) return;
      seen[link] = 1;
      var combined = trim(badgeText + ' ' + blockPlain + ' ' + innerText);
      var anchor = trim(innerText);
      var size = (anchor.match(/\b\d+(?:\.\d+)?\s*(?:TiB|GiB|MiB|KiB|TB|GB|MB|KB)\b/i) || combined.match(/\b\d+(?:\.\d+)?\s*(?:TiB|GiB|MiB|KiB|TB|GB|MB|KB)\b/i) || [''])[0];
      var date = (anchor.match(/20\d{2}[-\/.]\d{1,2}[-\/.]\d{1,2}/) || combined.match(/20\d{2}[-\/.]\d{1,2}[-\/.]\d{1,2}/) || [''])[0].replace(/[\/.]/g, '-');
      var title = '';
      var bracketTitle = anchor.match(/^\[([^\]]+)\]/);
      if(bracketTitle && !/^(?:\d+(?:\.\d+)?\s*(?:TiB|GiB|MiB|KiB|TB|GB|MB|KB)|20\d{2}-\d{2}-\d{2})/i.test(bracketTitle[1])){
        title = cleanMagnetTitle(bracketTitle[1]);
      }
      if(!title){
        var dm = link.match(/[?&]dn=([^&]+)/i);
        if(dm){
          try{
            var dn = cleanMagnetTitle(decodeURIComponent(dm[1].replace(/\+/g, ' ')));
            if(dn && !/^javlist(?:\.me)?$/i.test(dn)) title = dn;
          }catch(e){}
        }
      }
      if(!title){
        var at2 = cleanMagnetTitle(anchor.replace(/\[[^\]]*(?:GiB|MiB|KiB|GB|MB|KB|20\d{2}-\d{2})[^\]]*\]/ig, ''));
        if(at2) title = at2;
      }
      if(!title){
        var tm = trim(blockPlain.replace(/\[?javlist\.me\]?/ig, ' ').replace(/magnet:\?xt=urn:btih:[^\s]+/ig, ' ').replace(size, ' ').replace(date, ' ').replace(/点击复制|長按|长按|发送到云盘小程序|磁力资源|复制/ig, ' ').replace(/\s+/g, ' '));
        if(tm.length >= 3 && tm.length <= 160) title = cleanMagnetTitle(tm);
      }
      var hay = combined + ' ' + title;
      var is4k = /4K|2160p|\bUHD\b/i.test(hay);
      var hd = is4k || /高清|FHD|(?:^|\s|\[)HD(?:\s|$|\])|1080p/i.test(hay);
      var sub = /中文字幕|中字|字幕|CHS|CHT|-C(?:\s|\]|$)/i.test(hay);
      out.push({ link: link, title: cleanMagnetTitle(title), size: size, bytes: magnetBytes(size), date: date, is4k: is4k, hd: hd, sub: sub });
    }

    var tm = raw.match(/<table\b[^>]*id=["']Magnet-cont["'][^>]*>([\s\S]*?)<\/table>/i);
    if(tm){
      var trRe = /<tr\b[^>]*>([\s\S]*?)<\/tr>/ig, tr;
      while((tr = trRe.exec(tm[1])) !== null){
        var rowHtml = tr[1];
        var aM = rowHtml.match(/<a\b([^>]*)>([\s\S]*?)<\/a>/i);
        var enc = '';
        if(aM){
          var idM = aM[1].match(/\bid=["']([^"']+)["']/i);
          if(idM) enc = idM[1];
          if(!enc){
            var hrM = aM[1].match(/\bhref=["'](magnet:[^"']+)["']/i);
            if(hrM) enc = hrM[1];
          }
        }
        if(!enc){
          var cpM = rowHtml.match(/copyToClipboard\s*\(\s*["']([^"']+)["']\s*\)/i);
          if(cpM) enc = cpM[1];
        }
        if(!enc) continue;
        var decodedLink = (/^magnet:\?/i.test(enc)) ? enc : b64DecodeUtf8(enc);
        if(!decodedLink || decodedLink.toLowerCase().indexOf('magnet:?') !== 0) continue;
        var tdM = rowHtml.match(/<td\b[^>]*>([\s\S]*?)<\/td>/i);
        var badge = tdM ? strip(tdM[1]) : '';
        pushRow(decodedLink, aM ? strip(aM[2]) : '', badge, strip(rowHtml));
      }
    }

    var re1 = /<a\b([^>]*)href=["'](magnet:\?xt=urn:btih:[^"']+)["']([^>]*)>([\s\S]*?)<\/a>/ig;
    while((m = re1.exec(raw)) !== null) pushRow(m[2], strip(m[4]), '', strip(magnetBlock(raw, m.index, re1.lastIndex)));
    var re2 = /(magnet:\?xt=urn:btih:[^\s"'<>]+)/ig;
    while((m = re2.exec(raw)) !== null) pushRow(m[1], '', '', strip(magnetBlock(raw, m.index, re2.lastIndex)));
    return out;
  }

  function parseDetail(html, url){
    var sec = detailFamily(url), title = titleFromHtml(html);
    var d = { href:url, key:url, section:sec, title:title, code:'', date:'', duration:'', director:[], maker:[], series:[], category:[], actors:[], maleActors:[], tags:[], story:'', cover:'', img:'', samples:[], videos:[], magnets:[], html:html };
    var tdLabel = tdById(html, 'td-Label');
    if(tdLabel){
      var btnM = tdLabel.match(/<button\b[^>]*>([\s\S]*?)<\/button>/i);
      if(btnM) d.code = trim(strip(btnM[1]));
    }
    if(!d.code){
      var myIn = s(html).match(/<input\b[^>]*id=["']myInput["'][^>]*value=["']([^"']+)["']/i);
      if(myIn) d.code = trim(decode(myIn[1]));
    }
    if(!d.code){
      var cm = title.match(/^\[([^\]]+)\]/);
      d.code = cm ? trim(cm[1]) : '';
    }
    if(!d.code){
      var fs = (tdLabel ? strip(tdLabel) : '') || fieldText(html, '番號:', '发布时间:') || fieldText(html, '番号:', '发布时间:');
      d.code = sectionCode(fs, sec) || sectionCode(title + ' ' + strip(html), sec);
    }

    var tdDate = tdById(html, 'td-data');
    var dm = (tdDate || s(html)).match(/(?:发布时间|發行日期|发布日期)?[:：\s]*(20\d{2}[-\/.]\d{1,2}[-\/.]\d{1,2})/i);
    d.date = dm ? dm[1].replace(/[\/.]/g, '-') : '';

    var tdDur = tdById(html, 'td-SkUmub');
    if(tdDur) d.duration = formatDuration(tdDur);
    else{
      var tm = s(html).match(/(?:時長|时长|長度):\s*([^<|\n]{1,40})/i);
      d.duration = tm ? formatDuration(tm[1]) : '';
    }

    var hasScopedTds = !!(tdById(html, 'td-Act') || tdById(html, 'td-Series') || tdCellsByLabel(html, ['類別','类别','演員','演员','TAG','系列']));
    if(hasScopedTds){
      d.director   = anchorsToEntities(tdById(html, 'td-Series'), url);
      d.maker      = anchorsToEntities(tdById(html, 'td-Act'), url);
      d.series     = anchorsToEntities(tdCellsByLabel(html, ['系列']), url);
      d.category   = anchorsToEntities(tdCellsByLabel(html, ['類別','类别']), url);
      d.actors     = anchorsToEntities(tdCellsByLabel(html, ['演員','演员']), url);
      d.maleActors = anchorsToEntities(tdCellsByLabel(html, ['男优','男優']), url);
      d.tags       = anchorsToEntities(tdCellsByLabel(html, ['TAG']), url);
    }else{
      var scope = detailInfoScope(html);
      if(scope){
        d.director   = detailFieldLinks(scope, ['导演:','導演:','导演：','導演：'], ['片商:','片商：'], url);
        d.maker      = detailFieldLinks(scope, ['片商:','片商：'], ['系列:','系列：','類別:','类别:'], url);
        d.series     = detailFieldLinks(scope, ['系列:','系列：'], ['類別:','类别:','類別：','类别：','演員:','演员:'], url);
        d.category   = detailFieldLinks(scope, ['類別:','类别:','類別：','类别：'], ['演員:','演员:','演員：','演员：','男优:','男優:'], url);
        d.actors     = detailFieldLinks(scope, ['演員:','演员:','演員：','演员：'], ['男优:','男優:','男优：','男優：','TAG:','TAG：'], url);
        d.maleActors = detailFieldLinks(scope, ['男优:','男優:','男优：','男優：'], ['TAG:','TAG：','故事简介','故事簡介'], url);
        d.tags       = detailFieldLinks(scope, ['TAG:','TAG：'], ['故事简介','故事簡介','预览视频','預覽視頻'], url);
      }
    }

    var storyM = s(html).match(/<h2\b[^>]*>[^<]*故事[^<]*<\/h2>\s*<table\b[^>]*>([\s\S]*?)<\/table>/i);
    if(storyM) d.story = strip(storyM[1]);
    if(!d.story){
      var storySeg = segment(html, '故事簡介', '预览视频') || segment(html, '故事简介', '预览视频');
      d.story = strip(storySeg.replace(/^.*?故事[简簡]介[:：]?/i, ''));
    }

    d.cover = coverImage(html, url, d.code);
    d.img = d.cover ? image(d.cover, url) : '';
    d.samples = previewImages(html, url);
    d.videos = previewVideos(html, url);
    d.magnets = parseMagnets(html);
    for(var i=0;i<d.magnets.length;i++){
      var mg = d.magnets[i];
      if(!mg.title || /^\[?javlist(?:\.me)?\]?$/i.test(trim(mg.title)) || mg.title === '磁力资源'){
        mg.title = (s(d.code).toUpperCase() || '资源') + ' · 资源 ' + ('0' + (i + 1)).slice(-2);
      }
    }
    return d;
  }
  function fetchDetail(url){
    var h = fetchHtml(url), d = parseDetail(h, url);
    if((!d.samples.length || !d.magnets.length) && h){
      var wh = fetchRendered(url);
      if(wh && wh.length > h.length / 2){
        var w = parseDetail(wh, url);
        if(!d.samples.length && w.samples.length) d.samples = w.samples;
        if(!d.magnets.length && w.magnets.length) d.magnets = w.magnets;
        if(!d.videos.length && w.videos.length) d.videos = w.videos;
        if((!d.cover || isPlaceholderImage(d.cover)) && w.cover){ d.cover = w.cover; d.img = w.img; }
        d.renderedHtml = wh;
      }
    }
    return d;
  }

  /* 14 Official Index Catalogs (.tagslist Parser) + Curated Hot Tags */
  function indexFallbacks(){
    var b = getBase(), ub = getSubBase('uncensored'), fb2 = getSubBase('fc2');
    return {
      '有码片商': b + '/cat.py?type=rpCNLOP1WDRnR2LjHsExtQ==',
      '有码女优': b + '/cat.py?type=0TActtgu02YfLieZ7SleLw==',
      '男优':     b + '/cat.py?type=a3oteztILfkYtQWe89XV3w==',
      '有码TAG':  b + '/cat.py?type=6Wvt3eOMji5M_tHU6HuewA==',
      '无码片商': ub + '/cat.py?type=rpCNLOP1WDRnR2LjHsExtQ==',
      '无码女优': ub + '/cat.py?type=0TActtgu02YfLieZ7SleLw==',
      '无码TAG':  ub + '/cat.py?type=6Wvt3eOMji5M_tHU6HuewA==',
      '欧美片商': b + '/western_cat.java?type=WBvfQ1QROghlcRTERGmhww==',
      '欧美女优': b + '/western_cat.java?type=0TActtgu02YfLieZ7SleLw==',
      '欧美TAG':  b + '/western_cat.java?type=6Wvt3eOMji5M_tHU6HuewA==',
      '国产女优': b + '/domestic_cat.py?type=0TActtgu02YfLieZ7SleLw==',
      '国产TAG':  b + '/domestic_cat.py?type=6Wvt3eOMji5M_tHU6HuewA==',
      'FC2系列':  fb2 + '/cat.py?type=WBvfQ1QROghlcRTERGmhww==',
      'FC2 TAG':  fb2 + '/cat.py?type=6Wvt3eOMji5M_tHU6HuewA=='
    };
  }
  function indexUrl(label){
    if(/^无码|^FC2/i.test(s(label))){
      var fb0 = indexFallbacks();
      return fb0[s(label)] || '';
    }
    var h = homeHtml(false);
    var u = findLink(h, label, getBase());
    if(u) return u;
    var fb = indexFallbacks();
    return fb[s(label)] || '';
  }
  function tagIndexDefs(){
    return [
      { label:'有码片商', sec:'normal',     etype:'studio' },
      { label:'有码女优', sec:'normal',     etype:'actress' },
      { label:'男优',     sec:'normal',     etype:'actor' },
      { label:'有码TAG',  sec:'normal',     etype:'tag' },
      { label:'无码片商', sec:'uncensored', etype:'studio' },
      { label:'无码女优', sec:'uncensored', etype:'actress' },
      { label:'无码TAG',  sec:'uncensored', etype:'tag' },
      { label:'欧美片商', sec:'western',    etype:'studio' },
      { label:'欧美女优', sec:'western',    etype:'actress' },
      { label:'欧美TAG',  sec:'western',    etype:'tag' },
      { label:'国产女优', sec:'domestic',   etype:'actress' },
      { label:'国产TAG',  sec:'domestic',   etype:'tag' },
      { label:'FC2系列',  sec:'fc2',        etype:'studio' },
      { label:'FC2 TAG',  sec:'fc2',        etype:'tag' }
    ];
  }
  function actorIndexDefs(){
    return [
      { id:'normalActress',     label:'有码女优', etype:'actress', sec:'normal' },
      { id:'uncensoredActress', label:'无码女优', etype:'actress', sec:'uncensored' },
      { id:'westernActress',    label:'欧美女优', etype:'actress', sec:'western' },
      { id:'domesticActress',   label:'国产女优', etype:'actress', sec:'domestic' },
      { id:'maleActor',         label:'男优',     etype:'actor',   sec:'normal' }
    ];
  }
  function sectionForIndex(url, name){
    url = s(url); name = s(name);
    if(/u10\.|uncensored/i.test(url) || /^无码/.test(name)) return 'uncensored';
    if(/fc2|f04\./i.test(url) || /^FC2/i.test(name)) return 'fc2';
    if(/western_cat|western/i.test(url) || /^欧美/.test(name)) return 'western';
    if(/domestic_cat|domestic/i.test(url) || /^国产/.test(name)) return 'domestic';
    return 'normal';
  }
  function parseIndexEntries(html, url, name){
    var raw = s(html), out = [], seen = {}, sec = sectionForIndex(url, name), i, x, t, h, img;
    var tlBlocks = extractDivBlocksByClass(raw, 'tagslist');
    if(tlBlocks.length){
      var liRe = /<li\b[^>]*>([\s\S]*?)<\/li>/ig, lm;
      for(i=0;i<tlBlocks.length;i++){
        liRe.lastIndex = 0;
        while((lm = liRe.exec(tlBlocks[i])) !== null){
          var li = lm[1], aM = li.match(/<a\b([^>]*)href=["']([^"']+)["']([^>]*)>([\s\S]*?)<\/a>/i);
          if(!aM) continue;
          h = abs(aM[2], url);
          if(!h || seen[h] || detailPathRe.test(h)) continue;
          if(!/\/(?:t(?:\d+)?|list)\//i.test(h) && !/\/list\.php\?id=/i.test(h)) continue;
          var pM = aM[4].match(/<p\b[^>]*>([\s\S]*?)<\/p>/i);
          t = trim((pM ? strip(pM[1]) : strip(aM[4])).replace(/[▼▾▽:：]/g, ''));
          if(!t){
            var altM = li.match(/(?:alt|title)=["']([^"']+)["']/i);
            t = altM ? trim(decode(altM[1])) : '';
          }
          if(!t || /^(首页|上一页|下一页|最大页\d*|\d+)$/.test(t)) continue;
          seen[h] = 1;
          var imM = li.match(/<img\b[^>]*>/i);
          img = imM ? attrImage(imM[0], h) : '';
          out.push({ text: t, href: h, img: img ? image(img, h) : '', rawImg: img || '', section: sec });
        }
      }
      if(out.length) return out;
    }
    var a = allAnchors(raw, url), start = -1, end = 1e15, homeCount = 0;
    for(i=0;i<a.length;i++){
      if(trim(a[i].text.replace(/[▼▾▽:：]/g, '')) === '首页'){
        homeCount++;
        if(homeCount === 1) start = a[i].index;
        else if(homeCount === 2){ end = a[i].index; break; }
      }
    }
    if(start < 0) start = 0;
    for(i=0;i<a.length;i++){
      x = a[i];
      if(x.index <= start || x.index >= end) continue;
      t = trim(x.text.replace(/[▼▾▽:：]/g, ''));
      if(!t || /^(首页|上一页|下一页|最大页\d*|\d+)$/.test(t)) continue;
      h = abs(x.href, url);
      if(!h || seen[h] || detailPathRe.test(h)) continue;
      if(!/\/(?:t(?:\d+)?|list)\//i.test(h) && !/\/list\.php\?id=/i.test(h)) continue;
      seen[h] = 1;
      img = /<img\b/i.test(x.raw || '') ? attrImage(x.raw, h) : '';
      out.push({ text: t, href: h, img: img ? image(img, h) : '', rawImg: img || '', section: sec });
    }
    return out;
  }
  function entityMeta(html, url, name, fallbackImg, typeOverride){
    var raw = s(html), plain = strip(raw), count = 0, m, filters = [], seen = {}, seg, a, i, t, h, imgUrlRaw = '', cut, region, ims, j, cands, k, type = typeOverride || 'entity';
    m = plain.match(/(?:\[|【)?\s*(\d{1,6})\s*(?:个|個)?\s*作品\s*(?:\]|】)?/i);
    if(m) count = parseInt(m[1], 10) || 0;
    cut = raw.search(/筛选|篩選/); if(cut < 0) cut = Math.min(raw.length, 30000);
    region = raw.substring(Math.max(0, cut - 8000), cut);
    if(fallbackImg) imgUrlRaw = abs(fallbackImg, url);
    ims = region.match(/<img\b[^>]*>/ig) || [];
    for(i=ims.length-1;i>=0 && !imgUrlRaw;i--){
      cands = imageCandidates(ims[i], url);
      for(j=0;j<cands.length;j++){
        k = cands[j];
        if(!k || isPlaceholderImage(k) || /banner|qr/i.test(k)) continue;
        imgUrlRaw = k; break;
      }
    }
    seg = segment(raw, '筛选', '首页') || segment(raw, '篩選', '首页');
    a = allAnchors(seg || raw, url);
    for(i=0;i<a.length;i++){
      t = trim(a[i].text);
      if(!/^(全部|磁力|字幕|单体|單體|单体作品|單體作品|无码破解|無碼破解|高清)$/.test(t)) continue;
      h = abs(a[i].href, url);
      if(!h) continue;
      if((seg || h.indexOf(s(url).replace(/[?#].*$/, '')) === 0) && !seen[t + '|' + h]){
        seen[t + '|' + h] = 1;
        filters.push({ text: t, href: h });
      }
    }
    return {
      name: name || titleFromHtml(raw) || '资料',
      type: type,
      typeLabel: type==='actress'?'女优':type==='actor'?'男优':type==='studio'?'片商':type==='tag'?'TAG':'分类',
      count: count,
      img: imgUrlRaw ? image(imgUrlRaw, url) : '',
      rawImg: imgUrlRaw,
      filters: filters
    };
  }

  /* Rankings & 5-Zone + Multi-Type Search */
  function rankRoot(){ return getBase() + '/top100.php'; }
  function rankModes(html){
    var a = allAnchors(segment(html, '筛选:', '首页'), rankRoot()), out = [], seen = {}, i;
    for(i=0;i<a.length;i++){
      if(!/(TOP20|周作品排名|月作品排名)/.test(a[i].text) || seen[a[i].href]) continue;
      seen[a[i].href] = 1;
      out.push(a[i]);
    }
    return out.length ? out : [{ text:'热门TOP20', href: rankRoot() }];
  }
  function searchRoot(kind){
    var b = getBase();
    if(kind === 'uncensored') return getSubBase('uncensored') + '/search.php';
    if(kind === 'fc2') return getSubBase('fc2') + '/search.php';
    if(kind === 'western') return b + '/western_search.java';
    if(kind === 'domestic') return b + '/domestic_search.php';
    return b + '/search.php';
  }
  function formEncode(obj){
    var a = [], k;
    for(k in obj) if(Object.prototype.hasOwnProperty.call(obj, k)) a.push(encodeURIComponent(k) + '=' + encodeURIComponent(s(obj[k])));
    return a.join('&');
  }
  function parseSearchForm(html, base){
    var raw = s(html), fm = raw.match(/<form\b([^>]*)>([\s\S]*?)<\/form>/i);
    if(!fm) return null;
    var attrs = fm[1], body = fm[2], am = attrs.match(/action=["']([^"']*)["']/i), mm = attrs.match(/method=["']([^"']*)["']/i);
    var action = abs(am ? am[1] : '', base) || base, method = (mm ? mm[1] : 'GET').toUpperCase(), inputs = {}, qName = '', re = /<input\b([^>]*)>/ig, m;
    while((m = re.exec(body)) !== null){
      var nm = m[1].match(/name=["']([^"']+)["']/i); if(!nm) continue;
      var name = nm[1], vm = m[1].match(/value=["']([^"']*)["']/i), tm = m[1].match(/type=["']([^"']*)["']/i);
      var val = vm ? decode(vm[1]) : '', type = (tm ? tm[1] : 'text').toLowerCase();
      inputs[name] = val;
      if(!qName && (type === 'text' || type === 'search' || /key|word|search|query|q|^s$/i.test(name))) qName = name;
    }
    var selectName = '', searchTypes = [], selM = body.match(/<select\b([^>]*)name=["']([^"']+)["']([^>]*)>([\s\S]*?)<\/select>/i);
    if(selM){
      selectName = selM[2];
      var optRe = /<option\b([^>]*)value=["']([^"']*)["']([^>]*)>([\s\S]*?)<\/option>/ig, om;
      while((om = optRe.exec(selM[4])) !== null){
        var ot = strip(om[4]), ov = decode(om[2]);
        if(ot && ov) searchTypes.push({ label: ot, value: ov });
      }
      if(searchTypes.length) inputs[selectName] = searchTypes[0].value;
    }
    if(!qName) for(var k in inputs) if(Object.prototype.hasOwnProperty.call(inputs, k) && !/token|csrf|submit|type|code|hash|SearchType/i.test(k)){ qName = k; break; }
    return { action: action, method: method, inputs: inputs, qName: qName, selectName: selectName, searchTypes: searchTypes };
  }
  function execSearch(kind, keyword, pageNo, searchTypeLabel){
    var root = searchRoot(kind), landing = fetchHtml(root), form = parseSearchForm(landing, root), html = '', target = root, kw = trim(keyword);
    if(!kw) return { html:'', url:root, items:[], entities:[], searchTypes:[], error:'EMPTY_KEYWORD' };
    if(isBadHtml(landing) && !form)return {items:[],entities:[],searchTypes:[],url:root,html:'',error:'UNAVAILABLE'};
    var types = (form && form.searchTypes) ? form.searchTypes : [];
    if(form && form.qName){
      form.inputs[form.qName] = kw;
      if(form.selectName && types.length){
        var chosen = types[0].value;
        if(searchTypeLabel){
          for(var ti=0;ti<types.length;ti++) if(types[ti].label === searchTypeLabel || types[ti].value === searchTypeLabel){ chosen = types[ti].value; break; }
        }
        form.inputs[form.selectName] = chosen;
      }
      var body = formEncode(form.inputs);
      target = form.action;
      if(form.method === 'POST'){
        try{ html = unboxHtml(s(fetch(target, { method:'POST', body:body, headers:{ 'User-Agent':UA, 'Referer':root, 'Content-Type':'application/x-www-form-urlencoded' }, timeout:10000 }))); }catch(e){ html = ''; }
        if(isBadHtml(html)) html = fetchHtml(target + (target.indexOf('?')>=0?'&':'?') + body);
      }else{
        target += (target.indexOf('?') >= 0 ? '&' : '?') + body;
        html = fetchHtml(target);
      }
    }else{
      var guesses = ['s','keyword','key','search','q'], gi;
      for(gi=0;gi<guesses.length && !html;gi++){
        target = root + '?' + guesses[gi] + '=' + encodeURIComponent(kw);
        html = fetchHtml(target, 6500);
        if(parseMovies(html, kind, root).length) break;
      }
    }
    if(pageNo && parseInt(pageNo, 10) > 1 && html){
      var pu = paginatedUrl(target, pageNo, html);
      // The site's pagination may mix raw UTF-8 text with already escaped fields.
      if(pu && pu !== target){
        target = pu.replace(/[^\x21-\x7e]+/g,encodeURIComponent);
        html = fetchHtml(target);
      }
      else if(!pu){ return { html:'', url:target, items:[], entities:[], searchTypes:types, error:'END' }; }
    }
    var items = parseMovies(html, kind, target);
    var entities = /tagslist/i.test(html) ? parseIndexEntries(html, target, sectionName(kind)) : [];
    return { html:html, url:target, items:items, entities:entities, searchTypes:types, error:(items.length||entities.length)?'':isBadHtml(html)?'UNAVAILABLE':'NO_RESULTS' };
  }

  /* Local User Data Helpers (Compatible with existing MyAv files!) */
  function readJson(path, def){
    try{
      var raw = '';
      if(typeof fetchPC === 'function') raw = s(fetchPC(path) || '');
      if(!raw && typeof readFile === 'function') raw = s(readFile(path) || '');
      if(!raw) return def;
      var j = JSON.parse(raw);
      return (j === undefined || j === null) ? def : j;
    }catch(e){ return def; }
  }
  function writeJson(path, obj){ try{ if(typeof writeFile === 'function') writeFile(path, JSON.stringify(obj)); return true; }catch(e){ return false; } }
  function favoriteList(){ var a = readJson(FAVORITE_PATH, []); return Array.isArray(a) ? a : []; }
  function isFavorite(key){ var a = favoriteList(); for(var i=0;i<a.length;i++) if(a[i] && s(a[i].key||a[i].href) === s(key)) return true; return false; }
  function toggleFavorite(item){
    item = item || {};
    var key = s(item.key || item.href), a = favoriteList(), out = [], found = false;
    if(!key) return false;
    for(var i=0;i<a.length;i++){
      if(a[i] && s(a[i].key || a[i].href) === key){ found = true; continue; }
      out.push(a[i]);
    }
    if(!found){ item.key = key; item.savedAt = Date.now(); out.unshift(item); }
    writeJson(FAVORITE_PATH, out.slice(0, 500));
    return !found;
  }
  function actorFavoriteList(){ var a = readJson(ACTOR_FAVORITE_PATH, []); return Array.isArray(a) ? a : []; }
  function isActorFavorite(key){ var a = actorFavoriteList(); for(var i=0;i<a.length;i++) if(a[i] && s(a[i].key||a[i].href) === s(key)) return true; return false; }
  function toggleActorFavorite(item){
    item = item || {};
    var key = s(item.key || item.href), a = actorFavoriteList(), out = [], found = false;
    if(!key) return false;
    for(var i=0;i<a.length;i++){
      if(a[i] && s(a[i].key || a[i].href) === key){ found = true; continue; }
      out.push(a[i]);
    }
    if(!found){ item.key = key; item.savedAt = Date.now(); out.unshift(item); }
    writeJson(ACTOR_FAVORITE_PATH, out.slice(0, 300));
    return !found;
  }
  function historyList(){ var a = readJson(HISTORY_PATH, []); return Array.isArray(a) ? a : []; }
  function touchHistory(item){
    if(!item || !item.key) return;
    var a = historyList(), out = [];
    for(var i=0;i<a.length;i++) if(!a[i] || s(a[i].key || a[i].href) !== s(item.key)) out.push(a[i]);
    item.visitedAt = Date.now();
    out.unshift(item);
    writeJson(HISTORY_PATH, out.slice(0, 300));
  }
  function searchHistory(){
    var out=[];
    try{
      var a=JSON.parse(getItem(SEARCH_HISTORY_KEY,'[]') || '[]');
      if(Array.isArray(a))a.forEach(function(value){
        var q=searchText(value);
        if(q && out.indexOf(q)<0)out.push(q);
      });
    }catch(e){}
    return out;
  }
  function pushSearchHistory(q){
    q = trim(q); if(!q) return;
    var a = searchHistory(), out = [q];
    for(var i=0;i<a.length;i++) if(s(a[i]) !== q) out.push(s(a[i]));
    try{ setItem(SEARCH_HISTORY_KEY, JSON.stringify(out.slice(0, 16))); }catch(e){}
  }
  function clearSearchHistory(){ try{ setItem(SEARCH_HISTORY_KEY, '[]'); }catch(e){} }

  function layoutKey(name){ return 'myav_layout_' + name; }
  function layoutCol(name, def){
    var v = '';
    try{ v = getItem(layoutKey(name), def || 'movie_2'); }catch(e){ v = def || 'movie_2'; }
    if(v === '3' || v === 'movie_3') return 'movie_3';
    if(v === '1' || v === 'movie_1_left_pic') return 'movie_1_left_pic';
    return 'movie_2';
  }
  function cycleLayout(name){
    var cur = layoutCol(name, 'movie_2');
    var next = cur === 'movie_2' ? 'movie_3' : (cur === 'movie_3' ? 'movie_1_left_pic' : 'movie_2');
    try{ setItem(layoutKey(name), next); }catch(e){}
    return next;
  }
  function layoutLabel(col){ return col==='movie_3'?'三列':(col==='movie_1_left_pic'?'左图':'双列'); }

  /* ============================================================================
   * JAVDB V3 FEATURE 1: Shared「JAV 聚合播放引擎」(with Built-in 10-Source Fallback)
   * ============================================================================ */
  var _playCache = null;
  var _playSource = 'builtin';

  function builtinPlayback(){
    var fallbackIcon = localIcon('play');
    var normFc2Dash = function(c){ return s(c).toLowerCase().replace(/fc2[^0-9]*ppv[^0-9]*(\d+)/i, 'fc2ppv-$1'); };
    var normFc2Space = function(c){ return s(c).toLowerCase().replace(/fc2[^0-9]*ppv[^0-9]*(\d+)/i, 'fc2ppv $1'); };
    var list = [
      { id:'missav',     name:'MissAV',   color:'#FF3B30', icon:fallbackIcon, searchUrl:function(c){ return 'https://missav.ws/cn/' + encodeURIComponent(s(c).toLowerCase()); } },
      { id:'netflav',    name:'Netflav',  color:'#E11D48', icon:fallbackIcon, searchUrl:function(c){ return 'https://netflav.com/search?type=title&keyword=' + encodeURIComponent(c); } },
      { id:'javguru',    name:'JavGuru',  color:'#06B6D4', icon:fallbackIcon, searchUrl:function(c){ return 'https://jav.guru/?s=' + encodeURIComponent(c); } },
      { id:'javhd',      name:'JavHD',    color:'#F59E0B', icon:fallbackIcon, searchUrl:function(c){ return 'https://javhd.today/?s=' + encodeURIComponent(c); } },
      { id:'jable',      name:'Jable',    color:'#FF8C00', icon:fallbackIcon, searchUrl:function(c){ return 'https://jable.tv/videos/' + encodeURIComponent(normFc2Dash(c)) + '/'; } },
      { id:'123av',      name:'123AV',    color:'#2563EB', icon:fallbackIcon, searchUrl:function(c){ return 'https://123av.com/zh/search?keyword=' + encodeURIComponent(c); } },
      { id:'av01',       name:'AV01',     color:'#8A2BE2', icon:fallbackIcon, searchUrl:function(c){ return 'https://www.av01.media/' + encodeURIComponent(s(c).toLowerCase()); } },
      { id:'njav',       name:'NJav',     color:'#1E90FF', icon:fallbackIcon, searchUrl:function(c){ return 'https://njav.tv/zh/v/' + encodeURIComponent(s(c).toLowerCase()); } },
      { id:'supjav',     name:'SupJav',   color:'#6366F1', icon:fallbackIcon, searchUrl:function(c){ return 'https://supjav.com/zh/?s=' + encodeURIComponent(normFc2Space(c)); } },
      { id:'magnet_hub', name:'磁力聚搜', color:'#64748B', icon:fallbackIcon, searchUrl:function(c){ return 'hiker://search?s=' + encodeURIComponent(c); } }
    ];
    return {
      version: 'builtin-fallback',
      normalizeCode: function(c){ return trim(c).toUpperCase().replace(/\s+/g, '-'); },
      providers: function(){ return list; },
      resolve: function(id, code){
        var c = this.normalizeCode(code);
        for(var i=0;i<list.length;i++){
          if(list[i].id === id){
            var u = list[i].searchUrl(c);
            return /^hiker:\/\//i.test(u) ? u : ('video://' + u);
          }
        }
        return 'toast://未找到播放源';
      },
      providerUrl: function(id, code){
        var target = this.resolve(id, code);
        return $('#noLoading#').lazyRule(function(u){ return u; }, target);
      },
      renderSection: function(d, code, opts){
        opts = opts || {};
        var c = this.normalizeCode(code);
        var colType = opts.col_type || 'icon_5';
        if(opts.showHeader !== false){
          d.push({
            title: '‘‘’’<b><font color="#2563EB">▍</font> 第三方在线播放</b> <small><font color="#64748B">(' + list.length + ' 源 · 内置兜底)</font></small>',
            col_type: 'text_1',
            url: 'hiker://empty',
            extra: { lineVisible: false }
          });
        }
        for(var i=0;i<list.length;i++){
          var p = list[i], su = p.searchUrl(c);
          var lc = [];
          if(!/^hiker:\/\//i.test(su)) lc.push({ title:'X5 网页打开', js:$.toString(function(u){ return 'x5://' + u; }, su) });
          lc.push({ title:'复制番号 ' + c, js:$.toString(function(q){ return 'copy://' + q; }, c) });
          d.push({
            title: '‘‘’’<b><font color="' + p.color + '">' + p.name + '</font></b>',
            pic_url: p.icon,
            img: p.icon,
            url: this.providerUrl(p.id, c),
            col_type: colType,
            extra: { lineVisible: false, longClick: lc }
          });
        }
        return d;
      }
    };
  }

  function loadSharedPlayback(force){
    if(_playCache && !force) return _playCache;
    try{
      var __s = '';
      if(typeof readFile === 'function'){
        try{ __s = String(readFile(SHARED_PB_PATH) || ''); }catch(_rf){}
      }
      if(!__s || !__s.trim()) __s = (function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/shared/jav-playback/main.js");
      var __m = eval(__s);
      if(__m && typeof __m.resolve === 'function' && typeof __m.providers === 'function'){
        _playSource = 'shared:' + String(__m.version || '');
        _playCache = __m;
        return _playCache;
      }
    }catch(e){}
    _playSource = 'builtin';
    _playCache = builtinPlayback();
    return _playCache;
  }

  function renderPlaybackSection(d, code, opts){
    var sdk = loadSharedPlayback(false);
    if(typeof sdk.renderSection === 'function') sdk.renderSection(d, code, opts || { showHeader: true, col_type: 'icon_5' });
    else if(typeof sdk.renderInto === 'function') sdk.renderInto(d, { code: code });
    if(_playSource.indexOf('shared:') !== 0){
      d.push({
        title: '‘‘’’<small><font color="#64748B">💡 提示：在「我的规则仓库 → 工具」安装「JAV 聚合播放引擎」可自动解锁 10 源免嗅探极速解析</font></small>',
        col_type: 'text_1',
        url: 'hiker://empty',
        extra: { lineVisible: false }
      });
    }
  }

  /* ============================================================================
   * JAVDB V3 FEATURE 2: Long-Press Magnet -> Cloud-Drive Playback + 光鸭 Dynamic Discovery
   * ============================================================================ */
  function magnetLongClicks(link){
    link = trim(link);
    return [
      {
        title: '115',
        js: $.toString(function(m){
          m = String(m||'').replace(/&amp;/gi,'&').trim();
          if(!m || m.indexOf('magnet:?') !== 0) return 'toast://未识别到磁力链接';
          return 'hiker://page/115Offline?rule=115.简&page=fypage&add=' + encodeURIComponent(m);
        }, link)
      },
      {
        title: '迅雷',
        js: $.toString(function(m){
          m = String(m||'').replace(/&amp;/gi,'&').trim();
          if(!m) return 'toast://未识别到磁力链接';
          var raw = '';
          try{ raw = typeof request === 'function' ? String(request('hiker://home@迅雷')||'') : String(fetch('hiker://home@迅雷')||''); }catch(e){}
          if(!raw || raw === 'null') return 'toast://未安装 迅雷';
          return 'hiker://page/diaoyong?rule=迅雷&page=fypage#' + m;
        }, link)
      },
      {
        title: 'PikPak',
        js: $.toString(function(m){
          m = String(m||'').replace(/&amp;/gi,'&').trim();
          if(!m) return 'toast://未识别到磁力链接';
          var raw = '';
          try{ raw = typeof request === 'function' ? String(request('hiker://home@PikPak')||'') : String(fetch('hiker://home@PikPak')||''); }catch(e){}
          if(!raw || raw === 'null') return 'toast://未安装 PikPak';
          return 'hiker://page/fxlj?rule=PikPak&realurl=' + encodeURIComponent(m);
        }, link)
      },
      {
        title: '光鸭',
        js: $.toString(function(m){
          m = String(m||'').replace(/&amp;/gi,'&').trim();
          if(!m || m.indexOf('magnet:?') !== 0) return 'toast://未识别到磁力链接';
          function homeRule(rule){
            try{ if(typeof request === 'function'){ var r = String(request('hiker://home@'+rule)||''); if(r && r!=='null') return r; } }catch(e){}
            try{ if(typeof fetch === 'function'){ var f = String(fetch('hiker://home@'+rule)||''); if(f && f!=='null') return f; } }catch(e2){}
            return '';
          }
          function parseRule(raw){
            var str = String(raw||'').trim(), p = str.indexOf('￥home_rule￥');
            if(p >= 0) str = str.substring(p + '￥home_rule￥'.length);
            else { p = str.indexOf('{'); if(p >= 0) str = str.substring(p); }
            try{ return JSON.parse(str); }catch(e){ return null; }
          }
          function pagesOf(o){
            var p = o && o.pages;
            if(!p) return [];
            if(p instanceof Array) return p;
            try{ var a = JSON.parse(String(p)); return a instanceof Array ? a : []; }catch(e){ return []; }
          }
          function scorePage(x){
            var n = String(x&&x.name||''), p = String(x&&x.path||''), r = String(x&&x.rule||''), str = (n+' '+p+' '+r).toLowerCase(), v = 0;
            if(p === 'magnet') v += 100;
            if(/磁力|云添加|离线/.test(n)) v += 80;
            if(/magnet|cloud.?add|cloudadd|offline|offlineadd|addtask|add/.test(p.toLowerCase())) v += 60;
            if(/磁力|云添加|resolve_res|create_task|realurl|magnet/.test(str)) v += 30;
            if(/diaoyong|fxlj|调用/.test(str)) v += 15;
            return v;
          }
          var rules = ['光鸭云盘','光鸭'], ri, raw, o, ps, i, best = null, bestScore = 0, sc, ruleName = '';
          for(ri=0;ri<rules.length;ri++){
            raw = homeRule(rules[ri]);
            if(!raw) continue;
            o = parseRule(raw);
            if(!o) continue;
            ps = pagesOf(o);
            for(i=0;i<ps.length;i++){
              sc = scorePage(ps[i]);
              if(sc > bestScore && ps[i] && ps[i].path){ best = ps[i]; bestScore = sc; ruleName = rules[ri]; }
            }
            if(bestScore >= 80) break;
          }
          try{ if(typeof setClipBoard==='function') setClipBoard(m); else if(typeof copy==='function') copy(m); }catch(_c){}
          if(best && best.path){
            var em = encodeURIComponent(m), er = encodeURIComponent(ruleName);
            return 'hiker://page/' + best.path + '?rule=' + er + '&page=fypage&realurl=' + em + '&url=' + em + '&add=' + em + '&magnet=' + em + '&input=' + em;
          }
          for(ri=0;ri<rules.length;ri++){
            raw = homeRule(rules[ri]);
            if(raw) return 'hiker://search?s=' + encodeURIComponent(m) + '&rule=' + encodeURIComponent(rules[ri]);
          }
          return 'toast://未检测到光鸭云盘小程序，请先确认规则已安装';
        }, link)
      },
      {
        title: '123云盘',
        js: $.toString(function(m){
          m = String(m||'').replace(/&amp;/gi,'&').trim();
          if(!m) return 'toast://未识别到磁力链接';
          var raw = '';
          try{ raw = typeof request === 'function' ? String(request('hiker://home@123云盘')||'') : String(fetch('hiker://home@123云盘')||''); }catch(e){}
          if(!raw || raw === 'null') return 'toast://未安装 123云盘';
          return 'hiker://page/diaoyong?rule=123云盘&page=fypage&realurl=' + encodeURIComponent(m);
        }, link)
      },
      {
        title: '复制磁链',
        js: $.toString(function(m){ return 'copy://' + String(m||'').trim(); }, link)
      }
    ];
  }

  /* ============================================================================
   * JAVDB V3 FEATURE 3: Custom Search Config + Section + Settings Page
   * ============================================================================ */
  function customSearchConfig(){
    var def = { mode: 'scroll_button', items: [] };
    try{
      var c = JSON.parse(getItem(CUSTOM_SEARCH_KEY, '') || '');
      if(!c || typeof c !== 'object') return def;
      if(!Array.isArray(c.items)) c.items = [];
      var allow = ['scroll_button','flex_button','icon_small_4','icon_round_small_4'];
      if(allow.indexOf(s(c.mode)) < 0) c.mode = 'scroll_button';
      c.items = c.items.filter(function(x){ return x && trim(x.title); }).map(function(x){
        return { title: trim(x.title), rule: trim(x.rule), pic: trim(x.pic) };
      });
      return c;
    }catch(e){ return def; }
  }

  function customSearchSection(d, query, opts){
    var cfg = customSearchConfig();
    if(!cfg.items.length) return;
    var q = trim(query);
    if(!q) return;
    opts = opts || {};
    if(opts.showHeader !== false){
      d.push({
        title: '‘‘’’<b><font color="#2563EB">▍</font> 自定义搜索</b> <small><font color="#64748B">' + q + '</font></small>',
        desc: '点击管理 →',
        col_type: 'text_1',
        url: page('myavCustomSearchSettings', {}),
        extra: { lineVisible: false }
      });
    }
    for(var i=0;i<cfg.items.length;i++){
      var x = cfg.items[i];
      var u = 'hiker://search?s=' + encodeURIComponent(q) + (x.rule ? ('&rule=' + encodeURIComponent(x.rule)) : '');
      var row = { title: x.title, url: u, col_type: cfg.mode, extra: { lineVisible: false } };
      if(x.pic){ row.pic_url = x.pic; row.img = x.pic; }
      else if(cfg.mode.indexOf('icon_') === 0){ row.pic_url = localIcon('search'); row.img = localIcon('search'); }
      d.push(row);
    }
  }

  function customSearchSettings(){
    var d = [], c = customSearchConfig();
    setPageTitle('MyAv · 自定义搜索');
    d.push(section('自定义搜索配置', '格式：显示名@@小程序名@@图片链接'));
    d.push({
      title: '配置说明',
      desc: '格式：显示名@@小程序名@@图片链接\n小程序名留空 = 海阔全局聚搜。\n影片详情页自动优先使用「番号」检索，无番号时使用标题。',
      url: 'hiker://empty',
      col_type: 'long_text',
      extra: { lineVisible: false }
    });
    if(c.items.length){
      d.push({ title: '已配置 ' + c.items.length + ' 项 · 样式：' + c.mode, url: 'hiker://empty', col_type: 'text_1', extra: { lineVisible: false } });
      for(var i=0;i<c.items.length;i++){
        var x = c.items[i];
        d.push({ title: (i + 1) + '. ' + x.title, desc: (x.rule || '海阔聚搜') + (x.pic ? ' · 自定义图标' : ''), url: 'hiker://empty', col_type: 'text_2', extra: { lineVisible: false } });
      }
    }else{
      d.push({ title: '暂无自定义搜索项', desc: '点击下方「＋ 添加」新增自定义聚搜或指定小程序搜索', url: 'hiker://empty', col_type: 'text_center_1', extra: { lineVisible: false } });
    }
    d.push({ col_type: 'blank_block' });
    d.push({
      title: '＋ 添加',
      col_type: 'text_3',
      url: $('显示名@@小程序名@@图片链接', '示例：海阔聚搜@@@@\n示例：云盘搜@@某小程序@@https://.../icon.png').input(function(){
        var a = String(input||'').split('@@');
        if(a.length < 3) return 'toast://格式不正确，应为：显示名@@小程序名@@图片链接';
        var o = { title: String(a[0]||'').trim(), rule: String(a[1]||'').trim(), pic: a.slice(2).join('@@').trim() };
        if(!o.title) return 'toast://显示名不能为空';
        var cfg;
        try{ cfg = JSON.parse(getItem('myav_custom_search_v1', '')); if(!cfg||typeof cfg!=='object') throw 0; }catch(e){ cfg = { mode:'scroll_button', items:[] }; }
        if(!Array.isArray(cfg.items)) cfg.items = [];
        if(!cfg.mode) cfg.mode = 'scroll_button';
        if(cfg.items.some(function(x){ return String(x.title||'') === o.title; })) return 'toast://显示名已存在，请用修改';
        cfg.items.push(o);
        setItem('myav_custom_search_v1', JSON.stringify(cfg));
        refreshPage(false);
        return 'toast://添加成功';
      })
    });
    d.push({
      title: '✎ 修改',
      col_type: 'text_3',
      url: $(c.items.map(function(x){ return x.title; }), 2, '选择要修改的搜索').select(function(){
        var name = input, cfg;
        try{ cfg = JSON.parse(getItem('myav_custom_search_v1', '')); }catch(e){ cfg = { mode:'scroll_button', items:[] }; }
        if(!cfg || !Array.isArray(cfg.items)) return 'toast://配置不存在';
        var idx = -1;
        for(var k=0;k<cfg.items.length;k++) if(String(cfg.items[k].title||'') === String(name)){ idx = k; break; }
        if(idx < 0) return 'toast://未找到该项';
        var old = cfg.items[idx], text = String(old.title||'') + '@@' + String(old.rule||'') + '@@' + String(old.pic||'');
        return $(text, '显示名@@小程序名@@图片链接').input(function(i2){
          var a = String(input||'').split('@@');
          if(a.length < 3) return 'toast://格式不正确，应为：显示名@@小程序名@@图片链接';
          var o = { title: String(a[0]||'').trim(), rule: String(a[1]||'').trim(), pic: a.slice(2).join('@@').trim() };
          if(!o.title) return 'toast://显示名不能为空';
          var c2;
          try{ c2 = JSON.parse(getItem('myav_custom_search_v1', '')); }catch(e2){ c2 = { mode:'scroll_button', items:[] }; }
          if(!c2 || !Array.isArray(c2.items) || i2 < 0 || i2 >= c2.items.length) return 'toast://配置已变化，请重试';
          if(c2.items.some(function(x, ix){ return ix !== i2 && String(x.title||'') === o.title; })) return 'toast://显示名已存在';
          c2.items[i2] = o;
          setItem('myav_custom_search_v1', JSON.stringify(c2));
          refreshPage(false);
          return 'toast://修改成功';
        }, idx);
      })
    });
    d.push({
      title: '－ 删除',
      col_type: 'text_3',
      url: $(c.items.map(function(x){ return x.title; }), 2, '选择要删除的搜索').select(function(){
        var name = input;
        return $('确定删除 ' + name + '？').confirm(function(n2){
          var cfg;
          try{ cfg = JSON.parse(getItem('myav_custom_search_v1', '')); }catch(e){ cfg = { mode:'scroll_button', items:[] }; }
          if(!cfg || !Array.isArray(cfg.items)) return 'toast://配置不存在';
          cfg.items = cfg.items.filter(function(x){ return String(x.title||'') !== String(n2); });
          setItem('myav_custom_search_v1', JSON.stringify(cfg));
          refreshPage(false);
          return 'toast://已删除';
        }, name);
      })
    });
    d.push({
      title: '↕ 排序',
      desc: '上移 / 下移 / 置顶 / 置底',
      col_type: 'text_2',
      extra: { lineVisible: false },
      url: $(c.items.map(function(x){ return x.title; }), 2, '选择要调整的搜索').select(function(){
        var name = input;
        return $(['上移','下移','置顶','置底'], 1, '调整 ' + name).select(function(n2){
          var op = input, cfg;
          try{ cfg = JSON.parse(getItem('myav_custom_search_v1', '')); }catch(e){ cfg = { mode:'scroll_button', items:[] }; }
          if(!cfg || !Array.isArray(cfg.items)) return 'toast://配置不存在';
          var idx = -1;
          for(var k=0;k<cfg.items.length;k++) if(String(cfg.items[k].title||'') === String(n2)){ idx = k; break; }
          if(idx < 0) return 'toast://未找到该配置';
          var it = cfg.items.splice(idx, 1)[0], ni = idx;
          if(op === '上移') ni = Math.max(0, idx - 1);
          else if(op === '下移') ni = Math.min(cfg.items.length, idx + 1);
          else if(op === '置顶') ni = 0;
          else if(op === '置底') ni = cfg.items.length;
          cfg.items.splice(ni, 0, it);
          setItem('myav_custom_search_v1', JSON.stringify(cfg));
          refreshPage(false);
          return 'toast://排序已保存';
        }, name);
      })
    });
    d.push({
      title: '展示样式 · ' + c.mode,
      desc: '切换详情页自定义搜索按钮外观',
      col_type: 'text_2',
      extra: { lineVisible: false },
      url: $(['滚动按钮','普通按钮','四列小图标','四列圆形图标'], 1, '选择展示样式').select(function(){
        var names = ['滚动按钮','普通按钮','四列小图标','四列圆形图标'], vals = ['scroll_button','flex_button','icon_small_4','icon_round_small_4'], i = names.indexOf(input), cfg;
        try{ cfg = JSON.parse(getItem('myav_custom_search_v1', '')); }catch(e){ cfg = { mode:'scroll_button', items:[] }; }
        if(!cfg || typeof cfg !== 'object') cfg = { mode:'scroll_button', items:[] };
        if(!Array.isArray(cfg.items)) cfg.items = [];
        cfg.mode = vals[i < 0 ? 0 : i];
        setItem('myav_custom_search_v1', JSON.stringify(cfg));
        refreshPage(false);
        return 'toast://样式已保存';
      })
    });
    d.push({
      title: '清空自定义搜索',
      col_type: 'text_center_1',
      url: $('确定清空全部自定义搜索？').confirm(function(){
        setItem('myav_custom_search_v1', '');
        refreshPage(false);
        return 'toast://已清空';
      })
    });
    setResult(d);
  }

  /* ============================================================================
   * REDESIGNED TIANKONG UI COMPONENTS (Midnight-Cobalt #0F172A / #2563EB)
   * ============================================================================ */
  function section(title, sub){
    return {
      title: '‘‘’’<b><font color="#2563EB">▍</font> ' + title + '</b>',
      desc: sub ? ('‘‘’’<small><font color="#64748B">' + sub + '</font></small>') : '',
      col_type: 'text_1',
      url: 'hiker://empty',
      extra: { lineVisible: false }
    };
  }
  function chip(label, active, url, col){
    return {
      title: active ? ('‘‘’’<b><font color="#2563EB">' + label + '</font></b>') : label,
      col_type: col || 'scroll_button',
      url: url,
      extra: { backgroundColor: active ? '#EFF6FF' : '', lineVisible: false }
    };
  }
  function emptyCard(title, desc){
    return { title: title || '暂无内容', desc: desc || '', col_type: 'long_text', url: 'hiker://empty', extra: { lineVisible: false } };
  }
  function stateRefresh(key, value, resetKeys){
    return $('#noLoading#').lazyRule(function(k, v, resets){
      putMyVar(k, v);
      if(Array.isArray(resets)) for(var i=0;i<resets.length;i++) putMyVar(resets[i], '');
      refreshPage(false);
      return 'hiker://empty';
    }, key, value, resetKeys || []);
  }
  function sectionTabs(d, key, current, includeVod, resetKeys){
    var xs = [['有码','normal'],['无码','uncensored'],['欧美','western'],['国产','domestic'],['FC2','fc2']];
    if(includeVod) xs.push(['在线视频','vod']);
    for(var i=0;i<xs.length;i++) d.push(chip(xs[i][0], current === xs[i][1], stateRefresh(key, xs[i][1], resetKeys), 'scroll_button'));
  }

  function jumpLongClicks(scope, baseUrl, maxPage){
    if(!scope || !baseUrl || !maxPage || maxPage <= 1) return [];
    return [{
      title: '【跳页】当前共 ' + maxPage + ' 页 · 指定页码',
      js: $.toString(function(sc, bu, mx){
        return $('', '输入 1 到 ' + mx + ' 之间的页码').input(function(sc2, bu2, mx2){
          var n = parseInt(String(input||'').trim(), 10);
          if(!n || n < 1 || n > mx2) return 'toast://请输入 1-' + mx2 + ' 的正确页码';
          putMyVar(sc2, $.require('myav').replacePageParam(bu2, n));
          refreshPage(false);
          return 'toast://已跳转到第 ' + n + ' 页';
        }, sc, bu, mx);
      }, scope, baseUrl, maxPage)
    }];
  }

  function movieCard(m, layoutPageKey, jumpOpts){
    var bits = [];
    if(m.code) bits.push(s(m.code).toUpperCase());
    if(m.flags && m.flags.length) bits.push(m.flags.join('/'));
    if(m.date) bits.push(m.date);
    var pic = m.img || (m.rawImg ? image(m.rawImg, m.href) : localIcon('logo'));
    var isVod = m.section === 'vod' || /\/cont\.php\?id=/i.test(m.href);
    var cardUrl = isVod
      ? $('#noLoading#').lazyRule(function(u){ return $.require('myav').playVod(u); }, m.href)
      : page('myavDetail', { u: m.href, code: m.code || '', sec: m.section || 'normal' });
    var ex = { lineVisible: false, pageTitle: s(m.code || m.title || '影片详情') };
    if(isVod){
      ex.longClick = [
        { title: '查看影片详情', js: $.toString(function(pu){ return pu; }, page('myavDetail', { u: m.href, code: m.code || '', sec: 'vod' })) },
        { title: '网页打开', js: $.toString(function(u){ return 'web://' + u; }, m.href) }
      ];
    }else if(jumpOpts && jumpOpts.maxPage > 1){
      ex.longClick = jumpLongClicks(jumpOpts.scope, jumpOpts.baseUrl, jumpOpts.maxPage);
    }
    return {
      title: m.title || m.code || '影片',
      desc: (isVod ? '▶ 在线直播 · ' : '') + bits.join(' · '),
      pic_url: pic,
      img: pic,
      col_type: layoutCol(layoutPageKey || 'home', 'movie_2'),
      url: cardUrl,
      extra: ex
    };
  }

  function renderMagnetRows(d, mags, limit){
    var max = (limit && limit > 0) ? Math.min(limit, mags.length) : mags.length;
    for(var i=0;i<max;i++){
      var m = mags[i], tags = [];
      if(m.sub) tags.push('中字');
      if(m.is4k) tags.push('4K');
      else if(m.hd) tags.push('高清');
      var meta = [m.size, m.date].filter(Boolean).join(' · ');
      d.push({
        title: (tags.length ? ('‘‘’’<b><font color="#2563EB">[' + tags.join('·') + ']</font></b> ') : '') + (m.title || '磁力资源'),
        desc: (meta ? (meta + ' · ') : '') + '点击复制 · 长按调用 115 / 迅雷 / PikPak / 光鸭 / 123云盘',
        col_type: 'text_1',
        url: 'copy://' + m.link,
        extra: { lineVisible: true, longClick: magnetLongClicks(m.link) }
      });
    }
  }

  // Hiker can expose a raw or still-escaped kw through different entry points.
  // Older history also contains URI-escaped searches. Keep literal + and % intact.
  function searchText(value){
    var text=trim(value);
    for(var i=0;i<2 && /%[a-f0-9]{2}/i.test(text);i++){
      var decoded=safeDecode(text);
      if(decoded===text)break;
      text=decoded;
      if(!/%[c-f][0-9a-f]%[89ab][0-9a-f]/i.test(text))break;
    }
    return trim(text);
  }
  function searchState(globalSearch,p){
    var hostWord=typeof MY_KEYWORD==='undefined'?'':s(MY_KEYWORD);
    var initial=searchText((globalSearch && hostWord) || param('kw','') || hostWord);
    var slot='myav_search_edit_'+encodeURIComponent(initial);
    var current=getMyVar(slot,'');
    // Prefix the edit so an explicitly cleared input differs from an unedited page.
    if(!current && p===1 && typeof addListener==='function'){
      try{
        addListener('onClose',$.toString(function(k){clearMyVar(k);},slot));
        putMyVar(slot,'='+initial);
      }catch(ignore){}
    }
    return {slot:slot,kw:current ? current.slice(1) : initial};
  }
  function searchBox(isHome,state){
    return {
      title: '搜索',
      desc: '输入番号、片名、女优或片商关键词',
      col_type: 'input',
      url: isHome
        ? "(function(){var w=String(input||'').trim();if(!w)return 'toast://请输入关键词';var kw=encodeURIComponent(w);putMyVar('myav_search_edit_'+kw,'');return 'hiker://page/myavSearch?rule=&simple=true&p=fypage&kw='+kw;})()"
        : "(function(){var w=String(input||'').trim();putMyVar("+JSON.stringify(state.slot)+",'='+w);refreshPage(false);return 'hiker://empty';})()",
      extra: { defaultValue: isHome ? '' : state.kw, titleVisible: true, onChange: $.toString(function(){}) }
    };
  }

  /* ============================================================================
   * PAGES (20 Routes)
   * ============================================================================ */
  function pageOffsetUrl(baseUrl, jumpUrl, pageNo, baseHtml){
    if(jumpUrl){
      var jm = jumpUrl.match(/[?&]page=(\d+)/i), jp = jm ? (parseInt(jm[1], 10) || 1) : 1;
      var absP = jp + Math.max(0, (parseInt(pageNo, 10) || 1) - 1);
      return { pageNum: absP, url: absP === jp ? jumpUrl : replacePageParam(jumpUrl, absP) };
    }
    return { pageNum: pageNo, url: paginatedUrl(baseUrl, pageNo, baseHtml) };
  }

  function home(){
    var d = [], p = currentPage(), sec = getMyVar('myav_home_section', 'normal');
    var homeFltKey = 'myav_home_flt_' + sec, jumpKey = 'myav_jump_home';
    var inlineOpen = getMyVar('myav_home_inline_flt', '0') === '1';
    setPageTitle('MyAv');
    if(p === 1){
      d.push(searchBox(true));
      d.push({ title:'筛选', pic_url:localIcon('filter'),   col_type:'icon_5', url:page('myavFilters', {}),   extra:{lineVisible:false} });
      d.push({ title:'女优', pic_url:localIcon('actress'),  col_type:'icon_5', url:page('myavActresses', {}), extra:{lineVisible:false} });
      d.push({ title:'榜单', pic_url:localIcon('rank'),     col_type:'icon_5', url:page('myavRankings', {}),  extra:{lineVisible:false} });
      d.push({ title:'索引', pic_url:localIcon('category'), col_type:'icon_5', url:page('myavIndices', {}),   extra:{lineVisible:false} });
      d.push({ title:'我的', pic_url:localIcon('mine'),     col_type:'icon_5', url:page('myavMine', {}),      extra:{lineVisible:false} });
      sectionTabs(d, 'myav_home_section', sec, true, [jumpKey]);
      d.push({ title: '🔥 热门标签·片商', col_type: 'scroll_button', url: page('myavHot', {}), extra: { backgroundColor: '#FFF1F2', lineVisible: false } });
      d.push(chip(inlineOpen ? '▾ 收起筛选' : '▸ 快捷筛选', inlineOpen, stateRefresh('myav_home_inline_flt', inlineOpen ? '0' : '1'), 'scroll_button'));
    }
    var rootUrl = sectionUrl(sec), activeUrl = getMyVar(homeFltKey, rootUrl) || rootUrl;
    var jumpUrl = getMyVar(jumpKey, ''), baseHtml = fetchHtml(activeUrl);
    var po = pageOffsetUrl(activeUrl, jumpUrl, p, baseHtml), target = po.url;
    var html = !target ? '' : (target === activeUrl && p === 1 ? baseHtml : fetchHtml(target));
    var items = html ? parseMovies(html, sec, target) : [];
    var pg = parsePagination(html || baseHtml, target || activeUrl);
    if(p === 1){
      if(inlineOpen){
        var hGroups = parseFilterItems(baseHtml, activeUrl);
        if(activeUrl !== rootUrl) d.push(chip('↺ 重置' + sectionName(sec), false, stateRefresh(homeFltKey, rootUrl, [jumpKey]), 'scroll_button'));
        for(var hi=0;hi<hGroups.length;hi++){
          var hg = hGroups[hi];
          d.push(section(hg.label, hg.options.length + ' 项'));
          for(var hj=0;hj<hg.options.length;hj++){
            var ho = hg.options[hj];
            d.push(chip(ho.text, ho.href === activeUrl || ho.active, stateRefresh(homeFltKey, ho.href, [jumpKey]), 'scroll_button'));
          }
        }
      }
      var col = layoutCol('home', 'movie_2');
      d.push({
        title: '‘‘’’<b><font color="#2563EB">▍</font> 最新片源 · ' + sectionName(sec) + '</b>',
        desc: '第 ' + po.pageNum + (pg.maxPage ? ('/' + pg.maxPage) : '') + ' 页 · ' + items.length + ' 部 · 视图[' + layoutLabel(col) + ']',
        col_type: 'text_1',
        url: $('#noLoading#').lazyRule(function(){ $.require('myav').cycleLayout('home'); refreshPage(false); return 'hiker://empty'; }),
        extra: { lineVisible: false, longClick: jumpLongClicks(jumpKey, target || activeUrl, pg.maxPage) }
      });
    }
    if(!items.length && p === 1){
      d.push(emptyCard('暂时没有解析到内容', '可点击设置检查域名或刷新子站入口；地址：' + (target || activeUrl)));
    }else{
      var jOpts = { scope: jumpKey, baseUrl: target || activeUrl, maxPage: pg.maxPage };
      for(var i=0;i<items.length;i++) d.push(movieCard(items[i], 'home', jOpts));
    }
    setResult(d);
  }

  function detail(){
    var d = [], url = safeDecode(param('u', ''));
    if(!url){ setPageTitle('MyAv 详情'); setResult([emptyCard('缺少影片地址', '请从列表重新点击进入')]); return; }
    var x = fetchDetail(url), saved = isFavorite(x.key), code = s(x.code).toUpperCase();
    var metaBits = [sectionName(x.section), code, x.date, x.duration].filter(Boolean);
    setPageTitle(code || x.title || '影片详情');
    touchHistory({ key:x.key, href:x.href, title:x.title, code:x.code, date:x.date, img:x.img, rawImg:x.cover, section:x.section||'normal', flags:[] });

    /* Frosted Hero Banner + Long-Press Translate / Web */
    var heroTitle = x.title || code || '影片详情';
    d.push({
      title: heroTitle,
      desc: metaBits.join(' · '),
      pic_url: x.img || localIcon('logo'),
      img: x.img || localIcon('logo'),
      url: x.img || 'hiker://empty',
      col_type: 'movie_1_vertical_pic_blur',
      extra: {
        gradient: true,
        lineVisible: false,
        longClick: [
          { title: '打开原网页', js: $.toString(function(u){ return 'web://' + u; }, url) },
          { title: '百度翻译标题', js: $.toString(function(t){ return 'x5://https://fanyi.baidu.com/#jp/zh/' + encodeURIComponent(t); }, heroTitle) },
          { title: 'DeepL 翻译标题', js: $.toString(function(t){ return 'x5://https://www.deepl.com/zh/translator-mobile#ja/zh/' + encodeURIComponent(t); }, heroTitle) },
          { title: '谷歌翻译标题', js: $.toString(function(t){ return 'x5://https://translate.google.com/?hl=zh-CN&sl=ja&tl=zh-CN&text=' + encodeURIComponent(t); }, heroTitle) }
        ]
      }
    });

    /* VOD Direct Play Banner if VOD section */
    if(x.section === 'vod'){
      d.push({
        title: '‘‘’’<b><font color="#E11D48">▶ 立即直连播放本在线视频</font></b>',
        desc: '点击解析加密 m3u8/mp4 视频流（附带防盗链 Referer）',
        col_type: 'text_center_1',
        url: $('#noLoading#').lazyRule(function(u){ return $.require('myav').playVod(u); }, url),
        extra: { backgroundColor: '#FFF1F2', lineVisible: false }
      });
    }

    /* 4-Column Quick Actions */
    d.push({
      title: saved ? '★ 已收藏' : '☆ 收藏',
      col_type: 'text_4',
      url: $('#noLoading#').lazyRule(function(item){
        var ok = $.require('myav').toggleFavorite(item);
        refreshPage(false);
        return 'toast://' + (ok ? '已加入本地收藏' : '已取消收藏');
      }, { key:x.key, href:x.href, title:x.title, code:x.code, date:x.date, img:x.img, rawImg:x.cover, section:x.section||'normal', flags:[] })
    });
    d.push({
      title: '▶ 更多播放',
      col_type: 'text_4',
      url: page('myavMorePlay', { u: url, code: code, title: x.title || '' }),
      extra: { myav_code: code, myav_url: url, myav_title: x.title || '' }
    });
    d.push({
      title: '🧲 磁力(' + x.magnets.length + ')',
      col_type: 'text_4',
      url: page('myavMagnets', { u: url })
    });
    d.push({
      title: '🖼 预览(' + x.samples.length + ')',
      col_type: 'text_4',
      url: x.samples.length ? ('pics://' + x.samples.map(function(u){ return image(u, url); }).join('&&')) : page('myavPreview', { u: url })
    });

    /* 1. Shared JAV 聚合播放引擎 */
    if(code){
      renderPlaybackSection(d, code, { showHeader: true, col_type: 'icon_5' });
    }else if(x.section !== 'vod'){
      d.push(emptyCard('未识别番号', '未能自动提取番号，可通过下方自定义搜索按片名检索'));
    }

    /* 2. Original Preview Videos */
    if(x.videos && x.videos.length){
      d.push(section('原站预览视频', '共 ' + x.videos.length + ' 条 · 原生直连播放'));
      for(var vi=0;vi<Math.min(3, x.videos.length);vi++){
        d.push({
          title: '‘‘’’<b><font color="#E11D48">▶ 播放官方预览' + (x.videos.length > 1 ? (' ' + (vi + 1)) : '') + '</font></b>',
          col_type: 'text_center_1',
          url: x.videos[vi] + '#isVideo=true#',
          extra: { backgroundColor: '#FFF1F2', lineVisible: false }
        });
      }
    }

    /* 3. JavDB v3 Custom Search Section (Code priority, Title fallback) */
    customSearchSection(d, code || x.title, { showHeader: true });

    /* 4. Archive Info + Actors/Makers/Series/Tags */
    d.push(section('影片档案', metaBits.join(' · ') || '点击番号可复制'));
    if(code) d.push({ title: '番号 · ' + code, col_type: 'scroll_button', url: 'copy://' + code, extra: { backgroundColor: '#EFF6FF', lineVisible: false } });
    if(x.date) d.push({ title: '日期 · ' + x.date, col_type: 'scroll_button', url: 'hiker://empty', extra: { lineVisible: false } });
    if(x.duration) d.push({ title: '时长 · ' + x.duration, col_type: 'scroll_button', url: 'hiker://empty', extra: { lineVisible: false } });
    d.push({ title: '🌐 原网页', col_type: 'scroll_button', url: 'web://' + url, extra: { lineVisible: false } });
    function linkChips(label, arr, etype){
      if(!arr || !arr.length) return;
      d.push(section(label, arr.length + ' 项 · 点击进入作品库'));
      for(var i=0;i<arr.length;i++){
        var it = arr[i], exChip = { lineVisible: false };
        if(etype === 'actress' || etype === 'actor'){
          exChip.longClick = [
            { title: '复制姓名 · ' + it.name, js: $.toString(function(nm){ return 'copy://' + nm; }, it.name) },
            { title: '站内搜 · ' + it.name, js: $.toString(function(pu){ return pu; }, page('myavSearch', { kw: it.name, p:'fypage' })) }
          ];
        }
        d.push({
          title: it.name,
          col_type: 'flex_button',
          url: page('myavList', { u: it.href, name: it.name, sec: x.section || 'normal', etype: etype || 'entity' }),
          extra: exChip
        });
      }
    }
    linkChips('女优', x.actors, 'actress');
    linkChips('男优', x.maleActors, 'actor');
    linkChips('片商', x.maker, 'studio');
    linkChips('系列', x.series, 'entity');
    linkChips('导演', x.director, 'entity');
    linkChips('类别', x.category, 'entity');
    linkChips('标签 TAG', x.tags, 'tag');
    if(x.story) d.push({ title: x.story, col_type: 'long_text', url: 'hiker://empty', extra: { lineVisible: false } });

    /* 5. Magnets Preview with Cloud-Drive LongClick */
    d.push(section('磁力资源预览', x.magnets.length ? ('共 ' + x.magnets.length + ' 条 · 长按调用云盘播放') : '当前尚未收录磁力'));
    if(x.magnets.length){
      renderMagnetRows(d, x.magnets, 5);
      if(x.magnets.length > 5){
        d.push({ title: '‘‘’’<b><font color="#2563EB">查看全部 ' + x.magnets.length + ' 条磁力（含中字/4K/高清筛选）→</font></b>', col_type: 'text_center_1', url: page('myavMagnets', { u: url }), extra: { backgroundColor: '#EFF6FF', lineVisible: false } });
      }
    }else{
      d.push(emptyCard('暂无磁力资源', '新片可能尚未释放种子，可点击上方「🌐 原网页」或「自定义搜索」查看'));
    }

    /* 6. Multi-Image Samples Strip */
    if(x.samples && x.samples.length){
      var fullPics = 'pics://' + x.samples.map(function(u){ return image(u, url); }).join('&&');
      d.push({
        title: '‘‘’’<b><font color="#2563EB">▍</font> 预览剧照</b>',
        desc: '共 ' + x.samples.length + ' 张 · 点此全屏连看 →',
        col_type: 'text_1',
        url: fullPics,
        extra: { lineVisible: false }
      });
      for(var si=0;si<Math.min(6, x.samples.length);si++){
        var iu = image(x.samples[si], url);
        d.push({ title: '剧照 ' + (si + 1), pic_url: iu, img: iu, col_type: 'pic_3', url: fullPics, extra: { lineVisible: false } });
      }
      if(x.samples.length > 6){
        d.push({ title: '查看全部 ' + x.samples.length + ' 张剧照', col_type: 'text_center_1', url: page('myavPreview', { u: url }), extra: { lineVisible: false } });
      }
    }
    setResult(d);
  }

  function morePlay(){
    var d = [], code = trim(param('code', param('myav_code', ''))).toUpperCase();
    var url = safeDecode(param('u', param('myav_url', '')));
    var title = safeDecode(param('title', param('myav_title', '')));
    setPageTitle('播放中心 · ' + (code || title || 'MyAv'));
    if(code){
      d.push({ title: '播放中心 · ' + code, desc: '点击复制番号', col_type: 'text_1', url: 'copy://' + code, extra: { lineVisible: false } });
      renderPlaybackSection(d, code, { showHeader: true, col_type: 'icon_5' });
    }else{
      d.push(emptyCard('缺少番号', '无法匹配第三方在线播放源'));
    }
    if(url){
      d.push({ title: '返回影片档案与磁力', col_type: 'text_1', url: page('myavDetail', { u: url }), extra: { lineVisible: false } });
    }
    customSearchSection(d, code || title, { showHeader: true });
    d.push({ title: '自定义搜索设置', desc: '管理第三方规则搜索与图标', col_type: 'text_1', url: page('myavCustomSearchSettings', {}), extra: { lineVisible: false } });
    setResult(d);
  }

  function magnets(){
    var d = [], url = safeDecode(param('u', ''));
    if(!url){ setPageTitle('磁力列表'); setResult([emptyCard('缺少影片地址')]); return; }
    var x = fetchDetail(url), flt = s(getMyVar('myav_mag_flt', 'all') || 'all'), sortMode = s(getMyVar('myav_mag_sort', 'default') || 'default');
    setPageTitle('磁力 · ' + (s(x.code).toUpperCase() || '列表'));
    var all = x.magnets || [], cSub = 0, c4k = 0, cHd = 0;
    for(var i=0;i<all.length;i++){
      if(all[i].sub) cSub++;
      if(all[i].is4k) c4k++;
      if(all[i].hd) cHd++;
    }
    d.push(section('磁力筛选 · 共 ' + all.length + ' 条', '长按任意条目可直连 115 / 迅雷 / PikPak / 光鸭 / 123云盘'));
    var flts = [['all','全部 ('+all.length+')'],['sub','中字 ('+cSub+')'],['hd','高清 ('+cHd+')'],['4k','4K ('+c4k+')']];
    for(var fi=0;fi<flts.length;fi++) d.push(chip(flts[fi][1], flt === flts[fi][0], stateRefresh('myav_mag_flt', flts[fi][0]), 'scroll_button'));
    d.push(chip(sortMode==='size'?'按大小↓✓':'按大小排序', sortMode==='size', stateRefresh('myav_mag_sort', sortMode==='size'?'default':'size'), 'scroll_button'));

    var shown = all.filter(function(m){
      if(flt === 'sub') return !!m.sub;
      if(flt === 'hd') return !!m.hd;
      if(flt === '4k') return !!m.is4k;
      return true;
    }).slice();
    if(sortMode === 'size') shown.sort(function(a, b){ return (b.bytes || 0) - (a.bytes || 0); });
    if(!shown.length) d.push(emptyCard('当前筛选条件下暂无磁力'));
    else renderMagnetRows(d, shown, 0);
    setResult(d);
  }

  function preview(){
    var d = [], url = safeDecode(param('u', ''));
    if(!url){ setPageTitle('剧照预览'); setResult([emptyCard('缺少影片地址')]); return; }
    var x = fetchDetail(url), code = s(x.code).toUpperCase();
    setPageTitle('剧照 · ' + (code || '预览'));
    d.push(section('预览图集', x.samples.length + ' 张 · 点击图片可左右全屏滑看'));
    if(!x.samples.length){ d.push(emptyCard('暂无预览图片', '原站可能需要展开或尚未发布剧照')); setResult(d); return; }
    var gallery = 'pics://' + x.samples.map(function(u){ return image(u, url); }).join('&&');
    for(var i=0;i<x.samples.length;i++){
      var iu = image(x.samples[i], url);
      d.push({ title: (code || '预览') + ' · ' + (i + 1) + '/' + x.samples.length, pic_url: iu, img: iu, url: gallery, col_type: 'pic_1_full', extra: { lineVisible: false } });
    }
    setResult(d);
  }

  function filters(){
    var d = [], p = currentPage(), sec = getMyVar('myav_filter_section', 'normal');
    if(sec === 'vod') sec = 'normal';
    var key = 'myav_filter_url_' + sec, jumpKey = 'myav_jump_flt';
    var dimKey = 'myav_flt_dim_' + sec;
    var root = (sec === 'normal') ? (getBase() + '/default.cpp?Ttype=2') : sectionUrl(sec);
    var u = getMyVar(key, root) || root;
    if(sec === 'normal') u = asFullFilterUrl(u);
    var jumpUrl = getMyVar(jumpKey, ''), baseHtml = fetchHtml(u);
    var po = pageOffsetUrl(u, jumpUrl, p, baseHtml), target = po.url;
    var html = !target ? '' : (target === u && p === 1 ? baseHtml : fetchHtml(target));
    var items = html ? parseMovies(html, sec, target) : [];
    var pg = parsePagination(html || baseHtml, target || u);
    if(p === 1){
      setPageTitle('MyAv · 高级筛选');
      sectionTabs(d, 'myav_filter_section', sec, false, [jumpKey]);
      d.push({
        title: '🔄 重置本区筛选',
        col_type: 'scroll_button',
        url: stateRefresh(key, root, [jumpKey])
      });
      var groups = (sec === 'normal') ? fullFilterControl(u).items : parseFilterItems(baseHtml, u);
      var cmpCur = (sec === 'normal') ? asFullFilterUrl(u) : u;
      var activeDim = getMyVar(dimKey, (groups.length ? groups[0].label : 'all'));
      if(groups.length > 2){
        d.push(chip('全部展开 (' + groups.length + ')', activeDim === 'all', stateRefresh(dimKey, 'all'), 'scroll_button'));
        for(var di=0;di<groups.length;di++){
          d.push(chip(groups[di].label + ' (' + groups[di].options.length + ')', activeDim === groups[di].label, stateRefresh(dimKey, groups[di].label), 'scroll_button'));
        }
      }else{
        activeDim = 'all';
      }
      for(var gi=0;gi<groups.length;gi++){
        var g = groups[gi];
        var shouldShow = (activeDim === 'all') || (g.label === activeDim) || (g.label === '资源状态');
        if(!shouldShow) continue;
        d.push(section(g.label, g.options.length + ' 项'));
        for(var oi=0;oi<g.options.length;oi++){
          var op = g.options[oi];
          var itemUrl = (sec === 'normal') ? asFullFilterUrl(op.href) : op.href;
          d.push(chip(op.text, itemUrl === cmpCur || op.active, stateRefresh(key, itemUrl, [jumpKey]), g.options.length > 10 ? 'flex_button' : 'scroll_button'));
        }
      }
      d.push(section('筛选结果 · ' + sectionName(sec), '第 ' + po.pageNum + (pg.maxPage ? ('/' + pg.maxPage) : '') + ' 页 · ' + items.length + ' 部'));
    }
    if(!items.length && p === 1) d.push(emptyCard('当前筛选暂无结果', target || u));
    else{
      var jOpts = { scope: jumpKey, baseUrl: target || u, maxPage: pg.maxPage };
      for(var j=0;j<items.length;j++) d.push(movieCard(items[j], 'home', jOpts));
    }
    setResult(d);
  }

  function indices(){
    var d = [], defs = tagIndexDefs();
    setPageTitle('MyAv · 十四类全站索引');
    d.push(section('热门精选与片商新番', '直接浏览官方精选高频标签与热片商'));
    d.push({ title: '🔥 有码/无码热门标签与片商新番', desc: '35 个人气标签 & 知名片商一键直达', col_type: 'text_1', url: page('myavHot', {}), extra: { backgroundColor: '#FFF1F2', lineVisible: false } });
    d.push(section('完整标签与片商索引', '覆盖 有码 / 无码 / 欧美 / 国产 / FC2 十四大官方名录'));
    for(var i=0;i<defs.length;i++){
      var df = defs[i], u = indexUrl(df.label);
      d.push({
        title: df.label,
        desc: u ? ('点击浏览 · ' + sectionName(df.sec)) : '待站点返回入口',
        col_type: 'text_3',
        url: u ? page('myavIndexList', { u: u, name: df.label, sec: df.sec, etype: df.etype }) : ('toast://暂未找到 ' + df.label),
        extra: { lineVisible: false }
      });
    }
    setResult(d);
  }

  function hot(){
    var d = [], b = getBase(), ub = getSubBase('uncensored');
    setPageTitle('MyAv · 热门标签与片商');
    function pushLinks(title, sub, arr, sec, etype){
      d.push(section(title, sub));
      for(var i=0;i<arr.length;i++){
        var x = arr[i];
        d.push({
          title: x[0],
          col_type: 'flex_button',
          url: page('myavList', { u: x[1], name: x[0], sec: sec, etype: etype }),
          extra: { lineVisible: false }
        });
      }
    }
    pushLinks('有码热门标签', '精选 13 个高频有码标签', [
      ['单体作品', b + '/t/s0BM8p0zgIXmQkgeE_DSbOBo8X--UDBFNwOsdhexRbk='],
      ['最佳女优', b + '/t/y3Aqaseb15koEsax1edCSSJ6wHHsipML4N1qvwqPndk='],
      ['漫画改编', b + '/t/0g0X870kYkb94UDvClw6vpGHYWXpAwXb5xeg1N7OvrA='],
      ['新人出道', b + '/t/Nl2CznQ79wnieeRHwUB1aEdUoF0R9NfYiOPqBR8N0yM='],
      ['无码破解', b + '/t/-t05DjwMaZunA4YNA-Jmbd-ZemqnkFychErzynFTr-8='],
      ['巨乳',     b + '/t/U0hUuSSK17CsvKsxS20BCMrstpkwH62pwtlR-PVYUbQ='],
      ['辣妹',     b + '/t/YbbyU4lYl83zCs4IRk8CG7NGiu0CRKR_QKbLAW90SbM='],
      ['熟女',     b + '/t/SE3AUYlLQRy8YW2HYNPvOEP8o29K5dULx9-dMaKU9XQ='],
      ['人妻',     b + '/t/WUHsN6cHpxdpVlMxI6JfVFwKz6NxBEUgpfS-u-8GqYs='],
      ['大屁股',   b + '/t/qL8JuNvGgwzwURpsQA0BcffSVmBR1_t5rn-B2tBdxdQ='],
      ['超乳',     b + '/t/ukBS1QNRJiJ2qLHZDd8j-hJORIzxrv1428dBQum60CQ='],
      ['巨大的根', b + '/t/4-aVfnanj_F0BrRPFw08cAQXMipPZKFqQZIMbeBXItI='],
      ['猫耳',     b + '/t/lxu8_otGBxAxXh3MkSnJXt4vaacVWHiPgy1cQV2bcUY=']
    ], 'normal', 'tag');

    pushLinks('无码热门标签', '自动对接最新无码子站 ' + ub, [
      ['单体作品', ub + '/list/s0BM8p0zgIXmQkgeE_DSbOBo8X--UDBFNwOsdhexRbk='],
      ['巨乳',     ub + '/list/U0hUuSSK17CsvKsxS20BCMrstpkwH62pwtlR-PVYUbQ='],
      ['辣妹',     ub + '/list/YbbyU4lYl83zCs4IRk8CG7NGiu0CRKR_QKbLAW90SbM='],
      ['熟女',     ub + '/list/SE3AUYlLQRy8YW2HYNPvOEP8o29K5dULx9-dMaKU9XQ='],
      ['人妻',     ub + '/list/WUHsN6cHpxdpVlMxI6JfVFwKz6NxBEUgpfS-u-8GqYs='],
      ['大屁股',   ub + '/list/qL8JuNvGgwzwURpsQA0BcffSVmBR1_t5rn-B2tBdxdQ=']
    ], 'uncensored', 'tag');

    pushLinks('有码人气片商', 'MOODYZ / Madonna / S1 / OPPAI 等 10 大名厂', [
      ['MOODYZ',    b + '/t/74b3Y96cMV7sbDoEC9XwFeftHK9rabWNlXHD6pbEjt4jSGnccCEb1shJH7zzY_qf'],
      ['Madonna',   b + '/t/74b3Y96cMV7sbDoEC9XwFUSK3qO1GBc7uRNJ8_ZOTwA='],
      ['kawaii',    b + '/t/pEENCPRMgLC-33A6TuPdJQQ_Ee3NrniuJR_sEbtPR9E='],
      ['本中',      b + '/t/uBbcJRKirtTnKa1bIkiTqORE2ksBOQVGloKXjuIFi1E='],
      ['Fitch',     b + '/t/gBv8n0EwYPxanyMr43H-IdBd7mNqsTX96JikagiDIYE='],
      ['OPPAI',     b + '/t/Ue_vqbPKLMDrflNXyliwttO25PUGKinNvp0WxPmPHaE='],
      ['S1',        b + '/t/3NPnLGj_qw59jrq-udFUz8KV6_0y2O0waxFQTIE--IwCy8e5KmbznmVJJ7WSEUXMzIIfLANYxkYtgeGBXkQaow=='],
      ['Hunter',    b + '/t/xMUvy2TDa9CffZ7ENeuS47iwkZr8d0pkXG5V6wQe9Wg='],
      ['E-BODY',    b + '/t/6gXGAFHflMIDUk5hLDaVDbeuAcA4b-BdCjaYv7eAu_w='],
      ['Attackers', b + '/t/3NPnLGj_qw59jrq-udFUzzPqpuqEUXdxI9IWYCnBBt44_Dvo2JpeCKc0bD2Wyyl7']
    ], 'normal', 'studio');

    pushLinks('无码人气片商', '一本道 / 加勒比 / Heyzo / Muramura / 人妻斬り', [
      ['muramura',     ub + '/list/VoGqi845Nbaa1ZCUMR7UGNcD3C_XAn26quW5v0ngj2Q='],
      ['heyzo',        ub + '/list/LQcj0l2zj44TRz-6xoIbUAf-0heyYHdEqMfroIYV-fo='],
      ['1pondo',       ub + '/list/9kh2UGZLZ9G-TQgxGHKrZb6YoAJYM6A2MJJg1ObGaTg='],
      ['caribbeancom', ub + '/list/KkSf0LBST-uk-MhGTona8Otpk90pptjHEvphk3o6tis='],
      ['人妻斬り',     ub + '/list/eRmON1dLcOC4ljfhHsWyMTcvOCiIB03-QxeOZ7Tof9c=']
    ], 'uncensored', 'studio');
    setResult(d);
  }

  function actresses(){
    var d = [], defs = actorIndexDefs(), p = currentPage(), cur = getMyVar('myav_actor_idx', defs[0].id), jumpKey = 'myav_jump_act';
    setPageTitle('MyAv · 演员库');
    var active = defs[0];
    for(var i=0;i<defs.length;i++) if(defs[i].id === cur){ active = defs[i]; break; }
    var root = indexUrl(active.label);
    if(p === 1){
      for(var j=0;j<defs.length;j++) d.push(chip(defs[j].label, defs[j].id === cur, stateRefresh('myav_actor_idx', defs[j].id, [jumpKey]), 'scroll_button'));
    }
    if(!root){ d.push(emptyCard('未获取到索引入口')); setResult(d); return; }
    var first = fetchHtml(root), jumpUrl = getMyVar(jumpKey, ''), po = pageOffsetUrl(root, jumpUrl, p, first), target = po.url;
    var html = !target ? '' : (target === root && p === 1 ? first : fetchHtml(target));
    var items = html ? parseIndexEntries(html, target, active.label) : [], pic = localIcon('actress');
    var pg = parsePagination(html || first, target || root);
    if(p === 1){
      d.push(section(active.label, '第 ' + po.pageNum + (pg.maxPage ? ('/' + pg.maxPage) : '') + ' 页 · 长按头像可跳页 · 点击进入作品'));
    }
    var jLc = jumpLongClicks(jumpKey, target || root, pg.maxPage);
    for(var k=0;k<items.length;k++){
      var it = items[k];
      d.push({
        title: it.text,
        pic_url: it.img || pic,
        img: it.img || pic,
        col_type: layoutCol('actresses', 'movie_3'),
        url: page('myavList', { u: it.href, name: it.text, sec: active.sec, etype: active.etype, img: it.rawImg || '' }),
        extra: { lineVisible: false, pageTitle: it.text, longClick: jLc }
      });
    }
    if(!items.length && p === 1) d.push(emptyCard('未解析到演员条目', target || root));
    setResult(d);
  }

  function indexList(){
    var d = [], p = currentPage(), url = safeDecode(param('u', '')), name = safeDecode(param('name', '分类索引')), sec = param('sec', 'normal'), etype = param('etype', 'entity');
    if(!url){ setPageTitle('索引列表'); setResult([emptyCard('缺少索引地址')]); return; }
    var jumpKey = 'myav_jump_idx', first = fetchHtml(url), jumpUrl = getMyVar(jumpKey, '');
    var po = pageOffsetUrl(url, jumpUrl, p, first), target = po.url;
    var html = !target ? '' : (target === url && p === 1 ? first : fetchHtml(target));
    var items = html ? parseIndexEntries(html, target, name) : [];
    var pg = parsePagination(html || first, target || url);
    if(p === 1){
      setPageTitle(name);
      d.push({
        title: '‘‘’’<b><font color="#2563EB">▍</font> ' + name + '</b>',
        desc: '第 ' + po.pageNum + (pg.maxPage ? ('/' + pg.maxPage) : '') + ' 页 · ' + items.length + ' 项' + (pg.maxPage > 1 ? ' · 长按跳页' : ''),
        col_type: 'text_1',
        url: 'hiker://empty',
        extra: { lineVisible: false, longClick: jumpLongClicks(jumpKey, target || url, pg.maxPage) }
      });
    }
    var jLc = jumpLongClicks(jumpKey, target || url, pg.maxPage);
    for(var i=0;i<items.length;i++){
      d.push({
        title: items[i].text,
        col_type: 'flex_button',
        url: page('myavList', { u: items[i].href, name: items[i].text, sec: sec, etype: etype }),
        extra: { lineVisible: false, longClick: jLc }
      });
    }
    if(!items.length && p === 1) d.push(emptyCard('未识别索引项', target || url));
    setResult(d);
  }

  function list(){
    var d = [], p = currentPage(), url = safeDecode(param('u', '')), name = safeDecode(param('name', '')), sec = param('sec', 'normal'), etype = param('etype', 'entity'), fbImg = safeDecode(param('img', ''));
    if(!url){ setPageTitle('影片列表'); setResult([emptyCard('缺少列表地址')]); return; }
    sec = sectionForUrl(url, sec);
    var subKey = 'myav_ent_flt_' + encodeURIComponent(url).slice(0, 24), jumpKey = 'myav_jump_ent';
    var activeUrl = getMyVar(subKey, url) || url;
    var baseHtml = fetchHtml(activeUrl), jumpUrl = getMyVar(jumpKey, ''), po = pageOffsetUrl(activeUrl, jumpUrl, p, baseHtml), target = po.url;
    var html = !target ? '' : (target === activeUrl && p === 1 ? baseHtml : fetchHtml(target));
    var items = html ? parseMovies(html, sec, target) : [];
    var pg = parsePagination(html || baseHtml, target || activeUrl);
    if(p === 1){
      var meta = entityMeta(baseHtml, activeUrl, name, fbImg, etype);
      setPageTitle(meta.name || '影片列表');
      var isActorLike = (etype === 'actress' || etype === 'actor');
      d.push({
        title: '‘‘’’<b>' + meta.name + '</b>',
        desc: [meta.typeLabel, meta.count ? (meta.count + ' 部作品') : '', '第 ' + po.pageNum + (pg.maxPage ? ('/' + pg.maxPage) : '') + ' 页'].filter(Boolean).join(' · '),
        pic_url: meta.img || localIcon(isActorLike ? 'actress' : 'category'),
        img: meta.img || localIcon(isActorLike ? 'actress' : 'category'),
        col_type: 'icon_1_left_pic',
        url: 'hiker://empty',
        extra: { lineVisible: false, longClick: jumpLongClicks(jumpKey, target || activeUrl, pg.maxPage) }
      });
      if(isActorLike){
        var fav = isActorFavorite(url);
        d.push({
          title: fav ? '★ 已收藏演员' : '☆ 收藏演员',
          col_type: 'text_2',
          url: $('#noLoading#').lazyRule(function(item){
            var ok = $.require('myav').toggleActorFavorite(item);
            refreshPage(false);
            return 'toast://' + (ok ? '已加入演员收藏' : '已取消演员收藏');
          }, { key: url, href: url, name: meta.name, etype: etype, sec: sec, count: meta.count, img: meta.img, rawImg: meta.rawImg })
        });
        d.push({
          title: '视图 · ' + layoutLabel(layoutCol('entity', 'movie_2')),
          col_type: 'text_2',
          url: $('#noLoading#').lazyRule(function(){ $.require('myav').cycleLayout('entity'); refreshPage(false); return 'hiker://empty'; })
        });
      }
      if(meta.filters && meta.filters.length){
        for(var fi=0;fi<meta.filters.length;fi++){
          d.push(chip(meta.filters[fi].text, meta.filters[fi].href === activeUrl, stateRefresh(subKey, meta.filters[fi].href, [jumpKey]), 'scroll_button'));
        }
      }
    }
    if(!items.length && p === 1) d.push(emptyCard('暂未解析到作品', target || activeUrl));
    else{
      var jOpts = { scope: jumpKey, baseUrl: target || activeUrl, maxPage: pg.maxPage };
      for(var i=0;i<items.length;i++) d.push(movieCard(items[i], 'entity', jOpts));
    }
    setResult(d);
  }

  function rankings(){
    var d = [], p = currentPage(), root = rankRoot(), rootHtml = fetchHtml(root), modes = rankModes(rootHtml);
    var cur = getMyVar('myav_rank_url', modes[0].href) || modes[0].href;
    if(p === 1){
      setPageTitle('MyAv · 热门排行榜');
      d.push(section('热门排名', 'TOP20 / 周作品排名 / 月作品排名'));
      for(var i=0;i<modes.length;i++) d.push(chip(modes[i].text, cur === modes[i].href, stateRefresh('myav_rank_url', modes[i].href), 'scroll_button'));
    }
    var first = (cur === root) ? rootHtml : fetchHtml(cur);
    var target = paginatedUrl(cur, p, first), html = !target ? '' : (p === 1 ? first : fetchHtml(target));
    var items = html ? parseMovies(html, 'normal', target) : [];
    for(var j=0;j<items.length;j++){
      var rankNo = ((p - 1) * 20) + j + 1;
      items[j].title = '#' + rankNo + '  ' + items[j].title;
      d.push(movieCard(items[j], 'rankings'));
    }
    if(!items.length && p === 1) d.push(emptyCard('排行榜暂无内容', target || cur));
    setResult(d);
  }

  function search(globalSearch){
    var d = [], p = currentPage(), kind = getMyVar('myav_search_kind', 'normal'), sType = getMyVar('myav_search_type', '内容');
    var state=searchState(globalSearch,p), kw=state.kw;
    if(kind==='fc2')sType='内容';
    setPageTitle(kw ? ('搜索 · ' + kw) : 'MyAv · 搜索');

    if(p === 1){
      var ks = [['有码','normal'],['无码','uncensored'],['欧美','western'],['国产','domestic'],['FC2','fc2']];
      for(var ki=0;ki<ks.length;ki++) d.push(chip(ks[ki][0], kind === ks[ki][1], stateRefresh('myav_search_kind', ks[ki][1]), 'scroll_button'));
      if(kind !== 'fc2'){
        d.push({col_type:'blank_block'});
        var stList = ['内容','女优','片商'];
        for(var si=0;si<stList.length;si++) d.push(chip('按' + stList[si], sType === stList[si], stateRefresh('myav_search_type', stList[si]), 'scroll_button'));
      }
      d.push(searchBox(false,state));
      d.push({ title: '⚙ 自定义搜索设置', col_type: 'scroll_button', url: page('myavCustomSearchSettings', {}), extra: { lineVisible: false } });
    }

    if(!kw){
      if(p === 1){
        var hist = searchHistory();
        if(hist.length){
          d.push({
            title: '‘‘’’<b><font color="#2563EB">▍</font> 最近搜索</b>',
            desc: '点击清空',
            col_type: 'text_1',
            url: $('#noLoading#').lazyRule(function(){ $.require('myav').clearSearchHistory(); refreshPage(false); return 'toast://已清空搜索历史'; }),
            extra: { lineVisible: false }
          });
          for(var hi=0;hi<hist.length;hi++) d.push(chip(hist[hi], false, stateRefresh(state.slot, '=' + hist[hi]), 'flex_button'));
        }
        d.push(emptyCard('支持五区直搜 + 内容/女优/片商 + 自定义聚搜', '输入番号、片名或女优名搜索；下方亦可配置自定义搜索小程序'));
      }
      setResult(d); return;
    }

    if(p === 1){
      pushSearchHistory(kw);
      customSearchSection(d, kw, { showHeader: true });
      d.push(section('原站搜索 · ' + sectionName(kind) + ' · ' + sType, kw));
    }
    var res = execSearch(kind, kw, p, sType);
    if(res.error==='UNAVAILABLE'){
      if(p===1)d.push({title:'搜索页暂时无法加载',desc:'点击重试，或切换搜索区域',col_type:'text_1',url:stateRefresh(state.slot,'='+kw)});
      setResult(d);return;
    }
    if(p === 1 && res.entities && res.entities.length){
      d.push(section('匹配的演员 / 片商', res.entities.length + ' 项 · 点击进入作品库'));
      for(var ei=0;ei<res.entities.length;ei++){
        var ent = res.entities[ei];
        d.push({
          title: ent.text,
          pic_url: ent.img || localIcon('actress'),
          img: ent.img || localIcon('actress'),
          col_type: 'movie_3',
          url: page('myavList', { u: ent.href, name: ent.text, sec: kind, etype: sType==='片商'?'studio':'actress', img: ent.rawImg || '' }),
          extra: { lineVisible: false, pageTitle: ent.text }
        });
      }
    }
    if(!res.items.length && (!res.entities || !res.entities.length) && p === 1) d.push(emptyCard('未找到相关作品', '可切换上方搜索区域（有码/无码/欧美/国产/FC2）或自定义搜索'));
    else for(var ri=0;ri<res.items.length;ri++) d.push(movieCard(res.items[ri], 'search'));
    setResult(d);
  }

  function mine(){
    var d = [], tab = s(getMyVar('myav_mine_tab', 'movies') || 'movies');
    setPageTitle('MyAv · 我的');
    loadSharedPlayback(false);
    d.push({
      title: '‘‘’’<b>MyAv · 本地纯净版</b>',
      desc: VERSION + ' (Build ' + BUILD + ') · 播放引擎：' + (_playSource.indexOf('shared:') === 0 ? _playSource : '内置 10 源兜底'),
      pic_url: localIcon('logo'),
      img: localIcon('logo'),
      col_type: 'icon_1_left_pic',
      url: page('myavSettings', {}),
      extra: { lineVisible: false }
    });
    d.push({ title:'自定义搜索', pic_url:localIcon('search'),   col_type:'icon_4', url:page('myavCustomSearchSettings', {}), extra:{lineVisible:false} });
    d.push({ title:'更多站点',   pic_url:localIcon('category'), col_type:'icon_4', url:page('myavMore', {}),                 extra:{lineVisible:false} });
    d.push({ title:'高级筛选',   pic_url:localIcon('filter'),   col_type:'icon_4', url:page('myavFilters', {}),              extra:{lineVisible:false} });
    d.push({ title:'设置',       pic_url:localIcon('settings'), col_type:'icon_4', url:page('myavSettings', {}),             extra:{lineVisible:false} });

    var favs = favoriteList(), actFavs = actorFavoriteList(), hist = historyList();
    d.push(chip('影片收藏 (' + favs.length + ')', tab==='movies', stateRefresh('myav_mine_tab', 'movies'), 'text_3'));
    d.push(chip('演员收藏 (' + actFavs.length + ')', tab==='actors', stateRefresh('myav_mine_tab', 'actors'), 'text_3'));
    d.push(chip('浏览历史 (' + hist.length + ')', tab==='history', stateRefresh('myav_mine_tab', 'history'), 'text_3'));

    if(tab === 'actors'){
      if(!actFavs.length) d.push(emptyCard('还没有收藏演员', '进入任意女优/男优主页后点击「☆ 收藏演员」'));
      else for(var ai=0;ai<actFavs.length;ai++){
        var x = actFavs[ai];
        d.push({
          title: x.name || '演员',
          desc: [x.etype === 'actor' ? '男优' : '女优', x.count ? (x.count + ' 部作品') : ''].filter(Boolean).join(' · '),
          pic_url: x.img || localIcon('actress'),
          img: x.img || localIcon('actress'),
          col_type: layoutCol('favorites_actors', 'movie_2'),
          url: page('myavList', { u: x.href || x.key, name: x.name || '演员', sec: x.sec || 'normal', etype: x.etype || 'actress', img: x.rawImg || '' }),
          extra: { lineVisible: false, pageTitle: x.name || '演员' }
        });
      }
    }else if(tab === 'history'){
      if(!hist.length) d.push(emptyCard('暂无浏览历史', '打开任意影片详情页后会自动记录'));
      else for(var hi=0;hi<hist.length;hi++) d.push(movieCard(hist[hi], 'home'));
    }else{
      if(!favs.length) d.push(emptyCard('还没有收藏影片', '在影片详情页点击「☆ 收藏」即可保存到本地'));
      else for(var fi=0;fi<favs.length;fi++) d.push(movieCard(favs[fi], 'favorites_movies'));
    }
    setResult(d);
  }

  function favorites(){
    putMyVar('myav_mine_tab', getMyVar('myav_fav_tab', 'movies'));
    mine();
  }
  function history(){
    putMyVar('myav_mine_tab', 'history');
    mine();
  }

  function more(){
    var d = [], b = getBase(), xs = [
      { name:'FC2磁力查询', url:'https://fc2-bt.top/' },
      { name:'18H次元漫画', url:'https://18manga.top/' },
      { name:'欧美独立站', url:'https://au8.top/' },
      { name:'小说区', url:'https://y7y.top/' },
      { name:'MyAv 原站首页', url: b + '/' }
    ];
    setPageTitle('MyAv · 更多站点');
    d.push(section('MyAv 相关站点入口', '点击跳转内置浏览器查看'));
    for(var i=0;i<xs.length;i++) d.push({ title: xs[i].name, desc: xs[i].url, col_type: 'text_1', url: 'web://' + xs[i].url, extra: { lineVisible: false } });
    setResult(d);
  }

  function settings(){
    var d = [], base = getBase();
    loadSharedPlayback(false);
    setPageTitle('MyAv · 设置与增强');
    d.push(section('增强功能配置', 'JavDB v3 同款能力已原生合入'));
    d.push({
      title: '🔍 自定义搜索配置',
      desc: '已配置 ' + customSearchConfig().items.length + ' 项（格式：显示名@@小程序名@@图片链接）',
      col_type: 'text_1',
      url: page('myavCustomSearchSettings', {})
    });
    d.push({
      title: '▶ JAV 聚合播放引擎状态：' + (_playSource.indexOf('shared:') === 0 ? _playSource : '内置 10 源兜底'),
      desc: '共享路径：' + SHARED_PB_PATH + '\n在规则仓库更新「JAV 聚合播放引擎」后自动生效，免升级 MyAv',
      col_type: 'long_text',
      url: 'hiker://empty'
    });

    d.push(section('站点与排版偏好', '当前站点：' + base));
    d.push({
      title: '首页卡片视图：' + layoutLabel(layoutCol('home', 'movie_2')),
      desc: '点击循环切换双列 / 三列 / 左图列表',
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(){ $.require('myav').cycleLayout('home'); refreshPage(false); return 'hiker://empty'; })
    });
    d.push({
      title: '切换或自定义站点域名',
      desc: '当前：' + base,
      col_type: 'input',
      url: "var u=String(input||'').trim().replace(/\\/+$/,'');if(!/^https?:\\/\\//i.test(u))return 'toast://请输入 https:// 开头的域名';setItem('myav_base_v1',u);clearItem('myav_home_html_v1');clearItem('myav_home_html_ts_v1');refreshPage(false);return 'toast://已切换站点为 '+u;",
      extra: { defaultValue: base, titleVisible: true }
    });
    d.push({
      title: '刷新首页及子站动态域名',
      desc: '自动探测 无码(' + getSubBase('uncensored') + ') / FC2(' + getSubBase('fc2') + ') / VOD(' + getSubBase('vod') + ')',
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(k1, k2){
        clearItem(k1); clearItem(k2);
        var h = $.require('myav').refreshSubHosts();
        refreshPage(false);
        return 'toast://已刷新：无码 ' + h.uncensored;
      }, HOME_CACHE_KEY, HOME_CACHE_TS_KEY)
    });

    d.push(section('本地数据维护', '保留全部原版收藏文件目录 hiker://files/rules/MyAv/'));
    d.push({ title: '清空搜索历史', col_type: 'text_2', url: $('#noLoading#').lazyRule(function(){ $.require('myav').clearSearchHistory(); return 'toast://搜索历史已清空'; }) });
    d.push({ title: '清空浏览历史', col_type: 'text_2', url: $('#noLoading#').lazyRule(function(){ $.require('myav').clearHistory(); return 'toast://浏览历史已清空'; }) });

    d.push(section('本地运行状态', VERSION + ' · Build ' + BUILD));
    d.push({ title: '程序目录：' + CORE_PATH, desc: '零 GitHub 运行期依赖 · 原地升级安全保留收藏与设置', col_type: 'long_text', url: 'hiker://empty' });
    d.push({ title: '本地程序安装 / 修复', desc: '重新校验并安装最新 main.js', col_type: 'text_1', url: 'hiker://page/ruleRepoUpdate?rule=&simple=true' });
    setResult(d);
  }

  return {
    version: VERSION,
    build: BUILD,
    corePath: CORE_PATH,
    localIcon: localIcon,
    home: home,
    list: list,
    detail: detail,
    morePlay: morePlay,
    magnets: magnets,
    preview: preview,
    filters: filters,
    indices: indices,
    hot: hot,
    indexList: indexList,
    actresses: actresses,
    rankings: rankings,
    search: search,
    mine: mine,
    favorites: favorites,
    history: history,
    more: more,
    settings: settings,
    customSearchSettings: customSearchSettings,
    cycleLayout: cycleLayout,
    replacePageParam: replacePageParam,
    refreshSubHosts: refreshSubHosts,
    getSubBase: getSubBase,
    playVod: playVod,
    decodeVodStream: decodeVodStream,
    unboxHtml: unboxHtml,
    b64DecodeUtf8: b64DecodeUtf8,
    parseFilterItems: parseFilterItems,
    parseIndexEntries: parseIndexEntries,
    parsePagination: parsePagination,
    parseSearchForm: parseSearchForm,
    execSearch: execSearch,
    tagIndexDefs: tagIndexDefs,
    sectionUrl: sectionUrl,
    indexUrl: indexUrl,
    toggleFavorite: toggleFavorite,
    toggleActorFavorite: toggleActorFavorite,
    clearSearchHistory: clearSearchHistory,
    clearHistory: function(){ writeJson(HISTORY_PATH, []); },
    parseMovies: parseMovies,
    parseDetail: parseDetail,
    parseMagnets: parseMagnets,
    loadSharedPlayback: loadSharedPlayback,
    magnetLongClicks: magnetLongClicks,
    customSearchConfig: customSearchConfig,
    customSearchSection: customSearchSection,
    isPlaceholderImage: isPlaceholderImage,
    statusPage: settings
  };
})();
return MyAvV1;

})()
