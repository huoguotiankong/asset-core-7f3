(function(){

/* Tiankong PikPak V1.0.0-test.2 (Build 2026122302) — Clean Single-File Local-First Edition */
var PP = (function(){
  var VERSION = "1.0.0-test.2";
  var BUILD = 2026122302;
  var DIR = "hiker://files/tiankong/PikPak";
  var CORE_PATH = "hiker://files/tiankong/PikPak/main.js";
  var PREFIX = 'pikpak_v2_';
  var RULE_NAME = 'PikPak';
  var ICON_B64 = {"logo":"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","files":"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","search":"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","mypack":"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","tasks":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAHX0lEQVR42u2dy28TVxTGs8+GvdeOSQiETPwYL7KKVFX9E1pVIaWGNhAgQEzIeyaVvEkrVaLFbaVK7QqD6Ia0haLiTaNuWqlBVVYWbRfIwsnkYTu27xh8q2NfmzjEM2PP2HPGniN9Ysfi903uXN97zjddXXbZZZdddh1VviXC+RbJqG+RhHyLJOJbJGu+BRLzLhDJu0CIdyFX8M4XRbzzOckzn4t55nJrnrlcxDOXC3lms6Oe2Sxnk9RYvCAP80uywC/JUd8SIb5FQqu0QKi3ohz1zr+WBzR3QLPZityzWeKeyUbdM1nBPZMdtklXQx/hBTnMC3KcX5IpyLd0CLw++NQ9c1AZ6r6ZiQ/dzISHbmZGOhO6KB/jBTnIC/IGL8i0qNbBp0NlTRe1MTSdCQ5NZ461PXi/mHfworzCCzKpgDcXfkXcjX3C3dhf4W7sO9oRfLdfzId4US5UgccD/6AKXHA/xAX3u9sFfsAv5uO8eAg8TviUC1YUHwymA1YG7/KL+VW/mKcWhE8Hg2k6OFXU6uBU2mXFp560AfySrqfJ4HWL/DX4xXwYwLcR/KJOlxTGC3457/CL+Wgbw6enr6VA0dPXUg5s8Dm/mI91APyyYgNXUxwW+MN+MS91EHw6cLUoaeBqahgD/FQHwi8rNTCZHDZz2ZE6GD4dmEyCpIHJJGfGCzdmwy/p1JVk7NSVpKOVW82oDb8Cv6yovc83D35Jl/fCzYYfsOHXhF/Uyct7gWbBd2E6Xlj+QabPXhQoFPy7fF/GAB9ETl7aczXDgFVM8I+q5fvEbPj05KWiVpuy9GBZdspP/uF69uIVBvglTRi0FLHLFFTn+UqFBD7tn9iN90/sdhthQAjbC1eLASbDLytkxB0uumtENQOQwKf9F3cL/Rd3G/+Bxi7Q0W01lQoR/LJW9LSOYOxeUDYAF3wQOXFhp/6WF9a3g/JHliYDcMCnJy7sgIKNGLCB9ReuqgG44IM2GmkXRHu8oGgAPvglje+M1GNAGPPZjpoBCOGDwvUYEMd8sKZUSOHTvvGdeD0t4qhPNVUNwAef9n0M2la/vmT9+aiPlBUNwAsfJGgxIIr9PF+rAcjgg9RvzQyeTGnKZYoWAxDCp30fbRMtM1nob7LUDEAKn/aWVLuDgg3Eob9GVCrk8EGjSgaErHCHq9kAfPBp7/ntkJIBEStcoGsyACd82nteiigZsGaF7gVVA/DCB63VNqA0BI2+dUTRANzwae85KVbTADaBjr5vR4sBSOHT4+ckSckAYoWmKTUDEMMHEQUDirkL6DvWlAo5fFChtgHzrw1oNfzwL/LRekSqdPsRUTTg9kPyWj/nivryKP2UMwM+PR5QNoCY+eTf+z1PW1F3fyNmwafHA1tEyQDJ7GXnyd8vmwr/yXreTPig2i9hlrdj6prvnU7Tp/81x4T1f15SbtJU+NQV2Kq9DWVhR6a/cN/5JE2fbxcMhf9cekXfWkyaDZ+6PtxaUzIggmW38/7nGUoMeiXA//PupykM8EERJQNCmIYjrnybNcSAS9/sY4EPqn0YxzLWUE2mLN/L6YIv3slggg8aVTKAwzgWBHv6Rqpqr48DPnWd3VIeaWUBd+hmsu6uyXXBjxzc6+OBT1TvhFm6IMqBuCdPtb2Vf12XMcKnPWc3o1oMELBOI7qvJ+n6vy+17/VxwQcJWgwYxjwK+raQKu7pVff6+ODTng82teVKsFxNrHO49L3P0m/8Rqja6+OEH9fcG8pCTVHCLx8pw97+yL0+TvigcD0GjGCGX5Z4J1u918cLH1RfSi9LlEULv3yZUtnr44a/UfeEDIvzNRT+1PfZ4oVKRQ8VpHKZoqQvfszW1uqbunVQD7J08uuUkfBBwUYMOMbifA2B/3i9NZctRtWjP4lR8EnP2GZjudQsS9mQJ9+KBX8JOuHTnrHNxsZUmQEOlqWsa81Xu8fFWrceZPTCLzjHEvqStFiQta4XrmX/Ar5K6YFPnWMJfVEFzIBuFmSta7fz+C9rvQMe/kH0wo87xxLGJLBDirgRW82p7zKodjuwxBwlA558kLHJWSxFHPMcrpn7/MPwjQ1sYga4WIq4DV8ZPnGOJZoTdw8R7jZ8RfjGLz2HCyLcbfg14bcm3p5FuNvwq+G3JriVGeBgEe42/JJizjOJ1n5TAPLzWYR7p8OXnGcS5nxLAPLzWYR7p8JPOc8kzP2GAOTnswj3TnzycXyXEvLzWYR7J635uL7SCvn5EOHeCbudlr9w6zLi8l7Y3uebXBDhzlLE2+l4wVqfNYQId0gRb4eDtaad7bTEiIm9AAuythr8uOWe+loFKeIQZM2ylLHDh2vEkGGXKaiMuLjrgCxlFueLDT50L6zovsO1QkGWMsT5QqIshqYp6NtpuHXE8maM74xAqCnkarayURZ6NetuF2z3glxNiHaEdEEIuDNyMgWGI6A/X3OLuF1dXRBwBxlrEPMFSVMQdgR5OxD5AqkjEHwB2Qsw/g8T6DAEDXO4MAoK04gwEKc6k2WXXXbZ1bn1P1zKby17cIGPAAAAAElFTkSuQmCC","recent":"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","starred":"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","trash":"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","account":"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","settings":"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"};

  var BRAND = '#306EFF';
  var BRAND_LIGHT = '#EEF4FF';
  var IDLE = '#0A777785';
  var RIGHT = 'hiker://images/icon_right5';

  var DEFAULT_DOMAIN = 'mypikpak.com';
  var ALT_DOMAIN = 'mypikpak.net';
  var HANDOFF_VAR = 'pikpak_web_handoff_v15';
  var TEMP_ORIGIN_VAR = 'pikpak_v3_temp_origin';
  var TEMP_SESSION_VAR = 'pikpak_v3_handoff_session';

  var LEGACY_PROFILE = {
    name: 'legacy',
    client_id: 'YNxT9w7GMdWvEOKa',
    client_secret: 'dbw2OtmVEeuUvIptb1Coyg',
    client_version: '1.23.0',
    package_name: 'com.pikcloud.pikpak',
    user_agent: 'ANDROID-com.pikcloud.pikpak/1.23.0',
    redirect_uri: 'xlaccsdk01://xunlei.com/callback?state=harbor',
    salts: ['x2RWyIBN4QB0+tbkp1XuZS8mnUKhtg/Fjq','ks1I9Ry1U2CyxXi85DCa5jPS','4Hkd','y/fL5IbophIsbW9QE9jBstB6oL6m6yK3rH','JSjHHuxT/uRU9DWWLa9FSVObIBNixk','wIwEm7WT3nmKEhG9IWygcjG/RYng0aWcVyd9t1JS','SXRYzSV3','ZS++tWVNw0+I+EoabY8Ijo4wrc','4H84+LMNuKmWjSQ68+n+J2pWrL4J9uD9','hmjPlHbqb9lzy6YOcI']
  };
  var WEB_PROFILE = {
    name: 'web',
    client_id: 'YUMx5nI8ZU8Ap8pm',
    client_secret: 'dbw2OtmVEeuUvIptb1Coyg',
    client_version: '2.0.0',
    package_name: 'mypikpak.com',
    user_agent: 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/127.0 Mobile Safari/537.36',
    redirect_uri: 'xlaccsdk01://xbase.cloud/callback?state=harbor',
    salts: ['C9qPpZLN8ucRTaTiUMWYS9cQvWOE','+r6CQVxjzJV6LCV','F','pFJRC','9WXYIDGrwTCz2OiVlgZa90qpECPD6olt','/750aCr4lm/Sly/c','RB+DT/gZCrbV','','CyLsf7hdkIRxRm215hl','7xHvLi2tOYP0Y92b','ZGTXXxu8E/MIWaEDB+Sm/','1UI3','E7fP5Pfijd+7K+t6Tg/NhuLq0eEUVChpJSkrKxpO','ihtqpG6FMt65+Xk+tWUH2','NhXXU9rg4XXdzo7u5o']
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

  /* ---------------- Utilities (pure JS MD5 + Base64URL + Param decode) ---------------- */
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
      if(/^https?%3A|^magnet%3A/i.test(x)) x = safeDecode(x);
    }
    return x;
  }
  function sleepMs(ms){
    ms = Number(ms || 0);
    if(ms <= 0) return;
    try{ if(typeof Packages !== 'undefined' && Packages.java && Packages.java.lang && Packages.java.lang.Thread) Packages.java.lang.Thread.sleep(ms); }catch(e){}
  }
  function jsMd5(input){
    function cmn(q, a, b, x, s2, t){ a = (((a + q) | 0) + ((x + t) | 0)) | 0; return ((((a << s2) | (a >>> (32 - s2))) + b) | 0); }
    function ff(a, b, c, d, x, s2, t){ return cmn((b & c) | ((~b) & d), a, b, x, s2, t); }
    function gg(a, b, c, d, x, s2, t){ return cmn((b & d) | (c & (~d)), a, b, x, s2, t); }
    function hh(a, b, c, d, x, s2, t){ return cmn(b ^ c ^ d, a, b, x, s2, t); }
    function ii(a, b, c, d, x, s2, t){ return cmn(c ^ (b | (~d)), a, b, x, s2, t); }
    function toUtf8(str){
      var out = [], i, c;
      for(i = 0; i < str.length; i++){
        c = str.charCodeAt(i);
        if(c < 128) out.push(c);
        else if(c < 2048){ out.push((c >> 6) | 192, (c & 63) | 128); }
        else if(c >= 0xD800 && c <= 0xDBFF && i + 1 < str.length){
          var c2 = str.charCodeAt(++i);
          var cp = 0x10000 + (((c & 0x3FF) << 10) | (c2 & 0x3FF));
          out.push((cp >> 18) | 240, ((cp >> 12) & 63) | 128, ((cp >> 6) & 63) | 128, (cp & 63) | 128);
        } else {
          out.push((c >> 12) | 224, ((c >> 6) & 63) | 128, (c & 63) | 128);
        }
      }
      return out;
    }
    var bytes = toUtf8(s(input)), n = bytes.length;
    var words = [], i;
    for(i = 0; i < n; i++) words[i >> 2] = (words[i >> 2] || 0) | (bytes[i] << ((i % 4) * 8));
    words[n >> 2] = (words[n >> 2] || 0) | (0x80 << ((n % 4) * 8));
    var totalLen = (((n + 8) >>> 6) + 1) * 16;
    while(words.length < totalLen) words.push(0);
    words[totalLen - 2] = n * 8;
    var a = 1732584193, b = -271733879, c = -1732584194, d = 271733878;
    for(i = 0; i < totalLen; i += 16){
      var oa = a, ob = b, oc = c, od = d;
      a = ff(a,b,c,d,words[i+0],7,-680876936); d = ff(d,a,b,c,words[i+1],12,-389564586); c = ff(c,d,a,b,words[i+2],17,606105819); b = ff(b,c,d,a,words[i+3],22,-1044525330);
      a = ff(a,b,c,d,words[i+4],7,-176418897); d = ff(d,a,b,c,words[i+5],12,1200080426); c = ff(c,d,a,b,words[i+6],17,-1473231341); b = ff(b,c,d,a,words[i+7],22,-45705983);
      a = ff(a,b,c,d,words[i+8],7,1770035416); d = ff(d,a,b,c,words[i+9],12,-1958414417); c = ff(c,d,a,b,words[i+10],17,-42063); b = ff(b,c,d,a,words[i+11],22,-1990404162);
      a = ff(a,b,c,d,words[i+12],7,1804603682); d = ff(d,a,b,c,words[i+13],12,-40341101); c = ff(c,d,a,b,words[i+14],17,-1502002290); b = ff(b,c,d,a,words[i+15],22,1236535329);
      a = gg(a,b,c,d,words[i+1],5,-165796510); d = gg(d,a,b,c,words[i+6],9,-1069501632); c = gg(c,d,a,b,words[i+11],14,643717713); b = gg(b,c,d,a,words[i+0],20,-373897302);
      a = gg(a,b,c,d,words[i+5],5,-701558691); d = gg(d,a,b,c,words[i+10],9,38016083); c = gg(c,d,a,b,words[i+15],14,-660478335); b = gg(b,c,d,a,words[i+4],20,-405537848);
      a = gg(a,b,c,d,words[i+9],5,568446438); d = gg(d,a,b,c,words[i+14],9,-1019803690); c = gg(c,d,a,b,words[i+3],14,-187363961); b = gg(b,c,d,a,words[i+8],20,1163531501);
      a = gg(a,b,c,d,words[i+13],5,-1444681467); d = gg(d,a,b,c,words[i+2],9,-51403784); c = gg(c,d,a,b,words[i+7],14,1735328473); b = gg(b,c,d,a,words[i+12],20,-1926607734);
      a = hh(a,b,c,d,words[i+5],4,-378558); d = hh(d,a,b,c,words[i+8],11,-2022574463); c = hh(c,d,a,b,words[i+11],16,1839030562); b = hh(b,c,d,a,words[i+14],23,-35309556);
      a = hh(a,b,c,d,words[i+1],4,-1530992060); d = hh(d,a,b,c,words[i+4],11,1272893353); c = hh(c,d,a,b,words[i+7],16,-155497632); b = hh(b,c,d,a,words[i+10],23,-1094730640);
      a = hh(a,b,c,d,words[i+13],4,681279174); d = hh(d,a,b,c,words[i+0],11,-358537222); c = hh(c,d,a,b,words[i+3],16,-722521979); b = hh(b,c,d,a,words[i+6],23,76029189);
      a = hh(a,b,c,d,words[i+9],4,-640364487); d = hh(d,a,b,c,words[i+12],11,-421815835); c = hh(c,d,a,b,words[i+15],16,530742520); b = hh(b,c,d,a,words[i+2],23,-995338651);
      a = ii(a,b,c,d,words[i+0],6,-198630844); d = ii(d,a,b,c,words[i+7],10,1126891415); c = ii(c,d,a,b,words[i+14],15,-1416354905); b = ii(b,c,d,a,words[i+5],21,-57434055);
      a = ii(a,b,c,d,words[i+12],6,1700485571); d = ii(d,a,b,c,words[i+3],10,-1894986606); c = ii(c,d,a,b,words[i+10],15,-1051523); b = ii(b,c,d,a,words[i+1],21,-2054922799);
      a = ii(a,b,c,d,words[i+8],6,1873313359); d = ii(d,a,b,c,words[i+15],10,-30611744); c = ii(c,d,a,b,words[i+6],15,-1560198380); b = ii(b,c,d,a,words[i+13],21,1309151649);
      a = ii(a,b,c,d,words[i+4],6,-145523070); d = ii(d,a,b,c,words[i+11],10,-1120210379); c = ii(c,d,a,b,words[i+2],15,718787259); b = ii(b,c,d,a,words[i+9],21,-343485551);
      a = (a + oa) | 0; b = (b + ob) | 0; c = (c + oc) | 0; d = (d + od) | 0;
    }
    var hex = '0123456789abcdef', arr = [a, b, c, d], out = '';
    for(i = 0; i < 4; i++){
      for(var j = 0; j < 4; j++){
        var v = (arr[i] >>> (j * 8)) & 255;
        out += hex.charAt((v >>> 4) & 15) + hex.charAt(v & 15);
      }
    }
    return out;
  }
  function md5Hex(str){
    try{ if(typeof md5 === 'function') return String(md5(s(str))); }catch(e){}
    return jsMd5(str);
  }
  function b64UrlDecode(str){
    var alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    var inp = s(str).replace(/-/g, '+').replace(/_/g, '/').replace(/[^A-Za-z0-9+/]/g, '');
    var out = '', i = 0, a, b, c, d;
    while(i < inp.length){
      a = alpha.indexOf(inp.charAt(i++));
      b = i < inp.length ? alpha.indexOf(inp.charAt(i++)) : -1;
      c = i < inp.length ? alpha.indexOf(inp.charAt(i++)) : -1;
      d = i < inp.length ? alpha.indexOf(inp.charAt(i++)) : -1;
      if(a < 0 || b < 0) break;
      out += String.fromCharCode((a << 2) | (b >> 4));
      if(c >= 0) out += String.fromCharCode(((b & 15) << 4) | (c >> 2));
      if(d >= 0) out += String.fromCharCode(((c & 3) << 6) | d);
    }
    return out;
  }
  function jwtExpiry(token){
    var parts = trim(token).split('.');
    if(parts.length < 2) return 0;
    try{
      var payload = JSON.parse(b64UrlDecode(parts[1]));
      var exp = Number(payload && payload.exp || 0);
      return exp > 0 ? (exp < 1e12 ? exp * 1000 : exp) : 0;
    }catch(e){ return 0; }
  }
  function linkExpiryMs(url, expireStr){
    if(expireStr){
      var t = Date.parse(s(expireStr));
      if(!isNaN(t) && t > 0) return t;
    }
    var m = s(url).match(/[?&](?:e|expire|expires|exp)=(\d{9,13})(?:[&#]|$)/i);
    if(m){
      var n = Number(m[1] || 0);
      if(n > 0) return n < 1e12 ? n * 1000 : n;
    }
    return 0;
  }
  function queryString(obj){
    var a = [], k;
    for(k in obj){
      if(Object.prototype.hasOwnProperty.call(obj, k) && obj[k] !== undefined && obj[k] !== null && String(obj[k]) !== ''){
        a.push(enc(k) + '=' + enc(String(obj[k])));
      }
    }
    return a.join('&');
  }
  function pageNo(){
    try{ return Number(typeof MY_PAGE !== 'undefined' ? MY_PAGE : 1) || 1; }catch(e){ return 1; }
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
  function setTitle(v){ try{ if(v) setPageTitle(s(v)); }catch(e){} }
  function toastMsg(m){ try{ if(typeof toast === 'function') toast(s(m)); }catch(e){} }
  function loadingOn(m){ try{ if(typeof showLoading === 'function') showLoading(s(m || '加载中…')); }catch(e){} }
  function loadingOff(){ try{ if(typeof hideLoading === 'function') hideLoading(); }catch(e){} }
  function safeRefresh(soft){
    try{ refreshPage(soft === undefined ? false : soft); }catch(e){ try{ refreshPage(); }catch(e2){} }
  }
  function copyText(v){
    v = s(v);
    try{ if(typeof setClipBoard === 'function'){ setClipBoard(v); return true; } }catch(e){}
    try{ if(typeof copy === 'function'){ copy(v); return true; } }catch(e2){}
    return false;
  }
  function formatSize(size){
    size = Number(size || 0);
    if(!isFinite(size) || size <= 0) return '0 B';
    var units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'], i = 0;
    while(size >= 1024 && i < units.length - 1){ size /= 1024; i++; }
    return (i ? Number(size.toFixed(size >= 100 ? 0 : size >= 10 ? 1 : 2)) : Math.round(size)) + ' ' + units[i];
  }
  function formatDate(v){
    if(!v) return '';
    try{
      var d = new Date(v);
      if(isNaN(d.getTime())) return s(v);
      var p = function(n){ return n < 10 ? ('0' + n) : n; };
      return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
    }catch(e){ return s(v); }
  }
  function formatShortDate(v){
    var f = formatDate(v);
    return f.length >= 10 ? f.slice(0, 10) : f;
  }
  function mimeKind(m){
    m = s(m).toLowerCase();
    if(m.indexOf('video') >= 0) return '视频';
    if(m.indexOf('image') >= 0) return '图片';
    if(m.indexOf('audio') >= 0) return '音频';
    if(m.indexOf('pdf') >= 0) return 'PDF';
    if(m.indexOf('zip') >= 0 || m.indexOf('rar') >= 0 || m.indexOf('7z') >= 0) return '压缩包';
    if(m.indexOf('text') >= 0) return '文本';
    return m ? '文件' : '文件夹';
  }
  function extractMagnet(text){
    var m = s(text).match(/magnet:\?xt=urn:btih:[^\s]+/i);
    return m ? m[0] : '';
  }

  /* ---------------- Preserved Storage Layer (pikpak_v2_*) ---------------- */
  function item(k, d){ return getItem(PREFIX + k, d == null ? '' : String(d)); }
  function set(k, v){ setItem(PREFIX + k, String(v == null ? '' : v)); }
  function clear(k){ try{ clearItem(PREFIX + k); }catch(e){} }
  function readJsonItem(k, def){ try{ var x = JSON.parse(item(k, '')); return x == null ? def : x; }catch(e){ return def; } }
  function writeJsonItem(k, v){ set(k, JSON.stringify(v)); }
  function readVar(k){ try{ return typeof getVar === 'function' ? s(getVar(k, '')) : ''; }catch(e){ return ''; } }
  function clearGlobalVar(k){ try{ if(typeof clearVar === 'function') clearVar(k); }catch(e){} }
  function readMyVar(k, d){ try{ return s(getMyVar(k, d == null ? '' : s(d))); }catch(e){ return d == null ? '' : s(d); } }
  function writeMyVar(k, v){ try{ putMyVar(k, s(v)); }catch(e){} }
  function delMyVar(k){ try{ if(typeof clearMyVar === 'function') clearMyVar(k); else putMyVar(k, ''); }catch(e){} }

  /* ---------------- Core Auth, Session & API Layer ---------------- */
  function safeJson(raw){
    if(raw == null) return {};
    if(typeof raw === 'object') return raw;
    try{ return JSON.parse(s(raw)); }catch(e){ return { _parse_error: s(e && e.message || e), _raw: s(raw).substring(0, 300) }; }
  }
  function domain(){ return item('api_domain', DEFAULT_DOMAIN) || DEFAULT_DOMAIN; }
  function altDomain(){ return domain() === DEFAULT_DOMAIN ? ALT_DOMAIN : DEFAULT_DOMAIN; }
  function setDomain(v){ set('api_domain', v === ALT_DOMAIN ? ALT_DOMAIN : DEFAULT_DOMAIN); }
  function userBase(d){ return 'https://user.' + (d || domain()); }
  function driveBase(d){ return 'https://api-drive.' + (d || domain()); }

  function migrateLegacySession(){
    var legacy = {};
    try{ if(typeof storage0 !== 'undefined' && storage0) legacy = storage0.getItem('signin') || {}; }catch(e){}
    try{ clearItem('password'); clearItem('password_bak'); }catch(e2){}
    if(legacy && typeof legacy === 'object' && (legacy.access_token || legacy.refresh_token)){
      legacy._auth_profile = legacy._auth_profile || 'legacy';
      try{ if(typeof storage0 !== 'undefined' && storage0) storage0.setItem(PREFIX + 'session', legacy); }catch(e3){ writeJsonItem('session', legacy); }
      set('auth_profile', legacy._auth_profile);
      return legacy;
    }
    return {};
  }
  function session(){
    var sess = {};
    try{ if(typeof storage0 !== 'undefined' && storage0) sess = storage0.getItem(PREFIX + 'session') || {}; }catch(e){ sess = {}; }
    if(!sess || typeof sess !== 'object' || (!sess.access_token && !sess.refresh_token)){
      sess = readJsonItem('session', {});
    }
    if(sess && typeof sess === 'object' && (sess.access_token || sess.refresh_token)){
      if(!sess._auth_profile) sess._auth_profile = item('auth_profile', 'web') || 'web';
      return sess;
    }
    return migrateLegacySession();
  }
  function profileByName(n){ return s(n).toLowerCase() === 'legacy' ? LEGACY_PROFILE : WEB_PROFILE; }
  function activeProfile(){ var sess = session(); return profileByName((sess && sess._auth_profile) || item('auth_profile', 'web') || 'web'); }
  function isWebSession(){ var sess = session(); return !!(sess && s(sess._auth_profile || 'web').toLowerCase() === 'web'); }
  function normalizeDid(v){
    var m = trim(v).match(/[0-9a-f]{32}/i);
    if(m) return m[0].toLowerCase();
    var cached = trim(item('device_id_web', ''));
    if(/^[0-9a-f]{32}$/i.test(cached)) return cached.toLowerCase();
    var gen = md5Hex('pikpak-web|' + now() + '|' + Math.random());
    set('device_id_web', gen);
    return gen;
  }
  function getDeviceId(){
    var sess = session();
    if(sess && sess._device_id && /^[0-9a-f]{32}$/i.test(s(sess._device_id))) return s(sess._device_id).toLowerCase();
    return normalizeDid('');
  }
  function saveSession(sObj, profile, deviceId, replacing){
    var next = {}, k;
    for(k in (sObj || {})) if(Object.prototype.hasOwnProperty.call(sObj, k)) next[k] = sObj[k];
    if(!replacing){
      var old = session();
      if(old && (old.access_token || old.refresh_token)){
        for(k in old) if(Object.prototype.hasOwnProperty.call(old, k) && (next[k] === undefined || next[k] === null || next[k] === '')) next[k] = old[k];
      }
    }
    var p = profile || profileByName(next._auth_profile || item('auth_profile', 'web'));
    next._auth_profile = p.name;
    var did = deviceId ? normalizeDid(deviceId) : (next._device_id ? normalizeDid(next._device_id) : getDeviceId());
    next._device_id = did;
    try{ if(typeof storage0 !== 'undefined' && storage0) storage0.setItem(PREFIX + 'session', next); }catch(e){}
    writeJsonItem('session', next);
    set('auth_profile', p.name);
    set('device_id_' + p.name, did);
    if(next.sub) set('user_id', next.sub);
    if(next.refresh_token) set('refresh_token', next.refresh_token);
    return next;
  }
  function clearSession(){
    try{ if(typeof storage0 !== 'undefined' && storage0) storage0.clearItem(PREFIX + 'session'); }catch(e){
      try{ if(typeof storage0 !== 'undefined' && storage0) storage0.setItem(PREFIX + 'session', {}); }catch(e2){}
    }
    clear('session'); clear('refresh_token'); clear('user_id'); clear('captcha_token');
    clear('auth_profile'); clear('last_captcha_url'); clear('session_recovery_required'); clear('session_recovery_reason');
    clear('vip_cache'); clear('vip_ts'); clear('user_me_cache'); clear('user_me_ts');
  }
  function logout(){
    clearSession();
    clear('quota_cache'); clear('quota_ts'); clear('last_login_issue');
    try{ if(typeof storage0 !== 'undefined' && storage0) storage0.clearItem('signin'); }catch(e){}
    try{ clearItem('captcha_token'); clearItem('password'); clearItem('password_bak'); }catch(e2){}
    return true;
  }
  function loggedIn(){
    var sess = session();
    return !!(sess && ((sess.access_token && sess.access_token !== 'undefined') || (sess.refresh_token && sess.refresh_token !== 'undefined') || item('refresh_token', '')));
  }
  function username(){
    var me = readJsonItem('user_me_cache', {});
    var u = clean((me && (me.name || me.email || me.phone_number)) || item('username', ''));
    if(!u){
      try{ u = clean(getItem('username', '')); }catch(e){}
      if(u) set('username', u);
    }
    return u;
  }
  function sessionRecoveryRequired(){ return item('session_recovery_required', '') === '1'; }
  function lastCaptchaUrl(){ return trim(item('last_captcha_url', '')); }
  function looksReview(o){
    if(!o) return false;
    var t = '';
    try{ t = typeof o === 'string' ? o : JSON.stringify(o); }catch(e){ t = s(o); }
    t = t.toLowerCase();
    return t.indexOf('result:review') >= 0 || t.indexOf('"review"') >= 0 || t.indexOf('under review') >= 0;
  }
  function errorText(o){
    if(!o) return '未知错误';
    if(isInvalidRefresh(o)) return '当前 Web Session 已失效，请重新同步官方网页会话';
    if(looksReview(o)) return 'PikPak 风控要求完成人机验证，请点下方链接在官方网页完成后重试';
    if(typeof o === 'string') return o;
    return s(o.error_description || o.errorDesc || o.error || o.message || o._network_error || o._parse_error || '请求失败');
  }
  function isInvalidRefresh(r){
    var t = s(r && r.error_description || '') + ' ' + s(r && r.error || '');
    return /invalid refresh token|refreshed by other process|refresh token.*invalid/i.test(t);
  }
  function isAuthError(o){
    if(!o || typeof o !== 'object') return false;
    var code = s(o.error_code == null ? '' : o.error_code);
    var t = s(o.error_description || o.error || o.message || '');
    return o.error === 'unauthenticated' || code === '16' || code === '4121' || code === '4122' || /unauthenticated|invalid.?token|token.*expired|认证失败|未登录/i.test(t);
  }
  function isCaptchaError(o){
    if(!o || typeof o !== 'object') return false;
    var code = s(o.error_code == null ? '' : o.error_code);
    var t = s(o.error_description || o.error || o.message || '');
    return code === '9' || code === '4002' || o.error === 'captcha_invalid' || o.error === 'captcha_required' || /captcha[_ ]?(?:invalid|required)|verification|验证码/i.test(t);
  }
  function isFrequentError(o){
    var t = s(o && (o.error_description || o.error || o.message) || '');
    return s(o && o.error_code) === '10' || /too frequent|operation is too frequent|操作频繁/i.test(t);
  }
  function raw(url, method, body, headers, timeout){
    try{
      var opt = { headers: headers || {}, method: s(method || 'GET').toUpperCase(), timeout: timeout || 10000 };
      if(body !== undefined && body !== null) opt.body = typeof body === 'string' ? body : JSON.stringify(body);
      return safeJson(fetch(url, opt));
    }catch(e){
      return { _network_error: s(e && e.message || e) };
    }
  }
  function captchaSign(profile, deviceId, ts){
    profile = profile || WEB_PROFILE;
    var str = profile.client_id + profile.client_version + profile.package_name + s(deviceId) + s(ts);
    for(var i = 0; i < profile.salts.length; i++) str = md5Hex(str + profile.salts[i]);
    return '1.' + str;
  }
  function actionOf(method, url){
    var m = s(url).match(/^[a-z]+:\/\/[^\/]+([^?#]*)/i);
    return s(method || 'GET').toUpperCase() + ':' + (m && m[1] ? m[1] : '/');
  }
  function buildHeaders(profile, deviceId, captcha, hasJson){
    var h = {
      'X-Device-ID': deviceId,
      'User-Agent': profile.user_agent,
      'X-Client-ID': profile.client_id,
      'X-Client-Version': profile.client_version
    };
    if(captcha) h['X-Captcha-Token'] = s(captcha);
    if(hasJson) h['Content-Type'] = 'application/json; charset=utf-8';
    return h;
  }
  function authHeaders(){
    var sess = session(), p = profileByName(sess._auth_profile || 'web'), did = sess._device_id ? normalizeDid(sess._device_id) : getDeviceId();
    var h = buildHeaders(p, did, item('captcha_token', ''), false);
    if(sess && sess.access_token) h.Authorization = 'Bearer ' + sess.access_token;
    return h;
  }
  function publicHeaders(){
    return buildHeaders(WEB_PROFILE, getDeviceId(), item('captcha_token', ''), false);
  }
  function refreshWebCaptcha(action, userId){
    var sess = session(), p = profileByName(sess._auth_profile || 'web'), did = sess._device_id ? normalizeDid(sess._device_id) : getDeviceId();
    var uid = trim(userId || sess.sub || item('user_id', '')), ts = String(now());
    var meta = {
      client_version: p.client_version,
      package_name: p.package_name,
      timestamp: ts,
      captcha_sign: captchaSign(p, did, ts)
    };
    if(uid) meta.user_id = uid;
    var body = {
      action: s(action || 'GET:/drive/v1/files'),
      captcha_token: trim(item('captcha_token', '')),
      client_id: p.client_id,
      device_id: did,
      meta: meta,
      redirect_uri: p.redirect_uri
    };
    var h = buildHeaders(p, did, '', true);
    if(sess && sess.access_token) h.Authorization = 'Bearer ' + sess.access_token;
    var r = raw(userBase() + '/v1/shield/captcha/init?client_id=' + p.client_id, 'POST', body, h, 10000);
    if(r && r._network_error) r = raw(userBase(altDomain()) + '/v1/shield/captcha/init?client_id=' + p.client_id, 'POST', body, h, 10000);
    if(r && r.captcha_token){
      set('captcha_token', s(r.captcha_token));
      clear('last_captcha_url');
    } else if(r && r.url && /^https?:\/\//i.test(s(r.url))){
      set('last_captcha_url', s(r.url));
    }
    return r;
  }
  function refreshAccess(){
    var sess = session();
    var rt = trim((sess && sess.refresh_token) || item('refresh_token', ''));
    if(!rt) return { error: 'NO_REFRESH_TOKEN', error_description: '登录已失效，请重新同步官方网页会话' };
    var p = profileByName((sess && sess._auth_profile) || item('auth_profile', 'web'));
    var did = (sess && sess._device_id) ? normalizeDid(sess._device_id) : getDeviceId();
    var body = { client_id: p.client_id, client_secret: p.client_secret, grant_type: 'refresh_token', refresh_token: rt };
    var h = buildHeaders(p, did, '', true);
    if(p.name === 'web') h['User-Agent'] = '';
    var r = raw(userBase() + '/v1/auth/token?client_id=' + p.client_id, 'POST', body, h, 10000);
    if(r && r._network_error) r = raw(userBase(altDomain()) + '/v1/auth/token?client_id=' + p.client_id, 'POST', body, h, 10000);
    if(r && !r.error && !r.error_code && r.access_token){
      if(!r.refresh_token) r.refresh_token = rt;
      saveSession(r, p, did, false);
      clear('session_recovery_required');
      clear('session_recovery_reason');
      return r;
    }
    if(isInvalidRefresh(r)){
      set('session_recovery_required', '1');
      set('session_recovery_reason', 'refresh_rotated');
    }
    return r;
  }
  function jwtSub(token){
    var parts = s(token).split('.');
    if(parts.length < 2) return '';
    try{ var obj = JSON.parse(b64UrlDecode(parts[1])); return trim(obj && (obj.sub || obj.user_id || '')); }catch(e){ return ''; }
  }
  function initCaptchaForCredential(action, did, token, sub){
    did = normalizeDid(did || getDeviceId());
    var uid = trim(sub || jwtSub(token));
    var ts = String(now());
    var meta = {
      client_version: WEB_PROFILE.client_version,
      package_name: WEB_PROFILE.package_name,
      timestamp: ts,
      captcha_sign: captchaSign(WEB_PROFILE, did, ts)
    };
    if(uid) meta.user_id = uid;
    var body = {
      action: s(action || 'GET:/drive/v1/about'),
      captcha_token: '',
      client_id: WEB_PROFILE.client_id,
      device_id: did,
      meta: meta,
      redirect_uri: WEB_PROFILE.redirect_uri
    };
    var h = buildHeaders(WEB_PROFILE, did, '', true);
    if(token) h.Authorization = 'Bearer ' + token;
    var r = raw(userBase() + '/v1/shield/captcha/init?client_id=' + WEB_PROFILE.client_id, 'POST', body, h, 10000);
    if(r && r._network_error) r = raw(userBase(altDomain()) + '/v1/shield/captcha/init?client_id=' + WEB_PROFILE.client_id, 'POST', body, h, 10000);
    if(r && r.url && /^https?:\/\//i.test(s(r.url))) set('last_captcha_url', s(r.url));
    return r;
  }
  function refreshTokenStandalone(rt, did){
    rt = trim(rt);
    if(!rt) return { error: 'NO_REFRESH_TOKEN', error_description: '缺少 Refresh Token' };
    did = normalizeDid(did || getDeviceId());
    var body = {
      client_id: WEB_PROFILE.client_id,
      client_secret: WEB_PROFILE.client_secret,
      grant_type: 'refresh_token',
      refresh_token: rt
    };
    var h = buildHeaders(WEB_PROFILE, did, '', true);
    h['User-Agent'] = '';
    var r = raw(userBase() + '/v1/auth/token?client_id=' + WEB_PROFILE.client_id, 'POST', body, h, 10000);
    if(r && r._network_error) r = raw(userBase(altDomain()) + '/v1/auth/token?client_id=' + WEB_PROFILE.client_id, 'POST', body, h, 10000);
    return r;
  }
  function verifyWebAccess(credential){
    credential = credential || {};
    var token = trim(credential.access_token || credential.accessToken || '');
    var rt = trim(credential.refresh_token || credential.refreshToken || '');
    var sub = trim(credential.sub || credential.user_id || credential.userId || jwtSub(token));
    var hasDid = !!trim(credential.device_id || credential.deviceId || '');
    var did = normalizeDid(credential.device_id || credential.deviceId || getDeviceId());
    var cap = trim(credential.captcha_token || credential.captchaToken || '');
    var source = trim(credential.source || 'web');
    if(!token) return { ok: false, kind: 'missing', message: '没有读取到官方网页 Access Token' };

    function probeAbout(at, capTok){
      var h = buildHeaders(WEB_PROFILE, did, capTok, false);
      h.Authorization = 'Bearer ' + at;
      var res = raw(driveBase() + '/drive/v1/about', 'GET', null, h, 10000);
      if(res && res._network_error) res = raw(driveBase(altDomain()) + '/drive/v1/about', 'GET', null, h, 10000);
      return res;
    }
    function probeFiles(at, capTok){
      var h = buildHeaders(WEB_PROFILE, did, capTok, false);
      h.Authorization = 'Bearer ' + at;
      var res = raw(driveBase() + '/drive/v1/files?parent_id=&limit=1', 'GET', null, h, 10000);
      if(res && res._network_error) res = raw(driveBase(altDomain()) + '/drive/v1/files?parent_id=&limit=1', 'GET', null, h, 10000);
      return res;
    }
    function probeWithCaptchaHeal(at, initialCap){
      var usedCap = trim(initialCap);
      var r = probeAbout(at, usedCap);
      if(r && !r.error && !r.error_code && (r.quota || r.kind)){
        return { ok: true, res: r, cap: usedCap };
      }
      if(isCaptchaError(r)){
        var cRes = initCaptchaForCredential('GET:/drive/v1/about', did, at, sub);
        if(cRes && cRes.captcha_token){
          usedCap = s(cRes.captcha_token);
          r = probeAbout(at, usedCap);
          if(r && !r.error && !r.error_code && (r.quota || r.kind)){
            return { ok: true, res: r, cap: usedCap };
          }
        } else if(usedCap){
          var rNoCap = probeAbout(at, '');
          if(rNoCap && !rNoCap.error && !rNoCap.error_code && (rNoCap.quota || rNoCap.kind)){
            return { ok: true, res: rNoCap, cap: '' };
          }
          r = rNoCap;
          usedCap = '';
        }
      }
      if(r && !r.error && !r.error_code && !r._network_error && !r.quota){
        var rfCap = usedCap;
        var rf = probeFiles(at, rfCap);
        if(isCaptchaError(rf)){
          var fcRes = initCaptchaForCredential('GET:/drive/v1/files', did, at, sub);
          if(fcRes && fcRes.captcha_token){
            rfCap = s(fcRes.captcha_token);
            rf = probeFiles(at, rfCap);
          }
        }
        if(rf && !rf.error && !rf.error_code && isArr(rf.files)){
          return { ok: true, res: rf, cap: rfCap };
        }
        if(rf && (rf.error || rf.error_code || rf._network_error)) r = rf;
      }
      return { ok: false, res: r, cap: usedCap };
    }

    var attempt = probeWithCaptchaHeal(token, cap);
    if(!attempt.ok && isAuthError(attempt.res) && rt){
      var ref = refreshTokenStandalone(rt, did);
      if(ref && !ref.error && !ref.error_code && ref.access_token){
        var attempt2 = probeWithCaptchaHeal(ref.access_token, '');
        if(attempt2.ok){
          if(attempt2.res.quota) cacheQuota(attempt2.res);
          return {
            ok: true,
            kind: 'verified',
            quota: attempt2.res.quota,
            captchaToken: attempt2.cap,
            refreshedCredential: {
              access_token: s(ref.access_token),
              refresh_token: s(ref.refresh_token || rt),
              device_id: did,
              sub: s(ref.sub || sub || jwtSub(ref.access_token)),
              captcha_token: attempt2.cap,
              token_type: s(ref.token_type || 'Bearer'),
              expires_in: s(ref.expires_in || '')
            },
            message: '已自动刷新令牌并通过个人云盘验证'
          };
        }
        if(attempt2.res) attempt = attempt2;
      }
    }
    if(attempt.ok){
      if(attempt.res.quota) cacheQuota(attempt.res);
      return { ok: true, kind: 'verified', quota: attempt.res.quota, captchaToken: attempt.cap, message: '官方 Web Session 已通过个人云盘验证' };
    }
    var r = attempt.res;
    if(r && r.url && /^https?:\/\//i.test(s(r.url))) set('last_captcha_url', s(r.url));
    var expMs = jwtExpiry(token);
    var expState = expMs <= 0 ? '无exp' : (expMs > now() ? '未过期' : '已过期');
    var errCode = r ? s(r.error_code || r.error || (r._network_error ? 'network' : 'none')) : 'none';
    var diagnostic = '来源:' + source + ' · 代码:' + errCode + ' · DeviceID:' + (hasDid ? '有' : '无') + ' · RT:' + (rt ? '有' : '无') + ' · Cap:' + (cap ? '有' : '无') + ' · JWT:' + expState;
    if(r && r._network_error) return { ok: false, kind: 'network', message: '无法连接 PikPak Drive API，请检查网络或切换域名', diagnostic: diagnostic };
    if(isAuthError(r)) return { ok: false, kind: 'unauthorized', message: '凭据已过期或未授权，请在官方网页打开文件夹后重新同步', diagnostic: diagnostic };
    if(isCaptchaError(r)) return { ok: false, kind: 'captcha', message: 'Drive API 要求人机验证，请先在官方网页完成验证', diagnostic: diagnostic };
    return { ok: false, kind: 'api', message: 'Drive API 暂不可用：' + errorText(r), diagnostic: diagnostic };
  }
  function importWebCredential(o){
    o = o || {};
    var at = trim(o.access_token || o.accessToken || '');
    var rt = trim(o.refresh_token || o.refreshToken || '');
    var sub = trim(o.sub || o.user_id || o.userId || '');
    var cap = trim(o.captcha_token || o.captchaToken || '');
    var did = normalizeDid(o.device_id || o.deviceId || '');
    if(cap && cap.length >= 20) set('captcha_token', cap);
    if(at){
      var seed = { access_token: at, _auth_profile: 'web', _device_id: did };
      if(rt) seed.refresh_token = rt;
      if(sub) seed.sub = sub;
      if(o.token_type) seed.token_type = o.token_type;
      if(o.expires_in) seed.expires_in = o.expires_in;
      saveSession(seed, WEB_PROFILE, did, true);
      clear('session_recovery_required');
      clear('session_recovery_reason');
      clear('last_captcha_url');
      clear('accounts');
      clear('current_account_id');
      return seed;
    }
    if(!rt) return { error: 'NO_TOKEN', error_description: '缺少 Access Token 或 Refresh Token' };
    var prev = session();
    saveSession({ refresh_token: rt, _auth_profile: 'web', _device_id: did, sub: sub }, WEB_PROFILE, did, true);
    var ref = refreshAccess();
    if(ref && !ref.error && !ref.error_code && ref.access_token){
      clear('accounts');
      clear('current_account_id');
      return ref;
    }
    // Restore previous valid session if refresh failed
    if(prev && prev.access_token) saveSession(prev, profileByName(prev._auth_profile || 'web'), prev._device_id, true);
    else clearSession();
    return ref || { error: 'REFRESH_FAILED', error_description: 'Refresh Token 恢复失败' };
  }
  function importManualCredential(text){
    var rawText = trim(text);
    if(!rawText) return { ok: false, message: '请输入 Refresh Token 或网页 credentials JSON' };
    var obj = null;
    if(rawText.charAt(0) === '{'){
      try{ obj = JSON.parse(rawText); }catch(e){ return { ok: false, message: 'JSON 格式无效，请检查是否完整复制' }; }
      if(!obj.access_token && !obj.accessToken && !obj.refresh_token && !obj.refreshToken){
        return { ok: false, message: 'JSON 中未找到 access_token 或 refresh_token' };
      }
    } else {
      if(rawText.length < 20) return { ok: false, message: 'Token 长度过短，请确认完整粘贴' };
      obj = { refresh_token: rawText };
    }
    var at = trim(obj.access_token || obj.accessToken || '');
    if(at){
      var chk = verifyWebAccess(obj);
      if(!chk.ok) return { ok: false, message: chk.message };
      importWebCredential(obj);
      return { ok: true, message: '凭据校验通过，已接入 PikPak 单账号' };
    }
    var r = importWebCredential(obj);
    if(r && !r.error && !r.error_code && r.access_token){
      verifyWebAccess(r);
      return { ok: true, message: 'Refresh Token 恢复成功，已接入 PikPak' };
    }
    return { ok: false, message: errorText(r) };
  }
  function webSessionDiagnostic(){
    var sess = session() || {};
    if(!sess.access_token){
      return {
        ok: false,
        kind: sess.refresh_token ? 'refresh-only' : 'missing',
        message: sess.refresh_token ? '当前仅有 Refresh Token，请刷新会话或重新同步网页登录' : '当前尚未登录 PikPak'
      };
    }
    return verifyWebAccess(sess);
  }
  function request(method, url, body, opt){
    opt = opt || {};
    method = s(method || 'GET').toUpperCase();
    var auth = opt.auth !== false;
    if(auth){
      var sess = session();
      var exp = sess.access_token ? jwtExpiry(sess.access_token) : 0;
      var expiring = !sess.access_token || (exp > 0 && exp - now() < 120000);
      if(expiring && (sess.refresh_token || item('refresh_token', '')) && !opt._preRefreshed){
        opt._preRefreshed = true;
        var pr = refreshAccess();
        if(!sess.access_token && (!pr || pr.error || pr.error_code || !pr.access_token)) return pr;
      }
    }
    var headers = auth ? authHeaders() : publicHeaders();
    if(opt.headers){ for(var k in opt.headers) if(Object.prototype.hasOwnProperty.call(opt.headers, k)) headers[k] = opt.headers[k]; }
    var res = raw(url, method, body, headers, opt.timeout || 10000);
    if(res && res._network_error && !opt._domainRetried && /mypikpak\.(com|net)/i.test(url)){
      opt._domainRetried = true;
      var alt = s(url).replace('.' + domain(), '.' + altDomain());
      if(alt === url) alt = s(url).indexOf('.com') >= 0 ? s(url).replace('.com', '.net') : s(url).replace('.net', '.com');
      if(alt !== url) return request(method, alt, body, opt);
    }
    if(auth && isAuthError(res) && !opt._authRetried){
      opt._authRetried = true;
      var rr = refreshAccess();
      if(rr && !rr.error && !rr.error_code && rr.access_token) return request(method, url, body, opt);
      return rr || res;
    }
    if(isCaptchaError(res) && !isFrequentError(res) && !opt._captchaRetried){
      opt._captchaRetried = true;
      var cap = refreshWebCaptcha(actionOf(method, url), auth ? (session().sub || item('user_id', '')) : '');
      if(cap && cap.captcha_token) return request(method, url, body, opt);
      return res;
    }
    if(isInvalidRefresh(res)){
      set('session_recovery_required', '1');
      set('session_recovery_reason', 'refresh_rotated');
    }
    return res;
  }
  function requestDrive(method, path, body, opt){ return request(method, driveBase() + path, body, opt || {}); }
  function requestPublic(method, path, body, opt){ opt = opt || {}; opt.auth = false; return request(method, driveBase() + path, body, opt); }

  /* ---------------- Quota, VIP & Profile Cache ---------------- */
  function cacheQuota(q){ writeJsonItem('quota_cache', q || {}); set('quota_ts', now()); }
  function getQuotaCache(){ return readJsonItem('quota_cache', {}); }
  function quotaFresh(ms){ var t = Number(item('quota_ts', '0') || 0); return t > 0 && now() - t < (ms || 600000); }
  function about(force){
    if(!force && quotaFresh(600000)){
      var old = getQuotaCache();
      if(old && old.quota) return old;
    }
    var r = requestDrive('GET', '/drive/v1/about', null, {});
    if(r && r.quota) cacheQuota(r);
    return r;
  }
  function fetchVip(force){
    var ts = Number(item('vip_ts', '0') || 0);
    if(!force && ts > 0 && now() - ts < 1800000){
      var old = readJsonItem('vip_cache', null);
      if(old) return old;
    }
    var r = requestDrive('GET', '/drive/v1/privilege/vip', null, {});
    if(r && !r.error && !r.error_code && r.data){
      writeJsonItem('vip_cache', r.data);
      set('vip_ts', now());
      return r.data;
    }
    return readJsonItem('vip_cache', null);
  }
  function fetchUserMe(force){
    var ts = Number(item('user_me_ts', '0') || 0);
    if(!force && ts > 0 && now() - ts < 1800000){
      var old = readJsonItem('user_me_cache', null);
      if(old) return old;
    }
    var r = request('GET', userBase() + '/user/v1/user/me', null, { auth: true });
    if(r && !r.error && !r.error_code && (r.name || r.email || r.phone_number || r.sub)){
      writeJsonItem('user_me_cache', r);
      set('user_me_ts', now());
      if(r.name || r.email) set('username', s(r.name || r.email));
      return r;
    }
    return readJsonItem('user_me_cache', null);
  }
  function vipLabel(){
    var v = readJsonItem('vip_cache', null);
    if(!v || !v.status) return '';
    if(s(v.status).toLowerCase() === 'ok' || s(v.type).toLowerCase() === 'platinum'){
      var exp = v.expire ? formatShortDate(v.expire) : '';
      return 'VIP' + (exp ? (' · 至 ' + exp) : '');
    }
    return '免费版';
  }
  function quotaSummary(){
    var a = getQuotaCache(), q = a && a.quota ? a.quota : a;
    var usage = Number(q && q.usage || 0), limit = Number(q && q.limit || 0);
    if(!limit) return '';
    var pct = Math.max(0, Math.min(100, Math.round(usage * 100 / limit)));
    return formatSize(usage) + ' / ' + formatSize(limit) + ' · ' + pct + '%';
  }
  function pushRecent(v){
    v = trim(v);
    if(!v) return;
    var a = readJsonItem('recent_inputs', []);
    if(!isArr(a)) a = [];
    var out = [v], i;
    for(i = 0; i < a.length && out.length < 8; i++) if(a[i] !== v) out.push(a[i]);
    writeJsonItem('recent_inputs', out);
  }
  function recentInputs(){ var a = readJsonItem('recent_inputs', []); return isArr(a) ? a : []; }

  /* ---------------- Drive Provider (100% full capability + handoff safety) ---------------- */
  function isFolder(f){ return s(f && f.kind).indexOf('folder') >= 0; }
  function isVideo(f){
    var m = s(f && f.mime_type).toLowerCase(), n = s(f && (f.name || f.path)).toLowerCase();
    return m.indexOf('video') >= 0 || /\.(mp4|mkv|avi|mov|wmv|flv|webm|m4v|ts|m2ts|rmvb|rm|3gp|mpeg|mpg)(\?|$)/i.test(n);
  }
  function isImage(f){
    var m = s(f && f.mime_type).toLowerCase(), n = s(f && (f.name || f.path)).toLowerCase();
    return m.indexOf('image') >= 0 || /\.(jpg|jpeg|png|webp|gif|bmp)(\?|$)/i.test(n);
  }
  function isStarred(f){
    if(!f) return false;
    if(f.starred === true) return true;
    var x = f.system_tag || f.system_tags || f.tags || [];
    if(typeof x === 'string') return /(^|[,\s])STAR($|[,\s])/i.test(x);
    if(isArr(x)) for(var i = 0; i < x.length; i++) if(s(x[i]).toUpperCase() === 'STAR') return true;
    return false;
  }
  function normIds(v){
    var arr = isArr(v) ? v : [v], out = [], i;
    for(i = 0; i < arr.length; i++) if(s(arr[i])) out.push(s(arr[i]));
    return out;
  }
  function listFiles(parentId, pageToken, limit, order){
    var filters = JSON.stringify({ phase: { eq: 'PHASE_TYPE_COMPLETE' }, trashed: { eq: false } });
    var qs = queryString({ parent_id: parentId || '', page_token: pageToken || '', with_audit: 'true', thumbnail_size: 'SIZE_LARGE', filters: filters, limit: limit || 200, order: order || 'NAME_ASC' });
    return requestDrive('GET', '/drive/v1/files?' + qs, null, {});
  }
  function listByFilter(filters, pageToken, limit, order){
    var qs = queryString({ parent_id: '*', page_token: pageToken || '', with_audit: 'true', thumbnail_size: 'SIZE_LARGE', filters: JSON.stringify(filters || {}), limit: limit || 200, order: order || 'MODIFY_TIME_DESC' });
    return requestDrive('GET', '/drive/v1/files?' + qs, null, {});
  }
  function listTrash(pageToken, limit, order){ return listByFilter({ trashed: { eq: true } }, pageToken, limit, order || 'MODIFY_TIME_DESC'); }
  function listAll(pageToken, limit, order){ return listByFilter({ phase: { eq: 'PHASE_TYPE_COMPLETE' }, trashed: { eq: false } }, pageToken, limit, order || 'MODIFY_TIME_DESC'); }
  function listStarred(pageToken, limit, order){ return listByFilter({ phase: { eq: 'PHASE_TYPE_COMPLETE' }, trashed: { eq: false }, system_tag: { in: 'STAR' } }, pageToken, limit, order || 'MODIFY_TIME_DESC'); }
  function searchFiles(keyword, pageToken, limit){
    keyword = trim(keyword);
    if(!keyword) return { files: [], next_page_token: '' };
    var filters = JSON.stringify({ name: { contains: keyword }, trashed: { eq: false }, phase: { eq: 'PHASE_TYPE_COMPLETE' } });
    var qs = queryString({ page_token: pageToken || '', with_audit: 'true', thumbnail_size: 'SIZE_LARGE', filters: filters, limit: limit || 200, order: 'MODIFY_TIME_DESC' });
    return requestDrive('GET', '/drive/v1/files?' + qs, null, {});
  }
  function getFile(id, usage){
    var qs = queryString({ _magic: '2021', usage: usage || 'PLAY', thumbnail_size: 'SIZE_LARGE', with: 'subtitle_files' });
    return requestDrive('GET', '/drive/v1/files/' + enc(id) + '?' + qs, null, {});
  }
  function createFolder(name, parentId){ return requestDrive('POST', '/drive/v1/files', { kind: 'drive#folder', name: trim(name), parent_id: parentId || '' }, {}); }
  function rename(id, name){ return requestDrive('PATCH', '/drive/v1/files/' + enc(id), { name: trim(name) }, {}); }
  function trash(ids){ return requestDrive('POST', '/drive/v1/files:batchTrash', { ids: normIds(ids) }, {}); }
  function untrash(ids){ return requestDrive('POST', '/drive/v1/files:batchUntrash', { ids: normIds(ids) }, {}); }
  function purge(ids){ return requestDrive('POST', '/drive/v1/files:batchDelete', { ids: normIds(ids) }, {}); }
  function emptyTrash(){ return requestDrive('PATCH', '/drive/v1/files/trash:empty', {}, {}); }
  function move(ids, parentId){ return requestDrive('POST', '/drive/v1/files:batchMove', { ids: normIds(ids), to: { parent_id: s(parentId || '') } }, {}); }
  function copyFiles(ids, parentId){ return requestDrive('POST', '/drive/v1/files:batchCopy', { ids: normIds(ids), to: { parent_id: s(parentId || '') } }, {}); }
  function star(ids){ return requestDrive('POST', '/drive/v1/files:star', { ids: normIds(ids) }, {}); }
  function unstar(ids){ return requestDrive('POST', '/drive/v1/files:unstar', { ids: normIds(ids) }, {}); }
  function createShare(ids, passCode, days){
    var body = { file_ids: normIds(ids), share_to: 'publiclink', expiration_days: days == null ? -1 : Number(days), pass_code_option: passCode ? 'REQUIRED' : 'NOT_REQUIRED' };
    if(passCode) body.pass_code = passCode;
    return requestDrive('POST', '/drive/v1/share', body, {});
  }
  function parseShareInput(text){
    text = s(text).replace(/[\r\n]+/g, ' ').trim();
    var m = text.match(/https?:\/\/(?:www\.)?(?:mypikpak\.(?:com|net)|pikpak\.me|pikpakdrive\.com)\/s\/([A-Za-z0-9_-]+)/i);
    if(!m) return null;
    var p = text.match(/(?:密码|提取码|pass(?:code)?)[\s:：=]*([A-Za-z0-9_-]{1,16})/i);
    return { share_id: m[1], pass_code: p ? p[1] : '', raw: text };
  }
  function shareRoot(shareId, passCode, pageToken){
    var qs = queryString({ share_id: shareId, pass_code: passCode || '', page_token: pageToken || '', pass_code_token: '', thumbnail_size: 'SIZE_LARGE', folders_first: 'true', limit: 100, order: 'NAME_ASC' });
    return requestPublic('GET', '/drive/v1/share?' + qs, null, {});
  }
  function shareDetail(shareId, parentId, passToken, pageToken){
    var qs = queryString({ share_id: shareId, parent_id: parentId || '', pass_code_token: passToken || '', page_token: pageToken || '', thumbnail_size: 'SIZE_LARGE', folders_first: 'true', limit: 100, order: 'NAME_ASC' });
    return requestPublic('GET', '/drive/v1/share/detail?' + qs, null, {});
  }
  function shareFileInfo(shareId, fileId, passToken){
    var qs = queryString({ share_id: shareId, file_id: fileId, pass_code_token: passToken || '', folder_id: '' });
    return requestPublic('GET', '/drive/v1/share/file_info?' + qs, null, {});
  }
  function resolveMagnet(magnet){
    var body = { urls: s(magnet), page_size: 500, thumbnail_type: 'FROM_HASH' };
    var res = requestPublic('POST', '/drive/v1/resource/list?client_id=' + enc(WEB_PROFILE.client_id), body, {});
    if(!res || !res.list || !isArr(res.list.resources)) return { raw: res, name: '', files: [] };
    var top = res.list.resources, files = [], rootName = top.length ? s(top[0].name) : '';
    var singleRoot = top.length === 1 && top[0] && top[0].is_dir;
    function walk(arr, prefix, depth){
      if(depth > 8 || !isArr(arr)) return;
      for(var i = 0; i < arr.length; i++){
        var it = arr[i] || {}, name = s(it.name);
        if(!name) continue;
        var p = prefix ? (prefix + '/' + name) : name;
        if(it.is_dir || it.dir){ walk(it.dir && it.dir.resources ? it.dir.resources : [], p, depth + 1); continue; }
        var meta = it.meta || {};
        files.push({ id: s(it.id), name: name, path: p, size: Number(it.file_size || 0), hash: s(meta.hash), mime_type: s(meta.mime_type), icon: s(meta.icon), file_index: it.file_index == null ? '' : s(it.file_index) });
      }
    }
    if(singleRoot) walk(top[0].dir && top[0].dir.resources ? top[0].dir.resources : [], '', 1);
    else walk(top, '', 0);
    return { raw: res, name: rootName, files: files };
  }
  function instantCreate(file, parentId){
    file = file || {};
    if(!file.hash) return { error: 'NO_GCID', error_description: '该文件没有秒传哈希' };
    var body = { kind: 'drive#file', name: file.name || 'PikPak临时文件', size: s(file.size || 0), hash: file.hash, upload_type: 'UPLOAD_TYPE_RESUMABLE', parent_id: parentId || '', body: { duration: '', width: '', height: '' }, objProvider: { provider: 'UPLOAD_TYPE_UNKNOWN' } };
    return requestDrive('POST', '/drive/v1/files', body, {});
  }
  function createOffline(url, parentId, name, fileIndex){
    var u = { url: s(url) };
    if(fileIndex !== undefined && fileIndex !== null && s(fileIndex) !== '') u.files = [s(fileIndex)];
    var body = { kind: 'drive#file', name: name || '', upload_type: 'UPLOAD_TYPE_URL', url: u, parent_id: parentId || '', folder_type: '' };
    return requestDrive('POST', '/drive/v1/files', body, {});
  }
  function listTasks(pageToken, phase){
    var filter = '';
    if(phase && phase !== 'ALL') filter = JSON.stringify({ phase: { in: phase } });
    var qs = queryString({ type: 'offline', thumbnail_size: 'SIZE_SMALL', limit: 100, page_token: pageToken || '', with: 'reference_resource', filters: filter });
    return requestDrive('GET', '/drive/v1/tasks?' + qs, null, {});
  }
  function taskById(id){
    var filters = JSON.stringify({ id: { in: s(id) } });
    var qs = queryString({ type: 'offline', page_token: '', filters: filters, with: 'reference_resource' });
    return requestDrive('GET', '/drive/v1/tasks?' + qs, null, {});
  }
  function waitTaskFile(taskId){
    var waits = [0, 120, 180, 260, 420, 650, 900, 1200];
    for(var i = 0; i < waits.length; i++){
      if(waits[i] > 0) sleepMs(waits[i]);
      var r = taskById(taskId), t = r && r.tasks && r.tasks.length ? r.tasks[0] : null;
      if(t && t.file_id) return s(t.file_id);
      if(t && t.phase === 'PHASE_TYPE_ERROR') return '';
    }
    return '';
  }
  function deleteTasks(ids, deleteFiles){
    var qs = queryString({ task_ids: normIds(ids).join(','), delete_files: deleteFiles ? 'true' : 'false' });
    return requestDrive('DELETE', '/drive/v1/tasks?' + qs, null, {});
  }
  function ensureMyPack(){
    var cached = item('my_pack_id', '');
    var r = listFiles('', '', 500, 'NAME_ASC');
    var ok = !!(r && !r.error && !r.error_code);
    var a = r && isArr(r.files) ? r.files : [];
    if(ok){
      for(var i = 0; i < a.length; i++){
        var f = a[i] || {};
        if(isFolder(f) && s(f.name).toLowerCase() === 'my pack'){
          set('my_pack_id', s(f.id));
          return { ok: true, id: s(f.id), file: f, created: false };
        }
      }
      if(cached) clear('my_pack_id');
    } else {
      return r || { error: 'MY_PACK_LIST_FAILED', error_description: '读取根目录失败' };
    }
    r = createFolder('My Pack', '');
    if(!r || r.error || r.error_code) return r || { error: 'MY_PACK_CREATE_FAILED', error_description: '创建 My Pack 失败' };
    var nf = r.file || r, id = s(nf.id || r.file_id || '');
    if(!id) return { error: 'MY_PACK_ID_MISSING', error_description: 'My Pack 创建成功但未返回 ID' };
    set('my_pack_id', id);
    return { ok: true, id: id, file: nf, created: true };
  }

  /* Safe temp lifecycle (handoff-scoped, strictly batchTrash — NEVER batchDelete) */
  function handoffAutoTrashEnabled(){ return item('handoff_auto_trash', 'on') !== 'off'; }
  function readTemps(){ var a = readJsonItem('temp_files', []); return isArr(a) ? a : []; }
  function writeTemps(a){ writeJsonItem('temp_files', isArr(a) ? a : []); }
  function queueTemp(id){
    id = s(id);
    if(!id) return;
    var origin = readMyVar(TEMP_ORIGIN_VAR, '') || 'internal';
    if(origin === 'handoff' && !handoffAutoTrashEnabled()) return;
    var a = readTemps(), e = { id: id, ts: now(), origin: origin, session: readMyVar(TEMP_SESSION_VAR, '') };
    for(var i = a.length - 1; i >= 0; i--) if(s(a[i] && a[i].id) === id) a.splice(i, 1);
    a.push(e);
    if(a.length > 50) a = a.slice(a.length - 50);
    writeTemps(a);
  }
  function trashTempIds(ids){
    var list = normIds(ids);
    if(!list.length) return { ok: true, count: 0, moved: 0 };
    var r = trash(list);
    if(r && (r.error || r.error_code)) return r;
    return { ok: true, count: list.length, moved: list.length, raw: r };
  }
  function cleanupTemps(force){
    if(!loggedIn()) return { ok: false, error: 'NOT_LOGGED_IN', error_description: '请先登录 PikPak' };
    var a = readTemps();
    if(!a.length) return { ok: true, count: 0, moved: 0 };
    var t = now(), ids = [], keep = [];
    for(var i = 0; i < a.length; i++){
      var e = a[i] || {}, eid = s(e.id), ts = Number(e.ts || 0);
      var eligible = !!force || (ts > 0 && t - ts > 900000);
      if(eid && eligible && ids.length < 20) ids.push(eid);
      else keep.push(e);
    }
    if(!ids.length) return { ok: true, count: 0, moved: 0, kept: keep.length };
    var r = trashTempIds(ids);
    if(!r || r.error || r.error_code) return r || { error: 'TRASH_FAILED', error_description: '临时文件移入回收站失败' };
    writeTemps(keep);
    return { ok: true, count: ids.length, moved: ids.length, kept: keep.length };
  }
  function cleanupHandoffSession(sessId){
    sessId = s(sessId);
    if(!sessId) return { ok: true, count: 0, moved: 0 };
    if(!loggedIn()) return { ok: false, error: 'NOT_LOGGED_IN', error_description: '登录状态已失效' };
    var a = readTemps(), ids = [], keep = [];
    for(var i = 0; i < a.length; i++){
      var e = a[i] || {};
      if(s(e.id) && s(e.origin) === 'handoff' && s(e.session) === sessId && ids.length < 20) ids.push(s(e.id));
      else keep.push(e);
    }
    if(!ids.length) return { ok: true, count: 0, moved: 0 };
    var r = trashTempIds(ids);
    if(!r || r.error || r.error_code) return r || { error: 'TRASH_FAILED', error_description: '临时文件移入回收站失败' };
    writeTemps(keep);
    return { ok: true, count: ids.length, moved: ids.length, kept: keep.length };
  }

  /* ---------------- Playback Engine (Test23 PlayModel Contract + Smart Strategies) ---------------- */
  var _detailCache = {};
  function linkOf(x){ if(!x) return ''; if(typeof x === 'string') return x; return s(x.url || x.web_content_link || (x.link && x.link.url) || ''); }
  function videoFlag(u){ u = s(u); return u && u.indexOf('#isVideo=true#') < 0 ? (u + '#isVideo=true#') : u; }
  function imageFlag(u){ u = s(u); return u && u.indexOf('#.jpg') < 0 && u.indexOf('#.png') < 0 ? (u + '#.jpg') : u; }
  function mediaType(u){
    u = s(u).split('#')[0].split('?')[0].toLowerCase();
    return /\.m3u8$/.test(u) ? 'HLS' : /\.(mp4|m4v|mov)$/.test(u) ? 'MP4' : /\.mpd$/.test(u) ? 'DASH' : /\.mkv$/.test(u) ? 'MKV' : '未知';
  }
  function formatMediaLabel(m, i){
    var n = clean(m.resolution_name || m.media_name || '');
    if(!n) n = m.is_origin ? '原画' : ('官方线路 ' + (i + 1));
    if(m.is_origin && n.indexOf('原画') < 0 && n.toLowerCase().indexOf('origin') < 0) n = '原画 · ' + n;
    var u = linkOf(m.link), mt = mediaType(u);
    if((mt === 'HLS' || mt === 'MP4') && n.toUpperCase().indexOf(mt) < 0) n += ' · ' + mt;
    return n;
  }
  function startupMode(){
    var route = item('playback_route', 'media');
    var mode = item('playback_startup_mode', '');
    if(mode === 'high' || mode === 'balanced' || mode === 'raw' || mode === 'official') return mode;
    return route === 'raw' ? 'raw' : 'official';
  }
  function qualityRank(line, mode){
    var n = s(line.name).toLowerCase(), isRaw = line.kind === 'raw';
    if(mode === 'raw') return isRaw ? 0 : 10;
    if(mode === 'high'){
      if(isRaw) return 100;
      if(/2160|4k|原画|origin/.test(n)) return 0;
      if(/1080|全高清/.test(n)) return 1;
      if(/720|高清/.test(n)) return 2;
      if(/480|标清/.test(n)) return 3;
      return 4;
    }
    if(mode === 'balanced'){
      if(isRaw) return 100;
      if(/720|1280\s*[x×]\s*720|高清/.test(n)) return 0;
      if(/1080|1920\s*[x×]\s*1080|全高清/.test(n)) return 1;
      if(/480|标清/.test(n)) return 2;
      if(/2160|4k|原画|origin/.test(n)) return 4;
      return 3;
    }
    return isRaw ? 100 : 1;
  }
  function collectLines(d, overrideMode){
    var lines = [], seen = {};
    var medias = d && isArr(d.medias) ? d.medias : [];
    var rawUrl = s((d && d.web_content_link) || (d && d.links && d.links['application/octet-stream'] ? d.links['application/octet-stream'].url : '') || '');
    for(var i = 0; i < medias.length; i++){
      var m = medias[i] || {};
      if(m.is_visible === false || m.need_more_quota === true) continue;
      var u = linkOf(m.link);
      if(!u || seen[u]) continue;
      seen[u] = 1;
      lines.push({
        name: formatMediaLabel(m, i),
        url: u,
        kind: 'media',
        format: mediaType(u),
        isOrigin: !!m.is_origin,
        expireMs: linkExpiryMs(u, m.link && m.link.expire)
      });
    }
    if(rawUrl && !seen[rawUrl]){
      seen[rawUrl] = 1;
      lines.push({
        name: lines.length ? '原文件直链 · 备用' : '原文件直链',
        url: rawUrl,
        kind: 'raw',
        format: mediaType(rawUrl),
        isOrigin: true,
        expireMs: linkExpiryMs(rawUrl, '')
      });
    } else if(rawUrl && seen[rawUrl] && (overrideMode || startupMode()) === 'raw'){
      for(var j = 0; j < lines.length; j++){
        if(lines[j].url === rawUrl){
          var same = lines.splice(j, 1)[0];
          same.name = '原文件直链 · 兼容';
          same.kind = 'raw';
          lines.unshift(same);
          break;
        }
      }
    }
    var mode = overrideMode || startupMode();
    if(mode !== 'official' && lines.length > 1){
      var indexed = [];
      for(var k = 0; k < lines.length; k++) indexed.push({ i: k, r: qualityRank(lines[k], mode), item: lines[k] });
      indexed.sort(function(a, b){ return (a.r - b.r) || (a.i - b.i); });
      lines = [];
      for(k = 0; k < indexed.length; k++) lines.push(indexed[k].item);
    }
    return lines;
  }
  function subtitleOf(d){
    var arr = d && isArr(d.subtitle_files) ? d.subtitle_files : [];
    var zh = '', other = '';
    for(var i = 0; i < arr.length; i++){
      var sf = arr[i] || {};
      var u = linkOf(sf) || linkOf(sf.link);
      var name = s(sf.name || sf.file_name || sf.language || u).toLowerCase();
      if(!u) continue;
      var ok = /\.(srt|vtt|ass|ssa)(\?|$)/i.test(name) || s(sf.mime_type).toLowerCase().indexOf('subtitle') >= 0;
      if(!ok) continue;
      if(/(?:^|[^a-z])(?:zh|chs|cht|cn|sc|tc)(?:[^a-z]|$)|中文|简体|繁体|繁體|中字/i.test(name)){
        if(!zh) zh = u;
      } else if(!other){
        other = u;
      }
    }
    return zh || other;
  }
  function detailLinksFresh(d){
    if(!d || d.error || d.error_code) return false;
    var lines = collectLines(d, 'official');
    if(!lines.length) return false;
    var t = now();
    for(var i = 0; i < lines.length; i++){
      if(lines[i].expireMs > 0 && lines[i].expireMs - t < 60000) return false;
    }
    return true;
  }
  function playFromDetail(d, mimeHint, preferredUrl, overrideMode){
    if(!d || d.error || d.error_code) return 'toast://' + errorText(d);
    var mime = s(d.mime_type || mimeHint).toLowerCase();
    var lines = collectLines(d, overrideMode);
    var isVid = mime.indexOf('video') >= 0 || (isArr(d.medias) && d.medias.length > 0);
    var rawUrl = s((d && d.web_content_link) || (d && d.links && d.links['application/octet-stream'] ? d.links['application/octet-stream'].url : '') || '');
    if(isVid){
      if(!lines.length) return 'toast://PikPak 暂未返回可播放地址';
      if(preferredUrl){
        for(var p = 0; p < lines.length; p++){
          if(lines[p].url === preferredUrl){
            lines.unshift(lines.splice(p, 1)[0]);
            break;
          }
        }
      }
      var names = [], urls = [], headers = [];
      for(var i = 0; i < lines.length; i++){
        names.push(lines[i].name);
        urls.push(videoFlag(lines[i].url));
        headers.push({});
      }
      var model = { names: names, urls: urls, headers: headers };
      var sub = subtitleOf(d);
      if(sub) model.subtitle = sub;
      return JSON.stringify(model);
    }
    if(mime.indexOf('audio') >= 0) return rawUrl ? (rawUrl + '#isMusic=true#') : 'toast://PikPak 暂未返回音频地址';
    if(mime.indexOf('image') >= 0) return rawUrl ? imageFlag(rawUrl) : 'toast://PikPak 暂未返回图片地址';
    return rawUrl ? ('download://' + rawUrl) : 'toast://PikPak 暂未返回下载地址';
  }
  function playable(d, mime, needMedia){
    if(!d || d.error || d.error_code) return false;
    if(s(d.mime_type || mime).toLowerCase().indexOf('video') < 0) return true;
    if(isArr(d.medias) && d.medias.length) return true;
    return !needMedia && !!(d.web_content_link || (d.links && JSON.stringify(d.links) !== '{}'));
  }
  function getPlayDetail(id, mime, isTemp, forceFresh){
    var t = now(), old = _detailCache[id];
    var useCache = !forceFresh && item('playback_force_fresh', 'off') !== 'on';
    if(useCache && !isTemp && old && t - old.ts < 180000 && playable(old.data, mime, false) && detailLinksFresh(old.data)){
      return { data: old.data, cached: true };
    }
    var waits = isTemp ? [0, 80, 160, 280, 450] : [0], d = null;
    for(var i = 0; i < waits.length; i++){
      if(waits[i]) sleepMs(waits[i]);
      d = getFile(id, 'PLAY');
      if(playable(d, mime, isTemp)) break;
      if(d && isAuthError(d)) break;
    }
    if(d && !d.error && !d.error_code) _detailCache[id] = { ts: now(), data: d };
    return { data: d, cached: false };
  }
  function videoModel(str){
    if(typeof str !== 'string' || str.charAt(0) !== '{') return null;
    try{ var o = JSON.parse(str); return o && isArr(o.urls) && isArr(o.names) ? o : null; }catch(e){ return null; }
  }
  function recordPlayDiag(result, elapsed, origin, fresh, cached){
    var m = videoModel(result);
    var diag = {
      ts: now(),
      source: origin,
      linkMs: Math.max(0, elapsed),
      fresh: !!fresh,
      cached: !!cached,
      mode: startupMode(),
      ok: !!m,
      lines: m ? m.urls.length : 0,
      first: m ? s(m.names[0]).slice(0, 80) : '',
      format: m ? mediaType(m.urls[0]) : '未知',
      subtitle: !!(m && m.subtitle),
      errorKind: ''
    };
    if(!m){
      var txt = s(result);
      diag.errorKind = txt.indexOf('toast://') === 0 ? '取链失败' : (txt ? '非多线路输出' : '空地址');
    }
    writeJsonItem('playback_diag_v27', diag);
    return result;
  }
  function addPlayHistory(id, detail){
    if(!id || !detail) return;
    var old = readJsonItem('play_history_v27', []);
    if(!isArr(old)) old = [];
    var entry = {
      id: s(id),
      name: s(detail.name || '').slice(0, 180),
      mime: s(detail.mime_type || 'video').slice(0, 60),
      size: Number(detail.size || 0),
      thumb: s(detail.thumbnail_link || detail.icon_link || ''),
      ts: now()
    };
    var next = [entry], i;
    for(i = 0; i < old.length && next.length < 30; i++){
      if(old[i] && s(old[i].id) !== entry.id) next.push(old[i]);
    }
    writeJsonItem('play_history_v27', next);
  }
  function playHistory(){ var a = readJsonItem('play_history_v27', []); return isArr(a) ? a : []; }
  function clearPlayHistory(){ writeJsonItem('play_history_v27', []); return true; }
  function lastPlaybackDiagnostic(){ return readJsonItem('playback_diag_v27', {}); }

  function playPersonal(id, mime, isTemp, preferredUrl, overrideMode){
    if(!loggedIn()) return 'toast://请先登录 PikPak';
    id = s(id);
    var t0 = now(), fresh = item('playback_force_fresh', 'off') === 'on';
    var fetched = getPlayDetail(id, mime, !!isTemp, false);
    var d = fetched.data;
    if(isTemp && d && !d.error && !d.error_code) queueTemp(id);
    var out = playFromDetail(d, mime, preferredUrl || '', overrideMode || '');
    recordPlayDiag(out, now() - t0, isTemp ? 'magnet-temp' : 'personal', fresh && !isTemp, fetched.cached);
    if(!isTemp && videoModel(out)) addPlayHistory(id, d);
    return out;
  }
  function playShare(sid, id, token, mime){
    var t0 = now();
    var r = shareFileInfo(s(sid), s(id), s(token));
    var out = (!r || r.error || r.error_code) ? ('toast://' + (errorText(r) || '分享文件解析失败')) : playFromDetail(r.file_info || r, mime, '', '');
    return recordPlayDiag(out, now() - t0, 'share', false, false);
  }
  function materializeMagnet(file, magnet){
    if(!loggedIn()) return 'toast://播放 Magnet 前请先登录 PikPak';
    file = file || {};
    if(!isVideo(file)) return 'toast://播放列表仅支持视频文件';
    magnet = s(magnet);
    cleanupTemps(false);
    var pack = ensureMyPack();
    if(!pack || pack.error || pack.error_code) return 'toast://' + (errorText(pack) || '无法定位 My Pack 文件夹');
    var parentId = s(pack.id), id = '', r = null;
    function createdId(res){
      if(!res || res.error || res.error_code) return '';
      var f = res.file || {};
      if(f.id && (!f.phase || f.phase === 'PHASE_TYPE_COMPLETE')) return s(f.id);
      return s(res.file_id || '');
    }
    if(file.hash){
      r = instantCreate(file, parentId);
      id = createdId(r);
      if(id){
        var first = playPersonal(id, file.mime_type || 'video', true);
        if(first.indexOf('toast://PikPak 暂未返回可播放地址') !== 0) return first;
        try{ trash([id]); }catch(e){}
        r = instantCreate(file, parentId);
        id = createdId(r);
        if(id) return playPersonal(id, file.mime_type || 'video', true);
      }
    }
    r = createOffline(magnet, parentId, file.name || '', file.file_index);
    if(!r || r.error || r.error_code) return 'toast://' + (errorText(r) || '创建离线任务失败');
    id = createdId(r);
    if(!id && r.task && r.task.file_id) id = s(r.task.file_id);
    if(!id && r.task && r.task.id) id = waitTaskFile(s(r.task.id));
    if(!id) return 'toast://任务已保存到 My Pack，处理中请稍后在「离线任务」查看';
    return playPersonal(id, file.mime_type || 'video', true);
  }
  function playTaskFile(task){
    task = task || {};
    var id = s(task.file_id || (task.reference_resource && task.reference_resource.id) || '');
    if(!id) return 'toast://任务文件尚未就绪';
    var mime = s((task.reference_resource && task.reference_resource.mime_type) || (task.params && task.params.mime_type) || 'video');
    return playPersonal(id, mime, false);
  }

  /* ---------------- UI Helpers (Electric-Blue #306EFF, Zero Raw HTML, External Web Scheme Only) ---------------- */
  var PAGED_PATHS = { pikpakDrive: 1, pikpakShare: 1, pikpakTasks: 1, pikpakRecycle: 1, pikpakRecent: 1, pikpakStarred: 1, pikpakSearch: 1 };
  function route(path, params){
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
  function tab(title, active, url, colType){
    return {
      title: s(title),
      url: url,
      col_type: colType || 'scroll_button',
      extra: { lineVisible: false, backgroundColor: active ? BRAND : IDLE, textColor: active ? '#FFFFFF' : '' }
    };
  }
  function emptyBox(text, desc){
    return { title: s(text || '暂无内容'), desc: s(desc || ''), url: 'hiker://empty', col_type: 'text_center_1', extra: { lineVisible: false } };
  }
  function errorBox(text, url){
    var list = [{ title: '加载失败', desc: s(text || '请稍后重试'), url: 'hiker://empty', col_type: 'text_center_1', extra: { lineVisible: false } }];
    if(url) list.push({ title: '在内置浏览器打开核对', desc: s(url), url: 'web://' + s(url), col_type: 'text_1', extra: { lineVisible: false } });
    return list;
  }
  function section(title, desc, url){
    return { title: s(title), desc: s(desc || ''), pic_url: url ? RIGHT : '', img: url ? RIGHT : '', url: url || 'hiker://empty', col_type: url ? 'text_icon' : 'text_1', extra: { lineVisible: false } };
  }
  function driveView(){ return item('drive_view', 'list') === 'poster' ? 'poster' : 'list'; }
  function driveFilter(){ var v = item('drive_filter', 'all'); return (v === 'video' || v === 'folder') ? v : 'all'; }
  function driveSort(){ var v = item('sort', 'name_asc'); return (v === 'name_desc' || v === 'time_desc' || v === 'size_desc') ? v : 'name_asc'; }
  function filterLabel(v){ v = v || driveFilter(); return v === 'video' ? '仅视频' : (v === 'folder' ? '仅文件夹' : '全部'); }
  function sortLabel(v){ v = v || driveSort(); return v === 'name_desc' ? '名称↓' : (v === 'time_desc' ? '最新' : (v === 'size_desc' ? '大小' : '名称↑')); }
  function sortFiles(a, foldersFirst){
    var arr = (isArr(a) ? a : []).slice(0), mode = driveSort();
    arr.sort(function(x, y){
      var xf = isFolder(x), yf = isFolder(y);
      if(foldersFirst !== false && xf !== yf) return xf ? -1 : 1;
      if(mode === 'time_desc') return s(y.modified_time || y.created_time).localeCompare(s(x.modified_time || x.created_time));
      if(mode === 'size_desc') return Number(y.size || 0) - Number(x.size || 0);
      if(mode === 'name_desc') return s(y.name).toLowerCase().localeCompare(s(x.name).toLowerCase());
      return s(x.name).toLowerCase().localeCompare(s(y.name).toLowerCase());
    });
    return arr;
  }
  function matchFilter(f, mode){
    mode = mode || driveFilter();
    if(mode === 'video') return isVideo(f);
    if(mode === 'folder') return isFolder(f);
    if(mode === 'image') return isImage(f);
    return true;
  }
  function fileImg(f){
    if(isFolder(f)) return localIcon('files');
    var thumb = s(f && (f.thumbnail_link || f.icon_link) || '');
    if(thumb) return thumb;
    return isVideo(f) ? localIcon('recent') : 'hiker://images/icon_file';
  }
  function fileDesc(f){
    var a = [];
    if(isFolder(f)) a.push('文件夹');
    else {
      if(f.size != null && Number(f.size) > 0) a.push(formatSize(f.size));
      a.push(mimeKind(f.mime_type || ''));
    }
    if(f.modified_time) a.push(formatShortDate(f.modified_time));
    return a.join(' · ');
  }
  function fileLongClick(f){
    var id = s(f.id), name = s(f.name), mime = s(f.mime_type), kind = s(f.kind), starred = isStarred(f), a = [];
    a.push({ title: '详情与选画质', js: $.toString(function(fid, fn){ return $.require('pikpak').openFileDetail(fid, fn); }, id, name) });
    a.push({ title: starred ? '取消星标' : '加入星标', js: $.toString(function(fid, st){ return st ? $.require('pikpak').unstarAction(fid) : $.require('pikpak').starAction(fid); }, id, starred) });
    if(!isFolder(f)) a.push({ title: '下载原文件', js: $.toString(function(fid, mm){ return $.require('pikpak').downloadPersonal(fid, mm); }, id, mime) });
    a.push({ title: '创建分享链接', js: $.toString(function(fid, fn){ return $.require('pikpak').createShareAction(fid, fn); }, id, name) });
    a.push({ title: '移动到…', js: $.toString(function(fid, fn, kd){ return $.require('pikpak').openFolderPicker('move', fid, fn, kd); }, id, name, kind) });
    a.push({ title: '复制到…', js: $.toString(function(fid, fn, kd){ return $.require('pikpak').openFolderPicker('copy', fid, fn, kd); }, id, name, kind) });
    a.push({ title: '重命名', js: $.toString(function(fid, fn){ return $.require('pikpak').renamePrompt(fid, fn); }, id, name) });
    a.push({ title: '移入回收站', js: $.toString(function(fid, fn){ return $.require('pikpak').trashPrompt(fid, fn); }, id, name) });
    return a;
  }
  function filePlayOrOpenUrl(f){
    if(isFolder(f)) return route('pikpakDrive', { parent_id: s(f.id), name: s(f.name || '文件夹') });
    return $('#noLoading#').lazyRule(function(fid, mm){
      return $.require('pikpak').playPersonal(fid, mm, false);
    }, s(f.id), s(f.mime_type));
  }
  function renderFileCard(f, url, forceCol){
    var star = isStarred(f), title = (star ? '★ ' : '') + s(f.name || '未命名');
    var view = forceCol || ((driveView() === 'poster' && !isFolder(f) && (isVideo(f) || isImage(f))) ? 'movie_2' : 'icon_1_left_pic');
    var pic = fileImg(f);
    return {
      title: title,
      desc: fileDesc(f),
      img: pic,
      pic_url: pic,
      url: url || filePlayOrOpenUrl(f),
      col_type: view,
      extra: {
        lineVisible: false,
        inheritTitle: false,
        id: s(f.id),
        cls: isVideo(f) ? 'playlist video' : (isFolder(f) ? 'folder' : 'file'),
        longClick: fileLongClick(f)
      }
    };
  }
  function renderToolbar(d, parentId){
    d.push(tab('＋ 文件夹', false, $('', '文件夹名称').input(function(pid){ return $.require('pikpak').createFolderAction(pid, input); }, parentId || '')));
    d.push(tab('筛选 · ' + filterLabel(), driveFilter() !== 'all', $(['全部', '仅视频', '仅文件夹']).select(function(){ return $.require('pikpak').setDriveFilterAction(input); })));
    d.push(tab('排序 · ' + sortLabel(), false, $(['名称正序', '名称倒序', '最近修改', '文件大小']).select(function(){ return $.require('pikpak').setSortAction(input); })));
    d.push(tab(driveView() === 'poster' ? '视图 · 海报' : '视图 · 列表', driveView() === 'poster', $('#noLoading#').lazyRule(function(){ return $.require('pikpak').toggleDriveViewAction(); })));
    d.push(tab('搜索', false, route('pikpakSearch')));
    d.push(tab('回收站', false, route('pikpakRecycle')));
  }
  function renderFilesList(d, files, foldersFirst, filterMode){
    var sorted = sortFiles(files, foldersFirst), count = 0, view = driveView();
    if(view === 'poster'){
      var dirs = [], media = [], other = [], i;
      for(i = 0; i < sorted.length; i++){
        var it = sorted[i];
        if(!matchFilter(it, filterMode)) continue;
        count++;
        if(isFolder(it)) dirs.push(it);
        else if(isVideo(it) || isImage(it)) media.push(it);
        else other.push(it);
      }
      for(i = 0; i < dirs.length; i++) d.push(renderFileCard(dirs[i], null, 'icon_1_left_pic'));
      for(i = 0; i < media.length; i++) d.push(renderFileCard(media[i], null, 'movie_2'));
      for(i = 0; i < other.length; i++) d.push(renderFileCard(other[i], null, 'icon_1_left_pic'));
      return count;
    }
    for(var j = 0; j < sorted.length; j++){
      if(!matchFilter(sorted[j], filterMode)) continue;
      d.push(renderFileCard(sorted[j], null, 'icon_1_left_pic'));
      count++;
    }
    return count;
  }

  /* ---------------- Pagination Cache ---------------- */
  function ptKey(scope, n){ return 'pikpak_v30_pt_' + md5Hex(s(scope || 'root')) + '_' + n; }
  function getPt(scope, n){ return n <= 1 ? '' : readMyVar(ptKey(scope, n), ''); }
  function savePt(scope, n, tok){ writeMyVar(ptKey(scope, n + 1), s(tok)); }

  /* ---------------- 19 Clean Pages (Electric-Blue #306EFF UI) ---------------- */
  function home(){
    setTitle('PikPak');
    var d = [], n = pageNo(), logged = loggedIn(), stale = logged && sessionRecoveryRequired();
    if(n === 1){
      var statusTitle = logged ? (username() || 'PikPak 云盘') : 'PikPak 云盘';
      var qStr = quotaSummary(), vStr = vipLabel();
      var statusDesc = logged
        ? (stale ? '会话已过期 · 点击重新同步' : [vStr, qStr || '点击刷新容量'].filter(Boolean).join(' · '))
        : '点击登录官方网页 · 公开分享免登录可看';
      d.push({
        title: statusTitle,
        desc: statusDesc,
        pic_url: localIcon('logo'),
        img: localIcon('logo'),
        col_type: 'avatar',
        url: logged && !stale ? $('#noLoading#').lazyRule(function(){ return $.require('pikpak').refreshQuotaCard(); }) : route('pikpakAccount'),
        extra: { id: 'pikpak_status', lineVisible: false }
      });

      var navs = [
        ['我的文件', 'files', route('pikpakDrive')],
        ['My Pack', 'mypack', $('#noLoading#').lazyRule(function(){ return $.require('pikpak').openMyPack(); })],
        ['离线任务', 'tasks', route('pikpakTasks')],
        ['最近播放', 'recent', route('pikpakPlayHistory')],
        ['我的账号', 'account', route('pikpakAccount')]
      ];
      for(var ni = 0; ni < navs.length; ni++){
        d.push({ title: navs[ni][0], pic_url: localIcon(navs[ni][1]), img: localIcon(navs[ni][1]), col_type: 'icon_5', url: navs[ni][2], extra: { lineVisible: false } });
      }

      d.push({
        title: '打开/搜索',
        desc: '搜索云盘文件，或粘贴分享 / Magnet / 离线链接…',
        col_type: 'input',
        url: $.toString(function(){ return $.require('pikpak').openInput(input); }),
        extra: { defaultValue: '', titleVisible: true, backgroundColor: BRAND_LIGHT }
      });

      if(stale){
        d.push({
          title: '会话已过期 · 点击重新同步官方网页',
          desc: '网页仍登录时进入文件页即可自动恢复',
          url: route('pikpakWebLogin', { recover: '1' }),
          col_type: 'text_center_1',
          extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' }
        });
      }

      d.push(tab('星标', false, route('pikpakStarred')));
      d.push(tab('最近', false, route('pikpakRecent')));
      d.push(tab('回收站', false, route('pikpakRecycle')));
      d.push(tab('＋ 文件夹', false, $('', '文件夹名称').input(function(){ return $.require('pikpak').createFolderAction('', input); })));
      d.push(tab(driveView() === 'poster' ? '视图 · 海报' : '视图 · 列表', driveView() === 'poster', $('#noLoading#').lazyRule(function(){ return $.require('pikpak').toggleDriveViewAction(); })));
      d.push(tab('筛选 · ' + filterLabel(), driveFilter() !== 'all', $(['全部', '仅视频', '仅文件夹']).select(function(){ return $.require('pikpak').setDriveFilterAction(input); })));
      d.push(tab('排序 · ' + sortLabel(), false, $(['名称正序', '名称倒序', '最近修改', '文件大小']).select(function(){ return $.require('pikpak').setSortAction(input); })));
      d.push(tab('设置', false, route('pikpakSettings')));

      var rec = recentInputs();
      for(var ri = 0; ri < rec.length && ri < 3; ri++){
        var rv = rec[ri];
        var lbl = rv.indexOf('magnet:') === 0 ? '最近磁链' : (rv.indexOf('/s/') >= 0 ? '最近分享' : '最近离线');
        d.push(tab(lbl, false, $('#noLoading#').lazyRule(function(x){ return $.require('pikpak').openInput(x); }, rv)));
      }

      if(logged){
        d.push(section('我的文件 · ' + filterLabel(), '全部', route('pikpakDrive')));
      } else {
        d.push(section('开始使用', '去登录', route('pikpakAccount')));
        d.push(emptyBox('尚未登录 PikPak', '上方可直接粘贴公开分享或 Magnet 浏览；登录账号后即可管理与秒播个人云盘。'));
      }
    }

    if(logged){
      var tok = getPt('home-root', n);
      if(n > 1 && !tok){ setResult(d); return; }
      var r = listFiles('', tok, 200, 'NAME_ASC');
      if(!r || r.error || r.error_code){
        if(n === 1){
          if(isInvalidRefresh(r)){
            d.push({ title: '🔄 重新同步官方网页登录', desc: '检测到令牌已轮换，点击恢复个人网盘', url: route('pikpakWebLogin', { recover: '1' }), col_type: 'text_center_1', extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' } });
          } else {
            d = d.concat(errorBox(errorText(r)));
          }
        }
      } else {
        savePt('home-root', n, r.next_page_token || '');
        var cnt = renderFilesList(d, r.files || [], true);
        if(!cnt && n === 1) d.push(emptyBox(filterLabel() === '全部' ? '这个文件夹还是空的' : '当前筛选没有内容'));
      }
    }
    setResult(d);
  }

  function drive(){
    var parentId = param('parent_id', ''), name = param('name', '我的文件');
    setTitle(name);
    var d = [], n = pageNo();
    if(!loggedIn()){ setResult(errorBox('请先登录 PikPak')); return; }
    if(n === 1) renderToolbar(d, parentId);
    var scope = 'drive-' + parentId, tok = getPt(scope, n);
    if(n > 1 && !tok){ setResult(d); return; }
    var r = listFiles(parentId, tok, 200, 'NAME_ASC');
    if(!r || r.error || r.error_code){
      if(n === 1) d = d.concat(errorBox(errorText(r)));
      setResult(d);
      return;
    }
    savePt(scope, n, r.next_page_token || '');
    var cnt = renderFilesList(d, r.files || [], true);
    if(!cnt && n === 1) d.push(emptyBox(filterLabel() === '全部' ? '这个文件夹还是空的' : '当前筛选没有内容'));
    setResult(d);
  }

  function fileDetail(){
    var id = param('id', ''), fallback = param('name', '文件详情');
    setTitle(fallback || '文件详情');
    var d = [];
    if(!id){ setResult([emptyBox('缺少文件 ID')]); return; }
    if(!loggedIn()){ setResult(errorBox('请先登录 PikPak')); return; }
    var f = getFile(id, 'PLAY');
    if(!f || f.error || f.error_code){ setResult(errorBox(errorText(f))); return; }
    var name = s(f.name || fallback), folder = isFolder(f), video = isVideo(f), imgFile = isImage(f);
    setTitle(name);

    var previewPic = s(f.thumbnail_link || (imgFile ? f.web_content_link : '') || '');
    if(previewPic){
      d.push({
        title: '',
        pic_url: previewPic,
        img: previewPic,
        col_type: 'pic_1_full',
        url: folder ? route('pikpakDrive', { parent_id: id, name: name }) : $('#noLoading#').lazyRule(function(fid, mm){ return $.require('pikpak').playPersonal(fid, mm, false); }, id, s(f.mime_type)),
        extra: { lineVisible: false }
      });
    }

    var metaLine = [folder ? '文件夹' : mimeKind(f.mime_type), !folder && Number(f.size || 0) > 0 ? formatSize(f.size) : '', f.modified_time ? formatShortDate(f.modified_time) : ''].filter(Boolean).join(' · ');
    d.push({ title: name, desc: metaLine, col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } });

    if(video){
      var lines = collectLines(f, '');
      var subUrl = subtitleOf(f);
      var topLabel = lines.length ? lines[0].name : '';
      d.push({
        title: '▶ 立即播放' + (topLabel ? (' · ' + topLabel) : ''),
        desc: lines.length ? ('共 ' + lines.length + ' 条线路' + (subUrl ? ' · 含外挂字幕' : '') + ' · 点击即播') : '点击提取播放地址',
        col_type: 'text_center_1',
        url: $('#noLoading#').lazyRule(function(fid, mm){ return $.require('pikpak').playPersonal(fid, mm, false); }, id, s(f.mime_type)),
        extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' }
      });
      for(var li = 0; li < lines.length; li++){
        d.push(tab(lines[li].name, li === 0, $('#noLoading#').lazyRule(function(fid, mm, prefU){
          return $.require('pikpak').playPersonal(fid, mm, false, prefU);
        }, id, s(f.mime_type), lines[li].url)));
      }
      if(lines.length) _detailCache[id] = { ts: now(), data: f };
    }

    var starred = isStarred(f);
    d.push({ title: starred ? '取消星标' : '加入星标', pic_url: localIcon('starred'), img: localIcon('starred'), col_type: 'icon_small_4', url: $('#noLoading#').lazyRule(function(fid, st){ return st ? $.require('pikpak').unstarAction(fid) : $.require('pikpak').starAction(fid); }, id, starred), extra: { lineVisible: false } });
    d.push({ title: '创建分享', pic_url: localIcon('mypack'), img: localIcon('mypack'), col_type: 'icon_small_4', url: $('#noLoading#').lazyRule(function(fid, fn){ return $.require('pikpak').createShareAction(fid, fn); }, id, name), extra: { lineVisible: false } });
    d.push({ title: folder ? '打开目录' : '下载文件', pic_url: localIcon(folder ? 'files' : 'tasks'), img: localIcon(folder ? 'files' : 'tasks'), col_type: 'icon_small_4', url: folder ? route('pikpakDrive', { parent_id: id, name: name }) : $('#noLoading#').lazyRule(function(fid, mm){ return $.require('pikpak').downloadPersonal(fid, mm); }, id, s(f.mime_type)), extra: { lineVisible: false } });
    d.push({ title: '移入回收站', pic_url: localIcon('trash'), img: localIcon('trash'), col_type: 'icon_small_4', url: 'confirm://确定把“' + name + '”移到回收站？.js:' + $.toString(function(fid){ return $.require('pikpak').trashAction(fid); }, id), extra: { lineVisible: false } });

    d.push(tab('移动到…', false, $('#noLoading#').lazyRule(function(fid, fn, kd){ return $.require('pikpak').openFolderPicker('move', fid, fn, kd); }, id, name, s(f.kind)), 'flex_button'));
    d.push(tab('复制到…', false, $('#noLoading#').lazyRule(function(fid, fn, kd){ return $.require('pikpak').openFolderPicker('copy', fid, fn, kd); }, id, name, s(f.kind)), 'flex_button'));
    d.push(tab('重命名', false, $('', '新名称（当前：' + name + '）').input(function(fid){ return $.require('pikpak').renameAction(fid, input); }, id), 'flex_button'));

    d.push(section('文件信息'));
    var rows = [
      ['创建时间', formatDate(f.created_time)],
      ['修改时间', formatDate(f.modified_time)],
      ['文件 ID', s(f.id || id)],
      ['父目录 ID', s(f.parent_id || '根目录')],
      ['GCID / Hash', s(f.hash || '')]
    ];
    for(var ri = 0; ri < rows.length; ri++){
      if(!rows[ri][1]) continue;
      var copyable = rows[ri][0].indexOf('ID') >= 0 || rows[ri][0].indexOf('Hash') >= 0;
      d.push({ title: rows[ri][0], desc: rows[ri][1] + (copyable ? '（点击复制）' : ''), url: copyable ? ('copy://' + rows[ri][1]) : 'hiker://empty', col_type: 'text_1', extra: { lineVisible: false } });
    }
    setResult(d);
  }

  function sharePage(opt){
    opt = opt || {};
    var shareId = s(opt.share_id || param('share_id', ''));
    var pass = s(opt.pass_code || param('pass_code', ''));
    var parentId = s(opt.parent_id || param('parent_id', ''));
    var passToken = s(opt.pass_token || param('pass_token', ''));
    var d = [], n = pageNo();
    setTitle('PikPak 分享');
    if(!shareId){ setResult(errorBox('缺少 PikPak 分享 ID')); return; }
    if(n === 1){
      d.push({ title: '分享链接 · ' + shareId, desc: pass ? '已携带提取码 · 点击复制' : '点击复制分享地址', url: 'copy://https://mypikpak.com/s/' + shareId + (pass ? (' 密码：' + pass) : ''), col_type: 'text_1', extra: { lineVisible: false } });
    }
    var scope = 'share-' + shareId + '-' + parentId, tok = getPt(scope, n);
    if(n > 1 && !tok){ setResult(d); return; }
    var r = parentId ? shareDetail(shareId, parentId, passToken, tok) : shareRoot(shareId, pass, tok);
    if(!r || r.error || r.error_code){ setResult(d.concat(errorBox(errorText(r), 'https://mypikpak.com/s/' + shareId))); return; }
    if(!parentId && r.title) setTitle(r.title);
    savePt(scope, n, r.next_page_token || '');
    passToken = passToken || s(r.pass_code_token || '');
    var files = isArr(r.files) ? r.files : [];
    if(!files.length){
      if(r.share_status === 'PASS_CODE_ERROR' || r.share_status === 'PASS_CODE_EMPTY'){
        d.push({ title: '需要提取密码 · 点击输入', desc: s(r.share_status_text || ''), url: $('', '请输入分享密码').input(function(sid){ return $.require('pikpak').sharePassRoute(sid, input); }, shareId), col_type: 'text_center_1', extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' } });
      } else if(n === 1){
        d.push(emptyBox(r.share_status_text || '分享中暂无文件'));
      }
      setResult(d);
      return;
    }
    files = sortFiles(files, true);
    for(var i = 0; i < files.length; i++){
      var f = files[i];
      var u = isFolder(f)
        ? route('pikpakShare', { share_id: shareId, pass_code: pass, parent_id: s(f.id), pass_token: passToken })
        : $('#noLoading#').lazyRule(function(sid, fid, pt, mm){ return $.require('pikpak').playShare(sid, fid, pt, mm); }, shareId, s(f.id), passToken, s(f.mime_type));
      var pic = fileImg(f);
      d.push({ title: s(f.name || '未命名'), desc: fileDesc(f), img: pic, pic_url: pic, url: u, col_type: 'icon_1_left_pic', extra: { lineVisible: false, inheritTitle: false } });
    }
    setResult(d);
  }

  function magnetPage(opt){
    opt = opt || {};
    var magnet = s(opt.magnet || param('magnet', ''));
    setTitle('Magnet 视频');
    var d = [];
    if(!magnet){ setResult(errorBox('缺少 Magnet 链接')); return; }
    var autoTrash = handoffAutoTrashEnabled();
    d.push({
      title: 'Magnet 磁力播放',
      desc: loggedIn() ? ('落盘 My Pack · 秒传优先 · ' + (autoTrash ? '退出调用页自动回收' : '保留在 My Pack')) : '可预览视频列表；起播前需先登录 PikPak',
      url: 'copy://' + magnet,
      col_type: 'text_1',
      extra: { lineVisible: false }
    });
    if(!loggedIn()){
      d.push({ title: '登录 PikPak 后秒播', url: route('pikpakAccount'), col_type: 'text_center_1', extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' } });
    }
    var r = resolveMagnet(magnet), all = r.files || [], videos = [];
    if(r.raw && (r.raw.error || r.raw.error_code)){ setResult(d.concat(errorBox(errorText(r.raw)))); return; }
    for(var i = 0; i < all.length; i++) if(isVideo(all[i])) videos.push(all[i]);
    if(!videos.length){
      d.push(emptyBox(all.length ? '该 Magnet 未识别到视频文件' : 'PikPak 暂未解析出文件列表'));
      setResult(d);
      return;
    }
    d.push(section('视频列表 (' + videos.length + ')', all.length > videos.length ? ('已隐藏 ' + (all.length - videos.length) + ' 个非视频') : '秒传优先'));
    for(i = 0; i < videos.length; i++){
      var vf = videos[i];
      var pic = s(vf.icon || localIcon('recent'));
      d.push({
        title: s(vf.path || vf.name || '未命名'),
        desc: formatSize(vf.size || 0) + (vf.hash ? ' · 秒传可用' : ' · 离线备用'),
        img: pic,
        pic_url: pic,
        url: $('#noLoading#').lazyRule(function(fJson, mag){ return $.require('pikpak').playMagnet(JSON.parse(fJson), mag); }, JSON.stringify(vf), magnet),
        col_type: 'icon_1_left_pic',
        extra: { lineVisible: false, inheritTitle: false, id: s(vf.id), cls: 'playlist video' }
      });
    }
    setResult(d);
  }

  function tasksPage(){
    setTitle('离线任务');
    var d = [];
    if(!loggedIn()){ setResult(errorBox('请先登录 PikPak').concat([{ title: '前往登录', url: route('pikpakAccount'), col_type: 'text_center_1', extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' } }])); return; }
    var filter = readMyVar('pikpak_task_filter', 'ALL');
    d.push(tab('＋ 添加任务', false, $('', '粘贴 Magnet / HTTP / HTTPS 链接').input(function(){ return $.require('pikpak').addOfflineAction(input); })));
    d.push(tab('清理临时文件', false, 'confirm://确定将登记的临时播放文件移入回收站？.js:' + $.toString(function(){ return $.require('pikpak').cleanupTempAction(); })));
    var tabs = [['全部', 'ALL'], ['进行中', 'PHASE_TYPE_RUNNING,PHASE_TYPE_PENDING'], ['已完成', 'PHASE_TYPE_COMPLETE'], ['失败', 'PHASE_TYPE_ERROR']];
    for(var ti = 0; ti < tabs.length; ti++){
      d.push(tab(tabs[ti][0], filter === tabs[ti][1], $('#noLoading#').lazyRule(function(v){ putMyVar('pikpak_task_filter', v); refreshPage(false); return 'hiker://empty'; }, tabs[ti][1]), 'flex_button'));
    }
    var r = listTasks('', filter);
    if(!r || r.error || r.error_code){ setResult(d.concat(errorBox(errorText(r)))); return; }
    var a = isArr(r.tasks) ? r.tasks : [];
    if(!a.length){ d.push(emptyBox('暂无离线任务')); setResult(d); return; }
    for(var i = 0; i < a.length; i++){
      var t = a[i] || {}, ph = s(t.phase);
      var st = ph === 'PHASE_TYPE_COMPLETE' ? '已完成' : (ph === 'PHASE_TYPE_RUNNING' ? ('下载中 ' + (t.progress ? (t.progress + '%') : '')) : (ph === 'PHASE_TYPE_PENDING' ? '等待中' : (ph === 'PHASE_TYPE_ERROR' ? '失败' : ph)));
      var sz = Number(t.file_size || t.status_size || 0);
      var desc = [st, sz > 0 ? formatSize(sz) : '', t.message ? s(t.message) : ''].filter(Boolean).join(' · ');
      var u = (t.file_id || ph === 'PHASE_TYPE_COMPLETE') ? $('#noLoading#').lazyRule(function(tJson){ return $.require('pikpak').playTask(JSON.parse(tJson)); }, JSON.stringify(t)) : 'hiker://empty';
      var pic = s(t.icon_link || (t.reference_resource && t.reference_resource.icon_link) || localIcon('tasks'));
      d.push({
        title: s(t.name || t.file_name || (t.reference_resource && t.reference_resource.name) || '离线任务'),
        desc: desc,
        img: pic,
        pic_url: pic,
        url: u,
        col_type: 'icon_1_left_pic',
        extra: {
          lineVisible: false,
          longClick: [{ title: '删除任务', js: $.toString(function(tid){ return $.require('pikpak').deleteTaskPrompt(tid); }, s(t.id)) }]
        }
      });
    }
    setResult(d);
  }

  function recycle(){
    setTitle('回收站');
    var d = [], n = pageNo();
    if(!loggedIn()){ setResult(errorBox('请先登录 PikPak')); return; }
    if(n === 1){
      d.push(section('全盘回收站', '清空', 'confirm://清空后无法恢复，确定继续？.js:' + $.toString(function(){ return $.require('pikpak').emptyTrashAction(); })));
    }
    var tok = getPt('trash-all', n);
    if(n > 1 && !tok){ setResult(d); return; }
    var r = listTrash(tok, 200, 'MODIFY_TIME_DESC');
    if(!r || r.error || r.error_code){ setResult(d.concat(errorBox('回收站读取失败：' + errorText(r)))); return; }
    savePt('trash-all', n, r.next_page_token || '');
    var a = sortFiles(r.files || [], false);
    if(!a.length && n === 1){ d.push(emptyBox('回收站是空的')); setResult(d); return; }
    for(var i = 0; i < a.length; i++){
      var f = a[i], fid = s(f.id), fn = s(f.name || '未命名'), pic = fileImg(f);
      d.push({
        title: fn,
        desc: '点击还原 · ' + fileDesc(f),
        img: pic,
        pic_url: pic,
        url: 'confirm://还原“' + fn + '”？.js:' + $.toString(function(id, nm){ return $.require('pikpak').restoreAction(id, nm); }, fid, fn),
        col_type: 'icon_1_left_pic',
        extra: {
          lineVisible: false,
          id: 'trash-' + fid,
          longClick: [
            { title: '还原文件', js: $.toString(function(id, nm){ return $.require('pikpak').restoreAction(id, nm); }, fid, fn) },
            { title: '永久删除', js: $.toString(function(id, nm){ return $.require('pikpak').purgePrompt(id, nm); }, fid, fn) }
          ]
        }
      });
    }
    setResult(d);
  }

  function folderPicker(){
    var mode = param('mode', 'move'), sourceId = param('source_id', ''), sourceName = param('source_name', ''), sourceKind = param('source_kind', '');
    var parentId = param('parent_id', ''), name = param('name', '根目录');
    setTitle((mode === 'copy' ? '复制' : '移动') + '到 · ' + name);
    var d = [];
    d.push({
      title: (mode === 'copy' ? '复制到当前文件夹' : '移动到当前文件夹'),
      desc: '当前位置：' + (parentId ? name : '根目录'),
      url: 'confirm://确定' + (mode === 'copy' ? '复制' : '移动') + '“' + sourceName + '”到这里？.js:' + $.toString(function(md, sid, pid){
        return md === 'copy' ? $.require('pikpak').copyToAction(sid, pid) : $.require('pikpak').moveToAction(sid, pid);
      }, mode, sourceId, parentId),
      col_type: 'text_center_1',
      extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' }
    });
    var r = listFiles(parentId, '', 500, 'NAME_ASC');
    if(!r || r.error || r.error_code){ setResult(d.concat(errorBox(errorText(r)))); return; }
    var a = sortFiles(r.files || [], true), cnt = 0;
    for(var i = 0; i < a.length; i++){
      var f = a[i];
      if(!isFolder(f) || (s(f.id) === sourceId && sourceKind.indexOf('folder') >= 0)) continue;
      cnt++;
      d.push({ title: s(f.name || '未命名文件夹'), desc: '进入选择', pic_url: localIcon('files'), img: localIcon('files'), url: route('pikpakFolderPicker', { mode: mode, source_id: sourceId, source_name: sourceName, source_kind: sourceKind, parent_id: s(f.id), name: s(f.name || '文件夹') }), col_type: 'icon_1_left_pic', extra: { lineVisible: false } });
    }
    if(!cnt) d.push(emptyBox('当前目录没有子文件夹'));
    setResult(d);
  }

  function libraryPage(kind){
    var star = kind === 'starred', d = [], n = pageNo(), scope = star ? 'starred-all' : 'recent-all';
    setTitle(star ? '星标文件' : '最近文件');
    if(!loggedIn()){ setResult(errorBox('请先登录 PikPak')); return; }
    if(n === 1){
      d.push(tab('筛选 · ' + filterLabel(), driveFilter() !== 'all', $(['全部', '仅视频', '仅文件夹']).select(function(){ return $.require('pikpak').setDriveFilterAction(input); })));
      d.push(tab(driveView() === 'poster' ? '视图 · 海报' : '视图 · 列表', driveView() === 'poster', $('#noLoading#').lazyRule(function(){ return $.require('pikpak').toggleDriveViewAction(); })));
    }
    var tok = getPt(scope, n);
    if(n > 1 && !tok){ setResult(d); return; }
    var r = star ? listStarred(tok, 200, 'MODIFY_TIME_DESC') : listAll(tok, 200, 'MODIFY_TIME_DESC');
    if(!r || r.error || r.error_code){ setResult(d.concat(errorBox(errorText(r)))); return; }
    savePt(scope, n, r.next_page_token || '');
    var cnt = renderFilesList(d, r.files || [], false);
    if(!cnt && n === 1) d.push(emptyBox(star ? '还没有星标文件' : '暂无最近文件'));
    setResult(d);
  }
  function starred(){ libraryPage('starred'); }
  function recent(){ libraryPage('recent'); }

  function cloudSearch(opt){
    opt = opt || {};
    var q = clean(opt.q || param('q', '') || param('kw', ''));
    var type = clean(opt.type || readMyVar('pikpak_search_type', 'all')) || 'all';
    setTitle(q ? ('搜索 · ' + q) : '云盘搜索');
    var d = [], n = pageNo();
    if(n === 1){
      d.push({
        title: '搜索',
        desc: '输入文件名关键词，或粘贴分享 / Magnet 链接…',
        col_type: 'input',
        url: $.toString(function(){ return $.require('pikpak').openInput(input); }),
        extra: { defaultValue: q, titleVisible: true, backgroundColor: BRAND_LIGHT }
      });
      var ts = [['全部', 'all'], ['仅视频', 'video'], ['仅图片', 'image'], ['仅文件夹', 'folder']];
      for(var ti = 0; ti < ts.length; ti++){
        d.push(tab(ts[ti][0], type === ts[ti][1], $('#noLoading#').lazyRule(function(v){ putMyVar('pikpak_search_type', v); refreshPage(false); return 'hiker://empty'; }, ts[ti][1]), 'flex_button'));
      }
    }
    if(!q){ if(n === 1) d.push(emptyBox('输入关键词开始全盘搜索')); setResult(d); return; }
    if(!loggedIn()){ setResult(d.concat(errorBox('搜索个人网盘前请先登录 PikPak'))); return; }
    var scope = 'search-' + q, tok = getPt(scope, n);
    if(n > 1 && !tok){ setResult(d); return; }
    var r = searchFiles(q, tok, 200);
    if(!r || r.error || r.error_code){ setResult(d.concat(errorBox(errorText(r)))); return; }
    savePt(scope, n, r.next_page_token || '');
    var cnt = renderFilesList(d, r.files || [], true, type);
    if(!cnt && n === 1) d.push(emptyBox('未找到匹配“' + q + '”的文件'));
    setResult(d);
  }

  function playHistoryPage(){
    setTitle('最近播放');
    var a = playHistory(), d = [];
    if(a.length){
      d.push(section('本机最近播放 (' + a.length + ')', '清空', 'confirm://只清除本机播放记录，不删除云盘文件，继续？.js:' + $.toString(function(){ return $.require('pikpak').clearPlayHistoryAction(); })));
    }
    for(var i = 0; i < a.length; i++){
      var v = a[i] || {}, id = s(v.id);
      if(!id) continue;
      var pic = s(v.thumb || localIcon('recent'));
      var desc = [v.ts ? formatDate(v.ts) : '', Number(v.size || 0) > 0 ? formatSize(v.size) : ''].filter(Boolean).join(' · ');
      d.push({
        title: clean(v.name) || ('视频 · ' + id.slice(-8)),
        desc: desc,
        img: pic,
        pic_url: pic,
        col_type: 'icon_1_left_pic',
        url: $('#noLoading#').lazyRule(function(fid, mm){ return $.require('pikpak').playPersonal(fid, mm, false); }, id, s(v.mime || 'video')),
        extra: {
          lineVisible: false,
          inheritTitle: false,
          cls: 'playlist video',
          longClick: [{ title: '详情与选画质', js: $.toString(function(fid, fn){ return $.require('pikpak').openFileDetail(fid, fn); }, id, s(v.name)) }]
        }
      });
    }
    if(!a.length) d.push(emptyBox('暂无播放记录', '播放个人云盘视频后会自动记录在这里（最多 30 条，不保存签名地址）。'));
    setResult(d);
  }

  function playDiagnosticsPage(){
    setTitle('播放诊断');
    var x = lastPlaybackDiagnostic(), d = [];
    if(!x || !x.ts){
      d.push(emptyBox('暂无诊断记录', '先播放一个视频后再查看取链耗时与线路情况。'));
    } else {
      var modeMap = { official: '官方原始顺序', high: '最高画质优先', balanced: '均衡画质优先', raw: '原文件直链优先' };
      var lines = [
        '时间：' + formatDate(x.ts),
        '来源：' + (x.source === 'magnet-temp' ? 'Magnet 临时文件' : (x.source === 'share' ? '分享文件' : '个人云盘')),
        '取链耗时：' + Number(x.linkMs || 0) + ' ms' + (x.cached ? '（命中未过期缓存）' : ''),
        '线路数：' + Number(x.lines || 0),
        '首选线路：' + s(x.first || '无'),
        '输出格式：' + s(x.format || '未知'),
        '策略：' + (modeMap[x.mode] || s(x.mode || 'official')),
        '外挂字幕：' + (x.subtitle ? '已挂载（中文优先）' : '无')
      ];
      if(!x.ok && x.errorKind) lines.push('状态：' + x.errorKind);
      d.push({ title: x.ok ? '最近取链成功' : '最近取链失败', desc: lines.join('\n'), col_type: 'long_text', url: 'hiker://empty', extra: { lineVisible: false } });
    }
    d.push(section('快速调整'));
    d.push(tab('起播策略：' + startupLabel(), false, $(['官方原始顺序', '最高画质优先', '均衡画质优先', '原文件直链优先']).select(function(){ return $.require('pikpak').setPlaybackStartupAction(input); }), 'text_1'));
    d.push(tab('强制重新取链：' + (item('playback_force_fresh', 'off') === 'on' ? '已开启' : '已关闭'), item('playback_force_fresh', 'off') === 'on', $(['关闭（推荐）', '开启（排查过期）']).select(function(){ return $.require('pikpak').setFreshLinkAction(input); }), 'text_1'));
    setResult(d);
  }

  function startupLabel(){
    var m = startupMode();
    return m === 'high' ? '最高画质优先' : (m === 'balanced' ? '均衡画质优先' : (m === 'raw' ? '原文件直链优先' : '官方原始顺序'));
  }

  function account(){
    setTitle('PikPak 账号');
    var d = [], logged = loggedIn(), stale = logged && sessionRecoveryRequired();
    var cap = null;
    try{ var rawCap = readVar(HANDOFF_VAR); cap = rawCap ? JSON.parse(rawCap) : null; }catch(e){}
    if(cap && cap.access_token){
      d.push({
        title: '检测到待接入的网页登录会话',
        desc: '点击立即验证并接入本机唯一账号',
        url: route('pikpakWebDone', { bridge: 'v30' }),
        col_type: 'text_center_1',
        extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' }
      });
    }
    if(logged){
      var sess = session(), exp = sess.access_token ? jwtExpiry(sess.access_token) : 0;
      var expText = exp > 0 ? ('令牌有效至 ' + formatDate(exp)) : '已连接 Web Session';
      var qStr = quotaSummary(), vStr = vipLabel();
      d.push({
        title: username() || 'PikPak 已登录',
        desc: stale ? 'Refresh Token 已轮换，请重新同步网页' : [vStr, qStr].filter(Boolean).join(' · '),
        pic_url: localIcon('account'),
        img: localIcon('account'),
        col_type: 'avatar',
        url: $('#noLoading#').lazyRule(function(){ return $.require('pikpak').refreshQuotaCard(); }),
        extra: { lineVisible: false }
      });
      d.push({ title: '会话状态', desc: stale ? '需要重新同步官方网页' : expText, col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } });
    } else {
      d.push({
        title: '未登录 PikPak',
        desc: '登录后可访问个人盘、Magnet 秒传与离线任务',
        pic_url: localIcon('account'),
        img: localIcon('account'),
        col_type: 'avatar',
        url: route('pikpakWebLogin'),
        extra: { lineVisible: false }
      });
    }

    d.push({
      title: stale ? '🔄 重新同步官方网页登录' : (logged ? '重新同步官方网页登录' : '立即登录 PikPak（推荐）'),
      desc: '打开官方网页，登录后自动捕获 Access/Refresh/Captcha',
      url: route('pikpakWebLogin', { recover: stale ? '1' : '0' }),
      col_type: 'text_center_1',
      extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' }
    });
    var capUrl = lastCaptchaUrl();
    if(capUrl){
      d.push({ title: '完成官方人机验证', desc: '点击在内置浏览器完成滑块验证后返回重试', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: 'web://' + capUrl, extra: { lineVisible: false } });
    }
    d.push({
      title: '粘贴 Refresh Token / credentials JSON 登录',
      desc: '高级兜底：无需打开网页即可恢复会话，接入前自动校验',
      pic_url: RIGHT,
      img: RIGHT,
      col_type: 'text_icon',
      url: $('', '粘贴 Refresh Token 或 credentials JSON').input(function(){ return $.require('pikpak').importManualCredentialAction(input); }),
      extra: { lineVisible: false }
    });
    if(logged){
      d.push({ title: '检测当前登录授权', desc: '只读验证个人云盘 API 可用性', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: $('#noLoading#').lazyRule(function(){ return $.require('pikpak').verifySessionAction(); }), extra: { lineVisible: false } });
      d.push({ title: '主动刷新 Access Token', desc: '不退出当前会话，直接换取新令牌', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: $('#noLoading#').lazyRule(function(){ return $.require('pikpak').refreshSessionAction(); }), extra: { lineVisible: false } });
      d.push({ title: '退出登录', desc: '仅清除本机会话，不影响云盘文件', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: 'confirm://确认退出 PikPak 本机会话？.js:' + $.toString(function(){ return $.require('pikpak').logoutAction(); }), extra: { lineVisible: false } });
    }
    setResult(d);
  }

  function webLogin(){
    clearGlobalVar(HANDOFF_VAR);
    var d = [], recover = param('recover', '') === '1', useAlt = param('alt', '') === '1';
    var loginHost = useAlt ? ALT_DOMAIN : DEFAULT_DOMAIN;
    var loginUrl = 'https://' + loginHost + '/drive/all';
    setTitle(recover ? '恢复 PikPak 登录' : 'PikPak 官方登录');
    d.push(tab(loginHost + '（主线）', !useAlt, route('pikpakWebLogin', { recover: recover ? '1' : '0', alt: '0' }), 'flex_button'));
    d.push(tab((useAlt ? DEFAULT_DOMAIN : ALT_DOMAIN) + '（备用）', useAlt, route('pikpakWebLogin', { recover: recover ? '1' : '0', alt: useAlt ? '0' : '1' }), 'flex_button'));

    var inject = "(function(){try{if(window.__pikpakHikerBridge31)return;window.__pikpakHikerBridge31=1;var KEY='pikpak_web_handoff_v15',CID='YUMx5nI8ZU8Ap8pm',bag={access_token:'',refresh_token:'',device_id:'',captcha_token:'',sub:'',token_type:'Bearer',expires_in:'',source:'',pairPriority:0,networkSeen:false},sent='',timer=0;function t(v){return String(v==null?'':v);}function c(v){return t(v).replace(/^\\s+|\\s+$/g,'');}function v(o,a,b,cx){return c(o&&(o[a]!=null?o[a]:(o[b]!=null?o[b]:(cx&&o[cx]!=null?o[cx]:''))));}function isPikPakUrl(u){return /(?:^|\\/\\/)[^\\/]*mypikpak\\.(?:com|net)/i.test(t(u));}function isDriveUrl(u){return /(?:^|\\/\\/)api-drive\\.mypikpak\\.(?:com|net)/i.test(t(u));}function parseDid(raw){var parts=c(raw).split('.');var tail=parts.pop()||'';var m=tail.match(/^[0-9a-f]{32}/i)||c(raw).match(/[0-9a-f]{32}/i);return m?m[0].toLowerCase():'';}function isJwtExpired(at){try{var p=t(at).split('.');if(p.length<2)return false;var b=p[1].replace(/-/g,'+').replace(/_/g,'/');while(b.length%4)b+='=';var obj=JSON.parse(atob(b));var exp=Number(obj&&obj.exp||0);return exp>0&&exp*1000<new Date().getTime()-5000;}catch(e){return false;}}function pair(o,src,p,net){if(!o||typeof o!=='object')return;var at=v(o,'access_token','accessToken').replace(/^Bearer\\s+/i,''),rt=v(o,'refresh_token','refreshToken'),did=v(o,'device_id','deviceId','deviceid'),cap=v(o,'captcha_token','captchaToken'),sub=v(o,'sub','user_id','userId');if(at.length<20)at='';if(rt.length<20)rt='';if(at&&!rt&&!net&&isJwtExpired(at))at='';if(at&&rt&&p>=bag.pairPriority&&(!bag.networkSeen||!bag.access_token||bag.access_token===at)){bag.access_token=at;bag.refresh_token=rt;bag.pairPriority=p;bag.source=src;}else if(at&&net){if(bag.access_token&&bag.access_token!==at)bag.refresh_token='';bag.access_token=at;bag.source=src;}if(did){var pd=parseDid(did);if(pd)bag.device_id=pd;}if(cap.length>=20&&src.indexOf('drive')>=0)bag.captcha_token=cap;if(sub)bag.sub=sub;if(o.token_type)bag.token_type=t(o.token_type);if(o.expires_in)bag.expires_in=t(o.expires_in);if(net&&at)bag.networkSeen=true;if(bag.access_token&&(bag.networkSeen||bag.refresh_token)){if(timer)clearTimeout(timer);timer=setTimeout(emit,450);}}function walk(o,src,p,net,d){if(o==null||d>7)return;if(typeof o==='string'){try{walk(JSON.parse(o),src,p,net,d+1);}catch(e){}return;}if(typeof o!=='object')return;pair(o,src,p,net);var n=0;for(var k in o){if(n++>250)break;try{walk(o[k],src,p,net,d+1);}catch(e2){}}}function store(st,name,p){try{var rawDid=st.getItem('deviceid')||st.getItem('_deviceid')||'';if(rawDid){var pd=parseDid(rawDid);if(pd)bag.device_id=pd;}for(var i=0;i<st.length;i++){var k=t(st.key(i)),x=t(st.getItem(k));if(k==='deviceid'||k==='_deviceid'){var d2=parseDid(x);if(d2)bag.device_id=d2;continue;}if(k.indexOf('credentials_'+CID)===0){try{var co=JSON.parse(x);if(co&&typeof co==='object'){var expAt=co.expires_at?new Date(co.expires_at).getTime():0;var hasRt=c(co.refresh_token||co.refreshToken).length>=20;if(expAt>0&&expAt<new Date().getTime()-5000&&!hasRt&&!bag.networkSeen)continue;pair(co,name+':'+k,95,false);}}catch(ce){}continue;}if(k.indexOf('captcha_'+CID)===0){try{var cpo=JSON.parse(x);var ct=c(cpo&&cpo.captcha_token||x);if(ct.length>=20&&!bag.captcha_token)bag.captcha_token=ct;}catch(cp2){}continue;}var pp=p+(/credentials|auth|token/i.test(k)?15:0);try{walk(JSON.parse(x),name+':'+k,pp,false,0);}catch(e){}}}catch(e2){}}function header(k,x,url){k=t(k).toLowerCase();if(!isPikPakUrl(url))return;if(k==='authorization')pair({access_token:x},'drive-request-bearer',100,true);else if(k==='x-device-id')pair({device_id:x},'drive-request',100,false);else if(k==='x-captcha-token'&&isDriveUrl(url))pair({captcha_token:x},'drive-captcha',100,false);}function headers(h,url){if(!h||!isPikPakUrl(url))return;try{if(typeof h.forEach==='function'){h.forEach(function(x,k){header(k,x,url);});return;}if(h instanceof Array){for(var i=0;i<h.length;i++)header(h[i][0],h[i][1],url);return;}for(var k in h)header(k,h[k],url);}catch(e){}}function response(x,url){if(!isPikPakUrl(url))return;try{walk(JSON.parse(x),'network-response',110,true,0);}catch(e){}}function emit(){if(!bag.access_token||(!bag.networkSeen&&!bag.refresh_token))return;if(!bag.networkSeen&&!bag.refresh_token&&isJwtExpired(bag.access_token))return;var mark=bag.access_token.slice(-36)+'|'+bag.refresh_token.slice(-36)+'|'+bag.device_id.slice(-12);if(mark===sent)return;sent=mark;var payload=JSON.stringify({access_token:bag.access_token,refresh_token:bag.refresh_token,device_id:bag.device_id,captcha_token:bag.captcha_token,sub:bag.sub,token_type:bag.token_type,expires_in:bag.expires_in,source:bag.source,captured_at:new Date().getTime(),network_confirmed:bag.networkSeen});try{var fb=window.fy_bridge_app||window.fba;if(!fb)return;fb.putVar(KEY,payload);fb.toast('已捕获 PikPak 登录会话，正在校验…');fb.open('hiker://page/pikpakWebDone?rule=PikPak&simple=true&bridge=v31');}catch(e){sent='';}}function scan(){try{store(localStorage,'localStorage',60);store(sessionStorage,'sessionStorage',70);}catch(e){}}try{var of=window.fetch;if(of)window.fetch=function(input,init){var u='';try{u=typeof input==='string'?input:(input&&input.url||'');headers(input&&input.headers,u);headers(init&&init.headers,u);}catch(e){}var p=of.apply(this,arguments);try{return p.then(function(r){try{var ru=(r&&r.url)||u;if(isPikPakUrl(ru))r.clone().text().then(function(txt){response(txt,ru);});}catch(e2){}return r;});}catch(e3){return p;};};}catch(e4){}try{var xp=XMLHttpRequest.prototype,oo=xp.open,os=xp.setRequestHeader,od=xp.send;xp.open=function(m,u){this.__ppUrl=t(u);return oo.apply(this,arguments);};xp.setRequestHeader=function(k,x){header(k,x,this.__ppUrl||'');return os.apply(this,arguments);};xp.send=function(){var self=this;try{this.addEventListener('load',function(){response(self.responseText,self.__ppUrl||'');});}catch(e){}return od.apply(this,arguments);};}catch(e5){}function idb(){try{if(!window.indexedDB||typeof indexedDB.databases!=='function')return;indexedDB.databases().then(function(ds){for(var i=0;i<ds.length;i++){(function(n){if(!n)return;var q=indexedDB.open(n);q.onsuccess=function(){var db=q.result;for(var j=0;j<db.objectStoreNames.length;j++){try{var tr=db.transaction(db.objectStoreNames[j],'readonly'),g=tr.objectStore(db.objectStoreNames[j]).getAll();g.onsuccess=function(){walk(g.result,'indexedDB',80,false,0);};}catch(e){}}};})(ds[i].name);}});}catch(e){}}scan();idb();setInterval(scan,850);setInterval(idb,3000);}catch(e){}})();";
    d.push({
      title: 'PikPak 官方网页',
      url: loginUrl,
      col_type: 'x5_webview_single',
      desc: 'list&&screen-220',
      extra: {
        canBack: true,
        showProgress: true,
        ua: WEB_PROFILE.user_agent,
        js: inject,
        jsLoadingInject: true
      }
    });
    d.push({
      title: '已登录完成 · 立即校验并接入',
      desc: '若网页已进入文件页但未自动跳转，点此直接校验并接入已捕获会话',
      url: route('pikpakWebDone', { bridge: 'manual' }),
      col_type: 'text_center_1',
      extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' }
    });
    d.push({ title: '提示', desc: '首次登录请在网页打开任意文件夹或刷新一次，让页面触发 Drive 请求。', col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } });
    setResult(d);
  }

  function webDone(){
    setTitle('PikPak 登录接管');
    var o = null;
    try{ var rawStr = readVar(HANDOFF_VAR); o = rawStr ? JSON.parse(rawStr) : null; }catch(e){}
    if(!o || !o.access_token){
      setResult(errorBox('尚未读取到网页 Access Token，请回到网页打开任意文件夹或刷新后重试。'));
      return;
    }
    loadingOn('正在验证 PikPak 云盘授权…');
    var verify = verifyWebAccess(o);
    if(!verify.ok){
      loadingOff();
      var detailDesc = verify.message + '（已保留原有会话，未覆盖）' + (verify.diagnostic ? ('\n' + verify.diagnostic) : '');
      var errRows = [
        { title: '凭据尚未通过云盘授权', desc: detailDesc, url: route('pikpakWebDone', { retry: String(now()) }), col_type: 'long_text', extra: { lineVisible: false } },
        { title: '重试校验', url: route('pikpakWebDone', { retry: String(now()) }), col_type: 'text_center_1', extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' } },
        { title: '返回官方网页重试', url: route('pikpakWebLogin', { recover: '1' }), col_type: 'text_center_1', extra: { lineVisible: false } }
      ];
      if(lastCaptchaUrl()) errRows.push({ title: '前往完成人机验证', url: 'web://' + lastCaptchaUrl(), col_type: 'text_center_1', extra: { lineVisible: false } });
      setResult(errRows);
      return;
    }
    var cred = verify.refreshedCredential || o;
    if(verify.captchaToken) cred.captcha_token = verify.captchaToken;
    var r = importWebCredential(cred);
    if(r && !r.error && !r.error_code && r.access_token){
      clearGlobalVar(HANDOFF_VAR);
      try{ fetchVip(true); }catch(e){}
      try{ fetchUserMe(true); }catch(e2){}
      loadingOff();
      setResult([
        { title: '登录成功 · 会话已接入', desc: [username() || '已通过云盘验证', vipLabel(), quotaSummary()].filter(Boolean).join(' · '), col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } },
        { title: '返回 PikPak 首页', url: 'hiker://home@' + RULE_NAME, col_type: 'text_center_1', extra: { lineVisible: false, backgroundColor: BRAND, textColor: '#FFFFFF' } }
      ]);
      return;
    }
    loadingOff();
    setResult(errorBox(errorText(r)));
  }

  function settings(){
    setTitle('PikPak 设置');
    var d = [], autoTrash = handoffAutoTrashEnabled(), fresh = item('playback_force_fresh', 'off') === 'on';
    d.push(section('播放体验'));
    d.push({ title: '起播线路策略', desc: startupLabel() + '（官方顺序 / 最高画质 / 均衡 720P / 原文件直链）', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: $(['官方原始顺序', '最高画质优先', '均衡画质优先', '原文件直链优先']).select(function(){ return $.require('pikpak').setPlaybackStartupAction(input); }), extra: { lineVisible: false } });
    d.push({ title: '播放时强制重新取链', desc: fresh ? '已开启：每次重新拉取播放地址' : '已关闭：未过期时复用缓存（推荐）', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: $(['关闭（推荐）', '开启（排查过期）']).select(function(){ return $.require('pikpak').setFreshLinkAction(input); }), extra: { lineVisible: false } });
    d.push({ title: '最近播放', desc: '本机 ' + playHistory().length + ' 条记录', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: route('pikpakPlayHistory'), extra: { lineVisible: false } });
    d.push({ title: '播放诊断', desc: '查看最近取链耗时、首选线路与格式', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: route('pikpakPlayDiagnostics'), extra: { lineVisible: false } });

    d.push(section('目录与磁力联动'));
    d.push({ title: '默认视图', desc: driveView() === 'poster' ? '视频海报双列' : '紧凑列表', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: $(['紧凑列表', '视频海报双列']).select(function(){ return $.require('pikpak').setDriveViewAction(input); }), extra: { lineVisible: false } });
    d.push({ title: '默认目录筛选', desc: filterLabel(), pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: $(['全部', '仅视频', '仅文件夹']).select(function(){ return $.require('pikpak').setDriveFilterAction(input); }), extra: { lineVisible: false } });
    d.push({ title: '默认文件排序', desc: sortLabel(), pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: $(['名称正序', '名称倒序', '最近修改', '文件大小']).select(function(){ return $.require('pikpak').setSortAction(input); }), extra: { lineVisible: false } });
    d.push({ title: '跨小程序 Magnet 退出自动回收', desc: autoTrash ? '已开启：退出调用页后移入回收站' : '已关闭：保留在 My Pack', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: $(['开启', '关闭']).select(function(){ return $.require('pikpak').setHandoffCleanupAction(input); }), extra: { lineVisible: false } });

    d.push(section('网络与账号'));
    d.push({ title: 'API 主域名', desc: domain() + '（失败自动切备用域名）', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: $(['mypikpak.com', 'mypikpak.net']).select(function(){ return $.require('pikpak').setDomainAction(input); }), extra: { lineVisible: false } });
    d.push({ title: '账号与会话管理', desc: loggedIn() ? (username() || '已连接 Web Session') : '未登录', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: route('pikpakAccount'), extra: { lineVisible: false } });

    d.push(section('维护与工具'));
    d.push({ title: '清理临时播放文件', desc: '仅移入回收站，绝不永久删除', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: 'confirm://确定清理当前登记的临时播放文件？.js:' + $.toString(function(){ return $.require('pikpak').cleanupTempAction(); }), extra: { lineVisible: false } });
    d.push({ title: '清理最近输入记录', desc: recentInputs().length + ' 条', pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: 'confirm://确定清理最近输入记录？.js:' + $.toString(function(){ return $.require('pikpak').clearRecentAction(); }), extra: { lineVisible: false } });
    d.push({ title: '本地程序安装 / 修复', desc: '版本 ' + VERSION + ' · Build ' + BUILD, pic_url: RIGHT, img: RIGHT, col_type: 'text_icon', url: route('ruleRepoUpdate'), extra: { lineVisible: false } });
    d.push(tab('星标', false, route('pikpakStarred'), 'flex_button'));
    d.push(tab('回收站', false, route('pikpakRecycle'), 'flex_button'));
    d.push(tab('下载管理', false, 'hiker://download', 'flex_button'));
    setResult(d);
  }

  /* ---------------- External Handoff (fxlj — 100% Preserved Contract) ---------------- */
  function clearHandoffVars(){ delMyVar(TEMP_ORIGIN_VAR); delMyVar(TEMP_SESSION_VAR); }
  function bindHandoffClose(sessId){
    try{
      if(typeof addListener === 'function'){
        addListener('onClose', $.toString(function(sid){
          try{ $.require('pikpak').cleanupHandoffSessionAction(sid); }catch(e){}
        }, sessId));
        return true;
      }
    }catch(e){}
    return false;
  }
  function handoff(){
    var rawUrl = param('realurl', '');
    var sh = parseShareInput(rawUrl), mag = extractMagnet(rawUrl);
    if(mag){
      var sessId = 'handoff-' + now() + '-' + String(Math.floor(Math.random() * 1000000));
      writeMyVar(TEMP_ORIGIN_VAR, 'handoff');
      writeMyVar(TEMP_SESSION_VAR, sessId);
      bindHandoffClose(sessId);
      pushRecent(mag);
      magnetPage({ magnet: mag });
      return;
    }
    clearHandoffVars();
    if(sh){
      pushRecent(rawUrl);
      sharePage({ share_id: sh.share_id, pass_code: sh.pass_code });
      return;
    }
    if(/^https?:\/\//i.test(rawUrl) && loggedIn()){
      var r = createOffline(rawUrl, '', '', null);
      if(r && !r.error && !r.error_code){ tasksPage(); return; }
      setResult(errorBox(errorText(r)));
      return;
    }
    setResult(errorBox(rawUrl ? '无法识别该调用内容' : '调用参数为空'));
  }

  /* ---------------- Actions ---------------- */
  function openInput(text){
    text = trim(text);
    if(!text) return 'toast://请输入关键词、分享链接或 Magnet';
    clearHandoffVars();
    var sh = parseShareInput(text);
    if(sh){ pushRecent(text); return route('pikpakShare', { share_id: sh.share_id, pass_code: sh.pass_code }); }
    var mag = extractMagnet(text);
    if(mag){ pushRecent(mag); return route('pikpakMagnet', { magnet: mag }); }
    if(/^https?:\/\//i.test(text)){
      if(!loggedIn()) return 'toast://添加离线任务前请先登录 PikPak';
      pushRecent(text);
      var r = createOffline(text, '', '', null);
      if(!r || r.error || r.error_code) return 'toast://' + (errorText(r) || '创建离线任务失败');
      return route('pikpakTasks');
    }
    return route('pikpakSearch', { q: text, type: 'all' });
  }
  function search(){
    var q = clean(param('kw', '') || param('q', ''));
    var sh = parseShareInput(q), mag = extractMagnet(q);
    if(sh || mag || /^https?:\/\//i.test(q)){
      setResult([{ title: '打开输入内容', desc: q, url: openInput(q), col_type: 'text_1', extra: { lineVisible: false } }]);
      return;
    }
    cloudSearch({ q: q, type: 'all' });
  }
  function openMyPack(){
    if(!loggedIn()) return 'toast://请先登录 PikPak';
    loadingOn('正在定位 My Pack…');
    var r = ensureMyPack();
    loadingOff();
    if(!r || r.error || r.error_code) return 'toast://' + (errorText(r) || '无法定位 My Pack');
    return route('pikpakDrive', { parent_id: s(r.id), name: 'My Pack' });
  }
  function openFileDetail(id, name){ return route('pikpakFileDetail', { id: s(id), name: s(name || '文件详情') }); }
  function refreshQuotaCard(){
    loadingOn('正在刷新容量与账号信息…');
    var r = about(true);
    try{ fetchVip(true); }catch(e){}
    try{ fetchUserMe(true); }catch(e2){}
    loadingOff();
    if(r && r.quota){
      var desc = [vipLabel(), quotaSummary()].filter(Boolean).join(' · ');
      try{ if(typeof updateItem === 'function') updateItem('pikpak_status', { title: username() || 'PikPak 云盘', desc: desc }); }catch(e3){}
      toastMsg('容量已刷新：' + quotaSummary());
      return 'hiker://empty';
    }
    return 'toast://' + (errorText(r) || '容量刷新失败');
  }
  function verifySessionAction(){
    loadingOn('正在验证登录授权…');
    var res = webSessionDiagnostic();
    loadingOff();
    return 'toast://' + res.message;
  }
  function refreshSessionAction(){
    loadingOn('正在刷新令牌…');
    var r = refreshAccess();
    loadingOff();
    if(r && !r.error && !r.error_code && r.access_token){
      toastMsg('令牌已刷新');
      safeRefresh(false);
      return 'hiker://empty';
    }
    return 'toast://' + errorText(r);
  }
  function importManualCredentialAction(v){
    loadingOn('正在校验凭据…');
    var res = importManualCredential(v);
    loadingOff();
    if(res.ok){
      try{ fetchVip(true); }catch(e){}
      try{ fetchUserMe(true); }catch(e2){}
      toastMsg(res.message);
      safeRefresh(false);
      return 'hiker://empty';
    }
    return 'toast://' + res.message;
  }
  function logoutAction(){ logout(); toastMsg('已退出 PikPak 本机会话'); safeRefresh(false); return 'hiker://empty'; }
  function createFolderAction(parentId, name){
    name = trim(name);
    if(!name) return 'toast://文件夹名称不能为空';
    loadingOn('正在新建文件夹…');
    var r = createFolder(name, parentId || '');
    loadingOff();
    if(!r || r.error || r.error_code) return 'toast://' + errorText(r);
    toastMsg('文件夹已创建');
    safeRefresh(false);
    return 'hiker://empty';
  }
  function renamePrompt(id, name){ return $('', '新名称（当前：' + s(name) + '）').input(function(fid){ return $.require('pikpak').renameAction(fid, input); }, s(id)); }
  function renameAction(id, name){
    name = trim(name);
    if(!name) return 'toast://名称不能为空';
    var r = rename(id, name);
    if(!r || r.error || r.error_code) return 'toast://' + errorText(r);
    toastMsg('重命名成功');
    safeRefresh(false);
    return 'hiker://empty';
  }
  function trashPrompt(id, name){ return 'confirm://确定把“' + s(name || '该项目') + '”移到回收站？.js:' + $.toString(function(fid){ return $.require('pikpak').trashAction(fid); }, s(id)); }
  function trashAction(id){
    var r = trash([id]);
    if(!r || r.error || r.error_code) return 'toast://' + errorText(r);
    toastMsg('已移入回收站');
    safeRefresh(false);
    return 'hiker://empty';
  }
  function createShareAction(id, name){
    loadingOn('正在创建分享链接…');
    var r = createShare([id], '', -1);
    loadingOff();
    if(!r || r.error || r.error_code) return 'toast://' + errorText(r);
    var u = s(r.share_url || (r.share_id ? ('https://mypikpak.com/s/' + r.share_id) : ''));
    if(!u) return 'toast://分享已创建，但未取得链接';
    copyText(u);
    toastMsg('已复制“' + s(name || '文件') + '”分享链接');
    return 'hiker://empty';
  }
  function downloadPersonal(id){
    var d = getFile(id, 'FETCH');
    if(!d || d.error || d.error_code) return 'toast://' + errorText(d);
    var u = s(d.web_content_link || '');
    if(!u && d.medias && d.medias.length && d.medias[0].link) u = linkOf(d.medias[0].link);
    return u ? ('download://' + u) : 'toast://PikPak 暂未返回下载地址';
  }
  function openFolderPicker(mode, id, name, kind){ return route('pikpakFolderPicker', { mode: s(mode || 'move'), source_id: s(id), source_name: s(name), source_kind: s(kind), parent_id: '', name: '根目录' }); }
  function moveToAction(id, parentId){
    loadingOn('正在移动…');
    var r = move([id], parentId || '');
    loadingOff();
    if(!r || r.error || r.error_code) return 'toast://' + errorText(r);
    toastMsg('移动完成');
    try{ back(true); }catch(e){ safeRefresh(false); }
    return 'hiker://empty';
  }
  function copyToAction(id, parentId){
    loadingOn('正在复制…');
    var r = copyFiles([id], parentId || '');
    loadingOff();
    if(!r || r.error || r.error_code) return 'toast://' + errorText(r);
    toastMsg('复制完成');
    try{ back(true); }catch(e){ safeRefresh(false); }
    return 'hiker://empty';
  }
  function restoreAction(id, name){
    loadingOn('正在还原…');
    var r = untrash([id]);
    loadingOff();
    if(!r || r.error || r.error_code) return 'toast://' + errorText(r);
    toastMsg('已还原“' + s(name || '文件') + '”');
    safeRefresh(false);
    return 'hiker://empty';
  }
  function purgePrompt(id, name){ return 'confirm://永久删除“' + s(name || '该项目') + '”？无法恢复.js:' + $.toString(function(fid){ return $.require('pikpak').purgeAction(fid); }, s(id)); }
  function purgeAction(id){
    loadingOn('正在永久删除…');
    var r = purge([id]);
    loadingOff();
    if(!r || r.error || r.error_code) return 'toast://' + errorText(r);
    toastMsg('已永久删除');
    safeRefresh(false);
    return 'hiker://empty';
  }
  function emptyTrashAction(){
    loadingOn('正在清空回收站…');
    var r = emptyTrash();
    loadingOff();
    if(!r || r.error || r.error_code) return 'toast://' + errorText(r);
    toastMsg('回收站已清空');
    safeRefresh(false);
    return 'hiker://empty';
  }
  function starAction(id){
    var r = star([id]);
    if(!r || r.error || r.error_code) return 'toast://' + errorText(r);
    toastMsg('已加入星标');
    safeRefresh(false);
    return 'hiker://empty';
  }
  function unstarAction(id){
    var r = unstar([id]);
    if(!r || r.error || r.error_code) return 'toast://' + errorText(r);
    toastMsg('已取消星标');
    safeRefresh(false);
    return 'hiker://empty';
  }
  function addOfflineAction(inp){
    inp = trim(inp);
    if(!inp) return 'toast://离线链接不能为空';
    if(!loggedIn()) return 'toast://请先登录 PikPak';
    var r = createOffline(inp, '', '', null);
    if(!r || r.error || r.error_code) return 'toast://' + errorText(r);
    pushRecent(inp);
    toastMsg('离线任务已创建');
    safeRefresh(false);
    return 'hiker://empty';
  }
  function deleteTaskPrompt(id){ return 'confirm://删除这个离线任务？.js:' + $.toString(function(tid){ return $.require('pikpak').deleteTaskAction(tid); }, s(id)); }
  function deleteTaskAction(id){
    var r = deleteTasks([id], false);
    if(!r || r.error || r.error_code) return 'toast://' + errorText(r);
    toastMsg('任务已删除');
    safeRefresh(false);
    return 'hiker://empty';
  }
  function cleanupTempAction(){
    loadingOn('正在将临时播放文件移入回收站…');
    var r = cleanupTemps(true) || {};
    loadingOff();
    if(r.error || r.error_code) return 'toast://清理失败：' + errorText(r);
    toastMsg((r.moved || r.count) ? ('已将 ' + String(r.moved || r.count) + ' 个临时文件移入回收站') : '没有需要清理的临时文件');
    return 'hiker://empty';
  }
  function cleanupHandoffSessionAction(sessId){
    var r = cleanupHandoffSession(sessId);
    if(readMyVar(TEMP_SESSION_VAR, '') === s(sessId)) clearHandoffVars();
    return r;
  }
  function setDomainAction(v){
    setDomain(v);
    clear('quota_cache'); clear('quota_ts');
    toastMsg('API 主域名已切换为 ' + domain());
    safeRefresh(false);
    return 'hiker://empty';
  }
  function setDriveFilterAction(v){
    var m = { '全部': 'all', '仅视频': 'video', '仅文件夹': 'folder' };
    set('drive_filter', m[s(v)] || 'all');
    toastMsg('目录筛选已更新');
    safeRefresh(false);
    return 'hiker://empty';
  }
  function setSortAction(v){
    var m = { '名称': 'name_asc', '名称正序': 'name_asc', '名称倒序': 'name_desc', '最近修改': 'time_desc', '文件大小': 'size_desc' };
    set('sort', m[s(v)] || 'name_asc');
    toastMsg('文件排序已更新');
    safeRefresh(false);
    return 'hiker://empty';
  }
  function toggleDriveViewAction(){
    set('drive_view', driveView() === 'poster' ? 'list' : 'poster');
    safeRefresh(false);
    return 'hiker://empty';
  }
  function setDriveViewAction(v){
    set('drive_view', s(v).indexOf('海报') >= 0 ? 'poster' : 'list');
    toastMsg('视图已切换');
    safeRefresh(false);
    return 'hiker://empty';
  }
  function setPlaybackStartupAction(v){
    v = s(v);
    var mode = v.indexOf('最高') >= 0 ? 'high' : (v.indexOf('均衡') >= 0 ? 'balanced' : (v.indexOf('原文件') >= 0 ? 'raw' : 'official'));
    set('playback_startup_mode', mode);
    set('playback_route', mode === 'raw' ? 'raw' : 'media');
    toastMsg('起播策略已设为：' + startupLabel());
    safeRefresh(false);
    return 'hiker://empty';
  }
  function setPlaybackRouteAction(v){
    set('playback_route', s(v).indexOf('原文件') >= 0 ? 'raw' : 'media');
    set('playback_startup_mode', s(v).indexOf('原文件') >= 0 ? 'raw' : 'official');
    toastMsg('播放线路策略已更新');
    safeRefresh(false);
    return 'hiker://empty';
  }
  function setFreshLinkAction(v){
    var on = s(v).indexOf('开启') >= 0;
    set('playback_force_fresh', on ? 'on' : 'off');
    toastMsg(on ? '已开启强制重新取链' : '已恢复未过期缓存');
    safeRefresh(false);
    return 'hiker://empty';
  }
  function setHandoffCleanupAction(v){
    var on = s(v) !== '关闭';
    set('handoff_auto_trash', on ? 'on' : 'off');
    toastMsg(on ? '退出调用页将自动移入回收站' : '已关闭自动回收');
    safeRefresh(false);
    return 'hiker://empty';
  }
  function clearPlayHistoryAction(){ clearPlayHistory(); toastMsg('已清空最近播放记录'); safeRefresh(false); return 'hiker://empty'; }
  function clearRecentAction(){ writeJsonItem('recent_inputs', []); toastMsg('最近输入已清理'); safeRefresh(false); return 'hiker://empty'; }
  function sharePassRoute(shareId, pass){ return route('pikpakShare', { share_id: shareId, pass_code: s(pass) }); }

  return {
    version: VERSION,
    build: BUILD,
    route: route,
    md5Hex: md5Hex,
    jwtExpiry: jwtExpiry,
    linkExpiryMs: linkExpiryMs,
    loggedIn: loggedIn,
    session: session,
    saveSession: saveSession,
    clearSession: clearSession,
    logout: logout,
    isAuthError: isAuthError,
    isCaptchaError: isCaptchaError,
    isInvalidRefresh: isInvalidRefresh,
    errorText: errorText,
    verifyWebAccess: verifyWebAccess,
    importWebCredential: importWebCredential,
    importManualCredential: importManualCredential,
    refreshAccess: refreshAccess,
    refreshWebCaptcha: refreshWebCaptcha,
    webSessionDiagnostic: webSessionDiagnostic,
    requestDrive: requestDrive,
    requestPublic: requestPublic,
    collectLines: collectLines,
    subtitleOf: subtitleOf,
    playFromDetail: playFromDetail,
    playPersonal: playPersonal,
    playShare: playShare,
    playMagnet: materializeMagnet,
    playTask: playTaskFile,
    playHistoryList: playHistory,
    lastPlaybackDiagnostic: lastPlaybackDiagnostic,
    clearPlayHistory: clearPlayHistory,
    queueTemp: queueTemp,
    cleanupTemps: cleanupTemps,
    cleanupHandoffSession: cleanupHandoffSession,
    home: home,
    drive: drive,
    fileDetail: fileDetail,
    share: sharePage,
    magnet: magnetPage,
    tasks: tasksPage,
    recycle: recycle,
    folderPicker: folderPicker,
    recent: recent,
    starred: starred,
    cloudSearch: cloudSearch,
    search: search,
    playHistory: playHistoryPage,
    playDiagnostics: playDiagnosticsPage,
    account: account,
    webLogin: webLogin,
    webDone: webDone,
    settings: settings,
    handoff: handoff,
    openInput: openInput,
    openMyPack: openMyPack,
    openFileDetail: openFileDetail,
    refreshQuotaCard: refreshQuotaCard,
    verifySessionAction: verifySessionAction,
    refreshSessionAction: refreshSessionAction,
    importManualCredentialAction: importManualCredentialAction,
    logoutAction: logoutAction,
    createFolderAction: createFolderAction,
    renamePrompt: renamePrompt,
    renameAction: renameAction,
    trashPrompt: trashPrompt,
    trashAction: trashAction,
    createShareAction: createShareAction,
    downloadPersonal: downloadPersonal,
    openFolderPicker: openFolderPicker,
    moveToAction: moveToAction,
    copyToAction: copyToAction,
    restoreAction: restoreAction,
    purgePrompt: purgePrompt,
    purgeAction: purgeAction,
    emptyTrashAction: emptyTrashAction,
    starAction: starAction,
    unstarAction: unstarAction,
    addOfflineAction: addOfflineAction,
    deleteTaskPrompt: deleteTaskPrompt,
    deleteTaskAction: deleteTaskAction,
    cleanupTempAction: cleanupTempAction,
    cleanupHandoffSessionAction: cleanupHandoffSessionAction,
    setDomainAction: setDomainAction,
    setDriveFilterAction: setDriveFilterAction,
    setSortAction: setSortAction,
    toggleDriveViewAction: toggleDriveViewAction,
    setDriveViewAction: setDriveViewAction,
    setPlaybackStartupAction: setPlaybackStartupAction,
    setPlaybackRouteAction: setPlaybackRouteAction,
    setFreshLinkAction: setFreshLinkAction,
    setHandoffCleanupAction: setHandoffCleanupAction,
    clearPlayHistoryAction: clearPlayHistoryAction,
    clearRecentAction: clearRecentAction,
    sharePassRoute: sharePassRoute
  };
})();
return PP;

})()
