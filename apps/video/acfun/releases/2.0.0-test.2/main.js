(function(){

/* Tiankong ACFun V2.0.0-test.1 (Build 20001) — ACFun 2.0.0 Native Protocol + v2 HLS + XOR-100 + Sakura Coral UI */
var AcFunV2 = (function(){
  var VERSION = "2.0.0-test.2";
  var BUILD = 20002;
  var DIR = "hiker://files/tiankong/ACFun";
  var CORE_PATH = "hiker://files/tiankong/ACFun/main.js";
  var UA = 'Dart/3.6 (dart:io)';
  var USER_MARK = 'acfun';
  var ICON_B64 = {"logo":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAHOklEQVR42u2d2XMUVRTG+SN4nkdQVBQjKqIQFmMIiWHfJ8kMELLgwiiQDJUHEHiwigLGB6rUF6ooyiosXsAqoUy5geRFiIiKQrRcspJlNpKhu6ePdXp6QhmQvn26by/T91R9zxS/b3Luvef2PWfaNBEiRIgQIcLGkCPxkNzQHpYb2hNyQ3unVN/WI9W3ZaS6NlWqawOpbi9I4YLubdlzX5t3F7RpN+Q0vQu5jbo2vDOpifWxgtbpWrtL0zhqzdsFrUa9penuKl0r37yvFW9oytYWtROyr2tSszWtmUxNa0+mprUzU92SyFS3hDPLW0Lehh6NT5cj8ZgciXfJDe1QlFTfVlBdUZ6GD9maVsgUVd1S0PKimrvSVc2xdFXzdM+AV6LxkByNJ+RIXJUjcShh+JCu0rWsSU0va0qkK5tCbsPvkKM6+ODAL6gStUNNVe7ocAH8vjIlGu+Sozr4YMKHFOo1TV2pisYyp+CHFfzVC/hF+JCqaESpqYrGMG/4MQXBC/hT4WtKvrodFRPw3YMPyaWaYjzSjoDPBh+SS7dBcsm2sJ0Lrsj55uCj1LHFW8vs2GqK3Y55+DC2eCuqy459Plf4ysXLABM5TcqFS9zhS599A+p4TpN0/mue8AtaFO2wcsJVucOfEsqVH7jBly9ffeDfQxM4wkepY+XREKW2k+CddrRf/kNCudLtCHwM/EvgCB/GyqMwWh5NUApr3Gs7/2fApAmc4U8awBc+jJZH1NGFEfYCnl7V5L7gYs5/VGgmcISvpaBzX/GGD6MLNcXMGOBYSRlzvpEJvODL337vFHwYXdDQxQo/5PRWEyE/0oTvuv0OvyjjxVi/yXJ8n29swjW/w4eRV+rDLAYk3DpkMZngX/ioBIsBnW6ecI1MkC9f8yt8GHm5vtPQAP0C3dXyAuZ8QxP8Bx/Vw2JAxgu1HUw3hib4Cz6MzK/LGBvgoU9HjE246if4KJXFAG7wc++dAPncl5C/+TuoqQxAXgXXI6+CmkyDcuM25D69CNk9R3nBh+H5dcBggP3wpY/OgPrPIPgl8n/1w/ixU7bDH34pzGCAjfDv7T2i/dr9GvKNW5BuOmAbfGYD7IAvHT3pjRRjQ4rKHjhhC/zheQwG2Aa/xCK7/4Rl+MPztpgwwELaKYlf/kP+ElLb91uCz26AhQXXzznfcE348ZYl+HdeZDHA4m6n1OPukZNk+OwGEPf5ftpqUkP5s48M/84LmxkMsHDICkqkd71Pgs9kALW8gCfcoMTEJ5+T4DMaQKvt8F581fbDANd/8cZifP03Evw7z29iMIBYWNNqOzx3gdVhTZoRLoc6libBZzeAUNXkvfcvGjBpxOmzrp4JKPCH5rIYQCwpc/8/TzHAbSMo8E0ZYLae75YBRTm9PlDgD83dyGYA5TLFbQMm1weHjKDAH3qOwQDqTZYXDHDSCAp8dgMI14heMsCJHRMF/lDZBgYDiHe4XjSA50JNgT/IbADhAt3LBvAwggKfzQDi4wg/GGDnjokCf/DZ9WwGUB5H+MkAOxZqCnwmA6gvUwJpgEn4g3NYDCA+CwpcCiLAZzeA8CwocIswAf7gnHUMBhDfZAVtG0qBP/AMkwG0N1lBO4hR4DMbQHmTFbRSBAX+wNNrjQ2gPogLWjGOAp/dAELvhaCVoynwB2azGEBsfBG0CxkK/IHZa0wYYLLrSLCuJPMk+P3MBhBavqjJ4FzK50dTJPj9T7EYQOy3o/zcw/dLBA99liJ1/0qCz2wApdnRvbNfQFDi7qnzJPj9T642NoDaaWp83/HAGDDWfJAE34QBtDZf+b/7Sx6+8kcvGT6jAfQeaxMfnC55A9KHPybD73tiFYMBFhvcKT/dLln4UvdNS/BZDVCtdBfM7jxUok+U8jCyqd0S/L5Zq4wfauvDCyy1dhw/9GHJ8U/uPWYVPsq4VYE+OcJyX03NhJJ4ppq3Cz70zVrZw2JAp11NTTMtB7UWAH7O+TaknSJ86Ht8pXG7Gn1miq0dZcePn9Ke//tpq2l1t/MQ+KgEiwFhXu18M7uPQO7MBa0FAD5y8EazjrxW28HyAp5wrRyyDOBD72MrjFuW4bQgB9r52tZ7gfqVMrWebwE+iq2Drj4tSMC3Fz57I299VJOAbx98VMyMAdP1UU0Cvj3w1d6ZteZmj+lzsgR86/Chd2atuebdmgGVTSF9TpaAbw0+/vppA99wSJmAbwk+ytqgN31ImYBPg29thIlmQEVjmT6kTMA3B1/tnVFrz3Q9nBAn4JuCD70zau2dqocT4gR8Zvh8punhhDgB3yX4kyYs2RbWh5QJ+A/mfL7DPIuBE+JwSJmAf3+3Y9uCa8qIRdEOfU5WkA9Zzg90/o8J5dEQzsnSRzUFqbaTIJ9weQTOycJRTTgtqJRLyljVNF1Yc9yMBQ0hHFiDM1NwbAdOjsDhBdg/3wfwVfx6AS/Q8Q4XrxHxJov5MkWECBEiRIhgjH8BKNy3YSulQWsAAAAASUVORK5CYII=","featured":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAG60lEQVR42u2d2U9cVRzH+0fwPC+ItS6VMrQDuFcYNGBhhhmtl0waE2K0rUsmxvAgLcY0Wq0mTjQ1bq8ao/FRW8OL+jAvVE1qmxQnYlKWsnU2ZrnAOeZ3516YKWTmd+7ce84ZOL/kmxBo+vD5/s5yz/bbt0+FChUqVKhwMIp+zVP0a5FijxYr9mgTxR4tUezRMoVujRS6NVrofr6kJ7eUBx0t13Gaf6KknKXH79RzdPWxO/TolrKgR56t1MMlZSw9BApvqStM0l3hTLornEh3hSfSneFYujMcSXeGPFJD1/1ak+7XokW/Fi/6NVrsqVQJvPTwabpcnZZCNAXqCMVTHaFoqiPUJA/43mGP7tdiul8jBvjdC79cJOULxVI+wa1C7x0eA/C6BX5vwKcpX0lJX4gkfUNjIsB79d7hOIDfw/Bp0jdEk0cMxZNHhry84Ef03mGi4G/Ct0SSh4cibsOP6r3DVMHfBp8mDw/R2yVFFXxx8N0xwex2FHwcfHq7PQiKODngqj6fDT6IrLQHvU4YoGY77PDpCsgbjDsxz1fw7cG3NFbPFy5R8OuCDyIrbUGPnbWdmIJfN3y60gYKxOwsrBEF3xH4dLktQJbbAk0sBkQVfMfgl3QogP82aJQl5dwr4zR3erwR4IPiWPieRsn89St/G2oA+JY8GAMijQAfMt8KoxXID58utwZqfx2b24jS9/mQ+VbAzw0Any61ImZD5h6u1PDLs9+K1VPjssOnS62DExgDErLPdsqzv6IVyA0flMAYkJEZ/k7ZX9EK5IVPlx4czNQ0QPajIztl/1YruCozfBDBGCAt/GrZv9kKTp6VFb4hhAHyfuFWy/7NVjB5VVr4eAMkhJ87VTv7K1qBhPAXD2IMkHRtB5P9Fa1AQvhMBsgEf5Uh+63IvnxWOvhoA2Rb1WTJfivWJq9KB3/x4EBtA2SDbyf7N1vBS2ekgr/4AMYAydbz7WT/tlYgCXxGA8TDryf7y1uBLPAX8AbIsZNVT/aXtwJZ4CMNkAN+4fNvqVOR/+wbKeAv3I8xQAL4+o+/UKej+MMl4fDRBoiCnzn2Il3/6zp1K9b+uEaTT48Ig48yQCT8jX/+o27H+tQ0TT41IgQ+3gARA66Lmb9TSxABf+G+YwgDdkmfXysK31/iDv8WuwHuw8+NfkBFReaN81zhMxrA58Qaj36/2njAEz6DAXzg59/5lIqO7JkYN/i37kUZwO+sJs+Bt9qAzAs+ygBe8LPHX7MFjMQnKblwkW6MROnGwImSRqLG7+BvdiI5eJoLfHYDXDylnP/oazZKU//SjdFzdKM/Ul2j54x/y9QNnf+SC3w2A1w+Iq5f/p0p641MrwXf0sAJptZQ+OlXLvDnD2AN4HA+Hz37gcxngV9mArYlrN+Y5gJ//sAzCAM4XY4g6SwKDqrbqdYdYVpYOssFPpMBbt9MoYTguh678E2huiJCuMBHG8DjWhDKAJjt1GvAhYtoA9yGjzKA150sTBdkTDXrNAD+D0wXxAP+/D0YAzhdiFufqj0I2xp8dxqMa32M3ZjmAp/dABdvI+qXf5PGAJiG8oA/x2SAy1dBcx9+JU0XlH3vCy7w8QZwuIebDr8qzSC8MnCSC/y5/RgDOF6CXvvzuvBpqH7lGjf4c/v7cQbwuoGee/sT4R9imbc+5gYfZQDv6/+wKSJqKcKY/XCEjzeA49sL2TffF7YYl3r9Xa7w5+7GGCDg4Qs4NMV7OTr/3c/c4c/iDBDz8AXsTPHakIGBVwR8NgM4v70AJ9ZqjgdObEHC0vPRF4TAxxsg6OELOLGGbQl2AjJfJPzZFowBpffzhT58AYemnA5RfX45/NmW/toXtc3iBcIfvoBDU050SdDliJjt7AAflMEYkJDp1RE4t2OnW4LuhvdHVg34dLalL4ExYELGV0fg6AicXoCVS9jDNfYTYFOHEONnyHT4Gyys8VzbYYBPZ+7qq/1cjVkzRfZXR7jt4ToIHxTDGBBR8F2BD4ogDAh5FHxX4INwL+ia1YIUfGfh4x/yNks1KfjOwaczzX1RFgOazFJNCr4z8MlMcx9b7TGzTpaCXz98ENvj3aYBHrNOloJfH3zIfnsF36BImYJfF3xQfYXezCJlCr49+PWVMDEN8JpFyhR8NvjkZnOfM9X1oEKcgs8En95s7nO2qh4UJ1Pw0fDdqaZnmKDgi4G/aUJ7MGIWKVPwt/f57hbztAIqxEGRMgV/a7bj2IDLZIQ3OGbWydrLH1n8CzpXmNAW9ECdLLNU015a24nZ/sJ1I6BOFpRqgmpBu3lJGVY1mRfWuJtxKOCBgjVQMwXKdkDlCCheAO/nNwB8AqcXYAMd9nBhGxF2stCbKSpUqFChQgUy/gdlyqGRNW6FGQAAAABJRU5ErkJggg==","anime":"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","video":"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","comic":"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","discover":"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","novel":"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","mine":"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"};

  var CONFIG_URLS = [
    'https://d3heufbz8lrm3y.cloudfront.net/acfun.json',
    'https://d3q70k4zzxh07f.cloudfront.net/acfun.json',
    'https://dqwb4181gavkm.cloudfront.net/acfun.json'
  ];
  var STATIC_HOSTS = [
    'https://xxF5cCz.ek9ib3i7.work',
    'https://b7Tdacdd.ek9ib3i7.work',
    'https://acFGKFw9.ailbf9c3.work',
    'https://dbnvySrV.ailbf9c3.work',
    'https://vcO0P164x.qmi56dyn.work',
    'https://jSDlEW0PQ.qmi56dyn.work'
  ];

  var KEY_HOST = 'acfun_v2_good_host';
  var KEY_HOSTS = 'acfun_v2_hosts_cache';
  var KEY_TOKEN = 'acfun_v2_token';
  var KEY_IMG = 'acfun_v2_img_domain';
  var KEY_DID = 'acfun_v2_device_id';
  var KEY_DIAG = 'acfun_v2_diag';
  var KEY_FAV = 'acfun_favorites_v2';
  var KEY_HIS = 'acfun_history_v2';
  var KEY_SEA = 'acfun_search_history_v2';
  var KEY_COL = 'acfun_card_col_v2';

  var BRAND = '#FD4C5D';
  var SUB_CLR = '#64748B';

  /* Local 96x96 PNG Icon Loader */
  var _iconCache = {};
  function localIcon(name){
    if(_iconCache[name]) return _iconCache[name];
    var b64 = ICON_B64[name] || ICON_B64.logo;
    try{
      if(typeof getPath === 'function' && typeof java !== 'undefined'){
        var rel = DIR + '/icons/' + name + '.png';
        var real = String(getPath(rel) || '').replace(/^file:\/\//, '');
        if(real){
          var f = new java.io.File(real);
          if(!f.exists() || f.length() < 64){
            var p = f.getParentFile();
            if(p && !p.exists()) p.mkdirs();
            var bytes = null;
            try{ bytes = java.util.Base64.getDecoder().decode(b64); }
            catch(e1){ bytes = Packages.android.util.Base64.decode(b64, 0); }
            var fos = new java.io.FileOutputStream(f);
            try{ fos.write(bytes); fos.flush(); } finally { fos.close(); }
          }
          if(f.exists() && f.length() >= 64){
            _iconCache[name] = 'file://' + real;
            return _iconCache[name];
          }
        }
      }
    }catch(e){}
    _iconCache[name] = 'data:image/png;base64,' + b64;
    return _iconCache[name];
  }

  /* Basic Helpers */
  function clean(s){
    s = String(s == null ? '' : s)
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&#39;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/\uFFFD/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    return (s === 'null' || s === 'undefined') ? '' : s;
  }

  function curPage(){
    var p = parseInt(String(typeof MY_PAGE === 'undefined' ? '1' : MY_PAGE), 10);
    return (p > 0) ? p : 1;
  }

  function safeDecode(s){
    s = String(s == null ? '' : s);
    for(var i = 0; i < 2; i++){
      if(!/%[0-9A-Fa-f]{2}/.test(s)) break;
      try{
        var dec = decodeURIComponent(s.replace(/\+/g, ' '));
        if(dec === s) break;
        s = dec;
      }catch(e){ break; }
    }
    return s;
  }

  function qp(name, def){
    try{
      if(typeof MY_PARAMS === 'object' && MY_PARAMS && MY_PARAMS[name] != null && String(MY_PARAMS[name]) !== ''){
        return safeDecode(MY_PARAMS[name]);
      }
    }catch(e){}
    try{
      if(typeof getParam === 'function'){
        var gp = getParam(name);
        if(gp != null && String(gp) !== '') return safeDecode(gp);
      }
    }catch(e2){}
    var u = String(typeof MY_URL === 'undefined' ? '' : MY_URL);
    var re = new RegExp('[?&]' + name.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&') + '=([^&#]*)');
    var m = u.match(re);
    if(!m) return def == null ? '' : String(def);
    return safeDecode(m[1]);
  }

  function fmtDuration(sec){
    sec = parseInt(sec || '0', 10);
    if(!(sec > 0)) return '';
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    var ms = (m < 10 ? '0' : '') + m, ss = (s < 10 ? '0' : '') + s;
    return h > 0 ? (h + ':' + ms + ':' + ss) : (ms + ':' + ss);
  }

  function compactNum(n){
    n = parseInt(n || '0', 10);
    if(!(n > 0)) return '0';
    if(n >= 100000000) return (n / 100000000).toFixed(1).replace(/\.0$/, '') + '亿';
    if(n >= 10000) return (n / 10000).toFixed(1).replace(/\.0$/, '') + '万';
    return String(n);
  }

  function fmtDate(v){
    var s = String(v || '').replace('T', ' ');
    return s.length > 10 ? s.slice(0, 10) : s;
  }

  function saveDiag(stage, host, err){
    try{ setItem(KEY_DIAG, JSON.stringify({ time: Date.now(), stage: String(stage||''), host: String(host||''), error: clean(err||'').slice(0, 180) })); }catch(e){}
  }
  function getDiag(){ try{ return JSON.parse(getItem(KEY_DIAG, '{}') || '{}'); }catch(e){ return {}; } }

  /* Crypto: MD5 + AES-128-CBC (token[2..18]) */
  function md5Hex(text){
    text = String(text || '');
    if(typeof __nodeMd5 === 'function') return __nodeMd5(text);
    try{
      var md = java.security.MessageDigest.getInstance('MD5');
      var bytes = md.digest(new java.lang.String(text).getBytes('UTF-8'));
      var sb = new java.lang.StringBuilder();
      for(var i = 0; i < bytes.length; i++){
        var v = bytes[i] & 255;
        if(v < 16) sb.append('0');
        sb.append(java.lang.Integer.toHexString(v));
      }
      return String(sb.toString());
    }catch(e){ return ''; }
  }

  function aesDecrypt(encData, token){
    encData = String(encData || '').replace(/\s+/g, '');
    if(!encData) return '';
    token = String(token || getItem(KEY_TOKEN, '') || '');
    if(token.length < 18) throw new Error('缺少有效会话令牌');
    var secret = token.substring(2, 18);
    if(typeof __nodeAesDec === 'function') return __nodeAesDec(encData, secret, secret);
    var keyBytes = new java.lang.String(secret).getBytes('UTF-8');
    var keySpec = new Packages.javax.crypto.spec.SecretKeySpec(keyBytes, 'AES');
    var ivSpec = new Packages.javax.crypto.spec.IvParameterSpec(keyBytes);
    var cipher = Packages.javax.crypto.Cipher.getInstance('AES/CBC/PKCS5Padding');
    cipher.init(Packages.javax.crypto.Cipher.DECRYPT_MODE, keySpec, ivSpec);
    var raw = null;
    try{ raw = java.util.Base64.getDecoder().decode(encData); }
    catch(e1){ raw = Packages.android.util.Base64.decode(encData, 0); }
    return String(new java.lang.String(cipher.doFinal(raw), 'UTF-8'));
  }

  function getDeviceId(){
    var d = getItem(KEY_DID, '');
    if(d && d.length >= 16) return d;
    d = md5Hex('acfun-v2-' + Date.now() + '-' + Math.random());
    if(!d) d = 'ac2' + Date.now() + Math.floor(Math.random() * 999999);
    setItem(KEY_DID, d);
    return d;
  }

  /* Host Discovery (CloudFront acfun.json + 6 live .work fallback seeds) */
  function normalizeHost(h){
    h = String(h || '').trim();
    var m = h.match(/^(https?:\/\/[^\/?#]+)/i);
    return m ? m[1].replace(/\/+$/, '') : '';
  }

  function loadHosts(force){
    var out = [], seen = {};
    function add(u){ u = normalizeHost(u); if(!u || seen[u]) return; seen[u] = 1; out.push(u); }
    if(!force) add(getItem(KEY_HOST, ''));
    try{
      var cached = JSON.parse(getItem(KEY_HOSTS, '{}') || '{}');
      if(!force && cached && Array.isArray(cached.hosts) && cached.hosts.length && (Date.now() - Number(cached.ts || 0) < 6 * 3600 * 1000)){
        for(var c = 0; c < cached.hosts.length; c++) add(cached.hosts[c]);
      } else if(typeof fetch === 'function'){
        for(var i = 0; i < CONFIG_URLS.length; i++){
          try{
            var raw = String(fetch(CONFIG_URLS[i], { headers: { 'User-Agent': UA }, timeout: 3500 }) || '').trim();
            if(raw && raw.charAt(0) === '['){
              var arr = JSON.parse(raw);
              if(Array.isArray(arr) && arr.length){
                setItem(KEY_HOSTS, JSON.stringify({ ts: Date.now(), hosts: arr }));
                for(var j = 0; j < arr.length; j++) add(arr[j]);
                break;
              }
            }
          }catch(e){}
        }
      }
    }catch(e){}
    for(var s = 0; s < STATIC_HOSTS.length; s++) add(STATIC_HOSTS[s]);
    return out;
  }

  function apiHeaders(noAuth){
    var ts = String(Date.now());
    var sub = ts.length >= 8 ? ts.substring(3, 8) : ts;
    var h = {
      'User-Agent': UA,
      'Accept': 'application/json, text/plain, */*',
      'Content-Type': 'application/json;charset=UTF-8',
      'deviceId': getDeviceId(),
      't': ts,
      's': md5Hex(sub),
      'User-Mark': USER_MARK
    };
    var tok = getItem(KEY_TOKEN, '');
    if(!noAuth && tok) h.aut = tok;
    return h;
  }

  function buildQS(params){
    var parts = [];
    for(var k in params){
      if(!Object.prototype.hasOwnProperty.call(params, k)) continue;
      if(params[k] === undefined || params[k] === null || params[k] === '') continue;
      parts.push(encodeURIComponent(k) + '=' + encodeURIComponent(String(params[k])));
    }
    return parts.join('&');
  }

  function rawCall(host, path, method, params, noAuth, timeout){
    var p = String(path || '').replace(/^\/+/, '');
    var url = host.replace(/\/+$/, '') + '/api/' + p;
    var m = String(method || 'GET').toUpperCase();
    var opts = { method: m, headers: apiHeaders(!!noAuth), timeout: timeout || 6500, withStatusCode: true };
    if(m === 'GET'){
      var qs = buildQS(params || {});
      if(qs) url += (url.indexOf('?') >= 0 ? '&' : '?') + qs;
    }else{
      opts.body = JSON.stringify(params || {});
    }
    var got = fetch(url, opts);
    var wrap = null;
    try{ wrap = (typeof got === 'object') ? got : JSON.parse(String(got || '')); }catch(e){}
    var status = wrap && wrap.statusCode != null ? Number(wrap.statusCode) : 200;
    var body = (wrap && wrap.body !== undefined) ? String(wrap.body || '') : String(got || '');
    if(status < 200 || status >= 300) return { ok: false, status: status, error: 'HTTP_' + status };
    if(!body.trim()) return { ok: false, status: status, error: 'EMPTY_BODY' };
    var jr = null;
    try{ jr = JSON.parse(body); }catch(e2){ return { ok: false, status: status, error: 'NON_JSON' }; }
    var code = jr.code !== undefined ? Number(jr.code) : 200;
    if(code === 301 || code === 302 || code === 401 || code === 403 || code === 1001 || code === 1003){
      return { ok: false, auth: true, code: code, error: 'AUTH_' + code };
    }
    if(code !== 200 && code !== 0){
      return { ok: false, business: true, code: code, error: 'CODE_' + code + (jr.msg ? ':' + jr.msg : '') };
    }
    var data = jr.data;
    if(jr.encData && String(jr.encData).trim()){
      var plain = aesDecrypt(jr.encData, getItem(KEY_TOKEN, ''));
      try{ data = JSON.parse(plain); }catch(e3){ data = plain; }
    }
    if(data && typeof data === 'object'){
      if(data.token && String(data.token).length > 16) setItem(KEY_TOKEN, String(data.token));
      if(data.imgDomain && /^https?:\/\//i.test(String(data.imgDomain))) setItem(KEY_IMG, String(data.imgDomain).replace(/\/+$/, ''));
      if(data.domain && /^https?:\/\//i.test(String(data.domain)) && !getItem(KEY_IMG, '')) setItem(KEY_IMG, String(data.domain).replace(/\/+$/, ''));
    }
    return { ok: true, status: status, code: code, data: data, raw: jr };
  }

  function ensureLogin(force){
    if(!force && getItem(KEY_TOKEN, '').length >= 20 && getItem(KEY_HOST, '')) return true;
    var hosts = loadHosts(!!force);
    var did = getDeviceId();
    for(var i = 0; i < hosts.length; i++){
      try{
        var r = rawCall(hosts[i], 'user/traveler', 'POST', { deviceId: did, code: '', chCode: '' }, true, 5500);
        if(r.ok && r.data && r.data.token){
          setItem(KEY_HOST, hosts[i]);
          setItem(KEY_TOKEN, String(r.data.token));
          if(r.data.imgDomain) setItem(KEY_IMG, String(r.data.imgDomain).replace(/\/+$/, ''));
          return true;
        }
      }catch(e){ saveDiag('traveler', hosts[i], e && e.message || e); }
    }
    return false;
  }

  function callApi(path, method, params){
    ensureLogin(false);
    var hosts = loadHosts(false);
    var lastErr = '网络异常';
    for(var i = 0; i < Math.min(hosts.length, 4); i++){
      var h = hosts[i];
      try{
        var r = rawCall(h, path, method, params, false, 7000);
        if(r.ok){
          setItem(KEY_HOST, h);
          return r.data;
        }
        if(r.auth){
          setItem(KEY_TOKEN, '');
          if(ensureLogin(true)){
            var r2 = rawCall(getItem(KEY_HOST, h), path, method, params, false, 7000);
            if(r2.ok) return r2.data;
            lastErr = r2.error || 'AUTH_RETRY_FAIL';
          }
          continue;
        }
        if(r.business){
          saveDiag(path, h, r.error);
          return null;
        }
        lastErr = r.error || 'REQUEST_FAIL';
      }catch(e){
        lastErr = String(e && e.message || e);
      }
      saveDiag(path, h, lastErr);
    }
    return null;
  }

  /* Pure Java XOR-100 ('2020-zq3-888') Image Decryptor — ZERO '&&' inside closure so pics:// never splits it! */
  function xorImgSuffix(){
    return $().image(function(){
      var bis = null, out = new java.io.ByteArrayOutputStream();
      try{
        bis = input;
        var buf = java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE, 8192), n;
        while((n = Number(bis.read(buf))) > 0) out.write(buf, 0, n);
        var bytes = out.toByteArray();
        var len = bytes.length;
        if(len >= 4){
          var b0 = bytes[0] & 255, b1 = bytes[1] & 255, b2 = bytes[2] & 255, b3 = bytes[3] & 255;
          var isPlain = false;
          if(b0 === 0xFF){ if(b1 === 0xD8) isPlain = true; }
          if(b0 === 0x89){ if(b1 === 0x50){ if(b2 === 0x4E){ if(b3 === 0x47) isPlain = true; } } }
          if(b0 === 0x47){ if(b1 === 0x49){ if(b2 === 0x46) isPlain = true; } }
          if(b0 === 0x52){ if(b1 === 0x49){ if(b2 === 0x46){ if(b3 === 0x46) isPlain = true; } } }
          if(!isPlain){
            var k = [50,48,50,48,45,122,113,51,45,56,56,56]; /* '2020-zq3-888' */
            var lim = Math.min(100, len);
            for(var i = 0; i < lim; i++) bytes[i] = (bytes[i] ^ k[i % 12]);
          }
        }
        return new java.io.ByteArrayInputStream(bytes);
      }catch(e){
        try{ return new java.io.ByteArrayInputStream(out.toByteArray()); }catch(e2){ return input; }
      }finally{
        try{ if(bis) bis.close(); }catch(e3){}
      }
    });
  }

  function absImg(raw, domainOverride, authCdn){
    if(Array.isArray(raw)) raw = raw[0] || '';
    var u = String(raw || '').trim();
    if(!u) return '';
    if(!/^https?:\/\//i.test(u)){
      var dom = String(domainOverride || getItem(KEY_IMG, '') || authCdn || '').replace(/\/+$/, '');
      if(!dom) return '';
      u = dom + '/' + u.replace(/^\/+/, '');
    }
    return u;
  }

  function coverUrl(raw, domainOverride, authCdn){
    var u = absImg(raw, domainOverride, authCdn);
    if(!u) return localIcon('logo');
    return u + xorImgSuffix();
  }

  /* ACFun 2.0.0 v2 HLS Video Playback -> local cache_play.m3u8 */
  function resolveVideoPlay(videoId){
    videoId = String(videoId || '').trim();
    if(!videoId) return 'toast://缺少视频ID';
    var info = callApi('video/getVideoById', 'GET', { videoId: videoId });
    if(!info || !info.videoUrl){
      return 'toast://未获取到播放地址，请重试或切换线路';
    }
    var host = getItem(KEY_HOST, '') || STATIC_HOSTS[0];
    var playApi = host.replace(/\/+$/, '') + '/api/v2/m3u8/play?auth_key=' + encodeURIComponent(String(info.authKey || '')) + '&path=' + encodeURIComponent(String(info.videoUrl)) + '&id=' + encodeURIComponent(videoId);
    try{
      var m3u8 = String(fetch(playApi, { headers: apiHeaders(false), timeout: 10000 }) || '');
      if(m3u8 && m3u8.indexOf('#EXTM3U') >= 0){
        var localFile = DIR + '/cache_play.m3u8';
        if(typeof writeFile === 'function' && typeof getPath === 'function'){
          writeFile(localFile, m3u8);
          var realPath = String(getPath(localFile) || '');
          if(realPath) return realPath + '#isVideo=true#';
        }
        return playApi + '#.m3u8#isVideo=true#';
      }
    }catch(e){ saveDiag('play', host, e && e.message || e); }
    return playApi + '#.m3u8#isVideo=true#';
  }

  function lazyPlayVideo(videoId){
    return $('#noLoading#').lazyRule(function(id){ return $.require('acfun').resolveVideoPlay(id); }, String(videoId || ''));
  }

  /* Pure Java XOR-100 (0x61 'a') Novel .txt Decoder */
  function decodeNovelBytes(bytes){
    if(!bytes || !bytes.length) return '';
    var len = bytes.length;
    var lim = Math.min(100, len);
    // Detect if first 100 bytes are XORed with 0x61 ('a')
    var copy = [];
    for(var i = 0; i < lim; i++) copy.push((bytes[i] & 255) ^ 0x61);
    if(typeof __nodeDecodeUtf8 === 'function'){
      var testHead = __nodeDecodeUtf8(copy);
      if(/[\u4e00-\u9fa5]{3,}/.test(testHead)){
        var full = Array.prototype.slice.call(bytes);
        for(var j = 0; j < lim; j++) full[j] = (full[j] & 255) ^ 0x61;
        return __nodeDecodeUtf8(full);
      }
      return __nodeDecodeUtf8(bytes);
    }
    var jHead = java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE, lim);
    for(var k = 0; k < lim; k++) jHead[k] = copy[k] > 127 ? (copy[k] - 256) : copy[k];
    var sHead = String(new java.lang.String(jHead, 'UTF-8'));
    if(/[\u4e00-\u9fa5]{3,}/.test(sHead)){
      for(var m = 0; m < lim; m++) bytes[m] = (bytes[m] ^ 0x61);
    }
    return String(new java.lang.String(bytes, 'UTF-8'));
  }

  function fetchNovelText(playPath){
    playPath = String(playPath || '').trim();
    if(!playPath) return '';
    if(typeof __nodeFetchBytes === 'function'){
      return decodeNovelBytes(__nodeFetchBytes(playPath));
    }
    var conn = null, is = null, out = new java.io.ByteArrayOutputStream();
    try{
      conn = new java.net.URL(playPath).openConnection();
      conn.setConnectTimeout(8000);
      conn.setReadTimeout(12000);
      conn.setRequestProperty('User-Agent', UA);
      is = conn.getInputStream();
      var buf = java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE, 8192), n;
      while((n = Number(is.read(buf))) > 0) out.write(buf, 0, n);
      return decodeNovelBytes(out.toByteArray());
    }catch(e){
      saveDiag('novel_txt', playPath, e && e.message || e);
      return '';
    }finally{
      try{ if(is) is.close(); }catch(e1){}
      try{ if(conn && conn.disconnect) conn.disconnect(); }catch(e2){}
    }
  }

  /* Local Storage: Favorites, History, Search */
  function readList(key){ try{ var a = JSON.parse(getItem(key, '[]') || '[]'); return Array.isArray(a) ? a : []; }catch(e){ return []; } }
  function writeList(key, arr){ try{ setItem(key, JSON.stringify((arr || []).slice(0, 120))); }catch(e){} }
  function isFav(id, type){
    var a = readList(KEY_FAV), tp = String(type || 'video');
    for(var i = 0; i < a.length; i++) if(a[i] && String(a[i].id) === String(id) && String(a[i].type || 'video') === tp) return true;
    return false;
  }
  function toggleFav(item){
    var a = readList(KEY_FAV), out = [], found = false, tp = String(item.type || 'video');
    for(var i = 0; i < a.length; i++){
      if(a[i] && String(a[i].id) === String(item.id) && String(a[i].type || 'video') === tp){ found = true; continue; }
      out.push(a[i]);
    }
    if(!found) out.unshift({ id: item.id, type: tp, title: clean(item.title), cover: item.cover || '', sub: item.sub || '', time: Date.now() });
    writeList(KEY_FAV, out);
    return !found;
  }
  function pushHistory(item){
    var a = readList(KEY_HIS), out = [], tp = String(item.type || 'video');
    for(var i = 0; i < a.length; i++){
      if(a[i] && String(a[i].id) === String(item.id) && String(a[i].type || 'video') === tp) continue;
      out.push(a[i]);
    }
    out.unshift({ id: item.id, type: tp, title: clean(item.title), cover: item.cover || '', sub: item.sub || '', time: Date.now() });
    writeList(KEY_HIS, out);
  }
  function saveSearch(kw){
    kw = clean(kw);
    if(!kw) return;
    var a = readList(KEY_SEA), out = [kw];
    for(var i = 0; i < a.length; i++) if(a[i] && a[i] !== kw) out.push(a[i]);
    writeList(KEY_SEA, out.slice(0, 20));
  }
  function clearLocal(which){
    if(which === 'fav') writeList(KEY_FAV, []);
    else if(which === 'his') writeList(KEY_HIS, []);
    else if(which === 'sea') writeList(KEY_SEA, []);
    else if(which === 'session'){ setItem(KEY_TOKEN, ''); setItem(KEY_HOST, ''); setItem(KEY_HOSTS, ''); }
  }

  /* UI Components */
  function sec(title, right, url){
    return {
      title: '‘‘’’<b><font color="' + BRAND + '">▍</font> ' + clean(title) + '</b>',
      desc: right ? ('‘‘’’<font color="' + SUB_CLR + '">' + clean(right) + '</font>') : '',
      col_type: 'text_1',
      url: url || 'hiker://empty',
      extra: { lineVisible: false }
    };
  }

  function pill(label, active, url, colType){
    var t = active ? ('‘‘’’<b><font color="' + BRAND + '">● ' + clean(label) + '</font></b>') : ('‘‘’’<font color="#475569">' + clean(label) + '</font>');
    return { title: t, col_type: colType || 'scroll_button', url: url, extra: { lineVisible: false } };
  }

  function searchBox(fromHome){
    var kw = fromHome ? '' : getMyVar('ac_sea_kw', '');
    return {
      title: '搜索',
      desc: '搜索动漫 / 视频 / 漫画 / 小说 / 社区...',
      col_type: 'input',
      url: $.toString(function(isHome){
        var q = String(input || '').trim();
        if(!q) return 'toast://请输入搜索关键词';
        putMyVar('ac_sea_kw', q);
        if(isHome) return 'hiker://page/acfunSearch?rule=&simple=true&kw=' + encodeURIComponent(q);
        refreshPage(false);
        return 'hiker://empty';
      }, !!fromHome),
      extra: { defaultValue: kw, onChange: '', titleVisible: true }
    };
  }

  function navBar(active){
    var items = [
      { id: 'featured', title: '精选', icon: 'featured' },
      { id: 'anime',    title: '动漫', icon: 'anime' },
      { id: 'video',    title: '视频', icon: 'video' },
      { id: 'comic',    title: '漫画', icon: 'comic' },
      { id: 'discover', title: '发现', icon: 'discover' }
    ];
    var out = [];
    for(var i = 0; i < items.length; i++){
      var it = items[i], on = (it.id === active);
      out.push({
        title: on ? ('‘‘’’<b><font color="' + BRAND + '">' + it.title + '</font></b>') : it.title,
        img: localIcon(it.icon),
        col_type: 'icon_5',
        url: $('#noLoading#').lazyRule(function(t){ putMyVar('ac_tab', t); refreshPage(false); return 'hiker://empty'; }, it.id)
      });
    }
    return out;
  }

  function videoCard(v, colType, domainOverride, authCdn){
    if(!v) return null;
    var vid = v.videoId || v.contentId || v.id || '';
    var title = clean(v.title || '未命名视频');
    var dur = fmtDuration(v.playTime);
    var views = compactNum(v.fakeWatchNum || v.watchNum || 0);
    var desc = (dur ? (dur + ' · ') : '') + views + '次观看';
    var rawCov = (Array.isArray(v.coverImg) && v.coverImg[0]) || (typeof v.coverImg === 'string' && v.coverImg) || (Array.isArray(v.verticalImg) && v.verticalImg[0]) || v.backImg || '';
    var url = 'hiker://page/acfunVideo?rule=&simple=true&id=' + encodeURIComponent(String(vid));
    return {
      title: title,
      desc: desc,
      img: coverUrl(rawCov, domainOverride, authCdn),
      col_type: colType || getItem(KEY_COL, 'movie_2') || 'movie_2',
      url: url,
      extra: { id: String(vid), title: title, cover: absImg(rawCov, domainOverride, authCdn), duration: dur }
    };
  }

  function comicCard(c, domainOverride){
    if(!c) return null;
    var cid = c.comicsId || c.id || '';
    var title = clean(c.comicsTitle || c.title || '未命名漫画');
    var ch = c.chapterNewNum ? ('更新至' + c.chapterNewNum + '话') : '';
    var state = c.isEnd ? '完结' : '连载';
    var desc = [state, ch, c.fakeWatchTimes ? (compactNum(c.fakeWatchTimes) + '阅') : ''].filter(Boolean).join(' · ');
    return {
      title: title,
      desc: desc,
      img: coverUrl(c.coverImg || c.backImg || '', domainOverride),
      col_type: 'movie_3',
      url: 'hiker://page/acfunComic?rule=&simple=true&id=' + encodeURIComponent(String(cid)),
      extra: { id: String(cid), title: title, cover: absImg(c.coverImg || '', domainOverride) }
    };
  }

  function fictionCard(f, domainOverride){
    if(!f) return null;
    var fid = f.fictionId || f.id || '';
    var isAudio = Number(f.fictionType || 1) === 2;
    var title = clean(f.fictionTitle || f.title || '未命名作品');
    var tags = (f.tagList || []).slice(0, 2).map(function(x){ return clean(x.title || x); }).filter(Boolean).join('/');
    var desc = (isAudio ? '🎧 有声' : '📖 小说') + (tags ? (' · ' + tags) : '') + (f.fakeWatchTimes ? (' · ' + compactNum(f.fakeWatchTimes)) : '');
    return {
      title: title,
      desc: desc,
      img: coverUrl(f.coverImg || f.backImg || '', domainOverride),
      col_type: 'movie_3',
      url: 'hiker://page/acfunFiction?rule=&simple=true&id=' + encodeURIComponent(String(fid)) + '&ft=' + (isAudio ? '2' : '1'),
      extra: { id: String(fid), title: title, ft: isAudio ? '2' : '1', cover: absImg(f.coverImg || '', domainOverride) }
    };
  }

  function communityCard(p, domainOverride){
    if(!p) return null;
    var did = p.dynamicId || p.id || '';
    var fullContent = clean(p.content || p.contentText || p.title || '');
    var title = (clean(p.title || '') || fullContent || '社区动态').slice(0, 48);
    var imgs = Array.isArray(p.dynamicImg) ? p.dynamicImg : (Array.isArray(p.images) ? p.images : []);
    var nick = clean(p.nickName || ('UP#' + (p.userId || '')));
    var meta = [nick, imgs.length ? (imgs.length + '图') : '', p.commentNum ? (p.commentNum + '评') : '', compactNum(p.fakeLikes || 0) + '赞'].filter(Boolean).join(' · ');
    return {
      title: title,
      desc: meta,
      img: imgs.length ? coverUrl(imgs[0], domainOverride) : (p.logo ? coverUrl(p.logo, domainOverride) : localIcon('discover')),
      col_type: 'movie_1_left_pic',
      url: 'hiker://page/acfunCommunity?rule=&simple=true&id=' + encodeURIComponent(String(did)),
      extra: {
        id: String(did),
        title: title,
        nick: nick,
        logo: absImg(p.logo || '', domainOverride),
        content: fullContent,
        likes: String(p.fakeLikes || 0),
        date: fmtDate(p.checkAt || p.createdAt || ''),
        imgs: JSON.stringify(imgs.map(function(x){ return absImg(x, domainOverride); }).filter(Boolean))
      }
    };
  }

  /* ==================== HOME ==================== */
  function home(){
    var d = [], pg = curPage();
    var tab = getMyVar('ac_tab', 'featured') || 'featured';
    setPageTitle('ACFun');
    if(pg === 1){
      d.push(searchBox(true));
      var nav = navBar(tab);
      for(var i = 0; i < nav.length; i++) d.push(nav[i]);
    }

    if(tab === 'featured') renderFeatured(d, pg);
    else if(tab === 'anime') renderChannelVideos(d, pg, 2, '动漫');
    else if(tab === 'video') renderVideoHub(d, pg);
    else if(tab === 'comic') renderComics(d, pg);
    else renderDiscover(d, pg);

    if(pg === 1 && d.length <= 6){
      var dg = getDiag();
      d.push({
        title: '‘‘’’<b><font color="' + BRAND + '">数据加载失败</font></b>',
        desc: (dg.error ? ('诊断：' + dg.stage + ' / ' + dg.error + '\n') : '') + '点击重新探测官方线路并刷新',
        col_type: 'long_text',
        url: $('#noLoading#').lazyRule(function(){
          $.require('acfun').clearLocal('session');
          refreshPage(false);
          return 'toast://正在重新连接 ACFun 线路...';
        })
      });
    }
    setResult(d);
  }

  /* Tab 1: 精选 & 里番 */
  function renderFeatured(d, pg){
    var sub = getMyVar('ac_feat_sub', '4') || '4'; // 4=精选, 24=里番
    if(pg === 1){
      d.push(pill('🔥 站内精选', sub === '4', $('#noLoading#').lazyRule(function(){ putMyVar('ac_feat_sub', '4'); refreshPage(false); return 'hiker://empty'; })));
      d.push(pill('🌸 里番新番', sub === '24', $('#noLoading#').lazyRule(function(){ putMyVar('ac_feat_sub', '24'); refreshPage(false); return 'hiker://empty'; })));
      d.push(pill('⚡ 热门推荐', sub === 'hot', $('#noLoading#').lazyRule(function(){ putMyVar('ac_feat_sub', 'hot'); refreshPage(false); return 'hiker://empty'; })));
      d.push({ col_type: 'blank_block' });
    }
    if(sub === 'hot'){
      var res = callApi('video/list', 'GET', { loadType: 1, page: pg, pageSize: 20 });
      var list = (res && res.data) || (Array.isArray(res) ? res : []);
      for(var i = 0; i < list.length; i++){
        var card = videoCard(list[i], null, res && res.domain);
        if(card) d.push(card);
      }
      return;
    }
    var st = callApi('station/stations', 'GET', { classifyId: Number(sub), page: pg, pageSize: 5 });
    var stations = (st && st.data) || [];
    var dom = st && st.domain;
    for(var s = 0; s < stations.length; s++){
      var item = stations[s];
      var vids = item.videoList || [];
      if(!vids.length) continue;
      d.push(sec(
        item.stationName || '精选专题',
        '更多 ›',
        'hiker://page/acfunStation?rule=&simple=true&kind=video&id=' + encodeURIComponent(String(item.stationId || '')) + '&name=' + encodeURIComponent(clean(item.stationName || '专题'))
      ));
      for(var v = 0; v < vids.length; v++){
        var vc = videoCard(vids[v], null, dom);
        if(vc) d.push(vc);
      }
    }
  }

  /* Tab 2: 动漫 (video/classTypeList type=2) */
  function renderChannelVideos(d, pg, typeNum, label){
    var keyCid = 'ac_cid_' + typeNum;
    var keySort = 'ac_sort_' + typeNum;
    var sortType = getMyVar(keySort, '1') || '1';
    var cid = getMyVar(keyCid, '');
    var cats = [];
    if(pg === 1 || !cid){
      var resCats = callApi('video/classTypeList', 'GET', { type: typeNum });
      cats = Array.isArray(resCats) ? resCats : ((resCats && resCats.data) || []);
      if(!cid && cats.length){
        cid = String(cats[0].classifyId);
        putMyVar(keyCid, cid);
      }
    }
    if(pg === 1 && cats.length){
      for(var i = 0; i < cats.length; i++){
        var c = cats[i], idStr = String(c.classifyId);
        d.push(pill(c.classifyTitle || '分类', cid === idStr, $('#noLoading#').lazyRule(function(p){
          putMyVar(p.k, p.v); refreshPage(false); return 'hiker://empty';
        }, { k: keyCid, v: idStr })));
      }
      d.push({ col_type: 'blank_block' });
      var sorts = [{ v: '1', t: '最新' }, { v: '2', t: '最热' }, { v: '3', t: '点赞' }];
      for(var j = 0; j < sorts.length; j++){
        d.push(pill(sorts[j].t, sortType === sorts[j].v, $('#noLoading#').lazyRule(function(p){
          putMyVar(p.k, p.v); refreshPage(false); return 'hiker://empty';
        }, { k: keySort, v: sorts[j].v })));
      }
      d.push({ col_type: 'blank_block' });
    }
    if(!cid) return;
    var listRes = callApi('video/getByClassify', 'GET', { classifyId: Number(cid), sortType: Number(sortType), page: pg, pageSize: 20 });
    var rows = (listRes && listRes.data) || (Array.isArray(listRes) ? listRes : []);
    for(var r = 0; r < rows.length; r++){
      var vc = videoCard(rows[r], null, listRes && listRes.domain);
      if(vc) d.push(vc);
    }
  }

  /* Tab 3: 视频 (type=4 分类 + 短视频/推荐流) */
  function renderVideoHub(d, pg){
    var mode = getMyVar('ac_vid_mode', 'cat') || 'cat';
    if(pg === 1){
      d.push(pill('🎬 视频分类', mode === 'cat', $('#noLoading#').lazyRule(function(){ putMyVar('ac_vid_mode', 'cat'); refreshPage(false); return 'hiker://empty'; })));
      d.push(pill('⚡ 推荐流', mode === 'feed1', $('#noLoading#').lazyRule(function(){ putMyVar('ac_vid_mode', 'feed1'); refreshPage(false); return 'hiker://empty'; })));
      d.push(pill('🔥 最热流', mode === 'feed2', $('#noLoading#').lazyRule(function(){ putMyVar('ac_vid_mode', 'feed2'); refreshPage(false); return 'hiker://empty'; })));
      d.push({ col_type: 'blank_block' });
    }
    if(mode === 'cat'){
      renderChannelVideos(d, pg, 4, '视频');
      return;
    }
    var lt = (mode === 'feed2') ? 2 : 1;
    var res = callApi('video/list', 'GET', { loadType: lt, page: pg, pageSize: 20 });
    var rows = (res && res.data) || (Array.isArray(res) ? res : []);
    for(var i = 0; i < rows.length; i++){
      var vc = videoCard(rows[i], null, res && res.domain);
      if(vc) d.push(vc);
    }
  }

  /* Tab 4: 漫画 */
  function renderComics(d, pg){
    var cid = getMyVar('ac_comic_cid', 'stations') || 'stations';
    var order = getMyVar('ac_comic_order', '1') || '1';
    if(pg === 1){
      d.push(pill('✨ 漫区精选', cid === 'stations', $('#noLoading#').lazyRule(function(){ putMyVar('ac_comic_cid', 'stations'); refreshPage(false); return 'hiker://empty'; })));
      d.push(pill('📚 全部漫画', cid === '0', $('#noLoading#').lazyRule(function(){ putMyVar('ac_comic_cid', '0'); refreshPage(false); return 'hiker://empty'; })));
      var clsRes = callApi('comics/other/classList', 'GET', {});
      var cls = (clsRes && clsRes.data) || (Array.isArray(clsRes) ? clsRes : []);
      for(var i = 0; i < cls.length; i++){
        var ct = clean(cls[i].title || '');
        if(!ct || /^05漫画|^竖[二两三四]/.test(ct)) continue;
        var idStr = String(cls[i].classId);
        d.push(pill(ct, cid === idStr, $('#noLoading#').lazyRule(function(v){ putMyVar('ac_comic_cid', v); refreshPage(false); return 'hiker://empty'; }, idStr)));
      }
      d.push({ col_type: 'blank_block' });
    }
    if(cid === 'stations'){
      var st = callApi('comics/station/getComicsStations', 'GET', { page: pg, pageSize: 6 });
      var stations = (st && st.data) || [];
      for(var s = 0; s < stations.length; s++){
        var item = stations[s];
        var list = item.comicsBaseList || item.comicsList || [];
        if(!list.length) continue;
        d.push(sec(
          item.stationName || '漫画专题',
          '更多 ›',
          'hiker://page/acfunStation?rule=&simple=true&kind=comic&id=' + encodeURIComponent(String(item.stationId || '')) + '&name=' + encodeURIComponent(clean(item.stationName || '漫画专题'))
        ));
        for(var k = 0; k < list.length; k++){
          var cc = comicCard(list[k], st && st.domain);
          if(cc) d.push(cc);
        }
      }
      return;
    }
    if(pg === 1){
      var orders = [{ v: '1', t: '最新' }, { v: '2', t: '最热' }, { v: '3', t: '人气' }];
      for(var o = 0; o < orders.length; o++){
        d.push(pill(orders[o].t, order === orders[o].v, $('#noLoading#').lazyRule(function(v){ putMyVar('ac_comic_order', v); refreshPage(false); return 'hiker://empty'; }, orders[o].v)));
      }
      d.push({ col_type: 'blank_block' });
    }
    var body = { page: pg, pageSize: 21, orderType: Number(order) };
    if(cid !== '0') body.classId = Number(cid);
    var res = callApi('comics/base/findList', 'POST', body);
    var rows = (res && res.data) || [];
    for(var r = 0; r < rows.length; r++){
      var card = comicCard(rows[r], res && res.domain);
      if(card) d.push(card);
    }
  }

  /* Tab 5: 发现 (小说 / 有声 / 社区 / 我的) */
  function renderDiscover(d, pg){
    var sub = getMyVar('ac_disc_sub', 'novel') || 'novel';
    if(pg === 1){
      d.push(pill('📖 小说', sub === 'novel', $('#noLoading#').lazyRule(function(){ putMyVar('ac_disc_sub', 'novel'); refreshPage(false); return 'hiker://empty'; })));
      d.push(pill('🎧 有声', sub === 'audio', $('#noLoading#').lazyRule(function(){ putMyVar('ac_disc_sub', 'audio'); refreshPage(false); return 'hiker://empty'; })));
      d.push(pill('💬 社区', sub === 'community', $('#noLoading#').lazyRule(function(){ putMyVar('ac_disc_sub', 'community'); refreshPage(false); return 'hiker://empty'; })));
      d.push(pill('⭐ 我的与设置', sub === 'mine', $('#noLoading#').lazyRule(function(){ putMyVar('ac_disc_sub', 'mine'); refreshPage(false); return 'hiker://empty'; })));
      d.push({ col_type: 'blank_block' });
    }
    if(sub === 'novel' || sub === 'audio'){
      var ft = (sub === 'audio') ? 2 : 1;
      var res = callApi('fiction/base/findList', 'POST', { page: pg, pageSize: 21, fictionType: ft });
      var rows = (res && res.data) || [];
      for(var i = 0; i < rows.length; i++){
        var fc = fictionCard(rows[i], res && res.domain);
        if(fc) d.push(fc);
      }
      return;
    }
    if(sub === 'community'){
      var lt = Number(getMyVar('ac_comm_lt', '1') || '1');
      if(pg === 1){
        d.push(pill('推荐动态', lt === 1, $('#noLoading#').lazyRule(function(){ putMyVar('ac_comm_lt', '1'); refreshPage(false); return 'hiker://empty'; })));
        d.push(pill('最新动态', lt === 2, $('#noLoading#').lazyRule(function(){ putMyVar('ac_comm_lt', '2'); refreshPage(false); return 'hiker://empty'; })));
        d.push({ col_type: 'blank_block' });
      }
      var cr = callApi('community/dynamic/list', 'GET', { loadType: lt, page: pg, pageSize: 15 });
      var posts = (cr && cr.data) || [];
      for(var p = 0; p < posts.length; p++){
        var pc = communityCard(posts[p], cr && cr.domain);
        if(pc) d.push(pc);
      }
      return;
    }
    // 我的与设置
    if(pg > 1) return;
    renderMine(d);
  }

  function renderMine(d){
    var favs = readList(KEY_FAV);
    var his = readList(KEY_HIS);
    var curCol = getItem(KEY_COL, 'movie_2') || 'movie_2';
    var host = getItem(KEY_HOST, '') || '未连接';
    d.push(sec('我的收藏 (' + favs.length + ')', favs.length ? '清空' : '', favs.length ? $('#noLoading#').lazyRule(function(){ $.require('acfun').clearLocal('fav'); refreshPage(false); return 'toast://已清空收藏'; }) : 'hiker://empty'));
    if(favs.length){
      for(var i = 0; i < Math.min(favs.length, 12); i++){
        var f = favs[i];
        var pagePath = f.type === 'comic' ? 'acfunComic' : (f.type === 'fiction' ? 'acfunFiction' : 'acfunVideo');
        d.push({
          title: clean(f.title),
          desc: (f.type === 'comic' ? '漫画' : (f.type === 'fiction' ? '小说/有声' : '视频')) + (f.sub ? (' · ' + f.sub) : ''),
          img: f.cover ? coverUrl(f.cover) : localIcon('logo'),
          col_type: 'movie_1_left_pic',
          url: 'hiker://page/' + pagePath + '?rule=&simple=true&id=' + encodeURIComponent(String(f.id))
        });
      }
    }else{
      d.push({ title: '暂无收藏', desc: '在视频、漫画或小说详情页点击收藏即可保存', col_type: 'text_1', url: 'hiker://empty', extra: { lineVisible: false } });
    }

    d.push(sec('观看历史 (' + his.length + ')', his.length ? '清空' : '', his.length ? $('#noLoading#').lazyRule(function(){ $.require('acfun').clearLocal('his'); refreshPage(false); return 'toast://已清空历史'; }) : 'hiker://empty'));
    if(his.length){
      for(var j = 0; j < Math.min(his.length, 10); j++){
        var h = his[j];
        var hp = h.type === 'comic' ? 'acfunComic' : (h.type === 'fiction' ? 'acfunFiction' : 'acfunVideo');
        d.push({
          title: clean(h.title),
          desc: (h.type === 'comic' ? '漫画' : (h.type === 'fiction' ? '小说/有声' : '视频')) + (h.sub ? (' · ' + h.sub) : ''),
          img: h.cover ? coverUrl(h.cover) : localIcon('logo'),
          col_type: 'movie_1_left_pic',
          url: 'hiker://page/' + hp + '?rule=&simple=true&id=' + encodeURIComponent(String(h.id))
        });
      }
    }

    d.push(sec('设置与线路', 'V' + VERSION));
    d.push({
      title: '当前视频卡片排版：' + (curCol === 'movie_3' ? '三列紧凑' : '双列大卡'),
      desc: '点击切换双列 / 三列',
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(c){
        setItem('acfun_card_col_v2', c === 'movie_2' ? 'movie_3' : 'movie_2');
        refreshPage(false);
        return 'toast://已切换卡片排版';
      }, curCol)
    });
    d.push({
      title: '当前线路：' + host,
      desc: '点击重新探测 CloudFront 官方线路并刷新游客会话',
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(){
        $.require('acfun').clearLocal('session');
        refreshPage(false);
        return 'toast://已重置线路与会话';
      })
    });
    d.push({
      title: '本地安装与更新管理',
      desc: 'ACFun 本地核心：' + CORE_PATH,
      col_type: 'text_1',
      url: 'hiker://page/ruleRepoUpdate?rule=&simple=true'
    });
  }

  /* ==================== SUBPAGE: VIDEO DETAIL ==================== */
  function videoDetail(){
    var d = [], pg = curPage();
    var vid = qp('id', '');
    if(!vid){
      setPageTitle('视频详情');
      setResult([{ title: '缺少视频ID', col_type: 'long_text', url: 'hiker://empty' }]);
      return;
    }
    if(pg === 1){
      var info = callApi('video/getVideoById', 'GET', { videoId: vid });
      var title = clean((info && info.title) || qp('title', '') || ('视频 #' + vid));
      setPageTitle(title);
      var rawCov = (info && Array.isArray(info.coverImg) && info.coverImg[0]) || (info && info.coverImg) || qp('cover', '');
      var dur = fmtDuration(info && info.playTime);
      if(info) pushHistory({ id: vid, type: 'video', title: title, cover: absImg(rawCov), sub: dur });

      d.push({
        title: '‘‘’’<b>' + title + '</b>',
        desc: [dur ? ('时长 ' + dur) : '', info ? (compactNum(info.fakeWatchNum) + '观看') : '', info ? (compactNum(info.fakeLikes) + '点赞') : '', info ? (compactNum(info.commentNum) + '评论') : ''].filter(Boolean).join(' · '),
        img: coverUrl(rawCov),
        col_type: 'movie_1_vertical_pic_blur',
        url: lazyPlayVideo(vid)
      });

      d.push({
        title: '‘‘’’<b><font color="' + BRAND + '">▶ 立即播放（极速 HLS）</font></b>',
        desc: '自动获取 v2/m3u8 签名播放列表',
        col_type: 'text_center_1',
        url: lazyPlayVideo(vid)
      });

      var faved = isFav(vid, 'video');
      d.push(pill(faved ? '★ 已收藏' : '☆ 收藏视频', faved, $('#noLoading#').lazyRule(function(p){
        var now = $.require('acfun').toggleFav(p);
        refreshPage(false);
        return 'toast://' + (now ? '已加入收藏' : '已取消收藏');
      }, { id: vid, type: 'video', title: title, cover: absImg(rawCov), sub: dur }), 'flex_button'));

      var tags = (info && info.tagTitles) || [];
      for(var t = 0; t < tags.length; t++){
        var tg = clean(tags[t]);
        if(!tg) continue;
        d.push(pill('#' + tg, false, 'hiker://page/acfunSearch?rule=&simple=true&kw=' + encodeURIComponent(tg), 'flex_button'));
      }
      d.push({ col_type: 'blank_block' });

      // Guess You Like
      var gl = callApi('video/guessLike', 'GET', { videoId: vid });
      var gList = (gl && gl.data) || (Array.isArray(gl) ? gl : []);
      if(gList.length){
        d.push(sec('相关推荐', gList.length + ' 部'));
        for(var g = 0; g < Math.min(gList.length, 8); g++){
          var vc = videoCard(gList[g], 'movie_2', gl && gl.domain);
          if(vc) d.push(vc);
        }
      }
      d.push(sec('精彩评论', '下拉翻页'));
    }

    // Comments (paginated)
    var cm = callApi('video/commentList', 'GET', { videoId: vid, page: pg, pageSize: 20 });
    var comments = (cm && cm.data) || [];
    for(var c = 0; c < comments.length; c++){
      var it = comments[c];
      d.push({
        title: clean(it.nickName || '匿名用户') + '  ‘‘’’<font color="' + SUB_CLR + '"><small>' + fmtDate(it.createdAt) + '</small></font>',
        desc: clean(it.content || ''),
        img: it.logo ? coverUrl(it.logo, cm && cm.domain) : localIcon('mine'),
        col_type: 'avatar',
        url: 'hiker://empty'
      });
    }
    if(pg === 1 && !comments.length){
      d.push({ title: '暂无评论', col_type: 'text_center_1', url: 'hiker://empty', extra: { lineVisible: false } });
    }
    setResult(d);
  }

  /* ==================== SUBPAGE: STATION MORE ==================== */
  function stationMore(){
    var d = [], pg = curPage();
    var kind = qp('kind', 'video');
    var sid = qp('id', '');
    var name = clean(qp('name', '专题更多'));
    setPageTitle(name);
    if(kind === 'comic'){
      var cr = callApi('comics/station/getStationComicsMore', 'GET', { stationId: Number(sid), page: pg, pageSize: 21 });
      var cl = (cr && cr.data) || (Array.isArray(cr) ? cr : []);
      for(var i = 0; i < cl.length; i++){
        var cc = comicCard(cl[i], cr && cr.domain);
        if(cc) d.push(cc);
      }
    }else{
      var vr = callApi('station/getStationMore', 'GET', { stationId: Number(sid), page: pg, pageSize: 20 });
      var vl = (vr && vr.data) || (Array.isArray(vr) ? vr : []);
      for(var j = 0; j < vl.length; j++){
        var vc = videoCard(vl[j], null, vr && vr.domain);
        if(vc) d.push(vc);
      }
    }
    setResult(d);
  }

  /* ==================== SUBPAGE: COMIC DETAIL & READER ==================== */
  function openComicChapter(chapterId){
    var ch = callApi('comics/base/chapterInfo', 'GET', { chapterId: Number(chapterId) });
    var imgs = (ch && ch.imgList) || [];
    if(!imgs.length) return 'toast://该章节暂无图片';
    var dom = ch && ch.domain;
    var urls = [];
    for(var i = 0; i < imgs.length; i++){
      var u = coverUrl(imgs[i], dom);
      if(u) urls.push(u);
    }
    return 'pics://' + urls.join('&&');
  }

  function comicDetail(){
    var d = [], pg = curPage();
    var cid = qp('id', '');
    if(!cid){ setResult([{ title: '缺少漫画ID', col_type: 'long_text', url: 'hiker://empty' }]); return; }
    if(pg === 1){
      var info = callApi('comics/base/info', 'GET', { comicsId: Number(cid) });
      var title = clean((info && info.comicsTitle) || qp('title', '') || ('漫画 #' + cid));
      setPageTitle(title);
      var rawCov = (info && (info.coverImg || info.backImg)) || '';
      var dom = info && info.domain;
      if(info) pushHistory({ id: cid, type: 'comic', title: title, cover: absImg(rawCov, dom), sub: info.isEnd ? '完结' : '连载' });

      var chapters = (info && info.chapterList) || [];
      var firstChId = chapters.length ? chapters[0].chapterId : '';
      d.push({
        title: '‘‘’’<b>' + title + '</b>',
        desc: [(info && info.isEnd) ? '已完结' : '连载中', chapters.length + '话', info ? (compactNum(info.fakeWatchTimes) + '阅') : '', clean(info && info.info || '')].filter(Boolean).join(' · '),
        img: coverUrl(rawCov, dom),
        col_type: 'movie_1_vertical_pic_blur',
        url: firstChId ? $('#noLoading#').lazyRule(function(id){ return $.require('acfun').openComicChapter(id); }, String(firstChId)) : 'hiker://empty'
      });

      var faved = isFav(cid, 'comic');
      d.push(pill(faved ? '★ 已收藏漫画' : '☆ 收藏漫画', faved, $('#noLoading#').lazyRule(function(p){
        var now = $.require('acfun').toggleFav(p);
        refreshPage(false);
        return 'toast://' + (now ? '已收藏漫画' : '已取消收藏');
      }, { id: cid, type: 'comic', title: title, cover: absImg(rawCov, dom), sub: chapters.length + '话' }), 'flex_button'));

      var tags = (info && info.tagList) || [];
      for(var t = 0; t < tags.length; t++){
        var tg = clean(tags[t].title || tags[t]);
        if(tg) d.push(pill('#' + tg, false, 'hiker://page/acfunSearch?rule=&simple=true&kw=' + encodeURIComponent(tg), 'flex_button'));
      }

      d.push(sec('章节目录', '共 ' + chapters.length + ' 话 · 点击全屏连看'));
      for(var i = 0; i < chapters.length; i++){
        var ch = chapters[i];
        d.push({
          title: clean(ch.chapterTitle || ('第' + (i + 1) + '话')),
          col_type: 'text_3',
          url: $('#noLoading#').lazyRule(function(id){ return $.require('acfun').openComicChapter(id); }, String(ch.chapterId))
        });
      }
      d.push(sec('漫画评论', '下拉翻页'));
    }

    var cm = callApi('comics/comment/commentList', 'GET', { comicsId: Number(cid), page: pg, pageSize: 20 });
    var comments = (cm && cm.data) || [];
    for(var c = 0; c < comments.length; c++){
      var it = comments[c];
      d.push({
        title: clean(it.nickName || '书友') + '  ‘‘’’<font color="' + SUB_CLR + '"><small>' + fmtDate(it.createdAt) + '</small></font>',
        desc: clean(it.content || ''),
        img: it.logo ? coverUrl(it.logo, cm && cm.domain) : localIcon('mine'),
        col_type: 'avatar',
        url: 'hiker://empty'
      });
    }
    setResult(d);
  }

  /* ==================== SUBPAGE: FICTION / AUDIO DETAIL & READER ==================== */
  function playAudioChapter(fid, chId){
    var ch = callApi('fiction/base/chapterInfo', 'GET', { fictionId: Number(fid), chapterId: Number(chId) });
    var url = ch && (ch.playPath || '');
    if(!url && ch && ch.fictionUrl){
      url = absImg(ch.fictionUrl, ch.domain);
    }
    if(!url) return 'toast://未获取到音频地址';
    // Try fetching player referer if server requires it
    var ref = '';
    try{
      var rr = callApi('m3u8/player/referer', 'GET', {});
      if(typeof rr === 'string' && /^https?:\/\//i.test(rr)) ref = rr;
      else if(rr && rr.referer) ref = String(rr.referer);
      else if(rr && rr.data && typeof rr.data === 'string') ref = rr.data;
    }catch(e){}
    if(ref){
      return url + ';{Referer@' + ref + '&&User-Agent@' + UA + '}#isMusic=true#';
    }
    return url + ';{User-Agent@' + UA + '}#isMusic=true#';
  }

  function fictionDetail(){
    var d = [], pg = curPage();
    var fid = qp('id', '');
    var ft = qp('ft', '1');
    if(!fid){ setResult([{ title: '缺少作品ID', col_type: 'long_text', url: 'hiker://empty' }]); return; }
    if(pg === 1){
      var info = callApi('fiction/base/info', 'GET', { fictionId: Number(fid) });
      var isAudio = Number((info && info.fictionType) || ft) === 2;
      var title = clean((info && info.fictionTitle) || qp('title', '') || ('作品 #' + fid));
      setPageTitle(title);
      var rawCov = (info && (info.coverImg || info.backImg)) || '';
      var dom = info && info.domain;
      if(info) pushHistory({ id: fid, type: 'fiction', title: title, cover: absImg(rawCov, dom), sub: isAudio ? '有声' : '小说' });

      d.push({
        title: '‘‘’’<b>' + title + '</b>',
        desc: [(isAudio ? '🎧 有声读物' : '📖 精品小说'), info ? (compactNum(info.fakeWatchTimes) + '阅') : '', clean(info && info.info || '')].filter(Boolean).join(' · '),
        img: coverUrl(rawCov, dom),
        col_type: 'movie_1_vertical_pic_blur',
        url: 'hiker://empty'
      });

      var faved = isFav(fid, 'fiction');
      d.push(pill(faved ? '★ 已收藏' : '☆ 收藏', faved, $('#noLoading#').lazyRule(function(p){
        var now = $.require('acfun').toggleFav(p);
        refreshPage(false);
        return 'toast://' + (now ? '已加入收藏' : '已取消收藏');
      }, { id: fid, type: 'fiction', title: title, cover: absImg(rawCov, dom), sub: isAudio ? '有声' : '小说' }), 'flex_button'));

      var chapters = (info && info.chapters) || [];
      d.push(sec(isAudio ? '音频选集' : '小说章节', '共 ' + chapters.length + ' 集'));
      for(var i = 0; i < chapters.length; i++){
        var ch = chapters[i];
        var chTitle = clean(ch.chapterTitle || ('第' + (i + 1) + '章'));
        if(isAudio){
          d.push({
            title: '🎧 ' + chTitle,
            col_type: 'text_2',
            url: $('#noLoading#').lazyRule(function(p){ return $.require('acfun').playAudioChapter(p.f, p.c); }, { f: fid, c: ch.chapterId })
          });
        }else{
          d.push({
            title: chTitle,
            col_type: 'text_2',
            url: 'hiker://page/acfunReader?rule=&simple=true&fid=' + encodeURIComponent(String(fid)) + '&cid=' + encodeURIComponent(String(ch.chapterId)) + '&title=' + encodeURIComponent(chTitle)
          });
        }
      }
      d.push(sec('评论', '下拉翻页'));
    }

    var cm = callApi('fiction/commentList', 'GET', { fictionId: Number(fid), page: pg, pageSize: 20 });
    var comments = (cm && cm.data) || [];
    for(var c = 0; c < comments.length; c++){
      var it = comments[c];
      d.push({
        title: clean(it.nickName || '读者') + '  ‘‘’’<font color="' + SUB_CLR + '"><small>' + fmtDate(it.createdAt) + '</small></font>',
        desc: clean(it.content || ''),
        img: it.logo ? coverUrl(it.logo, cm && cm.domain) : localIcon('mine'),
        col_type: 'avatar',
        url: 'hiker://empty'
      });
    }
    setResult(d);
  }

  function novelReader(){
    var fid = qp('fid', ''), cid = qp('cid', ''), title = clean(qp('title', '小说阅读'));
    setPageTitle(title);
    var d = [];
    var ch = callApi('fiction/base/chapterInfo', 'GET', { fictionId: Number(fid), chapterId: Number(cid) });
    var playPath = ch && ch.playPath;
    if(!playPath){
      d.push({ title: '未能获取章节正文地址', col_type: 'long_text', url: 'hiker://empty' });
      setResult(d); return;
    }
    var txt = fetchNovelText(playPath);
    if(!txt){
      d.push({ title: '正文下载失败，请返回重试', col_type: 'long_text', url: 'hiker://empty' });
      setResult(d); return;
    }
    d.push({ title: '‘‘’’<b><font color="' + BRAND + '">' + title + '</font></b>', col_type: 'text_center_1', url: 'hiker://empty', extra: { lineVisible: false } });
    // Split into clean readable chunks (~1800 chars each) so HikerView long_text renders smoothly
    var paras = txt.replace(/\r\n/g, '\n').split(/\n+/);
    var chunk = '';
    for(var i = 0; i < paras.length; i++){
      var line = paras[i].trim();
      if(!line) continue;
      if(chunk.length + line.length > 1600){
        d.push({ title: chunk, col_type: 'rich_text', url: 'hiker://empty' });
        chunk = '　　' + line;
      }else{
        chunk += (chunk ? '<br><br>' : '') + '　　' + line;
      }
    }
    if(chunk) d.push({ title: chunk, col_type: 'rich_text', url: 'hiker://empty' });
    setResult(d);
  }

  /* ==================== SUBPAGE: COMMUNITY DETAIL ==================== */
  function communityDetail(){
    var d = [], pg = curPage();
    var did = qp('id', '');
    if(!did){ setResult([{ title: '缺少动态ID', col_type: 'long_text', url: 'hiker://empty' }]); return; }
    if(pg === 1){
      var rawInfo = callApi('community/dynamic/dynamicInfo', 'GET', { dynamicId: Number(did) });
      var dom = (rawInfo && rawInfo.domain) || '';
      var post = (rawInfo && rawInfo.data && typeof rawInfo.data === 'object') ? rawInfo.data : (rawInfo || {});
      var nick = clean(post.nickName || qp('nick', '') || (post.userId ? ('UP#' + post.userId) : '社区用户'));
      var content = clean(post.content || post.contentText || post.title || qp('content', ''));
      var likes = post.fakeLikes != null ? post.fakeLikes : qp('likes', '0');
      var dateStr = fmtDate(post.checkAt || post.createdAt || '') || qp('date', '');
      var title = clean(post.title || content || qp('title', '社区动态'));
      setPageTitle(title.slice(0, 24));
      var logoRaw = post.logo || qp('logo', '');
      d.push({
        title: nick,
        desc: [dateStr, compactNum(likes) + '赞'].filter(Boolean).join(' · '),
        img: logoRaw ? coverUrl(logoRaw, dom) : localIcon('mine'),
        col_type: 'avatar',
        url: 'hiker://empty'
      });
      if(content){
        d.push({ title: content, col_type: 'long_text', url: 'hiker://empty' });
      }
      var imgs = Array.isArray(post.dynamicImg) ? post.dynamicImg : (Array.isArray(post.images) ? post.images : []);
      if(!imgs.length){
        try{
          var fbImgs = JSON.parse(qp('imgs', '[]') || '[]');
          if(Array.isArray(fbImgs)) imgs = fbImgs;
        }catch(e){}
      }
      if(imgs.length){
        var picUrls = imgs.map(function(x){ return coverUrl(x, dom); });
        d.push(sec('动态配图 (' + imgs.length + '张)', '全屏连看 ›', 'pics://' + picUrls.join('&&')));
        for(var i = 0; i < picUrls.length; i++){
          d.push({ img: picUrls[i], col_type: 'pic_1_full', url: 'pics://' + picUrls.join('&&') });
        }
      }
      if(post.video && post.video.videoId){
        d.push({
          title: '‘‘’’<b><font color="' + BRAND + '">▶ 播放附带视频</font></b>',
          col_type: 'text_center_1',
          url: lazyPlayVideo(post.video.videoId)
        });
      }
      d.push(sec('动态评论', '下拉翻页'));
    }

    var cm = callApi('community/dynamic/commentList', 'GET', { dynamicId: Number(did), page: pg, pageSize: 20 });
    var comments = (cm && cm.data) || [];
    for(var c = 0; c < comments.length; c++){
      var it = comments[c];
      d.push({
        title: clean(it.nickName || '用户') + '  ‘‘’’<font color="' + SUB_CLR + '"><small>' + fmtDate(it.createdAt) + '</small></font>',
        desc: clean(it.content || ''),
        img: it.logo ? coverUrl(it.logo, cm && cm.domain) : localIcon('mine'),
        col_type: 'avatar',
        url: 'hiker://empty'
      });
    }
    if(pg === 1 && !comments.length){
      d.push({ title: '暂无评论', col_type: 'text_center_1', url: 'hiker://empty', extra: { lineVisible: false } });
    }
    setResult(d);
  }

  /* ==================== SUBPAGE: FULL-SITE SEARCH ==================== */
  function search(){
    var d = [], pg = curPage();
    var q = clean(qp('kw', '') || getMyVar('ac_sea_kw', ''));
    if(q) putMyVar('ac_sea_kw', q);
    var st = getMyVar('ac_sea_type', '1') || '1';
    setPageTitle(q ? ('搜索 · ' + q) : 'ACFun · 搜索');

    if(pg === 1){
      d.push(searchBox(false));
      var types = [
        { v: '1', t: '视频' },
        { v: '2', t: '漫画' },
        { v: '4', t: '小说/有声' },
        { v: '5', t: '短视频' },
        { v: '3', t: '社区' }
      ];
      for(var i = 0; i < types.length; i++){
        d.push(pill(types[i].t, st === types[i].v, $('#noLoading#').lazyRule(function(v){
          putMyVar('ac_sea_type', v); refreshPage(false); return 'hiker://empty';
        }, types[i].v)));
      }
      d.push({ col_type: 'blank_block' });
    }

    if(!q){
      if(pg === 1){
        var hs = readList(KEY_SEA);
        if(hs.length){
          d.push(sec('最近搜索', '清空', $('#noLoading#').lazyRule(function(){ $.require('acfun').clearLocal('sea'); refreshPage(false); return 'toast://已清空'; })));
          for(var h = 0; h < hs.length; h++){
            d.push(pill(hs[h], false, $('#noLoading#').lazyRule(function(w){ putMyVar('ac_sea_kw', w); refreshPage(false); return 'hiker://empty'; }, hs[h]), 'flex_button'));
          }
        }
        var hotRes = callApi('search/hot/list', 'GET', {});
        var hots = (hotRes && hotRes.data && hotRes.data.videoHotWordRes) || [];
        if(hots.length){
          d.push(sec('全站热搜', '点击直达'));
          for(var k = 0; k < Math.min(hots.length, 20); k++){
            var hw = clean(hots[k].hotTitle || '');
            if(hw) d.push(pill(hw, false, $('#noLoading#').lazyRule(function(w){ putMyVar('ac_sea_kw', w); refreshPage(false); return 'hiker://empty'; }, hw), 'flex_button'));
          }
        }
      }
      setResult(d); return;
    }

    if(pg === 1) saveSearch(q);
    var res = callApi('search/keyWordV2', 'GET', { searchWord: q, searchType: Number(st), page: pg, pageSize: 20 });
    var dom = res && res.domain;
    var acdn = res && res.authImageCdn;
    var count = 0;
    if(st === '2'){
      var cl = (res && res.comicsList) || [];
      count = cl.length;
      for(var a = 0; a < cl.length; a++){ var cc = comicCard(cl[a], dom || acdn); if(cc) d.push(cc); }
    }else if(st === '4'){
      var fl = (res && res.fictionList) || [];
      count = fl.length;
      for(var b = 0; b < fl.length; b++){ var fc = fictionCard(fl[b], dom || acdn); if(fc) d.push(fc); }
    }else if(st === '3'){
      var dl = (res && res.dynamicList) || [];
      count = dl.length;
      for(var c = 0; c < dl.length; c++){ var pc = communityCard(dl[c], dom || acdn); if(pc) d.push(pc); }
    }else{
      var vl = (res && res.videoList) || [];
      count = vl.length;
      for(var e = 0; e < vl.length; e++){ var vc = videoCard(vl[e], null, dom, acdn); if(vc) d.push(vc); }
    }
    if(pg === 1 && count === 0){
      d.push({ title: '未找到「' + q + '」相关结果', desc: '试试切换上方分类标签或缩短关键词', col_type: 'long_text', url: 'hiker://empty' });
    }
    setResult(d);
  }

  return {
    version: VERSION,
    build: BUILD,
    corePath: CORE_PATH,
    localIcon: localIcon,
    md5Hex: md5Hex,
    aesDecrypt: aesDecrypt,
    normalizeHost: normalizeHost,
    loadHosts: loadHosts,
    absImg: absImg,
    coverUrl: coverUrl,
    safeDecode: safeDecode,
    decodeNovelBytes: decodeNovelBytes,
    resolveVideoPlay: resolveVideoPlay,
    openComicChapter: openComicChapter,
    playAudioChapter: playAudioChapter,
    home: home,
    videoDetail: videoDetail,
    stationMore: stationMore,
    comicDetail: comicDetail,
    fictionDetail: fictionDetail,
    novelReader: novelReader,
    communityDetail: communityDetail,
    search: search,
    toggleFav: toggleFav,
    saveSearch: saveSearch,
    clearLocal: clearLocal
  };
})();
return AcFunV2;

})()
