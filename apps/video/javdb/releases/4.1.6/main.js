(function(){

/* Tiankong JavDB v3 V4.1.5 (Build 2026123002) — Pure Web Edition + Stable 4.0.0 UI */
var JDB = (function(){
  var VERSION = "4.1.6";
  var BUILD = 2027010201;
  var DIR = "hiker://files/tiankong/JavDB v3";
  var CORE_PATH = "hiker://files/tiankong/JavDB v3/main.js";
  var SHARED_PB_PATH = "hiker://files/tiankong/shared/jav-playback/main.js";
  var UA_WEB = 'Mozilla/5.0 (Linux; Android 13; SM-S9180) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36';
  var ICON_B64 = {"logo":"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","filter":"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","rank":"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","actor":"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","favorite":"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","more":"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","search":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAI80lEQVR42u2dWWwTVxSGec8L73mPgSaEOImNWplWQlWrolYtfTIBnAUnITbqoioIUYpChaxWoYsDjSGQhCQk8UICDbSFLi5LBBTKEtoArduypLIKMg/wNC+51T+5w9J6xmN77tzxeI70i0WCkb7j3Ln3nHN/z5tnhRVWWGFFunBEfHZHpM3jiLQFHJG2sCPcNukItyVqw22p2nCbUDu6fpYKv0/Vjq5P1Iysn6wZaQ3XjLQGakZaPTUjrXaLpMpwRn0uZ9TX4Yj44o6IT3BE2sgjhedUK2l0/f9UMwK1Pq1hUULNcGu8erilo3q4xWWRfhr6cmfUF3JGfUln1EccEUmawRdVPdwypwOiktUHWkLVB1qWFyf0mH++M+pvd0Z904AuSSf4jzXUTOxDzdP2oeZ2+1Dz/GIAX+qM+TudUb/wJHiO8J+UYB9s7rQPNpeaEXyJM+YPOGP+WWfUTwwIn9gHJXlnqwa9gapBb4lZ4HudMX/SGQN4w8MnVZIGvMmqAa+3YMEvjfltzpj/iAi+8OA/oXVHqgbW2QoNPj71ggngz2n/OmHJ/nXeQoEfegTeHPDJkscKGRl86dKYP25i+GRJP9QUX9LfVGo0+PalMX+iCOBLSlT2N9mNAt+1NOZPFRF8Ugn1NaUq+5pcRoD/sAjhS3pY2dfo4rnspIoYPqnsa4RSlb2Ndh4v3IQFv5FU9jaSxb2NicW9jaV6JiBuwX8EX1Lc2ufzg08W9zaQxfsaQqzhey34svAleVnBt5msvMACPqnY1yBU7G3QvnZkksIaa/ikYq+oIyxKyhZ8dfBJxd56yKsV/BJe9fzno2+T5u92kG1nB0jX5XGye2qCdF0aI9vODJDmb3eQZZG3jAofSlb01JdokYCAnvBXHNokwp669ydRE1P3/iBdF8fIK2MbjQSfVPSICmjRw9WljfjGxAfkUOI0ySfGfz9FXhvfbBT4pLynfra8x1OaTwI69YC/8/I40TKCF8eMAJ+U93igznxGR5hOL7wQfYecmLlCWMSPdy6TZSMbeMMn5Xs8QvkeT/YjL3Ruhxl8rPXX798mLONa6hZ5OdbOE76k9lwm1qZZfvLVwp95eI8cv3WB7P/1GNl9ZUL89fjN8+Lfq02Ca3gDT/jQdC7jgszWfDXLTuRGnKz+erviPr/u6HYSvh7PvBzdvsQTPnkG2r12eTYJCPF64Z6amSJvTmzN6pC18vAW8d8pvph/PsgTPhTKJgFJVltNpcDyks8Jt/+XbxT//1cPbuIFH0pmMyLO5JCltM/PF76001FKwthvJ3nBn1NorUtNAjpYnXCVlh0tazsn78i/Y16KvMcLPtSh5lZKnEVtp0th7c92zc90yFo5/r7ssz6/EOMFnywKrYmrSYDAorAmV9vBbodFVXP02g9pn3flboIXfEhQcyeLSVVTLjJtNXMtrK2a+FD2mc8N+XnAn1P3GrtCAsQLcZrX81FSljtksaznzzxIf1hr+upjXvAhj1ICAiyaKajnpwuccFnW84/99VPa52493csLPhRQSkCYRSdL7gUsbj0ZNlP6r36d/kV8PsYLPhSWT8DcPVzN24joZKUL1HZYdrK6Lx1O+9zui4d4wSeLuldPKiUgwaKHizai/E8AuzZin8JPACf4ZOEXqxOyCaA30DVvoKOHm/YdcPM80zai7DvgVC8v+FBKKQECi+kFNNDldkEse7gzD+6mfW7j0Y94wYfkzwLUd0Hz0RFML8gFSsos4Lu/3Cb7zGcHfLzgQ7OqE6Dl3A6mF9IF6vksGuij175PfxL+J8ETfsYECKyGpjA6Iheo52sJ//WxzbLP+ux8lCd8snBXneISlGI1sYa5HaVqqJbTCydvy1dDXxx5lyd8KKWUgATLcUHM7cgF6vhawJ+cuSr7jIM3TvCGTxbsqpPfhlKzI2azmhiaUgoxCYzgI1ZENvKGD00qJEB0mmI6KBtUeBcg0ExBPT/bNV9p2UGcvjNlBPhkwc66sFICAnpMKWNoKlOgno+ScqatptxuJ118ei7CGz4UUEqAR48RcUysYV5H1VzQg3viiRaFNdR2UF7An+UOWZnik3NhnvAhj1IC7HrN52NiTW0StA4xCXzgkwU7VylfaaUGd7pcjsDEGoameCZBZ/hCxp4wdRfU9WYKhqa0DLxw1cSOc2E94UOZm/LU2lH3a0EYmsLcTj6Bfb601cQLV1USzob1gk9sXas61CTAxfNOFuZ2MDqC6QU1gdoOygvpTrhYZlQngT18SJ2vBPXV5H4hDtMLaKCjh4smCjpZ+BX1fJSU1VQ1s0kCY/hJ1bOh1NS0UG4jZiwvqE/CKCv4UCibBCw3C3xJO9Qm4cwoC/hQdi691FHWFPClrSaWmeySoBn86axvyFA7X9PAl5RNEjSCT2xd7vZcEjCf2vmaBr601VSbhM7/JiE3+IIt6M7Nl5p6KZsKvrTVxAtXTWyJ780HPrEF3bldU6UJKKVeyqaCLwnLTKZI3P87H/iztqA7PyctamRtOvjSLkdNEnKED+VnVUATUEKNrE0HX00SEvdncoWftAXd2jiww0XcrPClrWanTBLwDsgBPqStcxZ1ETclfEmAjTVf+uTnAV9bwyaaABt1ETcl/Dy3mk/CF8qCbjZ297Bwt+ArwidlWi89aZIQsuDLwtfH3p5auFvwn4avj3ErTUAptXC34M/BT5Tle+DKNuCfTy3cix1+qizo5vNdAvDPpxbuxQr/YVnQzfc7BOCfTy3ci/GTb4zvpYR/PrVwL6Y131jf0gr/fFi4F8NuR/cXblaJ2NcQsvb5/JPgpS7iZiovFNbXGsLCHS7iJoB/hFltR59E1HupkXWhwU/aCu1TL5uEnvoSGFlTL2Wjw0cbMaBZM8VIASNreClTO1+jwcf0QqfNyDsczRKxxzMfdr5wlDUA/GnM7eQ8OlLoAUdZmJrCV1NH+EnMamY9Lmj6ZITWumDtCHdBGNxpeTMFlyMwn696RNyKefNgcAePNdh8wWkKZkfw24HlC1xH4LsgaledgBvouASNe7i4CorbiLgQl/FOlhVWWGFF8ca/hz31BoPGk0cAAAAASUVORK5CYII="};

  var BRAND = '#3CB371';
  var IDLE = '#08777785';
  var RIGHT = 'hiker://images/icon_right5';
  var SEARCH_BG = '#F1F6F3';

  var DEFAULT_HOSTS = [
    'https://javdb586.com',
    'https://javdb585.com',
    'https://javdb584.com',
    'https://javdb580.com',
    'https://javdb.com'
  ];
  var ANNOUNCE_URLS = [
    'https://t.me/s/javdbnews',
    'https://tgstat.com/channel/@javdbnews'
  ];

  var HOST_KEY = 'jdb3_web_host';
  var COOKIE_PRIMARY = 'hiker://files/rules/JavDB3/cookie.txt';
  var COOKIE_APOLLO = 'hiker://files/rules/Apollo/Cookie/javdb_cookie.txt';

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

  function s(v){ return v === undefined || v === null ? '' : String(v); }
  function trim(v){ return s(v).replace(/^\s+|\s+$/g, ''); }
  function esc(v){ return s(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
  function decodeHtml(v){
    return s(v)
      .replace(/&amp;/ig,'&').replace(/&#38;/ig,'&')
      .replace(/&quot;/ig,'"').replace(/&#39;|&apos;|&#x27;/ig,"'")
      .replace(/&nbsp;/ig,' ').replace(/&#x2F;/ig,'/')
      .replace(/&lt;/ig,'<').replace(/&gt;/ig,'>');
  }
  function strip(v){
    return trim(decodeHtml(s(v)
      .replace(/<br\s*\/?\s*>/ig,' ')
      .replace(/<script\b[\s\S]*?<\/script>/ig,' ')
      .replace(/<style\b[\s\S]*?<\/style>/ig,' ')
      .replace(/<[^>]+>/g,' '))
      .replace(/\s+/g,' '));
  }
  function simp(v){
    return s(v)
      .replace(/主題/g,'主题').replace(/服裝/g,'服装').replace(/體型/g,'体型')
      .replace(/行為/g,'行为').replace(/類別/g,'类别').replace(/時長/g,'时长')
      .replace(/標籤/g,'标签').replace(/發行/g,'发行').replace(/單體/g,'单体')
      .replace(/分[鐘鍾]/g,'分钟').replace(/預覽/g,'预览').replace(/歐美/g,'欧美');
  }
  function mask(v){
    var text = trim(s(v));
    if(!text) return '';
    try{
      var p = decodeURIComponent('%E6%97%A0%E7%A0%81|%E4%B9%B1%E4%BC%A6|%E8%B0%83%E6%95%99|%E5%BC%BA%E5%A5%B8|%E6%80%A7%E7%88%B1|%E6%B7%AB|%E5%86%85%E5%B0%84|%E9%A2%9C%E5%B0%84|%E6%BD%AE%E5%90%B9|%E5%8F%A3%E4%BA%A4|%E8%82%9B%E4%BA%A4|%E8%90%9D%E8%8E%89|%E5%B0%91%E5%A6%87|%E4%BA%BA%E5%A6%BB');
      return text.replace(new RegExp(p, 'g'), function(m){ return Array.from(m).join('\u200B'); });
    }catch(e){ return text; }
  }
  function safeDecode(v){ try{ return decodeURIComponent(s(v)); }catch(e){ return s(v); } }
  function decodeQueryVal(v){
    var cur = trim(s(v));
    if(!cur) return '';
    for(var i=0; i<2; i++){
      if(!/%[0-9A-Fa-f]{2}/.test(cur)) break;
      var next = safeDecode(cur);
      if(next === cur) break;
      cur = next;
    }
    return trim(cur);
  }
  function saveSearchHistory(kw){
    kw = decodeQueryVal(kw);
    if(!kw) return;
    var arr = localArray('jdb3_search_history'), n = [kw], i, cur;
    for(i=0; i<arr.length && n.length<12; i++){
      cur = decodeQueryVal(arr[i]);
      if(cur && cur !== kw && n.indexOf(cur) < 0) n.push(cur);
    }
    setItem('jdb3_search_history', JSON.stringify(n));
  }
  function param(name, def){
    try{
      if(typeof MY_PARAMS === 'object' && MY_PARAMS && MY_PARAMS[name] != null && s(MY_PARAMS[name]) !== ''){
        return s(MY_PARAMS[name]);
      }
    }catch(e){}
    try{
      if(typeof getParam === 'function'){
        var gp = s(getParam(name, ''));
        if(gp) return gp;
      }
    }catch(e2){}
    var u = s(typeof MY_URL === 'undefined' ? '' : MY_URL);
    var re = new RegExp('[?&]' + name.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&') + '=([^&#]*)');
    var m = u.match(re);
    return m ? safeDecode(m[1].replace(/\+/g, ' ')) : (def || '');
  }
  var PAGED_PATHS = {
    javdb3Filters: 1, javdb3RankHub: 1, javdb3ActorHub: 1, javdb3Search: 1,
    javdb3EntityHub: 1, javdb3Entity: 1, javdb3Reviews: 1,
    javdb3Collected: 1, javdb3ReviewMovies: 1, javdb3Lists: 1, javdb3ListDetail: 1
  };
  function pageUrl(path, params){
    var a = [];
    if(PAGED_PATHS[path]) a.push('page=fypage');
    a.push('rule=', 'simple=true');
    params = params || {};
    for(var k in params){
      if(Object.prototype.hasOwnProperty.call(params, k) && params[k] !== undefined && params[k] !== null && s(params[k]) !== ''){
        a.push(encodeURIComponent(k) + '=' + encodeURIComponent(s(params[k])));
      }
    }
    return 'hiker://page/' + path + '?' + a.join('&');
  }
  function currentPage(){ try{ return parseInt(typeof MY_PAGE !== 'undefined' ? MY_PAGE : 1, 10) || 1; }catch(e){ return 1; } }

  /* Host & Mirror Discovery (ported from JavDB2, lazy on dead host only) */
  function isDeprecatedHost(h){
    var m = trim(s(h)).replace(/\/+$/, '').match(/^https?:\/\/javdb(\d{2,3})\.com$/i);
    if(!m) return false;
    var n = parseInt(m[1], 10);
    return !isNaN(n) && n < 580;
  }
  function webHost(){
    try{
      var h = trim(getItem(HOST_KEY, DEFAULT_HOSTS[0]));
      if(!/^https?:\/\//i.test(h)) return DEFAULT_HOSTS[0];
      h = h.replace(/\/+$/, '');
      if(isDeprecatedHost(h)){
        setWebHost(DEFAULT_HOSTS[0]);
        return DEFAULT_HOSTS[0];
      }
      return h;
    }catch(e){ return DEFAULT_HOSTS[0]; }
  }
  function setWebHost(h){
    h = trim(h).replace(/\/+$/, '');
    if(!/^https?:\/\//i.test(h)) return;
    try{ setItem(HOST_KEY, h); }catch(e){}
  }
  function origin(u){ var m = s(u).match(/^(https?:\/\/[^\/?#]+)/i); return m ? m[1] : webHost(); }
  function absUrl(u, base){
    u = decodeHtml(trim(u)).replace(/\\\//g, '/');
    base = base || webHost();
    if(!u || /^javascript:/i.test(u) || u === '#' || u.charAt(0) === '#') return '';
    if(/^https?:\/\//i.test(u)) return u;
    if(/^\/\//.test(u)) return 'https:' + u;
    var o = origin(base);
    if(u.charAt(0) === '/') return o + u;
    return s(base).replace(/[?#].*$/, '').replace(/[^\/]*$/, '') + u;
  }
  function img(u){
    u = decodeHtml(trim(u)).replace(/&amp;/ig, '&');
    if(!u) return '';
    if(u.indexOf('//') === 0) u = 'https:' + u;
    else if(u.charAt(0) === '/') u = webHost() + u;
    else if(!/^https?:\/\//i.test(u) && /^[\w.-]+\//.test(u)) u = 'https://' + u;
    u = u.replace(/^https?:\/\/[^/]+\/rhe951l4q/i, 'https://c0.jdbstatic.com');
    u = u.replace(/@Referer=.*$/, '');
    return u + '@Referer=https://javdb.com/';
  }

  function extractLatestMirror(txt){
    txt = s(txt);
    var re = /(?:https?:\/\/)?javdb(\d{3,})\.com/ig, m, max = -1, best = '';
    while((m = re.exec(txt)) !== null){
      var n = parseInt(m[1], 10);
      if(!isNaN(n) && n > max){ max = n; best = 'https://javdb' + m[1] + '.com'; }
    }
    return best;
  }
  function discoverLatestHost(){
    var i, html, found = '';
    for(i=0; i<ANNOUNCE_URLS.length && !found; i++){
      try{
        html = s(fetch(ANNOUNCE_URLS[i], { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 4500 }));
        found = extractLatestMirror(html);
      }catch(e){}
    }
    if(!found){
      var aboutUrls = [
        'https://javdb.com/about',
        'https://javdb586.com/about',
        'https://javdb585.com/about'
      ];
      for(i=0; i<aboutUrls.length && !found; i++){
        try{
          var aOpts = { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 4500 };
          if(aboutUrls[i].indexOf('https://javdb.com/') === 0) aOpts.dns = 'https://1.1.1.1/dns-query';
          html = s(fetch(aboutUrls[i], aOpts));
          found = extractLatestMirror(html);
        }catch(e2){}
      }
    }
    return found;
  }

  /* Cookie Management (merges JavDB3 primary + Apollo fallback + over18=1; locale=zh) */
  function readTextFile(path){
    try{
      if(typeof fetchPC === 'function'){ var a = s(fetchPC(path)); if(a) return a; }
    }catch(e){}
    try{
      if(typeof readFile === 'function'){ var b = s(readFile(path)); if(b) return b; }
    }catch(e2){}
    return '';
  }
  function readSavedCookie(){
    var c = trim(readTextFile(COOKIE_PRIMARY));
    if(!c) c = trim(readTextFile(COOKIE_APOLLO));
    return c;
  }
  function saveCookie(co){
    co = trim(co);
    try{ if(typeof writeFile === 'function') writeFile(COOKIE_PRIMARY, co); }catch(e){}
  }
  function clearSavedCookie(){
    saveCookie('');
    try{ if(typeof writeFile === 'function') writeFile(COOKIE_APOLLO, ''); }catch(e){}
  }
  function cookieHeader(){
    var saved = readSavedCookie(), map = {}, order = [];
    function addPair(pair){
      var eq = pair.indexOf('=');
      if(eq <= 0) return;
      var k = trim(pair.slice(0, eq)), v = trim(pair.slice(eq + 1));
      if(!k) return;
      if(!Object.prototype.hasOwnProperty.call(map, k)) order.push(k);
      map[k] = v;
    }
    addPair('over18=1');
    addPair('locale=zh');
    if(saved){
      var parts = saved.split(';'), i;
      for(i=0;i<parts.length;i++) addPair(parts[i]);
    }
    map.over18 = '1';
    if(!map.locale) map.locale = 'zh';
    var out = [];
    for(i=0;i<order.length;i++) out.push(order[i] + '=' + map[order[i]]);
    return out.join('; ');
  }
  function hasAuthCookie(){
    var co = readSavedCookie();
    return /(?:^|;\s*)(?:remember_me_token|_jdb_session)=[^;\s]+/.test(co);
  }

  function buildUrlWithPage(pathOrUrl, pageNo){
    var base = webHost();
    var u = /^https?:\/\//i.test(pathOrUrl) ? s(pathOrUrl) : (base + (s(pathOrUrl).charAt(0) === '/' ? '' : '/') + s(pathOrUrl));
    pageNo = parseInt(pageNo, 10) || 1;
    if(pageNo <= 1) return u;
    if(/[?&]page=\d+/i.test(u)) return u.replace(/([?&]page=)\d+/i, '$1' + pageNo);
    return u + (u.indexOf('?') >= 0 ? '&' : '?') + 'page=' + pageNo;
  }

  function rawGet(url, host, film, documentResponse){
    var hdrs = {
      'User-Agent': UA_WEB,
      'Accept-Language': 'zh-TW,zh;q=0.9,en;q=0.6',
      'Referer': (host || origin(url)) + '/',
      'Cookie': cookieHeader()
    };
    if(film && origin(url)===origin(film))hdrs.Referer=film;
    if(film && documentResponse && origin(url)===origin(film)){
      hdrs['X-Requested-With']='XMLHttpRequest';
      var meta=documentResponse.html.match(/<meta\b[^>]*\bname\s*=\s*["']csrf-token["'][^>]*>/i);
      var csrf=meta?attrVal(meta[0],'content'):'';
      if(csrf&&!/[\r\n]/.test(csrf))hdrs['X-CSRF-Token']=csrf;
      // 仅本次同源短评请求沿用详情响应更新的会话，不持久化临时值。
      var headers=documentResponse.headers||{}, values=headers['set-cookie']||headers['Set-Cookie']||[];
      if(!Array.isArray(values))values=[values];
      values.forEach(function(v){
        var session=s(v).match(/(?:^|,\s*)_jdb_session=([^;,\s]+)/);
        if(!session)return;
        var keep=hdrs.Cookie.split(/;\s*/).filter(function(pair){return !/^_jdb_session=/.test(pair);});
        hdrs.Cookie=keep.concat('_jdb_session='+session[1]).join('; ');
      });
    }
    var raw = '';
    try{
      var opts={headers:hdrs,redirect:false,timeout:10000};
      if(!film||documentResponse)opts.withStatusCode=true;
      if(!film&&/^https:\/\/javdb(?:\d{3,})?\.com\/v\/[\w-]+$/i.test(url))opts.withHeaders=true;
      raw=s(fetch(url,opts));
    }catch(e){
      return { status: 0, html: '', headers: {}, error: s(e && e.message || e) };
    }
    var status = 200, html = raw, respHdrs = {};
    if(trim(raw).charAt(0) === '{'){
      try{
        var j = JSON.parse(raw);
        if(j && typeof j === 'object' && ('statusCode' in j || 'body' in j)){
          status = Number(j.statusCode || 0) || 200;
          html = s(j.body);
          respHdrs = j.headers || {};
        }
      }catch(e2){}
    }
    return { status: status, html: html, headers: respHdrs, error: '' };
  }

  function classifyWebResp(res, reqUrl){
    var html = s(res.html), status = Number(res.status || 0);
    var loc = s((res.headers && (res.headers.location || res.headers.Location)) || '');
    var hasListDom = /<div\b[^>]*class=["'][^"']*\bitem\b/i.test(html) ||
      /class=["'][^"']*(?:actor-box|section-container)/i.test(html) ||
      /id=["'](?:magnets-content|lists|series|makers|directors|codes|tags)["']/i.test(html) ||
      /movie-panel-info/i.test(html);
    var cfGate = /Just\s+a\s+moment|cf-chl-|Attention Required/i.test(html);
    var loginRedirect = (status === 301 || status === 302 || status === 303) && /\/login\b|\/sessions/i.test(loc);
    var loginBodyRedirect = (/You are being\s*<a[^>]+href=["'][^"']*\/login/i.test(html) || /window\.location.*\/login/i.test(html)) && html.length < 2000;
    var loginForm = (/openAuthModal|<form[^>]+action=["']\/login["']|<title>\s*(?:登入|登录|Login)/i.test(html)) && !hasListDom;
    var loginGate = !cfGate && (status === 401 || loginRedirect || loginBodyRedirect || loginForm);
    var deadHost = (!cfGate && !loginGate) && (!html || html.length < 200 || status >= 500 || status === 404 ||
      /404 Not Found|ERR_NAME_NOT_RESOLVED|无法访问此网站|域名.*(?:失效|过期)|name not resolved/i.test(html));
    return {
      ok: !cfGate && !loginGate && !deadHost,
      html: html,
      url: reqUrl,
      status: status,
      cfGate: cfGate,
      loginGate: loginGate,
      deadHost: deadHost,
      error: res.error || (cfGate ? 'Cloudflare 验证' : loginGate ? '需要网页登录' : deadHost ? ('HTTP ' + status + ' 页面不可用') : '')
    };
  }

  function fetchWeb(pathOrUrl, pageNo){
    var url = buildUrlWithPage(pathOrUrl, pageNo);
    var curHost = origin(url);
    var res = classifyWebResp(rawGet(url, curHost), url);
    if(res.ok || res.cfGate || res.loginGate) return res;

    /* Failover across default mirrors, then Telegram announcement discovery (lazy on dead host only) */
    var cands = DEFAULT_HOSTS.slice(), i;
    for(i=0; i<cands.length; i++){
      if(cands[i] === curHost) continue;
      var altUrl = url.replace(/^https?:\/\/[^\/]+/i, cands[i]);
      var alt = classifyWebResp(rawGet(altUrl, cands[i]), altUrl);
      if(alt.ok || alt.cfGate || alt.loginGate){
        setWebHost(cands[i]);
        return alt;
      }
    }
    var latest = discoverLatestHost();
    if(latest && latest !== curHost && cands.indexOf(latest) < 0){
      var latUrl = url.replace(/^https?:\/\/[^\/]+/i, latest);
      var lat = classifyWebResp(rawGet(latUrl, latest), latUrl);
      if(lat.ok || lat.cfGate || lat.loginGate){
        setWebHost(latest);
        return lat;
      }
    }
    return res;
  }

  /* Ported JavDB2 x5 WebView CF & Login Cookie Capture */
  function webViewChallengeRule(kind, targetUrl){
    var target = kind === 'login' ? webHost() + '/login' : targetUrl;
    if(!/^https:\/\/javdb(?:\d{3,})?\.com\/[^#\s]*$/i.test(target))
      return 'toast://网页地址无效，请在网页线路状态中切换域名';
    // 海阔会序列化页面回调，网址和模式都必须通过 rule 显式传入。
    return $(target).rule(function(url, mode){
      var d = [];
      d.push({
        col_type: 'x5_webview_single',
        url: url,
        desc: 'list&&screen',
        extra: {
          'User-Agent': 'Mozilla/5.0 (Linux; Android 13; SM-S9180) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
          showProgress: true,
          js: $.toString(function(u, m){
            function poll(){
              try{
                var co = String(fba.getCookie(u) || '');
                var body = String(document.documentElement.innerHTML || '');
                var ok = (m === 'login')
                  ? /(?:^|;\s*)remember_me_token=[^;\s]+/.test(co)
                  : (/永久域名|movie-list|actors|rankings/.test(body) && !/Just\s+a\s+moment/.test(body));
                if(ok){
                  fba.parseLazyRule($$$().lazyRule(function(cookieStr, md){
                    writeFile('hiker://files/rules/JavDB3/cookie.txt', cookieStr);
                    if(typeof toast === 'function') toast(md === 'login' ? '网页账号已登录' : '已获取验证 Cookie');
                    back(true);
                  }, co, m));
                  return;
                }
              }catch(e){}
              setTimeout(poll, 600);
            }
            poll();
          }, url, mode)
        }
      });
      setResult(d);
    }, target, kind);
  }
  function pushGateCard(d, res, targetUrl){
    if(res && res.cfGate){
      d.push({
        title: '🛡️ 需要 Cloudflare 验证 · 点击获取 Cookie',
        desc: '请在打开的网页完成验证后自动返回并保存 Cookie',
        col_type: 'text_center_1',
        url: webViewChallengeRule('cf', targetUrl),
        extra: { backgroundColor: '#FEF3C7', lineVisible: false }
      });
    }else if(res && res.loginGate){
      d.push({
        title: '🔐 该板块需要网页登录 · 点击登录 JavDB',
        desc: '在原站完成登录并勾选「记住我」，登录状态保存在本机，完成后自动返回',
        col_type: 'text_center_1',
        url: webViewChallengeRule('login'),
        extra: { backgroundColor: SEARCH_BG, lineVisible: false }
      });
    }else{
      d.push({
        title: '网页暂时无法加载',
        desc: (res && res.error ? res.error + '\n' : '') + '点击重试或前往「更多 → 网页线路状态」切换备用域名',
        col_type: 'text_center_1',
        url: $('#noLoading#').lazyRule(function(){ refreshPage(true); return 'hiker://empty'; }),
        extra: { lineVisible: false }
      });
    }
  }

  /* Pure-JS HTML Parsers */
  function attrVal(raw, name){
    var safe = name.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
    var re = new RegExp('(?:^|\\s)' + safe + '\\s*=\\s*["\']([^"\']*)["\']', 'i');
    var m = s(raw).match(re);
    return m ? decodeHtml(m[1]) : '';
  }

  function parseMovies(html, baseUrl){
    var raw = s(html), base = baseUrl ? origin(baseUrl) : webHost(), out = [], seen = {};
    var parts = raw.split(/<div\b[^>]*class=["'][^"']*\bitem\b[^"']*["'][^>]*>/i), i;
    for(i=1; i<parts.length; i++){
      var blk = parts[i].slice(0, 3200);
      var aM = blk.match(/<a\b([^>]*href=["']([^"']*\/v\/([A-Za-z0-9_-]+)[^"']*)["'][^>]*)>([\s\S]*?)<\/a>/i);
      if(!aM) continue;
      var id = aM[3], href = absUrl(aM[2], base), inner = aM[4];
      if(!id || seen[id]) continue;
      seen[id] = 1;
      var imM = inner.match(/<img\b([^>]*)>/i), imgAttrs = imM ? imM[1] : '';
      var coverRaw = attrVal(imgAttrs, 'data-original') || attrVal(imgAttrs, 'data-src') || attrVal(imgAttrs, 'src');
      var vtM = inner.match(/<div\b[^>]*class=["'][^"']*video-title[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);
      var numM = inner.match(/<strong\b[^>]*>([\s\S]*?)<\/strong>/i);
      var number = numM ? strip(numM[1]) : '';
      var title = vtM ? strip(vtM[1]) : trim(attrVal(aM[1], 'title'));
      if(number && title.indexOf(number) === 0){
        title = trim(title.slice(number.length));
      }
      if(!title) title = number || id;
      var scM = inner.match(/([\d.]+)\s*分/);
      var score = scM ? scM[1] : '';
      var metaM = inner.match(/<div\b[^>]*class=["'][^"']*meta[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);
      var dateM = (metaM ? metaM[1] : inner).match(/\b(\d{4}-\d{2}-\d{2})\b/);
      var tagsM = inner.match(/<div\b[^>]*class=["'][^"']*tags[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);
      var tagTxt = tagsM ? strip(tagsM[1]) : '';
      out.push({
        id: id,
        href: href,
        number: number,
        title: title,
        cover_url: coverRaw,
        img: coverRaw ? img(coverRaw) : '',
        score: score,
        release_date: dateM ? dateM[1] : '',
        has_cnsub: /中文字幕|含字幕|中字/.test(tagTxt),
        can_play: /可播放/.test(tagTxt),
        is_new: /新種|新种/.test(tagTxt)
      });
    }
    return out;
  }

  function parseActors(html, baseUrl){
    var raw = s(html), base = baseUrl ? origin(baseUrl) : webHost(), out = [], seen = {};
    var parts = raw.split(/<div\b[^>]*class=["'][^"']*actor-box[^"']*["'][^>]*>/i), i;
    for(i=1; i<parts.length; i++){
      var blk = parts[i].slice(0, 1800);
      var aM = blk.match(/<a\b([^>]*href=["']([^"']*\/actors\/([^"'?#]+)[^"']*)["'][^>]*)>([\s\S]*?)<\/a>/i);
      if(!aM) continue;
      var id = aM[3], href = absUrl(aM[2], base), inner = aM[4];
      if(!id || seen[id]) continue;
      seen[id] = 1;
      var stM = inner.match(/<strong\b[^>]*>([\s\S]*?)<\/strong>/i);
      var name = stM ? strip(stM[1]) : trim(attrVal(aM[1], 'title').split(',')[0]);
      var aliases = trim(attrVal(aM[1], 'title'));
      var avRaw = actorAvatar(inner,base);
      var metaM = blk.match(/<div\b[^>]*class=["'][^"']*meta[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);
      out.push({
        id: id,
        href: href,
        name: name || id,
        aliases: aliases,
        meta: metaM ? strip(metaM[1]) : '',
        rawImg: avRaw,
        avatar: avRaw ? img(avRaw) : localIcon('actor')
      });
    }
    return out;
  }

  function parseEntities(html, baseUrl, kind){
    var raw = s(html), base = baseUrl ? origin(baseUrl) : webHost(), out = [], seen = {};
    var blk = raw;
    if(kind && raw.indexOf('id="' + kind + '"') >= 0){
      blk = raw.slice(raw.indexOf('id="' + kind + '"'), raw.indexOf('id="' + kind + '"') + 60000);
    }
    var aRe = /<a\b([^>]*class=["'][^"']*\bbox\b[^"']*["'][^>]*)>([\s\S]*?)<\/a>/ig, m;
    while((m = aRe.exec(blk)) !== null){
      var attrs = m[1], inner = m[2], href = absUrl(attrVal(attrs, 'href'), base);
      if(!href || /\/v\/[A-Za-z0-9_-]+$/.test(href) || seen[href]) continue;
      seen[href] = 1;
      var stM = inner.match(/<strong\b[^>]*>([\s\S]*?)<\/strong>/i);
      var spM = inner.match(/<span\b[^>]*>([\s\S]*?)<\/span>/i);
      var name = stM ? strip(stM[1]) : trim(attrVal(attrs, 'title').split(',')[0]);
      var count = spM ? strip(spM[1]).replace(/[()]/g, '') : '';
      if(!name) continue;
      out.push({ name: name, href: href, count: count, titleAttr: trim(attrVal(attrs, 'title')) });
    }
    if(!out.length && kind){
      var pathSegMap = { makers: 'makers', series: 'series', directors: 'directors', codes: 'video_codes', lists: 'lists' };
      var seg = pathSegMap[kind] || '';
      if(seg){
        var lIdx = raw.indexOf('id="' + kind + '"');
        var lBlk = lIdx >= 0 ? raw.slice(lIdx, lIdx + 60000) : raw;
        var laRe = new RegExp('<a\\b([^>]*href=["\']([^"\']*\\/' + seg + '\\/[^"\'?#]+[^"\']*)["\'][^>]*)>([\\s\\S]*?)<\\/a>', 'ig'), lm;
        while((lm = laRe.exec(lBlk)) !== null){
          var lh = absUrl(lm[2], base), ln = strip(lm[3]) || trim(attrVal(lm[1], 'title'));
          if(!lh || seen[lh] || !ln) continue;
          seen[lh] = 1;
          out.push({ name: ln, href: lh, count: '', titleAttr: trim(attrVal(lm[1], 'title')) });
        }
      }
    }
    return out;
  }

  function stripHash(v){ return trim(s(v)).replace(/^#+\s*/, ''); }
  function parseTagQuery(url){
    var out = {}, raw = s(url), qi = raw.indexOf('?');
    if(qi < 0) return out;
    var qs = raw.slice(qi + 1).split('#')[0];
    if(!qs) return out;
    var parts = qs.split('&'), i;
    for(i=0; i<parts.length; i++){
      if(!parts[i]) continue;
      var eq = parts[i].indexOf('=');
      var k = safeDecode(eq >= 0 ? parts[i].slice(0, eq) : parts[i]).replace(/\+/g, ' ');
      var v = safeDecode(eq >= 0 ? parts[i].slice(eq + 1) : '').replace(/\+/g, ' ');
      if(!k || /^(page|locale|theme)$/i.test(k) || v === '') continue;
      if(!out[k]) out[k] = [];
      var vals = v.split(',');
      for(var j=0; j<vals.length; j++){
        var tv = trim(vals[j]);
        if(tv && out[k].indexOf(tv) < 0) out[k].push(tv);
      }
    }
    return out;
  }
  function buildTagQueryUrl(basePath, qmap){
    var keys = Object.keys(qmap || {}), parts = [], i;
    keys.sort();
    for(i=0; i<keys.length; i++){
      var k = keys[i], vals = qmap[k];
      if(!vals || !vals.length) continue;
      parts.push(encodeURIComponent(k) + '=' + vals.map(encodeURIComponent).join(','));
    }
    return parts.length ? (basePath + '?' + parts.join('&')) : '';
  }
  function normalizeTagHref(href, basePath){
    var q = parseTagQuery(href);
    return buildTagQueryUrl(basePath, q);
  }
  function cloneTagQuery(qmap){
    var out = {}, k;
    for(k in qmap){
      if(Object.prototype.hasOwnProperty.call(qmap, k)){
        out[k] = qmap[k].slice();
      }
    }
    return out;
  }
  function extractTagParamDiff(baseMap, linkMap){
    var added = [], removed = [], keys = {}, k;
    for(k in baseMap) if(Object.prototype.hasOwnProperty.call(baseMap, k)) keys[k] = 1;
    for(k in linkMap) if(Object.prototype.hasOwnProperty.call(linkMap, k)) keys[k] = 1;
    for(k in keys){
      var bv = baseMap[k] || [], lv = linkMap[k] || [];
      for(var i=0; i<lv.length; i++) if(bv.indexOf(lv[i]) < 0) added.push({ key: k, val: lv[i] });
      for(var j=0; j<bv.length; j++) if(lv.indexOf(bv[j]) < 0) removed.push({ key: k, val: bv[j] });
    }
    return { added: added, removed: removed };
  }
  function removeTagParamVal(qmap, paramKey, paramVal){
    var next = cloneTagQuery(qmap);
    if(!paramKey || !next[paramKey]) return next;
    if(!paramVal){
      delete next[paramKey];
      return next;
    }
    var kept = next[paramKey].filter(function(x){ return x !== paramVal; });
    if(kept.length) next[paramKey] = kept;
    else delete next[paramKey];
    return next;
  }
  function parseTagChips(block, base, basePath, curMap){
    var out = [], spanRe = /<span\b([^>]*class=["'][^"']*\btag\b[^"']*["'][^>]*)>([\s\S]*?)<\/span>/ig, m;
    var rest = s(block).replace(spanRe, function(fullSpan, attrs, inner){
      var delM = inner.match(/<a\b([^>]*class=["'][^"']*\bdelete\b[^"']*["'][^>]*)>[\s\S]*?<\/a>/i)
        || inner.match(/<a\b([^>]*href=["'][^"']*["'][^>]*)>\s*<\/a>/i);
      if(!delM) return fullSpan;
      var href = attrVal(delM[1], 'href');
      var label = stripHash(simp(strip(inner.replace(delM[0], ' '))));
      if(!label || /^(更多|收起|展开|展開)$/.test(label)) return ' ';
      if(href && href.charAt(0) === '?') href = basePath + href;
      var full = href ? absUrl(href, base) : '';
      if(full && (full.indexOf(base + '/') !== 0 || !/^\/tags(?:[/?#]|$)/.test(full.slice(base.length)))) return ' ';
      var linkMap = full ? parseTagQuery(full) : {};
      var diff = extractTagParamDiff(curMap, linkMap);
      var pk = '', pv = '';
      if(diff.removed.length >= 1){ pk = diff.removed[0].key; pv = diff.removed[0].val; }
      out.push({ name: label, href: full || basePath, active: true, paramKey: pk, paramVal: pv, isDeleteChip: true });
      return ' ';
    });
    return { chips: out, rest: rest };
  }

  function parseTagGroups(html, baseUrl){
    var raw=s(html), base=baseUrl ? origin(baseUrl) : webHost(), groups=[], byName={};
    var basePath = s(baseUrl).replace(/^https?:\/\/[^\/?#]+/i, '').split(/[?#]/)[0] || '/tags';
    var curMap = parseTagQuery(baseUrl);
    var start=raw.search(/\bid\s*=\s*["']tags["']/i);
    if(start<0)return groups;
    var parts=raw.slice(start).split(/<\/form>|<div\b[^>]*class=["'][^"']*movie-list/i)[0].split(/<dt\b[^>]*>/i);
    var preParsed = parseTagChips(parts[0] || '', base, base + basePath, curMap);
    var selectedChips = preParsed.chips.slice();
    parts.slice(1).forEach(function(block){
      var heading=block.match(/<strong\b[^>]*>([\s\S]*?)<\/strong>/i);
      var name=stripHash(simp(heading ? strip(heading[1]).replace(/[:：]$/,'') : '标签')) || '标签';
      var group=byName['#'+name];
      if(!group){group={group:name,items:[]};byName['#'+name]=group;groups.push(group);}
      var parsedSpans = parseTagChips(block, base, base + basePath, curMap);
      var pushItem = function(item){
        var prev=group.items.filter(function(x){
          return x.name===item.name || (item.paramKey && x.paramKey===item.paramKey && x.paramVal===item.paramVal) || (!item.paramKey && x.href===item.href);
        })[0];
        if(!prev) group.items.push(item);
        else if(item.active){
          prev.active=true;
          prev.href=item.href;
          if(item.paramKey){ prev.paramKey=item.paramKey; prev.paramVal=item.paramVal; }
        }
      };
      parsedSpans.chips.forEach(function(chip){
        if(chip.name===name||chip.name==='不限') chip.name='全部';
        selectedChips.push(chip);
        pushItem({name:chip.name,href:chip.href,active:true,paramKey:chip.paramKey,paramVal:chip.paramVal});
      });
      var re=/<(?:a|button)\b([^>]*)>([\s\S]*?)<\/(?:a|button)>/ig,m;
      while((m=re.exec(parsedSpans.rest))){
        var label=stripHash(simp(strip(m[2]))),attrs=m[1],href=attrVal(attrs,'href');
        if(!label||/^(更多|收起|展开|展開)$/.test(label))continue;
        if(!href||/^javascript:/i.test(href)){
          var oc=decodeHtml(attrs).match(/location\.href\s*=\s*['"]([^'"]+)['"]/i);
          href=oc ? oc[1] : '';
        }
        if(href.charAt(0)==='?')href=basePath+href;
        var full=absUrl(href,base);
        if(full.indexOf(base+'/')!==0||!/^\/tags(?:[/?#]|$)/.test(full.slice(base.length)))continue;
        if(label===name||label==='不限')label='全部';
        var linkMap = parseTagQuery(full);
        var diff = extractTagParamDiff(curMap, linkMap);
        var pk = '', pv = '';
        if(diff.added.length === 1 && diff.removed.length === 0){ pk = diff.added[0].key; pv = diff.added[0].val; }
        else if(diff.removed.length === 1 && diff.added.length === 0){ pk = diff.removed[0].key; pv = diff.removed[0].val; }
        else if(label !== '全部'){
          var lk = Object.keys(linkMap)[0];
          if(lk && linkMap[lk].length){ pk = lk; pv = linkMap[lk][0]; }
        }
        var active=/is-info|is-primary|is-selected|\bdelete\b/.test(attrs) || (!!pk && !!pv && !!curMap[pk] && curMap[pk].indexOf(pv)>=0);
        pushItem({name:label,href:full,active:active,paramKey:pk,paramVal:pv});
      }
    });
    var result = groups.filter(function(g){return g.items.length;});
    result.selectedChips = selectedChips;
    return result;
  }

  function mergeTagGroups(baseGroups, liveGroups, curMap, basePath){
    var merged = [], byName = {}, gi, ti;
    function ensureGroup(name){
      var k = '#' + name;
      if(!byName[k]){ byName[k] = { group: name, items: [], paramKey: '' }; merged.push(byName[k]); }
      return byName[k];
    }
    function addOrUpdate(g, item, fromLive){
      var prev = null, idx;
      for(idx=0; idx<g.items.length; idx++){
        var x = g.items[idx];
        if(x.name === item.name || (item.paramKey && x.paramKey === item.paramKey && x.paramVal === item.paramVal)){
          prev = x; break;
        }
      }
      if(!prev){
        g.items.push({
          name: item.name,
          href: item.href || '',
          active: !!item.active,
          paramKey: item.paramKey || '',
          paramVal: item.paramVal || '',
          fromLive: !!fromLive
        });
      }else if(fromLive){
        prev.href = item.href || prev.href;
        prev.active = !!item.active;
        prev.fromLive = true;
        if(item.paramKey){ prev.paramKey = item.paramKey; prev.paramVal = item.paramVal; }
      }
    }
    for(gi=0; gi<(baseGroups || []).length; gi++){
      var bg = ensureGroup(baseGroups[gi].group);
      for(ti=0; ti<(baseGroups[gi].items || []).length; ti++){
        addOrUpdate(bg, baseGroups[gi].items[ti], false);
      }
    }
    for(gi=0; gi<(liveGroups || []).length; gi++){
      var lg = ensureGroup(liveGroups[gi].group);
      for(ti=0; ti<(liveGroups[gi].items || []).length; ti++){
        addOrUpdate(lg, liveGroups[gi].items[ti], true);
      }
    }
    for(gi=0; gi<merged.length; gi++){
      var g = merged[gi], counts = {}, bestKey = '', bestCnt = 0;
      for(ti=0; ti<g.items.length; ti++){
        var pk = g.items[ti].paramKey;
        if(pk){
          counts[pk] = (counts[pk] || 0) + 1;
          if(counts[pk] > bestCnt){ bestCnt = counts[pk]; bestKey = pk; }
        }
      }
      g.paramKey = bestKey;
      for(ti=0; ti<g.items.length; ti++){
        var it = g.items[ti];
        if(it.name === '全部'){
          it.active = !bestKey || !curMap[bestKey] || !curMap[bestKey].length;
          it.nextHref = bestKey ? buildTagQueryUrl(basePath, removeTagParamVal(curMap, bestKey, '')) : '';
          continue;
        }
        var ipk = it.paramKey || bestKey;
        var ipv = it.paramVal || '';
        var inCur = !!(ipk && ipv && curMap[ipk] && curMap[ipk].indexOf(ipv) >= 0);
        it.active = inCur || (!!it.fromLive && !!it.active && !Object.keys(curMap).length);
        if(it.active){
          if(ipk && ipv){
            it.nextHref = buildTagQueryUrl(basePath, removeTagParamVal(curMap, ipk, ipv));
          }else{
            it.nextHref = normalizeTagHref(it.href, basePath);
          }
        }else if(it.fromLive && it.href){
          it.nextHref = normalizeTagHref(it.href, basePath);
        }else if(ipk && ipv){
          var nm = cloneTagQuery(curMap);
          nm[ipk] = [ipv];
          it.nextHref = buildTagQueryUrl(basePath, nm);
        }else{
          it.nextHref = normalizeTagHref(it.href, basePath);
        }
      }
    }
    var selected = [], selSeen = {};
    var addSel = function(sItem){
      var sk = (sItem.paramKey || '') + '=' + (sItem.paramVal || sItem.name);
      if(selSeen[sk]) return;
      selSeen[sk] = 1;
      selected.push(sItem);
    };
    for(gi=0; gi<merged.length; gi++){
      for(ti=0; ti<merged[gi].items.length; ti++){
        var mi = merged[gi].items[ti];
        if(mi.name !== '全部' && mi.active){
          addSel({ name: mi.name, paramKey: mi.paramKey || merged[gi].paramKey, paramVal: mi.paramVal, nextHref: mi.nextHref });
        }
      }
    }
    var liveChips = (liveGroups && liveGroups.selectedChips) || [];
    for(ti=0; ti<liveChips.length; ti++){
      var ch = liveChips[ti];
      var nh = ch.paramKey ? buildTagQueryUrl(basePath, removeTagParamVal(curMap, ch.paramKey, ch.paramVal)) : normalizeTagHref(ch.href, basePath);
      addSel({ name: ch.name, paramKey: ch.paramKey, paramVal: ch.paramVal, nextHref: nh });
    }
    merged.selectedItems = selected;
    return merged;
  }


  function magnetBytes(sizeTxt, sizeMbAttr){
    if(sizeMbAttr && /^\d+(?:\.\d+)?$/.test(trim(sizeMbAttr))){
      return Number(sizeMbAttr) * 1024 * 1024;
    }
    var m = s(sizeTxt).match(/([\d.]+)\s*(TiB|GiB|MiB|KiB|TB|GB|MB|KB)/i);
    if(!m) return 0;
    var n = parseFloat(m[1]) || 0, u = m[2].toUpperCase().charAt(0);
    return n * (u === 'T' ? 1099511627776 : u === 'G' ? 1073741824 : u === 'M' ? 1048576 : 1024);
  }

  function parseMagnets(html){
    var raw = s(html), idx = raw.indexOf('id="magnets-content"');
    var blk = idx >= 0 ? raw.slice(idx, idx + 60000) : raw;
    var parts = blk.split(/<div\b[^>]*class=["'][^"']*\bitem\b[^"']*["']/i), i, out = [], seen = {};
    for(i=1; i<parts.length; i++){
      var item = parts[i].slice(0, 3500);
      var mM = item.match(/(magnet:\?xt=urn:btih:[^"'\s<>]+)/i);
      if(!mM) continue;
      var link = decodeHtml(mM[1]).replace(/&amp;/ig, '&').trim();
      if(!link || seen[link]) continue;
      seen[link] = 1;
      var attrPart = item.slice(0, item.indexOf('>'));
      var dataSize = attrVal(attrPart, 'data-size'), dataDate = attrVal(attrPart, 'data-date');
      var nmM = item.match(/<span\b[^>]*class=["'][^"']*\bname\b[^"']*["'][^>]*>([\s\S]*?)<\/span>/i);
      var metaM = item.match(/<span\b[^>]*class=["'][^"']*\bmeta\b[^"']*["'][^>]*>([\s\S]*?)<\/span>/i);
      var tmM = item.match(/<span\b[^>]*class=["'][^"']*\btime\b[^"']*["'][^>]*>([\s\S]*?)<\/span>/i);
      var tagsRe = /<span\b[^>]*class=["'][^"']*\btag\b[^"']*["'][^>]*>([\s\S]*?)<\/span>/ig, tm, magTags = [];
      while((tm = tagsRe.exec(item)) !== null){ var tv = strip(tm[1]); if(tv) magTags.push(tv); }
      var name = nmM ? strip(nmM[1]) : '磁力资源';
      var meta = metaM ? strip(metaM[1]) : '';
      var sizeM = meta.match(/([\d.]+\s*(?:TiB|GiB|MiB|KiB|TB|GB|MB|KB))/i);
      var size = sizeM ? sizeM[1] : '';
      var date = tmM ? strip(tmM[1]) : (dataDate && dataDate.length === 8 ? (dataDate.slice(0,4)+'-'+dataDate.slice(4,6)+'-'+dataDate.slice(6,8)) : '');
      var hay = name + ' ' + meta + ' ' + magTags.join(' ');
      var is4k = /4K|2160p|\bUHD\b/i.test(hay);
      var hd = is4k || /高清|\bHD\b|FHD|1080p/i.test(hay);
      var sub = /字幕|中字|CHS|CHT/i.test(hay);
      out.push({
        link: link,
        name: name,
        meta: meta,
        size: size,
        bytes: magnetBytes(size, dataSize),
        date: date,
        tags: magTags,
        is4k: is4k,
        hd: hd,
        sub: sub
      });
    }
    return out;
  }

  function cleanNumber(value){
    return trim(value).replace(/^(?:(?:番[號号]|ID)\s*[:：]\s*)+/i,'').replace(/\s+/g,'');
  }
  function reviewTab(html,base){
    var raw=s(html), tab=raw.match(/<(?:li|a|button)\b[^>]*data-movie-tab-target\s*=\s*["']reviewTab["'][^>]*>[\s\S]*?<\/(?:li|a|button)>/i);
    if(!tab)tab=raw.match(/<(?:a|button)\b[^>]*(?:\breview-tab\b|movie-tab#latestReviews)[^>]*>[\s\S]*?<\/(?:a|button)>/i);
    var row=tab?tab[0]:'', count=strip(row).match(/\d[\d,]*/), link=attrVal(row,'data-url')||attrVal(row,'href');
    // 详情和独立评论页共用同一入口。pd 可能用 hiker://page/ 作基准，需再核对影片。
    var selector='.tabs&&li[data-movie-tab-target=reviewTab]&&a&&data-url';
    var path=base.split(/[?#]/)[0].replace(/\/$/,'');
    function checked(value){
      var u=absUrl(trim(value),base);
      if(u.indexOf(path+'/')!==0)return '';
      return /^\/(?:reviews|comments)(?:\/(?:lastest|latest))?\/?(?:\?[^#\s\\]*)?$/.test(u.slice(path.length))?u:'';
    }
    var u='';
    try{if(typeof pd==='function')u=checked(pd(raw,selector,base));}catch(ignore){}
    try{if(!u&&typeof pdfh==='function')u=checked(pdfh(raw,selector));}catch(ignore){}
    if(!u)u=checked(link);
    var panel=raw.match(/<[^>]+(?:id|data-movie-tab-target)=["']reviews["'][^>]*>([\s\S]{0,1400})/i);
    var locked=!!panel&&/短[評评]請登入後查看|短[評评]请登录后查看|請先登入|请先登录/.test(strip(panel[1]).replace(/\s+/g,''));
    return {url:u,count:locked?'':count?count[0]:'',loaded:attrVal(row,'data-loaded')==='true',locked:locked};
  }
  function parseReviews(html){
    var out=[],seen={},raw=s(html);
    function add(name,date,content){
      name=trim(name.replace(date,''));
      var key=name+'|'+date+'|'+content;
      if(!content||seen[key])return;
      seen[key]=true;out.push({author:name||'网友',date:date,content:content});
    }
    // 海阔原生 DOM 优先。个别空行或重复项不能让已读到的整页评论丢失。
    if(typeof pdfa==='function'&&typeof pdfh==='function'){
      var selectors=['.message-body&&.review-item:has(.review-title)','.review-items&&.review-item','.message-body&&.review-item'];
      for(var k=0;k<selectors.length;k++){
        var items=[];
        try{items=pdfa(raw,selectors[k])||[];}catch(ignore){}
        for(var i=0;i<items.length;i++){
          try{
            var title=trim(pdfh(items[i],'.review-title--.likes--.report&&Text'));
            var day=(title.match(/\b\d{4}-\d{2}-\d{2}\b/)||[''])[0];
            add(title,day,trim(pdfh(items[i],'.content&&Text')));
          }catch(ignore){}
        }
        if(out.length)return out;
      }
    }
    var parts=raw.split(/<[\w-]+\b[^>]*\sclass\s*=\s*["'](?:[^"']*\s)?review-item(?:\s[^"']*)?["'][^>]*>/i);
    parts.slice(1).forEach(function(block){
      var head=block.match(/<(\w+)\b[^>]*class\s*=\s*["'][^"']*\breview-title\b[^"']*["'][^>]*>([\s\S]*?)<\/\1>/i);
      var date=block.match(/\b\d{4}-\d{2}-\d{2}\b/);
      var author=(head?head[2]:block.split(/<[^>]*class=["'][^"']*content/i)[0]).match(/<strong\b[^>]*>([\s\S]*?)<\/strong>/i);
      var name=author?strip(author[1]):head?strip(head[2].replace(/<(\w+)\b[^>]*class=["'][^"']*(?:likes|report|more)[^"']*["'][^>]*>[\s\S]*?<\/\1>/ig,'')):'';
      var body=block.match(/<([\w-]+)\b[^>]*\sclass\s*=\s*["'](?:[^"']*\s)?(?:review-)?content(?:\s[^"']*)?["'][^>]*>([\s\S]*?)<\/\1>/i);
      var fallback=!body&&block.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i);
      add(name,date?date[0]:'',strip(body?body[2]:fallback?fallback[1]:''));
    });
    return out;
  }
  function reviewRows(d,list,limit){
    list.slice(0,limit).forEach(function(rv){
      var heading=mask(rv.author)+(rv.date?' · '+rv.date:'');
      d.push({title:'<small><font color="#3CB371">'+esc(heading)+'</font></small><br>'+esc(mask(rv.content)),
        col_type:'rich_text',url:'copy://'+rv.content,extra:{lineVisible:true}});
    });
  }
  function reviewResponse(link,film,page,documentResponse){
    var u=buildUrlWithPage(link,page), host=origin(film);
    // 先按详情短评按钮直接取 HTML。只有未读到有效片段时才尝试同源异步请求。
    function load(doc){
      var r=rawGet(u,host,film,doc), res=classifyWebResp(r,u);
      res.list=[];
      if(res.cfGate)return res;
      if(r.status===200)res.list=parseReviews(r.html);
      if(res.list.length){res.ok=true;res.loginGate=false;return res;}
      var text=strip(r.html).replace(/\s+/g,'');
      if(r.status===401||/請先登入|请先登录|登入後.*短評|登录后.*短评|短評請登入後查看|短评请登录后查看/.test(text))res.loginGate=true;
      res.limited=/^need_vip$|僅限VIP|仅限VIP|VIP會員才能|VIP会员才能/i.test(text);
      res.empty=r.status===200&&/暫無短評|暂无短评|暫無評論|暂无评论/.test(text);
      res.ok=res.empty&&!res.loginGate&&!res.limited;
      res.unrecognized=r.status===200&&!!text;
      return res;
    }
    var first=load(null);
    if(first.ok||first.loginGate||first.cfGate||first.limited||first.status===0||first.status>=500)return first;
    return load(documentResponse);
  }

  function parseDetail(html, url){
    var raw = s(html), base = url ? origin(url) : webHost();
    var idM = s(url).match(/\/v\/([A-Za-z0-9_-]+)/);
    var d = {
      id: idM ? idM[1] : '',
      href: url,
      number: '',
      codeHref: '',
      title: '',
      cover: '',
      img: '',
      date: '',
      duration: '',
      score: '',
      director: [],
      maker: [],
      publisher: [],
      series: [],
      tags: [],
      actors: [],
      samples: [],
      previewVideo: '',
      magnets: [],
      reviews: [],
      related: []
    };
    var h2M = raw.match(/<h2\b[^>]*class=["'][^"']*title[^"']*["'][^>]*>([\s\S]*?)<\/h2>/i);
    if(h2M){
      var curM = h2M[1].match(/<strong\b[^>]*class=["'][^"']*current-title[^"']*["'][^>]*>([\s\S]*?)<\/strong>/i);
      var fullH2 = strip(h2M[1]);
      d.title = curM ? strip(curM[1]) : fullH2;
    }
    if(!d.title){
      var tm = raw.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
      if(tm) d.title = strip(tm[1]).replace(/\s*\|\s*JavDB.*$/i, '');
    }

    var cvM = raw.match(/<div\b[^>]*class=["'][^"']*column-video-cover[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);
    if(cvM){
      var imM = cvM[1].match(/<img\b([^>]*)>/i);
      if(imM){
        d.cover = absUrl(attrVal(imM[1], 'src') || attrVal(imM[1], 'data-original'), base);
        d.img = d.cover ? img(d.cover) : '';
      }
    }

    var infoIdx = raw.indexOf('movie-panel-info');
    if(infoIdx >= 0){
      var infoEnd = raw.indexOf('movie-panel-info', infoIdx + 20);
      var infoBlk = raw.slice(infoIdx, infoEnd > infoIdx ? infoEnd : infoIdx + 12000);
      var pbParts = infoBlk.split(/<div\b[^>]*class=["'][^"']*\bpanel-block\b[^"']*["'][^>]*>/i), pi;
      function pbAnchors(seg){
        var aRe = /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/ig, am, arr = [];
        while((am = aRe.exec(seg)) !== null){
          var u = absUrl(am[1], base), nm = strip(am[2]);
          if(u && nm){
            var item={name:nm,href:u};
            if(u.indexOf('/actors/')>=0)item.avatar=img(actorAvatar(am[2],url));
            arr.push(item);
          }
        }
        return arr;
      }
      for(pi=1; pi<pbParts.length; pi++){
        var pb = pbParts[pi].slice(0, 3500);
        var lbM = pb.match(/<strong\b[^>]*>([\s\S]*?)<\/strong>/i);
        var lb = lbM ? strip(lbM[1]) : '';
        var valM = pb.match(/<span\b[^>]*class=["'][^"']*\bvalue\b[^"']*["'][^>]*>([\s\S]*?)<\/span>\s*(?:<a\b[^>]*class=["'][^"']*copy-to-clipboard|<\/div>|$)/i);
        var valRaw = valM ? valM[1] : (lbM ? pb.slice(lbM.index+lbM[0].length).split(/<\/div>/i)[0] : pb);
        var valTxt = strip(valRaw);
        if(/^(?:番號|番号|ID)[:：]?/i.test(lb)){
          d.number = cleanNumber(valTxt.replace(/(?:複製|复制).*$/, ''));
          var ca = valRaw.match(/<a\b[^>]*href=["']([^"']*\/video_codes\/[^"']+)["']/i);
          if(ca) d.codeHref = absUrl(ca[1], base);
        }else if(/^(?:日期|發行日期|发行日期)[:：]?/i.test(lb)) d.date = trim(valTxt);
        else if(/^(?:時長|时长)[:：]?/i.test(lb)) d.duration = simp(trim(valTxt));
        else if(/^(?:導演|导演)[:：]?/i.test(lb)) d.director = pbAnchors(valRaw);
        else if(/^片商[:：]?/i.test(lb)) d.maker = pbAnchors(valRaw);
        else if(/^(?:發行|发行)[:：]?/i.test(lb)) d.publisher = pbAnchors(valRaw);
        else if(/^系列[:：]?/i.test(lb)) d.series = pbAnchors(valRaw);
        else if(/^(?:評分|评分)[:：]?/i.test(lb)){
          var sm = valTxt.match(/([\d.]+)\s*分/);
          d.score = sm ? sm[1] : trim(valTxt);
        }
        else if(/^(?:類別|类别)[:：]?/i.test(lb)) d.tags = pbAnchors(valRaw);
        else if(/^(?:演員|演员)[:：]?/i.test(lb)) d.actors = pbAnchors(valRaw);
      }
    }
    if(d.number && d.title.indexOf(d.number) === 0){
      var strippedTitle = trim(d.title.slice(d.number.length));
      if(strippedTitle) d.title = strippedTitle;
    }

    var pvM = raw.match(/<video\b[^>]*id=["']preview-video["'][^>]*>([\s\S]*?)<\/video>/i);
    if(pvM){
      var srcM = pvM[1].match(/<source\b[^>]*src=["']([^"']+)["']/i);
      if(srcM) d.previewVideo = absUrl(srcM[1], base);
    }

    function isSampleImgHref(u, attrs){
      if(!u) return false;
      if(/^https?:\/\/[^/]+\/(?:v|login|actors|makers|directors|series|publishers|lists|video_codes|rankings|tags)(?:\/|[?#]|$)/i.test(u)) return false;
      if(/\.(?:jpe?g|png|webp|gif|bmp|avif)(?:[?#]|$)/i.test(u)) return true;
      if(/data-fancybox\s*=\s*["']gallery["']/i.test(s(attrs)) && /^https?:\/\//i.test(u)) return true;
      return false;
    }
    var tileRe = /<a\b([^>]*class=["'][^"']*\btile-item\b[^"']*["'][^>]*)>([\s\S]*?)<\/a>/ig, tm2, seenT = {};
    while((tm2 = tileRe.exec(raw)) !== null){
      var fullU = absUrl(attrVal(tm2[1], 'href'), base);
      if(!isSampleImgHref(fullU, tm2[1]) || seenT[fullU]) continue;
      seenT[fullU] = 1;
      var imT = tm2[2].match(/<img\b([^>]*)>/i);
      var thU = imT ? absUrl(attrVal(imT[1], 'src') || attrVal(imT[1], 'data-original'), base) : fullU;
      d.samples.push({ full: fullU, thumb: thU });
    }

    d.magnets = parseMagnets(raw);
    d.reviews = parseReviews(raw);
    d.review = reviewTab(raw,url);

    var relIdx = raw.indexOf('id="related-movies"');
    if(relIdx < 0) relIdx = raw.indexOf('猜你喜歡');
    if(relIdx >= 0) d.related = parseMovies(raw.slice(relIdx, relIdx + 30000), base);
    return d;
  }

  function parseHasNext(html){
    return /rel=["']next["']|pagination-next[^>]*href=/i.test(s(html));
  }

  /* Local Storage (Preserves exact Stable 4.0.0 keys) */
  function localArray(k){
    try{ var a = JSON.parse(getItem(k, '[]')); return Array.isArray(a) ? a : []; }catch(e){ return []; }
  }
  function normalizeVidKey(id){ return s(id).replace(/^web:/i, ''); }
  function localHas(k, id){
    var nid = normalizeVidKey(id), a = localArray(k), i;
    for(i=0;i<a.length;i++) if(a[i] && normalizeVidKey(a[i].id) === nid) return true;
    return false;
  }
  function saveLocal(k, obj, max){
    var nid = normalizeVidKey(obj && obj.id);
    if(!nid) return;
    obj.id = nid;
    var a = localArray(k).filter(function(x){ return x && normalizeVidKey(x.id) !== nid; });
    a.unshift(obj);
    if(a.length > (max || 120)) a = a.slice(0, max || 120);
    setItem(k, JSON.stringify(a));
  }
  function isFav(id){ return localHas('jdb3_favs', id); }
  function toggleFav(o){
    var nid = normalizeVidKey(o && o.id);
    if(!nid) return false;
    o.id = nid;
    var a = localArray('jdb3_favs'), on = a.some(function(x){ return x && normalizeVidKey(x.id) === nid; });
    a = a.filter(function(x){ return x && normalizeVidKey(x.id) !== nid; });
    if(!on) a.unshift(o);
    setItem('jdb3_favs', JSON.stringify(a));
    return !on;
  }
  function isActorFav(id){ return localHas('jdb3_actor_favs', id); }
  function toggleActorFav(o){
    var nid = s(o && o.id);
    if(!nid) return false;
    var a = localArray('jdb3_actor_favs'), on = a.some(function(x){ return x && s(x.id) === nid; });
    a = a.filter(function(x){ return x && s(x.id) !== nid; });
    if(!on) a.unshift(o);
    setItem('jdb3_actor_favs', JSON.stringify(a));
    return !on;
  }

  function coverLayout(key, def){
    var allow = ['movie_3', 'movie_2', 'movie_1_left_pic', 'movie_1_vertical_pic', 'text_1'];
    var v = s(getItem('jdb3_cover_' + s(key), def || 'movie_3') || '');
    return allow.indexOf(v) >= 0 ? v : (def || 'movie_3');
  }
  function coverName(v){
    return v === 'movie_3' ? '三列封面' : v === 'movie_2' ? '两列封面' : v === 'movie_1_left_pic' ? '左图列表' : v === 'movie_1_vertical_pic' ? '竖图列表' : '隐藏封面';
  }

  /* UI Primitives (Exact Stable 4.0.0 styling) */
  function tab(name, on, url){
    return {
      title: esc(name),
      url: url || 'hiker://empty',
      col_type: 'scroll_button',
      extra: { backgroundColor: on ? BRAND : IDLE, lineVisible: false }
    };
  }
  function labelChip(name){
    return {title:esc(name),url:'hiker://empty',col_type:'scroll_button',extra:{backgroundColor:'#EEF3F1',lineVisible:false}};
  }
  function br(d){ d.push({ col_type: 'blank_block' }); }
  function line(d){ d.push({ col_type: 'line_blank' }); }
  function empty(d, title, desc, url){
    d.push({ title: title, desc: desc || '', url: url || 'hiker://empty', col_type: 'text_center_1', extra: { lineVisible: false } });
  }
  function detailHeading(d,title){
    d.push({title:'▌ '+mask(title),url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}});
  }
  function section(d, title, url){
    d.push({ title: title, pic_url: RIGHT, img: RIGHT, url: url || 'hiker://empty', col_type: 'text_icon', extra: { lineVisible: false } });
  }

  function pageOffset(jumpKey, pageNo){
    if(!jumpKey) return pageNo;
    var o = parseInt(getMyVar(jumpKey, '') || '0', 10) || 0;
    return o > 1 ? (pageNo + o - 1) : pageNo;
  }
  function jumpLongClicks(jumpKey, resetHint){
    if(!jumpKey) return undefined;
    var cur = parseInt(getMyVar(jumpKey, '') || '0', 10) || 0;
    return [
      {
        title: '跳转到指定页' + (cur > 1 ? (' (当前起始:' + cur + ')') : ''),
        js: $.toString(function(jk){
          return $('页码 (1~500)', '输入目标页码').input(function(k){
            var n = parseInt(String(input || '').trim(), 10);
            if(!n || n < 1) return 'toast://请输入有效页码';
            putMyVar(k, String(n));
            refreshPage(true);
            return 'toast://已跳至第 ' + n + ' 页';
          }, jk);
        }, jumpKey)
      },
      {
        title: '重置回到第 1 页',
        js: $.toString(function(jk){
          putMyVar(jk, '');
          refreshPage(true);
          return 'toast://已恢复第 1 页';
        }, jumpKey)
      }
    ];
  }

  function movieCard(x, col, jumpKey){
    x = x || {};
    var id = normalizeVidKey(x.id);
    var number = mask(cleanNumber(x.number));
    var title = mask(x.title || number || '未命名');
    var pic = x.img || (x.cover_url ? img(x.cover_url) : '');
    var score = s(x.score || '');
    var meta = [];
    if(getItem('jdb3_feature_status_badge', '1') === '1'){
      if(isFav(id)) meta.push('❤收藏');
      else if(localHas('jdb3_history', id)) meta.push('◷浏览');
    }
    if(number) meta.push(number);
    if(score) meta.push('★' + score);
    if(x.has_cnsub) meta.push('中字');
    if(x.can_play) meta.push('可播');
    var layout = col || 'movie_3';
    if((layout === 'movie_1_left_pic' || layout === 'text_1') && x.release_date) meta.push(x.release_date);
    var lc = jumpLongClicks(jumpKey);
    return {
      title: layout === 'text_1' ? (title + (meta.length ? (' · ' + meta.join(' · ')) : '')) : title,
      desc: layout === 'text_1' ? '' : meta.join(' · '),
      pic_url: layout === 'text_1' ? '' : pic,
      img: layout === 'text_1' ? '' : pic,
      url: pageUrl('javdb3Detail', {}),
      col_type: layout,
      extra: {
        lineVisible: false,
        pageTitle: title,
        jdb3_id: id,
        jdb3_number: s(x.number || ''),
        jdb3_title: title,
        jdb3_img: pic,
        jdb3_href: s(x.href || ''),
        longClick: lc
      }
    };
  }

  function actorCard(d, a, rank, jumpKey){
    a = a || {};
    var title = mask(a.name || '未命名演员');
    var pic = a.avatar || localIcon('actor');
    if(a.id && /^https?:/.test(pic))putMyVar('jdb3_avatar_'+a.id,pic);
    d.push({
      title: (rank ? ('TOP ' + rank + ' · ') : '') + title,
      desc: a.meta || '',
      pic_url: pic,
      img: pic,
      url: pageUrl('javdb3Entity', {}),
      col_type: 'movie_3',
      extra: {
        lineVisible: false,
        jdb3_entity_type: 'actor',
        jdb3_entity_id: s(a.id || ''),
        jdb3_entity_href: s(a.href || ''),
        jdb3_entity_img: pic,
        pageTitle: title,
        longClick: jumpLongClicks(jumpKey)
      }
    });
  }

  /* JAVDB V3 Shared Playback Engine + 10-Source Built-in Fallback */
  function builtinPlayback(){
    var PS = [
      { id:'missav',   name:'MissAV',   icon:'https://missav.ai/assets/images/logo.png',               tpl:'https://missav.ai/dm18/cn/search/{code}' },
      { id:'123av',    name:'123AV',    icon:'https://123av.com/assets/123av/images/logo.png',         tpl:'https://123av.com/zh/search?keyword={code}' },
      { id:'jable',    name:'Jable',    icon:'https://jable.tv/favicon.ico',                           tpl:'https://jable.tv/videos/{code_lower}/' },
      { id:'netflav',  name:'Netflav',  icon:'https://netflav.com/favicon.ico',                        tpl:'https://netflav.com/search?type=title&keyword={code}' },
      { id:'supjav',   name:'SupJAV',   icon:'https://supjav.com/favicon.ico',                         tpl:'https://supjav.com/zh/?s={code}' },
      { id:'avtoday',  name:'AVToday',  icon:'https://avtoday.io/favicon.ico',                         tpl:'https://avtoday.io/search?s={code}' },
      { id:'tktube',   name:'TKTube',   icon:'https://tktube.com/favicon.ico',                         tpl:'https://tktube.com/zh/search/{code}/' },
      { id:'javguru',  name:'JavGuru',  icon:'https://jav.guru/favicon.ico',                           tpl:'https://jav.guru/?s={code}' },
      { id:'av01',     name:'AV01',     icon:'https://www.av01.tv/favicon.ico',                        tpl:'https://www.av01.tv/search/videos?search_query={code}' },
      { id:'javgg',    name:'JavGG',    icon:'https://javgg.net/favicon.ico',                          tpl:'https://javgg.net/?s={code}' }
    ];
    function fmt(tpl, code){
      var u = trim(code).toUpperCase(), l = u.toLowerCase();
      return tpl.replace(/\{code\}/g, encodeURIComponent(u)).replace(/\{code_lower\}/g, encodeURIComponent(l));
    }
    return {
      version: 'builtin',
      providers: function(){ return PS; },
      providerUrl: function(id, code){
        for(var i=0;i<PS.length;i++) if(PS[i].id === id) return 'x5://' + fmt(PS[i].tpl, code);
        return 'hiker://empty';
      },
      resolve: function(id, code){ return 'x5://' + fmt((PS.filter(function(p){ return p.id === id; })[0] || PS[0]).tpl, code); }
    };
  }
  var _playCache = null, _playSource = 'builtin';
  function loadSharedPlayback(force){
    if(_playCache && !force) return _playCache;
    try{
      var __s = '';
      if(typeof readFile === 'function'){
        try{ __s = s(readFile(SHARED_PB_PATH)); }catch(_rf){}
      }
      if(!trim(__s)) __s = (function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/shared/jav-playback/main.js");
      var __m = eval(__s);
      if(__m && typeof __m.providers === 'function'){
        _playSource = 'shared:' + s(__m.version || '');
        _playCache = __m;
        return _playCache;
      }
    }catch(e){}
    _playSource = 'builtin';
    _playCache = builtinPlayback();
    return _playCache;
  }

  /* 6-Action Cloud-Drive Magnet Menu (115 / 迅雷 / PikPak / 光鸭 Dynamic / 123云盘 / 复制磁链) */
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
            var em = encodeURIComponent(m);
            return 'hiker://page/' + best.path + '?rule=' + ruleName + '&page=fypage&realurl=' + em + '&url=' + em + '&add=' + em + '&magnet=' + em + '&input=' + em;
          }
          for(ri=0;ri<rules.length;ri++){
            raw = homeRule(rules[ri]);
            if(raw) return 'hiker://search?s=' + encodeURIComponent(m) + '&rule=' + rules[ri];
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

  function pushMagnetCard(d, m){
    var badges = [];
    if(m.sub) badges.push('字幕');
    if(m.is4k) badges.push('4K');
    else if(m.hd) badges.push('高清');
    if(m.size) badges.push(m.size);
    if(m.date) badges.push(m.date);
    d.push({
      title: (badges.length ? ('[' + badges.join(' · ') + '] ') : '') + mask(m.name || '磁力资源'),
      desc: m.meta || '点击复制 · 长按调起 115 / 迅雷 / PikPak / 光鸭 / 123云盘',
      col_type: 'text_1',
      url: 'copy://' + m.link,
      extra: { lineVisible: false, longClick: magnetLongClicks(m.link) }
    });
  }

  /* Custom Search Config (Preserves Stable 4.0.0 key: jdb3_custom_search) */
  function customSearchConfig(){
    var def = { mode: 'scroll_button', items: [] };
    try{
      var c = JSON.parse(getItem('jdb3_custom_search', '') || '');
      if(!c || typeof c !== 'object') return def;
      if(!Array.isArray(c.items)) c.items = [];
      var allow = ['scroll_button', 'flex_button', 'icon_small_4', 'icon_round_small_4'];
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
        title: '自定义搜索 · ' + q,
        pic_url: RIGHT,
        img: RIGHT,
        col_type: 'text_icon',
        url: pageUrl('javdb3CustomSearchSettings', {}),
        extra: { lineVisible: false }
      });
    }
    for(var i=0;i<cfg.items.length;i++){
      var x = cfg.items[i];
      var u = 'hiker://search?s=' + encodeURIComponent(q) + (x.rule ? ('&rule=' + x.rule) : '');
      var row = { title: x.title, url: u, col_type: cfg.mode, extra: { lineVisible: false } };
      if(x.pic){ row.pic_url = x.pic; row.img = x.pic; }
      else if(cfg.mode.indexOf('icon_') === 0){ row.pic_url = localIcon('search'); row.img = localIcon('search'); }
      d.push(row);
    }
  }

  /* ============================================================================
   * PAGES (25 Clean Pure-Web Routes with Stable 4.0.0 Visual Layout)
   * ============================================================================ */
  function home(){
    setPageTitle('JavDB v3');
    var d = [], page = currentPage(), mode = getMyVar('jdb3_home_web_mode', 'latest'), jumpKey = 'jdb3_jump_home';
    var curP = pageOffset(jumpKey, page), i, x;
    if(page === 1){
      var qs = [
        ['筛选', 'filter',   pageUrl('javdb3Filters', {})],
        ['排行', 'rank',     pageUrl('javdb3RankHub', {})],
        ['演员', 'actor',    pageUrl('javdb3ActorHub', {})],
        ['收藏', 'favorite', pageUrl('javdb3LibraryHub', {})],
        ['更多', 'more',     pageUrl('javdb3MoreHub', {})]
      ];
      for(i=0;i<qs.length;i++){
        x = qs[i];
        d.push({ title: x[0], pic_url: localIcon(x[1]), img: localIcon(x[1]), url: x[2], col_type: 'icon_5', extra: { lineVisible: false } });
      }
      d.push({
        title: '🔍  搜索影片、番号、演员或系列',
        desc: '',
        url: pageUrl('javdb3SearchHub', {}),
        col_type: 'text_center_1',
        extra: { backgroundColor: SEARCH_BG, lineVisible: false }
      });
      var modes = [
        ['最新', 'latest'],
        ['热播', 'playback'],
        ['可播放', 'playable'],
        ['中字可播', 'cnsub_playable'],
        ['磁链更新', 'magnet_update'],
        ['中字', 'cnsub'],
        ['有码', 'censored'],
        ['无码', 'uncensored'],
        ['欧美', 'western'],
        ['FC2', 'fc2'],
        ['动漫', 'anime'],
        ['手气不错', 'lucky']
      ];
      for(i=0;i<modes.length;i++){
        x = modes[i];
        d.push(tab(x[0], mode === x[1], $('#noLoading#').lazyRule(function(v, jk){
          putMyVar('jdb3_home_web_mode', v);
          putMyVar(jk, '');
          refreshPage(false);
          return 'hiker://empty';
        }, x[1], jumpKey)));
      }
      br(d);
    }

    var pathMap = {
      latest: '/?vft=0',
      playback: '/rankings/playback',
      playable: '/?vft=4&vst=3',
      cnsub_playable: '/?vft=5&vst=3',
      magnet_update: '/?vft=1&vst=2',
      cnsub: '/?vft=2',
      censored: '/censored',
      uncensored: '/uncensored',
      western: '/western',
      fc2: '/fc2',
      anime: '/anime',
      lucky: '/lucky'
    };
    var labelMap = {
      latest: '最新发布',
      playback: '热播排行',
      playable: '可播放影片',
      cnsub_playable: '中字可播放',
      magnet_update: '磁链更新',
      cnsub: '中字影片',
      censored: '有码新作',
      uncensored: '无码新作',
      western: '欧美新作',
      fc2: 'FC2 专区',
      anime: '动漫专区',
      lucky: '手气不错'
    };
    var reqPath = pathMap[mode] || '/?vft=0';
    var res = fetchWeb(reqPath, curP);
    if(!res.ok){
      if(page === 1) pushGateCard(d, res, res.url);
      setResult(d);
      return;
    }
    var list = parseMovies(res.html, res.url), layout = coverLayout('home', 'movie_3');
    if(page === 1){
      section(d, (labelMap[mode] || '最新发布') + (curP > 1 ? (' · 第 ' + curP + ' 页') : ''), pageUrl('javdb3Filters', {}));
    }
    for(i=0;i<list.length;i++) d.push(movieCard(list[i], layout, jumpKey));
    if(!list.length && page === 1) empty(d, '暂无内容', '切换上方分类或稍后再试');
    setResult(d);
  }

  function filters(){
    setPageTitle('筛选');
    var d = [], page = currentPage(), jumpKey = 'jdb3_jump_filter', curP = pageOffset(jumpKey, page);
    var ch = getMyVar('jdb3_web_flt_ch', 'censored');
    var vft = getMyVar('jdb3_web_flt_vft', '0');
    var vst = getMyVar('jdb3_web_flt_vst', '0');
    var tagHref = getMyVar('jdb3_web_flt_tag_href', '');
    var i, x;

    if(page === 1){
      var chs = [['有码', 'censored'], ['无码', 'uncensored'], ['欧美', 'western'], ['FC2', 'fc2'], ['动漫', 'anime']];
      for(i=0;i<chs.length;i++){
        x = chs[i];
        d.push(tab(x[0], ch === x[1], $('#noLoading#').lazyRule(function(v, jk){
          putMyVar('jdb3_web_flt_ch', v);
          putMyVar('jdb3_web_flt_tag_href', '');
          putMyVar(jk, '');
          refreshPage(false);
          return 'hiker://empty';
        }, x[1], jumpKey)));
      }
      br(d);

      d.push(labelChip('资源'));
      var vfts = [['全部', '0'], ['可下载', '1'], ['含字幕', '2'], ['含短评', '3'], ['可播放', '4'], ['中字可播', '5'], ['LTX破解', '7']];
      for(i=0;i<vfts.length;i++){
        x = vfts[i];
        d.push(tab(x[0], vft === x[1] && !tagHref, $('#noLoading#').lazyRule(function(v, jk){
          putMyVar('jdb3_web_flt_vft', v);
          putMyVar('jdb3_web_flt_tag_href', '');
          putMyVar(jk, '');
          refreshPage(false);
          return 'hiker://empty';
        }, x[1], jumpKey)));
      }
      br(d);

      d.push(labelChip('排序'));
      var vsts = [['发布日期', '1'], ['磁链更新', '2'], ['可播优先', '3'], ['默认', '0']];
      for(i=0;i<vsts.length;i++){
        x = vsts[i];
        d.push(tab(x[0], vst === x[1] && !tagHref, $('#noLoading#').lazyRule(function(v, jk){
          putMyVar('jdb3_web_flt_vst', v);
          putMyVar('jdb3_web_flt_tag_href', '');
          putMyVar(jk, '');
          refreshPage(false);
          return 'hiker://empty';
        }, x[1], jumpKey)));
      }
      br(d);

      /* Optional live multi-tag matrix from /tags (works when logged in) */
      var baseTagPath = ch === 'censored' ? '/tags' : ('/tags/' + ch);
      if(tagHref && tagHref.indexOf('/tags') >= 0){
        tagHref = normalizeTagHref(tagHref, baseTagPath);
      }else{
        tagHref = '';
      }
      var tagPath = tagHref ? tagHref : baseTagPath;
      if(hasAuthCookie()){
        var tr = fetchWeb(tagPath, 1);
        if(tr.ok){
          var liveGroups = parseTagGroups(tr.html, tr.url), gi, ti;
          var cacheKey = 'jdb3_flt_tag_cache_' + ch;
          var curTagMap = parseTagQuery(tagHref || tr.url);
          var hasTagQuery = Object.keys(curTagMap).length > 0;
          var cachedGroups = [];
          try{
            var rawCache = getMyVar(cacheKey, '');
            if(rawCache) cachedGroups = JSON.parse(rawCache);
            if(!(cachedGroups instanceof Array)) cachedGroups = [];
          }catch(e){ cachedGroups = []; }
          if(!hasTagQuery && liveGroups.length){
            putMyVar(cacheKey, JSON.stringify(liveGroups.map(function(g){
              return {
                group: g.group,
                items: g.items.map(function(x){ return { name: x.name, href: x.href, paramKey: x.paramKey || '', paramVal: x.paramVal || '' }; })
              };
            })));
          }
          var groups = hasTagQuery ? mergeTagGroups(cachedGroups, liveGroups, curTagMap, baseTagPath) : mergeTagGroups(liveGroups, liveGroups, {}, baseTagPath);
          if(hasTagQuery && groups.selectedItems && groups.selectedItems.length){
            d.push(labelChip('已选'));
            for(ti=0; ti<groups.selectedItems.length; ti++){
              var selIt = groups.selectedItems[ti];
              d.push(tab(selIt.name, true, $('#noLoading#').lazyRule(function(u, jk){
                putMyVar('jdb3_web_flt_tag_href', u);
                putMyVar(jk, '');
                refreshPage(false);
                return 'hiker://empty';
              }, selIt.nextHref || '', jumpKey)));
            }
            d.push(tab('清除全部', false, $('#noLoading#').lazyRule(function(jk){
              putMyVar('jdb3_web_flt_tag_href', '');
              putMyVar(jk, '');
              refreshPage(false);
              return 'hiker://empty';
            }, jumpKey)));
            br(d);
          }
          for(gi=0;gi<groups.length;gi++){
            var grp = groups[gi];
            d.push(labelChip(grp.group));
            for(ti=0;ti<grp.items.length;ti++){
              var it = grp.items[ti];
              var nextTagUrl = typeof it.nextHref === 'string' ? it.nextHref : normalizeTagHref(it.href, baseTagPath);
              d.push(tab(it.name, !!it.active, $('#noLoading#').lazyRule(function(u, jk){
                putMyVar('jdb3_web_flt_tag_href', u);
                putMyVar(jk, '');
                refreshPage(false);
                return 'hiker://empty';
              }, nextTagUrl, jumpKey)));
            }
            br(d);
          }
        }
      }else{
        d.push({
          title: '多维标签矩阵（主题 / 角色 / 服装）登录后解锁 · 点击登录',
          url: webViewChallengeRule('login'),
          col_type: 'text_center_1',
          extra: { backgroundColor: SEARCH_BG, lineVisible: false }
        });
      }
    }

    var effVst = (vst === '0' && (vft === '4' || vft === '5' || vft === '7')) ? '3' : vst;
    var targetPath = tagHref ? tagHref : ('/' + ch + '?vft=' + vft + (effVst !== '0' ? ('&vst=' + effVst) : ''));
    var res = tagHref && tr && curP===1 && tagPath===targetPath ? tr : fetchWeb(targetPath, curP);
    if(!res.ok){
      if(page === 1) pushGateCard(d, res, res.url);
      setResult(d);
      return;
    }
    var list = parseMovies(res.html, res.url), layout = coverLayout('category', 'movie_3');
    for(i=0;i<list.length;i++) d.push(movieCard(list[i], layout, jumpKey));
    if(!list.length && page === 1) empty(d, '没有找到影片', '换一组条件试试');
    setResult(d);
  }

  function rankHub(){
    setPageTitle('排行');
    var d = [], page = currentPage(), jumpKey = 'jdb3_jump_rank', curP = pageOffset(jumpKey, page);
    var type = getMyVar('jdb3_web_rank_type', 'censored'), period = getMyVar('jdb3_web_rank_period', 'daily'), actorType = getMyVar('jdb3_web_rank_act', 'censored'), i, x;
    if(page === 1){
      var types = [
        ['有码', 'censored'],
        ['无码', 'uncensored'],
        ['欧美', 'western'],
        ['FC2', 'fc2'],
        ['热播', 'playback'],
        ['TOP250', 'top'],
        ['求LTX破解', 'crack_requests'],
        ['FANZA成人奖', 'fanza_award'],
        ['演员榜', 'actors']
      ];
      for(i=0;i<types.length;i++){
        x = types[i];
        d.push(tab(x[0], type === x[1], $('#noLoading#').lazyRule(function(v, jk){
          putMyVar('jdb3_web_rank_type', v); putMyVar(jk, ''); refreshPage(false); return 'hiker://empty';
        }, x[1], jumpKey)));
      }
      br(d);
      if(type === 'actors'){
        var ats = [['有码', 'censored'], ['无码', 'uncensored'], ['欧美', 'western']];
        for(i=0;i<ats.length;i++){
          x = ats[i];
          d.push(tab(x[0], actorType === x[1], $('#noLoading#').lazyRule(function(v){
            putMyVar('jdb3_web_rank_act', v); refreshPage(false); return 'hiker://empty';
          }, x[1])));
        }
        br(d);
      }else if(type !== 'top' && type !== 'crack_requests' && type !== 'fanza_award'){
        var ps = [['日榜', 'daily'], ['周榜', 'weekly'], ['月榜', 'monthly']];
        for(i=0;i<ps.length;i++){
          x = ps[i];
          d.push(tab(x[0], period === x[1], $('#noLoading#').lazyRule(function(v, jk){
            putMyVar('jdb3_web_rank_period', v); putMyVar(jk, ''); refreshPage(false); return 'hiker://empty';
          }, x[1], jumpKey)));
        }
        br(d);
      }
    }

    var reqPath = '';
    if(type === 'actors') reqPath = '/rankings/actors?p=monthly&t=' + actorType;
    else if(type === 'playback') reqPath = '/rankings/playback?p=' + period;
    else if(type === 'top') reqPath = '/rankings/top';
    else if(type === 'crack_requests') reqPath = '/rankings/crack_requests';
    else if(type === 'fanza_award') reqPath = '/rankings/fanza_award';
    else reqPath = '/rankings/movies?p=' + period + '&t=' + type;

    if(type === 'actors' && page > 1){ setResult(d); return; }
    var res = fetchWeb(reqPath, curP);
    if(!res.ok){
      if(page === 1) pushGateCard(d, res, res.url);
      setResult(d);
      return;
    }
    if(type === 'actors'){
      var al = parseActors(res.html, res.url);
      for(i=0;i<al.length;i++) actorCard(d, al[i], i < 20 ? (i + 1) : 0);
      if(!al.length && page === 1) empty(d, '暂无演员榜单数据', '');
      setResult(d);
      return;
    }
    var list = parseMovies(res.html, res.url);
    for(i=0;i<list.length;i++){
      var card = movieCard(list[i], 'movie_2', jumpKey);
      if(curP === 1 && page === 1) card.title = 'TOP ' + (i + 1) + ' · ' + card.title;
      d.push(card);
    }
    if(!list.length && page === 1) empty(d, '当前榜单暂无数据', '若为无码或加密榜单，可尝试网页登录后刷新');
    setResult(d);
  }

  function actorHub(){
    setPageTitle('演员');
    var d = [], page = currentPage(), jumpKey = 'jdb3_jump_actors', curP = pageOffset(jumpKey, page);
    var kind = getMyVar('jdb3_web_act_kind', 'recommend');
    var age = getMyVar('jdb3_web_act_age', '19%2C65');
    var height = getMyVar('jdb3_web_act_height', '130%2C185');
    var cup = getMyVar('jdb3_web_act_cup', '0%2C15');
    var i, x;

    if(page === 1){
      var tabs = [['推荐', 'recommend'], ['有码', 'censored'], ['无码', 'uncensored'], ['欧美', 'western']];
      for(i=0;i<tabs.length;i++){
        x = tabs[i];
        d.push(tab(x[0], kind === x[1], $('#noLoading#').lazyRule(function(v, jk){
          putMyVar('jdb3_web_act_kind', v); putMyVar(jk, ''); refreshPage(false); return 'hiker://empty';
        }, x[1], jumpKey)));
      }
      br(d);
      if(kind === 'censored'){
        d.push(labelChip('年龄'));
        [['全部','19%2C65'],['19-30','19%2C30'],['31-40','31%2C40'],['41-50','41%2C50'],['50+','50%2C65']].forEach(function(it){
          d.push(tab(it[0], age === it[1], $('#noLoading#').lazyRule(function(v, jk){ putMyVar('jdb3_web_act_age', v); putMyVar(jk, ''); refreshPage(false); return 'hiker://empty'; }, it[1], jumpKey)));
        });
        br(d);
        d.push(labelChip('身高'));
        [['全部','130%2C185'],['147-153','147%2C153'],['154-159','154%2C159'],['160-165','160%2C165'],['166-170','166%2C170'],['171+','171%2C185']].forEach(function(it){
          d.push(tab(it[0], height === it[1], $('#noLoading#').lazyRule(function(v, jk){ putMyVar('jdb3_web_act_height', v); putMyVar(jk, ''); refreshPage(false); return 'hiker://empty'; }, it[1], jumpKey)));
        });
        br(d);
        d.push(labelChip('罩杯'));
        [['全部','0%2C15'],['A','0%2C1'],['BC','1%2C3'],['D','3%2C4'],['EF','4%2C6'],['GH+','6%2C15']].forEach(function(it){
          d.push(tab(it[0], cup === it[1], $('#noLoading#').lazyRule(function(v, jk){ putMyVar('jdb3_web_act_cup', v); putMyVar(jk, ''); refreshPage(false); return 'hiker://empty'; }, it[1], jumpKey)));
        });
        br(d);
      }
    }

    var reqPath = '/actors';
    if(kind === 'censored'){
      if(age !== '19%2C65' || height !== '130%2C185' || cup !== '0%2C15'){
        reqPath = '/actors/censored?t=filter&age=' + age + '&height=' + height + '&cup=' + cup + '&bust=70%2C120&waist=50%2C90&hips=70%2C120';
      }else{
        reqPath = '/actors/censored';
      }
    }else if(kind === 'uncensored') reqPath = '/actors/uncensored';
    else if(kind === 'western') reqPath = '/actors/western';

    var res = fetchWeb(reqPath, curP);
    if(!res.ok){
      if(page === 1) pushGateCard(d, res, res.url);
      setResult(d);
      return;
    }
    var list = parseActors(res.html, res.url);
    for(i=0;i<list.length;i++) actorCard(d, list[i], 0, jumpKey);
    if(!list.length && page === 1) empty(d, '暂无演员数据', '请调整筛选条件后重试');
    setResult(d);
  }

  function libraryHub(){
    setPageTitle('收藏');
    var d = [], mode = getMyVar('jdb3_lib46_mode', 'movies'), i, x;
    var tabs = [['影片', 'movies'], ['演员', 'actors'], ['历史', 'history'], ['网页账号', 'account']];
    for(i=0;i<tabs.length;i++){
      x = tabs[i];
      d.push(tab(x[0], mode === x[1], $('#noLoading#').lazyRule(function(v){
        putMyVar('jdb3_lib46_mode', v); putMyVar('jdb3_lib_manage', ''); refreshPage(false); return 'hiker://empty';
      }, x[1])));
    }
    br(d);

    if(mode === 'account'){
      if(!hasAuthCookie()){
        d.push({ title: '登录 JavDB 网页账号', desc: '同步想看、看过、账号收藏、清单，并解锁无码 / FC2 / 标签', pic_url: localIcon('logo'), img: localIcon('logo'), url: webViewChallengeRule('login'), col_type: 'avatar', extra: { lineVisible: false } });
      }else{
        d.push({ title: '账号中心', pic_url: RIGHT, img: RIGHT, url: pageUrl('javdb3Account', {}), col_type: 'text_icon', extra: { lineVisible: false } });
        d.push({ title: '想看 / 看过', pic_url: RIGHT, img: RIGHT, url: pageUrl('javdb3ReviewMovies', {}), col_type: 'text_icon', extra: { lineVisible: false } });
        d.push({ title: '账号收藏', pic_url: RIGHT, img: RIGHT, url: pageUrl('javdb3Collected', {}), col_type: 'text_icon', extra: { lineVisible: false } });
        d.push({ title: '我的清单', pic_url: RIGHT, img: RIGHT, url: pageUrl('javdb3Lists', {}), col_type: 'text_icon', extra: { lineVisible: false } });
      }
      setResult(d);
      return;
    }

    var key = mode === 'movies' ? 'jdb3_favs' : mode === 'actors' ? 'jdb3_actor_favs' : 'jdb3_history';
    var arr = localArray(key);
    var managing = getMyVar('jdb3_lib_manage', '') === '1';
    if(arr.length){
      d.push({
        title: managing ? '完成管理' : ('管理 / 清空 (' + arr.length + ' 项)'),
        col_type: 'text_center_1',
        url: $('#noLoading#').lazyRule(function(cur){ putMyVar('jdb3_lib_manage', cur ? '' : '1'); refreshPage(false); return 'hiker://empty'; }, managing),
        extra: { backgroundColor: SEARCH_BG, lineVisible: false }
      });
      if(managing){
        d.push({
          title: '全部清空当前列表',
          col_type: 'text_center_1',
          url: $('确定清空全部 ' + arr.length + ' 条记录？').confirm(function(k){
            setItem(k, '[]');
            putMyVar('jdb3_lib_manage', '');
            refreshPage(false);
            return 'toast://已清空';
          }, key),
          extra: { backgroundColor: '#FEE2E2', lineVisible: false }
        });
      }
    }

    if(mode === 'actors'){
      for(i=0;i<arr.length;i++){
        x = arr[i] || {};
        actorCard(d, { id: x.id || x.actor_id, name: x.name || x.title, avatar: x.img || x.avatar || x.avatar_url, href: x.href || ('/actors/' + s(x.id || x.actor_id)) }, 0);
      }
    }else{
      var layout = coverLayout('library', 'movie_3');
      for(i=0;i<arr.length;i++){
        x = arr[i] || {};
        d.push(movieCard({ id: x.id || x.movie_id, number: x.number || x.code, title: x.title || x.name, img: x.img || x.cover || x.cover_url, release_date: x.date || x.release_date }, layout));
      }
    }
    if(!arr.length) empty(d, mode === 'movies' ? '暂无影片收藏' : mode === 'actors' ? '暂无演员收藏' : '暂无浏览历史', '');
    setResult(d);
  }

  function searchHub(){
    setPageTitle('搜索');
    var d = [], h = localArray('jdb3_search_history'), i, q, opts = [];
    d.push({
      title: '搜索',
      desc: '输入番号 / 片名 / 演员 / 系列',
      url: $.toString(function(){
        var kw = String(input || '').trim();
        if(!kw) return 'toast://请输入搜索内容';
        var arr = [];
        try{ arr = JSON.parse(getItem('jdb3_search_history', '[]') || '[]'); if(!(arr instanceof Array)) arr = []; }catch(e){ arr = []; }
        var n = [kw], j;
        for(j=0;j<arr.length && n.length<12;j++) if(String(arr[j]) !== kw) n.push(String(arr[j]));
        setItem('jdb3_search_history', JSON.stringify(n));
        return 'hiker://page/javdb3Search?page=fypage&rule=&simple=true&word=' + encodeURIComponent(kw);
      }),
      col_type: 'input',
      extra: { backgroundColor: SEARCH_BG, lineVisible: false }
    });
    if(h.length){
      section(d, '最近搜索', 'hiker://empty');
      var seenQ = {};
      for(i=0;i<h.length && i<12;i++){
        q = decodeQueryVal(h[i]);
        if(!q || seenQ[q]) continue;
        seenQ[q] = 1;
        d.push({ title: q, url: pageUrl('javdb3Search', { word: q }), col_type: 'flex_button', extra: { word: q, backgroundColor: IDLE, lineVisible: false } });
        opts.push('删除 · ' + q);
      }
      br(d);
      opts.push('清空全部');
      d.push({
        title: '管理搜索记录',
        desc: '删除单条或清空全部',
        pic_url: RIGHT,
        img: RIGHT,
        url: $(opts, 1, '管理搜索记录').select(function(){
          var v = String(input || '');
          if(v === '清空全部'){ setItem('jdb3_search_history', '[]'); refreshPage(false); return 'toast://已清空'; }
          if(v.indexOf('删除 · ') === 0){
            var target = v.slice(5), arr = [];
            try{ arr = JSON.parse(getItem('jdb3_search_history', '[]') || '[]'); }catch(e){}
            setItem('jdb3_search_history', JSON.stringify(arr.filter(function(x){ return String(x) !== target; })));
            refreshPage(false);
            return 'toast://已删除';
          }
          return 'hiker://empty';
        }),
        col_type: 'text_icon',
        extra: { lineVisible: false }
      });
      line(d);
    }
    section(d, '资料查找', 'hiker://empty');
    d.push({ title: '演员', pic_url: RIGHT, img: RIGHT, url: pageUrl('javdb3ActorHub', {}), col_type: 'text_icon', extra: { lineVisible: false } });
    d.push({ title: '系列', pic_url: RIGHT, img: RIGHT, url: pageUrl('javdb3EntityHub', { jdb3_hub_kind: 'series', pageTitle: '系列' }), col_type: 'text_icon', extra: { lineVisible: false, jdb3_hub_kind: 'series', pageTitle: '系列' } });
    d.push({ title: '片商', pic_url: RIGHT, img: RIGHT, url: pageUrl('javdb3EntityHub', { jdb3_hub_kind: 'makers', pageTitle: '片商' }), col_type: 'text_icon', extra: { lineVisible: false, jdb3_hub_kind: 'makers', pageTitle: '片商' } });
    d.push({ title: '导演', pic_url: RIGHT, img: RIGHT, url: pageUrl('javdb3EntityHub', { jdb3_hub_kind: 'directors', pageTitle: '导演' }), col_type: 'text_icon', extra: { lineVisible: false, jdb3_hub_kind: 'directors', pageTitle: '导演' } });
    setResult(d);
  }

  function search(){
    var d = [], page = currentPage(), jumpKey = 'jdb3_jump_search', curP = pageOffset(jumpKey, page);
    var kw = decodeQueryVal(param('word', param('q', param('kw', ''))));
    if(!kw){
      setPageTitle('搜索');
      d.push({
        title: '搜索',
        desc: '输入番号 / 片名 / 演员 / 片商 / 系列',
        url: $.toString(function(){
          var v = String(input || '').trim();
          if(!v) return 'toast://请输入搜索内容';
          putMyVar('jdb3_jump_search', '');
          return 'hiker://page/javdb3Search?page=fypage&rule=&simple=true&word=' + encodeURIComponent(v);
        }),
        col_type: 'input',
        extra: { backgroundColor: SEARCH_BG, lineVisible: false }
      });
      empty(d, '请输入搜索关键词', '支持番号、标题、演员、片商或系列');
      setResult(d);
      return;
    }
    setPageTitle('搜索 · ' + mask(kw));
    var fMode = getMyVar('jdb3_web_search_f', 'all');
    if(page === 1){
      saveSearchHistory(kw);
      d.push({
        title: '搜索',
        desc: '输入番号 / 片名 / 演员 / 片商 / 系列',
        url: $.toString(function(){
          var v = String(input || '').trim();
          if(!v) return 'toast://请输入搜索内容';
          var arr = [];
          try{ arr = JSON.parse(getItem('jdb3_search_history', '[]') || '[]'); if(!(arr instanceof Array)) arr = []; }catch(e){ arr = []; }
          var n = [v], j;
          for(j=0;j<arr.length && n.length<12;j++) if(String(arr[j]) !== v) n.push(String(arr[j]));
          setItem('jdb3_search_history', JSON.stringify(n));
          putMyVar('jdb3_jump_search', '');
          return 'hiker://page/javdb3Search?page=fypage&rule=&simple=true&word=' + encodeURIComponent(v);
        }),
        col_type: 'input',
        extra: { defaultValue: kw, backgroundColor: SEARCH_BG, lineVisible: false }
      });
      var fTabs = [['影片', 'all'], ['演员', 'actor'], ['可播', 'playable'], ['中字', 'cnsub'], ['磁链', 'download'], ['片商', 'maker'], ['系列', 'series'], ['导演', 'director'], ['清单', 'list']];
      for(var ti=0;ti<fTabs.length;ti++){
        var ft = fTabs[ti];
        d.push(tab(ft[0], fMode === ft[1], $('#noLoading#').lazyRule(function(v, jk){
          putMyVar('jdb3_web_search_f', v); putMyVar(jk, ''); refreshPage(false); return 'hiker://empty';
        }, ft[1], jumpKey)));
      }
      br(d);
      customSearchSection(d, kw, { showHeader: true });
    }

    var reqPath = '/search?f=' + encodeURIComponent(fMode) + '&q=' + encodeURIComponent(kw).replace(/[!'()*]/g, function(c){ return '%' + c.charCodeAt(0).toString(16).toUpperCase(); });
    var res = fetchWeb(reqPath, curP);
    if(!res.ok){
      if(page === 1) pushGateCard(d, res, res.url);
      setResult(d);
      return;
    }

    var pageSuffix = curP > 1 ? (' · 第 ' + curP + ' 页') : '';
    var entityMap = {
      maker: { kind: 'makers', etype: 'maker', label: '片商' },
      series: { kind: 'series', etype: 'series', label: '系列' },
      director: { kind: 'directors', etype: 'director', label: '导演' },
      list: { kind: 'lists', etype: 'list', label: '清单' }
    };
    if(fMode === 'actor'){
      var actors = parseActors(res.html, res.url);
      if(page === 1) section(d, '演员 (' + actors.length + ')' + pageSuffix, 'hiker://empty');
      for(var ai=0;ai<actors.length;ai++) actorCard(d, actors[ai], 0, jumpKey);
      if(!actors.length && page === 1){
        empty(d, '未找到相关演员', '可切换「全部影片」继续搜索');
        d.push({
          title: '切换搜索「全部影片」',
          col_type: 'text_center_1',
          url: $('#noLoading#').lazyRule(function(jk){ putMyVar('jdb3_web_search_f', 'all'); putMyVar(jk, ''); refreshPage(false); return 'hiker://empty'; }, jumpKey),
          extra: { backgroundColor: SEARCH_BG, lineVisible: false }
        });
      }
    }else if(Object.prototype.hasOwnProperty.call(entityMap, fMode)){
      var em = entityMap[fMode];
      var ents = parseEntities(res.html, res.url, em.kind);
      if(page === 1) section(d, em.label + ' (' + ents.length + ')' + pageSuffix, 'hiker://empty');
      for(var li=0;li<ents.length;li++){
        var ls = ents[li];
        d.push({
          title: mask(ls.name),
          desc: ls.count || ls.titleAttr || '',
          pic_url: RIGHT,
          img: RIGHT,
          col_type: 'text_icon',
          url: pageUrl('javdb3Entity', {}),
          extra: { lineVisible: false, jdb3_entity_type: em.etype, jdb3_entity_href: ls.href, pageTitle: mask(ls.name) }
        });
      }
      if(!ents.length && page === 1){
        empty(d, '未找到相关' + em.label, '可切换「全部影片」继续搜索');
        d.push({
          title: '切换搜索「全部影片」',
          col_type: 'text_center_1',
          url: $('#noLoading#').lazyRule(function(jk){ putMyVar('jdb3_web_search_f', 'all'); putMyVar(jk, ''); refreshPage(false); return 'hiker://empty'; }, jumpKey),
          extra: { backgroundColor: SEARCH_BG, lineVisible: false }
        });
      }
    }else{
      var list = parseMovies(res.html, res.url), layout = coverLayout('search', 'movie_2');
      if(page === 1) section(d, '影片 (' + list.length + ')' + pageSuffix, 'hiker://empty');
      for(var vi=0;vi<list.length;vi++) d.push(movieCard(list[vi], layout, jumpKey));
      if(!list.length && page === 1){
        empty(d, '没有找到相关影片', '可尝试切换「演员」或自定义搜索');
        d.push({
          title: '切换搜索「演员」',
          col_type: 'text_center_1',
          url: $('#noLoading#').lazyRule(function(jk){ putMyVar('jdb3_web_search_f', 'actor'); putMyVar(jk, ''); refreshPage(false); return 'hiker://empty'; }, jumpKey),
          extra: { backgroundColor: SEARCH_BG, lineVisible: false }
        });
      }
    }
    setResult(d);
  }

  function detail(){
    var d = [], id = normalizeVidKey(param('jdb3_id', ''));
    var rawHref = safeDecode(param('jdb3_href', ''));
    var hintNum = cleanNumber(param('jdb3_number', ''));
    var url = rawHref ? absUrl(rawHref) : (id ? (webHost() + '/v/' + encodeURIComponent(id)) : '');
    if(!url){
      setPageTitle('详情');
      empty(d, '缺少影片地址', '请从列表重新进入');
      setResult(d);
      return;
    }

    var res = fetchWeb(url, 1);
    if(!res.ok){
      setPageTitle(hintNum || '详情');
      pushGateCard(d, res, url);
      if(hintNum) customSearchSection(d, hintNum, { showHeader: true });
      setResult(d);
      return;
    }

    var x = parseDetail(res.html, res.url);
    var vidId = x.id || id;
    var number = cleanNumber(x.number || hintNum);
    var title = mask(x.title || number || '影片详情');
    var pic = x.img || safeDecode(param('jdb3_img', ''));
    setPageTitle(number || title);
    saveLocal('jdb3_history', { id: vidId, title: title, number: number, img: pic, date: x.date }, 120);

    var meta = [];
    if(number) meta.push(number);
    if(x.date) meta.push(x.date);
    if(x.duration) meta.push(x.duration);
    if(x.score) meta.push('★ ' + x.score);
    if(x.magnets.length) meta.push('磁链 ' + x.magnets.length);

    d.push({
      title: title,
      desc: meta.join(' · '),
      pic_url: pic || localIcon('logo'),
      img: pic || localIcon('logo'),
      url: pic ? ('pics://' + pic.replace(/@Referer=.*$/, '')) : 'hiker://empty',
      col_type: 'movie_1_left_pic',
      extra: {
        lineVisible: false,
        longClick: [
          { title: '打开原网页', js: $.toString(function(u){ return 'web://' + u; }, res.url) },
          { title: '复制标题', js: $.toString(function(t){ return 'copy://' + t; }, title) },
          { title: '百度翻译标题', js: $.toString(function(t){ return 'x5://https://fanyi.baidu.com/#jp/zh/' + encodeURIComponent(t); }, title) },
          { title: 'DeepL 翻译标题', js: $.toString(function(t){ return 'x5://https://www.deepl.com/zh/translator-mobile#ja/zh/' + encodeURIComponent(t); }, title) },
          { title: '谷歌翻译标题', js: $.toString(function(t){ return 'x5://https://translate.google.com/?hl=zh-CN&sl=ja&tl=zh-CN&text=' + encodeURIComponent(t); }, title) }
        ]
      }
    });

    /* Stable 4.0.0 Quick Actions */
    detailHeading(d,'快捷操作');
    var localObj = { id: vidId, title: title, number: number, img: pic, date: x.date };
    d.push({
      title: isFav(vidId) ? '❤ 已收藏' : '♡ 收藏影片',
      url: $('#noLoading#').lazyRule(function(o){
        var on = $.require('javdb3').toggleFav(o);
        refreshPage(false);
        return 'toast://' + (on ? '已加入本地影片收藏' : '已取消本地影片收藏');
      }, localObj),
      col_type: 'text_3',
      extra: { lineVisible: false }
    });
    d.push({ title: '复制番号', url: number ? ('copy://' + number) : 'toast://暂无番号', col_type: 'text_3', extra: { lineVisible: false } });
    d.push({ title: '原网页', url: res.url, col_type: 'text_3', extra: { lineVisible: false } });
    d.push({
      title: '▶ 更多播放',
      url: number ? pageUrl('javdb3ExternalPlay', {}) : 'toast://暂无番号',
      col_type: 'text_3',
      extra: { lineVisible: false, jdb3_id: vidId, jdb3_number: number, jdb3_preview: x.previewVideo, jdb3_href: res.url, pageTitle: '更多播放 · ' + number }
    });
    d.push({
      title: '🧲 磁链',
      url: pageUrl('javdb3Magnets', {}),
      col_type: 'text_3',
      extra: { jdb3_id: vidId, jdb3_number: number, jdb3_href: res.url, pageTitle: '磁链 · ' + number }
    });
    var reviewPage=pageUrl('javdb3Reviews',{jdb3_href:res.url,jdb3_id:vidId});
    d.push({
      title: '💬 评论',
      url: reviewPage,
      col_type: 'text_3',
      extra: { lineVisible: false, jdb3_id: vidId, jdb3_href: res.url, pageTitle: '评论 · ' + number }
    });
    d.push({
      title: '🖼 预览图',
      url: x.samples.length ? pageUrl('javdb3Preview', {}) : 'toast://暂无预览图',
      col_type: 'text_3',
      extra: { jdb3_id: vidId, jdb3_href: res.url, pageTitle: '预览图 · ' + number }
    });
    if(x.previewVideo){
      d.push({ title: '▶ 预览视频', url: x.previewVideo + '#isVideo=true#', col_type: 'text_3', extra: { lineVisible: false } });
    }

    customSearchSection(d, number || title, { showHeader: true });

    /* Movie Information & Entities */
    var infoLines = [];
    if(number) infoLines.push('番号：' + number);
    if(x.date) infoLines.push('发行日期：' + x.date);
    if(x.duration) infoLines.push('时长：' + x.duration);
    if(x.score) infoLines.push('评分：★ ' + x.score);
    infoLines.push('磁链：' + x.magnets.length + ' 条');
    if(infoLines.length){
      detailHeading(d,'影片信息');
      d.push({ title: infoLines.join('\n'), url: 'hiker://empty', col_type: 'long_text', extra: { lineVisible: false, textSize: 15 } });
    }

    var relAdded = false;
    function pushRel(label, items, etype){
      if(!items || !items.length) return;
      if(!relAdded){ detailHeading(d,'关联信息'); relAdded = true; }
      for(var i=0;i<items.length;i++){
        var it = items[i];
        d.push({
          title: label + ' · ' + mask(it.name),
          col_type: 'text_1',
          url: pageUrl('javdb3Entity', {}),
          extra: { lineVisible: false, jdb3_entity_type: etype, jdb3_entity_href: it.href, pageTitle: mask(it.name) }
        });
      }
    }
    if(x.codeHref && number){
      var prefixCode = number.split('-')[0];
      pushRel('番号系列', [{ name: prefixCode, href: x.codeHref }], 'code');
    }
    pushRel('系列', x.series, 'series');
    pushRel('片商', x.maker, 'maker');
    pushRel('导演', x.director, 'director');
    pushRel('发行商', x.publisher, 'publisher');

    if(x.actors.length){
      br(d);
      detailHeading(d,'演员 (' + x.actors.length + ')');
      var actorFavs=localArray('jdb3_actor_favs');
      for(var ai=0;ai<x.actors.length;ai++){
        var act = x.actors[ai];
        var actorId=(act.href.match(/\/actors\/([\w-]+)/)||[])[1]||'';
        var actorPic=act.avatar || getMyVar('jdb3_avatar_'+actorId,'');
        if(!actorPic){
          var fav=actorFavs.filter(function(f){return f&&s(f.id)===actorId;})[0];
          if(fav&&/^https?:\/\//i.test(fav.img))actorPic=fav.img;
        }
        d.push({
          title:mask(act.name),col_type:'avatar',pic_url:actorPic||localIcon('actor'),img:actorPic||localIcon('actor'),
          url:pageUrl('javdb3Entity',{}),
          extra:{jdb3_entity_type:'actor',jdb3_entity_href:act.href,jdb3_entity_id:actorId,jdb3_entity_img:actorPic,pageTitle:mask(act.name)}
        });
      }
      br(d);
    }

    if(x.tags.length){
      detailHeading(d,'标签 (' + x.tags.length + ')');
      for(var ti=0;ti<x.tags.length;ti++){
        var tg = x.tags[ti];
        d.push(tab(simp(mask(tg.name)), false, pageUrl('javdb3Entity', { jdb3_entity_type: 'tag', jdb3_entity_href: tg.href, pageTitle: simp(mask(tg.name)) })));
      }
      br(d);
    }

    if(x.samples.length){
      section(d, '预览图 (' + x.samples.length + ' 张)', pageUrl('javdb3Preview', { jdb3_href: res.url }));
      var previewUrls = x.samples.map(function(sp){ return img(sp.full).replace(/@Referer=.*$/, ''); });
      for(var si=0;si<x.samples.length && si<9;si++){
        var sp = x.samples[si];
        d.push({ title: '', pic_url: img(sp.thumb), img: img(sp.thumb), url: 'pics://' + previewUrls.slice(si).concat(previewUrls.slice(0, si)).join('&&'), col_type: 'pic_3', extra: { lineVisible: false } });
      }
      if(x.samples.length > 9){
        d.push({ title: '查看全部 ' + x.samples.length + ' 张剧照', url: pageUrl('javdb3Preview', {}), col_type: 'text_center_1', extra: { jdb3_href: res.url, pageTitle: '预览图 · ' + number, lineVisible: false } });
      }
    }

    if(x.magnets.length){
      br(d);
      section(d, '精选磁链 (' + x.magnets.length + ' 条)', pageUrl('javdb3Magnets', { jdb3_href: res.url, jdb3_number: number }));
      for(var mi=0;mi<x.magnets.length && mi<6;mi++) pushMagnetCard(d, x.magnets[mi]);
      if(x.magnets.length > 6){
        d.push({ title: '查看全部 ' + x.magnets.length + ' 条磁链（筛选/排序）', url: pageUrl('javdb3Magnets', {}), col_type: 'text_center_1', extra: { jdb3_href: res.url, jdb3_number: number, lineVisible: false } });
      }
    }

    section(d, '影片短评' + (x.review.count ? ' (' + x.review.count + ')' : ''), reviewPage);
    if(x.reviews.length)reviewRows(d,x.reviews,5);
    d.push({title:x.review.count==='0'?'暂无评论':'查看全部评论',url:reviewPage,col_type:'text_center_1',extra:{lineVisible:false}});
    if(x.related.length){
      detailHeading(d,'相关推荐');
      for(var ri=0;ri<x.related.length;ri++)d.push(movieCard(x.related[ri],coverLayout('category','movie_3'),''));
    }
    setResult(d);
  }

  function externalPlay(){
    setPageTitle('更多播放');
    var d = [], code = cleanNumber(param('jdb3_number', param('code', ''))).toUpperCase();
    var href = safeDecode(param('jdb3_href', '')), preview = safeDecode(param('jdb3_preview', ''));
    if(!code){ empty(d, '暂无番号', '无法匹配第三方在线播放源'); setResult(d); return; }

    section(d, 'JAV 聚合播放引擎 · ' + code, 'hiker://empty');
    if(preview){
      d.push({ title: '官方预览视频', pic_url: localIcon('logo'), img: localIcon('logo'), url: preview + '#isVideo=true#', col_type: 'icon_5', extra: { lineVisible: false } });
    }
    var sdk = loadSharedPlayback(false);
    var ps = typeof sdk.providers === 'function' ? sdk.providers() : [];
    if(typeof sdk.renderSection === 'function'){
      sdk.renderSection(d, code, { showHeader: false, col_type: 'icon_5' });
    }else if(typeof sdk.renderInto === 'function'){
      sdk.renderInto(d, { code: code });
    }else{
      for(var i=0;i<ps.length;i++){
        var pr = ps[i] || {};
        d.push({ title: s(pr.name || pr.id || '线路'), pic_url: s(pr.icon || localIcon('logo')), img: s(pr.icon || localIcon('logo')), url: sdk.providerUrl(s(pr.id), code), col_type: 'icon_5', extra: { lineVisible: false } });
      }
    }
    if(_playSource.indexOf('shared:') !== 0){
      d.push({ title: '提示：在规则仓库「工具」安装「JAV 聚合播放引擎」可享免嗅探极速解析', col_type: 'text_center_1', url: 'hiker://empty', extra: { backgroundColor: SEARCH_BG, lineVisible: false } });
    }

    if(href){
      line(d);
      d.push({ title: 'JavDB 磁链列表（支持云盘直连）', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: pageUrl('javdb3Magnets', {}), extra: { jdb3_href: href, jdb3_number: code, lineVisible: false } });
    }
    customSearchSection(d, code, { showHeader: true });
    setResult(d);
  }

  function magnets(){
    var d = [], href = safeDecode(param('jdb3_href', '')), id = normalizeVidKey(param('jdb3_id', '')), number = cleanNumber(param('jdb3_number', ''));
    var url = href ? absUrl(href) : (id ? (webHost() + '/v/' + encodeURIComponent(id)) : '');
    setPageTitle('磁链 · ' + (number || '列表'));
    if(!url){ empty(d, '缺少影片地址', ''); setResult(d); return; }

    var res = fetchWeb(url, 1);
    if(!res.ok){ pushGateCard(d, res, url); setResult(d); return; }

    var all = parseMagnets(res.html), flt = s(getMyVar('jdb3_mag_flt', 'all') || 'all');
    var sortMode = s(getItem('jdb3_magnet_sort', 'default') || 'default');
    var cSub = 0, cHd = 0, c4k = 0, i;
    for(i=0;i<all.length;i++){ if(all[i].sub) cSub++; if(all[i].hd) cHd++; if(all[i].is4k) c4k++; }

    d.push(tab('全部 (' + all.length + ')', flt === 'all', $('#noLoading#').lazyRule(function(){ putMyVar('jdb3_mag_flt', 'all'); refreshPage(false); return 'hiker://empty'; })));
    d.push(tab('字幕 (' + cSub + ')', flt === 'sub', $('#noLoading#').lazyRule(function(){ putMyVar('jdb3_mag_flt', 'sub'); refreshPage(false); return 'hiker://empty'; })));
    d.push(tab('高清 (' + cHd + ')', flt === 'hd', $('#noLoading#').lazyRule(function(){ putMyVar('jdb3_mag_flt', 'hd'); refreshPage(false); return 'hiker://empty'; })));
    d.push(tab('4K (' + c4k + ')', flt === '4k', $('#noLoading#').lazyRule(function(){ putMyVar('jdb3_mag_flt', '4k'); refreshPage(false); return 'hiker://empty'; })));
    d.push(tab('体积↓', sortMode === 'size', $('#noLoading#').lazyRule(function(){ setItem('jdb3_magnet_sort', 'size'); refreshPage(false); return 'hiker://empty'; })));
    d.push(tab('日期↓', sortMode === 'date', $('#noLoading#').lazyRule(function(){ setItem('jdb3_magnet_sort', 'date'); refreshPage(false); return 'hiker://empty'; })));
    d.push(tab('默认', sortMode === 'default', $('#noLoading#').lazyRule(function(){ setItem('jdb3_magnet_sort', 'default'); refreshPage(false); return 'hiker://empty'; })));
    br(d);

    var filtered = all.filter(function(m){
      if(flt === 'sub') return m.sub;
      if(flt === 'hd') return m.hd;
      if(flt === '4k') return m.is4k;
      return true;
    }).slice();
    if(sortMode === 'size') filtered.sort(function(a, b){ return (b.bytes || 0) - (a.bytes || 0); });
    else if(sortMode === 'date') filtered.sort(function(a, b){ return s(b.date).localeCompare(s(a.date)); });

    for(i=0;i<filtered.length;i++) pushMagnetCard(d, filtered[i]);
    if(!filtered.length) empty(d, '暂无匹配磁链', '长按任意磁链条目可直连 115 / 迅雷 / PikPak / 光鸭 / 123云盘');
    setResult(d);
  }

  function preview(){
    var d = [], href = safeDecode(param('jdb3_href', '')), id = normalizeVidKey(param('jdb3_id', ''));
    var url = href ? absUrl(href) : (id ? (webHost() + '/v/' + encodeURIComponent(id)) : '');
    setPageTitle('预览图');
    if(!url){ empty(d, '缺少影片地址', ''); setResult(d); return; }
    var res = fetchWeb(url, 1);
    if(!res.ok){ pushGateCard(d, res, url); setResult(d); return; }
    var det = parseDetail(res.html, res.url), fullList = det.samples.map(function(sp){ return img(sp.full).replace(/@Referer=.*$/, ''); });
    if(!det.samples.length){ empty(d, '暂无预览图', ''); setResult(d); return; }
    for(var i=0;i<det.samples.length;i++){
      var sp = det.samples[i];
      d.push({ title: '', pic_url: img(sp.full), img: img(sp.full), url: 'pics://' + fullList.slice(i).concat(fullList.slice(0, i)).join('&&'), col_type: 'pic_1_full', extra: { lineVisible: false } });
    }
    setResult(d);
  }

  function reviews(){
    var d=[], page=currentPage(), href=safeDecode(param('jdb3_href','')), id=normalizeVidKey(param('jdb3_id',''));
    setPageTitle('评论');
    var match=href.match(/^(?:https:\/\/javdb(?:\d{3,})?\.com)?\/v\/([\w-]+)\/?(?:[?#].*)?$/i);
    if(match)id=match[1];
    // 历史或收藏可能保存旧域名。使用登录时的当前站点和影片 ID。
    var host=webHost();
    if((href&&!match)||!/^[\w-]+$/.test(id)||!/^https:\/\/javdb(?:\d{3,})?\.com$/i.test(host)){
      empty(d,'影片地址无效','请重新打开影片详情');setResult(d);return;
    }
    var film=host+'/v/'+id, nextKey='jdb3_review_end_'+film;
    if(page===1)putMyVar(nextKey,'');
    var end=Number(getMyVar(nextKey,'0'));
    if(end>0&&page>end){setResult([]);return;}
    function failed(reason){
      putMyVar(nextKey,s(page));
      if(reason&&(reason.loginGate||reason.cfGate)){
        pushGateCard(d,reason,film);
      }else if(reason&&reason.limited){
        empty(d,'当前账号没有查看这些短评的权限','');
        return;
      }else{
        empty(d,reason&&reason.unrecognized?'未能解析评论内容':'评论暂时无法加载','');
      }
      d.push({title:'重试加载评论',col_type:'text_center_1',
        url:$('#noLoading#').lazyRule(function(){refreshPage(true);return 'hiker://empty';})});
    }
    try{
      var doc=rawGet(film,host), res=classifyWebResp(doc,film);
      var info=reviewTab(doc.html,film), list=page===1?parseReviews(doc.html):[];
      var more=false, failure=null, noComments=info.count==='0'&&!info.locked;
      if(!res.ok&&(res.cfGate||res.loginGate||doc.status!==200||!info.url))failure=res;
      else if(info.locked&&!hasAuthCookie())failure={loginGate:true};
      else if(info.url&&!(info.loaded&&list.length)&&(!noComments||hasAuthCookie())){
        var fragment=reviewResponse(info.url,film,page,doc);
        if(fragment.ok){
          if(fragment.list.length)list=fragment.list;
          more=fragment.list.length&&parseHasNext(fragment.html);
          noComments=fragment.empty;
        }else failure=fragment;
      }
      if(!more)putMyVar(nextKey,s(page));
      if(list.length)reviewRows(d,list,list.length);
      else if(failure)failed(failure);
      else if(page===1){
        if(noComments)empty(d,'暂无评论','');
        else failed(info.locked?{loginGate:true}:{unrecognized:true});
      }
    }catch(ignore){failed(null);}
    setResult(d);
  }

  function entityHub(){
    var kind = param('jdb3_hub_kind', 'series'), page = currentPage(), jumpKey = 'jdb3_jump_ehub_' + kind, curP = pageOffset(jumpKey, page);
    var map = { series: { p: '/series', t: '系列库' }, makers: { p: '/makers', t: '片商库' }, maker: { p: '/makers', t: '片商库' }, directors: { p: '/directors', t: '导演库' }, director: { p: '/directors', t: '导演库' } };
    var cfg = map[kind] || map.series;
    var normKind = (kind === 'maker') ? 'makers' : (kind === 'director' ? 'directors' : kind);
    var subKey = 'jdb3_ehub_sub_' + normKind;
    var sub = getMyVar(subKey, 'censored');
    var reqPath = cfg.p;
    if(normKind === 'series'){
      if(sub === 'uncensored') reqPath = '/series/uncensored';
      else if(sub === 'western') reqPath = '/series/western';
    }else if(normKind === 'makers'){
      if(sub === 'uncensored') reqPath = '/makers/uncensored';
    }
    setPageTitle(cfg.t);
    var d = [];
    if(page === 1 && (normKind === 'series' || normKind === 'makers')){
      var subs = normKind === 'series'
        ? [['有码', 'censored'], ['无码', 'uncensored'], ['欧美', 'western']]
        : [['有码', 'censored'], ['无码', 'uncensored']];
      for(var si=0;si<subs.length;si++){
        d.push(tab(subs[si][0], sub === subs[si][1], $('#noLoading#').lazyRule(function(k, v, jk){
          putMyVar(k, v); putMyVar(jk, ''); refreshPage(false); return 'hiker://empty';
        }, subKey, subs[si][1], jumpKey)));
      }
      if(normKind === 'makers'){
        d.push(tab('麻豆传媒映画', false, pageUrl('javdb3Entity', { jdb3_entity_type: 'makers', jdb3_entity_href: '/makers/N73g?f=download', pageTitle: '麻豆传媒映画' })));
      }
      br(d);
    }
    var res = fetchWeb(reqPath, curP);
    if(!res.ok){ if(page === 1) pushGateCard(d, res, res.url); setResult(d); return; }
    var list = parseEntities(res.html, res.url, normKind);
    for(var i=0;i<list.length;i++){
      var it = list[i];
      d.push({
        title: mask(it.name),
        desc: it.count ? ('作品 ' + it.count) : it.titleAttr,
        pic_url: RIGHT,
        img: RIGHT,
        col_type: 'text_icon',
        url: pageUrl('javdb3Entity', {}),
        extra: { lineVisible: false, jdb3_entity_type: kind, jdb3_entity_href: it.href, pageTitle: mask(it.name), longClick: jumpLongClicks(jumpKey) }
      });
    }
    if(!list.length && page === 1) empty(d, '暂无数据', '若为登录后才可访问的资料库，请先网页登录');
    setResult(d);
  }

  function actorAvatar(block,base){
    var src=decodeHtml(block), bg=src.match(/background-image\s*:\s*url\(\s*['"]?([^'")]+)['"]?\s*\)/i);
    var tag=(src.match(/<img\b[^>]*>/i)||[])[0]||'';
    var u=bg ? trim(bg[1]) : attrVal(tag,'data-original')||attrVal(tag,'data-src')||attrVal(tag,'src');
    return u&&!/^data:/i.test(u) ? absUrl(u,base) : '';
  }

  function splitActorTokens(raw){
    var decoded = safeDecode(s(raw)).replace(/\+/g, '');
    if(!decoded) return [];
    var parts = decoded.split(','), out = [], seen = {}, i, t;
    for(i=0; i<parts.length; i++){
      t = trim(parts[i]);
      if(!t || !/^[\w-]+$/.test(t) || seen[t]) continue;
      seen[t] = 1;
      out.push(t);
    }
    return out;
  }

  function joinActorTokens(tokens){
    var out = [], i;
    for(i=0; i<(tokens || []).length; i++){
      if(/^[\w-]+$/.test(s(tokens[i]))) out.push(s(tokens[i]));
    }
    return out.join(',');
  }

  function toggleActorToken(curTokens, token, removeOnly){
    var out = [], found = false, i;
    for(i=0; i<(curTokens || []).length; i++){
      if(curTokens[i] === token){ found = true; continue; }
      out.push(curTokens[i]);
    }
    if(!found && !removeOnly && token) out.push(token);
    return out;
  }

  function actorChoices(html, base, selectedTag, selectedOrder){
    var opts={sort:[],resource:[],tags:[]}, seen={}, m;
    var path=s(base).split(/[?#]/)[0], raw=s(html).split(/<div\b[^>]*class=["'][^"']*movie-list/i)[0];
    var baseTagM = s(base).match(/[?&]t=([^&#]*)/);
    var curTokens = selectedTag !== undefined ? splitActorTokens(selectedTag) : splitActorTokens(baseTagM ? baseTagM[1] : '');
    var baseOrdM = s(base).match(/[?&]sort_type=(\d+)/);
    var curOrder = selectedOrder !== undefined ? s(selectedOrder || '0') : (baseOrdM ? baseOrdM[1] : '0');
    var curSet = {}, ci;
    for(ci=0; ci<curTokens.length; ci++) curSet[curTokens[ci]] = true;

    function normLabel(v){
      return stripHash(simp(strip(v)).replace(/發[佈布]/g,'发布').replace(/評分/g,'评分').replace(/熱度/g,'热度').replace(/人數/g,'人数').replace(/看過/g,'看过').replace(/磁鏈/g,'磁链'));
    }

    function processItem(cls, href, inner, isDeleteSpan){
      if(!href && !isDeleteSpan) return;
      var link = !href ? path : (href.charAt(0)==='?' ? path+href : absUrl(href, base));
      if(link.split(/[?#]/)[0]!==path || /[?&]page=/.test(link)) return;
      var tm = link.match(/[?&]t=([^&#]*)/);
      var linkTokens = tm ? splitActorTokens(tm[1]) : [];
      var order = (link.match(/[?&]sort_type=(\d+)/)||[])[1]||'0';
      var label = normLabel(inner);
      if(!label || /^(更多|收起|展开|展開)$/.test(label)) return;

      if(!isDeleteSpan && /(^|\s)button(\s|$)/.test(cls) && (/sort_type=/.test(link)||/日期|排序|倒序/.test(label))){
        if(seen['sort:'+order]) return;
        seen['sort:'+order] = true;
        opts.sort.push({ key: order, nextKey: order, name: label, active: order === curOrder });
        return;
      }

      if(!isDeleteSpan && !/(^|\s)tag(\s|$)/.test(cls)) return;
      if(label === '全部'){
        if(seen['resource:']) return;
        seen['resource:'] = true;
        opts.resource.push({ key: '', token: '', nextKey: '', active: curTokens.length === 0, name: '全部' });
        return;
      }

      var linkSet = {}, added = [], removed = [], j;
      for(j=0; j<linkTokens.length; j++){
        linkSet[linkTokens[j]] = true;
        if(!curSet[linkTokens[j]]) added.push(linkTokens[j]);
      }
      for(j=0; j<curTokens.length; j++){
        if(!linkSet[curTokens[j]]) removed.push(curTokens[j]);
      }
      var hasActiveCls = !!isDeleteSpan || /\b(?:is-link|is-info|is-primary|is-selected)\b/.test(cls);
      var itemToken = '', active = false, nextKey = '';
      if(removed.length >= 1 && added.length === 0){
        itemToken = removed[0];
        active = true;
        nextKey = joinActorTokens(linkTokens);
      }else if(added.length === 1 && removed.length === 0){
        itemToken = added[0];
        active = false;
        nextKey = joinActorTokens(linkTokens);
      }else if(linkTokens.length === 1){
        itemToken = linkTokens[0];
        active = hasActiveCls || !!curSet[itemToken];
        nextKey = active ? joinActorTokens(toggleActorToken(curTokens, itemToken, true)) : itemToken;
      }else if(hasActiveCls && linkTokens.length === 0 && curTokens.length === 1){
        itemToken = curTokens[0];
        active = true;
        nextKey = '';
      }else if(added.length === 1){
        itemToken = added[0];
        active = false;
        nextKey = joinActorTokens(linkTokens);
      }else if(removed.length >= 1){
        itemToken = removed[0];
        active = true;
        nextKey = joinActorTokens(linkTokens);
      }else{
        return;
      }

      if(hasActiveCls && linkSet[itemToken]){
        active = true;
        nextKey = joinActorTokens(toggleActorToken(curTokens, itemToken, true));
      }
      var group = /^\d+$/.test(itemToken) ? 'tags' : 'resource';
      if(seen[group+':'+itemToken]) return;
      seen[group+':'+itemToken] = true;
      opts[group].push({ key: itemToken, token: itemToken, nextKey: nextKey, active: active, name: label });
    }

    var spanRe = /<span\b([^>]*class=["'][^"']*\btag\b[^"']*["'][^>]*)>([\s\S]*?)<\/span>/ig;
    var rest = raw.replace(spanRe, function(fullSpan, attrs, inner){
      var delM = inner.match(/<a\b([^>]*class=["'][^"']*\bdelete\b[^"']*["'][^>]*)>[\s\S]*?<\/a>/i)
        || inner.match(/<a\b([^>]*href=["'][^"']*["'][^>]*)>\s*<\/a>/i);
      if(!delM) return fullSpan;
      processItem(attrVal(attrs, 'class'), attrVal(delM[1], 'href'), inner.replace(delM[0], ' '), true);
      return ' ';
    });

    var re = /<a\b([^>]*)>([\s\S]*?)<\/a>/ig;
    while((m=re.exec(rest))){
      processItem(attrVal(m[1], 'class'), attrVal(m[1], 'href'), m[2], false);
    }

    if(!seen['resource:']) opts.resource.unshift({ key: '', token: '', nextKey: '', active: curTokens.length === 0, name: '全部' });
    return opts;
  }

  function mergeActorOpts(liveOpts, baseOpts, selectedTag, selectedOrder){
    var curTokens = splitActorTokens(selectedTag), curSet = {}, i;
    for(i=0; i<curTokens.length; i++) curSet[curTokens[i]] = true;
    var curOrder = s(selectedOrder || '0');
    var out = { resource: [], tags: [], sort: liveOpts.sort && liveOpts.sort.length ? liveOpts.sort.slice() : [] };
    if(!out.sort.length && baseOpts && baseOpts.sort){
      for(i=0; i<baseOpts.sort.length; i++){
        out.sort.push({ key: baseOpts.sort[i].key, nextKey: baseOpts.sort[i].key, name: baseOpts.sort[i].name, active: baseOpts.sort[i].key === curOrder });
      }
    }
    var seenRes = {}, seenTag = {};
    function pushGroup(target, seenMap, arr, isTag){
      for(var k=0; k<(arr || []).length; k++){
        var it = arr[k], tk = s(it.key);
        if(seenMap[tk]) continue;
        seenMap[tk] = true;
        var isAct = tk === '' ? curTokens.length === 0 : (typeof it.active === 'boolean' ? it.active : !!curSet[tk]);
        var nextK = typeof it.nextKey === 'string' ? it.nextKey : (tk === '' ? '' : joinActorTokens(toggleActorToken(curTokens, tk, isAct)));
        target.push({ key: tk, token: tk, nextKey: nextK, active: isAct, name: it.name, isTag: !!isTag });
      }
    }
    pushGroup(out.resource, seenRes, liveOpts.resource, false);
    if(baseOpts && baseOpts.resource) pushGroup(out.resource, seenRes, baseOpts.resource, false);
    pushGroup(out.tags, seenTag, liveOpts.tags, true);
    if(baseOpts && baseOpts.tags) pushGroup(out.tags, seenTag, baseOpts.tags, true);

    for(i=0; i<curTokens.length; i++){
      var tok = curTokens[i];
      if(/^\d+$/.test(tok)){
        if(!seenTag[tok]){
          seenTag[tok] = true;
          out.tags.unshift({ key: tok, token: tok, nextKey: joinActorTokens(toggleActorToken(curTokens, tok, true)), active: true, name: '已选 ' + tok });
        }
      }else{
        if(!seenRes[tok]){
          seenRes[tok] = true;
          out.resource.push({ key: tok, token: tok, nextKey: joinActorTokens(toggleActorToken(curTokens, tok, true)), active: true, name: '已选 ' + tok });
        }
      }
    }
    if(curTokens.length > 0){
      var allIdx = -1;
      for(i=0; i<out.resource.length; i++){ if(out.resource[i].key === ''){ allIdx = i; break; } }
      if(allIdx >= 0){
        var allItem = out.resource.splice(allIdx, 1)[0];
        out.resource.unshift(allItem);
      }else{
        out.resource.unshift({ key: '', token: '', nextKey: '', active: false, name: '全部' });
      }
      var hasClear = false;
      for(i=0; i<out.resource.length; i++){ if(out.resource[i].name === '清除已选'){ hasClear = true; break; } }
      if(!hasClear){
        out.resource.splice(1, 0, { key: '__clear__', token: '__clear__', nextKey: '', active: false, name: '清除已选' });
      }
      var activeTags = [], otherTags = [];
      for(i=0; i<out.tags.length; i++){
        if(out.tags[i].active) activeTags.push(out.tags[i]);
        else otherTags.push(out.tags[i]);
      }
      out.tags = activeTags.concat(otherTags);
    }
    return out;
  }

  function entityChoices(html, base, curF, curOrder){
    var opts = { resource: [], sort: [] }, seen = {}, m;
    var path = s(base).split(/[?#]/)[0], raw = s(html).split(/<div\b[^>]*class=["'][^"']*movie-list/i)[0];
    var tabsM = raw.match(/<div\b[^>]*class=["'][^"']*\btabs\b[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);
    if(tabsM){
      var re = /<a\b([^>]*)>([\s\S]*?)<\/a>/ig;
      while((m = re.exec(tabsM[1]))){
        var href = attrVal(m[1], 'href');
        if(!href) continue;
        var link = href.charAt(0) === '?' ? path + href : absUrl(href, base);
        if(link.split(/[?#]/)[0] !== path || /[?&]page=/.test(link)) continue;
        var fm = link.match(/[?&]f=([\w-]+)/);
        var fv = fm ? fm[1] : '';
        var label = stripHash(simp(strip(m[2])).replace(/磁鏈/g,'磁链').replace(/圖/g,'图'));
        if(!label || seen['f:' + fv]) continue;
        seen['f:' + fv] = true;
        var isAct = fv === curF;
        opts.resource.push({ key: fv, nextKey: (isAct && fv !== '') ? '' : fv, active: isAct, name: label });
      }
    }
    var tbM = raw.match(/<div\b[^>]*class=["'][^"']*\btoolbar\b[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);
    if(tbM){
      var sre = /<a\b([^>]*)>([\s\S]*?)<\/a>/ig;
      while((m = sre.exec(tbM[1]))){
        var shref = attrVal(m[1], 'href');
        if(!shref) continue;
        var slink = shref.charAt(0) === '?' ? path + shref : absUrl(shref, base);
        if(slink.split(/[?#]/)[0] !== path || /[?&]page=/.test(slink)) continue;
        var om = slink.match(/[?&]sort_type=(\d+)/);
        var ov = om ? om[1] : '0';
        var slabel = stripHash(simp(strip(m[2])).replace(/發[佈布]/g,'发布').replace(/評分/g,'评分').replace(/熱度/g,'热度').replace(/人數/g,'人数').replace(/看過/g,'看过').replace(/磁鏈/g,'磁链'));
        if(!slabel || seen['s:' + ov]) continue;
        seen['s:' + ov] = true;
        opts.sort.push({ key: ov, nextKey: ov, active: ov === curOrder, name: slabel });
      }
    }
    return opts;
  }

  function actorFilters(d,choices,key,selected,jumpKey,label){
    if(!choices.length)return;
    detailHeading(d,label);
    choices.forEach(function(it){
      var isOn = typeof it.active === 'boolean' ? it.active : (it.key === selected);
      var nextVal = typeof it.nextKey === 'string' ? it.nextKey : it.key;
      d.push(tab(it.name,isOn,$('#noLoading#').lazyRule(function(k,v,jk){
        putMyVar(k,v);
        putMyVar(jk,'');
        refreshPage(false);
        return 'hiker://empty';
      },key,nextVal,jumpKey)));
    });
    br(d);
  }

  function entity(){
    var d = [], page = currentPage(), etype = param('jdb3_entity_type', ''), eid = trim(param('jdb3_entity_id', ''));
    var rawHref = safeDecode(param('jdb3_entity_href', ''));
    var pTitle = safeDecode(param('pageTitle', '资料详情'));
    var url = rawHref ? absUrl(rawHref) : (etype === 'actor' && eid ? (webHost() + '/actors/' + encodeURIComponent(eid)) : '');
    setPageTitle(mask(pTitle));
    if(!url){ empty(d, '缺少目标地址', ''); setResult(d); return; }

    var actId=etype==='actor' ? (url.match(/\/actors\/([\w-]+)/)||[])[1]||eid : '';
    var key='jdb3_actor_'+actId, jumpKey='jdb3_jump_ent_'+(actId ? key : encodeURIComponent(url));
    var curP=pageOffset(jumpKey,page), tag='', order='0', actorBase=url.split(/[?#]/)[0];
    var entKey='jdb3_ent_'+encodeURIComponent(actorBase), entF='', entOrder='0';
    if(actId){
      tag=joinActorTokens(splitActorTokens(getMyVar(key+'_tag','')));
      order=getMyVar(key+'_order','0');
      var tParam = tag ? splitActorTokens(tag).map(encodeURIComponent).join(',') : '';
      url=actorBase+(tParam?'?t='+tParam+'&sort_type='+order:order!=='0'?'?sort_type='+order:'');
    }else{
      var initFM = url.match(/[?&]f=([\w-]+)/);
      var initOM = url.match(/[?&]sort_type=(\d+)/);
      var storedF = getMyVar(entKey+'_f', '__UNSET__');
      var storedO = getMyVar(entKey+'_order', '__UNSET__');
      entF = storedF === '__UNSET__' ? (initFM ? initFM[1] : '') : storedF;
      entOrder = storedO === '__UNSET__' ? (initOM ? initOM[1] : '0') : storedO;
      var eqs = [];
      if(entF) eqs.push('f='+encodeURIComponent(entF));
      if(entOrder && entOrder !== '0') eqs.push('sort_type='+encodeURIComponent(entOrder));
      url = actorBase + (eqs.length ? ('?' + eqs.join('&')) : '');
    }
    var res = fetchWeb(url, curP);
    if(!res.ok){
      if(page===1){
        if(actId&&(tag||order!=='0'||curP>1)){
          d.push({title:'重置作品筛选',col_type:'text_center_1',url:$('#noLoading#').lazyRule(function(k,jk){
            putMyVar(k+'_tag','');putMyVar(k+'_order','0');putMyVar(jk,'');
            refreshPage(false);return 'hiker://empty';
          },key,jumpKey)});
        }else if(!actId&&(entF||entOrder!=='0'||curP>1)){
          d.push({title:'重置作品筛选',col_type:'text_center_1',url:$('#noLoading#').lazyRule(function(k,jk){
            putMyVar(k+'_f','');putMyVar(k+'_order','0');putMyVar(jk,'');
            refreshPage(false);return 'hiker://empty';
          },entKey,jumpKey)});
        }
        pushGateCard(d,res,url);
      }
      setResult(d);return;
    }

    if(page === 1 && actId){
      var nmM = res.html.match(/<span\b[^>]*class=["'][^"']*actor-section-name[^"']*["'][^>]*>([\s\S]*?)<\/span>/i);
      var actName = nmM ? strip(nmM[1]) : pTitle;
      var details=[], metaRe=/<span\b[^>]*class=["'][^"']*section-meta[^"']*["'][^>]*>([\s\S]*?)<\/span>/ig, mm;
      while((mm=metaRe.exec(res.html))){
        var text=strip(mm[1]);
        if(text && text!==actName)details.push(/部影片|部作品|movies/i.test(text)?text:'别名 · '+text);
      }
      var av=res.html.match(/<[^>]*class=["'][^"']*\bactor-avatar\b[^"']*["'][^>]*>[\s\S]*?(?:<\/div>|<\/figure>|<\/h2>)/i);
      var pic=actorAvatar(av ? av[0] : (res.html.match(/<(?:img|span)\b[^>]*class=["'][^"']*\bavatar\b[^"']*["'][^>]*>/i)||[])[0],res.url);
      var actPic=pic ? img(pic) : safeDecode(param('jdb3_entity_img',''));
      if(!/^https?:\/\//i.test(actPic))actPic='';
      if(actPic)putMyVar('jdb3_avatar_'+actId,actPic);
      setPageTitle(mask(actName));
      d.push({
        title: mask(actName),
        desc: details.join('\n'),
        pic_url: actPic,
        img: actPic,
        col_type: actPic ? 'movie_1_left_pic' : 'text_1',
        url: 'copy://' + actName,
        extra: { lineVisible: false }
      });
      var saved = isActorFav(actId);
      d.push({
        title: saved ? '★ 已收藏演员' : '☆ 收藏演员',
        col_type: 'text_2',
        url: $('#noLoading#').lazyRule(function(o){
          var ok = $.require('javdb3').toggleActorFav(o);
          refreshPage(false);
          return 'toast://' + (ok ? '已收藏演员' : '已取消收藏演员');
        }, { id: actId, name: actName, img: actPic, href: actorBase })
      });
      d.push({
        title: '打开原网页',
        col_type: 'text_2',
        url: res.url
      });
      var opts = actorChoices(res.html, res.url, tag, order);
      var baseKey = key + '_base_opts';
      if(!tag && (opts.resource.length + opts.tags.length > 1)){
        putMyVar(baseKey, JSON.stringify({
          resource: opts.resource.map(function(x){ return { key: x.key, name: x.name }; }),
          tags: opts.tags.map(function(x){ return { key: x.key, name: x.name }; }),
          sort: opts.sort.map(function(x){ return { key: x.key, name: x.name }; })
        }));
      }else if(tag){
        var baseOpts = null;
        try{
          var rawBase = getMyVar(baseKey, '');
          if(rawBase) baseOpts = JSON.parse(rawBase);
        }catch(e){ baseOpts = null; }
        opts = mergeActorOpts(opts, baseOpts, tag, order);
      }
      actorFilters(d,opts.resource,key+'_tag',tag,jumpKey,'作品筛选');
      actorFilters(d,opts.sort,key+'_order',order,jumpKey,'作品排序');
      actorFilters(d,opts.tags,key+'_tag',tag,jumpKey,'作品标签');
      detailHeading(d,'作品');
    }else if(page === 1 && !actId){
      var eOpts = entityChoices(res.html, res.url, entF, entOrder);
      actorFilters(d, eOpts.resource, entKey+'_f', entF, jumpKey, '作品筛选');
      actorFilters(d, eOpts.sort, entKey+'_order', entOrder, jumpKey, '作品排序');
      if(eOpts.resource.length || eOpts.sort.length) detailHeading(d, '作品');
    }

    var list = parseMovies(res.html, res.url), layout = coverLayout('entity', 'movie_3');
    for(var i=0;i<list.length;i++) d.push(movieCard(list[i], layout, jumpKey));
    if(!list.length && page === 1) empty(d, '暂无相关影片', '');
    setResult(d);
  }

  function account(){
    setPageTitle('网页账号');
    var d = [], logged = hasAuthCookie();
    d.push({
      title: logged ? '网页账号已配置 Cookie' : '尚未登录网页账号',
      desc: logged ? '已读取 remember_me_token / session；如部分页面仍提示登录，请点击下方重新登录刷新' : '请在原站勾选「记住我」并登录，成功后自动返回。登录状态保存在本机。',
      pic_url: localIcon('logo'),
      img: localIcon('logo'),
      col_type: 'movie_1_left_pic',
      url: 'hiker://empty',
      extra: { lineVisible: false }
    });
    d.push({
      title: logged ? '重新登录网页账号' : '立即网页登录 (X5 WebView)',
      col_type: 'text_center_1',
      url: webViewChallengeRule('login'),
      extra: { backgroundColor: SEARCH_BG, lineVisible: false }
    });
    if(logged){
      d.push({ title: '想看 / 看过', pic_url: RIGHT, img: RIGHT, url: pageUrl('javdb3ReviewMovies', {}), col_type: 'text_icon', extra: { lineVisible: false } });
      d.push({ title: '账号收藏', pic_url: RIGHT, img: RIGHT, url: pageUrl('javdb3Collected', {}), col_type: 'text_icon', extra: { lineVisible: false } });
      d.push({ title: '我的清单', pic_url: RIGHT, img: RIGHT, url: pageUrl('javdb3Lists', {}), col_type: 'text_icon', extra: { lineVisible: false } });
      d.push({
        title: '退出登录并清除 Cookie',
        col_type: 'text_center_1',
        url: $('确认清除本地网页 Cookie？').confirm(function(){
          $.require('javdb3').clearSavedCookie();
          refreshPage(false);
          return 'toast://已清除网页 Cookie';
        }),
        extra: { backgroundColor: '#FEE2E2', lineVisible: false }
      });
    }
    setResult(d);
  }

  function reviewMovies(){
    var st = getMyVar('jdb3_web_rev_st', 'want_to_watch'), page = currentPage();
    setPageTitle('想看与看过');
    var d = [];
    if(page === 1){
      d.push(tab('想看', st === 'want_to_watch', $('#noLoading#').lazyRule(function(){ putMyVar('jdb3_web_rev_st', 'want_to_watch'); refreshPage(false); return 'hiker://empty'; })));
      d.push(tab('看过', st === 'watched', $('#noLoading#').lazyRule(function(){ putMyVar('jdb3_web_rev_st', 'watched'); refreshPage(false); return 'hiker://empty'; })));
      br(d);
    }
    var res = fetchWeb('/users/' + st + '_videos', page);
    if(!res.ok){ if(page === 1) pushGateCard(d, res, res.url); setResult(d); return; }
    var list = parseMovies(res.html, res.url);
    for(var i=0;i<list.length;i++) d.push(movieCard(list[i], coverLayout('library', 'movie_3')));
    if(!list.length && page === 1) empty(d, '暂无记录', '');
    setResult(d);
  }

  function collected(){
    var ctab = getMyVar('jdb3_web_col_tab', 'actors'), page = currentPage();
    setPageTitle('账号收藏');
    var d = [];
    if(page === 1){
      [['演员','actors'],['系列','series'],['片商','makers'],['导演','directors'],['番号','codes']].forEach(function(it){
        d.push(tab(it[0], ctab === it[1], $('#noLoading#').lazyRule(function(v){ putMyVar('jdb3_web_col_tab', v); refreshPage(false); return 'hiker://empty'; }, it[1])));
      });
      br(d);
    }
    var res = fetchWeb('/users/collection_' + ctab, page);
    if(!res.ok){ if(page === 1) pushGateCard(d, res, res.url); setResult(d); return; }
    if(ctab === 'actors'){
      var al = parseActors(res.html, res.url);
      for(var i=0;i<al.length;i++) actorCard(d, al[i], 0);
      if(!al.length && page === 1) empty(d, '暂无收藏演员', '');
    }else{
      var es = parseEntities(res.html, res.url, ctab);
      for(var j=0;j<es.length;j++){
        d.push({ title: mask(es[j].name), desc: es[j].count, pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: pageUrl('javdb3Entity', {}), extra: { jdb3_entity_type: ctab, jdb3_entity_href: es[j].href, pageTitle: mask(es[j].name), lineVisible: false } });
      }
      if(!es.length && page === 1) empty(d, '暂无收藏记录', '');
    }
    setResult(d);
  }

  function myLists(){
    setPageTitle('我的清单');
    var d = [], res = fetchWeb('/users/lists', currentPage());
    if(!res.ok){ pushGateCard(d, res, res.url); setResult(d); return; }
    var lists = parseEntities(res.html, res.url, 'lists');
    for(var i=0;i<lists.length;i++){
      d.push({ title: mask(lists[i].name), desc: lists[i].count || lists[i].titleAttr, pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: pageUrl('javdb3ListDetail', {}), extra: { jdb3_entity_href: lists[i].href, pageTitle: mask(lists[i].name), lineVisible: false } });
    }
    if(!lists.length) empty(d, '暂无清单', '');
    setResult(d);
  }

  function listDetail(){
    var href = safeDecode(param('jdb3_entity_href', '')), pTitle = safeDecode(param('pageTitle', '清单详情'));
    setPageTitle(mask(pTitle));
    var d = [];
    if(!href){ empty(d, '缺少清单地址', ''); setResult(d); return; }
    var res = fetchWeb(href, currentPage());
    if(!res.ok){ pushGateCard(d, res, href); setResult(d); return; }
    var list = parseMovies(res.html, res.url);
    for(var i=0;i<list.length;i++) d.push(movieCard(list[i], coverLayout('library', 'movie_3')));
    if(!list.length) empty(d, '清单暂无影片', '');
    setResult(d);
  }

  function moreHub(){
    setPageTitle('更多');
    var d = [];
    section(d, 'JavDB 资料库', 'hiker://empty');
    d.push({ title: '系列', desc: '按系列浏览影片', pic_url: RIGHT, img: RIGHT, url: pageUrl('javdb3EntityHub', { jdb3_hub_kind: 'series', pageTitle: '系列' }), col_type: 'text_icon', extra: { lineVisible: false, jdb3_hub_kind: 'series', pageTitle: '系列' } });
    d.push({ title: '片商', desc: '按片商浏览影片', pic_url: RIGHT, img: RIGHT, url: pageUrl('javdb3EntityHub', { jdb3_hub_kind: 'makers', pageTitle: '片商' }), col_type: 'text_icon', extra: { lineVisible: false, jdb3_hub_kind: 'makers', pageTitle: '片商' } });
    d.push({ title: '导演', desc: '按导演浏览影片', pic_url: RIGHT, img: RIGHT, url: pageUrl('javdb3EntityHub', { jdb3_hub_kind: 'directors', pageTitle: '导演' }), col_type: 'text_icon', extra: { lineVisible: false, jdb3_hub_kind: 'directors', pageTitle: '导演' } });
    d.push({ title: '麻豆传媒映画', desc: '直达官方片商专区（需登录）', pic_url: RIGHT, img: RIGHT, url: pageUrl('javdb3Entity', { jdb3_entity_type: 'makers', jdb3_entity_href: '/makers/N73g?f=download', pageTitle: '麻豆传媒映画' }), col_type: 'text_icon', extra: { lineVisible: false } });
    var hotCodes = ['LUXU', 'ARA', 'MAAN', 'MIUM', 'SIRO', 'GANA'];
    for(var hc=0;hc<hotCodes.length;hc++){
      d.push(tab(hotCodes[hc], false, pageUrl('javdb3Entity', { jdb3_entity_type: 'code', jdb3_entity_href: '/video_codes/' + hotCodes[hc], pageTitle: hotCodes[hc] })));
    }
    br(d);
    line(d);

    section(d, 'JavDB 网页账号', 'hiker://empty');
    d.push({ title: '账号中心', desc: hasAuthCookie() ? '已配置网页 Cookie · 点击管理' : 'X5 WebView 登录 · 解锁无码 / FC2 / 标签', pic_url: RIGHT, img: RIGHT, url: pageUrl('javdb3Account', {}), col_type: 'text_icon', extra: { lineVisible: false } });
    d.push({ title: '想看与看过', pic_url: RIGHT, img: RIGHT, url: pageUrl('javdb3ReviewMovies', {}), col_type: 'text_icon', extra: { lineVisible: false } });
    d.push({ title: '账号收藏', pic_url: RIGHT, img: RIGHT, url: pageUrl('javdb3Collected', {}), col_type: 'text_icon', extra: { lineVisible: false } });
    d.push({ title: '我的清单', pic_url: RIGHT, img: RIGHT, url: pageUrl('javdb3Lists', {}), col_type: 'text_icon', extra: { lineVisible: false } });
    line(d);

    section(d, '设置与工具', 'hiker://empty');
    d.push({ title: '自定义搜索', desc: '管理外部搜索规则与显示样式', pic_url: RIGHT, img: RIGHT, url: pageUrl('javdb3CustomSearchSettings', {}), col_type: 'text_icon', extra: { lineVisible: false } });
    d.push({ title: '封面布局', desc: '调整首页、筛选、搜索封面样式', pic_url: RIGHT, img: RIGHT, url: pageUrl('javdb3CoverSettings', {}), col_type: 'text_icon', extra: { lineVisible: false } });
    d.push({ title: '网页线路状态', desc: '当前域名：' + webHost() + ' · 纯网页版免 App 签名', pic_url: RIGHT, img: RIGHT, url: pageUrl('javdb3WebStatus', {}), col_type: 'text_icon', extra: { lineVisible: false } });
    d.push({ title: '隐私与本地数据', desc: '清理搜索历史、浏览历史或 Cookie', pic_url: RIGHT, img: RIGHT, url: pageUrl('javdb3Privacy', {}), col_type: 'text_icon', extra: { lineVisible: false } });
    setResult(d);
  }

  function coverSettings(){
    setPageTitle('封面布局');
    var d = [], areas = [['home', '首页', 'movie_3'], ['category', '筛选', 'movie_3'], ['search', '搜索', 'movie_2'], ['entity', '资料/演员', 'movie_3'], ['library', '收藏/历史', 'movie_3']];
    var styles = ['movie_3', 'movie_2', 'movie_1_left_pic', 'movie_1_vertical_pic', 'text_1'];
    var names = styles.map(coverName);
    for(var i=0;i<areas.length;i++){
      var a = areas[i], cur = coverLayout(a[0], a[2]);
      d.push({
        title: a[1] + ' · ' + coverName(cur),
        desc: '点击切换样式',
        pic_url: RIGHT,
        img: RIGHT,
        col_type: 'text_icon',
        url: $(names, 1, a[1] + '封面样式').select(function(k, stylesArr, namesArr){
          var idx = namesArr.indexOf(input);
          if(idx >= 0) setItem('jdb3_cover_' + k, stylesArr[idx]);
          refreshPage(false);
          return 'toast://已切换';
        }, a[0], styles, names),
        extra: { lineVisible: false }
      });
    }
    setResult(d);
  }

  function customSearchSettings(){
    setPageTitle('自定义搜索');
    var d = [], c = customSearchConfig();
    d.push({ title: '配置说明', desc: '格式：显示名@@小程序名@@图片链接\n小程序名留空 = 海阔全局聚搜。\n详情页自动优先使用「番号」检索，无番号时使用片名。', col_type: 'long_text', url: 'hiker://empty', extra: { lineVisible: false } });
    if(c.items.length){
      section(d, '已配置 ' + c.items.length + ' 项 · 样式：' + c.mode, 'hiker://empty');
      for(var i=0;i<c.items.length;i++){
        d.push({ title: (i + 1) + '. ' + c.items[i].title, desc: (c.items[i].rule || '海阔聚搜'), col_type: 'text_2', url: 'hiker://empty', extra: { lineVisible: false } });
      }
    }else{
      empty(d, '暂无自定义搜索项', '点击下方「＋ 添加」新增自定义搜索');
    }
    br(d);
    d.push({
      title: '＋ 添加',
      col_type: 'text_3',
      url: $('显示名@@小程序名@@图片链接', '示例：海阔聚搜@@@@\n示例：JavBus@@JavBus@@https://.../logo.png').input(function(){
        var a = String(input||'').split('@@');
        if(a.length < 3) return 'toast://格式应为：显示名@@小程序名@@图片链接';
        var o = { title: String(a[0]||'').trim(), rule: String(a[1]||'').trim(), pic: a.slice(2).join('@@').trim() };
        if(!o.title) return 'toast://显示名不能为空';
        var cfg;
        try{ cfg = JSON.parse(getItem('jdb3_custom_search', '')); if(!cfg||typeof cfg!=='object') throw 0; }catch(e){ cfg = { mode:'scroll_button', items:[] }; }
        if(!Array.isArray(cfg.items)) cfg.items = [];
        if(!cfg.mode) cfg.mode = 'scroll_button';
        if(cfg.items.some(function(x){ return String(x.title||'') === o.title; })) return 'toast://显示名已存在';
        cfg.items.push(o);
        setItem('jdb3_custom_search', JSON.stringify(cfg));
        refreshPage(false);
        return 'toast://添加成功';
      })
    });
    d.push({
      title: '✎ 修改',
      col_type: 'text_3',
      url: $(c.items.map(function(x){ return x.title; }), 2, '选择要修改的搜索').select(function(){
        var name = input, cfg;
        try{ cfg = JSON.parse(getItem('jdb3_custom_search', '')); }catch(e){ cfg = { mode:'scroll_button', items:[] }; }
        if(!cfg || !Array.isArray(cfg.items)) return 'toast://配置不存在';
        var idx = -1;
        for(var k=0;k<cfg.items.length;k++) if(String(cfg.items[k].title||'') === String(name)){ idx = k; break; }
        if(idx < 0) return 'toast://未找到该项';
        var old = cfg.items[idx], text = String(old.title||'') + '@@' + String(old.rule||'') + '@@' + String(old.pic||'');
        return $(text, '显示名@@小程序名@@图片链接').input(function(i2){
          var a = String(input||'').split('@@');
          if(a.length < 3) return 'toast://格式应为：显示名@@小程序名@@图片链接';
          var o = { title: String(a[0]||'').trim(), rule: String(a[1]||'').trim(), pic: a.slice(2).join('@@').trim() };
          if(!o.title) return 'toast://显示名不能为空';
          var c2;
          try{ c2 = JSON.parse(getItem('jdb3_custom_search', '')); }catch(e2){ c2 = { mode:'scroll_button', items:[] }; }
          if(!c2 || !Array.isArray(c2.items) || i2 < 0 || i2 >= c2.items.length) return 'toast://配置已变化';
          c2.items[i2] = o;
          setItem('jdb3_custom_search', JSON.stringify(c2));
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
          try{ cfg = JSON.parse(getItem('jdb3_custom_search', '')); }catch(e){ cfg = { mode:'scroll_button', items:[] }; }
          if(!cfg || !Array.isArray(cfg.items)) return 'toast://配置不存在';
          cfg.items = cfg.items.filter(function(x){ return String(x.title||'') !== String(n2); });
          setItem('jdb3_custom_search', JSON.stringify(cfg));
          refreshPage(false);
          return 'toast://已删除';
        }, name);
      })
    });
    var styles = [['横向文字按钮','scroll_button'],['紧凑胶囊按钮','flex_button'],['四列图标(小)','icon_small_4'],['四列圆角图标','icon_round_small_4']];
    styles.forEach(function(st){
      d.push(tab(st[0], c.mode === st[1], $('#noLoading#').lazyRule(function(md){
        var cfg;
        try{ cfg = JSON.parse(getItem('jdb3_custom_search', '')); if(!cfg||typeof cfg!=='object') throw 0; }catch(e){ cfg = { mode:'scroll_button', items:[] }; }
        if(!Array.isArray(cfg.items)) cfg.items = [];
        cfg.mode = md;
        setItem('jdb3_custom_search', JSON.stringify(cfg));
        refreshPage(false);
        return 'toast://展示样式已更新';
      }, st[1])));
    });
    setResult(d);
  }

  function webStatus(){
    setPageTitle('网页线路状态');
    var d = [];
    loadSharedPlayback(false);
    d.push({
      title: 'JavDB v3 纯网页版 ' + VERSION + ' (Build ' + BUILD + ')',
      desc: '当前域名：' + webHost() + '\n网页登录 Cookie：' + (hasAuthCookie() ? '已配置' : '匿名访问（自动 over18=1）') + '\n共享播放引擎：' + _playSource,
      col_type: 'long_text',
      url: 'hiker://empty',
      extra: { lineVisible: false }
    });
    section(d, '切换网站域名', 'hiker://empty');
    for(var i=0;i<DEFAULT_HOSTS.length;i++){
      var dm = DEFAULT_HOSTS[i];
      d.push(tab(dm.replace(/^https?:\/\//, ''), webHost() === dm, $('#noLoading#').lazyRule(function(u){
        $.require('javdb3').setWebHost(u);
        refreshPage(false);
        return 'toast://已切换域名：' + u;
      }, dm)));
    }
    br(d);
    d.push({
      title: '🔍 从发布页自动发现最新网址',
      desc: '拉取 t.me/s/javdbnews 与永久页最新可用镜像',
      col_type: 'text_center_1',
      url: $('#noLoading#').lazyRule(function(){
        var f = $.require('javdb3').discoverLatestHost();
        if(f){ $.require('javdb3').setWebHost(f); refreshPage(false); return 'toast://发现并切换：' + f; }
        return 'toast://未发现更新的镜像域名';
      }),
      extra: { backgroundColor: SEARCH_BG, lineVisible: false }
    });
    d.push({
      title: '✎ 手动输入自定义域名',
      desc: '输入 https:// 开头的 JavDB 域名（如 https://javdb586.com）',
      col_type: 'text_center_1',
      url: $(webHost(), '输入 https:// 开头的 JavDB 域名').input(function(){
        var v = String(input || '').trim().replace(/\/+$/, '');
        if(!/^https:\/\/[a-z0-9.-]+$/i.test(v)) return 'toast://请输入有效的 https:// 域名';
        $.require('javdb3').setWebHost(v);
        refreshPage(false);
        return 'toast://已切换域名：' + v;
      }),
      extra: { lineVisible: false }
    });
    d.push({
      title: '打开「我的规则仓库」检查小程序或播放引擎更新',
      col_type: 'text_1',
      url: pageUrl('ruleRepoUpdate', {}),
      extra: { lineVisible: false }
    });
    setResult(d);
  }

  function privacy(){
    setPageTitle('隐私与本地数据');
    var d = [];
    d.push({
      title: '清空搜索历史',
      col_type: 'text_1',
      url: $('确认清空搜索历史？').confirm(function(){ setItem('jdb3_search_history', '[]'); return 'toast://已清空'; }),
      extra: { lineVisible: false }
    });
    d.push({
      title: '清空浏览历史',
      col_type: 'text_1',
      url: $('确认清空浏览历史？').confirm(function(){ setItem('jdb3_history', '[]'); return 'toast://已清空'; }),
      extra: { lineVisible: false }
    });
    d.push({
      title: '清除网页 Cookie 与登录态',
      col_type: 'text_1',
      url: $('确认清除本地网页 Cookie？').confirm(function(){ $.require('javdb3').clearSavedCookie(); return 'toast://已清除'; }),
      extra: { lineVisible: false }
    });
    setResult(d);
  }

  return {
    version: VERSION,
    build: BUILD,
    corePath: CORE_PATH,
    localIcon: localIcon,
    webHost: webHost,
    setWebHost: setWebHost,
    isDeprecatedHost: isDeprecatedHost,
    discoverLatestHost: discoverLatestHost,
    extractLatestMirror: extractLatestMirror,
    cookieHeader: cookieHeader,
    saveCookie: saveCookie,
    clearSavedCookie: clearSavedCookie,
    hasAuthCookie: hasAuthCookie,
    classifyWebResp: classifyWebResp,
    fetchWeb: fetchWeb,
    parseMovies: parseMovies,
    parseActors: parseActors,
    parseEntities: parseEntities,
    parseTagGroups: parseTagGroups,
    parseDetail: parseDetail,
    parseMagnets: parseMagnets,
    parseReviews: parseReviews,
    parseHasNext: parseHasNext,
    toggleFav: toggleFav,
    isFav: isFav,
    toggleActorFav: toggleActorFav,
    isActorFav: isActorFav,
    loadSharedPlayback: loadSharedPlayback,
    magnetLongClicks: magnetLongClicks,
    customSearchConfig: customSearchConfig,
    customSearchSection: customSearchSection,
    home: home,
    filters: filters,
    rankHub: rankHub,
    actorHub: actorHub,
    libraryHub: libraryHub,
    searchHub: searchHub,
    search: search,
    detail: detail,
    externalPlay: externalPlay,
    magnets: magnets,
    preview: preview,
    reviews: reviews,
    entityHub: entityHub,
    entity: entity,
    account: account,
    reviewMovies: reviewMovies,
    collected: collected,
    myLists: myLists,
    listDetail: listDetail,
    moreHub: moreHub,
    coverSettings: coverSettings,
    customSearchSettings: customSearchSettings,
    webStatus: webStatus,
    privacy: privacy
  };
})();
return JDB;

})()
