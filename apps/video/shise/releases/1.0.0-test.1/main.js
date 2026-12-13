(function(){

/* Tiankong 视色 V1.0.0-test.1 (Build 20001) — Clean Native UI + Direct Ad-Free 720p HLS */
var ShiseV1 = (function(){
  var VERSION = "1.0.0-test.1";
  var BUILD = 20001;
  var DIR = "hiker://files/tiankong/视色";
  var CORE_PATH = "hiker://files/tiankong/视色/main.js";
  var UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
  var ICON_B64 = {"logo":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAKSklEQVR42u2d+3OTZRbH/SP81bi6XlbX1V1ZYRfFC9IbF7UI0lIC9pK0VMqlFBDa6AADqHu1M7uO7qy63pgFwRVFLpVBpxpSoIUW2ialSWnTUErT2jQxDa68Z+e8eWF1eS/Pm5znTReeM3Nm+ClkPid93uf5nu/znhtuECFChAgRIggj6qi1Rctq7WNltfVjpRsOjZVu8EdKNkQjJeulSPF6iBQ/D6PPKrlkHXyDuRhzLYzYMdfAyKI1MIxZVCNneCHmaggXroahwmoYKkjmhQWrkvnMSjkH52OugMF5K+A85tPL5RyYW5XM/Co4l78Mzj2VzNCTzyXziUrox5xTKfXPWRoNzl7qD86uOBScVVEfnFVh75tZbpvQ0GPOuhujjrrqqKPWEy2rhTHM0g1yRkowEfyEhw/9c5ZCcDZmBQRnJbNvZnky88o9vXnO6t5c540TCLzLFnPW1UcddVLUUQvXMHzozXNCby6mQzqb46g/m+OwZRq+K+ZE8HVwHcGHszlKZpdJPdllLuvBl7smxZwuT8yJ4K9b+NCDmYVZ6gnMKJ1kFXx7zOmSBPwr8CEwA7NECjxeYucNvzrmdIGAfxV8CDxeAn7M6cXVAn7m4F/Oah7LjoDPBh+6H3sW0075wBVrvjn40P3oEunMo0smUWw1xW7HPHw4g/nIEg/FPl/ATw0+nHlkMXQ9vNiVzglXEvDTgg9dD9ulrml2WyraTr2AnzZ86JpmB980e30qwpok4JPAB99DiyTfQ4vYBTxF1RTwaeDL6X1wUbWJAlzTknIm4IP3wSIPK3ybgE8OH7xTi6Bz6kLjh7HSyRLw6eFD528XGp+OlTbihII/tGwzjP7lffh2XyNcPNUF3w+GQRpPAEiSnPjv78+HIdHWBbHPvoSRV9+FAeeLEw0+pvFuSOnhZhw+Qo/u2Af/7huAVOO73hBEPtgL5xyuiQAfOn5TeIilAP5Mwh+u/TOMu08AdXzbeBwGql/OJHxMv2EBFPeC5fCHnC9A/HAT8I5YgxuCRWszAR86phRGGQpgvXUk8tftyTXdopDiCRj649tWw4eOKQWScQEshh8/8BVkKiJ7DlsJH9onFwBDAayBP7iwBhLN7ewP1O5eiO46CMPb3oDzlZsgtGCVsuVcCv3zV8JAxUYIb3kdIjsPwMWus+zPhqY2COQ6LYHfPnmBcQGsgn/x9BnjpWI8IUMfXLbZ9D4/5HwRIjv2My1t4ye9chF4w29/gLUAnJcdll9+dHcDDBSuTvuQ1ZtfBaP/3G/8l+Bp5Q7/NFMBMrzm41IztPb35CfcUNVWSBgsTZGPD3GFf/rXzxgXgPduRy/iXxyFEMoMvOSFGaUQ/fyI7ncYfOXv3OCzFYDjPl9vPY7ta7RM28Hdj1ZciicgMG8lF/inJs1nKQCfE67eIUv+5VssrEUb3NpL0f5GLvCZCsBLXtBb842WnUSbDwbX/YFWWJteDAlfj+b36qvcRA7/1P1MBaAX1vS0HZYH7pVf5nufkKqawcpNmt9r7HATOfy2++cxFICDqqm31WRZdv43Rt/bQ6Zqjmzfq/n9AoVrSOG3/YqhANR6PkrKWocs1n2+6uGp1Qfna36XtqrZPbNCfvCqRfitj0jhsxWAuJmipefjCZf1gat7im31wkDNK2kJayMffKr62YlAkBR+6y+fZisAZSdLc79tQl5giW/e+ThlYa1n8fOan+tfsJoMPlMBKHu42EbU2vmY2WqaiZF//CslYW3cG1D9vIGtb5DBb71vLksB6Bro2MPVXH5M7PPNBoproVUvmdJ2ht9XX4ZGdjWQwT/JVABC9wI20NUCJWUzh6xUI36iE/pXbmPSdkK1r6qLdC0dZPBP3stQAErrCLoX1AL1fDMn3HRj+K2PDLWdnqJ16svluQtk8E/em89QAELfjpb2IzdTTMgLVDH85m5NecGn8f9cio+TwT/xC8YCUJmmZN+OSsjLjwlthzLiLR0QrNpy9Ql3apFGV0gig89UAErHml4BzAhr1AXoW7bl6hOuXgGI4J+45ynGAhDZBbWWIOzhmhHWqCL85m5Nbcc7o1RzCaKCz1YAQq8m2gVV99YVG02pmhTgjYQ1f+Ea9Ydw6AIZ/JafP8lWACqjLHo1VYFsed2UqpnONhTXexZVM7j+T+qNouZ2MvhMBaB0KaNRVrXhsfOAKUk5JfDLt5rS88Pv7lHfOX14kAx+y91MBaCziKNLWS3Qt2NGz6faauoJa+Od6lJE/+bXyOA33/0EQwEI/floEdcK9O2w6vlsh63dKbcRuwtqND+3a+4KMvjNdzEUgPpyBFrEVZehHfuZmyksy006PdzwO+rLT8LfRwq/+a45DAUgvpmC/nythgyapliaKbrg03QveKcXy1tNVcn8bx+Swj/+M8YCUF4LwssRWoGONZZOViraDmsnS+vXj+HLX04Kn6kAPO5k4eUIzWdB1VbDTtYPwVOapgIlddo/joYj5PCP3zmbsQDEF+LwZopWoF0Q/wL0OlmyrLxiG61jbXIBxDv9mt+ru7iOHP4xpgJwuo0Y0zFCoV3QKn/+ZWFtVKNZJDdhPvmCC/xjdzAUgNdVULwWJMUTupclrII/vOugjjVxHDpzy7nAP3bHLIYCcLyHi9eCdC3pDW7ZscYN/uQC3V++fPDa+Bo3+EdvZywAz0vQesZY+Zng65Eda9Tw8YGrt+bLD/mdB7jCP3r7TOMCWHEDHa8FGbobtu+VTVMU+3y9reYVK2JjC3f4R29jLQBnlzJeB0LnglGgYw1NU+jbSUVeQPBah6wfKZ7HT8OpKYXc4TcxFcAiizgWAa8FMVtNvAHZOoLuBWygYw+3Uy5CkdxMQT0fJWVUNbWENa1fvlXwm36aZ1wAq198gdeCMhVWrPk/hM9WgOT78y196wheC7oUt+6iNi5LvHc7avA9t+ZJDAWQhxdY/soXvBaEN1N4Bx6yeO7zdeCD59Zc41cVKJMjMva+HbyZMsbhnRGo7fCSFxjhg+eWXD9DAeSxHRl/2RFejkB/PlrEUw3U81FS5qFqpgAfPLfkGL+uRpmZMqFedoQWcXQpo1EWvZpoF5S3l8oLm/Df6F7ABjr2cLGNSN3JIoAPR36SU89SAPsEfNMUqUU8Q/AxjV9ZhtOCBHwu8OHIzdlsb9BVpgUJ+LTw2V/krYxqEvDp4IP75mz2F7finCxlVJOATwNfctuyzc0eU+ZkCfjpwwe3Ldvcy7uVAtiUOVkCfnrwJbctK7WBbzikTMBPCz64bVnpDXpThpQJ+KnBT2+ECQZOiFOGlAn45uBLX9+URTNdDyfECfim4MPXN2XRTtXD4WQCPjN8PtP0sAgCfobgXw6cEKcMKRPwr17z+Q7zvBw4IQ6HlAn4/93tkD1wzQQOKVPmZF3PhyzrBzr/qAjT7Dack6WMarqetJ36lE+4PALnZOGoJpwWdC1LyqhqmhbWrA6cFoQDa3BmCo7twMkROLwA35//fwBfQvcCNtCxh4ttROxkMTdTRIgQIUKECMb4D7eWWeUg09AfAAAAAElFTkSuQmCC","video":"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","cn":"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","jav":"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","movie":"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","model":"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","category":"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","settings":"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"};

  var SEEDS = ['https://shise.me', 'https://tw.shise.me'];
  var RELEASE_PAGE = 'https://xiaohuangshu.me';

  var KEY_BASE = 'ss_v1_base';
  var KEY_FAV = 'ss_favorites_v1';
  var KEY_MODEL_FAV = 'ss_model_favorites_v1';
  var KEY_MODEL_POOL = 'ss_model_pool_v1';
  var KEY_HIS = 'ss_history_v1';
  var KEY_SEA = 'ss_search_history_v1';
  var KEY_COL = 'ss_card_layout_v1';
  var CACHE_M3U8 = DIR + '/cache_play.m3u8';

  var HOME_TABS = [
    { id:'all',   name:'精选视频', path:'/videos.html' },
    { id:'cn',    name:'国产精品', path:'/videos/cat-cn.html' },
    { id:'jav',   name:'日本AV',   path:'/videos/cat-jav.html' },
    { id:'movie', name:'情色电影', path:'/videos/cat-movie.html' },
    { id:'ai',    name:'AI视频',   path:'/videos/cat-ai.html' },
    { id:'other', name:'其他影片', path:'/videos/cat-other.html' }
  ];

  var AD_RE = /(?:VPN|下载|APP|论坛|加速|推广|广告|一键|脱衣|换脸|楼凤|约炮|兼职|博彩|棋牌|官方群|妻社|催情|迷药|春药|春宵AI|黄果|商城|代理|赚钱|充值)/i;

  /* Materialize real 96x96 PNG icons to hiker://files/tiankong/视色/icons/<name>.png */
  var _iconCache = {};
  function localIcon(name){
    name = String(name || 'logo');
    if(_iconCache[name]) return _iconCache[name];
    var b64 = ICON_B64[name] || ICON_B64.logo;
    var hikerPath = DIR + '/icons/' + name + '.png';
    try{
      if(typeof getPath === 'function' && typeof Packages !== 'undefined'){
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

  function imgUrl(u){
    return abs(u, mainBase());
  }

  function formatDuration(secStr){
    var total = parseInt(String(secStr || ''), 10);
    if(!isFinite(total) || total <= 0) return '';
    var h = Math.floor(total / 3600);
    var m = Math.floor((total % 3600) / 60);
    var s = total % 60;
    function pad(n){ return (n < 10 ? '0' : '') + n; }
    return h > 0 ? (h + ':' + pad(m) + ':' + pad(s)) : (pad(m) + ':' + pad(s));
  }

  /* Fast-start 720p HLS resolver: resolves master.m3u8 -> index.m3u8 -> local cache_play.m3u8 */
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
      if(rewritten.indexOf('#EXTINF') >= 0){
        try{
          if(typeof getPath === 'function' && typeof Packages !== 'undefined'){
            var realPath = String(getPath(CACHE_M3U8) || '').replace(/^file:\/\//i, '');
            if(realPath){
              var f = new Packages.java.io.File(realPath);
              var parent = f.getParentFile();
              if(parent && !parent.exists()) parent.mkdirs();
              var bytes = new Packages.java.lang.String(rewritten).getBytes('UTF-8');
              var fos = new Packages.java.io.FileOutputStream(f);
              try{ fos.write(bytes); fos.flush(); }finally{ try{ fos.close(); }catch(e0){} }
              if(f.exists() && Number(f.length()) > 20) return 'file://' + realPath + '#isVideo=true#';
            }
          }
        }catch(je){}
        if(typeof writeFile === 'function' && typeof getPath === 'function'){
          writeFile(CACHE_M3U8, rewritten);
          var localPath = String(getPath(CACHE_M3U8) || '');
          if(localPath) return localPath + '#isVideo=true#';
        }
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

  function hostCandidates(){
    var cur = mainBase(), out = [cur];
    for(var i=0;i<SEEDS.length;i++) if(out.indexOf(SEEDS[i]) < 0) out.push(SEEDS[i]);
    return out;
  }

  function fetchHtml(pathOrUrl, timeout){
    var raw = String(pathOrUrl || '/');
    var rel = /^https?:\/\//i.test(raw) ? raw.replace(/^https?:\/\/[^\/]+/i, '') : (raw.charAt(0) === '/' ? raw : ('/' + raw));
    var candidates = [];
    if(/^https?:\/\//i.test(raw)) candidates.push(raw);
    var hs = hostCandidates();
    for(var s=0;s<hs.length;s++){
      var u = hs[s] + rel;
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
    if(!found) out.unshift({ url:item.url, type:'video', title:item.title, cover:item.cover||'', sub:item.sub||'', time:Date.now() });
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
  function getModelPool(){ return readList(KEY_MODEL_POOL); }
  function rememberModels(models, cover){
    if(!Array.isArray(models) || !models.length) return;
    var pool = getModelPool(), map = {}, out = [];
    for(var i=0;i<models.length;i++){
      var m = models[i];
      if(!m || !m.url || !m.name) continue;
      map[m.url] = true;
      out.push({ url: m.url, name: m.name, cover: m.cover || cover || '' });
    }
    for(var j=0;j<pool.length && out.length<60;j++){
      if(pool[j] && pool[j].url && !map[pool[j].url]){
        map[pool[j].url] = true;
        out.push(pool[j]);
      }
    }
    writeList(KEY_MODEL_POOL, out.slice(0, 60));
  }
  function getHistory(){ return readList(KEY_HIS); }
  function addHistory(item){
    if(!item || !item.url) return;
    var a = getHistory(), out = [{ url:item.url, type:'video', title:item.title, cover:item.cover||'', sub:item.sub||'', time:Date.now() }];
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
  function cardCol(){ return getItem(KEY_COL, 'movie_2') === 'movie_3' ? 'movie_3' : 'movie_2'; }

  /* Live shise.me SSR Parsers */
  function parseVideoCards(html, base){
    html = String(html || '');
    var out = [], seen = {};
    var blocks = html.split(/<div\b[^>]*class=["'][^"']*\bitem\s+video\b[^"']*["'][^>]*>/i);
    for(var i=1;i<blocks.length;i++){
      var blk = blocks[i];
      var endIdx = blk.indexOf('<div class="item');
      if(endIdx > 0) blk = blk.slice(0, endIdx);

      var hrefM = blk.match(/href="(\/video\/id-[a-z0-9_-]+\.html)"/i);
      if(!hrefM) continue;
      var url = abs(hrefM[1], base);
      if(!url || seen[url]) continue;

      var titleM = blk.match(/<a\b[^>]*href="\/video\/id-[^"]+"[^>]*title="([^"]+)"/i) ||
                   blk.match(/<div class="title"[^>]*>[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>/i);
      var title = clean(titleM ? titleM[1] : '');
      if(!title || title.length < 2) continue;

      var covM = blk.match(/background-image:\s*url\(\s*['"]?([^'")\s]+)['"]?\s*\)/i) ||
                 blk.match(/<img\b[^>]*\bsrc="([^"]+)"/i);
      var cover = covM ? abs(covM[1], base) : '';

      var sub = '';
      var tStart = blk.search(/<div class="tags"[^>]*>/i);
      if(tStart >= 0){
        var tagsSlice = blk.slice(tStart);
        var pills = [], dRe = /<div(?![^>]*class="empty")(?![^>]*class="tags")[^>]*>([\s\S]*?)<\/div>/gi, dm;
        while((dm = dRe.exec(tagsSlice)) !== null){
          var pt = clean(dm[1]);
          if(pt && pt !== title && pills.indexOf(pt) < 0) pills.push(pt);
          if(pills.length >= 3) break;
        }
        sub = pills.join(' · ');
      }

      seen[url] = true;
      out.push({ url: url, type: 'video', title: title, cover: cover, sub: sub });
    }

    if(!out.length){
      var aRe = /<a\b[^>]*href="(\/video\/id-[a-z0-9_-]+\.html)"[^>]*>([\s\S]*?)<\/a>/gi, am;
      while((am = aRe.exec(html)) !== null){
        var u2 = abs(am[1], base);
        var t2 = clean(am[2]);
        if(!u2 || !t2 || t2.length < 2 || seen[u2]) continue;
        seen[u2] = true;
        out.push({ url: u2, type: 'video', title: t2, cover: '', sub: '' });
      }
    }
    return out;
  }

  function parsePagerMeta(html, base){
    html = String(html || '');
    var pagerM = html.match(/<div[^>]*class=["'][^"']*\bpager\b[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);
    if(!pagerM) return null;
    var box = pagerM[1], mode = '', prefix = '', maxPage = 1;
    var aRe = /<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, m;
    while((m = aRe.exec(box)) !== null){
      var href = m[1].replace(/&amp;/gi, '&').trim();
      var txt = parseInt(clean(m[2]), 10);
      if(isFinite(txt) && txt > maxPage) maxPage = txt;

      var qm = href.match(/^([^?#]+)\?page=(\d+)/i);
      if(qm){
        mode = 'query';
        prefix = qm[1];
        continue;
      }
      var sm = href.match(/^(.+?)\/(\d+)\.html(?:[?#]|$)/i);
      if(sm){
        mode = 'slash';
        prefix = sm[1];
      }
    }
    if(!prefix) return null;
    return { mode: mode, prefix: prefix, maxPage: maxPage };
  }

  function buildPagedPath(basePath, pg, pagerMeta){
    pg = Math.max(1, Number(pg || 1));
    basePath = String(basePath || '/videos.html');
    var rel = /^https?:\/\//i.test(basePath) ? basePath.replace(/^https?:\/\/[^\/]+/i, '') : (basePath.charAt(0) === '/' ? basePath : ('/' + basePath));
    if(pg <= 1) return rel;

    if(pagerMeta && pagerMeta.prefix){
      if(pagerMeta.mode === 'query'){
        return pagerMeta.prefix + (pagerMeta.prefix.indexOf('?') >= 0 ? '&' : '?') + 'page=' + pg;
      }
      if(pagerMeta.mode === 'slash'){
        return pagerMeta.prefix.replace(/\/+$/, '') + '/' + pg + '.html';
      }
    }

    if(/\/videos\.html$/i.test(rel) || /\/search\.html$/i.test(rel) || rel.indexOf('?') >= 0){
      return rel + (rel.indexOf('?') >= 0 ? '&' : '?') + 'page=' + pg;
    }
    if(/\.html$/i.test(rel)){
      return rel.replace(/\.html$/i, '/' + pg + '.html');
    }
    return rel.replace(/\/+$/, '') + '/' + pg + '.html';
  }

  function parseCategories(html, base){
    html = String(html || '');
    var groups = [], all = [], seenPath = {};
    var parts = html.split(/<div\b[^>]*class=["'][^"']*\bparent\b[^"']*["'][^>]*>/i);
    for(var i=1;i<parts.length;i++){
      var seg = parts[i];
      var pM = seg.match(/^\s*<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/i) ||
               seg.match(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/i);
      var pPath = pM ? pM[1] : '';
      var pRaw = pM ? clean(pM[2]) : ('分类 #' + i);
      var pName = pRaw.replace(/\s*\([\d,]+\)\s*$/, '').trim() || pRaw;

      var items = [];
      var sRe = /<a\b[^>]*href="(\/videos\/[^"]+\.html)"[^>]*>([\s\S]*?)<\/a>/gi, sm;
      while((sm = sRe.exec(seg)) !== null){
        var sp = sm[1], body = sm[2];
        if(sp === pPath || seenPath[sp]) continue;
        var tM = body.match(/<div class="title"[^>]*>([\s\S]*?)<\/div>/i) || body.match(/alt="([^"]+)"/i);
        var cM = body.match(/<div class="count"[^>]*>[\s\S]*?<span>([\s\S]*?)<\/span>/i);
        var name = clean(tM ? tM[1] : body);
        var count = clean(cM ? cM[1] : '');
        if(!name || AD_RE.test(name)) continue;
        seenPath[sp] = true;
        var entry = { name: name, count: count, path: sp, group: pName };
        items.push(entry);
        all.push(entry);
      }
      if(items.length){
        groups.push({ id: 'grp_' + i, name: pName, rawTitle: pRaw, path: pPath, items: items });
      }
    }

    if(!all.length){
      var fbRe = /<a\b[^>]*href="(\/videos\/(?:series|xs|cat)-[^"]+\.html)"[^>]*>([\s\S]*?)<\/a>/gi, fm;
      while((fm = fbRe.exec(html)) !== null){
        var fp = fm[1], fn = clean(fm[2]);
        if(!fp || !fn || AD_RE.test(fn) || seenPath[fp]) continue;
        seenPath[fp] = true;
        var e2 = { name: fn, count: '', path: fp, group: '全部系列' };
        all.push(e2);
      }
      if(all.length) groups.push({ id: 'grp_1', name: '全部系列', rawTitle: '全部系列', path: '', items: all });
    }
    return { groups: groups, all: all };
  }

  function parseSubFilters(html){
    html = String(html || '');
    var out = [], seen = {};
    var re = /<a\b[^>]*href="(\/videos\/xs-\d+\.html)"[^>]*>([\s\S]*?)<\/a>/gi, m;
    while((m = re.exec(html)) !== null){
      var p = m[1], label = clean(m[2]);
      if(!p || !label || seen[p] || AD_RE.test(label) || label.length > 26) continue;
      seen[p] = true;
      out.push({ path: p, label: label });
      if(out.length >= 24) break;
    }
    return out;
  }

  function parseVideoDetail(html, pageUrl, base){
    html = String(html || '');
    var idM = String(pageUrl || '').match(/\/(?:video|player)\/id-([a-z0-9_-]+)\.html/i) ||
              html.match(/objId\s*:\s*["']([a-z0-9_-]+)["']/i) ||
              html.match(/\/hls\/([a-z0-9_-]+)\/master\.m3u8/i);
    var id = idM ? idM[1] : '';

    var detailM = html.match(/<div class="info-card video-detail">([\s\S]*?)<\/div>\s*<div class="tab-content"/i);
    var infoScope = detailM ? detailM[1] : html;

    var titleM = infoScope.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) ||
                 html.match(/property="og:title"\s+content="([^"]+)"/i) ||
                 html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    var title = clean((titleM ? titleM[1] : '视频详情').replace(/\s*[-|–]\s*视色.*$/i, ''));

    var posterM = html.match(/poster\s*:\s*['"]([^'"]+)['"]/i) ||
                  html.match(/property="og:image"\s+content="([^"]+)"/i) ||
                  html.match(/name="twitter:image"\s+content="([^"]+)"/i);
    var cover = posterM ? abs(posterM[1], base) : (id ? ('https://r2.xchina.download/cover/' + id + '.webp') : '');

    var hlsM = html.match(/new\s+VideoPlayer[\s\S]{0,400}?\bsrc\s*:\s*['"]([^'"]+\.m3u8[^'"]*)['"]/i) ||
               html.match(/["']([^"'\s<>]*\/hls\/[^"'\s<>]+\.m3u8[^"'\s<>]*)["']/i);
    var hlsUrl = hlsM ? abs(hlsM[1], base) : (id ? abs('/hls/' + id + '/master.m3u8', base) : '');

    var durM = html.match(/property="og:duration"\s+content="(\d+)"/i);
    var duration = durM ? formatDuration(durM[1]) : '';
    var dateM = infoScope.match(/keyword=([0-9]{4}\.[0-9]{2}\.[0-9]{2})/i) || html.match(/"datePublished"\s*:\s*"([0-9-]{10})"/i);
    var date = dateM ? dateM[1] : '';

    var codeM = infoScope.match(/fa-file[^>]*><\/i><\/div><div class="text">\s*([A-Z0-9][A-Z0-9_-]{2,34})/i) ||
                html.match(/class="fas fa-hashtag"[^>]*><\/i><\/div><div class="text">\s*([^<\s]+)/i);
    var code = codeM ? clean(codeM[1]) : '';

    var models = [], mSeen = {};
    var mScope = html.match(/<div class="tab-contents">([\s\S]*?)<div class="content-box">\s*<div class="comment/i) ||
                 html.match(/<div class="info-card video-detail">([\s\S]*?)<div[^>]*id="comment/i);
    var modelScope = mScope ? mScope[1] : html;
    var modRe = /<a\b[^>]*href="(\/videos\/model-[a-z0-9_-]+\.html)"[^>]*>([\s\S]*?)<\/a>/gi, mm;
    while((mm = modRe.exec(modelScope)) !== null){
      var mu = abs(mm[1], base), mn = clean(mm[2]);
      if(mu && mn && mn.length <= 28 && !mSeen[mu]){ mSeen[mu] = true; models.push({ name: mn, url: mu }); }
    }

    var tags = [], tSeen = {};
    var tRe = /<a\b[^>]*href="(\/videos\/(?:cat|xs|series|tag)-[^"]+\.html)"[^>]*>([\s\S]*?)<\/a>/gi, tm;
    while((tm = tRe.exec(infoScope)) !== null){
      var tp = tm[1], tn = clean(tm[2]).replace(/\s*\([\d,]+\)\s*$/, '').trim();
      if(tp && tn && tn.length <= 22 && !AD_RE.test(tn) && !tSeen[tp]){
        tSeen[tp] = true;
        tags.push({ name: tn, path: tp });
        if(tags.length >= 10) break;
      }
    }

    var screenshots = [], sSeen = {};
    var scBoxM = html.match(/<div class="screenshot-container"[^>]*>([\s\S]*?)<\/div>\s*<\/div>\s*<\/div>/i);
    var scScope = scBoxM ? scBoxM[1] : html;
    var scRe = /<img\b[^>]*\bsrc="(https?:\/\/[^"]+\/(?:cover|screenshot)\/[^"]+\.(?:webp|jpe?g|png))"/gi, scm;
    while((scm = scRe.exec(scScope)) !== null){
      var su = abs(scm[1], base);
      if(su && !sSeen[su]){ sSeen[su] = true; screenshots.push(su); }
    }

    var related = parseVideoCards(html, base).filter(function(r){ return r.url !== pageUrl; }).slice(0, 12);
    return {
      id: id, title: title, cover: cover, hlsUrl: hlsUrl,
      duration: duration, date: date, code: code,
      models: models, tags: tags, screenshots: screenshots, related: related
    };
  }

  function parseModelDetail(html, pageUrl, base){
    html = String(html || '');
    var nameM = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    var name = clean((nameM ? nameM[1] : '演员主页').replace(/\s*[-|–]\s*成人影片.*$/i, '').replace(/\s*[-|–]\s*视色.*$/i, ''));
    var avM = html.match(/https?:\/\/upload\.xchina\.io\/model\/[^"'\s<>]+\.(?:jpe?g|webp|png)/i);
    var videos = parseVideoCards(html, base);
    var pager = parsePagerMeta(html, base);
    return { name: name, avatar: avM ? avM[0] : '', videos: videos, pager: pager };
  }

  /* UI Helpers (Rose Crimson #E11D48 Theme matching 小黄书 clean structure) */
  function pageUrl(path, paged){
    return 'hiker://page/' + path + '?rule=&simple=true' + (paged ? '&p=fypage' : '');
  }
  function section(title, sub){
    return {
      title: '‘‘’’<b><font color="#E11D48">▍</font> ' + title + '</b>',
      desc: sub ? ('‘‘’’<small><font color="#64748B">' + sub + '</font></small>') : '',
      col_type: 'text_1',
      url: 'hiker://empty',
      extra: { lineVisible: false }
    };
  }
  function chip(label, active, url, col){
    return {
      title: active ? ('‘‘’’<b><font color="#E11D48">' + label + '</font></b>') : label,
      col_type: col || 'scroll_button',
      url: url,
      extra: { backgroundColor: active ? '#FFE4E6' : '', lineVisible: false }
    };
  }
  function cfPromptCard(targetUrl){
    return [
      {
        title: '当前页面需要浏览器校验或站点暂时无响应',
        desc: '点击下方按钮在内置浏览器打开原站，完成验证后返回下拉刷新。',
        col_type: 'long_text',
        url: 'hiker://empty',
        extra: { lineVisible: false }
      },
      {
        title: '‘‘’’<b><font color="#E11D48">🌐 打开视色官网完成验证 →</font></b>',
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
      desc: '搜索视色影片、番号、演员、厂商',
      col_type: 'input',
      url: isHome
        ? "(function(){var w=String(input||'').trim();if(!w)return 'toast://请输入关键词';putMyVar('ss_search_kw',w);return 'hiker://page/ssSearch?rule=&simple=true&p=fypage&kw='+encodeURIComponent(w);})()"
        : "(function(){var w=String(input||'').trim();putMyVar('ss_search_kw',w);if(w)$.require('shise').saveSearch(w);refreshPage(false);return 'hiker://empty';})()",
      extra: { defaultValue: isHome ? '' : qp('kw', getMyVar('ss_search_kw','')), titleVisible: true, onChange: $.toString(function(){}) }
    };
  }
  function itemCard(it, col){
    var pic = it.cover ? imgUrl(it.cover) : localIcon('video');
    return {
      title: it.title,
      desc: it.sub || '',
      pic_url: pic,
      img: pic,
      col_type: col || cardCol(),
      url: pageUrl('ssVideo'),
      extra: { ss_url: it.url, ss_title: it.title, ss_cover: it.cover || '', pageTitle: it.title }
    };
  }

  function cachePager(pathKey, pagerMeta){
    if(!pathKey || !pagerMeta) return;
    try{ putMyVar('ss_pg_meta_' + pathKey.replace(/[^a-z0-9]/gi, '_'), JSON.stringify(pagerMeta)); }catch(e){}
  }
  function readPager(pathKey){
    try{
      var raw = String(getMyVar('ss_pg_meta_' + String(pathKey || '').replace(/[^a-z0-9]/gi, '_'), '') || '');
      return raw ? JSON.parse(raw) : null;
    }catch(e){ return null; }
  }

  /* Pages */
  function home(){
    var d = [], pg = curPage();
    var tab = String(getMyVar('ss_home_tab', 'all') || 'all');
    setPageTitle('视色');
    if(pg === 1){
      d.push(searchBox(true));
      d.push({ title:'分类', pic_url:localIcon('category'), col_type:'icon_5', url:pageUrl('ssCategories'), extra:{lineVisible:false} });
      d.push({ title:'国产', pic_url:localIcon('cn'),       col_type:'icon_5', url:pageUrl('ssList', true), extra:{ss_path:'/videos/cat-cn.html', ss_title:'国产精品', lineVisible:false} });
      d.push({ title:'日本', pic_url:localIcon('jav'),      col_type:'icon_5', url:pageUrl('ssList', true), extra:{ss_path:'/videos/cat-jav.html', ss_title:'日本AV', lineVisible:false} });
      d.push({ title:'演员', pic_url:localIcon('model'),    col_type:'icon_5', url:pageUrl('ssModels'),     extra:{lineVisible:false} });
      d.push({ title:'我的', pic_url:localIcon('logo'),     col_type:'icon_5', url:pageUrl('ssMine'),       extra:{lineVisible:false} });
      for(var i=0;i<HOME_TABS.length;i++){
        var t = HOME_TABS[i];
        d.push(chip(t.name, tab===t.id, $('#noLoading#').lazyRule(function(v){ putMyVar('ss_home_tab', v); refreshPage(false); return 'hiker://empty'; }, t.id), 'scroll_button'));
      }
    }
    var cur = HOME_TABS[0];
    for(var ti=0;ti<HOME_TABS.length;ti++) if(HOME_TABS[ti].id===tab){ cur = HOME_TABS[ti]; break; }
    var pm = pg > 1 ? readPager(cur.path) : null;
    var reqPath = buildPagedPath(cur.path, pg, pm);
    var res = fetchHtml(reqPath);
    if(res.cf){
      if(pg === 1){ var cf = cfPromptCard(res.url); for(var ci=0;ci<cf.length;ci++) d.push(cf[ci]); }
      setResult(d); return;
    }
    if(pg === 1){
      var meta = parsePagerMeta(res.html, res.base);
      if(meta) cachePager(cur.path, meta);
    }
    var items = parseVideoCards(res.html, res.base);
    if(pg === 1) d.push(section(cur.name, '共 ' + items.length + ' 项 · 下拉无限翻页'));
    for(var k=0;k<items.length;k++) d.push(itemCard(items[k]));
    if(!items.length && pg === 1) d.push(emptyCard('暂未解析到影片列表', '请尝试下拉刷新或在「我的 → 设置」中切换主站域名'));
    setResult(d);
  }

  function categories(){
    var d = [], grp = String(getMyVar('ss_cat_grp', 'all') || 'all');
    setPageTitle('视色 · 全部分类');
    var res = fetchHtml('/categories.html');
    if(res.cf){ setResult(cfPromptCard(res.url)); return; }
    var parsed = parseCategories(res.html, res.base);

    d.push(chip('全部 (' + parsed.all.length + ')', grp==='all', $('#noLoading#').lazyRule(function(){ putMyVar('ss_cat_grp','all'); refreshPage(false); return 'hiker://empty'; }), 'scroll_button'));
    for(var gi=0;gi<parsed.groups.length;gi++){
      var g = parsed.groups[gi];
      d.push(chip(g.name, grp===g.id, $('#noLoading#').lazyRule(function(v){ putMyVar('ss_cat_grp', v); refreshPage(false); return 'hiker://empty'; }, g.id), 'scroll_button'));
    }

    var list = parsed.all, title = '全部系列分类';
    if(grp !== 'all'){
      for(var k=0;k<parsed.groups.length;k++){
        if(parsed.groups[k].id === grp){ list = parsed.groups[k].items; title = parsed.groups[k].name; break; }
      }
    }
    d.push(section(title, '实时同步共 ' + list.length + ' 个官方系列'));
    for(var i=0;i<list.length;i++){
      var it = list[i];
      d.push({
        title: it.name + (it.count ? (' (' + it.count + ')') : ''),
        col_type: 'flex_button',
        url: pageUrl('ssList', true),
        extra: { ss_path: it.path, ss_title: it.name, pageTitle: it.name }
      });
    }
    setResult(d);
  }

  function listing(){
    var d = [], pg = curPage();
    var p = qp('ss_path', '/videos.html'), title = qp('ss_title', '列表浏览');
    setPageTitle('视色 · ' + title);
    var pm = pg > 1 ? readPager(p) : null;
    var reqPath = buildPagedPath(p, pg, pm);
    var res = fetchHtml(reqPath);
    if(res.cf){
      if(pg === 1){ var cf = cfPromptCard(res.url); for(var ci=0;ci<cf.length;ci++) d.push(cf[ci]); }
      setResult(d); return;
    }
    if(pg === 1){
      var meta = parsePagerMeta(res.html, res.base);
      if(meta) cachePager(p, meta);
      var subs = parseSubFilters(res.html);
      if(subs.length){
        for(var si=0;si<Math.min(18, subs.length);si++){
          var sb = subs[si];
          d.push({
            title: sb.label,
            col_type: 'scroll_button',
            url: pageUrl('ssList', true),
            extra: { ss_path: sb.path, ss_title: sb.label.replace(/\s*\([\d,]+\)\s*$/, ''), pageTitle: sb.label }
          });
        }
      }
    }
    var items = parseVideoCards(res.html, res.base);
    if(pg === 1) d.push(section(title, '第 1 页 · ' + items.length + ' 项' + (meta && meta.maxPage > 1 ? (' · 共 ' + meta.maxPage + ' 页') : '')));
    for(var i=0;i<items.length;i++) d.push(itemCard(items[i]));
    if(!items.length && pg === 1) d.push(emptyCard('暂无更多内容'));
    setResult(d);
  }

  function search(){
    var d = [], pg = curPage();
    var q = clean(qp('kw', getMyVar('ss_search_kw', '')));
    if(q) putMyVar('ss_search_kw', q);
    setPageTitle(q ? ('搜索 · ' + q) : '视色 · 搜索');
    if(pg === 1) d.push(searchBox(false));
    if(!q){
      if(pg === 1){
        var hs = searchHistory();
        if(hs.length){
          d.push({
            title: '‘‘’’<b><font color="#E11D48">▍</font> 最近搜索</b>',
            desc: '点击清空',
            col_type: 'text_1',
            url: $('#noLoading#').lazyRule(function(){ $.require('shise').clearLocal('search'); refreshPage(false); return 'toast://搜索历史已清空'; }),
            extra: { lineVisible: false }
          });
          for(var i=0;i<hs.length;i++){
            d.push(chip(hs[i], false, $('#noLoading#').lazyRule(function(w){ putMyVar('ss_search_kw', w); refreshPage(false); return 'hiker://empty'; }, hs[i]), 'flex_button'));
          }
        }
        var hots = ['麻豆', '糖心', 'FC2', '中文字幕', '无码', '人妻', '黑丝', '探花'];
        d.push(section('热门搜索词', '点击直达搜索结果'));
        for(var hi=0;hi<hots.length;hi++){
          d.push(chip(hots[hi], false, $('#noLoading#').lazyRule(function(w){ putMyVar('ss_search_kw', w); refreshPage(false); return 'hiker://empty'; }, hots[hi]), 'flex_button'));
        }
      }
      setResult(d); return;
    }
    if(pg === 1) saveSearch(q);
    var safeKw = q.replace(/[\*"?<>\\&]/g, '').trim().replace(/\s+/g, '+');
    var encKw = encodeURIComponent(safeKw || q);
    var sPath = pg <= 1 ? ('/videos/keyword-' + encKw + '.html') : ('/videos/keyword-' + encKw + '/' + pg + '.html');
    var res = fetchHtml(sPath);
    if(res.cf){
      if(pg === 1){ var cf = cfPromptCard(res.url); for(var ci=0;ci<cf.length;ci++) d.push(cf[ci]); }
      setResult(d); return;
    }
    var items = parseVideoCards(res.html, res.base);
    if(pg === 1) d.push(section('搜索结果 · ' + q, '本页 ' + items.length + ' 项 · 下拉翻页'));
    for(var k=0;k<items.length;k++) d.push(itemCard(items[k]));
    if(!items.length && pg === 1) d.push(emptyCard('未找到相关影片', '试试更短的关键词或番号'));
    setResult(d);
  }

  function videoDetail(){
    var d = [], url = qp('ss_url', ''), hintTitle = qp('ss_title', '视频详情'), hintCover = qp('ss_cover', '');
    if(!url){ setPageTitle(hintTitle); setResult([emptyCard('视频地址无效')]); return; }
    var res = fetchHtml(url);
    if(res.cf){ setPageTitle(hintTitle); setResult(cfPromptCard(res.url)); return; }
    var x = parseVideoDetail(res.html, res.url, res.base);
    var cov = x.cover || hintCover;
    addHistory({ url:res.url, type:'video', title:x.title, cover:cov, sub:[x.code, x.duration].filter(Boolean).join(' · ') });
    if(x.models.length) rememberModels(x.models, cov);
    setPageTitle(x.title);

    var pic = cov || localIcon('video');
    var fav = isFav(res.url);
    var heroDesc = [x.hlsUrl ? '720P 无广 HLS 直连就绪' : '支持网页嗅探播放', x.duration, x.code].filter(Boolean).join(' · ');
    d.push({
      title: x.title,
      desc: heroDesc,
      pic_url: pic,
      img: pic,
      url: pic,
      col_type: 'movie_1_vertical_pic_blur',
      extra: { gradient: true, lineVisible: false }
    });

    var playTarget = x.hlsUrl
      ? $().lazyRule(function(u, b){ return $.require('shise').resolveVideoPlay(u, b); }, x.hlsUrl, res.base)
      : ('video://' + res.url);
    d.push({
      title: '‘‘’’<b><font color="#E11D48">' + (x.hlsUrl ? '▶ 极速播放高清正片（无广告）' : '▶ 网页嗅探播放') + '</font></b>',
      col_type: 'text_center_1',
      url: playTarget,
      extra: { lineVisible: false, id: res.url }
    });

    d.push({
      title: fav ? '★ 已收藏' : '☆ 收藏',
      col_type: 'text_3',
      url: $('#noLoading#').lazyRule(function(obj){
        var on = $.require('shise').toggleFav(obj);
        refreshPage(false);
        return 'toast://' + (on ? '已收藏' : '已取消收藏');
      }, { url:res.url, type:'video', title:x.title, cover:cov, sub:[x.code, x.duration].filter(Boolean).join(' · ') })
    });
    if(x.code){
      d.push({ title:'📋 复制番号', col_type:'text_3', url:'copy://' + x.code });
    }else{
      d.push({ title:'📺 网页嗅探', col_type:'text_3', url:'video://' + res.url });
    }
    d.push({ title:'🌐 原网页', col_type:'text_3', url:'web://' + res.url });

    var metaParts = [];
    if(x.code) metaParts.push('番号：' + x.code);
    if(x.duration) metaParts.push('时长：' + x.duration);
    if(x.date) metaParts.push('日期：' + x.date);
    if(metaParts.length){
      d.push({ title: metaParts.join('   |   '), col_type: 'long_text', url: 'hiker://empty', extra: { lineVisible: false } });
    }

    if(x.models.length){
      d.push(section('出演演员', '点击查看个人主页与作品'));
      for(var mi=0;mi<x.models.length;mi++){
        d.push({
          title: '👤 ' + x.models[mi].name,
          col_type: 'scroll_button',
          url: pageUrl('ssModel', true),
          extra: { ss_url: x.models[mi].url, ss_title: x.models[mi].name, ss_cover: cov, pageTitle: x.models[mi].name }
        });
      }
    }

    if(x.tags.length){
      for(var ti=0;ti<x.tags.length;ti++){
        d.push({
          title: '#' + x.tags[ti].name,
          col_type: 'scroll_button',
          url: pageUrl('ssList', true),
          extra: { ss_path: x.tags[ti].path, ss_title: x.tags[ti].name, pageTitle: x.tags[ti].name }
        });
      }
    }

    if(x.screenshots.length){
      var gal = 'pics://' + x.screenshots.join('&&');
      d.push(section('影片截屏预览', '共 ' + x.screenshots.length + ' 张 · 点击全屏看图'));
      for(var si=0;si<x.screenshots.length;si++){
        d.push({ title:'', pic_url:x.screenshots[si], img:x.screenshots[si], url:gal, col_type:(x.screenshots.length >= 2 ? 'card_pic_2' : 'pic_1_full'), extra:{lineVisible:false} });
      }
    }

    if(x.hlsUrl){
      d.push({ title:'📺 备用：网页嗅探播放', desc:'仅直连线路失效时使用', col_type:'text_1', url:'video://' + res.url, extra:{lineVisible:false} });
    }

    if(x.related.length){
      d.push(section('相关推荐', '共 ' + x.related.length + ' 部'));
      for(var ri=0;ri<x.related.length;ri++) d.push(itemCard(x.related[ri]));
    }
    setResult(d);
  }

  function modelDetail(){
    var d = [], pg = curPage(), url = qp('ss_url', ''), hintTitle = qp('ss_title', '演员主页'), hintCover = qp('ss_cover', '');
    if(!url){ setPageTitle(hintTitle); setResult([emptyCard('演员地址无效')]); return; }
    var pm = pg > 1 ? readPager(url) : null;
    var reqUrl = pg <= 1 ? url : abs(buildPagedPath(url, pg, pm), url);
    var res = fetchHtml(reqUrl);
    if(res.cf){
      if(pg === 1){ setPageTitle(hintTitle); setResult(cfPromptCard(res.url)); return; }
      setResult(d); return;
    }
    var x = parseModelDetail(res.html, res.url, res.base);
    if(pg === 1 && x.pager) cachePager(url, x.pager);
    setPageTitle(x.name || hintTitle);

    if(pg === 1){
      var pic = x.avatar || hintCover || localIcon('model');
      var fav = isModelFav(url);
      d.push({
        title: x.name,
        desc: '首屏 ' + x.videos.length + ' 部作品 · 下拉加载更多',
        pic_url: pic,
        img: pic,
        url: pic,
        col_type: 'avatar'
      });
      d.push({
        title: fav ? '★ 已关注演员' : '☆ 关注演员',
        col_type: 'text_2',
        url: $('#noLoading#').lazyRule(function(obj){
          var on = $.require('shise').toggleModelFav(obj);
          refreshPage(false);
          return 'toast://' + (on ? '已关注演员' : '已取消关注');
        }, { url:url, name:x.name, cover:pic })
      });
      d.push({ title:'🌐 原网页', col_type:'text_2', url:'web://' + res.url });
      d.push(section('参演作品', ''));
    }

    for(var i=0;i<x.videos.length;i++) d.push(itemCard(x.videos[i]));
    if(!x.videos.length && pg === 1) d.push(emptyCard('暂未解析到该演员作品'));
    setResult(d);
  }

  function modelsIndex(){
    var d = [];
    setPageTitle('视色 · 演员索引');
    var favs = getModelFavs(), pool = getModelPool();
    d.push(section('我关注的演员 (' + favs.length + ')', '在演员主页点击关注即可收录'));
    if(!favs.length){
      d.push(emptyCard('还没有关注演员', '打开任意影片详情点击演员名字即可进入主页并关注'));
    }else{
      for(var i=0;i<favs.length;i++){
        var f = favs[i], fPic = f.cover || localIcon('model');
        d.push({
          title: f.name,
          pic_url: fPic,
          img: fPic,
          col_type: 'movie_3',
          url: pageUrl('ssModel', true),
          extra: { ss_url: f.url, ss_title: f.name, ss_cover: fPic, pageTitle: f.name }
        });
      }
    }
    if(pool.length){
      d.push(section('最近发现的演员 (' + pool.length + ')', '浏览影片详情自动收录'));
      for(var j=0;j<pool.length;j++){
        d.push({
          title: '👤 ' + pool[j].name,
          col_type: 'flex_button',
          url: pageUrl('ssModel', true),
          extra: { ss_url: pool[j].url, ss_title: pool[j].name, ss_cover: pool[j].cover || '', pageTitle: pool[j].name }
        });
      }
    }
    setResult(d);
  }

  function mine(){
    var d = [], tab = String(getMyVar('ss_mine_tab', 'fav') || 'fav');
    setPageTitle('视色 · 我的');
    d.push({
      title: '视色 · V' + VERSION,
      desc: 'Build ' + BUILD + ' · 直连 shise.me · 点击进入设置',
      pic_url: localIcon('logo'),
      img: localIcon('logo'),
      col_type: 'icon_1_left_pic',
      url: pageUrl('ssSettings')
    });
    d.push({ title:'分类', pic_url:localIcon('category'), col_type:'icon_4', url:pageUrl('ssCategories'), extra:{lineVisible:false} });
    d.push({ title:'演员', pic_url:localIcon('model'),    col_type:'icon_4', url:pageUrl('ssModels'),     extra:{lineVisible:false} });
    d.push({ title:'国产', pic_url:localIcon('cn'),       col_type:'icon_4', url:pageUrl('ssList', true), extra:{ss_path:'/videos/cat-cn.html', ss_title:'国产精品', lineVisible:false} });
    d.push({ title:'设置', pic_url:localIcon('settings'), col_type:'icon_4', url:pageUrl('ssSettings'),   extra:{lineVisible:false} });

    var favs = getFavs(), mfavs = getModelFavs(), hist = getHistory();
    d.push(chip('收藏 (' + favs.length + ')', tab==='fav', $('#noLoading#').lazyRule(function(){ putMyVar('ss_mine_tab','fav'); refreshPage(false); return 'hiker://empty'; }), 'text_3'));
    d.push(chip('演员 (' + mfavs.length + ')', tab==='model', $('#noLoading#').lazyRule(function(){ putMyVar('ss_mine_tab','model'); refreshPage(false); return 'hiker://empty'; }), 'text_3'));
    d.push(chip('历史 (' + hist.length + ')', tab==='history', $('#noLoading#').lazyRule(function(){ putMyVar('ss_mine_tab','history'); refreshPage(false); return 'hiker://empty'; }), 'text_3'));

    if(tab === 'model'){
      if(!mfavs.length) d.push(emptyCard('还没有关注演员'));
      for(var mi=0;mi<mfavs.length;mi++){
        var mp = mfavs[mi].cover || localIcon('model');
        d.push({
          title: mfavs[mi].name,
          pic_url: mp,
          img: mp,
          col_type: 'movie_3',
          url: pageUrl('ssModel', true),
          extra: { ss_url: mfavs[mi].url, ss_title: mfavs[mi].name, ss_cover: mp, pageTitle: mfavs[mi].name }
        });
      }
    }else{
      var list = tab === 'fav' ? favs : hist;
      if(!list.length) d.push(emptyCard(tab==='fav'?'还没有收藏影片':'暂无浏览历史'));
      for(var i=0;i<list.length;i++) d.push(itemCard(list[i]));
    }
    setResult(d);
  }

  function settings(){
    var d = [], col = cardCol(), cur = mainBase();
    setPageTitle('视色 · 设置');
    d.push(section('站点与镜像', '当前主站：' + cur));
    d.push(chip('简体主站 (shise.me)', cur==='https://shise.me', $('#noLoading#').lazyRule(function(){ setItem('ss_v1_base','https://shise.me'); refreshPage(false); return 'toast://已切换简体主站'; }), 'text_2'));
    d.push(chip('繁体备用 (tw.shise.me)', cur==='https://tw.shise.me', $('#noLoading#').lazyRule(function(){ setItem('ss_v1_base','https://tw.shise.me'); refreshPage(false); return 'toast://已切换繁体备用站'; }), 'text_2'));
    d.push({ title:'🌐 打开视色官网', desc: cur + '/', col_type:'text_2', url:'web://' + cur + '/' });
    d.push({ title:'📌 打开官方发布页', desc: RELEASE_PAGE, col_type:'text_2', url:'web://' + RELEASE_PAGE + '/' });
    d.push(section('界面偏好', ''));
    d.push({
      title: '视频卡片排列：' + (col === 'movie_2' ? '双列横图' : '三列紧凑'),
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(){
        setItem('ss_card_layout_v1', getItem('ss_card_layout_v1','movie_2')==='movie_2'?'movie_3':'movie_2');
        refreshPage(false);
        return 'hiker://empty';
      })
    });
    d.push(section('数据维护', ''));
    d.push({ title:'清空搜索历史', col_type:'text_2', url:$('#noLoading#').lazyRule(function(){ $.require('shise').clearLocal('search'); return 'toast://搜索历史已清空'; }) });
    d.push({ title:'清空浏览历史', col_type:'text_2', url:$('#noLoading#').lazyRule(function(){ $.require('shise').clearLocal('history'); return 'toast://浏览历史已清空'; }) });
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
    modelDetail: modelDetail,
    modelsIndex: modelsIndex,
    mine: mine,
    settings: settings,
    toggleFav: toggleFav,
    toggleModelFav: toggleModelFav,
    saveSearch: saveSearch,
    clearLocal: clearLocal,
    parseVideoCards: parseVideoCards,
    parsePagerMeta: parsePagerMeta,
    buildPagedPath: buildPagedPath,
    parseCategories: parseCategories,
    parseSubFilters: parseSubFilters,
    parseVideoDetail: parseVideoDetail,
    parseModelDetail: parseModelDetail
  };
})();
return ShiseV1;

})()
