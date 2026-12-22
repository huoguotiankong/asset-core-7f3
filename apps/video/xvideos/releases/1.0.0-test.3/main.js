(function(){

/* Tiankong XVideos V1.0.0-test.3 (Build 10303) — Clean Single-File Local-First Edition */
var XV = (function(){
  var VERSION = "1.0.0-test.3";
  var BUILD = 10303;
  var DIR = "hiker://files/tiankong/XVideos";
  var CORE_PATH = "hiker://files/tiankong/XVideos/main.js";
  var UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
  var ICON_B64 = {"logo":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAD8klEQVR42u1dz2sTQRTuLf/AM62pFIuh4KlHr968BCEgFsFcvFi8qaCweCh48FA8BDz4DwgBz4KCCF7Eg3itF09VmhQRFaOtiCMvTiQN2c3s7pudmd3vwaMk2dnufN++mTe/3ltYgEAgEAhEWIioSUQtItokooiItgLUSD8/16PpO+A1IuoQUY+IBkSkSqgDXT+uZ82nN71LRMOSgh6nQ13vpss3frtioMfpdqEWodvE9wD+iDIerSLAjwB2okY2we8CYCPtAvwykYBmx2FzpDtcgJldW3ldTXg7+b2jWlYC4OcLjROyjnABnpw24fWE4hXptn8I0MTnjmqmBHQAmBXtmBLQA1hWtGdKwABg2VlPgPfjuzeEka/jkbFeAxX5Z+vH6upS/bi6ubis7iydCE75ufn5uR6CBGxan3i7tthQzxon1e7yqdIo14frZX2CTu8GyHTzdn1JvWyslgr4aeX6cT1zELBlhQA21zIDP61cX28IqBr4OUmQJYDNsYrgjzVDcyRLQNnbfJM+wRkB7BVUGfyxpvSO5Agom6uZx0UtnAAenGR94A+rp9Xn67fU1/vd0V/+XGR5G5pisCZDAI8Qszzo/sXL6vdeX00Kf+bviyhvSxmPQgnI4nrymzoN3n8Q+331cf1MYnn+na+bWX6v79QSUrikMgTwXEnah+TmIkl+PHmaWJ5/TxK+/+T13EQVRQDj4T0BDMg8+XL33syy/P08mQacPx++easG5y+AABMLGMt+e+Nou9/eMCo3ywLiyKkkAUl9wKT82nmndlfW/pVbWRt9niez+oBpi7NpDUEQwPrpylWjt/n7o97oev5rInxf0ybPhjUEQwDrtwcPjUAd9h4bXcf3S9vnSFtDUASwHrx6rSSE75On05eyhuAI6J89p/4cHOYCn8vzffIQIGUNwREw8opu3M5FAJfP6/ZKWUOQBKTpZOM6aUkC8lhDsASYupmxbqowAVmtIVwCUgy04gZqNghIaw1BE8D68/kLI1D4OsmpDylrgAXAAtAHwAuCF4RxAEbCGAljLgizoZgNxXoAVsSwIoY1YeyKwK4I7AvCzriy7ozD3lDHe0OxO9rx7micD3B8PgAnZDw4IYMzYo7PiOGUpAenJHFOGCflcVIesSJkCUC0FMfRUhAvyHG8IETMchwxCzHjXEfQRdREh1ETETfUj7ihiJzrOHIuYke7jB2N6Oke5JSBN+Q4fwAyaDjOoIEcMh7kkMHI2HEWJeQR8yitIbwipDOsNvhojjzIpop8wh7kE0ZGbQ8yaiOnvAc55WMsoqOnssu6njDQ9es4e+NTWkZLrzFHerdFaBrp529586ZDIBCInPwFY9ZZfEnFSR0AAAAASUVORK5CYII=","tags":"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","creators":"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","channels":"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","library":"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","account":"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","best":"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","search":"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","settings":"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","copy":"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","refresh":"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"};

  var BRAND = '#E31B23';
  var IDLE = '#0A777785';
  var SEARCH_BG = '#FDECEE';
  var RIGHT = 'hiker://images/icon_right5';

  var DEFAULT_BASE = 'https://www.xvideos.com';
  var BASE_PRESETS = [
    ['主站 (www.xvideos.com)', 'https://www.xvideos.com'],
    ['西语站 (www.xvideos.es)', 'https://www.xvideos.es']
  ];

  // Preserved legacy storage keys + new categorized favorites/preferences
  var KEYS = {
    base: 'xv_base_v1',
    authCookie: 'xv_auth_cookie_v1',
    authEnabled: 'xv_auth_enabled_v1',
    authSession: 'xv_auth_session_v4',
    accountName: 'xv_account_name_v1',
    verifiedSession: 'xv_account_verified_session_v1',
    manualBound: 'xv_account_manual_binding_v1',
    verifiedBase: 'xv_account_verified_base_v1',
    favVideo: 'xv_local_favorites_v1',
    favCreator: 'xv_local_creators_v1',
    favTag: 'xv_local_tags_v1',
    favGroups: 'xv_fav_groups_v1',
    history: 'xv_local_history_v1',
    searchHistory: 'xv_search_history_v3',
    prefQuality: 'xv_pref_quality_v1',
    coverLayout: 'xv_cover_layout_v1'
  };

  var PAGED_PATHS = {
    xvideosTag: 1,
    xvideosTags: 1,
    xvideosCreators: 1,
    xvideosChannels: 1,
    xvideosProfile: 1,
    xvideosSearch: 1,
    xvideosComments: 1,
    xvideosAccountList: 1
  };

  var ZH_TAGS = {
    'asian':'亚洲','japanese':'日本','chinese':'中文/华人','korean':'韩国','thai':'泰国','taiwanese':'台湾','vietnamese':'越南','indian':'印度','filipina':'菲律宾',
    'amateur':'业余自拍','homemade':'自制','milf':'熟女人妻','mature':'熟女','teen':'青春','college':'大学生','wife':'人妻','mom':'妈妈系','stepmom':'继母',
    'stepsister':'继妹','big-tits':'巨乳','big_tits':'巨乳','big-ass':'丰臀','big_ass':'丰臀','big-cock':'巨物','big_cock':'巨物','big-boobs':'丰满',
    'blonde':'金发','brunette':'棕发','redhead':'红发','ebony':'黑人','latina':'拉丁裔','russian':'俄罗斯','european':'欧洲','french':'法国','german':'德国','british':'英国',
    'anal':'肛交','blowjob':'口交','creampie':'内射','cumshot':'射精','deepthroat':'深喉','doggy':'后入','double-penetration':'双插','facial':'颜射','fingering':'指交',
    'footjob':'足交','gangbang':'多人群交','handjob':'手交','hardcore':'硬核','interracial':'跨种族','lesbian':'女同','gay':'男同','trans':'跨性别','shemale':'跨性别',
    'massage':'按摩','masturbation':'自慰','orgasm':'高潮','orgy':'群交','pov':'第一视角','public':'公共场所','outdoor':'户外','office':'办公室','school':'校园',
    'cosplay':'角色扮演','hentai':'成人动漫','cartoon':'卡通','3d':'3D','vr':'VR','compilation':'合集','hd':'高清','4k':'4K','squirt':'潮吹','squirting':'潮吹',
    'threesome':'三人','toys':'情趣玩具','bbw':'丰腴','petite':'娇小','skinny':'纤细','chubby':'微胖','natural-tits':'天然胸','solo':'单人','webcam':'直播',
    'uniform':'制服','lingerie':'内衣','stockings':'丝袜','pantyhose':'连裤袜','babe':'美女','beautiful':'漂亮','hot':'火辣','uncensored':'无码','censored':'有码',
    'chinese-sub':'中文字幕','subtitled':'字幕','jav':'日本AV','av':'AV','nuru':'精油','bondage':'捆绑','bdsm':'BDSM','fetish':'恋物','cuckold':'绿帽','cheating':'出轨',
    'voyeur':'偷窥','casting':'试镜','interview':'访谈','vintage':'复古','romantic':'浪漫','couple':'情侣','real':'真实','verified':'认证','model':'模特','pornstar':'演员'
  };

  var REGIONS = [
    ['全部', ''], ['中国', 'cn'], ['日本', 'jp'], ['台湾', 'tw'], ['韩国', 'kr'], ['泰国', 'th'],
    ['越南', 'vn'], ['美国', 'us'], ['英国', 'gb'], ['法国', 'fr'], ['德国', 'de'], ['巴西', 'br'], ['俄罗斯', 'ru']
  ];

  /* ---------------- Local PNG Icon Cache ---------------- */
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

  /* ---------------- Utilities ---------------- */
  function s(v){ return v === undefined || v === null ? '' : String(v); }
  function trim(v){ return s(v).replace(/^\s+|\s+$/g, ''); }
  function clean(v){ return trim(s(v).replace(/\s+/g, ' ')); }
  function now(){ return new Date().getTime(); }
  function isArr(v){ return Object.prototype.toString.call(v) === '[object Array]'; }
  function enc(v){ return encodeURIComponent(s(v)); }
  function safeDecode(v){ try{ return decodeURIComponent(s(v)); }catch(e){ return s(v); } }
  function decodeParamVal(v){
    var x = s(v);
    if(!x) return '';
    if(/%[0-9A-Fa-f]{2}/.test(x)){
      x = safeDecode(x.replace(/\+/g, ' '));
      if(/^https?%3A/i.test(x)) x = safeDecode(x);
    }
    return x;
  }
  var HTML_ENTITIES = {
    amp:'&', lt:'<', gt:'>', quot:'"', apos:"'", nbsp:' ',
    aacute:'á', Aacute:'Á', eacute:'é', Eacute:'É', iacute:'í', Iacute:'Í', oacute:'ó', Oacute:'Ó', uacute:'ú', Uacute:'Ú',
    agrave:'à', Agrave:'À', egrave:'è', Egrave:'È', igrave:'ì', Igrave:'Ì', ograve:'ò', Ograve:'Ò', ugrave:'ù', Ugrave:'Ù',
    acirc:'â', Acirc:'Â', ecirc:'ê', Ecirc:'Ê', icirc:'î', Icirc:'Î', ocirc:'ô', Ocirc:'Ô', ucirc:'û', Ucirc:'Û',
    auml:'ä', Auml:'Ä', euml:'ë', Euml:'Ë', iuml:'ï', Iuml:'Ï', ouml:'ö', Ouml:'Ö', uuml:'ü', Uuml:'Ü',
    atilde:'ã', Atilde:'Ã', otilde:'õ', Otilde:'Õ', ntilde:'ñ', Ntilde:'Ñ', ccedil:'ç', Ccedil:'Ç',
    yacute:'ý', Yacute:'Ý', yuml:'ÿ', szlig:'ß', iquest:'¿', iexcl:'¡', laquo:'«', raquo:'»',
    hellip:'…', mdash:'—', ndash:'–', lsquo:'‘', rsquo:'’', ldquo:'“', rdquo:'”',
    bull:'•', middot:'·', times:'×', copy:'©', reg:'®', trade:'™'
  };
  function decodeHtml(str){
    var x = s(str);
    if(!x) return '';
    return x
      .replace(/&#x([0-9a-fA-F]+);/g, function(_, h){ try{ return String.fromCharCode(parseInt(h, 16)); }catch(e){ return _; } })
      .replace(/&#(\d+);/g, function(_, d){ try{ return String.fromCharCode(parseInt(d, 10)); }catch(e){ return _; } })
      .replace(/&([a-zA-Z]+);/g, function(m, name){ return Object.prototype.hasOwnProperty.call(HTML_ENTITIES, name) ? HTML_ENTITIES[name] : m; });
  }
  function stripTags(str){ return clean(decodeHtml(s(str).replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' '))); }
  function hash(str){
    str = s(str);
    var h = 2166136261, i;
    for(i = 0; i < str.length; i++){ h ^= str.charCodeAt(i); h += (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24); }
    return (h >>> 0).toString(36);
  }
  function attr(tag, name){
    var re = new RegExp('\\b' + name + '\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\'|([^\\s"\'>]+))', 'i');
    var m = s(tag).match(re);
    return m ? decodeHtml(m[1] !== undefined ? m[1] : (m[2] !== undefined ? m[2] : m[3])) : '';
  }
  function meta(html, key){
    var re = new RegExp('<meta\\b[^>]*(?:property|name)=["\']' + key.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&') + '["\'][^>]*content=["\']([^"\']*)["\']', 'i');
    var m = s(html).match(re);
    if(m) return clean(decodeHtml(m[1]));
    re = new RegExp('<meta\\b[^>]*content=["\']([^"\']*)["\'][^>]*(?:property|name)=["\']' + key.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&') + '["\']', 'i');
    m = s(html).match(re);
    return m ? clean(decodeHtml(m[1])) : '';
  }
  function base(){
    try{
      var b = trim(getItem(KEYS.base, DEFAULT_BASE));
      if(!/^https?:\/\//i.test(b)) b = DEFAULT_BASE;
      return b.replace(/\/+$/, '');
    }catch(e){ return DEFAULT_BASE; }
  }
  function originOf(u){
    var m = s(u).match(/^(https?:\/\/[^\/]+)/i);
    return m ? m[1] : base();
  }
  function absUrl(u, ref){
    u = decodeHtml(trim(s(u).replace(/\\\//g, '/')));
    if(!u || /^(?:javascript:|mailto:|#|data:)/i.test(u)) return '';
    if(/^https?:\/\//i.test(u)) return u;
    if(/^\/\//.test(u)) return 'https:' + u;
    var root = originOf(ref || base());
    if(u.charAt(0) === '/') return root + u;
    if(u.charAt(0) === '?') return s(ref || base()).replace(/[?#].*$/, '') + u;
    return s(ref || base()).replace(/[?#].*$/, '').replace(/[^\/]*$/, '') + u;
  }
  function isRealJpgImg(u){
    u = trim(s(u));
    if(!u || /^data:/i.test(u)) return false;
    if(/lightbox-blank\.gif|blank\.gif|placeholder|loading\.gif|1x1\.|no[_-]?(?:photo|avatar|image)/i.test(u)) return false;
    return true;
  }
  function pickImgPreferJpg(chunk, ref){
    var x = s(chunk), attrs = ['data-src', 'data-original', 'data-lazy-src', 'src'], i, re, m, cand, avifFallback = '';
    for(i = 0; i < attrs.length; i++){
      re = new RegExp('\\b' + attrs[i] + '\\s*=\\s*["\']([^"\']+)["\']', 'ig');
      while((m = re.exec(x))){
        cand = absUrl(m[1], ref);
        if(!isRealJpgImg(cand)) continue;
        if(/\.avif(?:[?#]|$)/i.test(cand)){ if(!avifFallback) avifFallback = cand; continue; }
        return cand;
      }
    }
    return avifFallback;
  }
  function pickBestCover(cands, ref){
    var arr = cands || [], i, u, avifFallback = '';
    for(i = 0; i < arr.length; i++){
      u = absUrl(arr[i], ref);
      if(!isRealJpgImg(u)) continue;
      if(/\.avif(?:[?#]|$)/i.test(u)){ if(!avifFallback) avifFallback = u; continue; }
      return u;
    }
    return avifFallback;
  }
  function imgWithRef(u, ref){
    u = absUrl(u, ref || base());
    if(!isRealJpgImg(u)) return '';
    if(u.indexOf('@Referer=') >= 0) return u;
    return u + '@Referer=' + originOf(ref || base()) + '/';
  }
  function param(name, def){
    try{
      if(typeof MY_PARAMS === 'object' && MY_PARAMS && MY_PARAMS[name] !== undefined && MY_PARAMS[name] !== null && s(MY_PARAMS[name]) !== ''){
        var mv = s(MY_PARAMS[name]);
        return /%[0-9A-Fa-f]{2}/.test(mv) ? decodeParamVal(mv) : mv;
      }
    }catch(e){}
    try{
      if(typeof getParam === 'function'){
        var v = getParam(name, '');
        if(v !== undefined && v !== null && s(v) !== '') return decodeParamVal(v);
      }
    }catch(e){}
    var u = s(typeof MY_URL === 'undefined' ? '' : MY_URL);
    var re = new RegExp('[?&]' + name.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&') + '=([^&#]*)');
    var m = u.match(re);
    return m ? decodeParamVal(m[1]) : (def === undefined ? '' : s(def));
  }
  function pageNo(){
    try{ return parseInt(typeof MY_PAGE !== 'undefined' ? MY_PAGE : 1, 10) || 1; }catch(e){ return 1; }
  }
  function pageUrl(path, params){
    var a = [];
    if(PAGED_PATHS[path]) a.push('page=fypage');
    a.push('rule=', 'simple=true');
    params = params || {};
    for(var k in params){
      if(Object.prototype.hasOwnProperty.call(params, k) && params[k] !== undefined && params[k] !== null && s(params[k]) !== ''){
        a.push(enc(k) + '=' + enc(s(params[k])));
      }
    }
    return 'hiker://page/' + path + '?' + a.join('&');
  }
  function queryPageZero(url, p){
    p = Math.max(0, (parseInt(p, 10) || 1) - 1);
    url = s(url);
    if(p <= 0) return url;
    if(/[?&]p=\d+/i.test(url)) return url.replace(/([?&]p=)\d+/i, '$1' + p);
    return url + (url.indexOf('?') >= 0 ? '&' : '?') + 'p=' + p;
  }
  function setQueryParam(url, k, v){
    url = s(url);
    var re = new RegExp('([?&])' + k.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&') + '=[^&#]*');
    if(v === '' || v === null || v === undefined){
      return url.replace(re, function(_, sep){ return sep === '?' ? '?' : ''; }).replace(/\?&/, '?').replace(/\?$/, '');
    }
    if(re.test(url)) return url.replace(re, '$1' + k + '=' + enc(v));
    return url + (url.indexOf('?') >= 0 ? '&' : '?') + k + '=' + enc(v);
  }
  function zhTag(name){
    var raw = clean(name);
    if(/[\u4e00-\u9fff]/.test(raw)) return raw;
    var k = raw.toLowerCase().replace(/\s+/g, '-');
    return ZH_TAGS[k] || ZH_TAGS[k.replace(/-/g, '_')] || raw;
  }
  function isVideoHref(u){
    return /\/video(?:\.[a-z0-9]+|\d+)\//i.test(s(u));
  }
  function rootProfileUrl(u){
    u = s(u).split('#')[0].split('?')[0].replace(/\/+$/, '');
    u = u.replace(/\/videos\/(?:best|new)(?:\/[^\/]+)?\/\d+$/i, '');
    u = u.replace(/\/videos\/(?:best|new)$/i, '');
    return u.replace(/\/+$/, '');
  }
  function uniqBy(arr, fn){
    var out = [], seen = {}, i, k;
    for(i = 0; i < arr.length; i++){
      k = fn(arr[i]);
      if(!k || seen[k]) continue;
      seen[k] = 1;
      out.push(arr[i]);
    }
    return out;
  }
  function extractBracketArray(html, key){
    var x = s(html), p = x.indexOf(key);
    if(p < 0) return '';
    var i = x.indexOf('[', p);
    if(i < 0) return '';
    var j, depth = 0, q = '', esc = false, ch;
    for(j = i; j < x.length; j++){
      ch = x.charAt(j);
      if(q){ if(esc) esc = false; else if(ch === '\\') esc = true; else if(ch === q) q = ''; continue; }
      if(ch === '"' || ch === "'"){ q = ch; continue; }
      if(ch === '[') depth++;
      else if(ch === ']'){ depth--; if(depth === 0) return x.slice(i, j + 1); }
    }
    return '';
  }

  /* ---------------- Local Store & 4-Dimension Categorized Favorites ---------------- */
  var Store = {
    read: function(key, def){
      try{ var r = getItem(key, ''); return r ? JSON.parse(r) : def; }catch(e){ return def; }
    },
    write: function(key, val){
      try{ setItem(key, JSON.stringify(val)); return true; }catch(e){ return false; }
    },
    list: function(key){
      var a = this.read(key, []);
      return isArr(a) ? a : [];
    },
    putList: function(key, arr, max){
      arr = (arr || []).slice(0, max || 120);
      return this.write(key, arr) || this.write(key, arr.slice(0, 40));
    },
    has: function(key, url){
      var a = this.list(key), i;
      for(i = 0; i < a.length; i++) if(a[i] && a[i].url === url) return true;
      return false;
    },
    remove: function(key, url){
      var a = this.list(key), out = [], i;
      for(i = 0; i < a.length; i++) if(a[i] && a[i].url !== url) out.push(a[i]);
      this.putList(key, out, 120);
    },
    addRecent: function(key, item, max){
      item = item || {};
      if(!item.url) return;
      var a = this.list(key), out = [item], i;
      for(i = 0; i < a.length; i++) if(a[i] && a[i].url !== item.url) out.push(a[i]);
      this.putList(key, out, max || 100);
    },
    searchHist: function(){ return this.list(KEYS.searchHistory); },
    pushSearch: function(q){
      q = clean(q);
      if(!q) return;
      var a = this.searchHist(), out = [q], i;
      for(i = 0; i < a.length; i++) if(a[i] !== q) out.push(a[i]);
      this.putList(KEYS.searchHistory, out, 16);
    },
    clearSearch: function(){ this.putList(KEYS.searchHistory, [], 16); }
  };

  var DEFAULT_GROUP = '默认收藏';
  function favKeyOf(kind){
    if(kind === 'creator' || kind === 'person') return KEYS.favCreator;
    if(kind === 'tag' || kind === 'category') return KEYS.favTag;
    return KEYS.favVideo;
  }
  function normKind(kind){
    if(kind === 'person') return 'creator';
    if(kind === 'category') return 'tag';
    return (kind === 'creator' || kind === 'tag') ? kind : 'video';
  }
  function readAllGroups(){
    var o = Store.read(KEYS.favGroups, {});
    return (o && typeof o === 'object' && !isArr(o)) ? o : {};
  }
  function getFavGroups(kind){
    kind = normKind(kind);
    var o = readAllGroups(), arr = isArr(o[kind]) ? o[kind] : [];
    var out = [DEFAULT_GROUP], seen = {}, i, nm;
    seen[DEFAULT_GROUP] = 1;
    for(i = 0; i < arr.length; i++){
      nm = clean(arr[i]);
      if(nm && !seen[nm] && nm !== '全部'){ seen[nm] = 1; out.push(nm); }
    }
    return out;
  }
  function saveFavGroups(kind, arr){
    kind = normKind(kind);
    var o = readAllGroups(), out = [], seen = {}, i, nm;
    seen[DEFAULT_GROUP] = 1;
    for(i = 0; i < (arr || []).length; i++){
      nm = clean(arr[i]);
      if(nm && !seen[nm] && nm !== '全部'){ seen[nm] = 1; out.push(nm); }
    }
    o[kind] = out;
    Store.write(KEYS.favGroups, o);
    return getFavGroups(kind);
  }
  function addFavGroup(kind, name){
    kind = normKind(kind);
    name = clean(name);
    if(!name || name === DEFAULT_GROUP || name === '全部' || name.length > 24) return { ok: false, message: '分组名无效（1-24字，不能叫全部/默认收藏）' };
    var gs = getFavGroups(kind);
    if(gs.indexOf(name) >= 0) return { ok: false, message: '分组已存在' };
    gs.push(name);
    saveFavGroups(kind, gs);
    return { ok: true, name: name, message: '已新建分组：' + name };
  }
  function renameFavGroup(kind, oldName, newName){
    kind = normKind(kind);
    oldName = clean(oldName); newName = clean(newName);
    if(!oldName || oldName === DEFAULT_GROUP) return { ok: false, message: '默认分组不可重命名' };
    if(!newName || newName === DEFAULT_GROUP || newName === '全部' || newName.length > 24) return { ok: false, message: '新分组名无效' };
    var gs = getFavGroups(kind);
    if(gs.indexOf(newName) >= 0) return { ok: false, message: '目标分组名已存在' };
    var idx = gs.indexOf(oldName);
    if(idx < 0) return { ok: false, message: '原分组不存在' };
    gs[idx] = newName;
    saveFavGroups(kind, gs);
    var k = favKeyOf(kind), list = Store.list(k), i;
    for(i = 0; i < list.length; i++) if(list[i] && list[i].group === oldName) list[i].group = newName;
    Store.putList(k, list, 120);
    return { ok: true, name: newName, message: '已重命名为：' + newName };
  }
  function deleteFavGroup(kind, name){
    kind = normKind(kind);
    name = clean(name);
    if(!name || name === DEFAULT_GROUP) return { ok: false, message: '默认分组不可删除' };
    saveFavGroups(kind, getFavGroups(kind).filter(function(x){ return x !== name; }));
    var k = favKeyOf(kind), list = Store.list(k), i, moved = 0;
    for(i = 0; i < list.length; i++){
      if(list[i] && list[i].group === name){ list[i].group = DEFAULT_GROUP; moved++; }
    }
    Store.putList(k, list, 120);
    return { ok: true, moved: moved, message: '已删除分组，' + moved + ' 项已归回默认收藏' };
  }
  function saveLocalFav(kind, item, groupName){
    kind = normKind(kind);
    item = item || {};
    if(!item.url) return false;
    var k = favKeyOf(kind), g = clean(groupName) || DEFAULT_GROUP;
    var list = Store.list(k), copy = {}, p;
    for(p in item) if(Object.prototype.hasOwnProperty.call(item, p)) copy[p] = item[p];
    copy.group = g;
    if(!copy.time) copy.time = now();
    var out = [copy];
    for(var i = 0; i < list.length; i++){
      if(list[i] && list[i].url === copy.url) continue;
      out.push(list[i]);
    }
    return Store.putList(k, out, 120);
  }
  function moveLocalFav(kind, url, targetGroup){
    var k = favKeyOf(kind), g = clean(targetGroup) || DEFAULT_GROUP;
    var list = Store.list(k), found = false, i;
    for(i = 0; i < list.length; i++) if(list[i] && list[i].url === url){ list[i].group = g; found = true; break; }
    if(found) Store.putList(k, list, 120);
    return found;
  }
  function toggleLocalFav(kind, item, groupName){
    kind = normKind(kind);
    item = item || {};
    if(!item.url) return false;
    var k = favKeyOf(kind);
    if(groupName){ saveLocalFav(kind, item, groupName); return true; }
    if(Store.has(k, item.url)){ Store.remove(k, item.url); return false; }
    saveLocalFav(kind, item, DEFAULT_GROUP);
    return true;
  }
  function favGroupOf(kind, url){
    var list = Store.list(favKeyOf(kind)), i;
    for(i = 0; i < list.length; i++) if(list[i] && list[i].url === url) return clean(list[i].group) || DEFAULT_GROUP;
    return '';
  }

  /* ---------------- Preferences & Safe X5 Session ---------------- */
  function prefQuality(){ return clean(getItem(KEYS.prefQuality, 'auto')) || 'auto'; }
  function coverLayout(){
    var v = clean(getItem(KEYS.coverLayout, 'movie_2'));
    return (v === 'movie_3' || v === 'movie_1_left_pic') ? v : 'movie_2';
  }
  function rawLiveCookie(){
    var b = base(), urls = [b + '/account', b + '/', b], best = '', i, x;
    for(i = 0; i < urls.length; i++){
      try{ x = clean(getCookie(urls[i])); }catch(e){ x = ''; }
      if(x && x.length > best.length) best = x;
    }
    return best;
  }
  function authEnabled(){ return getItem(KEYS.authEnabled, '0') === '1'; }
  function savedCookie(){ return authEnabled() ? clean(getItem(KEYS.authCookie, '')) : ''; }
  function disableSession(){ setItem(KEYS.verifiedSession, '0'); }
  function activeCookie(){
    if(!authEnabled() || getItem(KEYS.verifiedSession, '0') !== '1') return '';
    if(getItem(KEYS.verifiedBase, '') !== base()) return '';
    var saved = savedCookie(), live = rawLiveCookie();
    if(live && live !== saved){
      setItem(KEYS.authCookie, live);
      setItem(KEYS.authSession, hash(live + '|' + live.length));
      return live;
    }
    return live || saved;
  }
  function accountReady(){ return !!activeCookie(); }
  function accountIdentityReady(){
    return !!activeCookie() && getItem(KEYS.manualBound, '0') === '1' && clean(getItem(KEYS.accountName, '')).length >= 2;
  }
  function accountName(){ return accountIdentityReady() ? clean(getItem(KEYS.accountName, '')) : ''; }
  function isBadHtml(body){
    var x = s(body);
    if(!x || x.length < 180) return true;
    return /just a moment\.\.\.|cf-chl-|attention required! \| cloudflare/i.test(x);
  }
  function detectAccountName(html){
    var x = s(html), m;
    var pats = [
      /href=["']\/profiles\/([^"'\/?#]+)["'][^>]*class=["'][^"']*(?:account|profile|user)[^"']*["']/i,
      /class=["'][^"']*(?:account|user|profile|logged)[^"']*["'][\s\S]{0,400}?href=["']\/profiles\/([^"'\/?#]+)["']/i,
      /data-(?:username|user-name|login)=["']([^"']{2,48})["']/i,
      /"(?:username|login)"\s*:\s*"([^"]{2,48})"/i
    ];
    for(var i = 0; i < pats.length; i++){
      m = x.match(pats[i]);
      if(m && m[1]){
        var nm = clean(decodeHtml(safeDecode(m[1])));
        if(nm && !/^(?:login|signin|account|guest|anonymous)$/i.test(nm)) return nm;
      }
    }
    return '';
  }
  function isLoggedInAccountHtml(html){
    var x = s(html);
    if(isBadHtml(x)) return false;
    if(/id=["']signin-form["']/i.test(x)) return false;
    return /\/account\/(?:logout|signout|profile|edit|settings|playlists|subscriptions)|logout|sign\s*out|my\s*account|my\s*profile|退出|注销|我的账号|个人资料/i.test(x);
  }
  function saveWebLogin(cookieStr, detectedName, baseUrl){
    var ck = clean(cookieStr);
    if(!ck) return { ok: false, name: '', message: '未读取到有效 Cookie' };
    var targetBase = clean(baseUrl || base()).replace(/\/+$/, '') || base();
    setItem(KEYS.authCookie, ck);
    setItem(KEYS.authEnabled, '1');
    setItem(KEYS.authSession, hash(ck + '|' + ck.length));
    setItem(KEYS.verifiedBase, targetBase);
    setItem(KEYS.verifiedSession, '1');
    var nm = clean(detectedName);
    if(nm && nm.length >= 2 && nm.length <= 64){
      setItem(KEYS.accountName, nm);
      setItem(KEYS.manualBound, '1');
    }
    return {
      ok: true,
      name: nm || accountName(),
      message: nm ? ('已登录并同步：' + nm) : '已登录并同步 XVideos 会话'
    };
  }
  function syncWebCookie(manualCookie){
    var ck = clean(manualCookie) || rawLiveCookie() || savedCookie();
    if(!ck){
      disableSession();
      return { ok: false, message: '未读取到登录 Cookie，请先完成网页登录或手动粘贴 Cookie' };
    }
    var page = '';
    try{
      page = s(fetch(base() + '/account', {
        timeout: 12000,
        headers: { 'User-Agent': UA, 'Referer': base() + '/', 'Cookie': ck, 'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8' }
      }));
    }catch(e){}
    if(isLoggedInAccountHtml(page)){
      return saveWebLogin(ck, detectAccountName(page), base());
    }
    if(/id=["']signin-form["']/i.test(page)){
      disableSession();
      return { ok: false, message: '官网仍处于未登录状态，请在官方页面完成登录后再同步' };
    }
    if(clean(manualCookie) && /session_token\s*=/i.test(ck) && !isBadHtml(page)){
      var saved = saveWebLogin(ck, detectAccountName(page), base());
      if(!saved.name) saved.message = '已保存 Cookie，可前往「我的账号」绑定用户名';
      return saved;
    }
    return { ok: false, message: '无法确认登录状态，请核对官方登录或网络后重试' };
  }
  function webViewLoginRule(){
    var loginUrl = base() + '/account';
    var originUrl = originOf(loginUrl);
    return $(loginUrl).rule(function(url, orig){
      setPageTitle('登录 XVideos');
      var d = [];
      d.push({
        col_type: 'x5_webview_single',
        url: url,
        desc: 'list&&screen',
        extra: {
          showProgress: true,
          js: $.toString(function(u, o){
            function pickCookie(){
              var best = '', list = [];
              try{ list.push(String(fba.getCookie(u) || '')); }catch(e){}
              try{ list.push(String(fba.getCookie(o + '/') || '')); }catch(e){}
              try{ list.push(String(document.cookie || '')); }catch(e){}
              for(var i = 0; i < list.length; i++){
                var c = list[i].replace(/^\s+|\s+$/g, '');
                if(c.length > best.length) best = c;
              }
              return best;
            }
            function pickUser(){
              try{
                var a = document.querySelector('a[href*="/account/profile"], .user-menu a[href*="/profiles/"]');
                if(a && a.textContent) return String(a.textContent).replace(/^\s+|\s+$/g, '');
              }catch(e){}
              return '';
            }
            function poll(){
              try{
                var hasForm = !!document.getElementById('signin-form');
                var body = String(document.documentElement ? document.documentElement.innerHTML : '');
                var logged = !hasForm && (/\/account\/(?:signout|logout|profile|edit|playlists|subscriptions)/i.test(body) || /class=["'][^"']*user-logged/i.test(body));
                if(logged){
                  var co = pickCookie();
                  if(co){
                    var uname = pickUser();
                    fba.parseLazyRule($$$().lazyRule(function(ck, nm, org){
                      try{
                        var r = $.require('xvideos').saveWebLogin(ck, nm, org);
                        if(typeof toast === 'function') toast(r.message);
                      }catch(e){
                        if(typeof toast === 'function') toast('保存登录态失败：' + String(e && e.message || e));
                      }
                      back(true);
                    }, co, uname, o));
                    return;
                  }
                }
              }catch(e){}
              setTimeout(poll, 700);
            }
            poll();
          }, url, originUrl)
        }
      });
      setResult(d);
    }, loginUrl, originUrl);
  }
  function setAccountName(n){
    n = clean(n);
    if(n.length < 2 || n.length > 64 || !activeCookie()) return '';
    setItem(KEYS.accountName, n);
    setItem(KEYS.manualBound, '1');
    return n;
  }
  function logoutLocal(){
    disableSession();
    setItem(KEYS.manualBound, '0');
    setItem(KEYS.authEnabled, '0');
    setItem(KEYS.authCookie, '');
    setItem(KEYS.authSession, '');
    setItem(KEYS.verifiedBase, '');
    return true;
  }

  /* ---------------- HTTP Layer ---------------- */
  var _memCache = {};
  function makeHeaders(ref, auth, accept, ajax){
    var h = {
      'User-Agent': UA,
      'Referer': ref || (base() + '/'),
      'Origin': originOf(ref || base()),
      'Accept': accept || 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8'
    };
    if(ajax) h['X-Requested-With'] = 'XMLHttpRequest';
    var ck = auth ? activeCookie() : '';
    if(ck) h.Cookie = ck;
    return h;
  }
  function fetchHtml(url, opt){
    opt = opt || {};
    var ttl = opt.ttl === undefined ? 120000 : opt.ttl;
    var key = (opt.auth ? 'a:' : 'p:') + (opt.method || 'GET') + ':' + url;
    var cached = _memCache[key];
    if(!opt.force && cached && now() - cached.t < ttl && cached.body){
      return { ok: true, body: cached.body, url: url, source: 'mem', error: '' };
    }
    var reqOpt = {
      timeout: opt.timeout || 15000,
      headers: makeHeaders(opt.ref || url, !!opt.auth, opt.accept, !!opt.ajax)
    };
    if(opt.method && opt.method.toUpperCase() === 'POST'){
      reqOpt.method = 'POST';
      reqOpt.headers['Content-Type'] = 'application/x-www-form-urlencoded; charset=UTF-8';
      reqOpt.body = opt.body || '';
    }
    var body = '', err = '';
    try{ body = s(fetch(url, reqOpt)); }catch(e){ err = s(e && e.message || e); }
    var ok = opt.raw ? !!body : !isBadHtml(body);
    if(ok){
      if(body.length < 1800000) _memCache[key] = { t: now(), body: body };
      return { ok: true, body: body, url: url, source: 'net', error: '' };
    }
    if(cached && cached.body) return { ok: true, body: cached.body, url: url, source: 'stale', error: err };
    return { ok: false, body: body, url: url, source: 'net', error: err || '页面返回异常或需要验证' };
  }
  function clearMemCache(){ _memCache = {}; }

  /* ---------------- 2026 Live XVideos Parsers (Exported for Tests) ---------------- */
  function parseVideos(html, pageRef){
    var x = s(html), ref = pageRef || base();
    var out = [], seen = {};
    var blocks = x.split(/<div\b[^>]*class=["'][^"']*(?:frame-block|thumb-block)[^"']*["']/i);
    var i;
    for(i = 1; i < blocks.length; i++){
      var blk = blocks[i];
      if(/thumb-block-profile/i.test(blk.slice(0, 120))) continue;
      var aM = blk.match(/<a\b[^>]*href=["']([^"']*\/video(?:\.[a-z0-9]+|\d+)\/[^"'?#]+)["'][^>]*>/i);
      if(!aM) continue;
      var href = absUrl(aM[1], ref);
      if(!href || !isVideoHref(href)) continue;
      var eidM = href.match(/\/video\.([a-z0-9]+)\//i) || href.match(/\/video(\d+)\//i);
      var key = eidM ? eidM[1] : href;
      if(seen[key]) continue;
      var cover = pickImgPreferJpg(blk, ref);
      if(!cover) continue;
      var titleM = blk.match(/<p\b[^>]*class=["'][^"']*title[^"']*["'][^>]*>[\s\S]{0,240}?<a\b[^>]*>([\s\S]{1,300}?)<\/a>/i)
        || blk.match(/<a\b[^>]*class=["'][^"']*title[^"']*["'][^>]*>([\s\S]{1,300}?)<\/a>/i)
        || blk.match(/<a\b[^>]*title=["']([^"']{2,220})["'][^>]*>/i)
        || blk.match(/<img\b[^>]*\balt=["']([^"']{2,220})["']/i);
      var title = titleM ? stripTags(titleM[1]) : '';
      if(!title) continue;
      var durM = blk.match(/class=["'][^"']*duration[^"']*["'][^>]*>([^<]+)</i);
      var vwM = blk.match(/([\d.,]+\s*[KMBkmb]?)\s*<span[^>]*class=["'][^"']*sprfluous|([\d.,]+\s*[KMBkmb]?)\s*views?/i);
      var qM = blk.match(/class=["'][^"']*video-hd-mark[^"']*["'][^>]*>([^<]+)</i);
      var pvvM = blk.match(/\bdata-pvv=["']([^"']+)["']/i) || blk.match(/"previewVideo"\s*:\s*"([^"]+)"/i);
      var upM = blk.match(/<span\b[^>]*class=["'][^"']*name["'][^>]*>([^<]{1,60})<\/span>/i);
      var upHrefM = blk.match(/class=["'][^"']*metadata[^"']*["'][\s\S]{0,500}?<a\b[^>]*href=["'](\/(?:models|pornstars|channels|amateur-channels|profiles)\/[^"'?#]+|\/[a-z0-9_-]{3,40})["']/i);
      seen[key] = 1;
      out.push({
        id: key,
        type: 'video',
        url: href,
        title: title,
        cover: cover,
        duration: durM ? clean(durM[1]) : '',
        views: vwM ? clean(vwM[1] || vwM[2]) : '',
        quality: qM ? clean(qM[1]).toUpperCase() : '',
        preview: pvvM ? absUrl(pvvM[1], ref) : '',
        uploader: upM ? { name: clean(decodeHtml(upM[1])), url: upHrefM ? absUrl(upHrefM[1], ref) : '' } : null
      });
    }
    return out;
  }

  function parseApiVideos(jsonStr, ref){
    var j = null;
    try{ j = typeof jsonStr === 'string' ? JSON.parse(jsonStr.replace(/^\uFEFF/, '')) : jsonStr; }catch(e){ return { items: [], total: 0, perPage: 36 }; }
    if(!j || typeof j !== 'object') return { items: [], total: 0, perPage: 36 };
    var arr = isArr(j) ? j : (isArr(j.videos) ? j.videos : []);
    var out = [], seen = {}, i, o, u, title, cover;
    for(i = 0; i < arr.length; i++){
      o = arr[i] || {};
      var candU = o.u ? absUrl(o.u, ref) : '';
      if(candU && !isVideoHref(candU) && o.eid){
        var slugM = s(o.u).match(/\/([^\/?#]+)$/);
        candU = originOf(ref || base()) + '/video.' + o.eid + '/' + (slugM ? slugM[1] : '_');
      }
      u = (candU && isVideoHref(candU)) ? candU : (o.eid ? (originOf(ref || base()) + '/video.' + o.eid + '/_') : '');
      if(!u || !isVideoHref(u) || seen[u]) continue;
      title = clean(decodeHtml(o.tf || o.t || o.title || o.name || ''));
      cover = pickBestCover([o.il, o.i, o.thumbnail_url, o.img], ref);
      if(!title || !cover) continue;
      seen[u] = 1;
      out.push({
        id: s(o.eid || o.id || u),
        type: 'video',
        url: u,
        title: title,
        cover: cover,
        duration: clean(o.d || o.duration || ''),
        views: clean(o.views || o.n || ''),
        quality: o.hp ? '1080P' : (o.hm ? '720P' : ''),
        preview: (o.pvv || o.ipu) ? absUrl(o.pvv || o.ipu, ref) : '',
        uploader: o.pn ? { name: clean(decodeHtml(o.pn)), url: o.pu ? absUrl(o.pu, ref) : '' } : null
      });
    }
    return {
      items: out,
      total: parseInt(j.nb_videos || j.total || 0, 10) || 0,
      perPage: parseInt(j.nb_per_page || 36, 10) || 36
    };
  }

  function normQuality(h){
    h = parseInt(h, 10) || 0;
    if(h >= 2000) return 2160;
    if(h >= 1000) return 1080;
    if(h >= 680) return 720;
    if(h >= 440) return 480;
    if(h >= 320) return 360;
    if(h >= 200) return 240;
    return h;
  }
  function parseMasterM3u8(text, masterUrl){
    var lines = s(text).split(/\r?\n/), out = [], i, line, nextLine, q = 0, name = '', resM, nameM, bw = 0;
    for(i = 0; i < lines.length; i++){
      line = trim(lines[i]);
      if(line.indexOf('#EXT-X-STREAM-INF:') !== 0) continue;
      nextLine = '';
      for(var j = i + 1; j < lines.length; j++){
        var cand = trim(lines[j]);
        if(cand && cand.charAt(0) !== '#'){ nextLine = cand; break; }
      }
      if(!nextLine) continue;
      resM = line.match(/RESOLUTION=(\d+)x(\d+)/i);
      nameM = line.match(/NAME="([^"]+)"/i);
      var bwM = line.match(/BANDWIDTH=(\d+)/i);
      var rawQ = nameM ? (parseInt(nameM[1], 10) || 0) : 0;
      if(!rawQ && resM) rawQ = parseInt(resM[2], 10) || 0;
      q = normQuality(rawQ);
      bw = bwM ? (parseInt(bwM[1], 10) || 0) : 0;
      name = q ? (q + 'P') : (nameM ? nameM[1].toUpperCase() : 'HLS');
      out.push({ url: absUrl(nextLine, masterUrl), quality: q, bandwidth: bw, name: name, format: 'hls' });
    }
    var byQ = {}, dedup = [];
    for(i = 0; i < out.length; i++){
      var it = out[i];
      if(it.quality > 0){
        if(!byQ[it.quality] || it.bandwidth > byQ[it.quality].bandwidth) byQ[it.quality] = it;
      } else {
        dedup.push(it);
      }
    }
    for(var qk in byQ) if(Object.prototype.hasOwnProperty.call(byQ, qk)) dedup.push(byQ[qk]);
    dedup.sort(function(a, b){ return (b.quality - a.quality) || (b.bandwidth - a.bandwidth); });
    return dedup;
  }

  function parseDetail(html, url){
    var x = s(html), u = url || base();
    var vidIdM = x.match(/id_video\s*:\s*(\d+)/i) || x.match(/new\s+HTML5Player\([^,]+,\s*['"](\d+)['"]/i);
    var vidId = vidIdM ? vidIdM[1] : '';
    var titleM = x.match(/setVideoTitle\(\s*['"]([^'"]+)['"]\s*\)/i);
    var title = clean(decodeHtml(titleM ? titleM[1] : (meta(x, 'og:title') || '').replace(/\s*-\s*XVIDEOS.*$/i, '')));
    if(!title){
      var h1 = x.match(/<h2\b[^>]*class=["'][^"']*page-title[^"']*["'][^>]*>([\s\S]{1,400}?)<\/h2>/i);
      if(h1) title = stripTags(h1[1]);
    }
    var ogImg = meta(x, 'og:image');
    var tStd = x.match(/setThumbUrl\(\s*['"]([^'"]+)['"]\s*\)/i);
    var t169 = x.match(/setThumbUrl169\(\s*['"]([^'"]+)['"]\s*\)/i);
    var cover = pickBestCover([ogImg, tStd && tStd[1], t169 && t169[1]], u);

    var hlsM = x.match(/setVideoHLS\(\s*['"]([^'"]+)['"]\s*\)/i);
    var highM = x.match(/setVideoUrlHigh\(\s*['"]([^'"]+)['"]\s*\)/i);
    var lowM = x.match(/setVideoUrlLow\(\s*['"]([^'"]+)['"]\s*\)/i);
    var pvvM = x.match(/\bsetVideoPreview\(\s*['"]([^'"]+)['"]\s*\)/i) || x.match(/\bdata-pvv=["']([^"']+)["']/i);
    var durM = x.match(/class=["'][^"']*duration[^"']*["'][^>]*>([^<]+)</i) || x.match(/meta[^>]*property=["']video:duration["'][^>]*content=["'](\d+)["']/i);
    var duration = durM ? clean(durM[1]) : '';
    if(/^\d+$/.test(duration)){
      var sec = parseInt(duration, 10);
      duration = Math.floor(sec / 60) + ':' + ((sec % 60 < 10) ? '0' : '') + (sec % 60);
    }
    var vwM = x.match(/id=["']v-views["'][^>]*>[\s\S]{0,120}?<strong[^>]*>([^<]+)<\/strong>/i);
    var rateM = x.match(/class=["'][^"']*rating-good-perc[^"']*["'][^>]*>([^<]+)</i);
    var rating = rateM ? clean(rateM[1]) : '';
    if(rating && /^\d+(?:\.\d+)?$/.test(rating)) rating += '%';

    // Uploader / channel (with subscriber count)
    var uploader = null;
    var upBlkM = x.match(/<(?:li|div)\b[^>]*class=["'][^"']*main-uploader[^"']*["'][^>]*>([\s\S]{1,1000}?)<\/(?:li|div)>/i);
    if(upBlkM){
      var upBlk = upBlkM[1];
      var upHrefM = upBlk.match(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]{1,600}?)<\/a>/i);
      if(upHrefM){
        var upInner = upHrefM[2];
        var subM = upInner.match(/class=["'][^"']*count["'][^>]*>([^<]+)</i) || upBlk.match(/class=["'][^"']*count["'][^>]*>([^<]+)</i);
        var subs = subM ? clean(decodeHtml(subM[1])) : '';
        var upName = stripTags(upInner.replace(/<span\b[^>]*class=["'][^"']*user-subscribe[\s\S]*$/i, ''));
        if(upName){
          uploader = { type: 'creator', url: absUrl(upHrefM[1], u), name: upName, avatar: '', desc: subs ? (subs + ' 订阅 · 点击进入主页') : '创作者主页' };
        }
      }
    }
    if(!uploader){
      var upM = x.match(/class=["'][^"']*video-metadata[^"']*["'][^>]*>[\s\S]{0,1200}?<a\b[^>]*href=["'](\/(?:models|pornstars|channels|profiles)\/[^"'?#]+|\/[a-z0-9_-]{3,40})["'][^>]*>[\s\S]{0,120}?class=["'][^"']*name["'][^>]*>([^<]+)/i);
      if(upM){
        uploader = { type: 'creator', url: absUrl(upM[1], u), name: stripTags(upM[2]), avatar: '', desc: '创作者主页' };
      }
    }

    // Co-starring models / pornstars
    var models = [], mRe = /<li\b[^>]*class=["'][^"']*model[^"']*["'][^>]*>([\s\S]{1,800}?)<\/li>/ig, mm;
    while((mm = mRe.exec(x))){
      var ma = mm[1].match(/<a\b[^>]*href=["']([^"'?#]+)["'][^>]*>([\s\S]{1,400}?)<\/a>/i);
      if(!ma) continue;
      var mUrl = absUrl(ma[1], u);
      if(!mUrl || (uploader && mUrl === uploader.url)) continue;
      var mName = stripTags(ma[2].replace(/<span\b[^>]*class=["'][^"']*user-subscribe[\s\S]*$/i, ''));
      if(!mName || mName.length > 60) continue;
      models.push({ type: 'creator', name: mName, url: mUrl });
    }
    models = uniqBy(models, function(z){ return z.url; }).slice(0, 12);

    // Tags
    var tags = [], tRe = /<a\b[^>]*href=["'](\/tags\/[^"'?#]+)["'][^>]*>([^<]{1,40})<\/a>/ig, tm;
    while((tm = tRe.exec(x))){
      var tn = clean(decodeHtml(tm[2]));
      if(!tn || tn.length <= 1 || /^tags$/i.test(tn)) continue;
      tags.push({ name: zhTag(tn), rawName: tn, url: absUrl(tm[1], u) });
    }
    tags = uniqBy(tags, function(z){ return z.url; }).slice(0, 24);

    // Related videos (prefer video_related JSON array)
    var related = [];
    var relRaw = extractBracketArray(x, 'video_related');
    if(relRaw){
      try{ related = parseApiVideos({ videos: JSON.parse(relRaw) }, u).items.slice(0, 24); }catch(e){}
    }
    if(!related.length){
      related = parseVideos(x, u).filter(function(v){ return v.url !== u; }).slice(0, 24);
    }

    return {
      vidId: vidId,
      url: u,
      title: title || '视频',
      cover: cover,
      duration: duration,
      views: vwM ? clean(vwM[1]) : '',
      rating: rating,
      uploader: uploader,
      models: models,
      tags: tags,
      hlsUrl: hlsM ? absUrl(hlsM[1], u) : '',
      mp4High: highM ? absUrl(highM[1], u) : '',
      mp4Low: lowM ? absUrl(lowM[1], u) : '',
      previewUrl: pvvM ? absUrl(pvvM[1], u) : '',
      related: related
    };
  }

  function parseCommentsJson(jsonStr, ref){
    var j = null;
    try{ j = typeof jsonStr === 'string' ? JSON.parse(jsonStr) : jsonStr; }catch(e){ return []; }
    var postsObj = j && j.posts && j.posts.posts ? j.posts.posts : null;
    if(!postsObj || typeof postsObj !== 'object') return [];
    var out = [], k, p;
    for(k in postsObj){
      if(!Object.prototype.hasOwnProperty.call(postsObj, k)) continue;
      p = postsObj[k] || {};
      var msg = clean(decodeHtml(p.message || ''));
      if(!msg) continue;
      out.push({
        id: s(p.id || k),
        author: clean(decodeHtml(p.name || p.profile || '用户')),
        avatar: p.pic ? absUrl(p.pic, ref) : '',
        content: msg,
        time: clean(p.time_diff || p.date || ''),
        country: clean(p.country_name || ''),
        likes: p.votes && p.votes.nbf ? s(p.votes.nbf) : '',
        profileUrl: p.url ? absUrl(p.url, ref) : ''
      });
    }
    return out;
  }

  function parseCreators(html, ref){
    var x = s(html), u = ref || base(), out = [], seen = {};
    var blocks = x.split(/<div\b[^>]*class=["'][^"']*thumb-block-profile[^"']*["']/i);
    var i;
    for(i = 1; i < blocks.length; i++){
      var blk = blocks[i].slice(0, 3500);
      var aM = blk.match(/<a\b[^>]*href=["']([^"'?#]+)["']/i);
      if(!aM) continue;
      var href = absUrl(aM[1], u);
      if(!href || seen[href] || /^https?:\/\/[^\/]+\/?$/.test(href)) continue;
      // Extract real JPG inside document.write(xv.thumbs.replaceThumbUrl('...')) or direct img
      var imgM = blk.match(/https?:\\?\/\\?\/thumb[^'"\\s)]+\.(?:jpg|jpeg|png)/i);
      var cover = imgM ? absUrl(imgM[0].replace(/\\\//g, '/'), u) : pickImgPreferJpg(blk, u);
      var nmM = blk.match(/class=["'][^"']*profile-name[^"']*["'][^>]*>[\s\S]{0,160}?<a\b[^>]*>([\s\S]{1,120}?)<\/a>/i)
        || blk.match(/<p\b[^>]*class=["'][^"']*profile-name[^"']*["'][^>]*>([\s\S]{1,160}?)<\/p>/i)
        || blk.match(/id=["']profile_([^"']+)["']/i);
      var name = nmM ? stripTags(nmM[1]) : '';
      if(!name){
        var seg = href.replace(/\/+$/, '').split('/').pop();
        name = clean(safeDecode(seg).replace(/[-_]+/g, ' '));
      }
      if(!name || name.length > 60) continue;
      var cntM = blk.match(/class=["'][^"']*with-sub["'][^>]*>([\s\S]{0,120}?)<\/span>/i)
        || blk.match(/([\d.,]+)\s*(?:videos?|个视频)/i);
      var desc = cntM ? stripTags(cntM[1]) : '';
      seen[href] = 1;
      out.push({ type: 'creator', url: href, name: name, avatar: cover, desc: desc });
    }
    return out;
  }

  function parseTags(html, ref){
    var x = s(html), u = ref || base(), out = [], seen = {};
    var re = /<a\b[^>]*href=["'](\/tags\/([a-z0-9][a-z0-9_-]{1,40}))["'][^>]*>([\s\S]{1,140}?)<\/a>/ig, m;
    while((m = re.exec(x))){
      var path = m[1], slug = m[2], inner = m[3];
      if(/^[a-z]$/i.test(slug) || slug === '09') continue;
      var url = originOf(u) + path;
      if(seen[url]) continue;
      var cntM = inner.match(/class=["'][^"']*navbadge[^"']*["'][^>]*>([^<]+)</i);
      var rawName = stripTags(inner.replace(/<span[^>]*class=["'][^"']*navbadge[^"']*["'][^>]*>[\s\S]*?<\/span>/i, ''));
      if(!rawName || rawName.length > 40) continue;
      seen[url] = 1;
      out.push({ type: 'tag', name: zhTag(rawName), rawName: rawName, slug: slug, url: url, count: cntM ? clean(cntM[1]) : '' });
    }
    return out;
  }

  /* ---------------- PlayModel Builder (HLS Master Expanded + Referer/Origin/UA) ---------------- */
  function buildPlayModel(pageUrlRef, sources, prefQ){
    var list = (sources || []).slice();
    if(!list.length) return '';
    var pq = prefQ || prefQuality();
    var target = parseInt(pq, 10) || 0;
    list.sort(function(a, b){
      if(pq === 'mp4_high'){
        if(a.format === 'mp4_high' && b.format !== 'mp4_high') return -1;
        if(b.format === 'mp4_high' && a.format !== 'mp4_high') return 1;
      } else if(pq === 'mp4_low'){
        if(a.format === 'mp4_low' && b.format !== 'mp4_low') return -1;
        if(b.format === 'mp4_low' && a.format !== 'mp4_low') return 1;
      } else if(target > 0){
        if(a.quality === target && b.quality !== target) return -1;
        if(b.quality === target && a.quality !== target) return 1;
      }
      return (b.quality || 0) - (a.quality || 0);
    });
    var orig = originOf(pageUrlRef || base());
    var urls = [], names = [], headers = [], i;
    for(i = 0; i < list.length; i++){
      urls.push(list[i].url);
      names.push(list[i].name);
      headers.push({ 'Referer': pageUrlRef || (orig + '/'), 'Origin': orig, 'User-Agent': UA });
    }
    return JSON.stringify({ urls: urls, names: names, headers: headers });
  }

  function resolveStreamsFromDetail(det){
    var sources = [];
    if(det.hlsUrl){
      var m3 = fetchHtml(det.hlsUrl, { raw: true, ttl: 60000, ref: det.url, accept: 'application/vnd.apple.mpegurl,*/*' });
      if(m3.ok && m3.body.indexOf('#EXTM3U') >= 0){
        var subs = parseMasterM3u8(m3.body, det.hlsUrl);
        for(var i = 0; i < subs.length; i++) sources.push(subs[i]);
      }
      sources.push({ url: det.hlsUrl, quality: 1, name: '自适应', format: 'hls_master' });
    }
    if(det.mp4High) sources.push({ url: det.mp4High, quality: 0, name: 'MP4高清', format: 'mp4_high' });
    if(det.mp4Low && det.mp4Low !== det.mp4High) sources.push({ url: det.mp4Low, quality: 0, name: 'MP4标清', format: 'mp4_low' });
    return sources;
  }

  function resolvePlay(videoUrl, prefQ){
    videoUrl = absUrl(videoUrl, base());
    if(!videoUrl) return 'toast://缺少视频地址';
    var r = fetchHtml(videoUrl, { ttl: 120000, auth: accountReady(), ref: base() + '/' });
    var det = r.ok ? parseDetail(r.body, videoUrl) : null;
    if(!det || (!det.hlsUrl && !det.mp4High && !det.mp4Low)){
      r = fetchHtml(videoUrl, { ttl: 0, force: true, auth: accountReady(), ref: base() + '/' });
      det = r.ok ? parseDetail(r.body, videoUrl) : null;
    }
    if(det){
      var streams = resolveStreamsFromDetail(det);
      if(streams.length) return buildPlayModel(videoUrl, streams, prefQ);
    }
    return 'video://' + videoUrl;
  }

  /* ---------------- UI Helpers (Crimson #E31B23) ---------------- */
  function tab(title, active, url, colType){
    return {
      title: title,
      url: url,
      col_type: colType || 'scroll_button',
      extra: { lineVisible: false, backgroundColor: active ? BRAND : IDLE, textColor: active ? '#FFFFFF' : '' }
    };
  }
  function section(d, title, rightUrl, rightDesc){
    d.push({
      title: title,
      desc: rightDesc || '',
      pic_url: rightUrl ? RIGHT : '',
      img: rightUrl ? RIGHT : '',
      col_type: rightUrl ? 'text_icon' : 'text_1',
      url: rightUrl || 'hiker://empty',
      extra: { lineVisible: false }
    });
  }
  function emptyBox(d, title, desc, webUrl){
    d.push({ title: title, desc: desc || '', col_type: 'text_center_1', url: 'hiker://empty', extra: { lineVisible: false } });
    if(webUrl) d.push({ title: '在官方网页打开核对', desc: webUrl, col_type: 'text_1', url: 'web://' + webUrl, extra: { lineVisible: false } });
  }
  function playLazy(videoUrl, q){
    return $('#noLoading#').lazyRule(function(u, pq){
      try{ return $.require('xvideos').resolvePlay(u, pq); }catch(e){ return 'toast://播放失败：' + String(e && e.message || e); }
    }, videoUrl, q || '');
  }
  function toggleLocalFavLazy(kind, item){
    var gs = getFavGroups(kind);
    var already = Store.has(favKeyOf(kind), item.url);
    if(gs.length <= 1 && !already){
      return $('#noLoading#').lazyRule(function(k, raw){
        try{
          var on = $.require('xvideos').toggleLocal(k, JSON.parse(raw));
          refreshPage(false);
          return 'toast://' + (on ? '已加入默认收藏' : '已取消收藏');
        }catch(e){ return 'toast://操作失败'; }
      }, kind, JSON.stringify(item));
    }
    var opts = gs.slice();
    if(already) opts.push('取消收藏');
    return $(opts, 2).select(function(k, raw){
      var choice = String(input || '');
      if(!choice) return 'hiker://empty';
      var obj = JSON.parse(raw);
      if(choice === '取消收藏'){
        $.require('xvideos').removeLocalFav(k, obj.url);
        refreshPage(false);
        return 'toast://已取消收藏';
      }
      $.require('xvideos').saveLocalFav(k, obj, choice);
      refreshPage(false);
      return 'toast://已收藏至「' + choice + '」';
    }, kind, JSON.stringify(item));
  }
  function favActionJs(kind, item){
    return $.toString(function(k, raw){
      try{
        var on = $.require('xvideos').toggleLocal(k, JSON.parse(raw));
        return 'toast://' + (on ? '已加入本地收藏' : '已取消本地收藏');
      }catch(e){ return 'toast://操作失败'; }
    }, kind, JSON.stringify(item));
  }

  function renderVideoCard(v, colType){
    var parts = [];
    if(v.quality) parts.push(v.quality);
    if(v.duration) parts.push(v.duration);
    if(v.views) parts.push(v.views);
    var desc = parts.join(' · ');
    var favObj = { type: 'video', url: v.url, title: v.title, cover: v.cover, desc: desc, time: now() };
    var lc = [
      { title: '▶ 立即播放', js: $.toString(function(u){ try{ return $.require('xvideos').resolvePlay(u, ''); }catch(e){ return 'toast://播放失败'; } }, v.url) }
    ];
    if(v.preview){
      lc.push({ title: '🎬 预览片段', js: $.toString(function(pv, ref){ return JSON.stringify({ urls: [pv], names: ['预览片段'], headers: [{ 'Referer': ref, 'Origin': ref.replace(/^(https?:\/\/[^\/]+).*$/, '$1'), 'User-Agent': 'Mozilla/5.0' }] }); }, v.preview, v.url) });
    }
    lc.push({ title: Store.has(KEYS.favVideo, v.url) ? '取消本地收藏' : '⭐ 本地收藏', js: favActionJs('video', favObj) });
    if(v.uploader && v.uploader.url){
      lc.push({ title: '👤 ' + v.uploader.name, js: $.toString(function(u, nm){ return 'hiker://page/xvideosProfile?page=fypage&rule=&simple=true&u=' + encodeURIComponent(u) + '&n=' + encodeURIComponent(nm); }, v.uploader.url, v.uploader.name) });
    }
    lc.push({ title: '📋 复制链接', js: $.toString(function(u){ try{ if(typeof setClipBoard==='function') setClipBoard(u); else if(typeof copy==='function') copy(u); }catch(e){} return 'toast://已复制链接'; }, v.url) });
    return {
      title: v.title,
      desc: desc,
      pic_url: imgWithRef(v.cover, v.url),
      img: imgWithRef(v.cover, v.url),
      col_type: colType || coverLayout(),
      url: pageUrl('xvideosDetail', { u: v.url, n: v.title }),
      extra: { lineVisible: false, xv_u: v.url, xv_n: v.title, xv_im: v.cover || '', pageTitle: v.title, longClick: lc }
    };
  }
  function renderVideos(d, list, colType){
    for(var i = 0; i < (list || []).length; i++) d.push(renderVideoCard(list[i], colType));
  }
  function renderCreatorCard(c){
    var av = imgWithRef(c.avatar, c.url) || localIcon('creators');
    var favObj = { type: 'creator', url: c.url, title: c.name, cover: c.avatar || '', desc: c.desc || '', time: now() };
    return {
      title: c.name,
      desc: c.desc || '',
      pic_url: av,
      img: av,
      col_type: 'avatar',
      url: pageUrl('xvideosProfile', { u: c.url, n: c.name, im: c.avatar || '' }),
      extra: {
        lineVisible: false,
        xv_u: c.url,
        xv_n: c.name,
        xv_im: c.avatar || '',
        pageTitle: c.name,
        longClick: [
          { title: Store.has(KEYS.favCreator, c.url) ? '取消收藏创作者' : '⭐ 收藏创作者', js: favActionJs('creator', favObj) },
          { title: '📋 复制主页链接', js: $.toString(function(u){ try{ setClipBoard(u); }catch(e){} return 'toast://已复制'; }, c.url) }
        ]
      }
    };
  }
  function renderTagChip(tg, colType){
    var favObj = { type: 'tag', url: tg.url, title: tg.name, desc: tg.count || '分类标签', time: now() };
    return {
      title: tg.name + (tg.count ? (' (' + tg.count + ')') : ''),
      col_type: colType || 'flex_button',
      url: pageUrl('xvideosTag', { u: tg.url, n: tg.name }),
      extra: {
        lineVisible: false,
        xv_u: tg.url,
        xv_n: tg.name,
        pageTitle: tg.name,
        longClick: [
          { title: Store.has(KEYS.favTag, tg.url) ? '取消收藏标签' : '⭐ 收藏标签', js: favActionJs('tag', favObj) }
        ]
      }
    };
  }

  /* ---------------- Data Providers ---------------- */
  function parseProfileAvatar(html, ref){
    var x = s(html), m = x.match(/class=["'][^"']*profile-pic[^"']*["'][^>]*>([\s\S]{1,2000}?)<\/div>/i)
      || x.match(/class=["'][^"']*profile-pic[^"']*["'][^>]*>([\s\S]{1,2000})/i);
    if(!m) return '';
    return pickImgPreferJpg(m[1], ref || base());
  }
  function profileApiRoots(profileUrl){
    var root = rootProfileUrl(profileUrl);
    var orig = originOf(root);
    var p = root.replace(/^https?:\/\/[^\/]+/i, '').replace(/\/+$/, '');
    var m = p.match(/^\/([^\/?#]+)$/);
    if(m && !/^(?:models|pornstars|channels|amateur-channels|profiles|tags|c|lang|best|new|account)$/i.test(m[1])){
      return [orig + '/profiles/' + m[1], orig + '/channels/' + m[1], root];
    }
    return [root];
  }
  function fetchProfileVideos(profileUrl, sortMode, p){
    var root = rootProfileUrl(profileUrl);
    var roots = profileApiRoots(root);
    var p0 = Math.max(0, (parseInt(p, 10) || 1) - 1);
    var order = sortMode === 'new' ? 'new' : 'best';
    for(var ri = 0; ri < roots.length; ri++){
      var ar = roots[ri];
      var cands = [
        { url: ar + '/videos/' + order + '/' + p0, method: 'POST', body: '' },
        { url: ar + '/videos/' + order + '/straight/' + p0, method: 'POST', body: 'main_cats%5B%5D=straight&main_cats%5B%5D=shemale&main_cats%5B%5D=gay' },
        { url: ar + '/videos/' + order + '/' + p0, method: 'GET' }
      ];
      for(var i = 0; i < cands.length; i++){
        var r = fetchHtml(cands[i].url, { method: cands[i].method, body: cands[i].body, ref: root, ajax: true, raw: true, auth: accountReady(), accept: 'application/json,*/*' });
        if(!r.ok) continue;
        var parsed = parseApiVideos(r.body, ar);
        if(parsed.items.length) return { ok: true, items: parsed.items, total: parsed.total, url: cands[i].url };
      }
    }
    if(p === 1){
      var h = fetchHtml(root, { auth: accountReady(), ttl: 180000 });
      if(h.ok){
        var vids = parseVideos(h.body, root);
        return { ok: !!vids.length, items: vids, total: vids.length, url: root };
      }
    }
    return { ok: false, items: [], total: 0, url: root };
  }

  /* ============================================================================
   * 17 CLEAN PAGES (XVideos Crimson #E31B23 Brand UI)
   * ============================================================================ */
  function home(){
    setPageTitle('XVideos');
    var d = [], p = pageNo(), mode = getMyVar('xv_home_mode_v2', 'featured');
    var b = base();

    if(p === 1){
      var navs = [
        ['标签分类', 'tags', pageUrl('xvideosTags', {})],
        ['演员模特', 'creators', pageUrl('xvideosCreators', {})],
        ['官方频道', 'channels', pageUrl('xvideosChannels', {})],
        ['收藏', 'library', pageUrl('xvideosLibrary', {})],
        ['我的', 'account', pageUrl('xvideosAccount', {})]
      ];
      for(var ni = 0; ni < navs.length; ni++){
        d.push({
          title: navs[ni][0],
          pic_url: localIcon(navs[ni][1]),
          img: localIcon(navs[ni][1]),
          col_type: 'icon_5',
          url: navs[ni][2],
          extra: { lineVisible: false }
        });
      }
      d.push({
        title: '🔍  搜索视频、演员、标签或频道',
        col_type: 'text_center_1',
        url: pageUrl('xvideosSearchHub', {}),
        extra: { lineVisible: false, backgroundColor: SEARCH_BG }
      });
      var channels = [
        ['精选推荐', 'featured'],
        ['最佳榜单', 'best'],
        ['最新发布', 'new'],
        ['中文精选', 'chinese'],
        ['日本精选', 'japanese'],
        ['亚洲专区', 'asian'],
        ['中文字幕', 'chinesesub']
      ];
      for(var ci = 0; ci < channels.length; ci++){
        d.push(tab(channels[ci][0], mode === channels[ci][1], $('#noLoading#').lazyRule(function(v){
          putMyVar('xv_home_mode_v2', v); refreshPage(false); return 'hiker://empty';
        }, channels[ci][1])));
      }
      var lmap = { featured: '精选推荐', best: '最佳榜单', new: '最新发布', chinese: '中文精选', japanese: '日本精选', asian: '亚洲专区', chinesesub: '中文字幕' };
      section(d, (lmap[mode] || '精选推荐') + ' · ' + b.replace(/^https?:\/\//, ''), pageUrl('xvideosSettings', {}));
    }

    var url = '';
    if(mode === 'best') url = p <= 1 ? (b + '/best') : queryPageZero(b + '/best', p);
    else if(mode === 'new') url = b + '/new/' + p;
    else if(mode === 'chinese') url = p <= 1 ? (b + '/lang/chinese') : (b + '/lang/chinese/' + (p - 1));
    else if(mode === 'japanese') url = p <= 1 ? (b + '/lang/japanese') : (b + '/lang/japanese/' + (p - 1));
    else if(mode === 'asian') url = p <= 1 ? (b + '/c/Asian-32') : (b + '/c/s:relevance/Asian-32/' + (p - 1));
    else if(mode === 'chinesesub') url = queryPageZero(b + '/?k=chinese+sub', p);
    else url = p <= 1 ? (b + '/') : (b + '/new/' + p);

    var r = fetchHtml(url, { ttl: 120000 });
    var items = r.ok ? parseVideos(r.body, url) : [];
    renderVideos(d, items);
    if(!items.length && p === 1) emptyBox(d, '暂无视频内容', r.error || '请检查网络或切换站点域名。', url);
    setResult(d);
  }

  function detail(){
    var u = clean(param('xv_u', '') || param('u', '')), seedTitle = clean(param('xv_n', '') || param('n', '视频详情')), seedImg = clean(param('xv_im', '') || param('im', ''));
    setPageTitle(seedTitle || '视频详情');
    var d = [];
    if(!u){ emptyBox(d, '缺少视频地址', '请从列表重新进入。'); setResult(d); return; }
    var r = fetchHtml(u, { auth: accountReady(), ttl: 120000 });
    if(!r.ok){ emptyBox(d, '视频详情加载失败', r.error || '', u); setResult(d); return; }
    var v = parseDetail(r.body, u);
    var coverUrl = pickBestCover([v.cover, seedImg], u);
    setPageTitle(v.title);
    var descLine = [v.duration, v.rating ? ('好评 ' + v.rating) : '', v.views ? (v.views + ' 次观看') : ''].filter(Boolean).join(' · ');
    Store.addRecent(KEYS.history, { type: 'video', url: u, title: v.title, cover: coverUrl, desc: descLine, time: now() }, 100);

    var streams = resolveStreamsFromDetail(v);
    var topQ = streams.length ? streams[0].name : '';
    d.push({
      title: '',
      pic_url: imgWithRef(coverUrl, u),
      img: imgWithRef(coverUrl, u),
      col_type: 'pic_1_full',
      url: playLazy(u, ''),
      extra: { lineVisible: false }
    });
    d.push({ title: v.title, desc: descLine, col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } });
    d.push({
      title: '▶ 立即播放' + (topQ ? (' · ' + topQ) : ''),
      desc: streams.length ? ('共 ' + streams.length + ' 档画质 · 点击立即播放') : '点击智能提取播放',
      col_type: 'text_center_1',
      url: playLazy(u, ''),
      extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' }
    });

    // Direct quality pills
    var i;
    for(i = 0; i < streams.length; i++){
      var qKey = streams[i].format === 'mp4_high' ? 'mp4_high' : (streams[i].format === 'mp4_low' ? 'mp4_low' : String(streams[i].quality || ''));
      d.push(tab(streams[i].name, prefQuality() === qKey, playLazy(u, qKey)));
    }
    d.push(tab('原页', false, 'web://' + u));

    // 4-action toolbar
    var isFav = Store.has(KEYS.favVideo, u), curGrp = isFav ? favGroupOf('video', u) : '';
    d.push({
      title: isFav ? (curGrp === DEFAULT_GROUP ? '已收藏' : ('收藏·' + curGrp)) : '本地收藏',
      pic_url: localIcon('library'),
      img: localIcon('library'),
      col_type: 'icon_small_4',
      url: toggleLocalFavLazy('video', { type: 'video', url: u, title: v.title, cover: coverUrl, desc: descLine, time: now() }),
      extra: { lineVisible: false }
    });
    d.push({
      title: v.previewUrl ? '预览片段' : '刷新解析',
      pic_url: localIcon(v.previewUrl ? 'channels' : 'refresh'),
      img: localIcon(v.previewUrl ? 'channels' : 'refresh'),
      col_type: 'icon_small_4',
      url: v.previewUrl
        ? ($('#noLoading#').lazyRule(function(pv, ref){ return JSON.stringify({ urls: [pv], names: ['预览片段'], headers: [{ 'Referer': ref, 'Origin': ref.replace(/^(https?:\/\/[^\/]+).*$/, '$1'), 'User-Agent': 'Mozilla/5.0' }] }); }, v.previewUrl, u))
        : ($('#noLoading#').lazyRule(function(){ $.require('xvideos').clearMemCache(); refreshPage(false); return 'toast://已刷新'; })),
      extra: { lineVisible: false }
    });
    d.push({
      title: '复制链接',
      pic_url: localIcon('copy'),
      img: localIcon('copy'),
      col_type: 'icon_small_4',
      url: $('#noLoading#').lazyRule(function(vu){ try{ if(typeof setClipBoard==='function') setClipBoard(vu); else if(typeof copy==='function') copy(vu); }catch(e){} return 'toast://已复制视频链接'; }, u),
      extra: { lineVisible: false }
    });
    d.push({ title: '官方网页', pic_url: localIcon('logo'), img: localIcon('logo'), col_type: 'icon_small_4', url: 'web://' + u, extra: { lineVisible: false } });

    if(v.uploader) d.push(renderCreatorCard(v.uploader));

    var tabKey = 'xv_det_tab_' + hash(u), curTab = getMyVar(tabKey, 'intro');
    d.push(tab('简介与推荐', curTab === 'intro', $('#noLoading#').lazyRule(function(k){ putMyVar(k, 'intro'); refreshPage(false); return 'hiker://empty'; }, tabKey), 'flex_button'));
    d.push(tab('评论', curTab === 'comments', $('#noLoading#').lazyRule(function(k){ putMyVar(k, 'comments'); refreshPage(false); return 'hiker://empty'; }, tabKey), 'flex_button'));

    if(curTab === 'comments'){
      if(v.vidId){
        var cu = originOf(u) + '/threads/video-comments/get-posts/top/' + v.vidId + '/0/0';
        var cr = fetchHtml(cu, { raw: true, ajax: true, ref: u, ttl: 90000, accept: 'application/json' });
        var cmts = cr.ok ? parseCommentsJson(cr.body, u) : [];
        if(cmts.length){
          for(i = 0; i < cmts.length; i++){
            var c = cmts[i];
            var cav = imgWithRef(c.avatar, u) || localIcon('account');
            d.push({ title: c.author, desc: [c.time, c.country, c.likes ? ('👍 ' + c.likes) : ''].filter(Boolean).join(' · '), pic_url: cav, img: cav, col_type: 'avatar', url: c.profileUrl ? pageUrl('xvideosProfile', { u: c.profileUrl, n: c.author }) : 'hiker://empty', extra: { lineVisible: false, xv_u: c.profileUrl, xv_n: c.author } });
            d.push({ title: c.content, col_type: 'long_text', url: 'hiker://empty', extra: { lineVisible: false } });
          }
          d.push({ title: '查看更多评论', col_type: 'text_center_1', url: pageUrl('xvideosComments', { id: v.vidId, u: u }), extra: { lineVisible: false, xv_u: u, xv_id: v.vidId } });
        } else {
          emptyBox(d, '暂无评论', '或者原站评论接口暂未返回内容。', u);
        }
      } else {
        emptyBox(d, '未识别到视频 ID，无法读取评论', '', u);
      }
    } else {
      if(v.models && v.models.length){
        section(d, '出镜演员');
        for(i = 0; i < v.models.length; i++){
          var md = v.models[i];
          d.push({
            title: md.name,
            col_type: 'flex_button',
            url: pageUrl('xvideosProfile', { u: md.url, n: md.name }),
            extra: { lineVisible: false, xv_u: md.url, xv_n: md.name, pageTitle: md.name }
          });
        }
      }
      if(v.tags.length){
        section(d, '标签');
        for(i = 0; i < v.tags.length; i++) d.push(renderTagChip(v.tags[i], 'flex_button'));
      }
      if(v.related.length){
        section(d, '相关推荐 (' + v.related.length + ')');
        renderVideos(d, v.related);
      }
    }
    setResult(d);
  }

  function comments(){
    var vidId = clean(param('xv_id', '') || param('id', '')), u = clean(param('xv_u', '') || param('u', base() + '/'));
    setPageTitle('评论');
    var d = [], p = pageNo();
    if(!vidId){ emptyBox(d, '缺少视频 ID'); setResult(d); return; }
    var cu = originOf(u) + '/threads/video-comments/get-posts/top/' + vidId + '/' + Math.max(0, p - 1) + '/0';
    var cr = fetchHtml(cu, { raw: true, ajax: true, ref: u, ttl: 90000, accept: 'application/json' });
    var cmts = cr.ok ? parseCommentsJson(cr.body, u) : [];
    for(var i = 0; i < cmts.length; i++){
      var c = cmts[i];
      var cav = imgWithRef(c.avatar, u) || localIcon('account');
      d.push({ title: c.author, desc: [c.time, c.country, c.likes ? ('👍 ' + c.likes) : ''].filter(Boolean).join(' · '), pic_url: cav, img: cav, col_type: 'avatar', url: c.profileUrl ? pageUrl('xvideosProfile', { u: c.profileUrl, n: c.author }) : 'hiker://empty', extra: { lineVisible: false, xv_u: c.profileUrl, xv_n: c.author } });
      d.push({ title: c.content, col_type: 'long_text', url: 'hiker://empty', extra: { lineVisible: false } });
    }
    if(!cmts.length && p === 1) emptyBox(d, '暂无更多评论', '', u);
    setResult(d);
  }

  function tags(){
    setPageTitle('标签分类');
    var d = [], letter = getMyVar('xv_tag_letter_v2', 'hot'), p = pageNo();
    if(p === 1){
      d.push({
        title: '搜索',
        desc: '输入标签关键词快速直达…',
        col_type: 'input',
        url: $.toString(function(){
          var q = String(input || '').trim();
          if(!q) return 'toast://请输入关键词';
          return 'hiker://page/xvideosSearch?page=fypage&rule=&simple=true&word=' + encodeURIComponent(q);
        }),
        extra: { defaultValue: '', titleVisible: true, backgroundColor: SEARCH_BG }
      });
      var letters = ['hot', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];
      for(var li = 0; li < letters.length; li++){
        d.push(tab(letters[li] === 'hot' ? '热门' : letters[li].toUpperCase(), letter === letters[li], $('#noLoading#').lazyRule(function(v){
          putMyVar('xv_tag_letter_v2', v); refreshPage(false); return 'hiker://empty';
        }, letters[li])));
      }
    }
    var u = letter === 'hot' ? (base() + '/tags') : (base() + '/tags/' + letter);
    var r = fetchHtml(u, { ttl: 1800000 });
    var list = r.ok ? parseTags(r.body, u) : [];
    var limit = letter === 'hot' ? 80 : list.length;
    if(p === 1){
      section(d, (letter === 'hot' ? '热门中文标签' : (letter.toUpperCase() + ' 字母标签')) + ' (' + Math.min(list.length, limit) + ')');
      for(var i = 0; i < list.length && i < limit; i++) d.push(renderTagChip(list[i], 'flex_button'));
      if(!list.length) emptyBox(d, '暂未获取到标签', r.error || '', u);
    }
    setResult(d);
  }

  function tag(){
    var rawUrl = clean(param('xv_u', '') || param('u', base() + '/tags/asian'));
    var title = clean(param('xv_n', '') || param('n', '标签'));
    setPageTitle(title);
    var d = [], p = pageNo();
    var sort = getMyVar('xv_t_sort', '');
    var dur = getMyVar('xv_t_dur', '');
    var date = getMyVar('xv_t_date', '');
    var hd = getMyVar('xv_t_hd', '');

    if(p === 1){
      var isFav = Store.has(KEYS.favTag, rawUrl), grp = isFav ? favGroupOf('tag', rawUrl) : '';
      d.push({
        title: isFav ? ('★ 已收藏此标签' + (grp && grp !== DEFAULT_GROUP ? (' · ' + grp) : '')) : ('☆ 收藏此标签：' + title),
        col_type: 'text_center_1',
        url: toggleLocalFavLazy('tag', { type: 'tag', url: rawUrl, title: title, desc: '分类标签', time: now() }),
        extra: { lineVisible: false, backgroundColor: isFav ? SEARCH_BG : IDLE }
      });
      var ss = [['相关', ''], ['最新', 'uploaddate'], ['评分', 'rating'], ['观看', 'views'], ['最长', 'length']];
      var i;
      for(i = 0; i < ss.length; i++) d.push(tab(ss[i][0], sort === ss[i][1], $('#noLoading#').lazyRule(function(v){ putMyVar('xv_t_sort', v); refreshPage(false); return 'hiker://empty'; }, ss[i][1])));
      var ds = [['全部时长', ''], ['0-10分', '0-10min'], ['10-20分', '10-20min'], ['20+分', '20min_more']];
      for(i = 0; i < ds.length; i++) d.push(tab(ds[i][0], dur === ds[i][1], $('#noLoading#').lazyRule(function(v){ putMyVar('xv_t_dur', v); refreshPage(false); return 'hiker://empty'; }, ds[i][1]), 'flex_button'));
      var dt = [['全部时间', ''], ['3天', '3days'], ['本周', 'week'], ['本月', 'month']];
      for(i = 0; i < dt.length; i++) d.push(tab(dt[i][0], date === dt[i][1], $('#noLoading#').lazyRule(function(v){ putMyVar('xv_t_date', v); refreshPage(false); return 'hiker://empty'; }, dt[i][1]), 'flex_button'));
      d.push(tab(hd ? '✓仅HD' : '仅HD', !!hd, $('#noLoading#').lazyRule(function(c){ putMyVar('xv_t_hd', c ? '' : '1'); refreshPage(false); return 'hiker://empty'; }, !!hd), 'flex_button'));
    }

    var target = rawUrl;
    if(sort) target = setQueryParam(target, 'sort', sort);
    if(dur) target = setQueryParam(target, 'durf', dur);
    if(date) target = setQueryParam(target, 'datef', date);
    if(hd) target = setQueryParam(target, 'quality', 'hd');
    target = queryPageZero(target, p);

    var r = fetchHtml(target, { ttl: 120000 });
    var items = r.ok ? parseVideos(r.body, target) : [];
    renderVideos(d, items);
    if(!items.length && p === 1) emptyBox(d, '该标签暂无内容', r.error || '', target);
    setResult(d);
  }

  function creators(){
    setPageTitle('演员模特');
    var d = [], p = pageNo();
    var kind = getMyVar('xv_cr_kind', 'pornstars');
    var region = getMyVar('xv_cr_region', '');
    var kw = clean(param('word', ''));
    if(p === 1){
      var ks = [['演员', 'pornstars'], ['女模特', 'models'], ['业余认证', 'amateurs']];
      var i;
      for(i = 0; i < ks.length; i++) d.push(tab(ks[i][0], kind === ks[i][1], $('#noLoading#').lazyRule(function(v){ putMyVar('xv_cr_kind', v); refreshPage(false); return 'hiker://empty'; }, ks[i][1]), 'flex_button'));
      for(i = 0; i < REGIONS.length; i++) d.push(tab(REGIONS[i][0], region === REGIONS[i][1], $('#noLoading#').lazyRule(function(v){ putMyVar('xv_cr_region', v); refreshPage(false); return 'hiker://empty'; }, REGIONS[i][1])));
      d.push({
        title: '搜索',
        desc: '输入演员/模特名字…',
        col_type: 'input',
        url: $.toString(function(){
          var v = String(input || '').trim();
          return 'hiker://page/xvideosCreators?page=fypage&rule=&simple=true&word=' + encodeURIComponent(v);
        }),
        extra: { defaultValue: kw || '', titleVisible: true, backgroundColor: SEARCH_BG }
      });
    }
    var u = '';
    if(kw){
      u = base() + '/pornstars-index/from/worldwide/ever/0?k=' + enc(kw);
    } else if(kind === 'models'){
      u = base() + '/model-channels' + (p > 1 ? ('/' + (p - 1)) : '');
    } else if(kind === 'amateurs'){
      u = base() + '/amateur-channels' + (p > 1 ? ('/' + (p - 1)) : '');
    } else {
      u = region ? (base() + '/pornstars-index/' + region + (p > 1 ? ('/' + (p - 1)) : '')) : (base() + '/pornstars-index' + (p > 1 ? ('/' + (p - 1)) : ''));
    }
    var r = fetchHtml(u, { ttl: 300000 });
    var list = r.ok ? parseCreators(r.body, u) : [];
    for(var j = 0; j < list.length; j++) d.push(renderCreatorCard(list[j]));
    if(!list.length && p === 1) emptyBox(d, '暂未识别到创作者', r.error || '', u);
    setResult(d);
  }

  function channels(){
    setPageTitle('官方频道');
    var d = [], p = pageNo();
    var u = base() + '/channels-index' + (p > 1 ? ('/' + (p - 1)) : '');
    var r = fetchHtml(u, { ttl: 300000 });
    var list = r.ok ? parseCreators(r.body, u) : [];
    for(var i = 0; i < list.length; i++) d.push(renderCreatorCard(list[i]));
    if(!list.length && p === 1) emptyBox(d, '暂未获取到频道', r.error || '', u);
    setResult(d);
  }

  function profile(){
    var u = clean(param('xv_u', '') || param('u', '')), seedName = clean(param('xv_n', '') || param('n', '创作者')), seedImg = clean(param('xv_im', '') || param('im', ''));
    setPageTitle(seedName);
    var d = [], p = pageNo(), sort = getMyVar('xv_prof_sort', 'best');
    if(!u){ emptyBox(d, '缺少创作者地址'); setResult(d); return; }
    var res = fetchProfileVideos(u, sort, p);
    if(p === 1){
      var pageAv = '';
      if(!seedImg){
        var pr = fetchHtml(rootProfileUrl(u), { auth: accountReady(), ttl: 300000 });
        if(pr.ok) pageAv = parseProfileAvatar(pr.body, u);
      }
      var av = seedImg || pageAv || (res.items[0] ? res.items[0].cover : '');
      var avPic = imgWithRef(av, u) || localIcon('creators');
      d.push({ title: seedName, desc: res.total ? ('共 ' + res.total + ' 部视频') : '创作者主页', pic_url: avPic, img: avPic, col_type: 'avatar', url: 'hiker://empty', extra: { lineVisible: false } });
      var isFav = Store.has(KEYS.favCreator, u), grp = isFav ? favGroupOf('creator', u) : '';
      d.push({
        title: isFav ? (grp === DEFAULT_GROUP ? '已收藏' : ('收藏·' + grp)) : '收藏创作者',
        pic_url: localIcon('library'),
        img: localIcon('library'),
        col_type: 'icon_small_4',
        url: toggleLocalFavLazy('creator', { type: 'creator', url: u, title: seedName, cover: av, desc: res.total ? (res.total + ' 部视频') : '', time: now() }),
        extra: { lineVisible: false }
      });
      d.push({
        title: '复制主页',
        pic_url: localIcon('copy'),
        img: localIcon('copy'),
        col_type: 'icon_small_4',
        url: $('#noLoading#').lazyRule(function(vu){ try{ if(typeof setClipBoard==='function') setClipBoard(vu); else if(typeof copy==='function') copy(vu); }catch(e){} return 'toast://已复制主页链接'; }, u),
        extra: { lineVisible: false }
      });
      d.push({
        title: '刷新作品',
        pic_url: localIcon('refresh'),
        img: localIcon('refresh'),
        col_type: 'icon_small_4',
        url: $('#noLoading#').lazyRule(function(){ $.require('xvideos').clearMemCache(); refreshPage(false); return 'toast://已刷新'; }),
        extra: { lineVisible: false }
      });
      d.push({ title: '官方主页', pic_url: localIcon('logo'), img: localIcon('logo'), col_type: 'icon_small_4', url: 'web://' + u, extra: { lineVisible: false } });
      d.push(tab('最热作品', sort === 'best', $('#noLoading#').lazyRule(function(){ putMyVar('xv_prof_sort', 'best'); refreshPage(false); return 'hiker://empty'; }), 'flex_button'));
      d.push(tab('最新发布', sort === 'new', $('#noLoading#').lazyRule(function(){ putMyVar('xv_prof_sort', 'new'); refreshPage(false); return 'hiker://empty'; }), 'flex_button'));
    }
    renderVideos(d, res.items);
    if(!res.items.length && p === 1) emptyBox(d, '暂无可解析作品', '', u);
    setResult(d);
  }

  function searchHub(){
    setPageTitle('搜索中心');
    var d = [];
    d.push({
      title: '搜索',
      desc: '输入关键词搜索视频、演员、标签或频道…',
      col_type: 'input',
      url: $.toString(function(){
        var q = String(input || '').trim();
        if(!q) return 'toast://请输入关键词';
        return 'hiker://page/xvideosSearch?page=fypage&rule=&simple=true&word=' + encodeURIComponent(q);
      }),
      extra: { defaultValue: '', titleVisible: true, backgroundColor: SEARCH_BG }
    });
    var hist = Store.searchHist();
    if(hist.length){
      section(d, '最近搜索');
      for(var i = 0; i < hist.length; i++){
        d.push({ title: hist[i], col_type: 'flex_button', url: pageUrl('xvideosSearch', { word: hist[i] }), extra: { lineVisible: false } });
      }
      d.push({
        title: '清空记录',
        col_type: 'flex_button',
        url: $('#noLoading#').lazyRule(function(){ $.require('xvideos').clearSearch(); refreshPage(false); return 'toast://已清空搜索记录'; }),
        extra: { lineVisible: false }
      });
    }
    section(d, '热门中文词');
    var hot = ['亚洲', '日本', '中文', '中文字幕', '熟女', '业余自拍', '巨乳', '第一视角', '内射', '高清', '4K', '无码', '制服', '丝袜', '按摩', '角色扮演'];
    for(var hi = 0; hi < hot.length; hi++){
      d.push({ title: hot[hi], col_type: 'flex_button', url: pageUrl('xvideosSearch', { word: hot[hi] }), extra: { lineVisible: false } });
    }
    setResult(d);
  }

  function search(){
    var kw = clean(param('word', '') || param('q', '') || (typeof MY_KEYWORD === 'undefined' ? '' : MY_KEYWORD));
    setPageTitle(kw ? ('搜索 · ' + kw) : '搜索');
    var d = [], p = pageNo();
    if(!kw){ searchHub(); return; }
    if(p === 1) Store.pushSearch(kw);
    var sort = getMyVar('xv_s_sort', '');
    var dur = getMyVar('xv_s_dur', '');
    var date = getMyVar('xv_s_date', '');
    var hd = getMyVar('xv_s_hd', '');

    if(p === 1){
      d.push({
        title: '搜索',
        desc: '输入关键词搜索视频…',
        col_type: 'input',
        url: $.toString(function(){
          var q = String(input || '').trim();
          if(!q) return 'toast://请输入关键词';
          return 'hiker://page/xvideosSearch?page=fypage&rule=&simple=true&word=' + encodeURIComponent(q);
        }),
        extra: { defaultValue: kw || '', titleVisible: true, backgroundColor: SEARCH_BG }
      });
      var ss = [['相关', ''], ['最新', 'uploaddate'], ['评分', 'rating'], ['观看', 'views'], ['最长', 'length']];
      var i;
      for(i = 0; i < ss.length; i++) d.push(tab(ss[i][0], sort === ss[i][1], $('#noLoading#').lazyRule(function(v){ putMyVar('xv_s_sort', v); refreshPage(false); return 'hiker://empty'; }, ss[i][1])));
      var ds = [['全部时长', ''], ['0-10分', '0-10min'], ['10-20分', '10-20min'], ['20+分', '20min_more']];
      for(i = 0; i < ds.length; i++) d.push(tab(ds[i][0], dur === ds[i][1], $('#noLoading#').lazyRule(function(v){ putMyVar('xv_s_dur', v); refreshPage(false); return 'hiker://empty'; }, ds[i][1]), 'flex_button'));
      var dt = [['全部时间', ''], ['3天', '3days'], ['本周', 'week'], ['本月', 'month']];
      for(i = 0; i < dt.length; i++) d.push(tab(dt[i][0], date === dt[i][1], $('#noLoading#').lazyRule(function(v){ putMyVar('xv_s_date', v); refreshPage(false); return 'hiker://empty'; }, dt[i][1]), 'flex_button'));
      d.push(tab(hd ? '✓仅HD' : '仅HD', !!hd, $('#noLoading#').lazyRule(function(c){ putMyVar('xv_s_hd', c ? '' : '1'); refreshPage(false); return 'hiker://empty'; }, !!hd), 'flex_button'));
    }

    var u = base() + '/?k=' + enc(kw);
    if(sort) u += '&sort=' + enc(sort);
    if(dur) u += '&durf=' + enc(dur);
    if(date) u += '&datef=' + enc(date);
    if(hd) u += '&quality=hd';
    u = queryPageZero(u, p);
    var r = fetchHtml(u, { ttl: 120000 });
    var items = r.ok ? parseVideos(r.body, u) : [];
    renderVideos(d, items);
    if(!items.length && p === 1) emptyBox(d, '未找到匹配视频', r.error || '请尝试更换关键词。', u);
    setResult(d);
  }

  function library(){
    setPageTitle('收藏库');
    var d = [], tabName = getMyVar('xv_lib_tab', 'video'), managing = getMyVar('xv_lib_manage', '') === '1';
    var selGrp = getMyVar('xv_lib_grp_' + tabName, '全部');
    var tabs = [
      ['影片', 'video', Store.list(KEYS.favVideo).length],
      ['创作者', 'creator', Store.list(KEYS.favCreator).length],
      ['分类标签', 'tag', Store.list(KEYS.favTag).length],
      ['足迹', 'history', Store.list(KEYS.history).length]
    ];
    var i;
    for(i = 0; i < tabs.length; i++){
      d.push(tab(tabs[i][0] + ' (' + tabs[i][2] + ')', tabName === tabs[i][1], $('#noLoading#').lazyRule(function(v){
        putMyVar('xv_lib_tab', v); putMyVar('xv_lib_manage', ''); refreshPage(false); return 'hiker://empty';
      }, tabs[i][1])));
    }
    var isFavTab = tabName !== 'history';
    var key = isFavTab ? favKeyOf(tabName) : KEYS.history;
    var allList = Store.list(key);
    var groups = isFavTab ? getFavGroups(tabName) : [];
    if(isFavTab && selGrp !== '全部' && groups.indexOf(selGrp) < 0){ selGrp = '全部'; putMyVar('xv_lib_grp_' + tabName, '全部'); }

    if(isFavTab){
      var gCounts = {};
      for(i = 0; i < allList.length; i++){
        var gn = clean(allList[i] && allList[i].group) || DEFAULT_GROUP;
        gCounts[gn] = (gCounts[gn] || 0) + 1;
      }
      d.push(tab('全部 (' + allList.length + ')', selGrp === '全部', $('#noLoading#').lazyRule(function(t){ putMyVar('xv_lib_grp_' + t, '全部'); refreshPage(false); return 'hiker://empty'; }, tabName)));
      for(i = 0; i < groups.length; i++){
        d.push(tab(groups[i] + ' (' + (gCounts[groups[i]] || 0) + ')', selGrp === groups[i], $('#noLoading#').lazyRule(function(t, g){ putMyVar('xv_lib_grp_' + t, g); refreshPage(false); return 'hiker://empty'; }, tabName, groups[i])));
      }
      d.push(tab('+ 新建分组', false, $('').input(function(t){
        var nm = String(input || '').trim();
        if(!nm) return 'hiker://empty';
        var rs = $.require('xvideos').addFavGroup(t, nm);
        if(rs.ok) putMyVar('xv_lib_grp_' + t, rs.name);
        refreshPage(false);
        return 'toast://' + rs.message;
      }, tabName)));
    }

    var list = [];
    for(i = 0; i < allList.length; i++){
      var item = allList[i];
      if(!item) continue;
      if(!isFavTab || selGrp === '全部' || (clean(item.group) || DEFAULT_GROUP) === selGrp) list.push(item);
    }

    d.push({
      title: managing ? '完成管理' : ('管理 / 移动分组 (' + list.length + ')'),
      col_type: 'text_center_1',
      url: $('#noLoading#').lazyRule(function(cur){ putMyVar('xv_lib_manage', cur ? '' : '1'); refreshPage(false); return 'hiker://empty'; }, managing),
      extra: { lineVisible: false }
    });
    if(managing){
      if(isFavTab && selGrp !== '全部' && selGrp !== DEFAULT_GROUP){
        d.push({ title: '重命名分组「' + selGrp + '」', col_type: 'text_2', url: $(selGrp).input(function(t, oldG){ var nm = String(input || '').trim(); if(!nm) return 'hiker://empty'; var rs = $.require('xvideos').renameFavGroup(t, oldG, nm); if(rs.ok) putMyVar('xv_lib_grp_' + t, rs.name); refreshPage(false); return 'toast://' + rs.message; }, tabName, selGrp), extra: { lineVisible: false } });
        d.push({ title: '删除分组「' + selGrp + '」', col_type: 'text_2', url: $('确定删除分组「' + selGrp + '」吗？组内收藏将归回默认收藏。').confirm(function(t, oldG){ var rs = $.require('xvideos').deleteFavGroup(t, oldG); putMyVar('xv_lib_grp_' + t, '全部'); refreshPage(false); return 'toast://' + rs.message; }, tabName, selGrp), extra: { lineVisible: false } });
      }
      if(list.length){
        d.push({ title: '清空当前列表 (' + list.length + ')', col_type: 'text_center_1', url: $('确定清空当前列表中的 ' + list.length + ' 条记录吗？').confirm(function(k, isAll, grp){ if(isAll) $.require('xvideos').clearStoreList(k); else $.require('xvideos').clearFavGroupItems(k, grp); putMyVar('xv_lib_manage', ''); refreshPage(false); return 'toast://已清空'; }, key, !isFavTab || selGrp === '全部', selGrp), extra: { lineVisible: false } });
      }
    }

    if(!list.length){ emptyBox(d, '这里还是空的', isFavTab ? '支持影片、创作者、分类标签收藏与自定义分组归类。' : '浏览过的视频会自动保存在这里。'); setResult(d); return; }
    for(i = 0; i < list.length; i++){
      var it = list[i];
      var grpTag = (isFavTab && selGrp === '全部' && it.group && it.group !== DEFAULT_GROUP) ? ('[' + it.group + '] ') : '';
      if(managing){
        if(isFavTab){
          d.push({ title: '📁 ' + grpTag + (it.title || it.url), desc: '点击移动到其他分组 · ' + (it.desc || ''), col_type: 'text_1', url: $(groups, 2).select(function(t, u){ var target = String(input || ''); if(!target) return 'hiker://empty'; $.require('xvideos').moveLocalFav(t, u, target); refreshPage(false); return 'toast://已移动至「' + target + '」'; }, tabName, it.url), extra: { lineVisible: false } });
        }
        d.push({ title: '🗑 删除 · ' + (it.title || it.url), desc: it.desc || '', col_type: 'text_1', url: $('#noLoading#').lazyRule(function(k, u){ $.require('xvideos').removeStoreItem(k, u); refreshPage(false); return 'toast://已删除'; }, key, it.url), extra: { lineVisible: false } });
      } else if(tabName === 'creator'){
        d.push(renderCreatorCard({ name: grpTag + it.title, avatar: it.cover, url: it.url, desc: it.desc }));
      } else if(tabName === 'tag'){
        d.push(renderTagChip({ name: grpTag + it.title, url: it.url, count: '' }, 'flex_button'));
      } else {
        d.push(renderVideoCard({ title: grpTag + it.title, cover: it.cover, url: it.url, duration: '', views: it.desc || '' }));
      }
    }
    setResult(d);
  }

  function login(){
    setPageTitle('官方登录');
    var d = [], ready = accountReady();
    d.push({
      title: '立即登录 XVideos（X5 容器自动同步）',
      desc: '推荐：登录成功后自动捕获 Cookie 并返回，小程序不保存密码',
      pic_url: localIcon('account'),
      img: localIcon('account'),
      col_type: 'movie_1_left_pic',
      url: webViewLoginRule(),
      extra: { lineVisible: false }
    });
    d.push({
      title: '同步当前浏览器会话',
      desc: ready ? '当前已登录，点击可重新核验' : '已在浏览器登录后点此同步',
      col_type: 'text_center_1',
      url: $('#noLoading#').lazyRule(function(){
        var r = $.require('xvideos').syncWebCookie();
        refreshPage(false);
        return 'toast://' + r.message;
      }),
      extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' }
    });
    d.push({
      title: '在内置浏览器打开官方登录页',
      desc: '若 X5 容器异常或验证码打不开，可用此方式登录',
      pic_url: RIGHT,
      img: RIGHT,
      col_type: 'text_icon',
      url: 'web://' + base() + '/account',
      extra: { lineVisible: false }
    });
    d.push({
      title: '手动粘贴 Cookie 登录',
      desc: '高级兜底：粘贴浏览器中 xvideos.com 的完整 Cookie',
      pic_url: RIGHT,
      img: RIGHT,
      col_type: 'text_icon',
      url: $('').input(function(){
        var v = String(input || '').trim();
        if(!v) return 'toast://未输入 Cookie';
        var r = $.require('xvideos').syncWebCookie(v);
        refreshPage(false);
        return 'toast://' + r.message;
      }),
      extra: { lineVisible: false }
    });
    if(ready) d.push({ title: '进入我的账号', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: pageUrl('xvideosAccount', {}), extra: { lineVisible: false } });
    setResult(d);
  }

  function account(){
    setPageTitle('我的账号');
    var d = [], ready = accountReady(), idOk = accountIdentityReady(), nm = accountName();
    d.push({ title: ready ? (idOk ? nm : 'XVideos 会话已连接') : '未登录账号', desc: ready ? (idOk ? '已绑定用户名' : '会话已激活 · 可绑定用户名') : '点击前往官方网页登录', pic_url: localIcon('account'), img: localIcon('account'), col_type: 'avatar', url: ready ? 'hiker://empty' : pageUrl('xvideosLogin', {}), extra: { lineVisible: false } });
    if(ready){
      section(d, '账号功能');
      d.push({ title: '我喜欢的视频', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: pageUrl('xvideosAccountList', { kind: 'liked', n: '我喜欢的视频' }), extra: { lineVisible: false } });
      d.push({ title: '稍后观看', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: pageUrl('xvideosAccountList', { kind: 'watchlater', n: '稍后观看' }), extra: { lineVisible: false } });
      d.push({ title: '站内观看历史', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: pageUrl('xvideosAccountList', { kind: 'history', n: '站内观看历史' }), extra: { lineVisible: false } });
      d.push({ title: '站内片单', desc: '在内置浏览器打开官方片单页', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: 'web://' + base() + '/account/playlists', extra: { lineVisible: false } });
      d.push({ title: '重新同步会话', col_type: 'text_1', url: $('#noLoading#').lazyRule(function(){ var r = $.require('xvideos').syncWebCookie(); refreshPage(false); return 'toast://' + r.message; }), extra: { lineVisible: false } });
      d.push({ title: idOk ? ('修改绑定用户名：' + nm) : '手动绑定用户名', col_type: 'text_1', url: $(nm).input(function(){ var v = $.require('xvideos').setAccountName(String(input || '')); refreshPage(false); return v ? ('toast://已绑定：' + v) : 'toast://用户名无效或会话未就绪'; }), extra: { lineVisible: false } });
      d.push({ title: '退出小程序会话', col_type: 'text_1', url: $('#noLoading#').lazyRule(function(){ $.require('xvideos').logoutLocal(); refreshPage(false); return 'toast://已退出小程序会话'; }), extra: { lineVisible: false } });
    } else {
      d.push({ title: '前往登录', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: pageUrl('xvideosLogin', {}), extra: { lineVisible: false } });
    }
    section(d, '常用入口');
    d.push({ title: '本地分类收藏库', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: pageUrl('xvideosLibrary', {}), extra: { lineVisible: false } });
    d.push({ title: '设置与偏好', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: pageUrl('xvideosSettings', {}), extra: { lineVisible: false } });
    setResult(d);
  }

  function accountList(){
    var kind = clean(param('kind', 'liked')), title = clean(param('xv_n', '') || param('n', '账号列表'));
    setPageTitle(title);
    var d = [], p = pageNo(), p0 = Math.max(0, p - 1);
    if(!accountReady()){ emptyBox(d, '请先登录并同步会话', '', base() + '/account'); setResult(d); return; }
    var u = base() + '/videos-i-like/' + p0;
    if(kind === 'history') u = base() + '/history/' + p0;
    else if(kind === 'watchlater') u = base() + '/watch-later/' + p0;
    else if(kind === 'playlists') u = base() + '/account/playlists';
    var items = [];
    var rp = fetchHtml(u, { method: 'POST', body: '', ajax: true, auth: true, raw: true, ref: base() + '/account', ttl: 30000, accept: 'application/json,text/html,*/*' });
    if(rp.ok){
      items = parseApiVideos(rp.body, u).items;
      if(!items.length) items = parseVideos(rp.body, u);
    }
    if(!items.length){
      var rg = fetchHtml(u, { auth: true, ref: base() + '/account', ttl: 60000 });
      if(rg.ok) items = parseVideos(rg.body, u);
    }
    renderVideos(d, items);
    if(!items.length && p === 1) emptyBox(d, '暂无账号内容', '列表为空或会话已过期，可重新登录或在官方网页查看。', u);
    setResult(d);
  }

  function settings(){
    setPageTitle('设置与偏好');
    var d = [], curBase = base(), pq = prefQuality(), ly = coverLayout();
    section(d, '站点域名切换（当前：' + curBase.replace(/^https?:\/\//, '') + '）');
    for(var i = 0; i < BASE_PRESETS.length; i++){
      d.push(tab(BASE_PRESETS[i][0], curBase === BASE_PRESETS[i][1], $('#noLoading#').lazyRule(function(u){ setItem('xv_base_v1', u); $.require('xvideos').clearMemCache(); refreshPage(false); return 'toast://已切换站点：' + u; }, BASE_PRESETS[i][1]), 'text_1'));
    }
    d.push({ title: '自定义域名', desc: curBase, col_type: 'text_1', url: $(curBase).input(function(){ var v = String(input || '').trim().replace(/\/+$/, ''); if(!/^https?:\/\//i.test(v)) return 'toast://请输入完整 https:// 地址'; setItem('xv_base_v1', v); $.require('xvideos').clearMemCache(); refreshPage(false); return 'toast://已更新站点：' + v; }), extra: { lineVisible: false } });

    section(d, '默认播放画质');
    var qs = [['自动最高', 'auto'], ['1080P', '1080'], ['720P', '720'], ['480P', '480'], ['360P', '360'], ['MP4高清', 'mp4_high']];
    for(var qi = 0; qi < qs.length; qi++) d.push(tab(qs[qi][0], pq === qs[qi][1], $('#noLoading#').lazyRule(function(v){ setItem('xv_pref_quality_v1', v); refreshPage(false); return 'toast://默认画质已保存'; }, qs[qi][1]), 'flex_button'));

    section(d, '视频封面布局');
    var ls = [['双列卡片', 'movie_2'], ['三列紧凑', 'movie_3'], ['左图列表', 'movie_1_left_pic']];
    for(var li = 0; li < ls.length; li++) d.push(tab(ls[li][0], ly === ls[li][1], $('#noLoading#').lazyRule(function(v){ setItem('xv_cover_layout_v1', v); refreshPage(false); return 'toast://封面布局已切换'; }, ls[li][1]), 'flex_button'));

    section(d, '维护与数据');
    d.push({ title: '清理内存缓存', col_type: 'text_1', url: $('#noLoading#').lazyRule(function(){ $.require('xvideos').clearMemCache(); return 'toast://缓存已清理'; }), extra: { lineVisible: false } });
    d.push({ title: '清空搜索记录', desc: Store.searchHist().length + ' 条', col_type: 'text_1', url: $('#noLoading#').lazyRule(function(){ $.require('xvideos').clearSearch(); refreshPage(false); return 'toast://已清空搜索记录'; }), extra: { lineVisible: false } });
    d.push({ title: '本地程序安装 / 修复', desc: '版本 ' + VERSION + ' · Build ' + BUILD, col_type: 'text_1', url: pageUrl('ruleRepoUpdate', {}), extra: { lineVisible: false } });
    setResult(d);
  }

  return {
    version: VERSION,
    build: BUILD,
    base: base,
    pageUrl: pageUrl,
    parseVideos: parseVideos,
    parseApiVideos: parseApiVideos,
    parseMasterM3u8: parseMasterM3u8,
    parseDetail: parseDetail,
    parseCommentsJson: parseCommentsJson,
    parseCreators: parseCreators,
    parseProfileAvatar: parseProfileAvatar,
    parseTags: parseTags,
    decodeHtml: decodeHtml,
    buildPlayModel: buildPlayModel,
    resolvePlay: resolvePlay,
    zhTag: zhTag,
    activeCookie: activeCookie,
    accountReady: accountReady,
    accountIdentityReady: accountIdentityReady,
    accountName: accountName,
    detectAccountName: detectAccountName,
    isLoggedInAccountHtml: isLoggedInAccountHtml,
    saveWebLogin: saveWebLogin,
    syncWebCookie: syncWebCookie,
    webViewLoginRule: webViewLoginRule,
    setAccountName: setAccountName,
    logoutLocal: logoutLocal,
    toggleLocal: toggleLocalFav,
    saveLocalFav: saveLocalFav,
    moveLocalFav: moveLocalFav,
    removeLocalFav: function(kind, url){ Store.remove(favKeyOf(kind), url); },
    getFavGroups: getFavGroups,
    addFavGroup: addFavGroup,
    renameFavGroup: renameFavGroup,
    deleteFavGroup: deleteFavGroup,
    clearFavGroupItems: function(k, grp){
      var list = Store.list(k).filter(function(it){ return (clean(it && it.group) || DEFAULT_GROUP) !== grp; });
      Store.putList(k, list, 120);
    },
    favGroupOf: favGroupOf,
    removeStoreItem: function(k, u){ Store.remove(k, u); },
    clearStoreList: function(k){ Store.putList(k, [], 120); },
    clearSearch: function(){ Store.clearSearch(); },
    clearMemCache: clearMemCache,
    home: home,
    route: home,
    detail: detail,
    comments: comments,
    tags: tags,
    tag: tag,
    creators: creators,
    channels: channels,
    profile: profile,
    searchHub: searchHub,
    search: search,
    library: library,
    login: login,
    account: account,
    accountList: accountList,
    settings: settings
  };
})();
return XV;

})()
