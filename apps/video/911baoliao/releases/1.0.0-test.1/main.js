(function(){

/* Tiankong 911爆料 V1.0.0-test.1 (Build 20001) — Dynamic Landing Discovery + BlogPosting AES Covers + Pure .post-content + Multi-Line HLS */
var Bl911V1 = (function(){
  var VERSION = "1.0.0-test.1";
  var BUILD = 20001;
  var DIR = "hiker://files/tiankong/911爆料";
  var CORE_PATH = "hiker://files/tiankong/911爆料/main.js";
  var UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
  var ICON_B64 = {"logo":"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","category":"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","hot":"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","rank":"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","video":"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","mine":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAGYklEQVR42u2dW1NTVxTH/RA850nugaTGJu10pv0AHUr7ATIKIggI0dSavDADUnp5jX3o7bnWGZ/aQtuH1EsvxAqGkoRESiq3JFA7Rk3pjLac1VnhAAEv7J3slb0je838Z3zRh9//ZF/WOp7/gQO6dOnSpUuXwPK70ha/K+32OVMBnzMV9DlTSZ9zOedzLhs+5zKczWsJzr64qUV4Z4cWNnR4Ac4cnt+l23m97UD9sUtJ8G7q0NwOnT70e4Fm4fQLs3BqS7cKlDA89kTOY08kPfZE0GOPBzz2uNtjj1tUh17ld6W9flc65HelwedMFWh5S4rDB4+9UPEt9dtnUKF+24y33zZTpRD4DD7tAb8rbSD45xg+9Ns2FTP6bbFAny1mkQ1/oBD8PoGfV19eUaPPFh2QAd7hd2VCheD3IfxtNUdDfc0RR7ngu/2ujKHhb8GHvuYInGyOGCebI25q+F6/KwMa/mPwTU2jvBq+PPg0JpjLjobPBh96m35DuUVuuHrN54OPMnqbphwiDNCnHX740Ns0hQqJOOdr+MXBh568wgOl3HANDb8k+NBjDRs91rClmN5OQMMvGf6mAsU01gwNXwh86LHeNLqtN6t4DPBq+MLgQ/eGvDwGhDR8ofCh2zoZYoVv0fCFw99Q46SFxQC3hk8CH7X37dgcI2r44uHDicaJAIsBQVXhv/fmPIx+9BfcCq3B/Tv/wvo65IV/ToyvwTfn78BIa1JV+KggiwFJ1eAj+ImxB8BaE2P34d3WOdXgo5IMBuTfXlAG/sXh1fxTzlv4dy4MpVWCDycab+RYDFDm1RFcbkqtr8+vqgIfZbAYoMyTL6rwl6AA/Lz2NECVNb+YZedZy9HwG7PS4Xc1MBkg/7TDs+Gy1o2xe9LhdzX8ymCAAkdNqsJfgUz4HAbIu2SJ2HifVl8FVqTCZzRA7g0XL1lUlRjPSYXf1XB9bwNktxfwVktV+G/LhM9pgJzejsjTz5NOQzLhd7IbIK+xVg4DZMHvrGcyQG5Xk3oJkgm/sz7EaIDEljJ2NakqPp6TCp/NAMn9fGwp0x1DM1LhMxkge5iC/XyqGmpJSIV/vH6c1wA5kyzs5wtvRYxmpcPnNEDeGBGHKaKbcUMtcenwOQyQP8PFFrKo+mJwSQn4jAaoM0DHYYqYjVcN+MfrfmEzQKW3F/CXUOxIUqUnH+EzGaDiqyPYRsZ+Ps+Gq8qaXwi/g80Add/bQSOwpYxdzd2vpeAlC5cbFY6aT4PfUfczrwH76qUpcvicBmj4ouFzGKDhU8BnNEDDp4LfUffT3gZo+HTwj9WyGqDhk8BnM6DM8P2vxeHShxmIXnsA2dVHsL5u0E3E/jMgu/IIIlfvwcX3F+HMK+Gywj9W+yOfAdTwv//8T1LgLIZ8+2m6bPC5DKCEP/LWHCzG/gFVaiH6Nwy2RMjhMxtADR+XGtUqu/IQBlumSeEzGUC97Kj05D/pl0AJv732Go8BNGu+6jX2SYoMfnsNswE0px2ZGy7Pxux9eYIEPqMBNOd8PGpWSn05Mk8Cv73mKoMBRJcsPOdXSk1fyZLAZzKA6oar4snnWSciCvgcBohvL1TC+l+4D1DAb2MzgKa3U3EGEMBvq7nCY4DYxlrFLUEE8DkMEN/VrKxN+C4J/LZqJgPy388X3lK+9EGqYgy4MHKbBH5b9eW9/6O2GV4gvJ/vezVWMRexUy9dp4CPyrEYkKQapnz32aryBox+vEQFH45WX06yGBCknGQtKNyMm4/mKOGjggwG5DNTyMaIw60JJU9Ed1cewsDrYUr4cLT6hwCLAW7qGe651gQsxNaUevLLAB/lZjHAogfoJPBRbF/QNdOCNHyx8Nk/5G1GNWn44uDDkYNBL48BVWZUk4YvBr5x5GCQL3vMzMnS8EuHj+L7eDcWhpSZOVkafmnw8ekvLvANQ8o0/JLgo0oLejNDyjT84uCXFmGyYUDEYYaUafh88HHpEZOuhwlxGj4XfJTYVD0MJ9PwmeHTpOmhCRq+JPibhQlxZkiZhv/4mk8b5rltwpQDQ8o0/O3TjrANl6cwpMzMydrPl6zyBzrvMMEatmBOlhnVtJ96O4Gib7gUhTlZGNWEaUHPc0sZN1nuxlrZzWictGBgDWamYGwHJkdgeAF+P78C4Bv49gIO0HGGi2NEnGQxD1N06dKlS5cuxvofE8mJ5tHuYX0AAAAASUVORK5CYII=","settings":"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"};

  var LANDING_URL = 'https://911bla.com/';
  var SEEDS = [
    'https://d9altmxkp5q0i.cloudfront.net',
    'https://ability.cnvdgipx.cc',
    'https://ability.ljbzupvt.cc',
    'https://action.cnvdgipx.cc',
    'https://action.ljbzupvt.cc'
  ];

  var KEY_EP = 'bl911_base_v1';
  var KEY_DIAG = 'bl911_diag_v1';
  var KEY_FAV = 'bl911_favorites_v1';
  var KEY_HIS = 'bl911_history_v1';
  var KEY_SEA = 'bl911_search_hist_v1';
  var KEY_COL = 'bl911_col_v1';

  var HOME_TABS = [
    { id:'home',  name:'最新爆料', path:'/' },
    { id:'jrgb',  name:'今日大瓜', path:'/category/jrgb/' },
    { id:'ssdbl', name:'热点吃瓜', path:'/category/ssdbl/' },
    { id:'whbl',  name:'网红黑料', path:'/category/whbl/' },
    { id:'bgzq',  name:'反差爆料', path:'/category/bgzq/' },
    { id:'tksm',  name:'偷窥泄密', path:'/category/tksm/' },
    { id:'hjsq',  name:'海角社区', path:'/category/hjsq/' },
    { id:'aidj',  name:'AI短剧',  path:'/category/aidj/' }
  ];

  var CATEGORY_GROUPS = [
    {
      group: '热点爆料',
      items: [
        { name:'今日大瓜', path:'/category/jrgb/' },
        { name:'热点吃瓜', path:'/category/ssdbl/' },
        { name:'独家爆料', path:'/category/rmgb/' },
        { name:'网红黑料', path:'/category/whbl/' },
        { name:'明星吃瓜', path:'/category/mxhl/' },
        { name:'校园吃瓜', path:'/category/xyss/' },
        { name:'黑料排行', path:'/category/rlph/' }
      ]
    },
    {
      group: '特色专栏',
      items: [
        { name:'反差爆料', path:'/category/bgzq/' },
        { name:'偷窥泄密', path:'/category/tksm/' },
        { name:'猎奇吃瓜', path:'/category/blqw/' },
        { name:'每日大赛', path:'/category/mrds/' },
        { name:'海角社区', path:'/category/hjsq/' },
        { name:'男男女女', path:'/category/ntll/' },
        { name:'SM专区',  path:'/category/zksr/' }
      ]
    },
    {
      group: '影视剧场',
      items: [
        { name:'AI短剧',   path:'/category/aidj/' },
        { name:'午夜剧场', path:'/category/crfys/' },
        { name:'探花经典', path:'/category/thjx/' },
        { name:'福利视频', path:'/category/fljq/' },
        { name:'网黄专辑', path:'/category/crlz/' },
        { name:'看片专辑', path:'/category/kpzj/' },
        { name:'影视床戏', path:'/category/slec/' },
        { name:'水果派解说', path:'/category/sgpjs/' },
        { name:'动漫天堂', path:'/category/dmhv/' }
      ]
    },
    {
      group: '赛事专题',
      items: [
        { name:'世界杯黑料', path:'/category/mjmsjb/' },
        { name:'世界杯宝贝', path:'/category/zqbb/' },
        { name:'体育直播',   path:'/category/sports-live/' }
      ]
    }
  ];

  /* Materialize real 96x96 PNG icons to hiker://files/tiankong/911爆料/icons/<name>.png (100% Glide compatible) */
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

  function clean(s){
    s = String(s==null?'':s)
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&#39;|&apos;|&#x27;/gi, "'")
      .replace(/&#58;/g, ':')
      .replace(/&quot;/gi, '"')
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/&#(\d+);/g, function(_, n){ try{ return String.fromCharCode(parseInt(n, 10)); }catch(e){ return ''; } })
      .replace(/\uFFFD/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    return (s==='null'||s==='undefined') ? '' : s;
  }

  function decodeHtmlEntities(s){
    return String(s==null?'':s)
      .replace(/\\\//g, '/')
      .replace(/&amp;/gi, '&')
      .replace(/&#39;|&apos;|&#x27;/gi, "'")
      .replace(/&quot;/gi, '"')
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>');
  }

  function origin(u){
    var m = String(u||'').match(/^(https?:\/\/[^\/?#]+)/i);
    return m ? m[1] : '';
  }

  function abs(u, base){
    u = decodeHtmlEntities(String(u||'').trim());
    if(!u || /^(?:javascript:|data:|blob:|#)/i.test(u)) return '';
    if(/^https?:\/\//i.test(u)) return u;
    if(/^\/\//.test(u)) return 'https:' + u;
    base = origin(base || getEndpoint(false) || SEEDS[0]);
    if(u.charAt(0)==='/') return base + u;
    return base + '/' + u.replace(/^\.\//, '');
  }

  function qp(name, def){
    try{
      if(typeof MY_PARAMS==='object' && MY_PARAMS && MY_PARAMS[name]!=null && String(MY_PARAMS[name])!==''){
        return String(MY_PARAMS[name]);
      }
    }catch(e){}
    var u = String(typeof MY_URL==='undefined'?'':MY_URL);
    var re = new RegExp('[?&]' + name.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&') + '=([^&#]*)');
    var m = u.match(re);
    if(!m) return def==null?'':String(def);
    try{ return decodeURIComponent(m[1].replace(/\+/g,' ')); }catch(e2){ return m[1]; }
  }

  function saveDiag(stage, url, err){
    try{ setItem(KEY_DIAG, JSON.stringify({ time:Date.now(), stage:String(stage||''), host:origin(url||''), error:clean(err||'').slice(0,180) })); }catch(e){}
  }
  function getDiag(){ try{ return JSON.parse(getItem(KEY_DIAG,'{}')||'{}'); }catch(e){ return {}; } }

  function reqHeaders(ref, extra){
    var h = { 'User-Agent': UA, 'Accept-Language': 'zh-CN,zh;q=0.9' };
    if(ref) h.Referer = ref;
    if(extra){ for(var k in extra) if(Object.prototype.hasOwnProperty.call(extra, k)) h[k] = extra[k]; }
    return h;
  }

  function isLive911Html(html){
    var s = String(html||'');
    return s.length > 3000 && (s.indexOf('schema.org/BlogPosting') >= 0 || s.indexOf('post-content') >= 0 || s.indexOf('/archives/') >= 0);
  }

  /* Pure-JS UTF-8 Base64 decoder (plus Android Base64 fast path) for 911bla.com landing page */
  function decodeB64Utf8(b64){
    b64 = String(b64||'').replace(/[^A-Za-z0-9+\/=]/g, '');
    if(!b64) return '';
    try{
      if(typeof Packages !== 'undefined' && Packages.android && Packages.java){
        var raw = Packages.android.util.Base64.decode(b64, 0);
        return String(new Packages.java.lang.String(raw, 'UTF-8'));
      }
    }catch(e){}
    var key = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
    var bytes = [], i = 0;
    while(i < b64.length){
      var e1 = key.indexOf(b64.charAt(i++)), e2 = key.indexOf(b64.charAt(i++));
      var e3 = key.indexOf(b64.charAt(i++)), e4 = key.indexOf(b64.charAt(i++));
      if(e1 < 0 || e2 < 0) break;
      bytes.push((e1 << 2) | (e2 >> 4));
      if(e3 >= 0 && e3 !== 64) bytes.push(((e2 & 15) << 4) | (e3 >> 2));
      if(e4 >= 0 && e4 !== 64) bytes.push(((e3 & 3) << 6) | e4);
    }
    var out = '';
    for(var j=0;j<bytes.length;j++){
      var c = bytes[j];
      if(c < 128) out += String.fromCharCode(c);
      else if(c >= 192 && c < 224 && j + 1 < bytes.length){
        out += String.fromCharCode(((c & 31) << 6) | (bytes[++j] & 63));
      }else if(c >= 224 && j + 2 < bytes.length){
        out += String.fromCharCode(((c & 15) << 12) | ((bytes[++j] & 63) << 6) | (bytes[++j] & 63));
      }
    }
    return out;
  }

  function parseLandingHtml(html){
    var s = String(html||'');
    var m = s.match(/Base64\.decode\(\s*(['"])([A-Za-z0-9+\/=]+)\1\s*\)/);
    if(m && m[2]) s = s + '\n' + decodeB64Utf8(m[2]);
    var out = [], seen = {};
    function pushHost(u){
      u = origin(decodeHtmlEntities(u));
      if(!u || seen[u]) return;
      if(/911bla\.com|911bl\.com|blw66\.com|googletagmanager\.com|google/i.test(u)) return;
      seen[u] = true;
      out.push(u);
    }
    var zz = s.match(/zzLineNew\s*=\s*\[([^\]]+)\]/i);
    if(zz){
      var urls = zz[1].match(/https?:\\?\/\\?\/[^"'\s,\]]+/ig) || [];
      for(var i=0;i<urls.length;i++) pushHost(urls[i]);
    }
    var sufRe = /['"](\.[a-z0-9-]{4,20}\.[a-z]{2,8})['"]/ig, sm;
    while((sm = sufRe.exec(s)) !== null){
      var suf = sm[1];
      if(/^\.(?:js|css|html|php|png|jpg|webp|ico|json|svg)$/i.test(suf)) continue;
      pushHost('https://ability' + suf);
      pushHost('https://action' + suf);
    }
    return out;
  }

  function discoverFromLanding(){
    try{
      var h = String(fetch(LANDING_URL, { headers: reqHeaders(LANDING_URL), timeout: 7500 }) || '');
      return parseLandingHtml(h);
    }catch(e){ return []; }
  }

  function buildCandidateList(){
    var list = [], seen = {};
    function add(u){ u = origin(u); if(u && !seen[u]){ seen[u] = true; list.push(u); } }
    try{
      var raw = getItem(KEY_EP, '');
      if(raw){
        if(raw.charAt(0) === '{'){
          var obj = JSON.parse(raw);
          if(obj && obj.url) add(obj.url);
        }else if(/^https?:\/\//i.test(raw)) add(raw);
      }
    }catch(e){}
    for(var i=0;i<SEEDS.length;i++) add(SEEDS[i]);
    return list;
  }

  function discoverEndpoint(useLandingFirst){
    var candidates = [], seen = {}, i;
    function add(u){ u = origin(u); if(u && !seen[u]){ seen[u] = true; candidates.push(u); } }
    if(useLandingFirst){
      var freshFirst = discoverFromLanding();
      for(i=0;i<freshFirst.length;i++) add(freshFirst[i]);
    }
    var baseList = buildCandidateList();
    for(i=0;i<baseList.length;i++) add(baseList[i]);
    if(!useLandingFirst){
      var fresh = discoverFromLanding();
      for(i=0;i<fresh.length;i++) add(fresh[i]);
    }
    for(i=0;i<candidates.length;i++){
      var seed = candidates[i];
      try{
        var html = String(fetch(seed + '/', { headers: reqHeaders(seed + '/'), timeout: 7500 }) || '');
        if(isLive911Html(html)){
          setItem(KEY_EP, seed);
          saveDiag('ENDPOINT_OK', seed, '');
          return seed;
        }
      }catch(e){}
    }
    saveDiag('ENDPOINT_FAIL', '', '未找到可用的 911爆料 线路');
    return '';
  }

  function getEndpoint(force){
    if(!force){
      try{
        var raw = String(getItem(KEY_EP, '') || '').trim();
        if(raw){
          if(raw.charAt(0) === '{'){
            var c = JSON.parse(raw);
            if(c && c.url && /^https?:\/\//i.test(c.url)) return origin(c.url);
          }else if(/^https?:\/\//i.test(raw)) return origin(raw);
        }
      }catch(e){}
    }
    return discoverEndpoint(force) || SEEDS[0];
  }

  function req(pathOrUrl, opt){
    opt = opt || {};
    var base = getEndpoint(false);
    var url = /^https?:\/\//i.test(String(pathOrUrl||'')) ? String(pathOrUrl) : abs(pathOrUrl, base);
    var html = '';
    try{ html = String(fetch(url, { headers: reqHeaders(base+'/'), timeout: opt.timeout || 10000 }) || ''); }catch(e){ html = ''; }
    if(html && (isLive911Html(html) || (opt.allowShort && html.length > 30))) return { html:html, url:url, base:origin(url)||base };
    if(opt.noRetry) throw new Error('页面请求失败');
    var base2 = discoverEndpoint(false);
    if(!base2) throw new Error('线路重试失败，请在设置中重新探测');
    var relPath = /^https?:\/\//i.test(String(pathOrUrl||'')) ? String(pathOrUrl).replace(/^https?:\/\/[^\/]+/i,'') : String(pathOrUrl||'/');
    var url2 = abs(relPath, base2);
    html = String(fetch(url2, { headers: reqHeaders(base2+'/'), timeout: opt.timeout || 10000 }) || '');
    if(!html || html.length < 200) throw new Error('页面内容为空');
    return { html:html, url:url2, base:base2 };
  }

  /* Pure Java AES-128-CBC/NoPadding Image Decryptor (key=f5d965df75336270, iv=97b60394abc2fbe1) + plain passthrough */
  function aesSuffix(){
    return $().image(function(){
      var bis = null, out = new Packages.java.io.ByteArrayOutputStream();
      try{
        bis = input;
        var buf = Packages.java.lang.reflect.Array.newInstance(Packages.java.lang.Byte.TYPE, 8192), n;
        while((n = Number(bis.read(buf))) > 0) out.write(buf, 0, n);
        var bytes = out.toByteArray();
        var len = bytes.length;
        if(len >= 4){
          var b0 = bytes[0] & 255, b1 = bytes[1] & 255, b2 = bytes[2] & 255, b3 = bytes[3] & 255;
          var isPlain = (b0===0xFF&&b1===0xD8) || (b0===0x89&&b1===0x50&&b2===0x4E&&b3===0x47) || (b0===0x47&&b1===0x49&&b2===0x46) || (b0===0x52&&b1===0x49&&b2===0x46&&b3===0x46);
          if(!isPlain && len >= 16){
            var aligned = len - (len % 16);
            var cipher = Packages.javax.crypto.Cipher.getInstance('AES/CBC/NoPadding');
            var keySpec = new Packages.javax.crypto.spec.SecretKeySpec(new Packages.java.lang.String('f5d965df75336270').getBytes('UTF-8'), 'AES');
            var ivSpec = new Packages.javax.crypto.spec.IvParameterSpec(new Packages.java.lang.String('97b60394abc2fbe1').getBytes('UTF-8'));
            cipher.init(Packages.javax.crypto.Cipher.DECRYPT_MODE, keySpec, ivSpec);
            var dec = cipher.doFinal(bytes, 0, aligned);
            return new Packages.java.io.ByteArrayInputStream(dec);
          }
        }
        return new Packages.java.io.ByteArrayInputStream(bytes);
      }catch(e){
        try{ return new Packages.java.io.ByteArrayInputStream(out.toByteArray()); }catch(e2){ return input; }
      }finally{
        try{ if(bis) bis.close(); }catch(e3){}
      }
    });
  }

  function isNoiseImage(u){
    var x = String(u||'').replace(/[?#].*$/,'').toLowerCase();
    if(!x) return true;
    return /\/usr\/themes\/|\/usr\/plugins\/|\/upload-images\/d\d+\/common\/|\/(?:logos?|favicon|avatars?|placeholder|icons?|emojis?|smilies|stickers?|ads?|banners?|announcement)\//i.test(x) ||
      /(?:^|\/)(?:zw|hlj|home-cover-placeholder|article-app-placeholder|ads-close|911[-_]?logo|logo|default-cover|share-image|placeholder|favicon|emoji|smiley)(?:[._/-]|$)/i.test(x) ||
      /\.(?:svg|ico|gif)$/i.test(x);
  }

  function imgUrl(u, base){
    u = abs(u, base);
    if(!u || isNoiseImage(u)) return '';
    return u + aesSuffix();
  }

  /* Local Storage Helpers (preserving legacy bl911_* storage keys) */
  function readList(key){ try{ var a = JSON.parse(getItem(key,'[]')||'[]'); return Array.isArray(a)?a:[]; }catch(e){ return []; } }
  function writeList(key, arr){ try{ setItem(key, JSON.stringify((arr||[]).slice(0, 120))); }catch(e){} }
  function getFavs(){ return readList(KEY_FAV); }
  function isFav(url){
    var id = articleId(url);
    var a = getFavs();
    for(var i=0;i<a.length;i++){
      if(a[i] && (a[i].url === url || (id && a[i].id && String(a[i].id) === id))) return true;
    }
    return false;
  }
  function toggleFav(item){
    var a = getFavs(), out = [], found = false, id = articleId(item.url);
    for(var i=0;i<a.length;i++){
      if(a[i] && (a[i].url === item.url || (id && a[i].id && String(a[i].id) === id))){ found = true; continue; }
      out.push(a[i]);
    }
    if(!found) out.unshift({ id:item.id||id||'', url:item.url, title:item.title, cover:item.cover||'', date:item.date||'', time:Date.now() });
    writeList(KEY_FAV, out);
    return !found;
  }
  function getHistory(){ return readList(KEY_HIS); }
  function addHistory(item){
    if(!item || !item.url) return;
    var id = item.id || articleId(item.url);
    var a = getHistory(), out = [{ id:id||'', url:item.url, title:item.title, cover:item.cover||'', date:item.date||'', time:Date.now() }];
    for(var i=0;i<a.length;i++){
      if(a[i] && a[i].url !== item.url && (!id || !a[i].id || String(a[i].id) !== String(id))) out.push(a[i]);
    }
    writeList(KEY_HIS, out);
  }
  function searchHistory(){ return readList(KEY_SEA); }
  function saveSearch(kw){
    kw = clean(kw); if(!kw) return;
    var a = searchHistory(), out = [kw];
    for(var i=0;i<a.length;i++) if(a[i] && a[i] !== kw) out.push(a[i]);
    writeList(KEY_SEA, out.slice(0, 24));
  }
  function clearLocal(kind){
    if(kind==='fav') writeList(KEY_FAV, []);
    else if(kind==='history') writeList(KEY_HIS, []);
    else if(kind==='search') writeList(KEY_SEA, []);
    else if(kind==='endpoint') setItem(KEY_EP, '');
  }
  function cardCol(){
    var v = getItem(KEY_COL, 'movie_2');
    return (v==='movie_1_left_pic' || v==='movie_3') ? v : 'movie_2';
  }

  /* BlogPosting Article List Parser */
  function articleId(u){
    var m = String(u||'').match(/\/archives\/(\d+)/i);
    return m ? m[1] : '';
  }

  function parseArticles(html, base){
    var s = String(html||''), out = [], seen = {}, imgCount = {};
    var re = /<article\b([^>]*)>/gi, marks = [], m;
    while((m = re.exec(s)) !== null){
      if(!/\bitemtype\s*=\s*['"]https?:\/\/schema\.org\/BlogPosting['"]/i.test(m[1])) continue;
      marks.push(m.index);
    }
    for(var i=0;i<marks.length;i++){
      var chunk = s.substring(marks[i], marks[i+1] || s.length);
      var close = chunk.indexOf('</article>');
      if(close >= 0) chunk = chunk.slice(0, close + 10);
      var hrefM = chunk.match(/href=["'](?:https?:\/\/[^"']+)?(\/archives\/(\d+)\/?)["']/i);
      if(!hrefM) continue;
      var url = abs(hrefM[1], base), id = hrefM[2];
      if(seen[id]) continue;
      seen[id] = true;

      var titleM = chunk.match(/<h\d[^>]*class=["'][^"']*post-card-title[^"']*["'][^>]*>([\s\S]*?)<\/h\d>/i) ||
                   chunk.match(/<h\d[^>]*>([\s\S]*?)<\/h\d>/i) ||
                   chunk.match(/title=["']([^"']{4,160})["']/i);
      var title = clean(titleM ? titleM[1] : '');
      if(!title) continue;

      var dateM = chunk.match(/itemprop=["']date(?:Published|Modified)["'][^>]+content=["']([^"']+)["']/i) ||
                  chunk.match(/(\d{4}\s*年\s*\d{1,2}\s*月\s*\d{1,2}\s*日|\d{4}-\d{2}-\d{2})/);
      var dateStr = dateM ? clean(dateM[1]).replace(/\s+/g,'').slice(0, 11) : '';
      if(/^\d{4}-\d{2}-\d{2}/.test(dateStr)) dateStr = dateStr.slice(0, 10);

      var authorM = chunk.match(/itemprop=["']author["'][\s\S]{0,180}?itemprop=["']name["'][^>]+content=["']([^"']+)["']/i);
      var author = clean(authorM ? authorM[1] : '');

      var bgM = chunk.match(/(?:loadBannerDirect|loadImage)\s*\(\s*(["'])(.*?)\1/i) ||
                chunk.match(/(?:^|[\s<])(?:[a-z]|data)-bg-loader-url\s*=\s*(["'])(.*?)\1/i) ||
                chunk.match(/\bdata-xkrkllgl\s*=\s*(["'])(.*?)\1/i) ||
                chunk.match(/(?:^|[\s<])(?:[a-z]|data)-image-loader-url\s*=\s*(["'])(.*?)\1/i);
      var rawImg = bgM ? abs(bgM[2], base) : '';
      if(rawImg && isNoiseImage(rawImg)) rawImg = '';
      if(rawImg){
        var k = rawImg.replace(/[?#].*$/,'').toLowerCase();
        imgCount[k] = (imgCount[k] || 0) + 1;
      }
      out.push({ id:id, url:url, title:title, rawImg:rawImg, date:dateStr, author:author });
    }
    for(var j=0;j<out.length;j++){
      if(out[j].rawImg){
        var key = out[j].rawImg.replace(/[?#].*$/,'').toLowerCase();
        if(imgCount[key] > 1) out[j].rawImg = '';
      }
    }
    return out;
  }

  /* Pure .post-content Detail Parser (Zero Ad GIFs, Zero Emojis, Zero Theme Icons, Multi-Line HLS) */
  function extractPostContent(html){
    var s = String(html||'');
    var start = s.indexOf('<div class="post-content"');
    if(start < 0) start = s.search(/<div[^>]+class=["'][^"']*\bpost-content\b[^"']*["']/i);
    if(start < 0) return '';
    var end = -1;
    var stopMarkers = [
      '<div class="article-action-row"',
      '<div class="article-ssp-icon-group"',
      '<div class="official-announcement"',
      '<div class="tags"',
      '<div class="content-tabs"',
      '<div class="post-near"',
      '<div id="comments"',
      'id="comments"'
    ];
    for(var i=0;i<stopMarkers.length;i++){
      var idx = s.indexOf(stopMarkers[i], start + 20);
      if(idx > start && (end < 0 || idx < end)) end = idx;
    }
    var pc = end > start ? s.slice(start, end) : s.slice(start, start + 50000);
    // Strip pgx/ssp slots, <template>, and address-promo <blockquote>
    pc = pc.replace(/<template\b[\s\S]*?<\/template>/gi, ' ')
           .replace(/<blockquote\b[\s\S]*?<\/blockquote>/gi, ' ')
           .replace(/<div[^>]*class=["'][^"']*pgx-slot[^"']*["'][^>]*>[\s\S]*?<\/div>/gi, ' ');
    return pc;
  }

  function parseCommentsHtml(html){
    var s = String(html||'');
    var listStart = s.indexOf('comment-list');
    var area = listStart >= 0 ? s.slice(listStart) : s;
    var endOl = area.indexOf('</ol>');
    if(endOl > 0 && area.indexOf('comment-body') >= 0){
      // capture through last comment-body in case nested </ol> exists
      var rew = area.indexOf('reward-popup');
      if(rew > 0) area = area.slice(0, rew);
    }
    var re = /<li\b([^>]*\bcomment-body\b[^>]*)>/gi, marks = [], m;
    while((m = re.exec(area)) !== null) marks.push({ idx: m.index, attrs: m[1] });
    var out = [];
    for(var i=0;i<marks.length;i++){
      var end = (i + 1 < marks.length) ? marks[i+1].idx : area.length;
      var chunk = area.slice(marks[i].idx, Math.min(end, marks[i].idx + 3000));
      var idM = marks[i].attrs.match(/\bid=["']comment-(\d+)["']/i);
      var cid = idM ? idM[1] : String(i+1);
      var isChild = /\bcomment-child\b/i.test(marks[i].attrs);
      var auM = chunk.match(/<cite\b[^>]*>([\s\S]*?)<\/cite>/i);
      var author = clean(auM ? auM[1] : '') || '瓜友';
      var tmM = chunk.match(/<time\b[^>]*>([\s\S]*?)<\/time>/i);
      var date = clean(tmM ? tmM[1] : '');
      var txtM = chunk.match(/<div\b[^>]*class=["'][^"']*comment-content[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);
      var text = clean(txtM ? txtM[1] : '');
      if(text) out.push({ id:cid, author:author, date:date, text:text, isReply:isChild });
    }
    return out;
  }

  function parseDetail(html, pageUrl, base){
    html = String(html||'');
    var id = articleId(pageUrl);
    var titleM = html.match(/<h1[^>]*class=["'][^"']*post-title[^"']*["'][^>]*>([\s\S]*?)<\/h1>/i) || html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    var title = clean(titleM ? titleM[1] : '911爆料详情');
    var dateM = html.match(/itemprop=["']date(?:Published|Modified)["'][^>]+content=["']([^"']+)["']/i) || html.match(/(\d{4}\s*年\s*\d{1,2}\s*月\s*\d{1,2}\s*日|\d{4}-\d{2}-\d{2})/);
    var dateStr = dateM ? clean(dateM[1]).replace(/\s+/g,'').slice(0, 11) : '';
    if(/^\d{4}-\d{2}-\d{2}/.test(dateStr)) dateStr = dateStr.slice(0, 10);
    var authorM = html.match(/itemprop=["']author["'][\s\S]{0,180}?itemprop=["']name["'][^>]+content=["']([^"']+)["']/i);
    var author = clean(authorM ? authorM[1] : '');

    var bannerM = html.match(/(?:loadBannerDirect|loadImage)\s*\(\s*(["'])(.*?)\1/i);
    var bannerRaw = bannerM ? abs(bannerM[2], base) : '';
    if(bannerRaw && isNoiseImage(bannerRaw)) bannerRaw = '';

    var pc = extractPostContent(html);

    // 1. Pure body images inside .post-content (data-xkrkllgl > [a-z]-image-loader-url > preview)
    var images = [], imgSeen = {};
    var imgRe = /<img\b[^>]*>/gi, im;
    while((im = imgRe.exec(pc)) !== null){
      var tag = im[0];
      if(/no-zoom\s*=\s*["']?true["']?/i.test(tag)) continue;
      var loaderM = tag.match(/\bdata-xkrkllgl\s*=\s*(["'])(.*?)\1/i) ||
                    tag.match(/(?:^|[\s<])(?:[a-z]|data)-image-loader-url\s*=\s*(["'])(.*?)\1/i);
      var isPreview = /data-image-preview\s*=\s*["']?true["']?/i.test(tag);
      var srcM = tag.match(/\b(?:data-original|data-src|src)\s*=\s*(["'])(.*?)\1/i);
      var raw = loaderM ? loaderM[2] : (isPreview && srcM ? srcM[2] : (srcM && !/zw\.png/i.test(srcM[2]) ? srcM[2] : ''));
      var u = abs(raw, base);
      if(!u || isNoiseImage(u)) continue;
      if(/\/upload-images\/d\d+\/common\//i.test(u)) continue;
      var key = u.replace(/[?#].*$/,'').toLowerCase();
      if(imgSeen[key]) continue;
      imgSeen[key] = true;
      images.push(u);
    }

    // 2. DPlayer Multi-Line HLS/MP4 videos (prefer .post-content, fallback to full HTML; ignore pre_ads!)
    var videos = [], vidSeen = {};
    function scanVideos(area){
      var dpRe = /data-config=(?:'([^']+)'|"([^"]+)")/gi, dm;
      while((dm = dpRe.exec(area)) !== null){
        try{
          var rawJson = (dm[1] || dm[2] || '').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
          var cfg = JSON.parse(rawJson);
          if(!cfg || !cfg.video) continue;
          var pic = cfg.video.pic ? abs(cfg.video.pic, base) : '';
          var lines = [], lineSeen = {};
          if(Array.isArray(cfg.video.urls)){
            for(var li=0;li<cfg.video.urls.length;li++){
              var lu = cfg.video.urls[li] && cfg.video.urls[li].url ? abs(cfg.video.urls[li].url, base) : '';
              if(lu && !lineSeen[lu]){
                lineSeen[lu] = true;
                lines.push({ name: clean(cfg.video.urls[li].name || ('线路' + (lines.length + 1))), url: lu });
              }
            }
          }
          var mainUrl = cfg.video.url ? abs(cfg.video.url, base) : (lines[0] ? lines[0].url : '');
          if(mainUrl && !lineSeen[mainUrl]){
            lines.unshift({ name: '默认线路', url: mainUrl });
          }
          if(mainUrl && !vidSeen[mainUrl]){
            vidSeen[mainUrl] = true;
            videos.push({ url: mainUrl, pic: pic, lines: lines });
          }
        }catch(e){}
      }
      var srcRe = /<(?:source|video)\b[^>]*\bsrc\s*=\s*["']([^"']+(?:\.m3u8|\.mp4)[^"']*)["']/gi, sm;
      while((sm = srcRe.exec(area)) !== null){
        var sv = abs(sm[1], base);
        if(sv && !vidSeen[sv]){
          vidSeen[sv] = true;
          videos.push({ url: sv, pic: '', lines: [{ name: '直连播放', url: sv }] });
        }
      }
    }
    scanVideos(pc || html);
    if(!videos.length && pc) scanVideos(html);

    // 3. Readable article text + headings (filtering out ad/promo boilerplate)
    var paragraphs = [];
    var blkRe = /<(p|h2|h3)\b[^>]*>([\s\S]*?)<\/\1>/gi, bm;
    while((bm = blkRe.exec(pc)) !== null){
      var tag = bm[1].toLowerCase();
      var rawInner = bm[2];
      var txt = clean(rawInner);
      if(!txt || txt.length < 4) continue;
      if(/^(?:关键词|相关推荐|往期回顾|点击下载|免费下载|官方APP|商务合作|广告招租|回家地址|防走丢)/i.test(txt)) continue;
      if(/最新吃瓜地址|911爆料官方app|911blcgw@gmail\.com|blw66\.com|911bb\d+\.com|911bla\.com|点击约炮|夸克\s*浏览器/i.test(txt)) continue;
      if(/:\s*8532\b/i.test(rawInner)) continue;
      if(/href=["']\/archives\/\d+\/?["'][^>]*class=["'][^"']*btn/i.test(rawInner)) continue;
      if((tag === 'h2' || tag === 'h3') && pc.indexOf(bm[0]) > pc.length - 600 && /点击观看/.test(pc.slice(pc.indexOf(bm[0])))) continue;
      paragraphs.push((tag === 'h2' || tag === 'h3') ? ('【' + txt + '】') : txt);
    }

    // 4. Tags
    var tags = [], tagSeen = {};
    var tagRe = /<a[^>]+href=["'](?:https?:\/\/[^"']+)?(\/tag\/[^"'\/]+\/?)["'][^>]*>([\s\S]*?)<\/a>/gi, tm;
    while((tm = tagRe.exec(html)) !== null){
      var turl = abs(tm[1], base), tname = clean(tm[2]);
      if(tname && tname.length <= 16 && !tagSeen[turl]){
        tagSeen[turl] = true;
        tags.push({ name:tname, url:turl });
        if(tags.length >= 12) break;
      }
    }

    // 5. Prev / Next articles from .post-near
    var related = [], relSeen = {};
    if(id) relSeen[id] = true;
    var nearArea = (html.match(/<div\b[^>]*class=["'][^"']*post-near[^"']*["'][^>]*>[\s\S]*?<\/div>\s*<\/nav>|<div\b[^>]*class=["'][^"']*post-near[^"']*["'][^>]*>[\s\S]{0,1600}/i) || [''])[0];
    var nearRe = /<a\b([^>]*href=["'](?:https?:\/\/[^"']+)?(\/archives\/(\d+)\/?)["'][^>]*)>([\s\S]*?)<\/a>/gi, nm;
    while((nm = nearRe.exec(nearArea)) !== null){
      var rid = nm[3];
      if(relSeen[rid]) continue;
      relSeen[rid] = true;
      var rtitle = clean((nm[1].match(/\btitle=["']([^"']+)["']/i) || [])[1] || nm[4]).replace(/^(?:上一篇|下一篇)\s*:\s*/,'');
      if(rtitle) related.push({ id:rid, url:abs(nm[2], base), title:rtitle, rawImg:'', date:'', author:'' });
    }
    var bpRel = parseArticles(html, base);
    for(var ri=0;ri<bpRel.length;ri++){
      if(!relSeen[bpRel[ri].id]){ relSeen[bpRel[ri].id] = true; related.push(bpRel[ri]); }
    }

    // 6. Preview comments + total count
    var comments = parseCommentsHtml(html);
    var cntM = html.match(/已有\s*(\d+)\s*条评论/);
    var commentCount = cntM ? Number(cntM[1]) : comments.length;

    return {
      id: id,
      url: pageUrl,
      title: title,
      date: dateStr,
      author: author,
      cover: bannerRaw || images[0] || '',
      images: images,
      videos: videos,
      paragraphs: paragraphs,
      tags: tags,
      related: related.slice(0, 8),
      comments: comments,
      commentCount: commentCount
    };
  }

  function fetchCommentsPage(postId, pg, base, ref){
    if(!postId) return [];
    pg = Number(pg || 1) || 1;
    try{
      var url = base + '/cmt/' + encodeURIComponent(postId) + '/respond-post-' + encodeURIComponent(postId) + '/page/' + pg + '/1/';
      var html = String(fetch(url, { headers: reqHeaders(ref || (base + '/archives/' + postId + '/')), timeout: 8500 }) || '');
      return parseCommentsHtml(html);
    }catch(e){ return []; }
  }

  /* UI Helpers (Crimson-Amber Breaking-News Accent #DC2626) */
  function pageUrl(path, paged){
    return 'hiker://page/' + path + '?rule=&simple=true' + (paged ? '&p=fypage' : '');
  }
  function section(title, sub){
    return {
      title: '‘‘’’<b><font color="#DC2626">▍</font> ' + title + '</b>',
      desc: sub ? ('‘‘’’<small><font color="#64748B">' + sub + '</font></small>') : '',
      col_type: 'text_1',
      url: 'hiker://empty',
      extra: { lineVisible: false }
    };
  }
  function chip(label, active, url, col){
    return {
      title: active ? ('‘‘’’<b><font color="#DC2626">' + label + '</font></b>') : label,
      col_type: col || 'scroll_button',
      url: url,
      extra: { backgroundColor: active ? '#FEF2F2' : '', lineVisible: false }
    };
  }
  function emptyCard(title, desc){
    return { title:title, desc:desc||'', col_type:'long_text', url:'hiker://empty', extra:{ lineVisible:false } };
  }
  function articleCard(item, col, base){
    var bits = [];
    if(item.date) bits.push(item.date);
    if(item.author) bits.push(item.author);
    var pic = imgUrl(item.rawImg || item.cover, base) || localIcon('logo');
    return {
      title: item.title,
      desc: bits.join(' · '),
      pic_url: pic,
      img: pic,
      col_type: col || cardCol(),
      url: pageUrl('bl911Detail'),
      extra: { bl_url: item.url, bl_id: item.id || '', bl_title: item.title, bl_cover: item.rawImg || item.cover || '', pageTitle: item.title }
    };
  }
  function searchBox(isHome){
    return {
      title: '搜索',
      desc: '搜索911爆料、网红黑料、校园吃瓜',
      col_type: 'input',
      url: isHome
        ? "(function(){var w=String(input||'').trim();if(!w)return 'toast://请输入关键词';putMyVar('bl911_search_kw',w);return 'hiker://page/bl911Search?rule=&simple=true&p=fypage&kw='+encodeURIComponent(w);})()"
        : "(function(){var w=String(input||'').trim();putMyVar('bl911_search_kw',w);if(w)$.require('bl911').saveSearch(w);refreshPage(false);return 'hiker://empty';})()",
      extra: { defaultValue: isHome ? '' : qp('kw', getMyVar('bl911_search_kw','')), titleVisible: true, onChange: $.toString(function(){}) }
    };
  }
  function pagedPath(basePath, pg){
    pg = Number(pg || 1);
    basePath = String(basePath || '/');
    if(pg <= 1) return basePath;
    if(basePath === '/') return '/page/' + pg + '/';
    return basePath.replace(/\/$/, '') + '/' + pg + '/';
  }

  /* Pages */
  function home(){
    var d = [], pg = Number(typeof MY_PAGE!=='undefined'?MY_PAGE:1) || 1;
    var tab = String(getMyVar('bl911_home_tab', 'home') || 'home');
    setPageTitle('911爆料');
    try{
      if(pg === 1){
        d.push(searchBox(true));
        d.push({ title:'板块', pic_url:localIcon('category'), col_type:'icon_5', url:pageUrl('bl911Categories'), extra:{lineVisible:false} });
        d.push({ title:'大瓜', pic_url:localIcon('hot'),      col_type:'icon_5', url:pageUrl('bl911Category', true),   extra:{bl_cat_url:'/category/jrgb/', bl_cat_name:'今日大瓜', lineVisible:false} });
        d.push({ title:'排行', pic_url:localIcon('rank'),     col_type:'icon_5', url:pageUrl('bl911Category', true),   extra:{bl_cat_url:'/category/rlph/', bl_cat_name:'黑料排行', lineVisible:false} });
        d.push({ title:'视频', pic_url:localIcon('video'),    col_type:'icon_5', url:pageUrl('bl911Category', true),   extra:{bl_cat_url:'/category/fljq/', bl_cat_name:'福利视频', lineVisible:false} });
        d.push({ title:'我的', pic_url:localIcon('mine'),     col_type:'icon_5', url:pageUrl('bl911Mine'),       extra:{lineVisible:false} });
        for(var i=0;i<HOME_TABS.length;i++){
          var t = HOME_TABS[i];
          d.push(chip(t.name, tab===t.id, $('#noLoading#').lazyRule(function(v){ putMyVar('bl911_home_tab', v); refreshPage(false); return 'hiker://empty'; }, t.id), 'scroll_button'));
        }
      }

      var tabObj = HOME_TABS[0];
      for(var ti=0;ti<HOME_TABS.length;ti++) if(HOME_TABS[ti].id===tab){ tabObj = HOME_TABS[ti]; break; }
      var res = req(pagedPath(tabObj.path, pg));
      var list = parseArticles(res.html, res.base);
      if(pg === 1){
        var colLabel = cardCol() === 'movie_2' ? '双列' : (cardCol() === 'movie_1_left_pic' ? '左图' : '三列');
        d.push({
          title: '‘‘’’<b><font color="#DC2626">▍</font> ' + tabObj.name + '</b>',
          desc: '第 1 页 · ' + list.length + ' 篇 · 当前视图[' + colLabel + '] · 点击切换视图',
          col_type: 'text_1',
          url: $('#noLoading#').lazyRule(function(){ $.require('bl911').cycleLayout(); refreshPage(false); return 'hiker://empty'; }),
          extra: { lineVisible: false }
        });
      }
      for(var ci=0;ci<list.length;ci++) d.push(articleCard(list[ci], cardCol(), res.base));
      if(!list.length && pg === 1) d.push(emptyCard('暂无爆料内容', '可切换上方频道或在「我的 → 设置」中探测最新线路'));
    }catch(e){
      d.push(emptyCard('首页加载失败', String(e&&e.message||e)));
      d.push({ title:'打开设置 · 探测 911bla.com 最新线路', col_type:'text_center_1', url:pageUrl('bl911Settings') });
    }
    setResult(d);
  }

  function cycleLayout(){
    var c = cardCol();
    setItem(KEY_COL, c === 'movie_2' ? 'movie_1_left_pic' : (c === 'movie_1_left_pic' ? 'movie_3' : 'movie_2'));
  }

  function categories(){
    var d = [];
    setPageTitle('911爆料 · 全部分类');
    for(var gi=0;gi<CATEGORY_GROUPS.length;gi++){
      var grp = CATEGORY_GROUPS[gi];
      d.push(section(grp.group, grp.items.length + ' 个官方板块'));
      for(var i=0;i<grp.items.length;i++){
        var it = grp.items[i];
        d.push({
          title: it.name,
          col_type: 'flex_button',
          url: pageUrl('bl911Category', true),
          extra: { bl_cat_url: it.path, bl_cat_name: it.name, pageTitle: it.name }
        });
      }
    }
    setResult(d);
  }

  function category(){
    var d = [], pg = Number(typeof MY_PAGE!=='undefined'?MY_PAGE:1) || 1;
    var catUrl = qp('bl_cat_url', '/category/jrgb/'), catName = qp('bl_cat_name', '分类浏览');
    setPageTitle('911爆料 · ' + catName);
    try{
      var res = req(pagedPath(catUrl, pg));
      var list = parseArticles(res.html, res.base);
      if(pg === 1) d.push(section(catName, '第 1 页 · ' + list.length + ' 篇'));
      for(var i=0;i<list.length;i++) d.push(articleCard(list[i], cardCol(), res.base));
      if(!list.length && pg === 1) d.push(emptyCard('该分类暂无更多文章'));
    }catch(e){ d.push(emptyCard('分类加载失败', String(e&&e.message||e))); }
    setResult(d);
  }

  function search(){
    var d = [], pg = Number(typeof MY_PAGE!=='undefined'?MY_PAGE:1) || 1;
    var q = clean(qp('kw', getMyVar('bl911_search_kw', '')));
    if(q) putMyVar('bl911_search_kw', q);
    setPageTitle(q ? ('搜索 · ' + q) : '搜索911爆料');
    if(pg === 1) d.push(searchBox(false));
    if(!q){
      if(pg === 1){
        var hs = searchHistory();
        if(hs.length){
          d.push({
            title: '‘‘’’<b><font color="#DC2626">▍</font> 最近搜索</b>',
            desc: '点击清空',
            col_type: 'text_1',
            url: $('#noLoading#').lazyRule(function(){ $.require('bl911').clearLocal('search'); refreshPage(false); return 'toast://搜索历史已清空'; }),
            extra: { lineVisible: false }
          });
          for(var i=0;i<hs.length;i++){
            d.push(chip(hs[i], false, $('#noLoading#').lazyRule(function(w){ putMyVar('bl911_search_kw', w); refreshPage(false); return 'hiker://empty'; }, hs[i]), 'flex_button'));
          }
        }
        var hots = ['网红', '抖音', '反差', '海角', '探花', '校园', '短剧', '明星'];
        d.push(section('热门爆料词', '点击一键检索'));
        for(var hi=0;hi<hots.length;hi++){
          d.push(chip(hots[hi], false, $('#noLoading#').lazyRule(function(w){ putMyVar('bl911_search_kw', w); refreshPage(false); return 'hiker://empty'; }, hots[hi]), 'flex_button'));
        }
      }
      setResult(d); return;
    }
    try{
      if(pg === 1) saveSearch(q);
      var path = '/search/' + encodeURIComponent(q) + '/' + pg + '/';
      var res = req(path);
      var list = parseArticles(res.html, res.base);
      if(pg === 1) d.push(section('搜索结果 · ' + q, '第 1 页 · 找到 ' + list.length + ' 篇'));
      for(var j=0;j<list.length;j++) d.push(articleCard(list[j], cardCol(), res.base));
      if(!list.length && pg === 1) d.push(emptyCard('未找到相关爆料', '试试更简短的关键词'));
    }catch(e){ d.push(emptyCard('搜索失败', String(e&&e.message||e))); }
    setResult(d);
  }

  function detail(){
    var d = [], url = qp('bl_url', ''), hintTitle = qp('bl_title', '911爆料详情'), hintCover = qp('bl_cover', '');
    if(!url){ setPageTitle(hintTitle); setResult([emptyCard('文章地址无效', '请返回列表重新点击')]); return; }
    try{
      var res = req(url);
      var x = parseDetail(res.html, res.url, res.base);
      var heroRaw = hintCover || x.cover;
      addHistory({ id:x.id, url:x.url, title:x.title, cover:heroRaw, date:x.date });
      setPageTitle(x.title);

      var heroPic = imgUrl(heroRaw, res.base) || localIcon('logo');
      var fav = isFav(x.url);

      /* Hero Header */
      var metaBits = [];
      if(x.date) metaBits.push(x.date);
      if(x.author) metaBits.push(x.author);
      if(x.images.length) metaBits.push(x.images.length + ' 张配图');
      if(x.videos.length) metaBits.push(x.videos.length + ' 段视频');
      d.push({
        title: x.title,
        desc: metaBits.join(' · '),
        pic_url: heroPic,
        img: heroPic,
        url: heroPic,
        col_type: 'movie_1_vertical_pic_blur',
        extra: { gradient: true, lineVisible: false }
      });

      /* 3-Column Action Row */
      d.push({
        title: fav ? '★ 已收藏' : '☆ 收藏',
        col_type: 'text_3',
        url: $('#noLoading#').lazyRule(function(obj){
          var on = $.require('bl911').toggleFav(obj);
          refreshPage(false);
          return 'toast://' + (on ? '已加入本地收藏' : '已取消收藏');
        }, { id:x.id, url:x.url, title:x.title, cover:heroRaw, date:x.date })
      });
      d.push({
        title: '💬 评论 (' + x.commentCount + ')',
        col_type: 'text_3',
        url: pageUrl('bl911Comments', true),
        extra: { bl_id: x.id, bl_title: x.title, bl_url: x.url, pageTitle: x.title + ' · 评论' }
      });
      d.push({ title:'🌐 原网页', col_type:'text_3', url:'web://' + x.url });

      /* Clickable Tags */
      if(x.tags.length){
        for(var ti=0;ti<x.tags.length;ti++){
          d.push({
            title: '#' + x.tags[ti].name,
            col_type: 'scroll_button',
            url: pageUrl('bl911Category', true),
            extra: { bl_cat_url: x.tags[ti].url, bl_cat_name: '#' + x.tags[ti].name, pageTitle: x.tags[ti].name }
          });
        }
      }

      /* Multi-Line Native HLS Videos (must append #isVideo=true#) */
      if(x.videos.length){
        d.push(section('现场视频', '共 ' + x.videos.length + ' 段 · 多线路原生无广直连'));
        for(var vi=0;vi<x.videos.length;vi++){
          var vObj = x.videos[vi];
          var mainV = vObj.url + ';{Referer@' + res.base + '/&&User-Agent@' + UA + '}#isVideo=true#';
          d.push({
            title: '‘‘’’<b><font color="#DC2626">▶ 立即播放视频' + (x.videos.length > 1 ? (' ' + (vi + 1)) : '') + '</font></b>',
            col_type: 'text_center_1',
            url: mainV,
            extra: { backgroundColor: '#FEF2F2', lineVisible: false }
          });
          if(vObj.lines && vObj.lines.length > 1){
            for(var li=0;li<vObj.lines.length;li++){
              var line = vObj.lines[li];
              var linePlay = line.url + ';{Referer@' + res.base + '/&&User-Agent@' + UA + '}#isVideo=true#';
              d.push({
                title: (x.videos.length > 1 ? ('视频' + (vi + 1) + '·') : '') + line.name,
                col_type: 'flex_button',
                url: linePlay,
                extra: { lineVisible: false }
              });
            }
          }
        }
      }

      /* Readable Article Text */
      if(x.paragraphs.length){
        d.push(section('爆料正文', '已自动净化推广与广告段落'));
        d.push({
          title: x.paragraphs.join('\n\n'),
          col_type: 'long_text',
          url: 'hiker://empty',
          extra: { lineVisible: false }
        });
      }

      /* Pure Article Photo Gallery (Zero Ads, Zero Emojis, Native Swipe Gallery!) */
      if(x.images.length){
        var decPics = [];
        for(var pi=0;pi<x.images.length;pi++){
          var dp = imgUrl(x.images[pi], res.base);
          if(dp) decPics.push(dp);
        }
        if(decPics.length){
          var galleryUri = 'pics://' + decPics.join('&&');
          d.push({
            title: '‘‘’’<b><font color="#DC2626">▍</font> 正文实拍图集</b>',
            desc: '共 ' + decPics.length + ' 张纯正文原图 · 点此全屏连看 →',
            col_type: 'text_1',
            url: galleryUri,
            extra: { lineVisible: false }
          });
          for(var gi=0;gi<decPics.length;gi++){
            d.push({
              title: '',
              pic_url: decPics[gi],
              img: decPics[gi],
              col_type: 'pic_1_full',
              url: galleryUri,
              extra: { lineVisible: false }
            });
          }
        }
      }

      /* Hot Comments Preview + Full Comments Link */
      if(x.comments.length){
        d.push({
          title: '‘‘’’<b><font color="#DC2626">▍</font> 瓜友热评</b>',
          desc: '共 ' + x.commentCount + ' 条 · 点此查看全部评论 →',
          col_type: 'text_1',
          url: pageUrl('bl911Comments', true),
          extra: { bl_id: x.id, bl_title: x.title, bl_url: x.url, pageTitle: x.title + ' · 评论' }
        });
        for(var cm=0;cm<Math.min(x.comments.length, 8);cm++){
          var c = x.comments[cm];
          d.push({
            title: '‘‘’’<b>' + (c.isReply ? '↳ ' : '') + clean(c.author) + '</b>  <small><font color="#94A3B8">' + clean(c.date) + '</font></small>',
            desc: clean(c.text),
            col_type: 'text_1',
            url: 'hiker://empty',
            extra: { lineVisible: true }
          });
        }
        if(x.commentCount > x.comments.length || x.comments.length > 8){
          d.push({
            title: '‘‘’’<b><font color="#DC2626">查看全部评论（共 ' + x.commentCount + ' 条）→</font></b>',
            col_type: 'text_center_1',
            url: pageUrl('bl911Comments', true),
            extra: { bl_id: x.id, bl_title: x.title, bl_url: x.url, backgroundColor: '#FEF2F2', lineVisible: false }
          });
        }
      }

      /* Related / Prev-Next Articles */
      if(x.related.length){
        d.push(section('延伸阅读', '上/下一篇爆料'));
        for(var ri=0;ri<x.related.length;ri++) d.push(articleCard(x.related[ri], 'text_1', res.base));
      }
    }catch(e){
      d.push(emptyCard('详情加载失败', String(e&&e.message||e)));
    }
    setResult(d);
  }

  function comments(){
    var d = [], pg = Number(typeof MY_PAGE!=='undefined'?MY_PAGE:1) || 1;
    var postId = qp('bl_id', ''), title = qp('bl_title', '全部评论'), detailUrl = qp('bl_url', '');
    var base = origin(detailUrl) || getEndpoint(false);
    setPageTitle(title + ' · 评论');
    if(!postId){ d.push(emptyCard('评论参数无效', '请从文章详情页进入')); setResult(d); return; }
    var list = fetchCommentsPage(postId, pg, base, detailUrl);
    if(!list.length && pg === 1 && detailUrl){
      try{
        var fallback = req(detailUrl);
        list = parseCommentsHtml(fallback.html);
      }catch(e){}
    }
    if(pg === 1) d.push(section('全部瓜友评论', '第 1 页 · ' + list.length + ' 条 · 下拉加载更多'));
    for(var i=0;i<list.length;i++){
      var c = list[i];
      d.push({
        title: '‘‘’’<b>' + (c.isReply ? '↳ ' : '') + clean(c.author) + '</b>  <small><font color="#94A3B8">' + clean(c.date) + '</font></small>',
        desc: clean(c.text),
        col_type: 'text_1',
        url: 'hiker://empty',
        extra: { lineVisible: true }
      });
    }
    if(!list.length && pg === 1) d.push(emptyCard('暂无评论'));
    setResult(d);
  }

  function mine(){
    var d = [], tab = String(getMyVar('bl911_mine_tab', 'fav') || 'fav');
    var base = getEndpoint(false);
    setPageTitle('911爆料 · 我的');
    d.push({
      title: '‘‘’’<b>911爆料 · 本地纯净版</b>',
      desc: VERSION + ' (Build ' + BUILD + ') · 零广告纯图阅读 · 动态探测线路',
      pic_url: localIcon('logo'),
      col_type: 'icon_1_left_pic',
      url: pageUrl('bl911Settings'),
      extra: { lineVisible: false }
    });
    d.push({ title:'板块', pic_url:localIcon('category'), col_type:'icon_4', url:pageUrl('bl911Categories'), extra:{lineVisible:false} });
    d.push({ title:'大瓜', pic_url:localIcon('hot'),      col_type:'icon_4', url:pageUrl('bl911Category', true),   extra:{bl_cat_url:'/category/jrgb/', bl_cat_name:'今日大瓜', lineVisible:false} });
    d.push({ title:'视频', pic_url:localIcon('video'),    col_type:'icon_4', url:pageUrl('bl911Category', true),   extra:{bl_cat_url:'/category/fljq/', bl_cat_name:'福利视频', lineVisible:false} });
    d.push({ title:'设置', pic_url:localIcon('settings'), col_type:'icon_4', url:pageUrl('bl911Settings'),   extra:{lineVisible:false} });

    var favs = getFavs(), hist = getHistory();
    d.push(chip('我的收藏 (' + favs.length + ')', tab==='fav', $('#noLoading#').lazyRule(function(){ putMyVar('bl911_mine_tab','fav'); refreshPage(false); return 'hiker://empty'; }), 'text_2'));
    d.push(chip('阅读历史 (' + hist.length + ')', tab==='history', $('#noLoading#').lazyRule(function(){ putMyVar('bl911_mine_tab','history'); refreshPage(false); return 'hiker://empty'; }), 'text_2'));
    var list = tab === 'fav' ? favs : hist;
    if(!list.length){
      d.push(emptyCard(tab==='fav'?'还没有收藏爆料':'暂无阅读历史', '进入任意文章后可收藏或自动记录阅读历史'));
    }else{
      for(var i=0;i<list.length;i++) d.push(articleCard({ id:list[i].id||'', url:list[i].url, title:list[i].title, rawImg:list[i].cover||'', date:list[i].date||'' }, cardCol(), base));
    }
    setResult(d);
  }

  function settings(){
    var d = [], ep = getEndpoint(false), col = cardCol();
    setPageTitle('911爆料 · 设置与线路');
    d.push(section('线路管理', '当前可用站点：' + (ep || '未探测')));
    d.push({
      title: '‘‘’’<b><font color="#DC2626">🔄 从 911bla.com 探测最新线路</font></b>',
      desc: '自动解码官方回家页最新 CloudFront 与镜像域名并测活',
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(){
        var u = $.require('bl911').discoverEndpoint(true);
        refreshPage(false);
        return 'toast://' + (u ? ('已切换至 ' + u) : '未探测到可用线路');
      })
    });
    for(var si=0;si<SEEDS.length;si++){
      var seed = SEEDS[si];
      d.push({
        title: (ep === seed ? '● 当前 · ' : '○ 切换 · ') + seed.replace(/^https?:\/\//,''),
        col_type: 'text_1',
        url: $('#noLoading#').lazyRule(function(u){
          setItem('bl911_base_v1', u);
          refreshPage(false);
          return 'toast://已切换站点为 ' + u;
        }, seed)
      });
    }
    d.push({
      title: '手动指定域名',
      desc: '输入完整网址（如 https://example.com）并设为当前线路',
      col_type: 'input',
      url: "var u=String(input||'').trim().replace(/\\/+$/,'');if(!/^https?:\\/\\//i.test(u))return 'toast://请输入 http:// 或 https:// 开头的域名';setItem('bl911_base_v1',u);refreshPage(false);return 'toast://已设为 '+u;",
      extra: { defaultValue: ep || '', titleVisible: true }
    });
    d.push({ title:'打开官方回家页', desc: LANDING_URL, col_type:'text_1', url:'web://' + LANDING_URL });

    d.push(section('界面偏好', ''));
    d.push({
      title: '列表卡片视图：' + (col === 'movie_2' ? '双列大图' : (col === 'movie_1_left_pic' ? '单列左图资讯' : '三列紧凑')),
      desc: '点击循环切换双列 / 单列资讯 / 三列视图',
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(){
        $.require('bl911').cycleLayout();
        refreshPage(false);
        return 'hiker://empty';
      })
    });
    d.push(section('数据维护', ''));
    d.push({ title:'清空搜索历史', col_type:'text_2', url:$('#noLoading#').lazyRule(function(){ $.require('bl911').clearLocal('search'); return 'toast://搜索历史已清空'; }) });
    d.push({ title:'清空阅读历史', col_type:'text_2', url:$('#noLoading#').lazyRule(function(){ $.require('bl911').clearLocal('history'); return 'toast://阅读历史已清空'; }) });
    var dg = getDiag();
    d.push(section('本地运行状态', VERSION + ' · Build ' + BUILD));
    d.push({ title:'运行目录：' + CORE_PATH, desc:'最近诊断：' + (dg.stage||'正常') + (dg.error ? (' · ' + dg.error) : ''), col_type:'long_text', url:'hiker://empty' });
    d.push({ title:'本地程序安装 / 修复', desc:'重新安装或修复本地 main.js，完整保留收藏与阅读历史', col_type:'text_1', url:'hiker://page/ruleRepoUpdate?rule=&simple=true' });
    setResult(d);
  }

  return {
    version: VERSION,
    build: BUILD,
    corePath: CORE_PATH,
    localIcon: localIcon,
    home: home,
    categories: categories,
    category: category,
    search: search,
    detail: detail,
    comments: comments,
    mine: mine,
    settings: settings,
    toggleFav: toggleFav,
    saveSearch: saveSearch,
    clearLocal: clearLocal,
    cycleLayout: cycleLayout,
    discoverEndpoint: discoverEndpoint,
    parseLandingHtml: parseLandingHtml,
    parseArticles: parseArticles,
    parseDetail: parseDetail,
    parseCommentsHtml: parseCommentsHtml,
    isNoiseImage: isNoiseImage
  };
})();
return Bl911V1;

})()
