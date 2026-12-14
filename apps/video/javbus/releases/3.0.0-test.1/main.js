(function(){

/* Tiankong JavBus V3.0.0-test.1 (Build 30001) — Crimson-Obsidian UI + Age-Gate Cookie + Multi-Genre + AJAX Magnets + Shared JAV Playback + Custom Search */
var JavBusV3 = (function(){
  var VERSION = "3.0.0-test.1";
  var BUILD = 30001;
  var DIR = "hiker://files/tiankong/JavBus";
  var CORE_PATH = "hiker://files/tiankong/JavBus/main.js";
  var SHARED_PB_PATH = "hiker://files/tiankong/shared/jav-playback/main.js";
  var UA = 'Mozilla/5.0 (Windows NT 10.0)';
  var ICON_B64 = {"logo":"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","genre":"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","actress":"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","magnet":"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","search":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAIyElEQVR42u2d+W9UVRTH/SP84d43ZpS3zDyZigsqog7uFnc6daOlgDuK66BUlIo6olO0oMUVFFnExBiiYKVxqZoYk8Zg1USTZrQRSdD4m2XxBxPfMae+p1j65p3p3PvuMHNPcpKmP8wkn++be88959x3jjpKmzZt2rRpE2gOc5Mp5nakmdvrMnfgeOaOTGXu/qnM9TLMhSbmwgnMhWksDSeyNJzE0nAyS8Mpvk9naTiVpeE0lobTWRpmsDScwdIwk6XhzDFPwVksBWezFGRZCmaxFJzDUnAuS8F5vp/PU3ABT8GFPAUX8RRczB1o5g7M5g5c4vul3IHLuAOXcweu4A5cyR24ijveHO7sb+HOSAt3BnLc7m3ldsfV3E7WNHSLuUfbzM07zB1MMRfSzAWXuXA8c2Gq70cAfJjDHWjxPcdtaOU2XM1tuIbbcC23B6/jdv56bh9dM+BN5iYt5vbazPUc5kIdw4fruA3X/+PeXG73tqn+VZjM7bKY69nMhQaCD3O5DW3chnZue/O43aUC/HSTuYMWc6GB4cM8bkMHt2E+twcXcGt6XPA7TOZ6Gv6/8GEBt2Aht7yF3OqQDT9vMhc0/MPgj/kN3IIbuZXX8NXBh5u4BTcbgkXwlx0NnwYfbjEsuNUQtBz5G65e8yuDD7cZlrfIELAx62hnUvBh0T8+KCLO1/AnBx9uNyy4wzC7qjnhehp+VfBhsWF6dxpmcjK5nV4Nv2r4cKdhwl2G2TuZxJqn4QuBD3cbpnePYdITeH5WU8MXAx/uMUy41zDpZ4M6TymrgI8+SIWf1PCFw4f7DBPylM3Yr2Rp+OLhwxLDjD4d+2VEDV88fLifEg35NVyl8O9oboH1hW74vK8fdg+X4MDoPvD+8sYc//55uARf9PXDxkI35JtbjhT48IBhDkQK4BfQY4d/mXUSrCusgt3DP0Cltme4BJsK3dBmTatl+LDUMEciBfC7F2KFj+Dxya7WDo7ugy2F7lqFD53GlP0UAWJrHVnU3ALf7/oaRFtp1xAsa55Ta/DRvUgB4oK/cvGSsTVdluFnr12cryX48KAxBSIFiAP+ms4VEJe91tlVM/CXUQSI48mn2PDQN7C5uBqW5dph/rSZ0JJIQy6RhhumzYTluXbYWuyB0tA3pM96cXG+JuA/RBFA9poftex8+fFn8GCunRznr8i1wdDHn0YuR480z1EO/2GKADKjnagNd+3SrkkfstYvXV72s3/cNaQc/nKKADJDzTDb//sodObaqz7hPp5rgwO/j4Z+z1uFolL4XRQBZB2yysX5IuAH0c4Tubay54TbrROUwX+EIoCM9EK5p7+aZScszt9QZjl6u1BUBn8FVQDRuZ2w9AJuuLISa9+GbMx7h0vK4JMEkJFYC7NKop1K0wtP5eaGfu/K2Vcpgf8oRQDRKWXMaobF+bJTyiMh54RthaIS+I9RBBCdz8eU8kSGhyzZ+fxtxZ4Jv/urvn4l8B+nCCC6mIL5/IkMT7iyiymrQpahX4ZLSuAXjOOiBRBdyQoLPzG9ILuSlT9xxoTf/cfoPiXwn6AIILqMGJZ6wNyO7ErWbcc4oakJFfBXUgQQXcMNEwATa7LLiIvKCKAC/pMUAUQX0MOWIMxqyq7hPlBmCVIB/6kESQCx3Qs/h2zCmFKWXUDvaQ3fhFXAJwkgunXki5AwFPP5sgvo20PC0K/7diqBX6QIILpvZ2PIQQyLKbK7F34KOYhtLxSVwO+mCCC6aSpfJhWBxRRZ8Fe3hqciemZfqQT+KooAMjrW9oTsA1jJktU68t3AxMm4X4dLyuA/TRFARrvgppBlCA0rWaLhv7n04dDv21EoKoP/DEUAGb2a2LF2sExBBitZouCvaZ0Lf5V2w59v9o05/n1o+NlpNymD30MRQFaj7JYyvwIsI2IlSwT8gxu2wYFz5v/PUYjg6VcJfzVVAFldytixVs6wklXNsoNP+3j4gf/29Drl8NdQBJDZIo7tglFtKVjJwmJKJdFOsOHikx4mAPo7mVlK4a9JHBstgOz+fGwXpBgWUzCfjyllzGpiYg1zO5hewBMuHrLGx/lRAqC/m5mlDP6zFAHiuByB7YIyrNwSdKhvz2SVwH+OIkBcN1OwXVBGcy7lV4C+I5ONHX4vRYA4rwVhu+CPERvzZAw3XIoI72WyscJfSxFAxZ0s7Fg7KOCCBsb5QaiJGy5FhL5MNjb4z1MEUHUhDjvWsGlqb0jaopxhegHBjz9kvUsU4f1MNhb4L1AEqIXbiNi3g60j2L2Aufs/Drmkh3/j/zCljFnNqMQabrhUEWTDf5EqwBF+FfSwOH8HUYSdmaxU+CQB6g1+EGq+RxShP5OVBv8ligD1CD8INfuIInyQyUqB/zJFgHqFH4Sa7xNF+LApKxz+KxQB6hl+EGpWIoJI+OsoAtQ7/CDU3EkU4aOmrDD46xPJaAH89+fXNfwg1OwnirDRbBIC/9VEMvqitj+8oO7hB6HmBwQRBpqyIuDDa4lk9KsK/MkRDQE/CDVxrY8SQAB82JBIjlAEGGgk+EGoWU6EzWaTCPjo0a+r8WemNBT8INT8aAIRPhl7+oXAh9cTyegXNvkDaxoOfhBq4oaLSw66wCcf4cPGRDL6lWU4LahR4YsKNUPgw6ZEkvYGXX9akIYvFj79Rd7+qCYNXxx82JxI0l/cinOy/FFNGr4Y+N6WRLKy2WP+nCwNv3r4sIUS/Yw3HFLmz8nS8KuD771B3XzHGw4p0/Crgg9vJJLVDXrzh5Rp+JODX90IEzScEOcPKdPwK4PvbU0kxUzXwwlxGn5F8GEr5dRbieGEOA2fDF/OND2cEKfhK4IfGE6I84eUafiHr/lyh3kGhhPicEiZhv9ftCNsw63EcEiZPyerkQ9Z8Q90PtRwSBnOyfJHNTVSbqd30idcGYZzsnBUE04LqueUMmY1K06sxW04LQgH1uDMFBzbgZMjcHgBvj//CIDvYfcCFtCxhotlRKxkbaqlp12bNm3atNWF/Q2SWwg619f3aAAAAABJRU5ErkJggg==","mine":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAGm0lEQVR42u2d21NTVxTGfSCXkyZvzFRf8geUFh/4e/JWfbAvkqoFLWAFqYBgjW2lhWT0zcFWWyuoSOQiQoIEVAQtGBLKINObF9Kp2mnP7qyTg6GlNOske2XvwF4z34zjjD78vsO+rHU437ZtqlSpUqVKFcfyBJNeTzDhcwcTAXdnIuzunI+7O+dT7o647u6IM0NfPsroizlTs2m1g7439MZp0MO0Pn+Q0WczGX06bep+WqdAU2kFQPeYC3Tybkaf3MnoxKSpCZDuaptIudpicVdbLOxqjQVcreM+V+u4V27ooWSpJ5T0e4LJiCeYYG5QJ2g+rVXwcsNnrjZQLK1W0Lgh7fhtUEQ7ftuvtYyVSgR+wesJJQOeUFL3BJNsE8NPq2UMpGstYwGtOeoVDb/GAB8C8FsGflrNUZCuNUdqRICv8IQWIgb4rQufac2RtJoiEa1ptKJQ8H2e0IKu4L+Gz7SmUZCuHRv1UcP3e0ILTMFfB59px0AjIL+CLw4+0z6+BfJTLDsKPg4+c4Iah308N1y15luDD9KdjcMVPAxQpx3r8NM6ejPC45yv4OcG39RQTT43XF3Bzws+SHc2DHlz6e0EFPy84TNnA2gwkEtjTVfwucAH6c76wVIrBvgVfG7wmbMeNIC/G2zylrII+KAIFr5XwecOnzmP9IO8CAOMSZaCzx8+KPvt2BwjKvj84TPHRzeyn4bMGa6U8HeefcDqbi2z8MIKW/7tD/anrhuCP8Pf1Q0vsZ2haVnhg8IIA4wBulTwAfy5h08Yts49+JWVB6dkgw+KYwxIyQT/vb5F4ym3WvBv9vQmZYLPHIfDqewGSPTqCCw3+VbdzUVZ4IN0jAHSPPm8as/VeRngM8fhPoYzQII1P5dl5/+Wo/LOO8Lh4wyQ4LRjZcNFb8wzvwiH76izYoDAoyZVlXdMCoXvqLuONEDgJYvHxrvhhjz0g1D4OAME33DhQkVV4cQzofAdtWgDxLUX4FZLVcupV0LhO2p7MQaI7e3wPP3812lIJHy8AQIba4UwQBR8R801hAGCu5rUS5BI+EgDxLaUaTfhp0Lhow0Q2c+HljJV1Q4khcJ3fHg1uwGihynQz6eqd9pjQuHbcQaIn2RBP597K+L+T8Lh4w0QPEaEYQrvZpzx9AuGbz90BWGAJDNcGKZwa0f3zEkB35oBEgzQYZjCZeOVBL79UA/SAIneXoBhSs4jSYmefICPM0DCV0dgmAL9fCsbrixr/lr49oNWDJDwvR3o50NLGbqacKt9/VpK6pVxyYLlRoaj5kbw7Qe7kQZszZemyOHjDFDwyeDbq9EGKPgU8O3VlzEGKPhU8PEGKPgk8O1V3yEMUPDJ4CMNKCz8HYEY230lwc5OPWHR5Zcs/vwvllzRSQT/d/TxC3bm7s9s16VZtr1pqKDw8QYUCH71wBIpcIwhVX2JgsG3f3AJYUAB4L/dcY91x1PCwP9bl+ees7LACDl8pAH08GGpkQX+qmBpKjs5QgofZQD1siPTk7/+J+EZKXzbgW8RBhCv+bLCX1VVb5wMvjUDCE47IjdcKxvz9sYbJPBtB75BGkBwzoejpuzwV7Xr4gwJfJwBRJcsOOcXiwFnJn8kgW/bb8UAzjdcGU8+G56Ill6QwLftv4g0gKC9UAzr/9p9gAI+zgCi3k7xGcAfvm0f2gD+jbXiWoJ+J4Fv23cBYwBNV7PoNmEC+FgDdIqW8u6e+aIx4N0L0yTwbe9/nf0Xtc3wAu79/B0nokVzEXuz/joFfFAKYYCRHEEyTKnuX5S/FXFtjgo+KI4xIEw5yep+tCJvM272KSV8ZvN/lf1zNWZmCtkYsax9gkUfv5Ty5PNW2yAlfFAAYYARWEM6wy07HZPqJwGe/ALAB/kwBnjVAJ0EPrNVnsd9QddMC1Lw+cLHf8jbjGpS8PnBZyWV5/EfboWcLDOqScHnA18vqeyylj1m5mQp+PnDZyWVXdY+3m0Y0Bz1mjlZCn5+8OHpzy3wDULKFPy84IPyC3ozQ8oU/Nzg5xdhkjZgtMIMKVPwrcHXS/Z28UnXg4Q4Bd8SfFayt4tvqh4kxCn4aPg0aXqQEKfgC4K/WpAQZ4aUKfjr13zaMM81JlRASJmCnzntcNtwLRlxdKjGzMnaypeswgc6/8OEhiEv5GSZUU1bqbcTyPmGS2JE/WApRDVBWtBmbilDV9NyY63gZhzp90JgDWSmQGwHJEdAeAF8P78I4Ovw9gIM0GGGC2NEmGShhymqVKlSpUoVsv4GCz799a+2WjQAAAAASUVORK5CYII=","play":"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","star":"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","category":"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","settings":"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"};

  var DEFAULT_DOMAINS = [
    'https://www.javbus.com',
    'https://www.fanbus.bond',
    'https://www.busjav.cyou',
    'https://www.seejav.bond'
  ];
  var DOMAIN_KEY = 'javbus_active_domain';
  var DOMAIN_TS_KEY = 'javbus_active_domain_at';
  var MAG_KEY = 'javbus_mag_mode';
  var DEFAULT_TYPE_KEY = 'javbus_default_type';
  var SEARCH_HISTORY_KEY = 'javbus_search_history_v1';
  var CUSTOM_SEARCH_KEY = 'javbus_custom_search_v1';

  var FAV_VIDEO_PATH = 'hiker://files/rules/JavBus/favorites_videos.json';
  var FAV_ACTOR_PATH = 'hiker://files/rules/JavBus/favorites_actors.json';
  var HISTORY_PATH = 'hiker://files/rules/JavBus/history.json';
  var LEGACY_APOLLO_VIDEO = 'hiker://files/rules/Apollo/javbus/javbus_video.txt';
  var LEGACY_APOLLO_ACTOR = 'hiker://files/rules/Apollo/javbus/javbus_actor.txt';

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
      .replace(/<br\s*\/?\s*>/ig, ' ')
      .replace(/<script\b[\s\S]*?<\/script>/ig, ' ')
      .replace(/<style\b[\s\S]*?<\/style>/ig, ' ')
      .replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' '));
  }
  function getBase(){
    try{
      var b = trim(getItem(DOMAIN_KEY, DEFAULT_DOMAINS[0]));
      return /^https?:\/\//i.test(b) ? b.replace(/\/+$/, '') : DEFAULT_DOMAINS[0];
    }catch(e){ return DEFAULT_DOMAINS[0]; }
  }
  function setBase(u){
    u = trim(u).replace(/\/+$/, '');
    if(!/^https?:\/\//i.test(u)) return;
    try{
      setItem(DOMAIN_KEY, u);
      setItem(DOMAIN_TS_KEY, String(new Date().getTime()));
    }catch(e){}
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
  function hdCover(u){
    u = s(u);
    if(!u) return '';
    if(/\/(?:thumbs|thumb)\//i.test(u)){
      u = u.replace(/\/(?:thumbs|thumb)\//i, '/cover/').replace(/(\.[a-z0-9]+)(\?.*)?$/i, '_b$1$2');
    }
    return u;
  }
  function image(u, ref){
    u = abs(u, ref || getBase());
    if(!u) return '';
    return u + '@headers=' + JSON.stringify({ 'User-Agent': UA, 'Referer': (ref ? origin(ref) : getBase()) + '/' });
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
    var title = 'JavBus';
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

  function getMagMode(){
    try{
      var m = trim(getItem(MAG_KEY, ''));
      if(!m) m = trim(getItem('mag', ''));
      if(m === 'existmag=all' || m === 'all') return 'existmag=all';
      return 'existmag=mag';
    }catch(e){ return 'existmag=mag'; }
  }
  function toggleMagMode(){
    var next = (getMagMode() === 'existmag=mag') ? 'existmag=all' : 'existmag=mag';
    try{ setItem(MAG_KEY, next); setItem('mag', next); }catch(e){}
    return next;
  }
  function magLabel(){ return getMagMode() === 'existmag=all' ? '全部影片' : '已有磁力'; }
  function cookieHeader(magOverride){
    return 'age=verified; dv=1; ' + (magOverride || getMagMode());
  }
  function headers(ref, magOverride){
    return {
      'User-Agent': UA,
      'Referer': ref || (getBase() + '/'),
      'Cookie': cookieHeader(magOverride),
      'Accept-Language': 'zh-TW,zh;q=0.9,en;q=0.6'
    };
  }
  function isBadHtml(h){
    var raw = s(h), l = raw.toLowerCase();
    if(raw.length < 220) return true;
    if(l.indexOf('age verification') >= 0 && raw.indexOf('movie-box') < 0) return true;
    if(l.indexOf('<title>redirecting...</title>') >= 0) return true;
    if(l.indexOf('just a moment') >= 0 || l.indexOf('cf-chl-') >= 0 || l.indexOf('attention required') >= 0) return true;
    if(l.indexOf('404 not found') >= 0 && raw.length < 4000) return true;
    return false;
  }
  function swapOrigin(url, newOrigin){
    return s(url).replace(/^https?:\/\/[^\/]+/i, newOrigin.replace(/\/+$/, ''));
  }
  function candidateDomains(){
    var active = getBase(), out = [active], i;
    for(i=0;i<DEFAULT_DOMAINS.length;i++) if(out.indexOf(DEFAULT_DOMAINS[i]) < 0) out.push(DEFAULT_DOMAINS[i]);
    return out;
  }
  function fetchHtml(url, opts){
    opts = opts || {};
    var timeout = opts.timeout || 9000;
    var hdrs = headers(opts.referer || url, opts.magOverride);
    var h = '';
    try{ h = s(fetch(url, { timeout: timeout, headers: hdrs })); }catch(e){ h = ''; }
    if(!isBadHtml(h)) return h;

    if(opts.noFailover !== true){
      var reqOrig = origin(url), cands = candidateDomains(), i;
      for(i=0;i<cands.length;i++){
        if(cands[i] === reqOrig) continue;
        var altUrl = swapOrigin(url, cands[i]);
        try{
          var ah = s(fetch(altUrl, { timeout: timeout, headers: headers(cands[i] + '/', opts.magOverride) }));
          if(!isBadHtml(ah)){
            setBase(cands[i]);
            return ah;
          }
        }catch(e2){}
      }
    }
    try{ if(typeof fetchCodeByWebView === 'function'){ var wh = s(fetchCodeByWebView(url, { timeout: 14000, headers: hdrs })); if(!isBadHtml(wh)) return wh; } }catch(e3){}
    return h;
  }

  /* Paging Builder */
  function buildPagedUrl(baseUrl, pageNo){
    var u = trim(baseUrl).replace(/\/+$/, '');
    pageNo = parseInt(pageNo, 10) || 1;
    var b = getBase();
    if(!u) u = b;
    var path = u.replace(/^https?:\/\/[^\/]+/i, '');
    if(!path || path === '/'){
      return pageNo <= 1 ? (b + '/') : (b + '/page/' + pageNo);
    }
    path = path.replace(/\/page\/\d+$/i, '');
    if(/^\/uncensored$/i.test(path)){
      return pageNo <= 1 ? (origin(u) + '/uncensored') : (origin(u) + '/uncensored/page/' + pageNo);
    }
    if(/\/genre$/i.test(path)) return origin(u) + path;
    if(/\/(?:search(?:star)?|genre|star|studio|director|label|series|actresses)\//i.test(path) || /\/(?:actresses|uncensored\/actresses)$/i.test(path)){
      var stripped = path.replace(/\/\d+$/, '');
      if(/^\/(?:actresses|uncensored\/actresses)$/i.test(stripped)){
        return pageNo <= 1 ? (origin(u) + stripped) : (origin(u) + stripped + '/' + pageNo);
      }
      return origin(u) + stripped + '/' + pageNo;
    }
    return pageNo <= 1 ? (origin(u) + path) : (origin(u) + path + '/page/' + pageNo);
  }
  function replacePageParam(url, pageNo){
    return buildPagedUrl(url, pageNo);
  }

  /* Pure-JS HTML Parsers */
  function attrVal(raw, name){
    var safe = name.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
    var re = new RegExp('(?:^|\\s)' + safe + '\\s*=\\s*["\']([^"\']*)["\']', 'i');
    var m = s(raw).match(re);
    return m ? decode(m[1]) : '';
  }

  function parseMovies(html, baseUrl){
    var raw = s(html), base = baseUrl ? origin(baseUrl) : getBase(), out = [], seen = {};
    var re = /<a\b([^>]*class=["'][^"']*\bmovie-box\b[^"']*["'][^>]*)>([\s\S]*?)<\/a>/ig, m;
    while((m = re.exec(raw)) !== null){
      var attrs = m[1], inner = m[2];
      if(/\bavatar-box\b/i.test(attrs)) continue;
      var href = abs(attrVal(attrs, 'href'), base);
      if(!href || seen[href]) continue;
      seen[href] = 1;
      var imM = inner.match(/<img\b([^>]*)>/i), imgAttrs = imM ? imM[1] : '';
      var srcRaw = attrVal(imgAttrs, 'src') || attrVal(imgAttrs, 'data-src');
      var fullImg = hdCover(abs(srcRaw, base));
      var title = trim(attrVal(imgAttrs, 'title')) || trim(attrVal(attrs, 'title'));
      if(!title){
        var spM = inner.match(/<span\b[^>]*>([\s\S]*?)(?:<br|<div|<date|<\/span>)/i);
        if(spM) title = strip(spM[1]);
      }
      var dates = [], dRe = /<date\b[^>]*>([\s\S]*?)<\/date>/ig, dm;
      while((dm = dRe.exec(inner)) !== null) dates.push(strip(dm[1]));
      var code = dates[0] || '';
      if(!code){
        var cu = href.match(/\/([A-Za-z0-9][A-Za-z0-9._-]{1,36})\/?$/);
        if(cu) code = cu[1];
      }
      var date = dates[1] || '';
      var flags = [];
      var tagM = inner.match(/<div\b[^>]*class=["'][^"']*item-tag[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);
      var tagTxt = tagM ? strip(tagM[1]) : '';
      if(/字幕/.test(tagTxt)) flags.push('字幕');
      if(/高清|\bHD\b/i.test(tagTxt)) flags.push('高清');
      if(/今日新種|今日新种/.test(tagTxt)) flags.push('今日新种');
      if(/前日/.test(tagTxt)) flags.push('新种');
      out.push({
        href: href,
        key: href,
        code: trim(code),
        title: title || trim(code) || '影片',
        date: date,
        flags: flags,
        rawImg: fullImg,
        img: fullImg ? image(fullImg, base) : ''
      });
    }
    return out;
  }

  function parseActresses(html, baseUrl){
    var raw = s(html), base = baseUrl ? origin(baseUrl) : getBase(), out = [], seen = {};
    var re = /<a\b([^>]*)class=["'][^"']*\bavatar-box\b[^"']*["']([^>]*)>([\s\S]*?)<\/a>/ig, m;
    while((m = re.exec(raw)) !== null){
      var attrs = m[1] + ' ' + m[2], inner = m[3];
      var href = abs(attrVal(attrs, 'href'), base);
      if(!href || seen[href]) continue;
      seen[href] = 1;
      var imM = inner.match(/<img\b([^>]*)>/i), imgAttrs = imM ? imM[1] : '';
      var srcRaw = abs(attrVal(imgAttrs, 'src') || attrVal(imgAttrs, 'data-src'), base);
      var name = trim(attrVal(imgAttrs, 'title'));
      if(!name){
        var pM = inner.match(/<div\b[^>]*class=["'][^"']*photo-info[^"']*["'][^>]*>([\s\S]*?)<\/div>/i) || inner.match(/<span\b[^>]*>([\s\S]*?)<\/span>/i);
        if(pM) name = strip(pM[1]);
      }
      if(!name) continue;
      out.push({
        href: href,
        key: href,
        name: name,
        rawImg: srcRaw,
        img: srcRaw ? image(srcRaw, base) : ''
      });
    }
    return out;
  }

  function parseGenres(html, baseUrl){
    var raw = s(html), base = baseUrl ? origin(baseUrl) : getBase(), out = [];
    var re = /<h4\b[^>]*>([\s\S]*?)<\/h4>\s*<div\b[^>]*class=["'][^"']*genre-box[^"']*["'][^>]*>([\s\S]*?)<\/div>/ig, m;
    while((m = re.exec(raw)) !== null){
      var group = strip(m[1]), body = m[2];
      if(!group || /聯絡|联系/.test(group)) continue;
      var aRe = /<a\b([^>]*)href=["']([^"']+)["']([^>]*)>([\s\S]*?)<\/a>/ig, am, items = [], seen = {};
      while((am = aRe.exec(body)) !== null){
        var href = abs(am[2], base), name = strip(am[4]);
        var sm = href.match(/\/genre\/([^\/?#]+)/i), slug = sm ? sm[1] : '';
        if(!href || !name || !slug || seen[slug]) continue;
        seen[slug] = 1;
        items.push({ name: name, slug: slug, href: href });
      }
      if(items.length) out.push({ group: group, items: items });
    }
    return out;
  }

  function parsePagination(html, baseUrl){
    var raw = s(html), pm = raw.match(/<ul\b[^>]*class=["'][^"']*pagination[^"']*["'][^>]*>([\s\S]*?)<\/ul>/i);
    if(!pm) return { current: 1, hasNext: false, maxPage: 1 };
    var body = pm[1], hasNext = /id=["']next["']|下一頁|下一页/i.test(body), current = 1, maxPage = 1;
    var actM = body.match(/<li\b[^>]*class=["'][^"']*\bactive\b[^"']*["'][^>]*>\s*<a[^>]*>(\d+)<\/a>/i);
    if(actM) current = parseInt(actM[1], 10) || 1;
    var nRe = /<a\b[^>]*>(\d+)<\/a>/ig, nm, n;
    while((nm = nRe.exec(body)) !== null){
      n = parseInt(nm[1], 10) || 0;
      if(n > maxPage) maxPage = n;
    }
    return { current: current, hasNext: hasNext, maxPage: maxPage };
  }

  function parseStarBio(html, baseUrl){
    var raw = s(html), base = baseUrl ? origin(baseUrl) : getBase();
    var m = raw.match(/<div\b[^>]*class=["'][^"']*avatar-box[^"']*["'][^>]*>([\s\S]*?)<\/div>\s*<\/div>/i);
    if(!m) m = raw.match(/<div\b[^>]*class=["'][^"']*avatar-box[^"']*["'][^>]*>([\s\S]{0,1200})/i);
    var name = '', avatar = '', attrs = [], alert = '';
    if(m){
      var blk = m[1];
      var imM = blk.match(/<img\b([^>]*)>/i);
      if(imM){
        name = trim(attrVal(imM[1], 'title'));
        avatar = abs(attrVal(imM[1], 'src'), base);
      }
      if(!name){
        var spM = blk.match(/<span\b[^>]*>([\s\S]*?)<\/span>/i);
        if(spM) name = strip(spM[1]);
      }
      var pRe = /<p\b[^>]*>([\s\S]*?)<\/p>/ig, pm;
      while((pm = pRe.exec(blk)) !== null){
        var pt = strip(pm[1]);
        if(pt) attrs.push(pt);
      }
    }
    var am = raw.match(/<div\b[^>]*class=["'][^"']*alert-success[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);
    if(am) alert = strip(am[1]);
    return { name: name, rawImg: avatar, img: avatar ? image(avatar, base) : '', attrs: attrs, alert: alert };
  }

  function magnetBytes(size){
    var m = s(size).match(/([\d.]+)\s*(TiB|GiB|MiB|KiB|TB|GB|MB|KB)/i);
    if(!m) return 0;
    var n = parseFloat(m[1]) || 0, u = m[2].toUpperCase().charAt(0);
    return n * (u==='T' ? 1099511627776 : u==='G' ? 1073741824 : u==='M' ? 1048576 : 1024);
  }

  function parseAjaxMagnets(ajaxHtml){
    var raw = s(ajaxHtml), out = [], seen = {}, trRe = /<tr\b[^>]*>([\s\S]*?)<\/tr>/ig, tr;
    while((tr = trRe.exec(raw)) !== null){
      var row = tr[1];
      var magM = row.match(/(magnet:\?xt=urn:btih:[^"'\s<>]+)/i);
      if(!magM) continue;
      var link = decode(magM[1]).replace(/&amp;/ig, '&').trim();
      if(!link || seen[link]) continue;
      seen[link] = 1;
      var tds = [], tdRe = /<td\b[^>]*>([\s\S]*?)<\/td>/ig, tm;
      while((tm = tdRe.exec(row)) !== null) tds.push(tm[1]);
      var col1 = tds[0] || row, col2 = tds[1] || '', col3 = tds[2] || '';
      var col1Plain = strip(col1);
      var size = strip(col2);
      if(!/\d/.test(size)){
        var sm = strip(row).match(/\b\d+(?:\.\d+)?\s*(?:TiB|GiB|MiB|KiB|TB|GB|MB|KB)\b/i);
        size = sm ? sm[0] : '';
      }
      var date = strip(col3);
      if(!/20\d{2}/.test(date)){
        var dm = strip(row).match(/20\d{2}[-\/.]\d{1,2}[-\/.]\d{1,2}/);
        date = dm ? dm[0].replace(/[\/.]/g, '-') : '';
      }
      var hay = col1 + ' ' + col1Plain;
      var is4k = /4K|2160p|\bUHD\b/i.test(hay);
      var hd = is4k || /高清|FHD|\bHD\b|1080p/i.test(hay);
      var sub = /字幕|中字|CHS|CHT/i.test(hay);
      var title = trim(col1Plain.replace(/\s*(?:包含高清|高清|包含字幕|字幕)\s*/g, ' ').replace(/\s+/g, ' '));
      out.push({
        link: link,
        title: title || '磁力资源',
        size: size,
        bytes: magnetBytes(size),
        date: date,
        is4k: is4k,
        hd: hd,
        sub: sub
      });
    }
    return out;
  }

  function parseDetail(html, url){
    var raw = s(html), base = origin(url), uncensored = /\/uncensored\//i.test(url) || /imgs\/cover\//i.test(raw);
    var d = {
      href: url, key: url, section: uncensored ? 'uncensored' : 'normal',
      title: '', code: '', date: '', duration: '',
      director: [], studio: [], label: [], series: [], genres: [], actors: [],
      cover: '', img: '', samples: [], related: [],
      gid: '', uc: '0', imgVar: '', magnets: []
    };
    var h3 = raw.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i);
    if(h3) d.title = strip(h3[1]);
    if(!d.title){
      var tm = raw.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
      if(tm) d.title = strip(tm[1]).replace(/\s*-\s*JavBus.*$/i, '');
    }
    var scM = raw.match(/<div\b[^>]*class=["'][^"']*screencap[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);
    if(scM){
      var bigA = scM[1].match(/<a\b[^>]*href=["']([^"']+)["']/i);
      var bigImg = scM[1].match(/<img\b[^>]*src=["']([^"']+)["']/i);
      d.cover = abs((bigA && bigA[1]) || (bigImg && bigImg[1]) || '', base);
      d.img = d.cover ? image(d.cover, base) : '';
    }
    var infoM = raw.match(/<div\b[^>]*class=["'][^"']*col-md-3\s+info[^"']*["'][^>]*>([\s\S]*?)<\/div>\s*<\/div>/i) ||
                raw.match(/<div\b[^>]*class=["'][^"']*info[^"']*["'][^>]*>([\s\S]{0,6000})/i);
    var infoHtml = infoM ? infoM[1] : '';
    if(infoHtml){
      var pRe = /<p\b[^>]*>([\s\S]*?)<\/p>/ig, pm;
      function pAnchors(seg){
        var aRe = /<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/ig, am, arr = [];
        while((am = aRe.exec(seg)) !== null){
          var u = abs(am[1], base), nm = strip(am[2]);
          if(u && nm) arr.push({ name: nm, href: u });
        }
        return arr;
      }
      while((pm = pRe.exec(infoHtml)) !== null){
        var pRaw = pm[1], pTxt = strip(pRaw);
        if(/^(?:識別碼|识别码)[:：]/i.test(pTxt)) d.code = trim(pTxt.replace(/^(?:識別碼|识别码)[:：\s]*/i, ''));
        else if(/^(?:發行日期|发行日期)[:：]/i.test(pTxt)) d.date = trim(pTxt.replace(/^(?:發行日期|发行日期)[:：\s]*/i, ''));
        else if(/^(?:長度|长度)[:：]/i.test(pTxt)) d.duration = trim(pTxt.replace(/^(?:長度|长度)[:：\s]*/i, ''));
        else if(/^(?:導演|导演)[:：]/i.test(pTxt)) d.director = pAnchors(pRaw);
        else if(/^(?:製作商|制作商)[:：]/i.test(pTxt)) d.studio = pAnchors(pRaw);
        else if(/^(?:發行商|发行商)[:：]/i.test(pTxt)) d.label = pAnchors(pRaw);
        else if(/^系列[:：]/i.test(pTxt)) d.series = pAnchors(pRaw);
      }
      var gRe = /<span\b[^>]*class=["'][^"']*genre[^"']*["'][^>]*>([\s\S]*?)<\/span>/ig, gm;
      while((gm = gRe.exec(infoHtml)) !== null){
        var ga = gm[1].match(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/i);
        if(ga){
          var gu = abs(ga[1], base), gn = strip(ga[2]);
          if(gu && gn) d.genres.push({ name: gn, href: gu });
        }
      }
    }
    if(!d.code && d.title){
      var cm = d.title.match(/^([A-Za-z0-9][A-Za-z0-9._-]{1,30})/);
      if(cm) d.code = cm[1];
    }

    var avIdx = raw.indexOf('id="avatar-waterfall"');
    if(avIdx < 0) avIdx = raw.indexOf("id='avatar-waterfall'");
    if(avIdx >= 0){
      var avEnd = raw.indexOf('id="sample-waterfall"', avIdx);
      if(avEnd < 0) avEnd = raw.indexOf('id="related-waterfall"', avIdx);
      if(avEnd < 0) avEnd = Math.min(raw.length, avIdx + 12000);
      d.actors = parseActresses(raw.substring(avIdx, avEnd), base);
    }

    var spIdx = raw.indexOf('id="sample-waterfall"');
    if(spIdx < 0) spIdx = raw.indexOf("id='sample-waterfall'");
    if(spIdx >= 0){
      var spEnd = raw.indexOf('id="related-waterfall"', spIdx);
      if(spEnd < 0) spEnd = Math.min(raw.length, spIdx + 24000);
      var spBlk = raw.substring(spIdx, spEnd);
      var sbRe = /<a\b[^>]*class=["'][^"']*sample-box[^"']*["'][^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/ig, sbm, seenS = {};
      while((sbm = sbRe.exec(spBlk)) !== null){
        var fullU = abs(sbm[1], base);
        if(!fullU || seenS[fullU]) continue;
        seenS[fullU] = 1;
        var tiM = sbm[2].match(/<img\b[^>]*src=["']([^"']+)["']/i);
        var thumbU = tiM ? abs(tiM[1], base) : fullU;
        d.samples.push({ full: fullU, thumb: thumbU });
      }
    }

    var relIdx = raw.indexOf('id="related-waterfall"');
    if(relIdx < 0) relIdx = raw.indexOf("id='related-waterfall'");
    if(relIdx >= 0){
      d.related = parseMovies(raw.substring(relIdx, Math.min(raw.length, relIdx + 18000)), base);
    }

    var gM = raw.match(/var\s+gid\s*=\s*['"]?(\d+)['"]?/);
    var uM = raw.match(/var\s+uc\s*=\s*['"]?(\d+)['"]?/);
    var iM = raw.match(/var\s+img\s*=\s*['"]([^'"]+)['"]/);
    if(gM) d.gid = gM[1];
    if(uM) d.uc = uM[1];
    if(iM) d.imgVar = iM[1];
    return d;
  }

  function fetchMagnets(det){
    if(!det || !det.gid) return [];
    var base = origin(det.href || getBase());
    var floor = Math.floor(Math.random() * 900) + 100;
    var ajaxUrl = base + '/ajax/uncledatoolsbyajax.php?gid=' + encodeURIComponent(det.gid) +
      '&lang=zh&img=' + encodeURIComponent(det.imgVar || '') +
      '&uc=' + encodeURIComponent(det.uc || '0') + '&floor=' + floor;
    var html = '';
    try{
      html = s(fetch(ajaxUrl, { timeout: 9000, headers: headers(det.href || (base + '/'), 'existmag=all') }));
    }catch(e){ html = ''; }
    if(!html || html.indexOf('magnet:') < 0){
      var cands = candidateDomains(), i;
      for(i=0;i<cands.length;i++){
        if(cands[i] === base) continue;
        var altAjax = swapOrigin(ajaxUrl, cands[i]);
        try{
          var ah = s(fetch(altAjax, { timeout: 9000, headers: headers(swapOrigin(det.href || (base + '/'), cands[i]), 'existmag=all') }));
          if(ah && ah.indexOf('magnet:') >= 0){ html = ah; break; }
        }catch(e2){}
      }
    }
    return parseAjaxMagnets(html);
  }

  function fetchDetailWithMagnets(url){
    var html = fetchHtml(url);
    var d = parseDetail(html, url);
    d.magnets = fetchMagnets(d);
    return d;
  }

  /* Local User Data + Legacy JSON & Apollo .txt Import Compatibility */
  function readTextFile(path){
    var raw = '';
    try{ if(typeof fetchPC === 'function') raw = s(fetchPC(path) || ''); }catch(e){}
    if(!raw) try{ if(typeof readFile === 'function') raw = s(readFile(path) || ''); }catch(e2){}
    return raw;
  }
  function readJson(path, def){
    try{
      var raw = readTextFile(path);
      if(!raw) return def;
      var j = JSON.parse(raw);
      return (j === undefined || j === null) ? def : j;
    }catch(e){ return def; }
  }
  function writeJson(path, obj){ try{ if(typeof writeFile === 'function') writeFile(path, JSON.stringify(obj)); return true; }catch(e){ return false; } }
  function normalizeKey(u){ return s(u).replace(/^hiker:\/\/empty##/i, '').replace(/#.*$/, '').replace(/\/+$/, ''); }
  function parseLegacyApolloRows(path, isActor){
    var a = readJson(path, []);
    if(!Array.isArray(a) || !a.length) return [];
    var out = [], i;
    for(i=0;i<a.length;i++){
      var parts = s(a[i]).split('@@');
      var title = trim(parts[0]), imgRaw = s(parts[1]).split('@headers=')[0], href = normalizeKey(parts[2] || '');
      if(!href) continue;
      if(isActor) out.push({ key: href, href: href, name: title || '演员', rawImg: imgRaw, img: imgRaw ? image(imgRaw, href) : '' });
      else out.push({ key: href, href: href, title: title || '影片', code: '', rawImg: imgRaw, img: imgRaw ? image(imgRaw, href) : '' });
    }
    return out;
  }
  function favoriteVideos(){
    var a = readJson(FAV_VIDEO_PATH, []);
    if(!Array.isArray(a)) a = [];
    if(!a.length){
      var leg = parseLegacyApolloRows(LEGACY_APOLLO_VIDEO, false);
      if(leg.length){ writeJson(FAV_VIDEO_PATH, leg); return leg; }
    }
    return a;
  }
  function isFavoriteVideo(key){
    var nk = normalizeKey(key), a = favoriteVideos(), i;
    for(i=0;i<a.length;i++) if(a[i] && normalizeKey(a[i].key || a[i].href) === nk) return true;
    return false;
  }
  function toggleFavoriteVideo(item){
    item = item || {};
    var nk = normalizeKey(item.key || item.href), a = favoriteVideos(), out = [], found = false, i;
    if(!nk) return false;
    for(i=0;i<a.length;i++){
      if(a[i] && normalizeKey(a[i].key || a[i].href) === nk){ found = true; continue; }
      out.push(a[i]);
    }
    if(!found){ item.key = nk; item.href = nk; item.savedAt = Date.now(); out.unshift(item); }
    writeJson(FAV_VIDEO_PATH, out.slice(0, 600));
    return !found;
  }
  function favoriteActors(){
    var a = readJson(FAV_ACTOR_PATH, []);
    if(!Array.isArray(a)) a = [];
    if(!a.length){
      var leg = parseLegacyApolloRows(LEGACY_APOLLO_ACTOR, true);
      if(leg.length){ writeJson(FAV_ACTOR_PATH, leg); return leg; }
    }
    return a;
  }
  function isFavoriteActor(key){
    var nk = normalizeKey(key), a = favoriteActors(), i;
    for(i=0;i<a.length;i++) if(a[i] && normalizeKey(a[i].key || a[i].href) === nk) return true;
    return false;
  }
  function toggleFavoriteActor(item){
    item = item || {};
    var nk = normalizeKey(item.key || item.href), a = favoriteActors(), out = [], found = false, i;
    if(!nk) return false;
    for(i=0;i<a.length;i++){
      if(a[i] && normalizeKey(a[i].key || a[i].href) === nk){ found = true; continue; }
      out.push(a[i]);
    }
    if(!found){ item.key = nk; item.href = nk; item.savedAt = Date.now(); out.unshift(item); }
    writeJson(FAV_ACTOR_PATH, out.slice(0, 400));
    return !found;
  }
  function historyList(){ var a = readJson(HISTORY_PATH, []); return Array.isArray(a) ? a : []; }
  function touchHistory(item){
    if(!item || (!item.key && !item.href)) return;
    var nk = normalizeKey(item.key || item.href), a = historyList(), out = [], i;
    for(i=0;i<a.length;i++) if(!a[i] || normalizeKey(a[i].key || a[i].href) !== nk) out.push(a[i]);
    item.key = nk; item.href = nk; item.visitedAt = Date.now();
    out.unshift(item);
    writeJson(HISTORY_PATH, out.slice(0, 300));
  }
  function searchHistory(){
    try{ var a = JSON.parse(getItem(SEARCH_HISTORY_KEY, '[]') || '[]'); return Array.isArray(a) ? a : []; }catch(e){ return []; }
  }
  function pushSearchHistory(q){
    q = trim(q); if(!q) return;
    var a = searchHistory(), out = [q], i;
    for(i=0;i<a.length;i++) if(s(a[i]) !== q) out.push(s(a[i]));
    try{ setItem(SEARCH_HISTORY_KEY, JSON.stringify(out.slice(0, 16))); }catch(e){}
  }
  function clearSearchHistory(){ try{ setItem(SEARCH_HISTORY_KEY, '[]'); }catch(e){} }

  function layoutKey(name){ return 'javbus_layout_' + name; }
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
      { id:'123av',      name:'123AV',    color:'#DC2626', icon:fallbackIcon, searchUrl:function(c){ return 'https://123av.com/zh/search?keyword=' + encodeURIComponent(c); } },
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
            title: '‘‘’’<b><font color="#DC2626">▍</font> JAV 聚合在线播放</b> <small><font color="#64748B">(' + list.length + ' 源 · 内置兜底)</font></small>',
            col_type: 'text_1',
            url: 'hiker://empty',
            extra: { lineVisible: false }
          });
        }
        for(var i=0;i<list.length;i++){
          var p = list[i], su = p.searchUrl(c), lc = [];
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
        title: '‘‘’’<small><font color="#64748B">💡 提示：在「我的规则仓库 → 工具」安装「JAV 聚合播放引擎」可自动解锁免嗅探极速解析</font></small>',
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
        title: '‘‘’’<b><font color="#DC2626">▍</font> 自定义搜索</b> <small><font color="#64748B">' + q + '</font></small>',
        desc: '点击管理 →',
        col_type: 'text_1',
        url: page('javbusCustomSearchSettings', {}),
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
    setPageTitle('JavBus · 自定义搜索');
    d.push(section('自定义搜索配置', '格式：显示名@@小程序名@@图片链接'));
    d.push({
      title: '配置说明',
      desc: '格式：显示名@@小程序名@@图片链接\n小程序名留空 = 海阔全局聚搜。\n影片详情页自动优先使用「识别码」检索，无识别码时使用片名。',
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
        try{ cfg = JSON.parse(getItem('javbus_custom_search_v1', '')); if(!cfg||typeof cfg!=='object') throw 0; }catch(e){ cfg = { mode:'scroll_button', items:[] }; }
        if(!Array.isArray(cfg.items)) cfg.items = [];
        if(!cfg.mode) cfg.mode = 'scroll_button';
        if(cfg.items.some(function(x){ return String(x.title||'') === o.title; })) return 'toast://显示名已存在，请用修改';
        cfg.items.push(o);
        setItem('javbus_custom_search_v1', JSON.stringify(cfg));
        refreshPage(false);
        return 'toast://添加成功';
      })
    });
    d.push({
      title: '✎ 修改',
      col_type: 'text_3',
      url: $(c.items.map(function(x){ return x.title; }), 2, '选择要修改的搜索').select(function(){
        var name = input, cfg;
        try{ cfg = JSON.parse(getItem('javbus_custom_search_v1', '')); }catch(e){ cfg = { mode:'scroll_button', items:[] }; }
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
          try{ c2 = JSON.parse(getItem('javbus_custom_search_v1', '')); }catch(e2){ c2 = { mode:'scroll_button', items:[] }; }
          if(!c2 || !Array.isArray(c2.items) || i2 < 0 || i2 >= c2.items.length) return 'toast://配置已变化，请重试';
          if(c2.items.some(function(x, ix){ return ix !== i2 && String(x.title||'') === o.title; })) return 'toast://显示名已存在';
          c2.items[i2] = o;
          setItem('javbus_custom_search_v1', JSON.stringify(c2));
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
          try{ cfg = JSON.parse(getItem('javbus_custom_search_v1', '')); }catch(e){ cfg = { mode:'scroll_button', items:[] }; }
          if(!cfg || !Array.isArray(cfg.items)) return 'toast://配置不存在';
          cfg.items = cfg.items.filter(function(x){ return String(x.title||'') !== String(n2); });
          setItem('javbus_custom_search_v1', JSON.stringify(cfg));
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
          try{ cfg = JSON.parse(getItem('javbus_custom_search_v1', '')); }catch(e){ cfg = { mode:'scroll_button', items:[] }; }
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
          setItem('javbus_custom_search_v1', JSON.stringify(cfg));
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
        try{ cfg = JSON.parse(getItem('javbus_custom_search_v1', '')); }catch(e){ cfg = { mode:'scroll_button', items:[] }; }
        if(!cfg || typeof cfg !== 'object') cfg = { mode:'scroll_button', items:[] };
        if(!Array.isArray(cfg.items)) cfg.items = [];
        cfg.mode = vals[i < 0 ? 0 : i];
        setItem('javbus_custom_search_v1', JSON.stringify(cfg));
        refreshPage(false);
        return 'toast://样式已保存';
      })
    });
    d.push({
      title: '清空自定义搜索',
      col_type: 'text_center_1',
      url: $('确定清空全部自定义搜索？').confirm(function(){
        setItem('javbus_custom_search_v1', '');
        refreshPage(false);
        return 'toast://已清空';
      })
    });
    setResult(d);
  }

  /* ============================================================================
   * CRIMSON-OBSIDIAN TIANKONG UI COMPONENTS (#111827 / #DC2626)
   * ============================================================================ */
  function section(title, sub){
    return {
      title: '‘‘’’<b><font color="#DC2626">▍</font> ' + title + '</b>',
      desc: sub ? ('‘‘’’<small><font color="#64748B">' + sub + '</font></small>') : '',
      col_type: 'text_1',
      url: 'hiker://empty',
      extra: { lineVisible: false }
    };
  }
  function chip(label, active, url, col, extraOpts){
    var ex = { backgroundColor: active ? '#FEF2F2' : '', lineVisible: false };
    if(extraOpts && extraOpts.longClick) ex.longClick = extraOpts.longClick;
    return {
      title: active ? ('‘‘’’<b><font color="#DC2626">' + label + '</font></b>') : label,
      col_type: col || 'scroll_button',
      url: url,
      extra: ex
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
  function pageOffset(jumpKey, pageNo){
    var jp = parseInt(getMyVar(jumpKey, ''), 10) || 0;
    if(jp > 0) return jp + Math.max(0, (parseInt(pageNo, 10) || 1) - 1);
    return parseInt(pageNo, 10) || 1;
  }
  function jumpLongClicks(jumpKey, maxPage, codeCopy){
    var arr = [];
    if(jumpKey){
      arr.push({
        title: '【跳页】' + (maxPage > 1 ? ('当前可见最大 ' + maxPage + ' 页 · ') : '') + '指定页码',
        js: $.toString(function(jk){
          return $('', '输入目标页码（如 1、5、12）').input(function(jk2){
            var n = parseInt(String(input||'').trim(), 10);
            if(!n || n < 1) return 'toast://请输入 >= 1 的整数页码';
            putMyVar(jk2, n === 1 ? '' : String(n));
            refreshPage(false);
            return 'toast://已跳转到第 ' + n + ' 页';
          }, jk);
        }, jumpKey)
      });
      arr.push({
        title: '回到第 1 页',
        js: $.toString(function(jk){ putMyVar(jk, ''); refreshPage(false); return 'toast://已回到第 1 页'; }, jumpKey)
      });
    }
    arr.push({
      title: '切换磁力筛选（全部 / 已有磁力）',
      js: $.toString(function(){ var m = $.require('javbus').toggleMagMode(); refreshPage(false); return 'toast://已切换：' + (m==='existmag=all'?'全部影片':'仅看已有磁力'); })
    });
    if(codeCopy){
      arr.push({ title: '复制识别码 · ' + codeCopy, js: $.toString(function(c){ return 'copy://' + c; }, codeCopy) });
    }
    return arr;
  }

  function movieCard(m, layoutPageKey, jumpKey, maxPage){
    var bits = [];
    if(m.code) bits.push(s(m.code).toUpperCase());
    if(m.flags && m.flags.length) bits.push(m.flags.join('/'));
    if(m.date) bits.push(m.date);
    var pic = m.img || (m.rawImg ? image(m.rawImg, m.href) : localIcon('logo'));
    return {
      title: m.title || m.code || '影片',
      desc: bits.join(' · '),
      pic_url: pic,
      img: pic,
      col_type: layoutCol(layoutPageKey || 'home', 'movie_2'),
      url: page('javbusDetail', { u: m.href, code: m.code || '' }),
      extra: { lineVisible: false, pageTitle: s(m.code || m.title || '影片详情'), longClick: jumpLongClicks(jumpKey, maxPage, m.code) }
    };
  }

  function renderMagnetRows(d, mags, limit){
    var max = (limit && limit > 0) ? Math.min(limit, mags.length) : mags.length;
    for(var i=0;i<max;i++){
      var m = mags[i], tags = [];
      if(m.sub) tags.push('字幕');
      if(m.is4k) tags.push('4K');
      else if(m.hd) tags.push('高清');
      var meta = [m.size, m.date].filter(Boolean).join(' · ');
      d.push({
        title: (tags.length ? ('‘‘’’<b><font color="#DC2626">[' + tags.join('·') + ']</font></b> ') : '') + (m.title || '磁力资源'),
        desc: (meta ? (meta + ' · ') : '') + '点击复制 · 长按调用 115 / 迅雷 / PikPak / 光鸭 / 123云盘',
        col_type: 'text_1',
        url: 'copy://' + m.link,
        extra: { lineVisible: true, longClick: magnetLongClicks(m.link) }
      });
    }
  }

  function searchBox(isHome){
    return {
      title: '搜索',
      desc: '输入识别码（如 SSIS-001）、片名或女优名',
      col_type: 'input',
      url: isHome
        ? "(function(){var w=String(input||'').trim();if(!w)return 'toast://请输入关键词';putMyVar('javbus_search_kw',w);return 'hiker://page/javbusSearch?rule=&simple=true&p=fypage&kw='+encodeURIComponent(w);})()"
        : "(function(){var w=String(input||'').trim();putMyVar('javbus_search_kw',w);refreshPage(false);return 'hiker://empty';})()",
      extra: { defaultValue: isHome ? '' : param('kw', getMyVar('javbus_search_kw', '')), titleVisible: true, onChange: $.toString(function(){}) }
    };
  }

  /* ============================================================================
   * PAGES (16 Routes)
   * ============================================================================ */
  function home(){
    var d = [], p = currentPage(), defType = getItem(DEFAULT_TYPE_KEY, 'normal') || 'normal';
    var sec = getMyVar('javbus_home_sec', defType), jumpKey = 'javbus_jump_home';
    var curP = pageOffset(jumpKey, p);
    setPageTitle('JavBus');
    if(p === 1){
      d.push(searchBox(true));
      d.push({ title:'类别', pic_url:localIcon('genre'),    col_type:'icon_5', url:page('javbusGenres', {}),   extra:{lineVisible:false} });
      d.push({ title:'女优', pic_url:localIcon('actress'),  col_type:'icon_5', url:page('javbusActors', {}),   extra:{lineVisible:false} });
      d.push({ title:'搜索', pic_url:localIcon('search'),   col_type:'icon_5', url:page('javbusSearch', {}),   extra:{lineVisible:false} });
      d.push({ title:'我的', pic_url:localIcon('mine'),     col_type:'icon_5', url:page('javbusMine', {}),     extra:{lineVisible:false} });
      d.push({ title:'设置', pic_url:localIcon('settings'), col_type:'icon_5', url:page('javbusSettings', {}), extra:{lineVisible:false} });

      d.push(chip('有码', sec === 'normal', stateRefresh('javbus_home_sec', 'normal', [jumpKey]), 'scroll_button'));
      d.push(chip('无码', sec === 'uncensored', stateRefresh('javbus_home_sec', 'uncensored', [jumpKey]), 'scroll_button'));
      d.push({
        title: (getMagMode() === 'existmag=mag' ? '🧲 仅看有磁' : '🌐 全部影片'),
        col_type: 'scroll_button',
        url: $('#noLoading#').lazyRule(function(){ var m = $.require('javbus').toggleMagMode(); refreshPage(false); return 'toast://已切换：' + (m==='existmag=all'?'全部影片':'仅看有磁'); }),
        extra: { backgroundColor: '#FEF2F2', lineVisible: false }
      });
      d.push({
        title: '视图 · ' + layoutLabel(layoutCol('home', 'movie_2')),
        col_type: 'scroll_button',
        url: $('#noLoading#').lazyRule(function(){ $.require('javbus').cycleLayout('home'); refreshPage(false); return 'hiker://empty'; }),
        extra: { lineVisible: false }
      });
    }

    var rootUrl = getBase() + (sec === 'uncensored' ? '/uncensored' : '/');
    var target = buildPagedUrl(rootUrl, curP), html = fetchHtml(target), items = parseMovies(html, target), pg = parsePagination(html, target);
    if(p === 1){
      d.push(section((sec === 'uncensored' ? '无码' : '有码') + '精选 · ' + magLabel(), '第 ' + curP + (pg.maxPage > 1 ? ('/' + pg.maxPage) : '') + ' 页 · ' + items.length + ' 部 · 长按卡片可跳页'));
    }
    if(!items.length && p === 1){
      d.push(emptyCard('暂未解析到影片', '若网络波动或域名受限，请点右上「设置」一键测速切换域名\n地址：' + target));
    }else{
      for(var i=0;i<items.length;i++) d.push(movieCard(items[i], 'home', jumpKey, pg.maxPage));
    }
    setResult(d);
  }

  function detail(){
    var d = [], url = safeDecode(param('u', ''));
    if(!url){ setPageTitle('JavBus 详情'); setResult([emptyCard('缺少影片地址', '请从列表重新进入')]); return; }
    var x = fetchDetailWithMagnets(url), saved = isFavoriteVideo(x.key), code = s(x.code).toUpperCase();
    var metaBits = [code, x.date, x.duration].filter(Boolean);
    setPageTitle(code || x.title || '影片详情');
    touchHistory({ key: x.key, href: x.href, title: x.title, code: x.code, date: x.date, img: x.img, rawImg: x.cover, flags: [] });

    /* Hero Banner + Long-Press Translate / Copy / Web */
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
          { title: '复制标题', js: $.toString(function(t){ return 'copy://' + t; }, heroTitle) },
          { title: '百度翻译标题', js: $.toString(function(t){ return 'x5://https://fanyi.baidu.com/#jp/zh/' + encodeURIComponent(t); }, heroTitle) },
          { title: 'DeepL 翻译标题', js: $.toString(function(t){ return 'x5://https://www.deepl.com/zh/translator-mobile#ja/zh/' + encodeURIComponent(t); }, heroTitle) },
          { title: '谷歌翻译标题', js: $.toString(function(t){ return 'x5://https://translate.google.com/?hl=zh-CN&sl=ja&tl=zh-CN&text=' + encodeURIComponent(t); }, heroTitle) }
        ]
      }
    });

    /* 4-Column Quick Actions */
    d.push({
      title: saved ? '★ 已收藏' : '☆ 收藏',
      col_type: 'text_4',
      url: $('#noLoading#').lazyRule(function(item){
        var ok = $.require('javbus').toggleFavoriteVideo(item);
        refreshPage(false);
        return 'toast://' + (ok ? '已加入本地收藏' : '已取消收藏');
      }, { key:x.key, href:x.href, title:x.title, code:x.code, date:x.date, img:x.img, rawImg:x.cover, flags:[] })
    });
    d.push({
      title: '▶ 更多播放',
      col_type: 'text_4',
      url: page('javbusMorePlay', { u: url, code: code, title: x.title || '' }),
      extra: { javbus_code: code, javbus_url: url, javbus_title: x.title || '' }
    });
    d.push({
      title: '🧲 磁力(' + x.magnets.length + ')',
      col_type: 'text_4',
      url: page('javbusMagnets', { u: url })
    });
    d.push({
      title: '🖼 剧照(' + x.samples.length + ')',
      col_type: 'text_4',
      url: x.samples.length ? ('pics://' + x.samples.map(function(sp){ return image(sp.full, url); }).join('&&')) : page('javbusPreview', { u: url })
    });

    /* 1. Shared JAV 聚合播放引擎 */
    if(code){
      renderPlaybackSection(d, code, { showHeader: true, col_type: 'icon_5' });
    }else{
      d.push(emptyCard('未识别番号', '可通过下方自定义搜索按片名检索'));
    }

    /* 2. Custom Search */
    customSearchSection(d, code || x.title, { showHeader: true });

    /* 3. Movie Archive Metadata */
    d.push(section('影片档案', metaBits.join(' · ') || '点击番号可复制'));
    if(code) d.push({ title: '识别码 · ' + code, col_type: 'scroll_button', url: 'copy://' + code, extra: { backgroundColor: '#FEF2F2', lineVisible: false } });
    if(x.date) d.push({ title: '日期 · ' + x.date, col_type: 'scroll_button', url: 'hiker://empty', extra: { lineVisible: false } });
    if(x.duration) d.push({ title: '时长 · ' + x.duration, col_type: 'scroll_button', url: 'hiker://empty', extra: { lineVisible: false } });
    d.push({ title: '🌐 原网页', col_type: 'scroll_button', url: 'web://' + url, extra: { lineVisible: false } });

    function entityChips(label, arr){
      if(!arr || !arr.length) return;
      for(var i=0;i<arr.length;i++){
        var it = arr[i];
        d.push({
          title: label + ' · ' + it.name,
          col_type: 'scroll_button',
          url: page('javbusFilter', { u: it.href, name: it.name }),
          extra: { lineVisible: false, pageTitle: it.name }
        });
      }
    }
    entityChips('导演', x.director);
    entityChips('制作商', x.studio);
    entityChips('发行商', x.label);
    entityChips('系列', x.series);

    if(x.actors && x.actors.length){
      d.push(section('出演女优', x.actors.length + ' 位 · 点击查看个人资料与全部作品'));
      for(var ai=0;ai<x.actors.length;ai++){
        var ac = x.actors[ai];
        d.push({
          title: ac.name,
          pic_url: ac.img || localIcon('actress'),
          img: ac.img || localIcon('actress'),
          col_type: 'icon_small_4',
          url: page('javbusActor', { u: ac.href, name: ac.name, img: ac.rawImg || '' }),
          extra: {
            lineVisible: false, pageTitle: ac.name,
            longClick: [
              { title: '复制女优名', js: $.toString(function(nm){ return 'copy://' + nm; }, ac.name) },
              { title: '搜女优作品', js: $.toString(function(pu){ return pu; }, page('javbusSearch', { kw: ac.name })) }
            ]
          }
        });
      }
    }

    if(x.genres && x.genres.length){
      d.push(section('影片类别', x.genres.length + ' 项 · 点击进入同类作品'));
      for(var gi=0;gi<x.genres.length;gi++){
        d.push({
          title: x.genres[gi].name,
          col_type: 'flex_button',
          url: page('javbusFilter', { u: x.genres[gi].href, name: x.genres[gi].name }),
          extra: { lineVisible: false, pageTitle: x.genres[gi].name }
        });
      }
    }

    /* 4. Magnets Preview */
    d.push(section('磁力链接 · 共 ' + x.magnets.length + ' 条', '点击复制 · 长按调用 115 / 迅雷 / PikPak / 光鸭 / 123云盘'));
    if(x.magnets.length){
      renderMagnetRows(d, x.magnets, 6);
      if(x.magnets.length > 6){
        d.push({ title: '‘‘’’<b><font color="#DC2626">查看全部 ' + x.magnets.length + ' 条磁力（中字/高清/4K 筛选 & 排序）→</font></b>', col_type: 'text_center_1', url: page('javbusMagnets', { u: url }), extra: { backgroundColor: '#FEF2F2', lineVisible: false } });
      }
    }else{
      d.push(emptyCard('暂未获取到磁力链接', '该影片可能尚未出种，可点击上方「▶ 更多播放」或「自定义搜索」'));
    }

    /* 5. Full-Resolution Samples */
    if(x.samples && x.samples.length){
      var fullPics = 'pics://' + x.samples.map(function(sp){ return image(sp.full, url); }).join('&&');
      d.push({
        title: '‘‘’’<b><font color="#DC2626">▍</font> 高清样品图像</b>',
        desc: '共 ' + x.samples.length + ' 张原图 · 点击全屏连看 →',
        col_type: 'text_1',
        url: fullPics,
        extra: { lineVisible: false }
      });
      for(var si=0;si<Math.min(6, x.samples.length);si++){
        var iu = image(x.samples[si].thumb, url);
        d.push({ title: '剧照 ' + (si + 1), pic_url: iu, img: iu, col_type: 'pic_3', url: fullPics, extra: { lineVisible: false } });
      }
      if(x.samples.length > 6){
        d.push({ title: '查看全部 ' + x.samples.length + ' 张剧照大图', col_type: 'text_center_1', url: page('javbusPreview', { u: url }), extra: { lineVisible: false } });
      }
    }

    /* 6. Related Movies */
    if(x.related && x.related.length){
      d.push(section('同类推荐', x.related.length + ' 部相关作品'));
      for(var ri=0;ri<x.related.length;ri++) d.push(movieCard(x.related[ri], 'detail_related', '', 1));
    }
    setResult(d);
  }

  function morePlay(){
    var d = [], code = trim(param('code', param('javbus_code', ''))).toUpperCase();
    var url = safeDecode(param('u', param('javbus_url', '')));
    var title = safeDecode(param('title', param('javbus_title', '')));
    setPageTitle('播放中心 · ' + (code || title || 'JavBus'));
    if(code){
      d.push({ title: '播放中心 · ' + code, desc: '点击复制识别码', col_type: 'text_1', url: 'copy://' + code, extra: { lineVisible: false } });
      renderPlaybackSection(d, code, { showHeader: true, col_type: 'icon_5' });
    }else{
      d.push(emptyCard('缺少识别码', '无法匹配第三方在线播放源'));
    }
    if(url) d.push({ title: '返回影片详情与磁力列表', col_type: 'text_1', url: page('javbusDetail', { u: url }), extra: { lineVisible: false } });
    customSearchSection(d, code || title, { showHeader: true });
    d.push({ title: '自定义搜索设置', desc: '管理第三方规则搜索与图标', col_type: 'text_1', url: page('javbusCustomSearchSettings', {}), extra: { lineVisible: false } });
    setResult(d);
  }

  function magnets(){
    var d = [], url = safeDecode(param('u', ''));
    if(!url){ setPageTitle('磁力列表'); setResult([emptyCard('缺少影片地址')]); return; }
    var x = fetchDetailWithMagnets(url), flt = s(getMyVar('javbus_mag_flt', 'all') || 'all'), sortMode = s(getMyVar('javbus_mag_sort', 'default') || 'default');
    setPageTitle('磁力 · ' + (s(x.code).toUpperCase() || '列表'));
    var all = x.magnets || [], cSub = 0, c4k = 0, cHd = 0;
    for(var i=0;i<all.length;i++){
      if(all[i].sub) cSub++;
      if(all[i].is4k) c4k++;
      if(all[i].hd) cHd++;
    }
    d.push(section('磁力筛选 · 共 ' + all.length + ' 条', '长按任意条目可直连 115 / 迅雷 / PikPak / 光鸭 / 123云盘'));
    var flts = [['all','全部 ('+all.length+')'],['sub','字幕 ('+cSub+')'],['hd','高清 ('+cHd+')'],['4k','4K ('+c4k+')']];
    for(var fi=0;fi<flts.length;fi++) d.push(chip(flts[fi][1], flt === flts[fi][0], stateRefresh('javbus_mag_flt', flts[fi][0]), 'scroll_button'));
    d.push(chip(sortMode==='size'?'按大小↓✓':'按大小排序', sortMode==='size', stateRefresh('javbus_mag_sort', sortMode==='size'?'default':'size'), 'scroll_button'));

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
    var html = fetchHtml(url), x = parseDetail(html, url), code = s(x.code).toUpperCase();
    setPageTitle('高清剧照 · ' + (code || '预览'));
    d.push(section('高清样品图像', x.samples.length + ' 张 · 点击可左右全屏滑看'));
    if(!x.samples.length){ d.push(emptyCard('暂无样品图像')); setResult(d); return; }
    var gallery = 'pics://' + x.samples.map(function(sp){ return image(sp.full, url); }).join('&&');
    for(var i=0;i<x.samples.length;i++){
      var iu = image(x.samples[i].full, url);
      d.push({ title: (code || '预览') + ' · ' + (i + 1) + '/' + x.samples.length, pic_url: iu, img: iu, url: gallery, col_type: 'pic_1_full', extra: { lineVisible: false } });
    }
    setResult(d);
  }

  function genreUrl(sec, slugs, pageNo){
    var b = getBase(), prefix = (sec === 'uncensored' ? '/uncensored' : '');
    if(!slugs || !slugs.length) return buildPagedUrl(b + prefix + (prefix ? '' : '/'), pageNo);
    return buildPagedUrl(b + prefix + '/genre/' + slugs.join('-'), pageNo);
  }

  function genres(){
    var d = [], p = currentPage(), sec = getMyVar('javbus_genre_sec', 'normal'), jumpKey = 'javbus_jump_genre';
    var selKey = 'javbus_genre_sel_' + sec, expKey = 'javbus_genre_grp_' + sec;
    var rawSel = trim(getMyVar(selKey, ''));
    var sel = rawSel ? rawSel.split('-').filter(Boolean) : [];
    var curP = pageOffset(jumpKey, p);
    setPageTitle('JavBus · 多标签组合筛选');

    if(p === 1){
      var gRoot = getBase() + (sec === 'uncensored' ? '/uncensored/genre' : '/genre');
      var gHtml = fetchHtml(gRoot), groups = parseGenres(gHtml, gRoot);
      d.push(chip('有码类别', sec === 'normal', stateRefresh('javbus_genre_sec', 'normal', [jumpKey]), 'scroll_button'));
      d.push(chip('无码类别', sec === 'uncensored', stateRefresh('javbus_genre_sec', 'uncensored', [jumpKey]), 'scroll_button'));
      d.push({
        title: (getMagMode() === 'existmag=mag' ? '🧲 仅看有磁' : '🌐 全部影片'),
        col_type: 'scroll_button',
        url: $('#noLoading#').lazyRule(function(){ var m = $.require('javbus').toggleMagMode(); refreshPage(false); return 'toast://已切换：' + (m==='existmag=all'?'全部影片':'仅看有磁'); }),
        extra: { lineVisible: false }
      });
      if(sel.length){
        d.push(chip('↺ 清空已选 (' + sel.length + ')', false, stateRefresh(selKey, '', [jumpKey]), 'scroll_button'));
      }
      var activeGrp = getMyVar(expKey, groups.length ? groups[0].group : 'all');
      if(groups.length){
        d.push(chip('全部展开 (' + groups.length + ')', activeGrp === 'all', stateRefresh(expKey, 'all'), 'scroll_button'));
        for(var gi=0;gi<groups.length;gi++){
          d.push(chip(groups[gi].group + ' (' + groups[gi].items.length + ')', activeGrp === groups[gi].group, stateRefresh(expKey, groups[gi].group), 'scroll_button'));
        }
        for(var gj=0;gj<groups.length;gj++){
          var grp = groups[gj];
          if(activeGrp !== 'all' && activeGrp !== grp.group) continue;
          d.push(section(grp.group, grp.items.length + ' 个标签 · 支持多选组合'));
          for(var oi=0;oi<grp.items.length;oi++){
            var it = grp.items[oi], active = sel.indexOf(it.slug) >= 0;
            d.push(chip((active ? '✓ ' : '') + it.name, active, $('#noLoading#').lazyRule(function(sk, jk, slug){
              var cur = String(getMyVar(sk, '') || '').split('-').filter(Boolean);
              var idx = cur.indexOf(slug);
              if(idx >= 0) cur.splice(idx, 1);
              else cur.push(slug);
              putMyVar(sk, cur.join('-'));
              putMyVar(jk, '');
              refreshPage(false);
              return 'hiker://empty';
            }, selKey, jumpKey, it.slug), 'flex_button'));
          }
        }
      }
    }

    var target = genreUrl(sec, sel, curP), html = fetchHtml(target), items = parseMovies(html, target), pg = parsePagination(html, target);
    if(p === 1){
      d.push(section('筛选结果 · ' + (sel.length ? ('已选 ' + sel.length + ' 项组合') : '本区最新'), '第 ' + curP + (pg.maxPage > 1 ? ('/' + pg.maxPage) : '') + ' 页 · ' + items.length + ' 部'));
    }
    if(!items.length && p === 1) d.push(emptyCard('当前组合暂无匹配影片', '可取消部分标签或切换「全部影片」磁力模式'));
    else for(var mi=0;mi<items.length;mi++) d.push(movieCard(items[mi], 'genres', jumpKey, pg.maxPage));
    setResult(d);
  }

  function actors(){
    var d = [], p = currentPage(), sec = getMyVar('javbus_act_sec', 'normal'), jumpKey = 'javbus_jump_act';
    var curP = pageOffset(jumpKey, p);
    setPageTitle('JavBus · 演员库');
    if(p === 1){
      d.push(chip('有码女优', sec === 'normal', stateRefresh('javbus_act_sec', 'normal', [jumpKey]), 'scroll_button'));
      d.push(chip('无码女优', sec === 'uncensored', stateRefresh('javbus_act_sec', 'uncensored', [jumpKey]), 'scroll_button'));
    }
    var rootUrl = getBase() + (sec === 'uncensored' ? '/uncensored/actresses' : '/actresses');
    var target = buildPagedUrl(rootUrl, curP), html = fetchHtml(target), list = parseActresses(html, target), pg = parsePagination(html, target);
    if(p === 1){
      d.push(section((sec === 'uncensored' ? '无码' : '有码') + '女优名录', '第 ' + curP + (pg.maxPage > 1 ? ('/' + pg.maxPage) : '') + ' 页 · 本页 ' + list.length + ' 位 · 长按可跳页'));
    }
    var jLc = jumpLongClicks(jumpKey, pg.maxPage, '');
    for(var i=0;i<list.length;i++){
      var it = list[i];
      d.push({
        title: it.name,
        pic_url: it.img || localIcon('actress'),
        img: it.img || localIcon('actress'),
        col_type: layoutCol('actors', 'card_pic_3'),
        url: page('javbusActor', { u: it.href, name: it.name, img: it.rawImg || '' }),
        extra: { lineVisible: false, pageTitle: it.name, longClick: jLc }
      });
    }
    if(!list.length && p === 1) d.push(emptyCard('未获取到女优列表', target));
    setResult(d);
  }

  function actor(){
    var d = [], p = currentPage(), url = safeDecode(param('u', '')), name = safeDecode(param('name', '')), fbImg = safeDecode(param('img', ''));
    url = normalizeKey(url);
    if(!url){ setPageTitle('演员资料'); setResult([emptyCard('缺少地址')]); return; }
    var jumpKey = 'javbus_jump_actor_' + encodeURIComponent(url).slice(0, 16), curP = pageOffset(jumpKey, p);
    var target = buildPagedUrl(url, curP), html = fetchHtml(target), items = parseMovies(html, target), pg = parsePagination(html, target);
    if(p === 1){
      var bio = parseStarBio(html, target), displayName = bio.name || name || '女优档案', pic = bio.img || (fbImg ? image(fbImg, target) : localIcon('actress'));
      setPageTitle(displayName);
      var fav = isFavoriteActor(url);
      d.push({
        title: '‘‘’’<b>' + displayName + '</b>',
        desc: bio.attrs.join(' · ') || bio.alert || '点击查看全部出演作品',
        pic_url: pic,
        img: pic,
        col_type: 'movie_1_vertical_pic_blur',
        extra: { gradient: true, lineVisible: false, longClick: jumpLongClicks(jumpKey, pg.maxPage, '') }
      });
      d.push({
        title: fav ? '★ 已收藏演员' : '☆ 收藏演员',
        col_type: 'text_3',
        url: $('#noLoading#').lazyRule(function(item){
          var ok = $.require('javbus').toggleFavoriteActor(item);
          refreshPage(false);
          return 'toast://' + (ok ? '已加入演员收藏' : '已取消演员收藏');
        }, { key: url, href: url, name: displayName, rawImg: bio.rawImg || fbImg, img: pic })
      });
      d.push({
        title: getMagMode() === 'existmag=mag' ? '🧲 已有磁力' : '🌐 全部影片',
        col_type: 'text_3',
        url: $('#noLoading#').lazyRule(function(){ var m = $.require('javbus').toggleMagMode(); refreshPage(false); return 'toast://已切换：' + (m==='existmag=all'?'全部影片':'仅看已有磁力'); })
      });
      d.push({
        title: '视图 · ' + layoutLabel(layoutCol('actor', 'movie_2')),
        col_type: 'text_3',
        url: $('#noLoading#').lazyRule(function(){ $.require('javbus').cycleLayout('actor'); refreshPage(false); return 'hiker://empty'; })
      });
      if(bio.alert) d.push(section(displayName + ' 作品', bio.alert + ' · 第 ' + curP + (pg.maxPage > 1 ? ('/' + pg.maxPage) : '') + ' 页'));
    }
    if(!items.length && p === 1) d.push(emptyCard('该演员当前条件下暂无作品', '可点击上方「全部影片」切换无磁力模式'));
    else for(var i=0;i<items.length;i++) d.push(movieCard(items[i], 'actor', jumpKey, pg.maxPage));
    setResult(d);
  }

  function filter(){
    var d = [], p = currentPage(), url = safeDecode(param('u', '')), name = safeDecode(param('name', '影片列表'));
    url = normalizeKey(url);
    if(!url){ setPageTitle('分类列表'); setResult([emptyCard('缺少地址')]); return; }
    if(/\/star\//i.test(url)){ actor(); return; }
    var jumpKey = 'javbus_jump_flt_' + encodeURIComponent(url).slice(0, 16), curP = pageOffset(jumpKey, p);
    var target = buildPagedUrl(url, curP), html = fetchHtml(target), items = parseMovies(html, target), pg = parsePagination(html, target);
    if(p === 1){
      setPageTitle(name);
      d.push(section(name, magLabel() + ' · 第 ' + curP + (pg.maxPage > 1 ? ('/' + pg.maxPage) : '') + ' 页 · ' + items.length + ' 部'));
      d.push(chip(getMagMode() === 'existmag=mag' ? '🧲 仅看有磁力 ✓' : '🌐 显示全部影片 ✓', true, $('#noLoading#').lazyRule(function(){ var m = $.require('javbus').toggleMagMode(); refreshPage(false); return 'toast://已切换：' + (m==='existmag=all'?'全部影片':'仅看有磁力'); }), 'scroll_button'));
      d.push(chip('视图 · ' + layoutLabel(layoutCol('filter', 'movie_2')), false, $('#noLoading#').lazyRule(function(){ $.require('javbus').cycleLayout('filter'); refreshPage(false); return 'hiker://empty'; }), 'scroll_button'));
    }
    if(!items.length && p === 1) d.push(emptyCard('暂无符合条件影片', target));
    else for(var i=0;i<items.length;i++) d.push(movieCard(items[i], 'filter', jumpKey, pg.maxPage));
    setResult(d);
  }

  function searchBuildUrl(mode, kw, pageNo){
    var b = getBase(), enc = encodeURIComponent(trim(kw).replace(/\s+/g, ' ')).replace(/%20/g, '+');
    pageNo = parseInt(pageNo, 10) || 1;
    if(mode === 'unc_movie') return b + '/uncensored/search/' + enc + '/' + pageNo;
    if(mode === 'star') return b + '/searchstar/' + enc + '/' + pageNo;
    if(mode === 'unc_star') return b + '/uncensored/searchstar/' + enc + '/' + pageNo;
    return b + '/search/' + enc + '/' + pageNo;
  }

  function search(){
    var d = [], p = currentPage(), mode = getMyVar('javbus_search_mode', 'movie');
    var kw = param('kw', getMyVar('javbus_search_kw', ''));
    try{ if(typeof MY_KEYWORD !== 'undefined' && MY_KEYWORD) kw = s(MY_KEYWORD); }catch(e){}
    kw = trim(kw);
    if(kw) putMyVar('javbus_search_kw', kw);
    setPageTitle(kw ? ('搜索 · ' + kw) : 'JavBus · 搜索');

    if(p === 1){
      var ms = [['有码影片','movie'],['无码影片','unc_movie'],['有码女优','star'],['无码女优','unc_star']];
      for(var mi=0;mi<ms.length;mi++) d.push(chip(ms[mi][0], mode === ms[mi][1], stateRefresh('javbus_search_mode', ms[mi][1]), 'scroll_button'));
      d.push(searchBox(false));
      d.push({ title: '⚙ 自定义搜索设置', col_type: 'scroll_button', url: page('javbusCustomSearchSettings', {}), extra: { lineVisible: false } });
    }

    if(!kw){
      if(p === 1){
        var hist = searchHistory();
        if(hist.length){
          d.push({
            title: '‘‘’’<b><font color="#DC2626">▍</font> 最近搜索</b>',
            desc: '点击清空',
            col_type: 'text_1',
            url: $('#noLoading#').lazyRule(function(){ $.require('javbus').clearSearchHistory(); refreshPage(false); return 'toast://已清空搜索历史'; }),
            extra: { lineVisible: false }
          });
          for(var hi=0;hi<hist.length;hi++) d.push(chip(hist[hi], false, stateRefresh('javbus_search_kw', hist[hi]), 'flex_button'));
        }
        d.push(emptyCard('支持 有码/无码 × 影片/女优 4 模式直搜', '搜识别码 / 片名 / 女优名；搜索时自动开启全部影片模式，亦可在下方联动自定义搜索'));
      }
      setResult(d); return;
    }

    if(p === 1){
      pushSearchHistory(kw);
      customSearchSection(d, kw, { showHeader: true });
      d.push(section('JavBus 搜索结果', kw + ' · 第 ' + p + ' 页'));
    }
    var target = searchBuildUrl(mode, kw, p), html = fetchHtml(target, { magOverride: 'existmag=all' });
    if(mode === 'star' || mode === 'unc_star'){
      var stars = parseActresses(html, target);
      if(!stars.length && p === 1) d.push(emptyCard('未找到相关女优', '可尝试切换「有码/无码」或改为影片搜索'));
      else for(var si=0;si<stars.length;si++){
        var st = stars[si];
        d.push({
          title: st.name,
          pic_url: st.img || localIcon('actress'),
          img: st.img || localIcon('actress'),
          col_type: 'card_pic_3',
          url: page('javbusActor', { u: st.href, name: st.name, img: st.rawImg || '' }),
          extra: { lineVisible: false, pageTitle: st.name }
        });
      }
    }else{
      var movies = parseMovies(html, target);
      if(!movies.length && p === 1) d.push(emptyCard('未找到相关影片', '可尝试切换「有码/无码」模式或点击上方自定义搜索'));
      else for(var vi=0;vi<movies.length;vi++) d.push(movieCard(movies[vi], 'search', '', 1));
    }
    setResult(d);
  }

  function mine(){
    var d = [], tab = s(getMyVar('javbus_mine_tab', 'videos') || 'videos');
    setPageTitle('JavBus · 我的');
    loadSharedPlayback(false);
    d.push({
      title: '‘‘’’<b>JavBus · 本地纯净版</b>',
      desc: VERSION + ' (Build ' + BUILD + ') · 播放引擎：' + (_playSource.indexOf('shared:') === 0 ? _playSource : '内置 10 源兜底'),
      pic_url: localIcon('logo'),
      img: localIcon('logo'),
      col_type: 'icon_1_left_pic',
      url: page('javbusSettings', {}),
      extra: { lineVisible: false }
    });
    d.push({ title:'自定义搜索', pic_url:localIcon('search'),   col_type:'icon_4', url:page('javbusCustomSearchSettings', {}), extra:{lineVisible:false} });
    d.push({ title:'多选类别',   pic_url:localIcon('genre'),    col_type:'icon_4', url:page('javbusGenres', {}),              extra:{lineVisible:false} });
    d.push({ title:'女优名录',   pic_url:localIcon('actress'),  col_type:'icon_4', url:page('javbusActors', {}),              extra:{lineVisible:false} });
    d.push({ title:'系统设置',   pic_url:localIcon('settings'), col_type:'icon_4', url:page('javbusSettings', {}),            extra:{lineVisible:false} });

    var favV = favoriteVideos(), favA = favoriteActors(), hist = historyList();
    d.push(chip('影片收藏 (' + favV.length + ')', tab === 'videos', stateRefresh('javbus_mine_tab', 'videos'), 'text_3'));
    d.push(chip('演员收藏 (' + favA.length + ')', tab === 'actors', stateRefresh('javbus_mine_tab', 'actors'), 'text_3'));
    d.push(chip('浏览历史 (' + hist.length + ')', tab === 'history', stateRefresh('javbus_mine_tab', 'history'), 'text_3'));

    if(tab === 'actors'){
      if(!favA.length) d.push(emptyCard('暂无演员收藏', '进入任意女优详情页后点击「☆ 收藏演员」'));
      else for(var ai=0;ai<favA.length;ai++){
        var x = favA[ai];
        d.push({
          title: x.name || '演员',
          pic_url: x.img || localIcon('actress'),
          img: x.img || localIcon('actress'),
          col_type: layoutCol('favorites_actors', 'card_pic_3'),
          url: page('javbusActor', { u: x.href || x.key, name: x.name || '演员', img: x.rawImg || '' }),
          extra: {
            lineVisible: false, pageTitle: x.name || '演员',
            longClick: [{ title: '取消演员收藏', js: $.toString(function(k){ $.require('javbus').toggleFavoriteActor({ key: k, href: k }); refreshPage(false); return 'toast://已取消收藏'; }, x.key || x.href) }]
          }
        });
      }
    }else if(tab === 'history'){
      if(!hist.length) d.push(emptyCard('暂无浏览历史', '打开任意影片详情页后会自动记录'));
      else for(var hi=0;hi<hist.length;hi++) d.push(movieCard(hist[hi], 'home', '', 1));
    }else{
      if(!favV.length) d.push(emptyCard('暂无影片收藏', '在影片详情页点击「☆ 收藏」即可保存到本地'));
      else for(var fi=0;fi<favV.length;fi++){
        var fv = favV[fi], card = movieCard(fv, 'favorites_videos', '', 1);
        card.extra.longClick = [{ title: '取消影片收藏', js: $.toString(function(k){ $.require('javbus').toggleFavoriteVideo({ key: k, href: k }); refreshPage(false); return 'toast://已取消收藏'; }, fv.key || fv.href) }];
        d.push(card);
      }
    }
    setResult(d);
  }

  function favorites(){ putMyVar('javbus_mine_tab', 'videos'); mine(); }
  function history(){ putMyVar('javbus_mine_tab', 'history'); mine(); }

  function probeDomains(){
    var working = '', i;
    for(i=0;i<DEFAULT_DOMAINS.length;i++){
      var dm = DEFAULT_DOMAINS[i];
      try{
        var h = s(fetch(dm + '/', { timeout: 6500, headers: headers(dm + '/') }));
        if(!isBadHtml(h)){ working = dm; break; }
      }catch(e){}
    }
    if(working) setBase(working);
    return working;
  }

  function settings(){
    var d = [], base = getBase(), defType = getItem(DEFAULT_TYPE_KEY, 'normal') || 'normal';
    loadSharedPlayback(false);
    setPageTitle('JavBus · 设置与增强');
    d.push(section('增强功能配置', 'JavDB v3 同款能力已原生合入'));
    d.push({
      title: '🔍 自定义搜索配置',
      desc: '已配置 ' + customSearchConfig().items.length + ' 项（格式：显示名@@小程序名@@图片链接）',
      col_type: 'text_1',
      url: page('javbusCustomSearchSettings', {})
    });
    d.push({
      title: '▶ JAV 聚合播放引擎状态：' + (_playSource.indexOf('shared:') === 0 ? _playSource : '内置 10 源兜底'),
      desc: '共享路径：' + SHARED_PB_PATH + '\n在规则仓库更新「JAV 聚合播放引擎」后自动生效，免升级 JavBus',
      col_type: 'long_text',
      url: 'hiker://empty'
    });

    d.push(section('站点域名与默认偏好', '当前站点：' + base));
    d.push({
      title: '⚡ 一键测速并切换可用域名',
      desc: '自动测试 ' + DEFAULT_DOMAINS.join(' / '),
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(){ var w = $.require('javbus').probeDomains(); refreshPage(false); return 'toast://' + (w ? ('已切换至可用域名 ' + w) : '暂未探测到更快域名，将自动兜底'); })
    });
    for(var di=0;di<DEFAULT_DOMAINS.length;di++){
      var dom = DEFAULT_DOMAINS[di];
      d.push(chip(dom.replace(/^https?:\/\//i, ''), base === dom, $('#noLoading#').lazyRule(function(dm){ $.require('javbus').setBase(dm); refreshPage(false); return 'toast://已切换域名为 ' + dm; }, dom), 'scroll_button'));
    }
    d.push({
      title: '自定义站点域名',
      desc: '当前：' + base,
      col_type: 'input',
      url: "var u=String(input||'').trim().replace(/\\/+$/,'');if(!/^https?:\\/\\//i.test(u))return 'toast://请输入 https:// 开头的域名';$.require('javbus').setBase(u);refreshPage(false);return 'toast://已切换站点为 '+u;",
      extra: { defaultValue: base, titleVisible: true }
    });
    d.push({
      title: '默认首页专区：' + (defType === 'uncensored' ? '无码' : '有码'),
      desc: '点击切换 启动默认 有码 / 无码',
      col_type: 'text_2',
      url: $('#noLoading#').lazyRule(function(k){ var next = getItem(k, 'normal') === 'uncensored' ? 'normal' : 'uncensored'; setItem(k, next); refreshPage(false); return 'toast://默认专区已设为 ' + (next==='uncensored'?'无码':'有码'); }, DEFAULT_TYPE_KEY)
    });
    d.push({
      title: '磁力显示模式：' + magLabel(),
      desc: '点击切换 仅看已有磁力 / 全部影片',
      col_type: 'text_2',
      url: $('#noLoading#').lazyRule(function(){ var m = $.require('javbus').toggleMagMode(); refreshPage(false); return 'toast://已切换为 ' + (m==='existmag=all'?'全部影片':'仅看有磁力'); })
    });
    d.push({
      title: '首页卡片视图：' + layoutLabel(layoutCol('home', 'movie_2')),
      desc: '点击循环切换双列 / 三列 / 左图列表',
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(){ $.require('javbus').cycleLayout('home'); refreshPage(false); return 'hiker://empty'; })
    });

    d.push(section('本地数据维护', '保留原版收藏与 Apollo 导入历史'));
    d.push({ title: '清空搜索历史', col_type: 'text_2', url: $('#noLoading#').lazyRule(function(){ $.require('javbus').clearSearchHistory(); return 'toast://搜索历史已清空'; }) });
    d.push({ title: '清空浏览历史', col_type: 'text_2', url: $('#noLoading#').lazyRule(function(){ $.require('javbus').clearHistory(); return 'toast://浏览历史已清空'; }) });

    d.push(section('本地运行状态', VERSION + ' · Build ' + BUILD));
    d.push({ title: '程序目录：' + CORE_PATH, desc: '零 GitHub 运行期依赖 · 原地升级安全保留收藏与设置', col_type: 'long_text', url: 'hiker://empty' });
    d.push({ title: '本地程序安装 / 修复', desc: '重新校验并安装最新 main.js', col_type: 'text_1', url: 'hiker://page/ruleRepoUpdate?rule=&simple=true' });
    setResult(d);
  }

  function more(){ settings(); }

  return {
    version: VERSION,
    build: BUILD,
    corePath: CORE_PATH,
    localIcon: localIcon,
    home: home,
    detail: detail,
    morePlay: morePlay,
    magnets: magnets,
    preview: preview,
    genres: genres,
    actors: actors,
    actor: actor,
    filter: filter,
    search: search,
    mine: mine,
    favorites: favorites,
    history: history,
    more: more,
    settings: settings,
    customSearchSettings: customSearchSettings,
    cycleLayout: cycleLayout,
    getMagMode: getMagMode,
    toggleMagMode: toggleMagMode,
    cookieHeader: cookieHeader,
    setBase: setBase,
    getBase: getBase,
    probeDomains: probeDomains,
    buildPagedUrl: buildPagedUrl,
    replacePageParam: replacePageParam,
    toggleFavoriteVideo: toggleFavoriteVideo,
    toggleFavoriteActor: toggleFavoriteActor,
    clearSearchHistory: clearSearchHistory,
    clearHistory: function(){ writeJson(HISTORY_PATH, []); },
    parseMovies: parseMovies,
    parseActresses: parseActresses,
    parseGenres: parseGenres,
    parsePagination: parsePagination,
    parseStarBio: parseStarBio,
    parseDetail: parseDetail,
    parseAjaxMagnets: parseAjaxMagnets,
    fetchDetailWithMagnets: fetchDetailWithMagnets,
    loadSharedPlayback: loadSharedPlayback,
    magnetLongClicks: magnetLongClicks,
    customSearchConfig: customSearchConfig,
    customSearchSection: customSearchSection,
    statusPage: settings
  };
})();
return JavBusV3;

})()
