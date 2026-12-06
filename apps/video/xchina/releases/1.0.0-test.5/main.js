(function(){

/* Tiankong 小黄书 V1.0.0-test.3 (Build 10003) — Live xchina01.com Modern SSR + Direct 720p HLS + Plain WebP Covers */
var XChinaV1 = (function(){
  var VERSION = "1.0.0-test.5";
  var BUILD = 10005;
  var DIR = "hiker://files/tiankong/小黄书";
  var CORE_PATH = "hiker://files/tiankong/小黄书/main.js";
  var UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
  var ICON_B64 = {"logo":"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","video":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAFnUlEQVR42u2dy24jRRSGZ4W7e511v0Q2XLa8wTBLv4Q3bOLhEiCXiWNobrZZIaTALNCwYIe8IGy8RjAapOk499ieTOILCkSZdKFjt5OMJyJVXX/Z7so50v8C32d3Vdelz507XFxcXFxcwOqUPb9T9rKdshd0Sl61U/LCTsnrtUte1C55ov31SL7yxPFovrzM0TBfvJrnn1+TgOKKw6v57OU8o3x6TYpu1Cq6vVbRDVtFt9oqukFr1c22Vl1/qqF3y95Mt+zlOmWv1il7op/SZdrDTDd80RrN6iDNQWrNVTfXLLgz0wO+4vndshd0y150Ad5O+IMU+omaBTdoFib8r+hWvDyB714Fbz/8izQKbtRYcfOTAD/brXg1An+L4YvGykVqjRV3dlzws93K4FfP8F9K1HjgZk3Dz3UrA/AMfyQPXHEwSI7hTw6+GQnxY4fhy8EXB8sOJYsccPmZrwafEu0vO7MIATzbUYcv9ilLTg0xz2f4yeAPk9d5w40YvhZ8SrS/5PhJ1nYChq8Nf5BFJ0iysBYxfAh8sbfoRHuLzoyKgBzDh8EfRv7dwPIl5UnAp9Rk4fsMHw5f7C3048sIyDJ8I/ApWRkBAcM3Al/sLkjMhuI9XIaPh0+pyggIGb4R+GL3EyeUEdBj+EbgU3o3CkjJ0ZE0wqdEMgKMwe/9fE+cPvlenHfqQpyfiamp8zPxol0XJ3+uiaNH90zB7+dmAQbgdx6+Jc52fxNpqdPtdXH47Rtw+OoCAPDpVz9Vv3aFf8XRj+9A4e98rCIA9MtPJfwrEp7RPwEEX14A6JmfpsfO/z2OUPDlBAAHXFuKHkUI+FICUFNNmu3YUid/rEHgqwvQmOf3p5qW1IvjOgT+zkcqAjRfslI9+F4zGCPgb0sLALzh2lYI+HICQMsL6Nopvy1Owl8nLkAHvpIA3bUddP317mv9kIhJCdCFLy0AsbBmSsAwh7/Mj1UAAv72vIQA1KqmaQHjFoGALy8AsKQ8LgHDx5Lp8QEBX04AaD1/nALGIQIBfyuJgKSbKZMQYHKgRsDfms+oCdDZyZqkABPjAwL+1ocKAnS3EadBAFIEAr60AMQe7jQJQIwPCPhSAlAb6NYLSAA/mYCEpxdsewQh4KsL0Dg6YtsgjIC/+YGKAM1zO7ZNQxHw5QUADk3Z9iKGgC8nAHRizbalCAR8SQGY44K2LcYh4EsJQJ3VtG05GgF/830VAZoHZW3bkEHAlxcAOKVs25YkAn5dSgDoiLhthYCvLEDnfL5tx1IQ8JUE6F6OoPP2ttTZcR0Cv/6epADEzZR/Hq9ZI+Dv39cg8KUEoK4FtX+y53Bu6+FdCHw5AcA7Wac766mH/+/mOgx+MgEaF+Kef/dm6i9oHHzzOgz+hrIAwG3E40fpvaLU+uEuFP7GfRUBwKug9E+gmyZpeuygf/kEX16AoXu4dAWUroL2p6hTdk2Vppo020EOuKPw5QQMvp+fxkvQsKMjpuBv3M/cfFE7bl7A8PHwKT0ZASHDNwJfbOQzoYyAKsM3Al+E+UxVRkDA8I3Ap9z8waa4YQ3Dx8OnZGUE+AzfCHwRzmXkvqAbdwti+Fj48h/yjls1MXwcfIr8h1upT1bcqonhY+BH4VxGrfdY3CeL4evDp6h9vDsW4Md9shi+HvxIevAdLWpSxvC14FP0Gr3FTcoYfjL4ei1MYgGzcZMyhq8GP3o6l8F016MOcQxfCb54OpfBdtWj5mQMXxq+mW56fQkMfzLwLyQsO9m4SRnDf/WZb7aZ57CoQxw1KWP4l7Md2ICrJGLJycd9sm7zS9b4GzqPSPCpT1bcquk2re0Eid9wTRT1yaJWTdQtyOYlZVrVVF5YG7uMBcenhjXUM4XadlDnCGpeQN/PT8PRETq9QBvotIdL24i0kzVVv3YuLi4uLivqP2UqK3nHSC8pAAAAAElFTkSuQmCC","photo":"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","trend":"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","fiction":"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","model":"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","category":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAGaklEQVR42u2dW28bVRDH+wUS7K331V+iH6JpuV9yKc3GAZJwic2Dn8knQBQwKVIlXouEEBICCSGkPKZyUqC3pG3SpLlSmtAkjt2GNEh70Ni7tSkkO8f7PychmZH+b376/dez58yMdo4dk5CQkJCQAEY566bLWdfbzLqFzaw7sjmYmi0NpiqlwZRfGkyp0nsptdGg9Xf/qbV36npAeruuP0gDx6taJfXXtULqq+l+qLdq+j3Um8fVvUa94ajfGrTc6/jLvU5ludeZXc44I0sZp7CUcbyljJM+2NBzbqqcc/PlrFssZ121GYqAN+pgw68r46ilBi32VFVc7HHyiz1O6sCAr+TcdDnnFso51yfwhxj+Ey14jr/gOYUFb5//FZWcO1QFn6uBPyLwn2jec/z57uSQffDvuycqObdYBX904av57mSo4lx38oQt+F4lfOoFflVzpLNJf+5s0jMNP18JwQv8RvhV3a0pL/D3D766+3pVeRNpR+Dz4KtZ0hlQOgpeuJLz9eCT/JkzgBeznHaagq9maioizvkCvzn4aqYrqe50NXlPCG64vsCPBZ/k3+lKppup7RQEfmz4NXUmCs0U1nyBD4GvpjsT/nRnIqVjQF7gw+CH4t8NDnlJeT/gq6mORJELPy3w4fBDpTkGeALfCHxS9O04aCMKfDx8dbudcRoKerhw+OUvBtTO9CXl/7WtuEG/fTx1SW1cGNCGv/Zpp9oe/1L5K1eVWptkiX7759hFtXquwwR80ki0AbUGOhT+1k/nVdx4+ON5NvzyN0Ns6Lup9PUQGj5pNtKAYHoB+uSjYv1CP+vJjws/1Mq5DiR8das9UeEYAB0dobSDisdTo5E5n9IOygBKR0D46tZrCZ9jAPSFq5PzOe+EqBeuTs7nvBOA8KuKNgB82kFH1GkHBT8UEj7LAPRR04gBexw14QYA4d98VcMA1DkfbkDEOR9tABI+2wDkJQsdUZcsYwYA4LMMQN9wTRmw2w3XiAEg+JO6BiDKCyYM2Ku8ADcACH/ylWf4BqBqO+iIqu2gDUDCZxuALKyZNOC/CmumDEDAZxmArmqaMmC3qqYJA1DwJ3QMQJWUTRiwV0kZbQAS/sTLTAOQ9Xx0KSKqno8uRSDhswxAN1Oono+K7dujkc0UKqChDNgqXoTCv8EyANzJomYKKh583h/ZyaJmCsqAex+2Q+FrGYBsI1IzJW6UfxhmtxGpmRIX/vpXH8Dh33iJaYCJHi41U6ier9uSpLTDefKf7uFSM4XSkW5LktKOiSef4LMMkAZ6whj86ywDBL4x+GwDBL4Z+NdfZBgg8M3Bv8YyQOAbg69lgMDHw2cbIPDNwL/2AsMAgW8O/lWWAYbg257VvF/oU1s3R5W/o3Hx29lWjyZH1fInfUbgsw1Aw7c9q7nx/XDs0sfad8Nw+CwDTDz5Nmc16cmHjcB83AeFf+X5VqYBwJxve1aT0g4qKB0h4fMMAL9wbc9q6uR8zjsBCZ9tAPK0Y3tWEx1I+FeeYxiAPmrantU0YQAK/q9sA4DnfNuzmuhAwucZAL5k2Z7VNGIACD7LAPQN1/asJtwAIPxfntUxAFResD2racIAFHy+AcDaju1ZTXQg4fMMABfWbM9qGjEABJ9lALqqaXtWE24AEP7PpzUMQJWUbc9qogMJn20Asp5ve1YTXYpAwmcZEHw/H9ZMsT2rSQU0VDycGIXCv3y61ecYUEF2smzPalIzBRULH/Uh4avLp1orHANm0W1E27Oa1EyJG6vffoaGT4r+WEewtgPew7U9q0nNFEpHui1JSjsGnvxQ0Z+rCXamSAMdD1+Nn2otcAzwBL4R+Gq8rcXjGJAW+Ebgk3hf0A22BQl8LHz+h7yDVU0CHwdfjbW15HUMSAWrmgQ+Br4/1tait3ss2JMl8OPDJ+l9vDswIB3syRL48eD7Yydbmlv4RkvKBH4s+GrsZEu8RW/BkjKB3xz8eCtMKGhDXLCkTODrwafUg9muRxviBL4WfBJ2qx5tiBP4bPhmtunRhjiBv0/ww6ANccGSMoH/75xvdplnGLQhjpaUCfz6aQf2wtUJWlIW7Mk6ypcs+wudnzIhTXuyglVNR6m2U2j6hmsiaE8WrWqibUGHuaRMVU3twprtoG1BtLCGdqbQ2g7aHEHLC+j7+f8D+D5NL1ADnXq41EakTha7mSIhISEhIcGMvwGZlltaGVuhWAAAAABJRU5ErkJggg==","settings":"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"};

  var SEEDS = ['https://xchina01.com', 'https://xchina001.ink', 'https://xchina.co'];
  var RELEASE_PAGE = 'https://xiaohuangshu.me';

  var KEY_BASE = 'xc_v1_modern_base';
  var KEY_FAV = 'xc_favorites_v1';
  var KEY_MODEL_FAV = 'xc_model_favorites_v1';
  var KEY_HIS = 'xc_history_v1';
  var KEY_SEA = 'xc_search_history_v1';
  var KEY_COL = 'xc_card_layout_v1';
  var KEY_READ = 'xc_read_progress_v1';
  var CACHE_M3U8 = DIR + '/cache_play.m3u8';

  var HOME_TABS = [
    { id:'video',   name:'精选视频', path:'/videos',   type:'video' },
    { id:'new',     name:'最新影片', path:'/videos/new', type:'video' },
    { id:'photo',   name:'高清套图', path:'/photos',   type:'photo' },
    { id:'amateur', name:'业余自拍', path:'/amateurs', type:'amateur' },
    { id:'fiction', name:'热门小说', path:'/fictions', type:'fiction' },
    { id:'model',   name:'人气模特', path:'/models',   type:'model' }
  ];

  var AD_RE = /(?:VPN|下载|APP|论坛|加速|推广|广告|一键|脱衣|换脸|楼凤|约炮|兼职|博彩|棋牌|官方群|妻社|催情|迷药|春宵AI|黄果剧场)/i;

  /* Materialize real 96x96 PNG icons to hiker://files/tiankong/小黄书/icons/<name>.png (100% Glide compatible) */
  var _iconCache = {};
  function localIcon(name){
    name = String(name || 'logo');
    if(_iconCache[name]) return _iconCache[name];
    var b64 = ICON_B64[name] || ICON_B64.logo;
    var hikerPath = DIR + '/icons/' + name + '.png';
    try{
      if(typeof getPath === 'function' && typeof java !== 'undefined' && typeof android !== 'undefined'){
        var realPath = String(getPath(hikerPath) || '').replace(/^file:\/\//i, '');
        if(realPath){
          var f = new java.io.File(realPath);
          if(!f.exists() || Number(f.length()) < 100){
            var parent = f.getParentFile();
            if(parent && !parent.exists()) parent.mkdirs();
            var bytes = android.util.Base64.decode(b64, 0);
            var fos = new java.io.FileOutputStream(f);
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
      .replace(/&#39;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/\uFFFD/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    return (s==='null'||s==='undefined') ? '' : s;
  }

  function origin(u){
    var m = String(u||'').match(/^(https?:\/\/[^\/?#]+)/i);
    return m ? m[1] : '';
  }

  function mainBase(){
    var b = String(getItem(KEY_BASE, SEEDS[0]) || SEEDS[0]).replace(/\/+$/, '');
    return /^https?:\/\//i.test(b) ? b : SEEDS[0];
  }

  function abs(u, base){
    u = String(u||'').trim().replace(/\\\//g,'/').replace(/&amp;/gi,'&');
    if(!u || /^(?:javascript:|data:|blob:|about:|#)/i.test(u)) return '';
    if(/^https?:\/\//i.test(u)) return u;
    if(/^\/\//.test(u)) return 'https:' + u;
    base = origin(base) || mainBase();
    if(u.charAt(0)==='/') return base + u;
    return base + '/' + u.replace(/^\.\//, '');
  }

  /* img.xchina01.com requires Accept: image/* (403 without it); r2 & upload work plain */
  function imgUrl(u){
    u = String(u || '').trim();
    if(!u || u.indexOf('@headers=') >= 0 || u.indexOf('file://') === 0 || u.indexOf('data:') === 0) return u;
    if(/\/\/img\d*\.xchina01\.com\//i.test(u)){
      return u + '@headers=' + JSON.stringify({
        'Accept': 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
        'Referer': mainBase() + '/'
      });
    }
    return u;
  }

  /* Fast-start HLS resolver: resolves master.m3u8 -> index.m3u8 -> local cache_play.m3u8 via warm OkHttp pool */
  function resolveVideoPlay(hlsUrl, base){
    hlsUrl = String(hlsUrl || '').trim();
    base = origin(base || hlsUrl) || mainBase();
    if(!hlsUrl) return 'toast://未找到视频流地址';
    var fallback = hlsUrl + ';{Referer@' + base + '/}#isVideo=true#';
    try{
      var h = { 'User-Agent': UA, 'Referer': base + '/', 'Accept': '*/*' };
      var m1 = String(fetch(hlsUrl, { headers: h, timeout: 8000 }) || '');
      if(m1.indexOf('#EXTM3U') < 0) return fallback;
      var mediaUrl = hlsUrl, mediaText = m1;
      if(m1.indexOf('#EXT-X-STREAM-INF') >= 0){
        var lines1 = m1.split(/\r?\n/), childRel = '';
        for(var i=0;i<lines1.length;i++){
          var ln = lines1[i].trim();
          if(ln && ln.charAt(0) !== '#'){ childRel = ln; break; }
        }
        if(childRel){
          var dirBase = hlsUrl.replace(/\/[^\/?#]+(?:[?#].*)?$/, '/');
          mediaUrl = /^https?:\/\//i.test(childRel) ? childRel : (childRel.charAt(0)==='/' ? (origin(hlsUrl) + childRel) : (dirBase + childRel));
          var m2 = String(fetch(mediaUrl, { headers: h, timeout: 8000 }) || '');
          if(m2.indexOf('#EXTM3U') >= 0) mediaText = m2;
          else return mediaUrl + ';{Referer@' + base + '/}#isVideo=true#';
        }
      }
      var mediaOrigin = origin(mediaUrl) || base;
      var mediaDir = mediaUrl.replace(/\/[^\/?#]+(?:[?#].*)?$/, '/');
      var lines = mediaText.split(/\r?\n/), out = [];
      for(var j=0;j<lines.length;j++){
        var s = lines[j].trim();
        if(!s){ out.push(''); continue; }
        if(s.indexOf('#EXT-X-KEY') === 0){
          s = s.replace(/URI="([^"]+)"/i, function(_, ku){
            if(/^https?:\/\//i.test(ku)) return 'URI="' + ku + '"';
            if(ku.charAt(0) === '/') return 'URI="' + mediaOrigin + ku + '"';
            return 'URI="' + mediaDir + ku + '"';
          });
          out.push(s);
        }else if(s.charAt(0) === '#'){
          out.push(s);
        }else if(/^https?:\/\//i.test(s)){
          out.push(s);
        }else if(s.charAt(0) === '/'){
          out.push(mediaOrigin + s);
        }else{
          out.push(mediaDir + s);
        }
      }
      var rewritten = out.join('\n');
      if(typeof writeFile === 'function' && typeof getPath === 'function' && rewritten.indexOf('#EXTINF') >= 0){
        writeFile(CACHE_M3U8, rewritten);
        var localPath = String(getPath(CACHE_M3U8) || '');
        if(localPath) return localPath + '#isVideo=true#';
      }
      return mediaUrl + ';{Referer@' + base + '/}#isVideo=true#';
    }catch(e){
      return fallback;
    }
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

  function curPage(){
    var p = Number(typeof MY_PAGE !== 'undefined' ? MY_PAGE : qp('p', '1'));
    return p > 0 ? p : 1;
  }

  function liveCookie(host){
    try{ return String(getCookie(host || mainBase()) || ''); }catch(e){ return ''; }
  }

  function reqHeaders(url){
    var host = origin(url) || mainBase();
    var h = {
      'User-Agent': UA,
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
      'Accept-Language': 'zh-CN,zh;q=0.9',
      'Referer': host + '/'
    };
    var ck = liveCookie(host);
    if(ck) h.Cookie = ck;
    return h;
  }

  function isCloudflare(html){
    var s = String(html || '');
    return s.length < 300 || s.indexOf('Just a moment') >= 0 || s.indexOf('Attention Required! | Cloudflare') >= 0 || s.indexOf('cf-browser-verification') >= 0 || s.indexOf('challenges.cloudflare.com') >= 0;
  }

  function webViewFetch(url){
    try{
      if(typeof fetchCodeByWebView === 'function'){
        return String(fetchCodeByWebView(url, {
          timeout: 18000,
          headers: reqHeaders(url),
          blockRules: ['.woff', '.woff2', '.ttf', '.ico']
        }) || '');
      }
    }catch(e){}
    return '';
  }

  function fetchHtml(pathOrUrl, timeout){
    var raw = String(pathOrUrl || '/');
    var rel = /^https?:\/\//i.test(raw) ? raw.replace(/^https?:\/\/[^\/]+/i, '') : (raw.charAt(0) === '/' ? raw : ('/' + raw));
    var candidates = [];
    if(/^https?:\/\//i.test(raw)) candidates.push(raw);
    for(var s=0;s<SEEDS.length;s++){
      var u = SEEDS[s] + rel;
      if(candidates.indexOf(u) < 0) candidates.push(u);
    }

    var lastHtml = '', firstUrl = candidates[0];
    for(var i=0;i<candidates.length;i++){
      var cu = candidates[i], h = '';
      try{ h = String(fetch(cu, { headers: reqHeaders(cu), timeout: timeout || 10000 }) || ''); }catch(e){ h = ''; }
      lastHtml = h;
      if(!isCloudflare(h) && h.length > 1000){
        setItem(KEY_BASE, origin(cu));
        return { html: h, url: cu, base: origin(cu), cf: false, ok: true };
      }
    }
    var wh = webViewFetch(firstUrl);
    if(wh && !isCloudflare(wh) && wh.length > 1000){
      return { html: wh, url: firstUrl, base: origin(firstUrl), cf: false, ok: true };
    }
    return { html: wh || lastHtml, url: firstUrl, base: origin(firstUrl), cf: isCloudflare(wh || lastHtml), ok: false };
  }

  /* Local Storage Helpers */
  function readList(key){ try{ var a = JSON.parse(getItem(key,'[]')||'[]'); return Array.isArray(a)?a:[]; }catch(e){ return []; } }
  function writeList(key, arr){ try{ setItem(key, JSON.stringify((arr||[]).slice(0, 120))); }catch(e){} }
  function getFavs(){ return readList(KEY_FAV); }
  function isFav(url){ var a = getFavs(); for(var i=0;i<a.length;i++) if(a[i]&&a[i].url===url) return true; return false; }
  function toggleFav(item){
    var a = getFavs(), out = [], found = false;
    for(var i=0;i<a.length;i++){
      if(a[i] && a[i].url === item.url){ found = true; continue; }
      out.push(a[i]);
    }
    if(!found) out.unshift({ url:item.url, type:item.type||'video', title:item.title, cover:item.cover||'', sub:item.sub||'', time:Date.now() });
    writeList(KEY_FAV, out);
    return !found;
  }
  function getModelFavs(){ return readList(KEY_MODEL_FAV); }
  function isModelFav(url){ var a = getModelFavs(); for(var i=0;i<a.length;i++) if(a[i]&&a[i].url===url) return true; return false; }
  function toggleModelFav(item){
    var a = getModelFavs(), out = [], found = false;
    for(var i=0;i<a.length;i++){
      if(a[i] && a[i].url === item.url){ found = true; continue; }
      out.push(a[i]);
    }
    if(!found) out.unshift({ url:item.url, name:item.name, cover:item.cover||'', time:Date.now() });
    writeList(KEY_MODEL_FAV, out);
    return !found;
  }
  function getHistory(){ return readList(KEY_HIS); }
  function addHistory(item){
    if(!item || !item.url) return;
    var a = getHistory(), out = [{ url:item.url, type:item.type||'video', title:item.title, cover:item.cover||'', sub:item.sub||'', time:Date.now() }];
    for(var i=0;i<a.length;i++) if(a[i] && a[i].url !== item.url) out.push(a[i]);
    writeList(KEY_HIS, out);
  }
  function searchHistory(){ return readList(KEY_SEA); }
  function saveSearch(kw){
    kw = clean(kw); if(!kw) return;
    var a = searchHistory(), out = [kw];
    for(var i=0;i<a.length;i++) if(a[i] && a[i] !== kw) out.push(a[i]);
    writeList(KEY_SEA, out.slice(0, 20));
  }
  function clearLocal(kind){
    if(kind==='fav') writeList(KEY_FAV, []);
    else if(kind==='model') writeList(KEY_MODEL_FAV, []);
    else if(kind==='history') writeList(KEY_HIS, []);
    else if(kind==='search') writeList(KEY_SEA, []);
  }
  function getReadProgress(bookUrl){
    try{ var m = JSON.parse(getItem(KEY_READ, '{}') || '{}'); return (m && m[bookUrl]) || null; }catch(e){ return null; }
  }
  function saveReadProgress(bookUrl, chUrl, chTitle, chNo){
    if(!bookUrl || !chUrl) return;
    try{
      var m = JSON.parse(getItem(KEY_READ, '{}') || '{}');
      if(!m || typeof m !== 'object') m = {};
      m[bookUrl] = { url: chUrl, title: chTitle || '', chNo: Number(chNo || 1), time: Date.now() };
      var keys = Object.keys(m);
      if(keys.length > 80){
        keys.sort(function(a,b){ return (m[b].time||0) - (m[a].time||0); });
        var nm = {};
        for(var i=0;i<60;i++) nm[keys[i]] = m[keys[i]];
        m = nm;
      }
      setItem(KEY_READ, JSON.stringify(m));
    }catch(e){}
  }
  function cardCol(){ return getItem(KEY_COL, 'movie_2') === 'movie_3' ? 'movie_3' : 'movie_2'; }

  /* Modern xchina01.com Parsers */
  function parseCards(html, base, typeFilter){
    var out = [], seen = {};
    var re = /<a\b[^>]*href="(\/(video|photo|amateur|fiction|model)\/([a-z0-9_-]+))"[^>]*>([\s\S]*?)<\/a>/gi, m;
    while((m = re.exec(String(html || ''))) !== null){
      var rel = m[1], kind = m[2].toLowerCase(), body = m[4];
      if(typeFilter && typeFilter !== 'all' && kind !== typeFilter) continue;
      var url = abs(rel, base);
      if(!url || seen[url]) continue;

      var imgM = body.match(/<img\b[^>]*\bsrc="([^"]+)"/i);
      var cover = imgM ? abs(imgM[1], base) : '';
      var altM = body.match(/\balt="([^"]+)"/i);
      var title = clean(altM ? altM[1] : '');
      if(!title){
        var spM = body.match(/class="[^"]*(?:truncate|line-clamp|font-medium)[^"]*"[^>]*>([\s\S]*?)<\/span>/i);
        title = clean(spM ? spM[1] : body);
      }
      if(!title || title.length < 2) continue;

      var pills = [], pRe = /class="[^"]*(?:cover-pill|text-subtle)[^"]*"[^>]*>([\s\S]*?)<\/span>/gi, pm;
      while((pm = pRe.exec(body)) !== null){
        var pt = clean(pm[1]);
        if(pt && pt !== title && pills.indexOf(pt) < 0) pills.push(pt);
        if(pills.length >= 3) break;
      }

      seen[url] = true;
      out.push({ url: url, type: kind, title: title, cover: cover, sub: pills.join(' · ') });
    }
    return out;
  }

  function parseCategories(html, base){
    var videos = [], photos = [], seen = {};
    var re = /<a\b[^>]*href="(\/(video-series|photo-series)\/([^"]+))"[^>]*>([\s\S]*?)<\/a>/gi, m;
    while((m = re.exec(String(html || ''))) !== null){
      var rel = m[1], kind = m[2], body = m[4];
      if(seen[rel]) continue;
      var spans = [...body.matchAll(/<span[^>]*>([\s\S]*?)<\/span>/gi)].map(function(x){ return clean(x[1]); }).filter(Boolean);
      var name = '', count = '';
      for(var i=0;i<spans.length;i++){
        if(/^\d[\d,]*$/.test(spans[i])) count = spans[i];
        else if(!name && spans[i].length <= 20) name = spans[i];
      }
      if(!name) name = clean(body);
      if(!name || AD_RE.test(name)) continue;
      seen[rel] = true;
      var entry = { name: name, count: count, path: rel, type: kind === 'video-series' ? 'video' : 'photo' };
      if(kind === 'video-series') videos.push(entry);
      else photos.push(entry);
    }
    return { videos: videos, photos: photos };
  }

  function parseVideoDetail(html, pageUrl, base){
    html = String(html || '');
    var titleM = html.match(/data-title="([^"]+)"/i) || html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    var title = clean(titleM ? titleM[1] : '视频详情');
    var posterM = html.match(/data-poster="([^"]+)"/i) || html.match(/property="og:image"[^>]+content="([^"]+)"/i);
    var cover = posterM ? abs(posterM[1], base) : '';

    // Exact HLS stream from data-src="/hls/<id>/master.m3u8"
    var hlsM = html.match(/data-src="([^"]+\.m3u8[^"]*)"/i) || html.match(/["'](https?:\/\/[^"'\s<>]+\.m3u8[^"'\s<>]*)["']/i);
    var hlsUrl = hlsM ? abs(hlsM[1], base) : '';

    var models = [], mSeen = {};
    var mRe = /<a\b[^>]*href="(\/model\/[a-z0-9_-]+)"[^>]*>([\s\S]*?)<\/a>/gi, mm;
    while((mm = mRe.exec(html)) !== null){
      var mu = abs(mm[1], base), mn = clean((mm[2].match(/alt="([^"]+)"/i)||[])[1] || mm[2]);
      if(mu && mn && mn.length <= 24 && !mSeen[mu]){ mSeen[mu] = true; models.push({ name: mn, url: mu }); }
    }

    var series = [], sSeen = {};
    var sRe = /<a\b[^>]*href="(\/video-series\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, sm;
    while((sm = sRe.exec(html)) !== null){
      var su = sm[1], sn = clean(sm[2]);
      if(sn && sn.length <= 16 && !AD_RE.test(sn) && !sSeen[su]){ sSeen[su] = true; series.push({ name: sn, path: su }); if(series.length >= 6) break; }
    }

    var related = parseCards(html, base, 'video').filter(function(r){ return r.url !== pageUrl; }).slice(0, 12);
    return { title: title, cover: cover, hlsUrl: hlsUrl, models: models, series: series, related: related };
  }

  function parseGalleryDetail(html, pageUrl, base, kind){
    html = String(html || '');
    var titleM = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    var title = clean((titleM ? titleM[1] : '图集详情').replace(/\s*[-|–]\s*小黄书.*$/i, ''));
    // Strictly match ONLY real xchina01 photo/amateur image hosts (supports /photos/, /photos2/, /amateurs/, etc. — ZERO ad banners or video-posters!)
    var idM = String(pageUrl || '').match(/\/(?:photo|amateur)\/([a-z0-9_-]+)/i);
    var curId = idM ? idM[1] : '';
    var ownImages = [], allImages = [], seen = {};
    var re = /https?:\/\/(?:img\d*|r2|upload)\.xchina01\.com\/(?:photos\d*|amateurs\d*)\/[^"'\s<>]+\.(?:webp|jpe?g|png)/gi, m;
    while((m = re.exec(html)) !== null){
      var u = m[0];
      if(u.indexOf('/video-posters/') >= 0) continue;
      if(!seen[u]){
        seen[u] = true;
        allImages.push(u);
        if(curId && u.indexOf('/' + curId + '/') >= 0) ownImages.push(u);
      }
    }
    var images = ownImages.length ? ownImages : allImages;
    var inlineVideos = [], vSeen = {};
    var ivM = html.match(/data-inline-videos="([^"]+)"/i);
    if(ivM){
      try{
        var arr = JSON.parse(ivM[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&'));
        if(Array.isArray(arr)){
          for(var i=0;i<arr.length;i++){
            var v = arr[i];
            if(v && v.src && !vSeen[v.src]){
              vSeen[v.src] = true;
              inlineVideos.push({ src: abs(v.src, base), poster: v.poster ? abs(v.poster, base) : '' });
            }
          }
        }
      }catch(e){}
    }
    var hlsM = html.match(/data-src="([^"]+\.m3u8[^"]*)"/i);
    return { title: title, images: images, inlineVideos: inlineVideos, hlsUrl: hlsM ? abs(hlsM[1], base) : '' };
  }

  function parseFictionBook(html, pageUrl, base){
    html = String(html || '');
    var titleM = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    var title = clean((titleM ? titleM[1] : '小说详情').replace(/\s*[-|–]\s*小黄书.*$/i, ''));
    var covM = html.match(/https?:\/\/upload\.xchina01\.com\/fiction\/[^"'\s<>]+\.(?:jpe?g|webp|png)/i);
    var cover = covM ? covM[0] : '';
    var meta = [], dlRe = /<dt[^>]*>([\s\S]*?)<\/dt>\s*<dd[^>]*>([\s\S]*?)<\/dd>/gi, dm;
    while((dm = dlRe.exec(html)) !== null){
      var k = clean(dm[1]), v = clean(dm[2]);
      if(k && v) meta.push(k + '：' + v);
    }
    var intro = '';
    var pRe = /<p\b[^>]*>([\s\S]*?)<\/p>/gi, pm;
    while((pm = pRe.exec(html)) !== null){
      var pt = clean(pm[1]);
      if(pt && pt.length >= 16 && !AD_RE.test(pt)){ intro = pt; break; }
    }
    var chapters = [], chMap = {};
    var chRe = /<a\b[^>]*href="(\/fiction\/[a-z0-9_-]+\/(\d+))"[^>]*>([\s\S]*?)<\/a>/gi, cm;
    while((cm = chRe.exec(html)) !== null){
      var rel = cm[1], num = Number(cm[2]), txt = clean(cm[3]);
      if(!txt || txt === '开始阅读' || txt === '继续阅读') continue;
      var fullUrl = abs(rel, base);
      if(!chMap[fullUrl]){
        chMap[fullUrl] = true;
        chapters.push({ no: num, title: txt, url: fullUrl });
      }
    }
    chapters.sort(function(a,b){ return a.no - b.no; });
    return { title: title, cover: cover, meta: meta, intro: intro, chapters: chapters };
  }

  function parseFictionChapter(html, pageUrl, base){
    html = String(html || '');
    var titleM = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    var title = clean((titleM ? titleM[1] : '章节阅读').replace(/\s*[-|–]\s*小黄书.*$/i, ''));
    var audioM = html.match(/<audio[^>]+src="([^"]+)"/i) || html.match(/https?:\/\/upload\.xchina01\.com\/mp3\/[^"'\s<>]+\.mp3/i);
    var audio = audioM ? abs(audioM[1] || audioM[0], base) : '';

    var artM = html.match(/<article[^>]*data-reader[^>]*>([\s\S]*?)<\/article>/i);
    var scope = artM ? artM[1] : html;
    var paras = [], pRe = /<p\b[^>]*>([\s\S]*?)<\/p>/gi, pm;
    while((pm = pRe.exec(scope)) !== null){
      var t = clean(pm[1]);
      if(!t || AD_RE.test(t)) continue;
      // Strip leading audio banner prefix if glued into the first <p>
      t = t.replace(/^有声\s*/,'').replace(/🎧\s*本章节有语音版[^。\n]*播放\s*/g, '').trim();
      if(title && t.indexOf(title) === 0) t = t.slice(title.length).trim();
      if(t && t.length >= 2) paras.push(t);
    }

    var prevM = html.match(/<a[^>]+href="(\/fiction\/[a-z0-9_-]+\/\d+)"[^>]*rel="prev"|<a[^>]+rel="prev"[^>]+href="(\/fiction\/[a-z0-9_-]+\/\d+)"/i);
    var nextM = html.match(/<a[^>]+href="(\/fiction\/[a-z0-9_-]+\/\d+)"[^>]*rel="next"|<a[^>]+rel="next"[^>]+href="(\/fiction\/[a-z0-9_-]+\/\d+)"/i);
    var prevUrl = prevM ? abs(prevM[1] || prevM[2], base) : '';
    var nextUrl = nextM ? abs(nextM[1] || nextM[2], base) : '';

    var bm = String(pageUrl || '').match(/^(https?:\/\/[^\/]+\/fiction\/[a-z0-9_-]+)\/(\d+)/i);
    var bookUrl = bm ? bm[1] : '';
    var chNo = bm ? Number(bm[2]) : 1;
    var interstitial = html.indexOf('点这里继续看你要的页面') >= 0 && paras.length < 2;

    return { title: title, audio: audio, paragraphs: paras, prevUrl: prevUrl, nextUrl: nextUrl, bookUrl: bookUrl, chNo: chNo, interstitial: interstitial };
  }

  function parseFictionDetail(html, pageUrl, base){
    if(/\/fiction\/[a-z0-9_-]+\/\d+/i.test(String(pageUrl || ''))){
      return parseFictionChapter(html, pageUrl, base);
    }
    var b = parseFictionBook(html, pageUrl, base);
    return { title: b.title, cover: b.cover, meta: b.meta, intro: b.intro, chapters: b.chapters, paragraphs: b.intro ? [b.intro] : [] };
  }

  function parseModelDetail(html, pageUrl, base){
    html = String(html || '');
    var nameM = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    var name = clean((nameM ? nameM[1] : '模特主页').replace(/\s*[-|–]\s*小黄书.*$/i, ''));
    var avM = html.match(/https?:\/\/upload\.xchina01\.com\/model\/[^"'\s<>]+\.(?:jpe?g|webp|png)/i);
    var videos = parseCards(html, base, 'video');
    var photos = parseCards(html, base, 'photo');
    return { name: name, avatar: avM ? avM[0] : '', videos: videos, photos: photos };
  }

  /* UI Helpers */
  function pageUrl(path, paged){
    return 'hiker://page/' + path + '?rule=&simple=true' + (paged ? '&p=fypage' : '');
  }
  function pagedUrl(basePath, pg){
    pg = Number(pg || 1);
    if(pg <= 1) return basePath;
    return basePath + (basePath.indexOf('?') >= 0 ? '&' : '?') + 'page=' + pg;
  }
  function section(title, sub){
    return {
      title: '‘‘’’<b><font color="#D97706">▍</font> ' + title + '</b>',
      desc: sub ? ('‘‘’’<small><font color="#64748B">' + sub + '</font></small>') : '',
      col_type: 'text_1',
      url: 'hiker://empty',
      extra: { lineVisible: false }
    };
  }
  function chip(label, active, url, col){
    return {
      title: active ? ('‘‘’’<b><font color="#D97706">' + label + '</font></b>') : label,
      col_type: col || 'scroll_button',
      url: url,
      extra: { backgroundColor: active ? '#FEF3C7' : '', lineVisible: false }
    };
  }
  function cfPromptCard(targetUrl){
    return [
      {
        title: '当前详情页触发了官网人机验证',
        desc: '点击下方按钮在内置浏览器完成一次验证，返回下拉刷新即可恢复。',
        col_type: 'long_text',
        url: 'hiker://empty',
        extra: { lineVisible: false }
      },
      {
        title: '‘‘’’<b><font color="#D97706">🌐 打开官网完成验证 →</font></b>',
        col_type: 'text_center_1',
        url: 'web://' + (targetUrl || (mainBase() + '/')),
        extra: { lineVisible: false }
      }
    ];
  }
  function emptyCard(title, desc){
    return { title:title, desc:desc||'', col_type:'long_text', url:'hiker://empty', extra:{ lineVisible:false } };
  }
  function searchBox(isHome){
    return {
      title: '搜索',
      desc: '搜索视频、套图、自拍、小说、模特',
      col_type: 'input',
      url: isHome
        ? "(function(){var w=String(input||'').trim();if(!w)return 'toast://请输入关键词';putMyVar('xc_search_kw',w);return 'hiker://page/xcSearch?rule=&simple=true&p=fypage&kw='+encodeURIComponent(w);})()"
        : "(function(){var w=String(input||'').trim();putMyVar('xc_search_kw',w);if(w)$.require('xchina').saveSearch(w);refreshPage(false);return 'hiker://empty';})()",
      extra: { defaultValue: isHome ? '' : qp('kw', getMyVar('xc_search_kw','')), titleVisible: true, onChange: $.toString(function(){}) }
    };
  }
  function itemCard(it, col){
    var targetPage = it.type === 'model' ? 'xcModel' : (it.type === 'fiction' ? 'xcFiction' : ((it.type === 'photo' || it.type === 'amateur') ? 'xcGallery' : 'xcVideo'));
    var pic = it.cover ? imgUrl(it.cover) : localIcon(it.type === 'fiction' ? 'fiction' : 'logo');
    var cardColType = it.type === 'fiction'
      ? (it.cover ? 'movie_1_left_pic' : 'text_1')
      : (col || (it.type === 'photo' || it.type === 'amateur' || it.type === 'model' ? 'movie_3' : cardCol()));
    return {
      title: it.title,
      desc: it.sub || '',
      pic_url: pic,
      img: pic,
      col_type: cardColType,
      url: pageUrl(targetPage),
      extra: { xc_url: it.url, xc_type: it.type, xc_title: it.title, xc_cover: it.cover || '', pageTitle: it.title }
    };
  }

  /* Pages */
  function home(){
    var d = [], pg = curPage();
    var tab = String(getMyVar('xc_home_tab', 'video') || 'video');
    setPageTitle('小黄书');
    if(pg === 1){
      d.push(searchBox(true));
      d.push({ title:'分类', pic_url:localIcon('category'), col_type:'icon_5', url:pageUrl('xcCategories'), extra:{lineVisible:false} });
      d.push({ title:'套图', pic_url:localIcon('photo'),    col_type:'icon_5', url:pageUrl('xcList', true), extra:{xc_path:'/photos', xc_type:'photo', xc_title:'高清套图', lineVisible:false} });
      d.push({ title:'热榜', pic_url:localIcon('trend'),    col_type:'icon_5', url:pageUrl('xcList', true), extra:{xc_path:'/trend',  xc_type:'all',   xc_title:'热门趋势', lineVisible:false} });
      d.push({ title:'小说', pic_url:localIcon('fiction'),  col_type:'icon_5', url:pageUrl('xcList', true), extra:{xc_path:'/fictions', xc_type:'fiction', xc_title:'热门小说', lineVisible:false} });
      d.push({ title:'我的', pic_url:localIcon('model'),    col_type:'icon_5', url:pageUrl('xcMine'),       extra:{lineVisible:false} });
      for(var i=0;i<HOME_TABS.length;i++){
        var t = HOME_TABS[i];
        d.push(chip(t.name, tab===t.id, $('#noLoading#').lazyRule(function(v){ putMyVar('xc_home_tab', v); refreshPage(false); return 'hiker://empty'; }, t.id), 'scroll_button'));
      }
    }
    var cur = HOME_TABS[0];
    for(var ti=0;ti<HOME_TABS.length;ti++) if(HOME_TABS[ti].id===tab){ cur = HOME_TABS[ti]; break; }
    var res = fetchHtml(pagedUrl(cur.path, pg));
    if(res.cf){
      if(pg === 1){ var cf = cfPromptCard(res.url); for(var ci=0;ci<cf.length;ci++) d.push(cf[ci]); }
      setResult(d); return;
    }
    var items = parseCards(res.html, res.base, cur.type);
    if(pg === 1) d.push(section(cur.name, '共 ' + items.length + ' 项 · 下拉翻页'));
    for(var k=0;k<items.length;k++) d.push(itemCard(items[k]));
    if(!items.length && pg === 1) d.push(emptyCard('暂未解析到列表内容', '请尝试下拉刷新或在「我的 → 设置」中切换站点'));
    setResult(d);
  }

  function categories(){
    var d = [], tab = String(getMyVar('xc_cat_tab', 'video') || 'video');
    setPageTitle('小黄书 · 全部分类');
    d.push(chip('视频分类', tab==='video', $('#noLoading#').lazyRule(function(){ putMyVar('xc_cat_tab','video'); refreshPage(false); return 'hiker://empty'; }), 'text_2'));
    d.push(chip('套图分类', tab==='photo', $('#noLoading#').lazyRule(function(){ putMyVar('xc_cat_tab','photo'); refreshPage(false); return 'hiker://empty'; }), 'text_2'));
    var res = fetchHtml('/categories');
    if(res.cf){ var cf = cfPromptCard(res.url); for(var ci=0;ci<cf.length;ci++) d.push(cf[ci]); setResult(d); return; }
    var parsed = parseCategories(res.html, res.base);
    var list = tab === 'photo' ? parsed.photos : parsed.videos;
    d.push(section(tab === 'photo' ? '全部套图系列' : '全部视频系列', '实时同步共 ' + list.length + ' 个官方分类'));
    for(var i=0;i<list.length;i++){
      var it = list[i];
      d.push({
        title: it.name + (it.count ? (' (' + it.count + ')') : ''),
        col_type: 'flex_button',
        url: pageUrl('xcList', true),
        extra: { xc_path: it.path, xc_type: it.type, xc_title: it.name, pageTitle: it.name }
      });
    }
    setResult(d);
  }

  function listing(){
    var d = [], pg = curPage();
    var p = qp('xc_path', '/videos'), tp = qp('xc_type', 'all'), title = qp('xc_title', '列表浏览');
    setPageTitle('小黄书 · ' + title);
    var res = fetchHtml(pagedUrl(p, pg));
    if(res.cf){
      if(pg === 1){ var cf = cfPromptCard(res.url); for(var ci=0;ci<cf.length;ci++) d.push(cf[ci]); }
      setResult(d); return;
    }
    var items = parseCards(res.html, res.base, tp);
    if(pg === 1) d.push(section(title, '第 1 页 · ' + items.length + ' 项'));
    for(var i=0;i<items.length;i++) d.push(itemCard(items[i]));
    if(!items.length && pg === 1) d.push(emptyCard('暂无更多内容'));
    setResult(d);
  }

  function search(){
    var d = [], pg = curPage();
    var q = clean(qp('kw', getMyVar('xc_search_kw', '')));
    if(q) putMyVar('xc_search_kw', q);
    setPageTitle(q ? ('搜索 · ' + q) : '小黄书 · 搜索');
    if(pg === 1) d.push(searchBox(false));
    if(!q){
      if(pg === 1){
        var hs = searchHistory();
        if(hs.length){
          d.push({
            title: '‘‘’’<b><font color="#D97706">▍</font> 最近搜索</b>',
            desc: '点击清空',
            col_type: 'text_1',
            url: $('#noLoading#').lazyRule(function(){ $.require('xchina').clearLocal('search'); refreshPage(false); return 'toast://搜索历史已清空'; }),
            extra: { lineVisible: false }
          });
          for(var i=0;i<hs.length;i++){
            d.push(chip(hs[i], false, $('#noLoading#').lazyRule(function(w){ putMyVar('xc_search_kw', w); refreshPage(false); return 'hiker://empty'; }, hs[i]), 'flex_button'));
          }
        }
        var hots = ['麻豆', '蜜桃', '糖心', '秀人', '阿朱', '探花', '校园', '白虎'];
        d.push(section('热门搜索词', '点击直达搜索结果'));
        for(var hi=0;hi<hots.length;hi++){
          d.push(chip(hots[hi], false, $('#noLoading#').lazyRule(function(w){ putMyVar('xc_search_kw', w); refreshPage(false); return 'hiker://empty'; }, hots[hi]), 'flex_button'));
        }
      }
      setResult(d); return;
    }
    if(pg === 1) saveSearch(q);
    var res = fetchHtml(pagedUrl('/search?q=' + encodeURIComponent(q), pg));
    if(res.cf){
      if(pg === 1){ var cf = cfPromptCard(res.url); for(var ci=0;ci<cf.length;ci++) d.push(cf[ci]); }
      setResult(d); return;
    }
    var items = parseCards(res.html, res.base, 'all');
    if(pg === 1) d.push(section('搜索结果', '找到 ' + items.length + ' 项'));
    for(var k=0;k<items.length;k++) d.push(itemCard(items[k]));
    if(!items.length && pg === 1) d.push(emptyCard('未找到相关结果', '试试更短的关键词'));
    setResult(d);
  }

  function videoDetail(){
    var d = [], url = qp('xc_url', ''), hintTitle = qp('xc_title', '视频详情'), hintCover = qp('xc_cover', '');
    if(!url){ setPageTitle(hintTitle); setResult([emptyCard('视频地址无效')]); return; }
    var res = fetchHtml(url);
    if(res.cf){ setPageTitle(hintTitle); setResult(cfPromptCard(res.url)); return; }
    var x = parseVideoDetail(res.html, res.url, res.base);
    var cov = x.cover || hintCover;
    addHistory({ url:res.url, type:'video', title:x.title, cover:cov });
    setPageTitle(x.title);

    var pic = cov || localIcon('video');
    var fav = isFav(res.url);
    d.push({
      title: x.title,
      desc: x.hlsUrl ? '720P 高清 HLS 直连就绪' : '支持网页嗅探播放',
      pic_url: pic,
      img: pic,
      url: pic,
      col_type: 'movie_1_vertical_pic_blur',
      extra: { gradient: true, lineVisible: false }
    });

    var playTarget = x.hlsUrl
      ? $().lazyRule(function(u, b){ return $.require('xchina').resolveVideoPlay(u, b); }, x.hlsUrl, res.base)
      : ('video://' + res.url);
    d.push({
      title: '‘‘’’<b><font color="#D97706">' + (x.hlsUrl ? '▶ 极速播放高清正片' : '▶ 网页嗅探播放') + '</font></b>',
      col_type: 'text_center_1',
      url: playTarget,
      extra: { lineVisible: false }
    });

    d.push({
      title: fav ? '★ 已收藏' : '☆ 收藏',
      col_type: 'text_3',
      url: $('#noLoading#').lazyRule(function(obj){
        var on = $.require('xchina').toggleFav(obj);
        refreshPage(false);
        return 'toast://' + (on ? '已收藏' : '已取消收藏');
      }, { url:res.url, type:'video', title:x.title, cover:cov })
    });
    d.push({ title:'📺 网页嗅探', col_type:'text_3', url:'video://' + res.url });
    d.push({ title:'🌐 原网页', col_type:'text_3', url:'web://' + res.url });

    if(x.models.length){
      d.push(section('出演模特 / 女优', '点击查看个人主页与作品'));
      for(var mi=0;mi<x.models.length;mi++){
        d.push({
          title: '👤 ' + x.models[mi].name,
          col_type: 'scroll_button',
          url: pageUrl('xcModel'),
          extra: { xc_url: x.models[mi].url, xc_title: x.models[mi].name, pageTitle: x.models[mi].name }
        });
      }
    }

    if(x.series.length){
      for(var si=0;si<x.series.length;si++){
        d.push({
          title: '#' + x.series[si].name,
          col_type: 'scroll_button',
          url: pageUrl('xcList', true),
          extra: { xc_path: x.series[si].path, xc_type: 'video', xc_title: x.series[si].name, pageTitle: x.series[si].name }
        });
      }
    }

    if(x.related.length){
      d.push(section('相关推荐', ''));
      for(var ri=0;ri<x.related.length;ri++) d.push(itemCard(x.related[ri]));
    }
    setResult(d);
  }

  function galleryDetail(){
    var d = [], url = qp('xc_url', ''), tp = qp('xc_type', 'photo'), hintTitle = qp('xc_title', '图集详情'), hintCover = qp('xc_cover', '');
    if(!url){ setPageTitle(hintTitle); setResult([emptyCard('图集地址无效')]); return; }
    var res = fetchHtml(url);
    if(res.cf){ setPageTitle(hintTitle); setResult(cfPromptCard(res.url)); return; }
    var x = parseGalleryDetail(res.html, res.url, res.base, tp);
    var cov = hintCover || x.images[0] || '';
    addHistory({ url:res.url, type:tp, title:x.title, cover:cov });
    setPageTitle(x.title);

    var fav = isFav(res.url);
    var subParts = ['共 ' + x.images.length + ' 张实拍原图'];
    if(x.inlineVideos.length) subParts.push(x.inlineVideos.length + ' 段短视频');
    d.push(section(x.title, subParts.join(' · ') + '（已净化广告）'));
    d.push({
      title: fav ? '★ 已收藏' : '☆ 收藏图集',
      col_type: 'text_2',
      url: $('#noLoading#').lazyRule(function(obj){
        var on = $.require('xchina').toggleFav(obj);
        refreshPage(false);
        return 'toast://' + (on ? '已收藏' : '已取消收藏');
      }, { url:res.url, type:tp, title:x.title, cover:cov })
    });
    d.push({ title:'🌐 原网页', col_type:'text_2', url:'web://' + res.url });

    if(x.hlsUrl){
      d.push({
        title: '‘‘’’<b><font color="#D97706">▶ 播放套图附带视频</font></b>',
        col_type: 'text_center_1',
        url: $().lazyRule(function(u, b){ return $.require('xchina').resolveVideoPlay(u, b); }, x.hlsUrl, res.base),
        extra: { lineVisible: false }
      });
    }

    if(x.inlineVideos.length){
      d.push(section('配套短视频', '共 ' + x.inlineVideos.length + ' 段 · 点击直接播放'));
      for(var vi=0;vi<x.inlineVideos.length;vi++){
        var iv = x.inlineVideos[vi];
        var vPic = iv.poster ? imgUrl(iv.poster) : localIcon('video');
        d.push({
          title: '短视频 #' + (vi + 1),
          desc: 'MP4 高清',
          pic_url: vPic,
          img: vPic,
          col_type: 'movie_3',
          url: iv.src + ';{Accept@image/webp,image/*&&Referer@' + res.base + '/}#isVideo=true#'
        });
      }
    }

    if(x.images.length){
      var signedImgs = x.images.map(imgUrl);
      var gal = 'pics://' + signedImgs.join('&&');
      d.push({
        title: '‘‘’’<b><font color="#D97706">▶ 全屏连看图集（' + x.images.length + ' 张）→</font></b>',
        col_type: 'text_center_1',
        url: gal,
        extra: { lineVisible: false }
      });
      for(var pi=0;pi<signedImgs.length;pi++){
        d.push({ title:'', pic_url:signedImgs[pi], img:signedImgs[pi], col_type:'pic_1_full', url:gal, extra:{lineVisible:false} });
      }
    }else if(!x.inlineVideos.length){
      d.push(emptyCard('未解析到正文图片', '可点击上方「原网页」查看'));
    }
    setResult(d);
  }

  function fictionDetail(){
    var d = [], url = qp('xc_url', ''), hintTitle = qp('xc_title', '小说详情'), hintCover = qp('xc_cover', '');
    if(!url){ setPageTitle(hintTitle); setResult([emptyCard('小说地址无效')]); return; }
    if(/\/fiction\/[a-z0-9_-]+\/\d+/i.test(url)){ fictionChapter(); return; }
    var res = fetchHtml(url);
    if(res.cf){ setPageTitle(hintTitle); setResult(cfPromptCard(res.url)); return; }
    var x = parseFictionBook(res.html, res.url, res.base);
    var cov = x.cover || hintCover || '';
    addHistory({ url:res.url, type:'fiction', title:x.title, cover:cov });
    setPageTitle(x.title);

    var pic = cov || localIcon('fiction');
    d.push({
      title: x.title,
      desc: x.meta.slice(0, 3).join(' · ') || ('共 ' + x.chapters.length + ' 章'),
      pic_url: pic,
      img: pic,
      url: pic,
      col_type: 'movie_1_vertical_pic_blur',
      extra: { gradient: true, lineVisible: false }
    });

    var prog = getReadProgress(res.url);
    var startCh = (prog && prog.url) ? prog : (x.chapters[0] || null);
    if(startCh){
      d.push({
        title: '‘‘’’<b><font color="#D97706">' + (prog ? ('📖 继续阅读：第 ' + prog.chNo + ' 章') : '📖 开始阅读第一章') + '</font></b>',
        col_type: 'text_center_1',
        url: pageUrl('xcFictionChapter'),
        extra: { xc_url: startCh.url, xc_title: startCh.title || x.title, xc_book_url: res.url, xc_book_title: x.title, pageTitle: startCh.title || x.title, lineVisible: false }
      });
    }

    var fav = isFav(res.url);
    d.push({
      title: fav ? '★ 已收藏小说' : '☆ 收藏小说',
      col_type: 'text_2',
      url: $('#noLoading#').lazyRule(function(obj){
        var on = $.require('xchina').toggleFav(obj);
        refreshPage(false);
        return 'toast://' + (on ? '已收藏' : '已取消收藏');
      }, { url:res.url, type:'fiction', title:x.title, cover:cov })
    });
    d.push({ title:'🌐 原网页', col_type:'text_2', url:'web://' + res.url });

    if(x.intro){
      d.push(section('内容简介', x.meta.slice(3).join(' · ')));
      d.push({ title: x.intro, col_type: 'long_text', url: 'hiker://empty', extra: { lineVisible: false } });
    }

    if(x.chapters.length){
      var chunkSize = 30;
      var totalGroups = Math.ceil(x.chapters.length / chunkSize);
      var rangeKey = 'xc_fi_rng_' + res.url.replace(/[^a-z0-9]/gi, '').slice(-12);
      var curGrp = Number(getMyVar(rangeKey, '0') || '0');
      if(curGrp < 0 || curGrp >= totalGroups) curGrp = 0;

      d.push(section('章节目录', '共 ' + x.chapters.length + ' 章 · 点击直接阅读'));
      if(totalGroups > 1){
        for(var g=0;g<totalGroups;g++){
          var sIdx = g * chunkSize + 1, eIdx = Math.min(x.chapters.length, (g + 1) * chunkSize);
          d.push(chip(sIdx + '-' + eIdx + '章', curGrp===g, $('#noLoading#').lazyRule(function(k, v){ putMyVar(k, String(v)); refreshPage(false); return 'hiker://empty'; }, rangeKey, g), 'scroll_button'));
        }
      }
      var slice = x.chapters.slice(curGrp * chunkSize, (curGrp + 1) * chunkSize);
      for(var ci=0;ci<slice.length;ci++){
        var ch = slice[ci];
        var isCur = prog && prog.url === ch.url;
        d.push({
          title: (isCur ? '📖 ' : '') + ch.title,
          col_type: 'text_1',
          url: pageUrl('xcFictionChapter'),
          extra: { xc_url: ch.url, xc_title: ch.title, xc_book_url: res.url, xc_book_title: x.title, pageTitle: ch.title }
        });
      }
    }else{
      d.push(emptyCard('未解析到章节目录', '可点击上方「原网页」阅读'));
    }
    setResult(d);
  }

  function fictionChapter(){
    var d = [], url = qp('xc_url', ''), hintTitle = qp('xc_title', '章节阅读'), bookUrl = qp('xc_book_url', ''), bookTitle = qp('xc_book_title', '小说目录');
    if(!url){ setPageTitle(hintTitle); setResult([emptyCard('章节地址无效')]); return; }
    var res = fetchHtml(url);
    if(res.cf){ setPageTitle(hintTitle); setResult(cfPromptCard(res.url)); return; }
    var x = parseFictionChapter(res.html, res.url, res.base);
    if(x.interstitial){
      var wh = webViewFetch(res.url);
      if(wh && !isCloudflare(wh)) x = parseFictionChapter(wh, res.url, res.base);
    }
    var resolvedBookUrl = bookUrl || x.bookUrl || '';
    if(resolvedBookUrl) saveReadProgress(resolvedBookUrl, res.url, x.title, x.chNo);
    setPageTitle(x.title || hintTitle);

    d.push(section(x.title || hintTitle, '第 ' + x.chNo + ' 章 · 共 ' + x.paragraphs.length + ' 段'));

    if(x.audio){
      d.push({
        title: '‘‘’’<b><font color="#D97706">🎧 收听本章节有声版（MP3）</font></b>',
        col_type: 'text_center_1',
        url: x.audio + '#isVideo=true#',
        extra: { lineVisible: false }
      });
    }

    if(x.paragraphs.length){
      var step = 28;
      for(var i=0;i<x.paragraphs.length;i+=step){
        d.push({
          title: x.paragraphs.slice(i, i + step).join('\n\n'),
          col_type: 'long_text',
          url: 'hiker://empty',
          extra: { lineVisible: false, textSize: 17 }
        });
      }
    }else{
      d.push(emptyCard('本章正文暂未加载', '可下拉刷新或点击下方「原网页」阅读'));
    }

    d.push({
      title: x.prevUrl ? '← 上一章' : '已是第一章',
      col_type: 'text_3',
      url: x.prevUrl ? pageUrl('xcFictionChapter') : 'toast://已经是第一章了',
      extra: x.prevUrl ? { xc_url: x.prevUrl, xc_title: '第 ' + Math.max(1, x.chNo - 1) + ' 章', xc_book_url: resolvedBookUrl, xc_book_title: bookTitle, pageTitle: '第 ' + Math.max(1, x.chNo - 1) + ' 章' } : {}
    });
    d.push({
      title: '📑 目录',
      col_type: 'text_3',
      url: resolvedBookUrl ? pageUrl('xcFiction') : ('web://' + res.url),
      extra: resolvedBookUrl ? { xc_url: resolvedBookUrl, xc_title: bookTitle, pageTitle: bookTitle } : {}
    });
    d.push({
      title: x.nextUrl ? '下一章 →' : '已是最新章',
      col_type: 'text_3',
      url: x.nextUrl ? pageUrl('xcFictionChapter') : 'toast://已经是最后一章了',
      extra: x.nextUrl ? { xc_url: x.nextUrl, xc_title: '第 ' + (x.chNo + 1) + ' 章', xc_book_url: resolvedBookUrl, xc_book_title: bookTitle, pageTitle: '第 ' + (x.chNo + 1) + ' 章' } : {}
    });
    setResult(d);
  }

  function modelDetail(){
    var d = [], url = qp('xc_url', ''), hintTitle = qp('xc_title', '模特主页');
    if(!url){ setPageTitle(hintTitle); setResult([emptyCard('模特地址无效')]); return; }
    var res = fetchHtml(url);
    if(res.cf){ setPageTitle(hintTitle); setResult(cfPromptCard(res.url)); return; }
    var x = parseModelDetail(res.html, res.url, res.base);
    setPageTitle(x.name);

    var pic = x.avatar || localIcon('model');
    var fav = isModelFav(res.url);
    d.push({
      title: x.name,
      desc: x.videos.length + ' 部视频 · ' + x.photos.length + ' 套写真',
      pic_url: pic,
      img: pic,
      url: pic,
      col_type: 'avatar'
    });
    d.push({
      title: fav ? '★ 已关注模特' : '☆ 关注模特',
      col_type: 'text_2',
      url: $('#noLoading#').lazyRule(function(obj){
        var on = $.require('xchina').toggleModelFav(obj);
        refreshPage(false);
        return 'toast://' + (on ? '已关注模特' : '已取消关注');
      }, { url:res.url, name:x.name, cover:x.avatar })
    });
    d.push({ title:'🌐 原网页', col_type:'text_2', url:'web://' + res.url });

    if(x.videos.length){
      d.push(section('视频作品', '共 ' + x.videos.length + ' 部'));
      for(var i=0;i<x.videos.length;i++) d.push(itemCard(x.videos[i]));
    }
    if(x.photos.length){
      d.push(section('写真套图', '共 ' + x.photos.length + ' 套'));
      for(var j=0;j<x.photos.length;j++) d.push(itemCard(x.photos[j]));
    }
    setResult(d);
  }

  function mine(){
    var d = [], tab = String(getMyVar('xc_mine_tab', 'fav') || 'fav');
    setPageTitle('小黄书 · 我的');
    d.push({
      title: '小黄书 · V' + VERSION,
      desc: 'Build ' + BUILD + ' · 直连 xchina01.com · 点击进入设置',
      pic_url: localIcon('logo'),
      img: localIcon('logo'),
      col_type: 'icon_1_left_pic',
      url: pageUrl('xcSettings')
    });
    d.push({ title:'分类', pic_url:localIcon('category'), col_type:'icon_4', url:pageUrl('xcCategories'), extra:{lineVisible:false} });
    d.push({ title:'模特', pic_url:localIcon('model'),    col_type:'icon_4', url:pageUrl('xcList', true), extra:{xc_path:'/models', xc_type:'model', xc_title:'人气模特', lineVisible:false} });
    d.push({ title:'热榜', pic_url:localIcon('trend'),    col_type:'icon_4', url:pageUrl('xcList', true), extra:{xc_path:'/trend',  xc_type:'all',   xc_title:'热门趋势', lineVisible:false} });
    d.push({ title:'设置', pic_url:localIcon('settings'), col_type:'icon_4', url:pageUrl('xcSettings'), extra:{lineVisible:false} });

    var favs = getFavs(), mfavs = getModelFavs(), hist = getHistory();
    d.push(chip('收藏 (' + favs.length + ')', tab==='fav', $('#noLoading#').lazyRule(function(){ putMyVar('xc_mine_tab','fav'); refreshPage(false); return 'hiker://empty'; }), 'text_3'));
    d.push(chip('模特 (' + mfavs.length + ')', tab==='model', $('#noLoading#').lazyRule(function(){ putMyVar('xc_mine_tab','model'); refreshPage(false); return 'hiker://empty'; }), 'text_3'));
    d.push(chip('历史 (' + hist.length + ')', tab==='history', $('#noLoading#').lazyRule(function(){ putMyVar('xc_mine_tab','history'); refreshPage(false); return 'hiker://empty'; }), 'text_3'));

    if(tab === 'model'){
      if(!mfavs.length) d.push(emptyCard('还没有关注模特'));
      for(var mi=0;mi<mfavs.length;mi++) d.push(itemCard({ url:mfavs[mi].url, type:'model', title:mfavs[mi].name, cover:mfavs[mi].cover }, 'movie_3'));
    }else{
      var list = tab === 'fav' ? favs : hist;
      if(!list.length) d.push(emptyCard(tab==='fav'?'还没有收藏作品':'暂无浏览历史'));
      for(var i=0;i<list.length;i++) d.push(itemCard(list[i]));
    }
    setResult(d);
  }

  function settings(){
    var d = [], col = cardCol();
    setPageTitle('小黄书 · 设置');
    d.push(section('站点与验证', '当前主站：' + mainBase()));
    d.push({ title:'🌐 打开主站官网', desc: mainBase() + '/', col_type:'text_1', url:'web://' + mainBase() + '/' });
    d.push({ title:'📌 打开官方发布页', desc: RELEASE_PAGE, col_type:'text_1', url:'web://' + RELEASE_PAGE + '/' });
    d.push(section('界面偏好', ''));
    d.push({
      title: '视频卡片排列：' + (col === 'movie_2' ? '双列横图' : '三列紧凑'),
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(){
        setItem('xc_card_layout_v1', getItem('xc_card_layout_v1','movie_2')==='movie_2'?'movie_3':'movie_2');
        refreshPage(false);
        return 'hiker://empty';
      })
    });
    d.push(section('数据维护', ''));
    d.push({ title:'清空搜索历史', col_type:'text_2', url:$('#noLoading#').lazyRule(function(){ $.require('xchina').clearLocal('search'); return 'toast://搜索历史已清空'; }) });
    d.push({ title:'清空浏览历史', col_type:'text_2', url:$('#noLoading#').lazyRule(function(){ $.require('xchina').clearLocal('history'); return 'toast://浏览历史已清空'; }) });
    d.push(section('本地运行状态', VERSION + ' · Build ' + BUILD));
    d.push({ title:'运行目录：' + CORE_PATH, col_type:'long_text', url:'hiker://empty' });
    d.push({ title:'本地程序安装 / 修复', desc:'重新安装或修复本地 main.js，保留收藏与浏览历史', col_type:'text_1', url:'hiker://page/ruleRepoUpdate?rule=&simple=true' });
    setResult(d);
  }

  return {
    version: VERSION,
    build: BUILD,
    corePath: CORE_PATH,
    localIcon: localIcon,
    imgUrl: imgUrl,
    resolveVideoPlay: resolveVideoPlay,
    home: home,
    categories: categories,
    listing: listing,
    search: search,
    videoDetail: videoDetail,
    galleryDetail: galleryDetail,
    fictionDetail: fictionDetail,
    fictionChapter: fictionChapter,
    modelDetail: modelDetail,
    mine: mine,
    settings: settings,
    toggleFav: toggleFav,
    toggleModelFav: toggleModelFav,
    saveSearch: saveSearch,
    clearLocal: clearLocal,
    parseCards: parseCards,
    parseCategories: parseCategories,
    parseVideoDetail: parseVideoDetail,
    parseGalleryDetail: parseGalleryDetail,
    parseFictionBook: parseFictionBook,
    parseFictionChapter: parseFictionChapter,
    parseFictionDetail: parseFictionDetail,
    parseModelDetail: parseModelDetail
  };
})();
return XChinaV1;

})()
