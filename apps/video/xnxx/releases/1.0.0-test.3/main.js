(function(){

/* Tiankong XNXX V1.0.0-test.3 (Build 10003) — Clean Single-File Local-First Edition */
var XN = (function(){
  var VERSION = "1.0.0-test.3";
  var BUILD = 10003;
  var DIR = "hiker://files/tiankong/XNXX";
  var CORE_PATH = "hiker://files/tiankong/XNXX/main.js";
  var UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
  var PLAY_UA = 'Mozilla/5.0 (Linux Android 14) AppleWebKit/537.36 Chrome/126.0.0.0 Mobile Safari/537.36';
  var ICON_B64 = {"logo":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAHX0lEQVR42u2dzU8bRxjGue/HcPcfQJILxOEbFi/ilkNaqb1z8rHpjTtSxRbipmnIh4khkPBpwEZqOVay1Ba1UhWSNgm5+O5D5VNOe/FU7+5sDBGsd2f2Y2a9r/SIUxT0e/DseOZ9n+3pSSuttNJK67JCucMsyh3MotyBgXIHZZTbP0G5/bo6td9Up/ZNdarcIjLVqb2mOrVXV7W9E1XbLavarqFqu7OqtptNSXoFrlc0pB/Oo9xhDeUOTZQ7wG3tW1KnHJXPac+WBtr9TDsgU9V2aurk9rw6ua2lpC9Cn0F6pYj0SgPphxjlHAUG39bk9nk11Mmtojq5NdOl0Ku9SK/MIb1yhvQKthUZfKxObrU1sXmmTmzOqRObvd0APoP0agHpFbMNPlb45/TSVCdeFtSJl5kkgpeQXjWQXm1dBM8N/PNqqeMvDHX8hZQU+HmkVxtIr2IB4GN1/IWjhjK+kRcX/PRRH9KrxzZ44eBjZXzD0bEyvtEnGnz4qzcTAJ9o3VTG1vOiwC+2wScCPlbGHD0v8gw+g6aPagmG76imjK1leIOfRdNH9S6Aj5WxNVBdGV3L8gJfQ9NHzS6Cj5VRS01ldFXjAf7HLoSPldFV0MfYTCDLTrOL4ROVmspoKRvHA7eewi/ZGinVlZFSJkoDain8T/CJntXSfX588B0Vw4afT+FfCR8rIyugfFjw+xJ2vBAGfKwMr5jKcDH4s6OEHKyFDR8rw0XQcRhHyszwb3z9C/723t/YWH9n/bzx1c9cwL/+ZRnf/f4PvLB6av28/sUeC3xH+aDgS0Gc5wP0y8p4/jZW+Aurry/9vcAMBvhYHn7akIefSkEYYIQF36nlvQ+xwH+489b191pYfUUL35ERxB1ui3XZ8VKfTOAEvlPX7+zQwsfy0JOWPPQkw2JAgfWBC2u911re/cAVfKi7xu+08B0VWFpHmLsXOi0/V5sQP3xrGSq9YoEPMuWhx70UBlh9O8xbTT+fgLYJZ1zAtz8Bv7HAx/LQY9AcjQGBNE3BVpOmLBNiht9+BjDBB53RtAsG9iULtppsJsQD315+mOFjefARaMaPAcWgv+HCLofOhPexwH+4/W+Q8EFFPwaE0ijLbIK48LE8uNzw0yIe2tkO7HKoTNh5LzJ8R5oHA6z+/FAP1lhMEBg+aN7LVEotilNNeMBSQdp5Jyp8LN96WPNigBnVkTKbCcLBB5leZrIiPc9nMkEs+EQ/ZV0MsAbiIr9MgV0OnQlvRYMPmnUzwIjrJovWhNMP/4kEH2S4GVCO8xoRdjlRVIzwQWUXA6w53FjvcMM2IWb4WL714MTNgDoPF+jwgE0ofCxnH9SvNIBMoHPRvRC0CZzABzXdDDB5ah0JygSO4GM5+6PpYoCVu8BV3w7tFpNT+KCWBwP4apqi3WrCv+MMfkcDTN7gs38C/uEJPpaz992WICvyJTHwL5rABXyQ20PYyttJFPzPTYgZPpZu3nfZhtphR4mD3zbhTdzwQScuBlhJU4mEf8GE+OBj6eYPZTcDjCTD/2TC1pu44IMMNwNmRYNPfRpqmRA5fNCsmwFZkeA7X7LgAUtnwuuo4WPpZsF9pJUE3AkD3/mSxWRCdPDNjnfCJF1QKPjO/p7NhNDhgzpfypNoR+Hgt014Q2nCadjwsTRQmPdigCYqfGePz2RCePCxNHDPW64EydUUEr7zJQt2OVT/z+ZpWPAbnntDSaipsPAdsZkQKHxQ0Y8BM6LDd75kwQOWzYRA4IP8pfSSRNlQR0GjukyhNWFh5a+g4J/5npAhcb6BDEHzcJNFa8K122us8EFzNAb0kjhfpvF/mDzn5RoRdjl+65vvfmWFb0oDS3S51CRLmSl7ASbOebrD9WvCwsqfLPCxNLBEN6ZKDMiQLGXq4As/n4CoLtDhAevvE0ANvyUNLLElaZEga+rUEQi+4LF7wasJ126XaOGD2KIKiAESCbKmjnzptAzF1TrSyQR7+aGG35AGloJJYIcUcda8HQi+iGAU1PepJmw1Q4APCjY5i6SIM4UdwdAzZC8AdJhAD2gImvk8H7aasNYDdPjJuOyAgg1sIgb0kRTxMJOmeGkdYYFvSv2L4cTdQ4R7Ct8VPpb6F8ONuYcI9xT+lfCjibcnEe4p/IvwowlutQ1Yy5AI9xS+Db8u9S9G+04ByM8nEe7dDr8p9S/G8y4BiG4nEe7dCv+j1L8Y7zsEbBOsCPdu/Mvn472UkJ9PIty7ac3n6y2tkJ8PEe7dsNuJ/IHrz4hnxXSfH7sJK3mSIp6k4wWxXmsIEe6QIp4A+Mehne1EZESeBFmLBr8R+JFyXAUp4hBkTbKUeYcP14hGYJcpXBkx9CQDWcokzpc3+NC9UGC+wxXDiMe9EOcLibIcwD+Dvh3q1hHhzRh8NAOhppCrGSH8BvRq+m4XTL4ZyxpEO0K6IATcBTmZAsMR0J/vuUU8rZ4eCLiDjDWI+YKkKQg7grwdiHyB1BHIXbB134QJdBiChjlcGAWFaUQYiOs4k5VWWmml1b31P1EsXbX2LmCeAAAAAElFTkSuQmCC","best":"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","tags":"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","pornstars":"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","library":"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","settings":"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","search":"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","refresh":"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","copy":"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","subtitle":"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"};

  var BRAND = '#1045B8';
  var IDLE = '#0A777785';
  var SEARCH_BG = '#EEF4FF';
  var RIGHT = 'hiker://images/icon_right5';

  var DEFAULT_BASE = 'https://www.xnxx.com';
  var BASE_PRESETS = [
    ['主站 (www.xnxx.com)', 'https://www.xnxx.com'],
    ['西语镜像 (www.xnxx.es)', 'https://www.xnxx.es'],
    ['备用镜像 (www.xnxx.health)', 'https://www.xnxx.health'],
    ['镜像2 (www.xnxx2.com)', 'https://www.xnxx2.com'],
    ['镜像3 (www.xnxx3.com)', 'https://www.xnxx3.com'],
    ['TV镜像 (www.xnxx.tv)', 'https://www.xnxx.tv']
  ];

  var KEYS = {
    base: 'xn_base_v1',
    favVideo: 'xn_local_favorites_v1',
    favCreator: 'xn_local_creators_v1',
    favTag: 'xn_local_tags_v1',
    favGroups: 'xn_fav_groups_v1',
    history: 'xn_local_history_v1',
    searchHistory: 'xn_search_history_v1',
    prefQuality: 'xn_pref_quality_v1',
    prefSub: 'xn_pref_sub_v1',
    coverLayout: 'xn_cover_layout_v1'
  };

  var PAGED_PATHS = {
    xnxxSelection: 1,
    xnxxCategory: 1,
    xnxxPornstars: 1,
    xnxxProfile: 1,
    xnxxSearch: 1,
    xnxxComments: 1
  };

  var ZH_TAGS = {
    'asian':'亚洲','japanese':'日本','chinese':'中文/华人','korean':'韩国','thai':'泰国','taiwanese':'台湾','vietnamese':'越南','indian':'印度','filipina':'菲律宾',
    'amateur':'业余自拍','homemade':'自制','milf':'熟女人妻','mature':'熟女','teen':'青春','college':'大学生','wife':'人妻','mom':'妈妈系','stepmom':'继母',
    'stepsister':'继妹','big-tits':'巨乳','big_tits':'巨乳','big tits':'巨乳','big-ass':'丰臀','big_ass':'丰臀','big ass':'丰臀','big-cock':'巨物','big dick':'巨物',
    'blonde':'金发','brunette':'棕发','redhead':'红发','ebony':'黑人','latina':'拉丁裔','russian':'俄罗斯','european':'欧洲','french':'法国','german':'德国','british':'英国',
    'anal':'肛交','blowjob':'口交','creampie':'内射','cumshot':'射精','deepthroat':'深喉','doggy':'后入','doggystyle':'后入','facial':'颜射','fingering':'指交',
    'footjob':'足交','gangbang':'多人群交','handjob':'手交','hardcore':'硬核','interracial':'跨种族','lesbian':'女同','gay':'男同','trans':'跨性别','shemale':'跨性别',
    'massage':'按摩','masturbation':'自慰','orgasm':'高潮','orgy':'群交','pov':'第一视角','public':'公共场所','outdoor':'户外','office':'办公室','school':'校园',
    'cosplay':'角色扮演','hentai':'成人动漫','cartoon':'卡通','3d':'3D','vr':'VR','compilation':'合集','hd':'高清','1080p':'1080P','4k':'4K','squirt':'潮吹',
    'threesome':'三人','toys':'情趣玩具','bbw':'丰腴','petite':'娇小','skinny':'纤细','chubby':'微胖','solo':'单人','webcam':'直播','ai':'AI生成',
    'uniform':'制服','lingerie':'内衣','stockings':'丝袜','pantyhose':'连裤袜','babe':'美女','beautiful':'漂亮','hot':'火辣','uncensored':'无码','censored':'有码',
    'jav':'日本AV','av':'AV','bondage':'捆绑','bdsm':'BDSM','fetish':'恋物','cuckold':'绿帽','cheating':'出轨','voyeur':'偷窥','couple':'情侣','real':'真实',
    'family':'家庭','familial_relations':'家庭','workout':'健身','bi_sexual':'双性恋','missionary':'传教士','virgin':'清纯','doctor':'医生','movie':'电影'
  };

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
  function hash(str){
    var h = 2166136261, x = s(str), i;
    for(i = 0; i < x.length; i++){
      h ^= x.charCodeAt(i);
      h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
    }
    return h.toString(36);
  }
  function decodeHtml(v){
    return s(v)
      .replace(/&amp;/ig, '&').replace(/&#38;/ig, '&')
      .replace(/&quot;/ig, '"').replace(/&#0?39;|&apos;|&#x27;/ig, "'")
      .replace(/&nbsp;/ig, ' ').replace(/&#x2F;/ig, '/')
      .replace(/&ndash;/ig, '–').replace(/&mdash;/ig, '—')
      .replace(/&lt;/ig, '<').replace(/&gt;/ig, '>')
      .replace(/&#(\d+);/g, function(_, d){ var n = parseInt(d, 10); return n > 0 ? String.fromCharCode(n) : _; });
  }
  function stripTags(v){
    return clean(decodeHtml(s(v)
      .replace(/<script\b[\s\S]*?<\/script>/ig, ' ')
      .replace(/<style\b[\s\S]*?<\/style>/ig, ' ')
      .replace(/<br\s*\/?>/ig, ' ')
      .replace(/<[^>]+>/g, ' ')));
  }
  function safeDecode(v){ try{ return decodeURIComponent(s(v)); }catch(e){ return s(v); } }
  function decodeQueryVal(v){
    var cur = trim(s(v));
    if(!cur) return '';
    for(var i = 0; i < 2; i++){
      if(!/%[0-9A-Fa-f]{2}/.test(cur)) break;
      var next = safeDecode(cur);
      if(next === cur) break;
      cur = next;
    }
    return trim(cur);
  }
  function param(name, def){
    try{
      if(typeof MY_PARAMS === 'object' && MY_PARAMS && MY_PARAMS[name] !== undefined && MY_PARAMS[name] !== null && s(MY_PARAMS[name]) !== ''){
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
  function pageNo(){
    try{ var p = parseInt(typeof MY_PAGE !== 'undefined' ? MY_PAGE : 1, 10); return p > 0 ? p : 1; }catch(e){ return 1; }
  }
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
  function originOf(u){ var m = s(u).match(/^(https?:\/\/[^\/?#]+)/i); return m ? m[1] : base(); }
  function base(){
    var v = clean(getItem(KEYS.base, DEFAULT_BASE)).replace(/\/+$/, '');
    return /^https?:\/\//i.test(v) ? v : DEFAULT_BASE;
  }
  function setBase(u){
    u = clean(u).replace(/\/+$/, '');
    if(!/^https?:\/\//i.test(u)) return base();
    setItem(KEYS.base, u);
    _memCache = {};
    return u;
  }
  function absUrl(u, ref){
    u = decodeHtml(trim(u)).replace(/\\\//g, '/');
    if(!u || /^javascript:/i.test(u) || u === '#') return '';
    if(/^https?:\/\//i.test(u)) return u;
    if(u.indexOf('//') === 0) return 'https:' + u;
    var orig = originOf(ref || base());
    if(u.charAt(0) === '/') return orig + u;
    return s(ref || base()).replace(/[?#].*$/, '').replace(/[^\/]*$/, '') + u;
  }
  function isXnxxHost(u){
    return /^https?:\/\/(?:www\.)?xnxx(?:\d+)?\.(?:com|es|health|tv)(?:[\/?#]|$)/i.test(s(u));
  }
  function isVideoHref(u){
    return /\/video-[a-z0-9]+\//i.test(s(u));
  }
  function imgWithRef(u, ref){
    u = absUrl(u, ref);
    if(!u || /blank\.gif/i.test(u)) return '';
    u = u.replace(/@Referer=.*$/, '');
    return u + '@Referer=' + originOf(ref || base()) + '/';
  }
  function zhTag(name){
    var raw = clean(name);
    if(!raw) return '';
    var k = raw.toLowerCase();
    if(ZH_TAGS[k]) return ZH_TAGS[k];
    var k2 = k.replace(/[-_]+/g, ' ');
    if(ZH_TAGS[k2]) return ZH_TAGS[k2];
    return raw;
  }
  function uniqBy(arr, keyFn){
    var seen = {}, out = [], i, k;
    for(i = 0; i < (arr || []).length; i++){
      k = keyFn(arr[i]);
      if(!k || seen[k]) continue;
      seen[k] = 1;
      out.push(arr[i]);
    }
    return out;
  }
  function meta(html, name){
    var re = new RegExp('<meta\\b[^>]*(?:property|name)=["\']' + name.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&') + '["\'][^>]*content=["\']([^"\']*)["\']', 'i');
    var m = s(html).match(re);
    if(m) return decodeHtml(m[1]);
    var re2 = new RegExp('<meta\\b[^>]*content=["\']([^"\']*)["\'][^>]*(?:property|name)=["\']' + name.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&') + '["\']', 'i');
    var m2 = s(html).match(re2);
    return m2 ? decodeHtml(m2[1]) : '';
  }
  function extractBracketArray(text, marker){
    var x = s(text), idx = x.indexOf(marker);
    if(idx < 0) return '';
    var start = x.indexOf('[', idx);
    if(start < 0) return '';
    var depth = 0, inStr = false, quote = '', esc = false;
    for(var i = start; i < x.length; i++){
      var ch = x.charAt(i);
      if(inStr){
        if(esc) esc = false;
        else if(ch === '\\') esc = true;
        else if(ch === quote) inStr = false;
      } else {
        if(ch === '"' || ch === "'"){ inStr = true; quote = ch; }
        else if(ch === '[') depth++;
        else if(ch === ']'){ depth--; if(depth === 0) return x.slice(start, i + 1); }
      }
    }
    return '';
  }
  function pickImgPreferJpg(blk, ref){
    var x = s(blk), m, cands = [];
    var attrs = ['data-src', 'data-srcset', 'data-original', 'src', 'srcset'];
    for(var ai = 0; ai < attrs.length; ai++){
      var re = new RegExp('\\b' + attrs[ai] + '\\s*=\\s*["\']([^"\']+)["\']', 'ig');
      while((m = re.exec(x))){
        var u = trim(m[1].split(',')[0].split(/\s+/)[0]);
        if(!u || /blank\.gif/i.test(u) || /^data:/i.test(u)) continue;
        cands.push(absUrl(u, ref));
      }
    }
    var i;
    for(i = 0; i < cands.length; i++){
      if(/\.(?:jpe?g|png|webp)(?:[?#]|$)/i.test(cands[i])) return cands[i];
    }
    for(i = 0; i < cands.length; i++){
      if(!/\.avif(?:[?#]|$)/i.test(cands[i])) return cands[i];
    }
    return cands[0] || '';
  }
  function pickBestCover(list, ref){
    var i, u;
    for(i = 0; i < (list || []).length; i++){
      u = absUrl(list[i], ref);
      if(u && !/blank\.gif/i.test(u) && /\.(?:jpe?g|png)(?:[?#]|$)/i.test(u)) return u;
    }
    for(i = 0; i < (list || []).length; i++){
      u = absUrl(list[i], ref);
      if(u && !/blank\.gif/i.test(u)) return u;
    }
    return '';
  }

  /* ---------------- Preferences & Local Storage ---------------- */
  function prefQuality(){
    var v = clean(getItem(KEYS.prefQuality, 'best'));
    return v || 'best';
  }
  function prefSubtitle(){
    var v = clean(getItem(KEYS.prefSub, 'zh'));
    return v || 'zh';
  }
  function coverLayout(){
    var v = clean(getItem(KEYS.coverLayout, 'movie_2'));
    return (v === 'movie_3' || v === 'movie_1_left_pic') ? v : 'movie_2';
  }

  var DEFAULT_GROUP = '默认';
  var Store = {
    readArr: function(k){
      try{ var a = JSON.parse(getItem(k, '[]') || '[]'); return isArr(a) ? a : []; }catch(e){ return []; }
    },
    writeArr: function(k, arr){ setItem(k, JSON.stringify(arr || [])); },
    has: function(k, url){
      var a = Store.readArr(k);
      for(var i = 0; i < a.length; i++) if(a[i] && a[i].url === url) return true;
      return false;
    },
    upsert: function(k, item, max){
      if(!item || !item.url) return;
      var a = Store.readArr(k).filter(function(x){ return x && x.url !== item.url; });
      a.unshift(item);
      if(max && a.length > max) a = a.slice(0, max);
      Store.writeArr(k, a);
    },
    remove: function(k, url){
      Store.writeArr(k, Store.readArr(k).filter(function(x){ return x && x.url !== url; }));
    },
    addRecent: function(k, item, max){ Store.upsert(k, item, max || 100); }
  };
  function favKeyOf(kind){
    if(kind === 'creator') return KEYS.favCreator;
    if(kind === 'tag') return KEYS.favTag;
    return KEYS.favVideo;
  }
  function getFavGroups(kind){
    try{
      var all = JSON.parse(getItem(KEYS.favGroups, '{}') || '{}');
      var list = all && isArr(all[kind]) ? all[kind] : [];
      var out = [DEFAULT_GROUP];
      for(var i = 0; i < list.length; i++){
        var g = clean(list[i]);
        if(g && out.indexOf(g) < 0) out.push(g);
      }
      return out;
    }catch(e){ return [DEFAULT_GROUP]; }
  }
  function favGroupOf(kind, url){
    var a = Store.readArr(favKeyOf(kind));
    for(var i = 0; i < a.length; i++) if(a[i] && a[i].url === url) return clean(a[i].group) || DEFAULT_GROUP;
    return DEFAULT_GROUP;
  }
  function saveSearchHistory(kw){
    kw = decodeQueryVal(kw);
    if(!kw) return;
    var arr = Store.readArr(KEYS.searchHistory), n = [kw], i, cur;
    for(i = 0; i < arr.length && n.length < 15; i++){
      cur = decodeQueryVal(arr[i]);
      if(cur && cur !== kw && n.indexOf(cur) < 0) n.push(cur);
    }
    Store.writeArr(KEYS.searchHistory, n);
  }

  /* ---------------- HTTP Layer with 6-Mirror Auto Failover ---------------- */
  var _memCache = {};
  function clearMemCache(){ _memCache = {}; }
  function isBadHtml(body){
    var x = s(body);
    if(!x || x.length < 180) return true;
    return /just a moment\.\.\.|cf-chl-|attention required! \| cloudflare/i.test(x);
  }
  function rawFetch(url, opt){
    opt = opt || {};
    var ref = opt.ref || (originOf(url) + '/');
    var hdrs = {
      'User-Agent': UA,
      'Referer': ref,
      'Accept': opt.accept || 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8'
    };
    if(opt.origin) hdrs['Origin'] = opt.origin;
    if(opt.ajax) hdrs['X-Requested-With'] = 'XMLHttpRequest';
    var fOpts = { headers: hdrs, timeout: opt.timeout || 12000, withStatusCode: true };
    if(opt.method) fOpts.method = opt.method;
    if(opt.body !== undefined) fOpts.body = opt.body;
    var raw = '';
    try{ raw = s(fetch(url, fOpts)); }catch(e){ return { ok: false, status: 0, body: '', error: s(e && e.message || e) }; }
    var status = 200, body = raw;
    if(trim(raw).charAt(0) === '{'){
      try{
        var j = JSON.parse(raw);
        if(j && typeof j === 'object' && ('statusCode' in j || 'body' in j)){
          status = Number(j.statusCode || 0) || 200;
          body = s(j.body);
        }
      }catch(e2){}
    }
    var ok = opt.raw ? (status >= 200 && status < 400 && !!body) : (status >= 200 && status < 400 && !isBadHtml(body));
    return {
      ok: ok,
      status: status,
      body: body,
      error: ok ? '' : (status ? ('HTTP ' + status + (body.length < 180 ? ' 返回为空或过短' : ' 触发验证')) : '网络请求失败')
    };
  }
  function fetchHtml(url, opt){
    opt = opt || {};
    var ttl = opt.ttl === undefined ? 0 : Number(opt.ttl || 0);
    var ck = (opt.method || 'GET') + '|' + url + '|' + (opt.body || '');
    if(!opt.force && ttl > 0 && _memCache[ck] && (now() - _memCache[ck].ts) < ttl){
      return _memCache[ck].res;
    }
    var res = rawFetch(url, opt);
    if(res.ok){
      if(ttl > 0) _memCache[ck] = { ts: now(), res: res };
      return res;
    }
    // Auto failover across verified XNXX mirrors for XNXX page requests only
    if(!opt.noFailover && isXnxxHost(url)){
      var curOrig = originOf(url);
      for(var i = 0; i < BASE_PRESETS.length; i++){
        var altBase = BASE_PRESETS[i][1];
        if(altBase === curOrig) continue;
        var altUrl = url.replace(/^https?:\/\/[^\/]+/i, altBase);
        var altRes = rawFetch(altUrl, Object.assign ? opt : opt);
        if(altRes.ok){
          setItem(KEYS.base, altBase);
          altRes.finalUrl = altUrl;
          altRes.switchedHost = altBase;
          if(ttl > 0) _memCache[ck] = { ts: now(), res: altRes };
          return altRes;
        }
      }
    }
    return res;
  }

  /* ---------------- Parsers ---------------- */
  function parseHomeCats(html, ref){
    var x = s(html), u = ref || base();
    var arrStr = extractBracketArray(x, 'write_thumb_block_list(');
    if(!arrStr) return [];
    var arr = null;
    try{ arr = JSON.parse(arrStr); }catch(e){ return []; }
    if(!isArr(arr)) return [];
    var out = [], seen = {}, i, o, cleanHref, rawTitle, zh, displayName, cover;
    for(i = 0; i < arr.length; i++){
      o = arr[i] || {};
      if(o.isfw) continue;
      var rawU = s(o.u || '');
      if(!rawU || rawU.charAt(0) !== '/') continue; // Filter external ads (sexstories.com, nutaku.net, etc.)
      var hasTop = /[?&]top(?:&|=|$)/i.test(rawU);
      var cleanPath = rawU.replace(/\?.*$/, '');
      cleanHref = absUrl(cleanPath + (hasTop ? '?top' : ''), u);
      if(!cleanHref || seen[cleanHref]) continue;
      var ty = cleanPath === '/todays-selection' ? 'selection' : (o.ty === 'cat' ? 'cat' : 'search');
      rawTitle = clean(decodeHtml(o.tf || o.t || ''));
      if(ty === 'selection' && (!rawTitle || /建议|recommended/i.test(rawTitle) || rawTitle === '今日精选')){
        displayName = rawTitle || '今日精选';
      } else {
        zh = zhTag(rawTitle);
        if(ty === 'search' && zh !== rawTitle && !/[\u4e00-\u9fff]/.test(rawTitle)){
          displayName = zh + ' · ' + rawTitle;
        } else {
          displayName = zh;
        }
      }
      cover = pickBestCover([o.i, o.ia], u);
      if(!displayName || !cover) continue;
      seen[cleanHref] = 1;
      out.push({
        type: 'cat',
        ty: ty,
        name: displayName,
        rawTitle: rawTitle,
        url: cleanHref,
        hasTop: hasTop,
        cover: cover,
        count: clean(o.n || ''),
        isSelection: cleanPath === '/todays-selection'
      });
    }
    return out;
  }

  function parseVideos(html, ref){
    var x = s(html), u = ref || base(), out = [], seen = {};
    var blocks = x.split(/<div\b[^>]*class=["'][^"']*\bthumb-block\b[^"']*["']/i);
    var i;
    for(i = 1; i < blocks.length; i++){
      var blk = blocks[i];
      if(/thumb-cat|thumb-channel-premium/i.test(blk.slice(0, 140))) continue;
      var aM = blk.match(/<a\b[^>]*href=["']([^"']*\/video-[a-z0-9]+\/[^"'?#]+)["'][^>]*>/i);
      if(!aM) continue;
      var href = absUrl(aM[1], u);
      if(!href || !isVideoHref(href)) continue;
      var eidM = href.match(/\/video-([a-z0-9]+)\//i);
      var key = eidM ? eidM[1] : href;
      if(seen[key]) continue;
      var cover = pickImgPreferJpg(blk, u);
      if(!cover) continue;
      // Support both new (<a class="title">) and classic (<p><a href="/video-..." title="...">)
      var titleM = blk.match(/<a\b[^>]*class=["'][^"']*\btitle\b[^"']*["'][^>]*>([\s\S]{1,320}?)<\/a>/i)
        || blk.match(/<div\b[^>]*class=["'][^"']*thumb-under[^"']*["'][\s\S]{0,600}?<p\b[^>]*>[\s\S]{0,120}?<a\b[^>]*title=["']([^"']{2,260})["']/i)
        || blk.match(/<div\b[^>]*class=["'][^"']*thumb-under[^"']*["'][\s\S]{0,600}?<p\b[^>]*>[\s\S]{0,120}?<a\b[^>]*>([\s\S]{1,320}?)<\/a>/i)
        || blk.match(/<img\b[^>]*\balt=["']([^"']{2,260})["']/i);
      var title = titleM ? stripTags(titleM[1]) : '';
      if(!title) continue;
      var metaIdx = blk.indexOf('metadata');
      var metaBlk = metaIdx >= 0 ? blk.slice(metaIdx, metaIdx + 420) : blk;
      var metaTxt = stripTags(metaBlk);
      var durM = metaTxt.match(/(\d+\s*(?:h\s*\d+\s*min|min|sec))/i);
      var vwM = metaBlk.match(/([\d.,]+\s*[KMBkmb]?)\s*<span[^>]*class=["'][^"']*icf-eye/i);
      var qM = metaTxt.match(/\b(\d{3,4}p|4K|HD)\b/i);
      var pvvM = blk.match(/\bdata-pvv=["']([^"']+)["']/i) || blk.match(/"previewVideo"\s*:\s*"([^"]+)"/i);
      var upM = blk.match(/<div\b[^>]*class=["'][^"']*uploader[^"']*["'][^>]*>[\s\S]{0,300}?<a\b[^>]*href=["']([^"'?#]+)["'][^>]*>([\s\S]{1,140}?)<\/a>/i);
      seen[key] = 1;
      out.push({
        id: key,
        type: 'video',
        url: href,
        title: title,
        cover: cover,
        duration: durM ? clean(durM[1]) : '',
        views: vwM ? clean(vwM[1]) : '',
        quality: qM ? clean(qM[1]).toUpperCase() : '',
        preview: pvvM ? absUrl(pvvM[1], u) : '',
        uploader: upM ? { name: stripTags(upM[2]), url: absUrl(upM[1], u) } : null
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
        candU = originOf(ref || base()) + '/video-' + o.eid + '/' + (slugM && slugM[1] !== '_' ? slugM[1] : '_');
      }
      u = (candU && isVideoHref(candU)) ? candU : (o.eid ? (originOf(ref || base()) + '/video-' + o.eid + '/_') : '');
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

  function parseSubtitles(html, ref){
    var x = s(html), u = ref || base();
    var m = x.match(/html5player\.setSubtitles\(\s*['"]([^'"]*)['"]\s*,\s*/i);
    if(!m) return { origLang: '', tracks: [] };
    var origLang = clean(m[1]);
    var arrStr = extractBracketArray(x.slice(m.index), '[');
    if(!arrStr) return { origLang: origLang, tracks: [] };
    var arr = null;
    try{ arr = JSON.parse(arrStr); }catch(e){ return { origLang: origLang, tracks: [] }; }
    if(!isArr(arr)) return { origLang: origLang, tracks: [] };
    var tracks = [], seen = {}, i, it, fUrl;
    for(i = 0; i < arr.length; i++){
      it = arr[i] || {};
      fUrl = absUrl(it.f || it.url || '', u);
      var lang = clean(it.l || it.lang || '');
      if(!fUrl || !lang || seen[lang]) continue;
      seen[lang] = 1;
      tracks.push({
        lang: lang,
        name: clean(it.n || it.name || lang),
        label: clean(it.t || it.label || it.n || lang),
        country: clean(it.c || ''),
        url: fUrl
      });
    }
    // Sort Chinese first, then original language, then English
    tracks.sort(function(a, b){
      function rank(t){
        if(isZhTrack(t)) return 0;
        if(origLang && t.lang === origLang) return 1;
        if(/^en\b/i.test(t.lang)) return 2;
        return 3;
      }
      return rank(a) - rank(b);
    });
    return { origLang: origLang, tracks: tracks };
  }

  function isZhTrack(t){
    if(!t) return false;
    var l = s(t.lang).toLowerCase();
    return l === 'zh' || l.indexOf('zh-') === 0 || l.indexOf('zh_') === 0 || /chinese|中文/i.test(s(t.name) + ' ' + s(t.label));
  }

  function pickSubtitleTrack(subInfo, pref){
    var tracks = subInfo && isArr(subInfo.tracks) ? subInfo.tracks : [];
    if(!tracks.length) return null;
    var mode = clean(pref || prefSubtitle() || 'zh').toLowerCase();
    if(mode === 'off' || mode === 'none') return null;
    var i;
    if(mode === 'zh'){
      for(i = 0; i < tracks.length; i++) if(isZhTrack(tracks[i])) return tracks[i];
      return null;
    }
    if(mode === 'orig'){
      var ol = s(subInfo.origLang).toLowerCase();
      if(ol){
        for(i = 0; i < tracks.length; i++) if(s(tracks[i].lang).toLowerCase() === ol) return tracks[i];
      }
      return tracks[0] || null;
    }
    for(i = 0; i < tracks.length; i++) if(s(tracks[i].lang).toLowerCase() === mode) return tracks[i];
    return null;
  }

  function cleanVtt(text){
    var raw = s(text).replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
    if(!raw) return '';
    // Strip WebVTT voice tags (<v a>, <v Speaker>, </v>) so Hiker renders clean Chinese cues
    return raw.replace(/<v(?:\.[^>\s]+)?(?:\s+[^>]*)?>/ig, '').replace(/<\/v>/ig, '');
  }

  function prepareSubtitleFile(track, ref){
    if(!track || !track.url) return '';
    var u = track.url;
    var r = rawFetch(u, { raw: true, ref: ref || (originOf(u) + '/'), origin: originOf(ref || base()), timeout: 6000, accept: 'text/vtt,text/plain,*/*' });
    if(!r.ok || !r.body || r.body.length > 3000000) return '';
    var body = cleanVtt(r.body);
    if(!body || /^<(!DOCTYPE|html)|^#EXTM3U/i.test(body)) return '';
    if(!/^WEBVTT/i.test(body) && !/\d\d:\d\d[.,]\d+\s*-->/.test(body)) return '';
    var ext = /^WEBVTT/i.test(body) ? 'vtt' : 'srt';
    var hikerPath = 'hiker://files/cache/xnxx_sub_' + hash(u + '|' + track.lang) + '.' + ext;
    if(typeof writeFile === 'function' && typeof getPath === 'function'){
      try{
        writeFile(hikerPath, body);
        var realPath = s(getPath(hikerPath) || '');
        if(realPath){
          return realPath.indexOf('file://') === 0 ? realPath : ('file://' + realPath);
        }
      }catch(e){}
    }
    return u;
  }

  function normQuality(h){
    h = parseInt(h, 10) || 0;
    if(h >= 2000) return 2160;
    if(h >= 1000) return 1080;
    if(h >= 680) return 720;
    if(h >= 440) return 480;
    if(h >= 320) return 360;
    if(h >= 200) return 250;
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
    var vidIdM = x.match(/["']id_video["']\s*:\s*["']?(\d+)/i) || x.match(/id_video\s*[:=]\s*(\d+)/i);
    var vidId = vidIdM ? vidIdM[1] : '';
    var eidM = x.match(/setEncodedIdVideo\(\s*['"]([^'"]+)['"]\s*\)/i) || s(u).match(/\/video-([a-z0-9]+)\//i);
    var eid = eidM ? eidM[1] : '';
    var titleM = x.match(/setVideoTitle\(\s*['"]([^'"]+)['"]\s*\)/i);
    var title = clean(decodeHtml(titleM ? titleM[1] : (meta(x, 'og:title') || '').replace(/\s*-\s*XNXX.*$/i, '')));
    if(!title){
      var stM = x.match(/class=["'][^"']*video-title[^"']*["'][^>]*>[\s\S]{0,160}?<strong>([\s\S]{1,320}?)<\/strong>/i);
      if(stM) title = stripTags(stM[1]);
    }
    var ogImg = meta(x, 'og:image');
    var tStd = x.match(/setThumbUrl\(\s*['"]([^'"]+)['"]\s*\)/i);
    var t169 = x.match(/setThumbUrl169\(\s*['"]([^'"]+)['"]\s*\)/i);
    var cover = pickBestCover([ogImg, tStd && tStd[1], t169 && t169[1]], u);

    var hlsM = x.match(/setVideoHLS\(\s*['"]([^'"]+)['"]\s*\)/i);
    var highM = x.match(/setVideoUrlHigh\(\s*['"]([^'"]+)['"]\s*\)/i);
    var lowM = x.match(/setVideoUrlLow\(\s*['"]([^'"]+)['"]\s*\)/i);
    var descM = x.match(/class=["'][^"']*video-description[^"']*["'][^>]*>([\s\S]{1,2000}?)<\/p>/i);
    var metaBoxM = x.match(/class=["'][^"']*video-title-container[^"']*["'][^>]*>([\s\S]{1,1200}?)<\/div>\s*<\/div>/i)
      || x.match(/class=["'][^"']*video-title-container[^"']*["'][^>]*>([\s\S]{1,1200})/i);
    var metaBox = metaBoxM ? metaBoxM[1] : '';
    var durM = metaBox.match(/(\d+\s*(?:h\s*\d+\s*min|min|sec))/i) || x.match(/property=["']video:duration["'][^>]*content=["'](\d+)["']/i);
    var duration = durM ? clean(durM[1]) : '';
    if(/^\d+$/.test(duration)){
      var sec = parseInt(duration, 10);
      duration = Math.floor(sec / 60) + ':' + ((sec % 60 < 10) ? '0' : '') + (sec % 60);
    }
    var rateM = x.match(/class=["'][^"']*rating-box[^"']*["'][^>]*>([^<]+)</i);
    var rating = rateM ? clean(rateM[1]) : '';
    var goodM = x.match(/vote-action-good[\s\S]{0,160}?class=["'][^"']*value[^"']*["'][^>]*>([^<]+)</i);
    var views = goodM ? ('赞 ' + clean(goodM[1])) : '';

    var uploader = null;
    var upM = metaBox.match(/<a\b[^>]*href=["']([^"'?#]+)["'][^>]*>([\s\S]{1,160}?)<\/a>/i);
    if(upM && !/^\/video-/i.test(upM[1])){
      uploader = { type: 'creator', name: stripTags(upM[2]), url: absUrl(upM[1], u), desc: '创作者 / 频道主页' };
    } else {
      var upNameM = x.match(/setUploaderName\(\s*['"]([^'"]+)['"]\s*\)/i);
      if(upNameM) uploader = { type: 'creator', name: clean(decodeHtml(upNameM[1])), url: originOf(u) + '/search/' + encodeURIComponent(clean(decodeHtml(upNameM[1]))), desc: '点击搜索该创作者更多作品' };
    }

    var tags = [], tIdx = x.indexOf('video-tags');
    if(tIdx >= 0){
      var tBlk = x.slice(tIdx, tIdx + 5000).split(/<\/div>/i)[0];
      var tRe = /<a\b[^>]*class=["'][^"']*is-keyword[^"']*["'][^>]*href=["']([^"'?#]+)["'][^>]*>([\s\S]{1,80}?)<\/a>/ig, tm;
      while((tm = tRe.exec(tBlk))){
        var tn = stripTags(tm[2]);
        if(!tn || tn.length > 40) continue;
        tags.push({ name: zhTag(tn), rawName: tn, url: absUrl(tm[1], u) });
      }
      tags = uniqBy(tags, function(z){ return z.url; }).slice(0, 24);
    }

    var related = [];
    var relRaw = extractBracketArray(x, 'var video_related');
    if(relRaw){
      try{ related = parseApiVideos({ videos: JSON.parse(relRaw) }, u).items.slice(0, 24); }catch(e){}
    }
    if(!related.length){
      related = parseVideos(x, u).filter(function(v){ return v.url !== u; }).slice(0, 24);
    }

    return {
      vidId: vidId,
      eid: eid,
      url: u,
      title: title || '视频',
      description: descM ? stripTags(descM[1]) : '',
      cover: cover,
      duration: duration,
      views: views,
      rating: rating,
      uploader: uploader,
      tags: tags,
      subtitles: parseSubtitles(x, u),
      hlsUrl: hlsM ? absUrl(hlsM[1], u) : '',
      mp4High: highM ? absUrl(highM[1], u) : '',
      mp4Low: lowM ? absUrl(lowM[1], u) : '',
      related: related
    };
  }

  function parsePornstars(html, ref){
    var x = s(html), u = ref || base(), out = [], seen = {};
    var blocks = x.split(/<div\b[^>]*id=["']profile_([^"']+)["'][^>]*class=["'][^"']*thumb-block[^"']*["']/i);
    var i;
    for(i = 1; i + 1 < blocks.length; i += 2){
      var slug = clean(blocks[i]);
      var blk = blocks[i + 1].slice(0, 3500);
      var aM = blk.match(/<a\b[^>]*href=["'](\/(?:pornstar|porn-maker|channels|model|profiles)\/[^"'?#]+)["']/i);
      if(!aM) continue;
      var href = absUrl(aM[1], u);
      if(!href || seen[href]) continue;
      var imgM = blk.match(/https?:\\?\/\\?\/thumb[^'"\\s)]+\.(?:jpg|jpeg|png)/i);
      var cover = imgM ? absUrl(imgM[0].replace(/\\\//g, '/'), u) : pickImgPreferJpg(blk, u);
      var nmM = blk.match(/class=["'][^"']*profile-name[^"']*["'][^>]*>[\s\S]{0,160}?<a\b[^>]*>([\s\S]{1,120}?)<\/a>/i)
        || blk.match(/<p\b[^>]*class=["'][^"']*profile-name[^"']*["'][^>]*>([\s\S]{1,160}?)<\/p>/i);
      var name = nmM ? stripTags(nmM[1]) : clean(safeDecode(slug).replace(/[-_]+/g, ' '));
      if(!name) continue;
      var cntM = blk.match(/([\d.,]+)\s*(?:videos?|個視頻|个视频|视频)/i);
      seen[href] = 1;
      out.push({ type: 'creator', url: href, name: name, avatar: cover, desc: cntM ? (clean(cntM[1]) + ' 部视频') : '演员主页' });
    }
    return out;
  }

  function parseTags(html, ref){
    var x = s(html), u = ref || base(), out = [], seen = {};
    var idx = x.indexOf('id="tags"');
    var scope = idx >= 0 ? x.slice(idx, idx + 150000).split(/<\/ul>/i)[0] : x;
    var re = /<li\b[^>]*>[\s\S]{0,120}?<a\b[^>]*href=["'](\/search\/[^"'?#]+)["'][^>]*>([\s\S]{1,100}?)<\/a>(?:\s*<strong[^>]*>([^<]+)<\/strong>)?/ig, m;
    while((m = re.exec(scope))){
      var href = absUrl(m[1], u);
      if(!href || seen[href]) continue;
      var rawName = stripTags(m[2]);
      if(!rawName || rawName.length > 42) continue;
      seen[href] = 1;
      out.push({ type: 'tag', name: zhTag(rawName), rawName: rawName, url: href, count: m[3] ? clean(m[3]) : '' });
    }
    return out;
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

  /* ---------------- PlayModel Builder (Local HLS Playlist + Semicolon-Free UA + Chinese Subtitle) ---------------- */
  function rewriteHlsMediaPlaylist(text, mediaUrl){
    var lines = s(text).split(/\r?\n/), out = [], i, ln;
    for(i = 0; i < lines.length; i++){
      ln = trim(lines[i]);
      if(!ln){ out.push(''); continue; }
      if(ln.indexOf('#EXT-X-KEY') === 0 || ln.indexOf('#EXT-X-MAP') === 0){
        ln = ln.replace(/URI="([^"]+)"/i, function(_, ku){ return 'URI="' + absUrl(ku, mediaUrl) + '"'; });
        out.push(ln);
      } else if(ln.charAt(0) === '#'){
        out.push(ln);
      } else {
        out.push(absUrl(ln, mediaUrl));
      }
    }
    return out.join('\n');
  }

  function materializeHlsPlaylist(mediaUrl, ref){
    if(!mediaUrl) return '';
    var r = rawFetch(mediaUrl, { raw: true, ref: ref || (originOf(mediaUrl) + '/'), accept: 'application/vnd.apple.mpegurl,*/*', timeout: 8000 });
    if(!r.ok || !r.body || r.body.indexOf('#EXTM3U') < 0 || r.body.indexOf('#EXTINF') < 0) return '';
    var rewritten = rewriteHlsMediaPlaylist(r.body, mediaUrl);
    var hikerPath = 'hiker://files/cache/xnxx_hls_' + hash(mediaUrl) + '.m3u8';
    try{
      if(typeof getPath === 'function' && typeof Packages !== 'undefined' && Packages.java){
        var realPath = s(getPath(hikerPath) || '').replace(/^file:\/\//i, '');
        if(realPath){
          var f = new Packages.java.io.File(realPath);
          var parent = f.getParentFile();
          if(parent && !parent.exists()) parent.mkdirs();
          var bytes = new Packages.java.lang.String(rewritten).getBytes('UTF-8');
          var fos = new Packages.java.io.FileOutputStream(f);
          try{ fos.write(bytes); fos.flush(); }finally{ try{ fos.close(); }catch(_c){} }
          if(f.exists() && Number(f.length()) > 20) return 'file://' + realPath;
        }
      }
    }catch(je){}
    if(typeof writeFile === 'function' && typeof getPath === 'function'){
      try{
        writeFile(hikerPath, rewritten);
        var localPath = s(getPath(hikerPath) || '');
        if(localPath){
          return localPath.indexOf('file://') === 0 ? localPath : ('file://' + localPath);
        }
      }catch(e){}
    }
    return '';
  }

  function sortPlaySources(sources, prefQ){
    var list = (sources || []).slice();
    var pq = prefQ || prefQuality() || 'best';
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
      // Default 'best': highest resolution & highest bandwidth FIRST; local materialized playlist ahead of remote
      return ((b.quality || 0) - (a.quality || 0))
        || ((b.bandwidth || 0) - (a.bandwidth || 0))
        || ((b.local ? 1 : 0) - (a.local ? 1 : 0));
    });
    return list;
  }

  function buildPlayModel(pageUrlRef, sources, prefQ, subtitleUrl){
    var list = sortPlaySources(sources, prefQ);
    if(!list.length) return '';
    var urls = [], names = [], headers = [], i;
    for(i = 0; i < list.length; i++){
      urls.push(list[i].url);
      names.push(list[i].name);
      headers.push({ 'User-Agent': PLAY_UA });
    }
    var payload = { urls: urls, names: names, headers: headers };
    if(subtitleUrl) payload.subtitle = subtitleUrl;
    return JSON.stringify(payload);
  }

  function resolveStreamsFromDetail(det){
    var sources = [];
    if(det.hlsUrl){
      var m3 = rawFetch(det.hlsUrl, { raw: true, ref: det.url, accept: 'application/vnd.apple.mpegurl,*/*' });
      if(m3.ok && m3.body.indexOf('#EXTM3U') >= 0){
        var subs = parseMasterM3u8(m3.body, det.hlsUrl);
        for(var i = 0; i < subs.length; i++) sources.push(subs[i]);
      }
      sources.push({ url: det.hlsUrl, quality: 1, bandwidth: 0, name: '自适应', format: 'hls_master' });
    }
    if(det.mp4High) sources.push({ url: det.mp4High, quality: 0, bandwidth: 0, name: 'MP4高清', format: 'mp4_high' });
    if(det.mp4Low && det.mp4Low !== det.mp4High) sources.push({ url: det.mp4Low, quality: 0, bandwidth: 0, name: 'MP4标清', format: 'mp4_low' });
    return sources;
  }

  function resolvePlay(videoUrl, prefQ, subPref){
    videoUrl = absUrl(videoUrl, base());
    if(!videoUrl) return 'toast://缺少视频地址';
    var r = fetchHtml(videoUrl, { ttl: 120000, ref: base() + '/' });
    var det = r.ok ? parseDetail(r.body, r.finalUrl || videoUrl) : null;
    if(!det || (!det.hlsUrl && !det.mp4High && !det.mp4Low)){
      r = fetchHtml(videoUrl, { ttl: 0, force: true, ref: base() + '/' });
      det = r.ok ? parseDetail(r.body, r.finalUrl || videoUrl) : null;
    }
    if(det){
      var finalUrl = r.finalUrl || videoUrl;
      var pq = prefQ || prefQuality();
      var streams = resolveStreamsFromDetail(det);
      if(streams.length){
        var sorted = sortPlaySources(streams, pq);
        var expanded = [], t0 = now(), materialized = 0, i, st, localUrl;
        for(i = 0; i < sorted.length; i++){
          st = sorted[i];
          if(st.format === 'hls' && materialized < 2 && (materialized === 0 || (now() - t0) < 3500)){
            materialized++;
            localUrl = materializeHlsPlaylist(st.url, finalUrl);
            if(localUrl){
              expanded.push({ url: localUrl, quality: st.quality, bandwidth: st.bandwidth, name: st.name, format: 'hls', local: true });
              expanded.push({ url: st.url, quality: st.quality, bandwidth: st.bandwidth, name: st.name + ' (直连)', format: 'hls', local: false });
              continue;
            }
          }
          expanded.push(st);
        }
        var track = pickSubtitleTrack(det.subtitles, subPref || prefSubtitle());
        var subUrl = track ? prepareSubtitleFile(track, finalUrl) : '';
        return buildPlayModel(finalUrl, expanded, pq, subUrl);
      }
    }
    return 'video://' + videoUrl;
  }

  /* ---------------- URL Helpers for XNXX Search & Pagination ---------------- */
  function buildSearchUrl(kw, p, opts){
    opts = opts || {};
    var segs = ['/search'];
    if(opts.sort === 'hits' || opts.sort === 'random') segs.push(opts.sort);
    if(opts.date === 'month' || opts.date === 'year') segs.push(opts.date);
    if(opts.dur) segs.push(opts.dur);
    if(opts.quality === 'hd-only' || opts.quality === 'fullhd') segs.push(opts.quality);
    if(opts.sub === 'spokenOrSubt' || opts.sub === 'spoken') segs.push(opts.sub);
    segs.push(encodeURIComponent(decodeQueryVal(kw)).replace(/%20/g, '+').replace(/[!'()*]/g, function(c){ return '%' + c.charCodeAt(0).toString(16).toUpperCase(); }));
    var p0 = Math.max(0, (parseInt(p, 10) || 1) - 1);
    if(p0 > 0) segs.push(String(p0));
    return base() + segs.join('/');
  }
  function buildCategoryUrl(rawUrl, fallbackTitle, p, opts){
    opts = opts || {};
    var uStr = s(rawUrl);
    var m = uStr.match(/\/search\/(?:hits\/|random\/|year\/|month\/|0-10min\/|10min\+\/|10-20min\/|20min\+\/|hd-only\/|fullhd\/|spoken\/|spokenOrSubt\/)*([^\/?#]+)/i);
    if(!m) return buildSearchUrl(fallbackTitle, p, opts);
    var slug = trim(m[1]);
    var segs = ['/search'];
    if(opts.sort === 'hits' || opts.sort === 'random') segs.push(opts.sort);
    if(opts.date === 'month' || opts.date === 'year') segs.push(opts.date);
    if(opts.dur) segs.push(opts.dur);
    if(opts.quality === 'hd-only' || opts.quality === 'fullhd') segs.push(opts.quality);
    if(opts.sub === 'spokenOrSubt' || opts.sub === 'spoken') segs.push(opts.sub);
    segs.push(slug);
    var p0 = Math.max(0, (parseInt(p, 10) || 1) - 1);
    if(p0 > 0) segs.push(String(p0));
    var hasTop = /[?&]top(?:&|=|$)/i.test(uStr);
    var topSuffix = (hasTop && !opts.sort) ? '?top' : '';
    return base() + segs.join('/') + topSuffix;
  }
  function currentBestMonth(){
    var d = new Date();
    var y = d.getFullYear(), m = d.getMonth(); // 0-indexed: previous month for /best/YYYY-MM
    if(m === 0){ y -= 1; m = 12; }
    return y + '-' + (m < 10 ? ('0' + m) : String(m));
  }
  function bestPageUrl(p){
    var p0 = Math.max(0, (parseInt(p, 10) || 1) - 1);
    if(p0 === 0) return base() + '/best';
    var ym = clean(getMyVar('xn_best_ym', '')) || currentBestMonth();
    return base() + '/best/' + ym + '/' + p0;
  }

  /* ---------------- UI Helpers (Royal Navy #1045B8) ---------------- */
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
  function playLazy(videoUrl, q, subPref){
    return $('#noLoading#').lazyRule(function(u, pq, sp){
      try{ return $.require('xnxx').resolvePlay(u, pq, sp); }catch(e){ return 'toast://播放失败：' + String(e && e.message || e); }
    }, videoUrl, q || '', subPref || '');
  }
  function toggleFavLazy(kind, item){
    return $('#noLoading#').lazyRule(function(k, raw){
      try{
        var mod = $.require('xnxx'), o = JSON.parse(raw);
        if(mod.hasFav(k, o.url)){ mod.removeFav(k, o.url); refreshPage(false); return 'toast://已取消收藏'; }
        mod.addFav(k, o); refreshPage(false); return 'toast://已收藏';
      }catch(e){ return 'toast://操作失败'; }
    }, kind, JSON.stringify(item));
  }
  function renderVideoCard(v, colType){
    var desc = [v.quality, v.duration, v.views ? (v.views + '观看') : '', v.uploader && v.uploader.name ? v.uploader.name : ''].filter(Boolean).join(' · ');
    var favObj = { type: 'video', url: v.url, title: v.title, cover: v.cover, desc: desc, time: now() };
    var lc = [
      { title: Store.has(KEYS.favVideo, v.url) ? '取消收藏' : '⭐ 本地收藏', js: $.toString(function(raw){ try{ var m = $.require('xnxx'), o = JSON.parse(raw); if(m.hasFav('video', o.url)){ m.removeFav('video', o.url); return 'toast://已取消收藏'; } m.addFav('video', o); return 'toast://已收藏'; }catch(e){ return 'toast://操作失败'; } }, JSON.stringify(favObj)) },
      { title: '▶ 最高画质播放（默认中字）', js: $.toString(function(u){ try{ return $.require('xnxx').resolvePlay(u, 'best', ''); }catch(e){ return 'toast://播放失败'; } }, v.url) },
      { title: '📋 复制视频链接', js: $.toString(function(u){ try{ if(typeof setClipBoard==='function') setClipBoard(u); else if(typeof copy==='function') copy(u); }catch(e){} return 'toast://已复制'; }, v.url) },
      { title: '🌐 打开原网页', js: $.toString(function(u){ return 'web://' + u; }, v.url) }
    ];
    return {
      title: v.title,
      desc: desc,
      pic_url: imgWithRef(v.cover, v.url),
      img: imgWithRef(v.cover, v.url),
      col_type: colType || coverLayout(),
      url: pageUrl('xnxxDetail', { u: v.url, n: v.title, im: v.cover }),
      extra: { lineVisible: false, xn_u: v.url, xn_n: v.title, xn_im: v.cover || '', pageTitle: v.title, longClick: lc }
    };
  }
  function renderVideos(d, list, colType){
    for(var i = 0; i < (list || []).length; i++) d.push(renderVideoCard(list[i], colType));
  }
  function renderCreatorCard(c){
    var av = imgWithRef(c.avatar, c.url) || localIcon('pornstars');
    return {
      title: c.name,
      desc: c.desc || '演员 / 频道主页',
      pic_url: av,
      img: av,
      col_type: 'avatar',
      url: pageUrl('xnxxProfile', { u: c.url, n: c.name, im: c.avatar || '' }),
      extra: { lineVisible: false, xn_u: c.url, xn_n: c.name, xn_im: c.avatar || '', pageTitle: c.name }
    };
  }
  function renderTagChip(tg, colType){
    return {
      title: tg.name + (tg.count ? (' (' + tg.count + ')') : ''),
      col_type: colType || 'flex_button',
      url: pageUrl('xnxxCategory', { u: tg.url, n: tg.name }),
      extra: { lineVisible: false, xn_u: tg.url, xn_n: tg.name, pageTitle: tg.name }
    };
  }

  function renderHomeCatWall(d, filterVarKey){
    var b = base();
    var hr = fetchHtml(b + '/', { ttl: 300000 });
    var cats = hr.ok ? parseHomeCats(hr.body, b + '/') : [];
    var subMode = getMyVar(filterVarKey, 'all');
    var catCount = 0, searchCount = 0, i;
    for(i = 0; i < cats.length; i++){
      if(cats[i].ty === 'cat' || cats[i].ty === 'selection') catCount++;
      else searchCount++;
    }
    if(cats.length){
      d.push(tab('全部 (' + cats.length + ')', subMode === 'all', $('#noLoading#').lazyRule(function(k){
        putMyVar(k, 'all'); refreshPage(false); return 'hiker://empty';
      }, filterVarKey)));
      d.push(tab('精选分类 (' + catCount + ')', subMode === 'cat', $('#noLoading#').lazyRule(function(k){
        putMyVar(k, 'cat'); refreshPage(false); return 'hiker://empty';
      }, filterVarKey)));
      d.push(tab('热门主题 (' + searchCount + ')', subMode === 'search', $('#noLoading#').lazyRule(function(k){
        putMyVar(k, 'search'); refreshPage(false); return 'hiker://empty';
      }, filterVarKey)));
    }
    var shown = 0;
    for(i = 0; i < cats.length; i++){
      var hc = cats[i];
      if(subMode === 'cat' && hc.ty !== 'cat' && hc.ty !== 'selection') continue;
      if(subMode === 'search' && hc.ty !== 'search') continue;
      shown++;
      var favObj = { type: 'tag', url: hc.url, title: hc.name, desc: '分类墙', time: now() };
      var lc = [
        { title: Store.has(KEYS.favTag, hc.url) ? '取消收藏此分类' : '⭐ 收藏此分类', js: $.toString(function(raw){ try{ var m = $.require('xnxx'), o = JSON.parse(raw); if(m.hasFav('tag', o.url)){ m.removeFav('tag', o.url); return 'toast://已取消收藏'; } m.addFav('tag', o); return 'toast://已收藏'; }catch(e){ return 'toast://操作失败'; } }, JSON.stringify(favObj)) },
        { title: '🌐 打开原网页', js: $.toString(function(u){ return 'web://' + u; }, hc.url) }
      ];
      d.push({
        title: hc.name,
        desc: hc.isSelection ? '今日精选推荐' : (hc.count ? (hc.count + ' 部视频') : (hc.ty === 'cat' ? '官方分类' : '热门主题')),
        pic_url: imgWithRef(hc.cover, b + '/'),
        img: imgWithRef(hc.cover, b + '/'),
        col_type: 'movie_2',
        url: hc.isSelection ? pageUrl('xnxxSelection', {}) : pageUrl('xnxxCategory', { u: hc.url, n: hc.name }),
        extra: { lineVisible: false, xn_u: hc.url, xn_n: hc.name, pageTitle: hc.name, longClick: lc }
      });
    }
    if(!cats.length) emptyBox(d, '暂无首页分类', hr.error || '请切换线路重试', b + '/');
    else if(!shown) emptyBox(d, '当前筛选暂无分类', '请切换回「全部」查看。');
  }

  /* ============================================================================
   * PAGES (13 Clean Routes with XNXX Royal Navy #1045B8 UI)
   * ============================================================================ */
  function home(){
    setPageTitle('XNXX');
    var d = [], p = pageNo(), mode = getMyVar('xn_home_mode', 'homecats'), b = base();

    if(p === 1){
      var navs = [
        ['今日精选', 'best', pageUrl('xnxxSelection', {})],
        ['标签分类', 'tags', pageUrl('xnxxTags', {})],
        ['演员明星', 'pornstars', pageUrl('xnxxPornstars', {})],
        ['收藏历史', 'library', pageUrl('xnxxLibrary', {})],
        ['线路设置', 'settings', pageUrl('xnxxSettings', {})]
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
        title: '🔍  搜索视频、标签、演员或中文/中字内容',
        col_type: 'text_center_1',
        url: pageUrl('xnxxSearchHub', {}),
        extra: { lineVisible: false, backgroundColor: SEARCH_BG }
      });
      var channels = [
        ['首页分类', 'homecats'],
        ['最佳影片', 'best'],
        ['今日精选', 'selection'],
        ['点击排行', 'hits'],
        ['中文专区', 'chinese'],
        ['日本专区', 'japanese'],
        ['亚洲专区', 'asian'],
        ['中字/对话', 'sub']
      ];
      for(var ci = 0; ci < channels.length; ci++){
        d.push(tab(channels[ci][0], mode === channels[ci][1], $('#noLoading#').lazyRule(function(v){
          putMyVar('xn_home_mode', v); refreshPage(false); return 'hiker://empty';
        }, channels[ci][1])));
      }
      var lmap = { best: '最佳影片', selection: '今日精选', hits: '点击排行', homecats: '首页分类墙', chinese: '中文专区', japanese: '日本专区', asian: '亚洲专区', sub: '含对话/字幕' };
      section(d, (lmap[mode] || '首页分类墙') + ' · ' + b.replace(/^https?:\/\//, ''), pageUrl('xnxxSettings', {}));
    }

    if(mode === 'homecats'){
      if(p > 1){ setResult([]); return; }
      renderHomeCatWall(d, 'xn_hc_filter');
      setResult(d);
      return;
    }

    var target = '';
    var p0 = Math.max(0, p - 1);
    if(mode === 'selection') target = p0 === 0 ? (b + '/todays-selection') : (b + '/todays-selection/' + p0);
    else if(mode === 'hits') target = p0 === 0 ? (b + '/hits') : (b + '/hits/' + p0);
    else if(mode === 'chinese') target = buildSearchUrl('chinese', p, {});
    else if(mode === 'japanese') target = buildSearchUrl('japanese', p, {});
    else if(mode === 'asian') target = buildSearchUrl('asian', p, {});
    else if(mode === 'sub') target = buildSearchUrl('japanese', p, { sub: 'spokenOrSubt' });
    else target = bestPageUrl(p);

    var r = fetchHtml(target, { ttl: 120000 });
    if(mode === 'best' && p === 1 && r.ok){
      var bm = r.body.match(/href=["']\/best\/(\d{4}-\d{2})\/\d+["']/i);
      if(bm) putMyVar('xn_best_ym', bm[1]);
    }
    var items = r.ok ? parseVideos(r.body, r.finalUrl || target) : [];
    renderVideos(d, items);
    if(!items.length && p === 1) emptyBox(d, '暂无视频内容', r.error || '请检查网络或切换镜像线路。', target);
    setResult(d);
  }

  function selection(){
    setPageTitle('今日精选');
    var d = [], p = pageNo(), p0 = Math.max(0, p - 1);
    var url = p0 === 0 ? (base() + '/todays-selection') : (base() + '/todays-selection/' + p0);
    var r = fetchHtml(url, { ttl: 120000 });
    var items = r.ok ? parseVideos(r.body, r.finalUrl || url) : [];
    renderVideos(d, items);
    if(!items.length && p === 1) emptyBox(d, '暂无今日精选', r.error || '', url);
    setResult(d);
  }

  function detail(){
    var u = clean(param('xn_u', '') || param('u', '')), seedTitle = clean(param('xn_n', '') || param('n', '视频详情')), seedImg = clean(param('xn_im', '') || param('im', ''));
    setPageTitle(seedTitle || '视频详情');
    var d = [];
    if(!u){ emptyBox(d, '缺少视频地址', '请从列表重新进入。'); setResult(d); return; }
    var r = fetchHtml(u, { ttl: 120000 });
    if(!r.ok){ emptyBox(d, '视频详情加载失败', r.error || '', u); setResult(d); return; }
    var finalUrl = r.finalUrl || u;
    var v = parseDetail(r.body, finalUrl);
    var coverUrl = pickBestCover([v.cover, seedImg], finalUrl);
    setPageTitle(v.title);
    var descLine = [v.duration, v.rating ? ('好评 ' + v.rating) : '', v.views].filter(Boolean).join(' · ');
    Store.addRecent(KEYS.history, { type: 'video', url: finalUrl, title: v.title, cover: coverUrl, desc: descLine, time: now() }, 100);

    var streams = resolveStreamsFromDetail(v);
    var topQ = streams.length ? streams[0].name : '';
    var subKey = 'xn_det_sub_' + hash(finalUrl);
    var curSubPref = getMyVar(subKey, prefSubtitle());
    var pickedSub = pickSubtitleTrack(v.subtitles, curSubPref);
    var subLabel = pickedSub ? (isZhTrack(pickedSub) ? '中文字幕' : (pickedSub.label || pickedSub.name)) : (curSubPref === 'off' ? '无字幕' : (v.subtitles.tracks.length ? '无中字' : '无字幕轨'));

    d.push({
      title: '',
      pic_url: imgWithRef(coverUrl, finalUrl),
      img: imgWithRef(coverUrl, finalUrl),
      col_type: 'pic_1_full',
      url: playLazy(finalUrl, 'best', curSubPref),
      extra: { lineVisible: false }
    });
    d.push({ title: v.title, desc: descLine, col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } });
    d.push({
      title: '▶ 立即播放' + (topQ ? (' · ' + topQ) : '') + (pickedSub ? ('（' + subLabel + '）') : ''),
      desc: [streams.length ? ('共 ' + streams.length + ' 档画质 · 默认最高') : '智能提取', '字幕：' + subLabel].join(' · '),
      col_type: 'text_center_1',
      url: playLazy(finalUrl, 'best', curSubPref),
      extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' }
    });

    // Direct quality pills
    var i;
    for(i = 0; i < streams.length; i++){
      var qKey = streams[i].format === 'mp4_high' ? 'mp4_high' : (streams[i].format === 'mp4_low' ? 'mp4_low' : String(streams[i].quality || 'best'));
      d.push(tab(streams[i].name, i === 0, playLazy(finalUrl, qKey, curSubPref)));
    }
    d.push(tab('原页', false, 'web://' + finalUrl));

    // Subtitle switcher pills (if video has subtitle tracks)
    if(v.subtitles && v.subtitles.tracks.length){
      var zhT = null, enT = null, origT = null;
      for(i = 0; i < v.subtitles.tracks.length; i++){
        var tr = v.subtitles.tracks[i];
        if(!zhT && isZhTrack(tr)) zhT = tr;
        if(!enT && /^en\b/i.test(tr.lang)) enT = tr;
        if(!origT && v.subtitles.origLang && tr.lang === v.subtitles.origLang) origT = tr;
      }
      if(zhT) d.push(tab('中文', curSubPref === 'zh', $('#noLoading#').lazyRule(function(k){ putMyVar(k, 'zh'); refreshPage(false); return 'toast://已切换中文字幕'; }, subKey)));
      if(origT && origT !== zhT) d.push(tab('原声 ' + origT.label, curSubPref === origT.lang, $('#noLoading#').lazyRule(function(k, l){ putMyVar(k, l); refreshPage(false); return 'toast://已切换原声字幕'; }, subKey, origT.lang)));
      if(enT && enT !== origT) d.push(tab('English', curSubPref === enT.lang, $('#noLoading#').lazyRule(function(k, l){ putMyVar(k, l); refreshPage(false); return 'toast://已切换英文字幕'; }, subKey, enT.lang)));
      d.push(tab('关闭字幕', curSubPref === 'off', $('#noLoading#').lazyRule(function(k){ putMyVar(k, 'off'); refreshPage(false); return 'toast://已关闭字幕'; }, subKey)));
      var allLabels = v.subtitles.tracks.map(function(t){ return (t.label || t.name) + ' (' + t.lang + ')'; });
      allLabels.push('关闭字幕');
      var allCodes = v.subtitles.tracks.map(function(t){ return t.lang; });
      allCodes.push('off');
      d.push(tab('更多语言(' + v.subtitles.tracks.length + ')', false, $(allLabels, 2, '选择字幕语言').select(function(k, ls, cs){
        var idx = ls.indexOf(input);
        if(idx >= 0){ putMyVar(k, cs[idx]); refreshPage(false); return 'toast://字幕已切换：' + input; }
        return 'hiker://empty';
      }, subKey, allLabels, allCodes)));
    }

    // 4-action toolbar
    var isFav = Store.has(KEYS.favVideo, finalUrl);
    d.push({
      title: isFav ? '已收藏' : '本地收藏',
      pic_url: localIcon('library'),
      img: localIcon('library'),
      col_type: 'icon_small_4',
      url: toggleFavLazy('video', { type: 'video', url: finalUrl, title: v.title, cover: coverUrl, desc: descLine, time: now() }),
      extra: { lineVisible: false }
    });
    d.push({
      title: '默认字幕:' + (prefSubtitle() === 'zh' ? '中字' : (prefSubtitle() === 'off' ? '关' : prefSubtitle())),
      pic_url: localIcon('subtitle'),
      img: localIcon('subtitle'),
      col_type: 'icon_small_4',
      url: $(['默认中文（推荐）', '默认原声字幕', '默认关闭字幕'], 1, '全局字幕偏好').select(function(){
        var m = input.indexOf('中文') >= 0 ? 'zh' : (input.indexOf('原声') >= 0 ? 'orig' : 'off');
        setItem('xn_pref_sub_v1', m);
        refreshPage(false);
        return 'toast://已保存全局字幕偏好';
      }),
      extra: { lineVisible: false }
    });
    d.push({
      title: '复制链接',
      pic_url: localIcon('copy'),
      img: localIcon('copy'),
      col_type: 'icon_small_4',
      url: $('#noLoading#').lazyRule(function(vu){ try{ if(typeof setClipBoard==='function') setClipBoard(vu); else if(typeof copy==='function') copy(vu); }catch(e){} return 'toast://已复制视频链接'; }, finalUrl),
      extra: { lineVisible: false }
    });
    d.push({ title: '官方网页', pic_url: localIcon('logo'), img: localIcon('logo'), col_type: 'icon_small_4', url: 'web://' + finalUrl, extra: { lineVisible: false } });

    if(v.uploader) d.push(renderCreatorCard(v.uploader));

    var tabKey = 'xn_det_tab_' + hash(finalUrl), curTab = getMyVar(tabKey, 'intro');
    d.push(tab('简介与推荐', curTab === 'intro', $('#noLoading#').lazyRule(function(k){ putMyVar(k, 'intro'); refreshPage(false); return 'hiker://empty'; }, tabKey), 'flex_button'));
    d.push(tab('评论', curTab === 'comments', $('#noLoading#').lazyRule(function(k){ putMyVar(k, 'comments'); refreshPage(false); return 'hiker://empty'; }, tabKey), 'flex_button'));

    if(curTab === 'comments'){
      if(v.vidId){
        var cu = originOf(finalUrl) + '/threads/video-comments/get-posts/top/' + v.vidId + '/0/0';
        var cr = rawFetch(cu, { raw: true, ajax: true, ref: finalUrl, accept: 'application/json' });
        var cmts = cr.ok ? parseCommentsJson(cr.body, finalUrl) : [];
        if(cmts.length){
          for(i = 0; i < cmts.length; i++){
            var c = cmts[i];
            var cav = imgWithRef(c.avatar, finalUrl) || localIcon('pornstars');
            d.push({ title: c.author, desc: [c.time, c.country, c.likes ? ('👍 ' + c.likes) : ''].filter(Boolean).join(' · '), pic_url: cav, img: cav, col_type: 'avatar', url: c.profileUrl || 'hiker://empty', extra: { lineVisible: false } });
            d.push({ title: c.content, col_type: 'long_text', url: 'hiker://empty', extra: { lineVisible: false } });
          }
          d.push({ title: '查看更多评论', col_type: 'text_center_1', url: pageUrl('xnxxComments', { id: v.vidId, u: finalUrl }), extra: { lineVisible: false, xn_u: finalUrl, xn_id: v.vidId } });
        } else emptyBox(d, '暂无评论', '或者该视频暂未有用户发表评论。', finalUrl);
      } else emptyBox(d, '未识别到视频 ID', '', finalUrl);
    } else {
      if(v.description) d.push({ title: v.description, col_type: 'long_text', url: 'hiker://empty', extra: { lineVisible: false } });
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

  function tags(){
    setPageTitle('标签分类');
    var d = [], p = pageNo();
    if(p > 1){ setResult([]); return; }
    var tmode = getMyVar('xn_tags_mode', 'photo');
    d.push({
      title: '搜索',
      desc: '输入分类、标签或关键词直达…',
      col_type: 'input',
      url: $.toString(function(){
        var q = String(input || '').trim();
        if(!q) return 'toast://请输入关键词';
        return 'hiker://page/xnxxSearch?page=fypage&rule=&simple=true&word=' + encodeURIComponent(q);
      }),
      extra: { defaultValue: '', titleVisible: true, backgroundColor: SEARCH_BG }
    });
    d.push(tab('封面分类墙', tmode === 'photo', $('#noLoading#').lazyRule(function(){
      putMyVar('xn_tags_mode', 'photo'); refreshPage(false); return 'hiker://empty';
    }), 'flex_button'));
    d.push(tab('全部标签 (A-Z)', tmode === 'alltags', $('#noLoading#').lazyRule(function(){
      putMyVar('xn_tags_mode', 'alltags'); refreshPage(false); return 'hiker://empty';
    }), 'flex_button'));
    if(tmode === 'alltags'){
      var u = base() + '/tags';
      var r = fetchHtml(u, { ttl: 1800000 });
      var list = r.ok ? parseTags(r.body, u) : [];
      section(d, '全部标签 (' + Math.min(list.length, 180) + ')');
      for(var i = 0; i < list.length && i < 180; i++) d.push(renderTagChip(list[i], 'flex_button'));
      if(!list.length) emptyBox(d, '暂未获取到标签', r.error || '', u);
    } else {
      renderHomeCatWall(d, 'xn_tags_hc_filter');
    }
    setResult(d);
  }

  function category(){
    var rawUrl = clean(param('xn_u', '') || param('u', base() + '/search/japanese'));
    var title = clean(param('xn_n', '') || param('n', '标签分类'));
    setPageTitle(title);
    var d = [], p = pageNo();
    var sort = getMyVar('xn_c_sort', '');
    var dur = getMyVar('xn_c_dur', '');
    var dt = getMyVar('xn_c_date', '');
    var qlt = getMyVar('xn_c_qlt', '');
    var sub = getMyVar('xn_c_sub', '');

    if(p === 1){
      var isFav = Store.has(KEYS.favTag, rawUrl);
      d.push({
        title: isFav ? ('★ 已收藏此标签：' + title) : ('☆ 收藏此标签：' + title),
        col_type: 'text_center_1',
        url: toggleFavLazy('tag', { type: 'tag', url: rawUrl, title: title, desc: '标签分类', time: now() }),
        extra: { lineVisible: false, backgroundColor: isFav ? SEARCH_BG : IDLE }
      });
      var ss = [['相关', ''], ['热门', 'hits'], ['随机', 'random']];
      var i;
      for(i = 0; i < ss.length; i++) d.push(tab(ss[i][0], sort === ss[i][1], $('#noLoading#').lazyRule(function(v){ putMyVar('xn_c_sort', v); refreshPage(false); return 'hiker://empty'; }, ss[i][1])));
      var dts = [['全部时间', ''], ['本月', 'month'], ['本年', 'year']];
      for(i = 0; i < dts.length; i++) d.push(tab(dts[i][0], dt === dts[i][1], $('#noLoading#').lazyRule(function(v){ putMyVar('xn_c_date', v); refreshPage(false); return 'hiker://empty'; }, dts[i][1]), 'flex_button'));
      var ds = [['全部时长', ''], ['0-10分', '0-10min'], ['10-20分', '10-20min'], ['20+分', '20min+']];
      for(i = 0; i < ds.length; i++) d.push(tab(ds[i][0], dur === ds[i][1], $('#noLoading#').lazyRule(function(v){ putMyVar('xn_c_dur', v); refreshPage(false); return 'hiker://empty'; }, ds[i][1]), 'flex_button'));
      d.push(tab(qlt === 'hd-only' ? '✓HD' : 'HD', qlt === 'hd-only', $('#noLoading#').lazyRule(function(c){ putMyVar('xn_c_qlt', c ? '' : 'hd-only'); refreshPage(false); return 'hiker://empty'; }, qlt === 'hd-only'), 'flex_button'));
      d.push(tab(qlt === 'fullhd' ? '✓1080P' : '1080P', qlt === 'fullhd', $('#noLoading#').lazyRule(function(c){ putMyVar('xn_c_qlt', c ? '' : 'fullhd'); refreshPage(false); return 'hiker://empty'; }, qlt === 'fullhd'), 'flex_button'));
      d.push(tab(sub === 'spokenOrSubt' ? '✓含字幕/对话' : '含字幕/对话', sub === 'spokenOrSubt', $('#noLoading#').lazyRule(function(c){ putMyVar('xn_c_sub', c ? '' : 'spokenOrSubt'); refreshPage(false); return 'hiker://empty'; }, sub === 'spokenOrSubt'), 'flex_button'));
    }

    var target = buildCategoryUrl(rawUrl, title, p, { sort: sort, date: dt, dur: dur, quality: qlt, sub: sub });
    var r = fetchHtml(target, { ttl: 120000 });
    var items = r.ok ? parseVideos(r.body, r.finalUrl || target) : [];
    renderVideos(d, items);
    if(!items.length && p === 1) emptyBox(d, '该分类暂无内容', r.error || '', target);
    setResult(d);
  }

  function pornstars(){
    setPageTitle('演员明星');
    var d = [], p = pageNo(), p0 = Math.max(0, p - 1);
    var u = p0 === 0 ? (base() + '/pornstars') : (base() + '/pornstars/' + p0);
    var r = fetchHtml(u, { ttl: 300000 });
    var list = r.ok ? parsePornstars(r.body, r.finalUrl || u) : [];
    for(var i = 0; i < list.length; i++) d.push(renderCreatorCard(list[i]));
    if(!list.length && p === 1) emptyBox(d, '暂无演员数据', r.error || '', u);
    setResult(d);
  }

  function profile(){
    var u = clean(param('xn_u', '') || param('u', '')), name = clean(param('xn_n', '') || param('n', '演员主页')), seedImg = clean(param('xn_im', '') || param('im', ''));
    setPageTitle(name);
    var d = [], p = pageNo(), sort = getMyVar('xn_pf_sort', 'best'), p0 = Math.max(0, p - 1);
    if(!u){ emptyBox(d, '缺少主页地址'); setResult(d); return; }
    var root = u.replace(/\/videos\/.*$/, '').replace(/\/+$/, '');
    if(p === 1){
      var isFav = Store.has(KEYS.favCreator, root);
      var av = imgWithRef(seedImg, root) || localIcon('pornstars');
      d.push({
        title: name,
        desc: isFav ? '★ 已收藏 · 点击取消' : '☆ 点击收藏该演员/频道',
        pic_url: av,
        img: av,
        col_type: 'avatar',
        url: toggleFavLazy('creator', { type: 'creator', url: root, title: name, cover: seedImg, desc: '演员/频道', time: now() }),
        extra: { lineVisible: false }
      });
      d.push(tab('最热', sort === 'best', $('#noLoading#').lazyRule(function(){ putMyVar('xn_pf_sort', 'best'); refreshPage(false); return 'hiker://empty'; })));
      d.push(tab('最新', sort === 'new', $('#noLoading#').lazyRule(function(){ putMyVar('xn_pf_sort', 'new'); refreshPage(false); return 'hiker://empty'; })));
    }

    var apiUrl = root + '/videos/' + (sort === 'new' ? 'new' : 'best') + '/' + p0;
    var r = rawFetch(apiUrl, { raw: true, ajax: true, ref: root, accept: 'application/json,*/*' });
    var parsed = r.ok ? parseApiVideos(r.body, root) : { items: [] };
    var items = parsed.items;
    if(!items.length && p === 1){
      var h = fetchHtml(root, { ttl: 120000 });
      if(h.ok) items = parseVideos(h.body, h.finalUrl || root);
    }
    renderVideos(d, items);
    if(!items.length && p === 1) emptyBox(d, '暂未获取到作品', r.error || '', root);
    setResult(d);
  }

  function searchHub(){
    setPageTitle('搜索');
    var d = [], hist = Store.readArr(KEYS.searchHistory);
    d.push({
      title: '搜索',
      desc: '输入关键词、演员或标签…',
      col_type: 'input',
      url: $.toString(function(){
        var kw = String(input || '').trim();
        if(!kw) return 'toast://请输入搜索关键词';
        var arr = [];
        try{ arr = JSON.parse(getItem('xn_search_history_v1', '[]') || '[]'); if(!(arr instanceof Array)) arr = []; }catch(e){ arr = []; }
        var n = [kw], i;
        for(i = 0; i < arr.length && n.length < 15; i++) if(String(arr[i]) !== kw) n.push(String(arr[i]));
        setItem('xn_search_history_v1', JSON.stringify(n));
        return 'hiker://page/xnxxSearch?page=fypage&rule=&simple=true&word=' + encodeURIComponent(kw);
      }),
      extra: { defaultValue: '', titleVisible: true, backgroundColor: SEARCH_BG }
    });
    if(hist.length){
      section(d, '最近搜索');
      var seen = {};
      for(var i = 0; i < hist.length && i < 15; i++){
        var q = decodeQueryVal(hist[i]);
        if(!q || seen[q]) continue;
        seen[q] = 1;
        d.push({ title: q, col_type: 'flex_button', url: pageUrl('xnxxSearch', { word: q }), extra: { word: q, backgroundColor: IDLE, lineVisible: false } });
      }
      d.push({
        title: '清空搜索历史',
        col_type: 'text_center_1',
        url: $('#noLoading#').lazyRule(function(){ setItem('xn_search_history_v1', '[]'); refreshPage(false); return 'toast://已清空'; }),
        extra: { lineVisible: false }
      });
    }
    section(d, '热门直达');
    var hots = ['japanese', 'chinese', 'asian', 'big tits', 'milf', 'amateur', 'cosplay', 'creampie', 'massage', '1080p'];
    for(var hi = 0; hi < hots.length; hi++){
      d.push({ title: zhTag(hots[hi]), col_type: 'flex_button', url: pageUrl('xnxxSearch', { word: hots[hi] }), extra: { word: hots[hi], backgroundColor: SEARCH_BG, lineVisible: false } });
    }
    setResult(d);
  }

  function search(){
    var d = [], p = pageNo();
    var kw = decodeQueryVal(param('word', param('q', param('kw', ''))));
    setPageTitle(kw ? ('搜索 · ' + kw) : '搜索');
    var sort = getMyVar('xn_s_sort', '');
    var dt = getMyVar('xn_s_date', '');
    var dur = getMyVar('xn_s_dur', '');
    var qlt = getMyVar('xn_s_qlt', '');
    var sub = getMyVar('xn_s_sub', '');

    if(p === 1){
      d.push({
        title: '搜索',
        desc: '输入关键词、演员或标签…',
        col_type: 'input',
        url: $.toString(function(){
          var v = String(input || '').trim();
          if(!v) return 'toast://请输入搜索关键词';
          var arr = [];
          try{ arr = JSON.parse(getItem('xn_search_history_v1', '[]') || '[]'); if(!(arr instanceof Array)) arr = []; }catch(e){ arr = []; }
          var n = [v], i;
          for(i = 0; i < arr.length && n.length < 15; i++) if(String(arr[i]) !== v) n.push(String(arr[i]));
          setItem('xn_search_history_v1', JSON.stringify(n));
          return 'hiker://page/xnxxSearch?page=fypage&rule=&simple=true&word=' + encodeURIComponent(v);
        }),
        extra: { defaultValue: kw, titleVisible: true, backgroundColor: SEARCH_BG }
      });
      if(!kw){ emptyBox(d, '请输入搜索关键词'); setResult(d); return; }
      saveSearchHistory(kw);
      var ss = [['相关', ''], ['热门', 'hits'], ['随机', 'random']];
      var i;
      for(i = 0; i < ss.length; i++) d.push(tab(ss[i][0], sort === ss[i][1], $('#noLoading#').lazyRule(function(v){ putMyVar('xn_s_sort', v); refreshPage(false); return 'hiker://empty'; }, ss[i][1])));
      var dts = [['全部时间', ''], ['本月', 'month'], ['本年', 'year']];
      for(i = 0; i < dts.length; i++) d.push(tab(dts[i][0], dt === dts[i][1], $('#noLoading#').lazyRule(function(v){ putMyVar('xn_s_date', v); refreshPage(false); return 'hiker://empty'; }, dts[i][1]), 'flex_button'));
      var ds = [['全部时长', ''], ['0-10分', '0-10min'], ['10-20分', '10-20min'], ['20+分', '20min+']];
      for(i = 0; i < ds.length; i++) d.push(tab(ds[i][0], dur === ds[i][1], $('#noLoading#').lazyRule(function(v){ putMyVar('xn_s_dur', v); refreshPage(false); return 'hiker://empty'; }, ds[i][1]), 'flex_button'));
      d.push(tab(qlt === 'hd-only' ? '✓HD' : 'HD', qlt === 'hd-only', $('#noLoading#').lazyRule(function(c){ putMyVar('xn_s_qlt', c ? '' : 'hd-only'); refreshPage(false); return 'hiker://empty'; }, qlt === 'hd-only'), 'flex_button'));
      d.push(tab(qlt === 'fullhd' ? '✓1080P' : '1080P', qlt === 'fullhd', $('#noLoading#').lazyRule(function(c){ putMyVar('xn_s_qlt', c ? '' : 'fullhd'); refreshPage(false); return 'hiker://empty'; }, qlt === 'fullhd'), 'flex_button'));
      d.push(tab(sub === 'spokenOrSubt' ? '✓含字幕/对话' : '含字幕/对话', sub === 'spokenOrSubt', $('#noLoading#').lazyRule(function(c){ putMyVar('xn_s_sub', c ? '' : 'spokenOrSubt'); refreshPage(false); return 'hiker://empty'; }, sub === 'spokenOrSubt'), 'flex_button'));
    } else if(!kw){
      setResult([]);
      return;
    }

    var target = buildSearchUrl(kw, p, { sort: sort, date: dt, dur: dur, quality: qlt, sub: sub });
    var r = fetchHtml(target, { ttl: 120000 });
    var items = r.ok ? parseVideos(r.body, r.finalUrl || target) : [];
    if(p === 1) section(d, '搜索结果 (' + items.length + ')');
    renderVideos(d, items);
    if(!items.length && p === 1) emptyBox(d, '未找到相关视频', r.error || '尝试更换关键词或清除筛选条件', target);
    setResult(d);
  }

  function comments(){
    var vidId = clean(param('xn_id', '') || param('id', '')), u = clean(param('xn_u', '') || param('u', base() + '/'));
    setPageTitle('评论');
    var d = [], p = pageNo();
    if(!vidId){ emptyBox(d, '缺少视频 ID'); setResult(d); return; }
    var cu = originOf(u) + '/threads/video-comments/get-posts/top/' + vidId + '/' + Math.max(0, p - 1) + '/0';
    var cr = rawFetch(cu, { raw: true, ajax: true, ref: u, accept: 'application/json' });
    var cmts = cr.ok ? parseCommentsJson(cr.body, u) : [];
    for(var i = 0; i < cmts.length; i++){
      var c = cmts[i];
      var cav = imgWithRef(c.avatar, u) || localIcon('pornstars');
      d.push({ title: c.author, desc: [c.time, c.country, c.likes ? ('👍 ' + c.likes) : ''].filter(Boolean).join(' · '), pic_url: cav, img: cav, col_type: 'avatar', url: c.profileUrl || 'hiker://empty', extra: { lineVisible: false } });
      d.push({ title: c.content, col_type: 'long_text', url: 'hiker://empty', extra: { lineVisible: false } });
    }
    if(!cmts.length && p === 1) emptyBox(d, '暂无更多评论', '', u);
    setResult(d);
  }

  function library(){
    setPageTitle('收藏与历史');
    var d = [], mode = getMyVar('xn_lib_mode', 'videos');
    d.push(tab('视频收藏', mode === 'videos', $('#noLoading#').lazyRule(function(){ putMyVar('xn_lib_mode', 'videos'); refreshPage(false); return 'hiker://empty'; })));
    d.push(tab('演员频道', mode === 'creators', $('#noLoading#').lazyRule(function(){ putMyVar('xn_lib_mode', 'creators'); refreshPage(false); return 'hiker://empty'; })));
    d.push(tab('标签收藏', mode === 'tags', $('#noLoading#').lazyRule(function(){ putMyVar('xn_lib_mode', 'tags'); refreshPage(false); return 'hiker://empty'; })));
    d.push(tab('观看历史', mode === 'history', $('#noLoading#').lazyRule(function(){ putMyVar('xn_lib_mode', 'history'); refreshPage(false); return 'hiker://empty'; })));

    if(mode === 'creators'){
      var cs = Store.readArr(KEYS.favCreator);
      for(var i = 0; i < cs.length; i++) d.push(renderCreatorCard({ url: cs[i].url, name: cs[i].title, avatar: cs[i].cover, desc: cs[i].desc }));
      if(!cs.length) emptyBox(d, '暂无收藏演员或频道');
    } else if(mode === 'tags'){
      var ts = Store.readArr(KEYS.favTag);
      for(var j = 0; j < ts.length; j++) d.push(renderTagChip({ url: ts[j].url, name: ts[j].title, count: '' }, 'flex_button'));
      if(!ts.length) emptyBox(d, '暂无收藏标签');
    } else if(mode === 'history'){
      var hs = Store.readArr(KEYS.history);
      if(hs.length) d.push({ title: '清空观看历史', col_type: 'text_center_1', url: $('#noLoading#').lazyRule(function(){ setItem('xn_local_history_v1', '[]'); refreshPage(false); return 'toast://已清空历史'; }), extra: { lineVisible: false } });
      renderVideos(d, hs.map(function(h){ return { url: h.url, title: h.title, cover: h.cover, duration: h.desc || '', views: '', quality: '' }; }));
      if(!hs.length) emptyBox(d, '暂无观看历史');
    } else {
      var vs = Store.readArr(KEYS.favVideo);
      renderVideos(d, vs.map(function(v){ return { url: v.url, title: v.title, cover: v.cover, duration: v.desc || '', views: '', quality: '' }; }));
      if(!vs.length) emptyBox(d, '暂无收藏视频');
    }
    setResult(d);
  }

  function settings(){
    setPageTitle('线路与偏好设置');
    var d = [], curB = base(), curQ = prefQuality(), curS = prefSubtitle(), curL = coverLayout();
    section(d, '镜像线路（当前：' + curB.replace(/^https?:\/\//, '') + '）');
    for(var i = 0; i < BASE_PRESETS.length; i++){
      var bp = BASE_PRESETS[i];
      d.push(tab(bp[0], curB === bp[1], $('#noLoading#').lazyRule(function(u){ $.require('xnxx').setBase(u); refreshPage(false); return 'toast://已切换至 ' + u; }, bp[1]), 'text_1'));
    }
    section(d, '默认清晰度（默认最高）');
    var qs = [['最高画质（推荐）', 'best'], ['1080P 优先', '1080'], ['720P 优先', '720'], ['480P 优先', '480'], ['MP4 高清', 'mp4_high']];
    for(var qi = 0; qi < qs.length; qi++){
      d.push(tab(qs[qi][0], curQ === qs[qi][1], $('#noLoading#').lazyRule(function(v){ setItem('xn_pref_quality_v1', v); refreshPage(false); return 'toast://已保存清晰度偏好'; }, qs[qi][1]), 'flex_button'));
    }
    section(d, '默认字幕（默认中文）');
    var subs = [['中文（推荐）', 'zh'], ['原声字幕', 'orig'], ['English', 'en'], ['关闭字幕', 'off']];
    for(var si = 0; si < subs.length; si++){
      d.push(tab(subs[si][0], curS === subs[si][1], $('#noLoading#').lazyRule(function(v){ setItem('xn_pref_sub_v1', v); refreshPage(false); return 'toast://已保存字幕偏好'; }, subs[si][1]), 'flex_button'));
    }
    section(d, '封面排版');
    var ls = [['双列大卡 (movie_2)', 'movie_2'], ['三列紧凑 (movie_3)', 'movie_3'], ['左图右文', 'movie_1_left_pic']];
    for(var li = 0; li < ls.length; li++){
      d.push(tab(ls[li][0], curL === ls[li][1], $('#noLoading#').lazyRule(function(v){ setItem('xn_cover_layout_v1', v); refreshPage(false); return 'toast://已切换布局'; }, ls[li][1]), 'flex_button'));
    }
    section(d, '维护');
    d.push({ title: '清理内存缓存', col_type: 'text_center_1', url: $('#noLoading#').lazyRule(function(){ $.require('xnxx').clearMemCache(); return 'toast://已清理缓存'; }), extra: { lineVisible: false } });
    d.push({ title: '版本信息：XNXX V' + VERSION + ' (Build ' + BUILD + ')', col_type: 'text_center_1', url: 'hiker://empty', extra: { lineVisible: false } });
    setResult(d);
  }

  return {
    version: VERSION,
    build: BUILD,
    base: base,
    setBase: setBase,
    prefQuality: prefQuality,
    prefSubtitle: prefSubtitle,
    clearMemCache: clearMemCache,
    hasFav: function(k, u){ return Store.has(favKeyOf(k), u); },
    addFav: function(k, o){ Store.upsert(favKeyOf(k), o, 300); },
    removeFav: function(k, u){ Store.remove(favKeyOf(k), u); },
    parseHomeCats: parseHomeCats,
    parseVideos: parseVideos,
    parseApiVideos: parseApiVideos,
    parseDetail: parseDetail,
    parseSubtitles: parseSubtitles,
    pickSubtitleTrack: pickSubtitleTrack,
    cleanVtt: cleanVtt,
    prepareSubtitleFile: prepareSubtitleFile,
    parseMasterM3u8: parseMasterM3u8,
    PLAY_UA: PLAY_UA,
    rewriteHlsMediaPlaylist: rewriteHlsMediaPlaylist,
    materializeHlsPlaylist: materializeHlsPlaylist,
    parsePornstars: parsePornstars,
    parseTags: parseTags,
    parseCommentsJson: parseCommentsJson,
    buildPlayModel: buildPlayModel,
    buildSearchUrl: buildSearchUrl,
    buildCategoryUrl: buildCategoryUrl,
    resolvePlay: resolvePlay,
    decodeQueryVal: decodeQueryVal,
    home: home,
    selection: selection,
    detail: detail,
    tags: tags,
    category: category,
    pornstars: pornstars,
    profile: profile,
    searchHub: searchHub,
    search: search,
    comments: comments,
    library: library,
    settings: settings
  };
})();
return XN;

})()
