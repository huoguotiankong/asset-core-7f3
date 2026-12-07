(function(){

/* Tiankong 91短视频 V1.0.0-test.1 (Build 10001) — https://cn1.91short.com/ AES-ECB Cover + HLS Key Absolutizer + Neon Rose UI */
var Short91V1 = (function(){
  var VERSION = "1.0.0-test.5";
  var BUILD = 10005;
  var DIR = "hiker://files/tiankong/91短视频";
  var CORE_PATH = "hiker://files/tiankong/91短视频/main.js";
  var UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
  var ICON_B64 = {"logo":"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","short":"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","film":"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","actor":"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","search":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAH3ElEQVR42u2dW28TRxTHETs2XyBSePJ3oHlDSt/hM+CP4Bc/0Qf3qTw0lBbc0pZcMCSEhktjlzYCtYpa1ITYkPXCOipxLgLicE/URFEvVOlOdZa1mxjP+szu7Kxjz5GOhBIRJ7//eubMOWd89u1TpkyZMmXKBFoka8YiWTMeyZrpSNacjIyby5FxcysyblqRcZNGvq3z6w92+7U6v1rnV3b42P3d/k2dX67z0Z1u0MilOh8xLDJibJERY5kMG5Nk2EiTYSNOho1YS0OP5syuaM5MRrJmPpI1ac3H67y14VNS9eE6v2h7nlw0kuRisauFwJdi0ZyZjuZMaxf49oPveJGSC0WLXCimyYViLGz4KQAfzdWBb2/4O90imWJKPvjvSj3RXCkP4DsYPiWZmudJptgjC348mitZCn6dny9a5HwxHjT8ZDRXogr+O/B3elLBDw8+JUO2J4NYdhR8HHxKhnRKBvW4yA1Xrfl88MEtMqj3iAg1VbTDD7/qeRFxvoLvDT4lA7an/JxwLQXfF3xwiwzoMS+5nbSC7xv+W+/X014Sa5aCLwQ+uEX69S4eAZIKvjD4VcefDdo8pRwGfErOISMip5ii4IuFT8m5WfAYRoB42PCP/rxMT8y9oBNPN2l582+6+c82/deitsO/4WsTq5v0ROkFPTq5tFfgg8cxAqTDgP/+T4t0aGndBsxr8H8GF9do762FVoZPydezaYwAkzLhA3h40kXZRGWT9t5caEX44JPNBXhbQJcC/8z8KxqUnf7tVavBB1/GCLAVNPz3bpWpvv4nDdr0tT/ooRsPWwU++BZGgEBbR47+suxpnfdq8FpHflxsBfiUfDVrYQQIFD5EMhjLrWzQxN0KPXyzTA9eK9EDo4btB6+W7K8lChWafbKB+lnwmrYI4cK3vbkAAS47zZ58+P6H95/Tg9fn0HF+95USTRnPUD/7UO5hqPD5BRC44TZb8zNL6w54b4es7rESzSyuN90TwoSvfckjgMRoJ3F3VdgJN5FfcY+O5l6GBh8vgOA4382OTT0Wnl44dvuR62v2/lAOBT5OAMEnXLdDlsgnvz7UTMyw3wkTKxuhwOcXQEB6wW3NDzqxlllYY78Lvi9Lh6+d5RFAQGINcjusiMTPhos94XZfNpnR0WD5tXT42tl7SAEEZTVZfzyEmrJSyin9GfMhkA0fJ4DAlDLLeOJ8v1lNeBew7MjNRanw+QXwUUyBfD7rhCu7mJJ9/HvD3+Uj47lU+NoXPAL4rGSxoh9IL8iuZCXuNI6IJp5sSIWPF0BAGRGqVo0M8jiyy4iHb8w3/F3KG39JhY8TQFANl7UBQ2JNdg23+9ID9kYsET6/AD4K6Kys54FR+QX06JDOzJLKhK99ziOAz+4FVwEkF9DRAgQMHy+AgNYR5hJ0tSS9e4G5BL3ZlgofJ4Cgvh23TVh268jhnMsmLBE+nwA+m6agb6dhGFqoSG8dSUy7hKES4WtprAACOtagaaqRQRlRdt9O9hHjIKY/lwofJ4CgdkHoWGMZlBFlwe8eecBORUwsSIXPL4DPXk3WRgw1XFlNU6l7T9kbsGT4fAIIaJSFdkHWAQhquEHDh6cfQDdMRz98LR2+duYuUgBBXcrQq8ksyCyuB96xlpl3Kcjk5qXDxwkguEUcejWZJcn8SmDwPzZesEuSEAiEAJ9fAAH9+dAo61qUv/1IOPyxJff2lN7sfCjw+QQQeDkCGmVd21JmVqQ8+XZbivkyNPjaaawAAdxMgaYo18ashTW7euVnw3Vb86v2QX41NPg4AQK6FgRdypj2Qajh1oRAxvkQarKiHaYIIcDnF0DwnSxokMU250IZESpZUEyBZBpkNKNObh9yO5BeYJ1wUSLMrEqHr33GI0BAF+JABJnt6W52fGZVKny8AAHfRoQu5WZ7gnQRJMDHCSDxKig0ygZ2Rcl8aa/1KBHurEqBzymAnNYRaJSFXk1hl/SebOyK8/EiVAKHr32KFkD+JWjo1YR2QU/XVN9s27kdVnoBNly0CAHCRwoQ/g106FiDpil4mqFqteui9ptt+2vwPcjnY1PKx3lFCAA+ToC9d/0fndVEizBdCQQ+vwBtBL8mwh1OEQTC104VOARoQ/jVUBOWGbQIAuHjBWhj+FXnFkEAfJwAbz8/v63hV6MctAhTFSHwtVOF5he1neEFbQ+/JsI0pwje4VPtk8IWRoDlToFfjXKwIvSMzvmBD978wzqcsR0dA59HBPtd4B0++CRGgHSnwa9GOc1EsAXwDh88jREg3onwayJMVdyXIO/wqXayEMcIEOtU+NUop5EIx3+t+IUPjvsEXWdaUEfCrzo87SAEuIAnHxz/Qd7OqKaOhe8z1GwEHzzJIUCxyxnVpOCLgW9pJwt8s8ecOVkKvn/44Hwf3u0IEHPmZCn4/uBbWl/B28A3GFKm4PuCT7W+gr9Bb86QMgXfG3x/I0wcAXqcIWUKPh98a39fQcx0PZgQp+Bzwaf7+wpip+rBhDgFHw0/mGl6MCFOwQ8Jfk2EQT3uDClT8N9d84Md5rlDhB4YUqbg/x/tCNtwuYQY0FPOnKxOPmTJH+hcJ0IM5mQ5o5o6KbeT9nzCDUSIfr0LRjXBtKA2hp+HrCZ3Yk26GOdmYzCwBmamwNgOmBwBwwvg8/P3AHwLuheggA41XCgjQiULXUxRpkyZMmXKkPYf2zdJJPwgJ54AAAAASUVORK5CYII=","mine":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAGhUlEQVR42u2dy28bVRjF+0dk7U2S5tEmduLYzruesftKE3tcJ3Hb1AViiwWlSFhiGYREWfBYUKtNVWilLGgXsEUE0QakIMClUZUKscw/QJqy8Dpz0TceJ1ELzB3PuePx5H7SWVv6nXvH932OHJElS5YsWbKApaYLASVdyCvpQllJL64pqcUtJbVYjacW9XjqDRaf2deJmddrmq5pcvq1ms7VdYVNkKYOKs/GSWfruszGSGfqWjA0erquS3saOUW6uKfhk6QLB6XHkheqsWRuK5bMrcWSuXIskctHE/MBb0PXCm2qViip6UJFSRdYTYtMSdUUN+R5+CyWJOX2lcixaGK+rkpUnS9F1Lk2D4EvBlStUFa1gq7ugfclfBZV51lEnSPpEXWuHFHnAs2Gv2SA1wrsEMHflzKrDymzS66DT2jFsKoVKwb4wwufDe2rMhTPht2Cn1e1oi7hH1A8S9LD8WxeNPySqhWZhP8KfBau68T5koTfPPh1lUR8diR8PvhssKY88g9XfvPtwWeDkxl9cDITRgw15WjHPnxDA5OZCmKcL+E3Br+mCW3JyQxXl/AdwSfpAxNaoJG1nbKE7xi+odCEVm5kYU2X8CHwWWg8rYfG0212DChJ+DD4dfHPDXy+pNwM+KQKL/yAhA+Hz4LjKRYcS1n/GZs7WRI+Hj4pz2NAWcIXAp9U5jDA2MMVCv9i8T12Z+Vr9vvTP9jznb/Z7u4uc7voN7efv2CVjWfs1t0HLJu/Jho+6x+bWbM2oLaBLgQ+gf/hp1+YV2v10To7n78mCj7rH53Z4jGgKgL+xzfuNaWlN9Izrn96WwR8UtXSABFHR+6sfMNarW5+eR8Nn6RzGIBv+a1aH36yjITP+kenmbUB4G9+K3x2/u9zpC1chcHvs2MAYrTj5T9c3vru4ToMft8IpwGooaZfSrv0FgQ+lwGoSRaN8/1SN7/4CgKf3wDADJcmWX6p355sQuD3jZzjMAC0vEAzXL8UzZgR8I8PcxqAWNtp5dHPv42GEPC5DEAtrLlRG5t/GnKjEPD5DQCsarpRb777gSE3CgH/+PAUhwGgJWU3Wn9YmTPkRi9AwD8W4zbA+Xq+6KrDr8stA5zA5zQAs5kismiO8bIBoucdCPhcBqB2stxs/W70AgT8Y7GzHAaAthHdbP1u9AIEfJsGONvDdbv1i+4FCPi9UW4DnG+gixp2WhkgaliKgM9pAOb0gshhp5VEDEsR8HujZ6wNQB0daUbrF9kLEPD5DACd22lW6xfVCxDweyPcBjg/NNWs1i+qFyDg9/AZgDmx1szWL6IXIOD3RE5bG4A6LujWsNOtYSkCPp8BoLOaoiddvEJNzhDwe4a4DXB+UNYLrR/ZCxDwu/kMwJxS9kLrR/YCBHxuAxBHxL3S+lG9AAG/e+iUtQGo8/luDztFD0sR8G0Y4PxyRDOGnSKHpQj43WEuAzA3U7zU+hG9AAG/y44BTq8F+a0Q8LvCJ/kMQNzJ8qMBTuFzGYC6EOe3g1kI+F2DXAZgbiNu77zwjQF/be9A4NsywOlV0Mcbz3xjwK+Pn0LgHx1M8hmAuIe7fO+Bbwz4fHkFAp/LANQl6OyVd3xjwNRsEQL/6ACXAbgb6KuPfm55+N9+/yMMvm0DnF7/p17Q6pf0prJFGPzOgQS/Aai3F65/drtlDXj/oxtQ+LwG6OiHL27dvd+Sf7xo+J0DCeuL2mZ4AfzVEbr+3ypPFYho+YZCiSqHAUZyhJAnXzKX32arD9c9/YeL/uYfgM86Q+oWjwFrot/bySxcNa5+Vp5sGhfgmvVcDc1waZJFnxvkUPM/4LOOkLrGY0DZo48dwY6IoxbWbMInWT/YZAbWSPh4+KwjqFo/WUZpQRK+EPisI6jwvaBrpgVJ+Fj4/A95m1FNEj4OPon/4VbKyTKjmiR8DHy9PajYyx4zc7IkfOfwWXtQsfd4t2lAwMzJkvCdwafW31jgG4WUSfiO4JOcBb2ZIWUSfmPwnUWYGAbEs2EzpEzCtwdfb+9XMOl6lBAn4duCz9r7FWyqHoWTSfjc8MWk6ZEJEn6T4NeLEuLMkDIJ/9Vvvtgwzz0TJjNhCimT8PdHO7A/XDtFIWVmTtZhnmS5H+j8kgkByskyo5oO09pOueEZroiinCyKaqK0ID8vKdOqpu2FNbeL0oIosIYyUyi2g5IjKLyA3s9vAfg6nV6gDXTaw6VtRNrJ6vBSa5clS5YsWb6ofwClanW3nLGRjAAAAABJRU5ErkJggg=="};

  var DEFAULT_HOST = 'https://cn1.91short.com';
  var KEY_HOST = 's91_v1_host';
  var KEY_FAV = 's91_favorites_v1';
  var KEY_HIS = 's91_history_v1';
  var KEY_SEA = 's91_search_history_v1';
  var KEY_COL = 's91_card_col_v1';

  var BRAND = '#FF2E63';
  var SUB_CLR = '#64748B';

  var SHORT_CATS = [
    { path: '/', name: '最新' },
    { path: '/short/home_category_list/hd', name: '国产高清' },
    { path: '/short/label_related_list/Ug_pu_kskqY%3D', name: '美女正妹' },
    { path: '/short/label_related_list/otDa4t6lDDQ%3D', name: '91大神' },
    { path: '/short/label_related_list/1Bd0Zzp8D_E%3D', name: '国产AV' },
    { path: '/short/label_related_list/3QW8lOdBcls%3D', name: '门事件' },
    { path: '/short/label_related_list/F16wCJ3LmWY%3D', name: '大象传媒' },
    { path: '/short/label_related_list/-0S1LwkskU4%3D', name: '情趣综艺' }
  ];

  var FILM_CATS = [
    { path: '/film', name: '最新电影' },
    { path: '/film/home_category_list/chinese_subtitle', name: '中文字幕' },
    { path: '/film/home_category_list/coded', name: '无码专区' },
    { path: '/film/home_list/jOSxa-4E27U%3D', name: '成人动漫' },
    { path: '/film/home_list/uZg0vDL8P8A%3D', name: '经典三级' },
    { path: '/film/home_list/LblejiEnM6s%3D', name: '欧美性爱' },
    { path: '/film/home_list/vJq_GzRiesQ%3D', name: 'AV解说' }
  ];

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

  function getHost(){
    var h = String(getItem(KEY_HOST, '') || DEFAULT_HOST).trim().replace(/\/+$/, '');
    return /^https?:\/\//i.test(h) ? h : DEFAULT_HOST;
  }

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

  function curPage(){
    var p = parseInt(String(typeof MY_PAGE === 'undefined' ? '1' : MY_PAGE), 10);
    return (p > 0) ? p : 1;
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

  function absUrl(u){
    u = String(u || '').trim();
    if(!u) return '';
    if(/^https?:\/\//i.test(u)) return u;
    if(u.indexOf('//') === 0) return 'https:' + u;
    return getHost() + '/' + u.replace(/^\/+/, '');
  }

  function fetchHtml(path){
    var u = absUrl(path);
    try{
      return String(fetch(u, {
        headers: { 'User-Agent': UA, 'Referer': getHost() + '/', 'Accept': 'text/html,application/xhtml+xml,*/*' },
        timeout: 9000
      }) || '');
    }catch(e){ return ''; }
  }

  /* Pure Java AES-128-ECB/NoPadding Cover Decryptor ('Jui7X#cdleN^3eZb') — ZERO '&&' */
  function aesEcbImgSuffix(){
    return $().image(function(){
      var bis = null, out = new java.io.ByteArrayOutputStream();
      try{
        bis = input;
        var buf = java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE, 8192), n;
        while((n = Number(bis.read(buf))) > 0) out.write(buf, 0, n);
        var bytes = out.toByteArray();
        var len = bytes.length;
        if(len >= 16){
          var b0 = bytes[0] & 255, b1 = bytes[1] & 255, b2 = bytes[2] & 255, b3 = bytes[3] & 255;
          var isPlain = false;
          if(b0 === 0xFF){ if(b1 === 0xD8) isPlain = true; }
          if(b0 === 0x89){ if(b1 === 0x50){ if(b2 === 0x4E){ if(b3 === 0x47) isPlain = true; } } }
          if(b0 === 0x47){ if(b1 === 0x49){ if(b2 === 0x46) isPlain = true; } }
          if(b0 === 0x52){ if(b1 === 0x49){ if(b2 === 0x46){ if(b3 === 0x46) isPlain = true; } } }
          if(!isPlain){
            var rem = len % 16;
            var useLen = rem === 0 ? len : (len - rem);
            var keyBytes = new java.lang.String('Jui7X#cdleN^3eZb').getBytes('UTF-8');
            var cipher = Packages.javax.crypto.Cipher.getInstance('AES/ECB/NoPadding');
            cipher.init(Packages.javax.crypto.Cipher.DECRYPT_MODE, new Packages.javax.crypto.spec.SecretKeySpec(keyBytes, 'AES'));
            bytes = cipher.doFinal(bytes, 0, useLen);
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

  function coverUrl(raw){
    var u = absUrl(raw);
    if(!u || /loading\.jpg|logo\.png/i.test(u)) return localIcon('logo');
    return u + aesEcbImgSuffix();
  }

  /* Extract m3u8 URL from t2player/p2player + rewrite relative URI="/keys/..." for local cache_play.m3u8 */
  function extractM3u8(html){
    if(!html) return '';
    var m = html.match(/(?:t2player|p2player)\.html\?url=(https?:\/\/[^"'&\s<>]+\.m3u8[^"'&\s<>]*)/i);
    if(m && m[1]) return safeDecode(m[1]);
    var m2 = html.match(/https?:\/\/[^"'\s<>]+\.m3u8[^"'\s<>]*/i);
    return m2 ? m2[0] : '';
  }

  function absolutizeM3u8(txt, m3u8Url){
    var originM = String(m3u8Url || '').match(/^(https?:\/\/[^\/]+)/i);
    var origin = originM ? originM[1] : '';
    var dir = String(m3u8Url || '').replace(/[^\/]+(?:\?.*)?$/, '');
    if(!origin) return txt;
    // Rewrite URI="/keys/..." -> URI="https://host/keys/..."
    txt = txt.replace(/URI=["']\/([^"']+)["']/gi, 'URI="' + origin + '/$1"');
    txt = txt.replace(/URI=["'](?!https?:\/\/)([^"']+)["']/gi, 'URI="' + dir + '$1"');
    // Rewrite relative segment lines
    var lines = txt.replace(/\r\n/g, '\n').split('\n');
    for(var i = 0; i < lines.length; i++){
      var ln = lines[i].trim();
      if(!ln || ln.charAt(0) === '#' || /^https?:\/\//i.test(ln)) continue;
      lines[i] = ln.charAt(0) === '/' ? (origin + ln) : (dir + ln);
    }
    return lines.join('\n');
  }

  function resolvePlay(pagePath){
    var html = fetchHtml(pagePath);
    var m3u8Url = extractM3u8(html);
    if(!m3u8Url) return 'toast://未解析到播放地址，请重试';
    try{
      var raw = String(fetch(m3u8Url, { headers: { 'User-Agent': UA, 'Referer': getHost() + '/' }, timeout: 10000 }) || '');
      if(raw && raw.indexOf('#EXTM3U') >= 0){
        var fixed = absolutizeM3u8(raw, m3u8Url);
        // Rotating slot (0..7) based on path hash so swiping between short videos never overwrites active playlist
        var h = 0, ps = String(pagePath || '');
        for(var i = 0; i < ps.length; i++) h = ((h * 31) + ps.charCodeAt(i)) & 7;
        var localFile = DIR + '/cache_play_' + h + '.m3u8';
        if(typeof writeFile === 'function' && typeof getPath === 'function'){
          writeFile(localFile, fixed);
          var real = String(getPath(localFile) || '');
          if(real) return real + '#isVideo=true#';
        }
        return m3u8Url + '#.m3u8#isVideo=true#';
      }
    }catch(e){}
    return m3u8Url + '#.m3u8#isVideo=true#';
  }

  function lazyPlay(pagePath){
    return $('#noLoading#').lazyRule(function(p){ return $.require('s91').resolvePlay(p); }, String(pagePath || ''));
  }

  /* HTML Parsers */
  function extractNextCursor(html){
    if(!html) return '';
    var m1 = html.match(/name=["']cc["'][^>]*>([^<]+)</i);
    if(m1 && m1[1] && m1[1].trim() !== 'fail') return m1[1].trim().replace(/&amp;/g, '&');
    var m2 = html.match(/let\s+url\s*=\s*["']([^"']+)["']/);
    if(m2 && m2[1]) return m2[1].trim().replace(/&amp;/g, '&');
    return '';
  }

  function parseItems(html){
    var out = [], seen = {};
    if(!html) return out;
    var blocks = html.split(/class=["']module-item(?:\s|["'])/i);
    for(var i = 1; i < blocks.length; i++){
      var b = blocks[i].slice(0, 1800);
      var hrefM = b.match(/href=["'](\/(?:short|film)\/[^"'?#/]+)["']/i);
      if(!hrefM) continue;
      var path = hrefM[1];
      if(seen[path] || /home_actor_list|home_category_list|home_list|label_related_list/i.test(path)) continue;
      var covM = b.match(/data-cover=["']([^"']+)["']/i) || b.match(/data-src=["']([^"']+)["']/i);
      var titleM = b.match(/title=["']([^"']+)["']/i) || b.match(/alt=["']([^"']+)["']/i);
      var capM = b.match(/class=["']module-item-caption["'][^>]*>([\s\S]{0,120}?)<\/div>/i);
      var tag = capM ? clean(capM[1]) : '';
      seen[path] = 1;
      out.push({
        path: path,
        title: clean(titleM ? titleM[1] : path),
        cover: covM ? covM[1] : '',
        badge: tag
      });
    }
    return out;
  }

  function parseActorGroups(html){
    var out = [], seen = {};
    if(!html) return out;
    // Directory entries can be siblings inside one module; do not select only its first link.
    var re = /<a\b([^>]*\bhref\s*=\s*["'](\/actor_detail\/[^"'<>]+)["'][^>]*)>([\s\S]*?)<\/a\s*>/gi;
    var m;
    while((m = re.exec(html)) !== null){
      var path = m[2].replace(/&amp;/g, '&');
      var inner = m[3];
      var covM = inner.match(/\bdata-cover\s*=\s*["']([^"']+)["']/i) || inner.match(/\bdata-src\s*=\s*["']([^"']+)["']/i) || inner.match(/<img\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/i);
      var nameM = inner.match(/class\s*=\s*["'][^"']*\bactor_name\b[^"']*["'][^>]*>([\s\S]*?)<\/(?:div|span|p|h[1-6])>/i);
      var name = clean(nameM ? nameM[1] : inner);
      if(!name) {
        nameM = m[1].match(/\btitle\s*=\s*["']([^"']+)["']/i) || inner.match(/\balt\s*=\s*["']([^"']+)["']/i);
        name = clean(nameM ? nameM[1] : '');
      }
      if(!name || seen[path]) continue;
      seen[path] = 1;
      out.push({ path: path, name: name, avatar: covM ? covM[1].replace(/&amp;/g, '&') : '', movies: [] });
    }
    return out;
  }

  /* Local Storage */
  function readList(key){ try{ var a = JSON.parse(getItem(key, '[]') || '[]'); return Array.isArray(a) ? a : []; }catch(e){ return []; } }
  function writeList(key, arr){ try{ setItem(key, JSON.stringify((arr || []).slice(0, 120))); }catch(e){} }
  function isFav(path){ var a = readList(KEY_FAV); for(var i = 0; i < a.length; i++) if(a[i] && a[i].path === path) return true; return false; }
  function toggleFav(item){
    var a = readList(KEY_FAV), out = [], found = false;
    for(var i = 0; i < a.length; i++){
      if(a[i] && a[i].path === item.path){ found = true; continue; }
      out.push(a[i]);
    }
    if(!found) out.unshift({ path: item.path, title: clean(item.title), cover: item.cover || '', badge: item.badge || '', time: Date.now() });
    writeList(KEY_FAV, out);
    return !found;
  }
  function pushHistory(item){
    var a = readList(KEY_HIS), out = [];
    for(var i = 0; i < a.length; i++) if(a[i] && a[i].path !== item.path) out.push(a[i]);
    out.unshift({ path: item.path, title: clean(item.title), cover: item.cover || '', badge: item.badge || '', time: Date.now() });
    writeList(KEY_HIS, out);
  }
  function saveSearch(kw){
    kw = clean(kw); if(!kw) return;
    var a = readList(KEY_SEA), out = [kw];
    for(var i = 0; i < a.length; i++) if(a[i] && a[i] !== kw) out.push(a[i]);
    writeList(KEY_SEA, out.slice(0, 20));
  }
  function clearLocal(which){
    if(which === 'fav') writeList(KEY_FAV, []);
    else if(which === 'his') writeList(KEY_HIS, []);
    else if(which === 'sea') writeList(KEY_SEA, []);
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
    var kw = fromHome ? '' : getMyVar('s91_sea_kw', '');
    return {
      title: '搜索',
      desc: '搜索 91短视频 / AV电影 / 女优...',
      col_type: 'input',
      url: $.toString(function(isHome){
        var q = String(input || '').trim();
        if(!q) return 'toast://请输入搜索关键词';
        putMyVar('s91_sea_kw', q);
        if(isHome) return 'hiker://page/s91Search?rule=&simple=true&kw=' + encodeURIComponent(q);
        refreshPage(false);
        return 'hiker://empty';
      }, !!fromHome),
      extra: { defaultValue: kw, onChange: '', titleVisible: true }
    };
  }

  function navBar(active){
    var items = [
      { id: 'short',  title: '短视频', icon: 'short' },
      { id: 'film',   title: 'AV电影', icon: 'film' },
      { id: 'actor',  title: '女优',   icon: 'actor' },
      { id: 'search', title: '搜索',   icon: 'search' },
      { id: 'mine',   title: '我的',   icon: 'mine' }
    ];
    var out = [];
    for(var i = 0; i < items.length; i++){
      var it = items[i], on = (it.id === active);
      out.push({
        title: on ? ('‘‘’’<b><font color="' + BRAND + '">' + it.title + '</font></b>') : it.title,
        img: localIcon(it.icon),
        col_type: 'icon_5',
        url: $('#noLoading#').lazyRule(function(t){
          if(t === 'search') return 'hiker://page/s91Search?rule=&simple=true';
          putMyVar('s91_tab', t); refreshPage(false); return 'hiker://empty';
        }, it.id)
      });
    }
    return out;
  }

  function videoCard(v, colType, directShort){
    var isShort = directShort || (v.path && v.path.indexOf('/short/') === 0);
    if(isShort){
      return {
        title: clean(v.title),
        desc: v.badge || '短视频 · 点击直接滑屏播放',
        img: coverUrl(v.cover),
        col_type: colType || getItem(KEY_COL, 'movie_2') || 'movie_2',
        url: lazyPlay(v.path),
        extra: { id: v.path, inheritTitle: false, pageTitle: clean(v.title), cls: 'short_video' }
      };
    }
    return {
      title: clean(v.title),
      desc: v.badge || 'AV电影',
      img: coverUrl(v.cover),
      col_type: colType || getItem(KEY_COL, 'movie_2') || 'movie_2',
      url: 'hiker://page/s91Detail?rule=&simple=true&path=' + encodeURIComponent(v.path),
      extra: { path: v.path, title: clean(v.title), cover: v.cover || '', badge: v.badge || '' }
    };
  }

  /* ==================== HOME ==================== */
  function home(){
    var d = [], pg = curPage();
    var tab = getMyVar('s91_tab', 'short') || 'short';
    setPageTitle('91短视频');
    if(pg === 1){
      d.push(searchBox(true));
      var nav = navBar(tab);
      for(var i = 0; i < nav.length; i++) d.push(nav[i]);
    }

    if(tab === 'short') renderListTab(d, pg, SHORT_CATS, 's91_short_cat', 's91_short_cur');
    else if(tab === 'film') renderListTab(d, pg, FILM_CATS, 's91_film_cat', 's91_film_cur');
    else if(tab === 'actor') renderActors(d, pg);
    else renderMine(d, pg);

    if(pg === 1 && d.length <= 6){
      d.push({
        title: '页面加载为空',
        desc: '当前线路：' + getHost() + ' · 点击重试',
        col_type: 'text_1',
        url: $('#noLoading#').lazyRule(function(){ refreshPage(false); return 'toast://正在刷新...'; })
      });
    }
    setResult(d);
  }

  function renderListTab(d, pg, cats, catKey, curKey){
    var sel = getMyVar(catKey, cats[0].path) || cats[0].path;
    if(pg === 1){
      for(var i = 0; i < cats.length; i++){
        d.push(pill(cats[i].name, sel === cats[i].path, $('#noLoading#').lazyRule(function(p){
          putMyVar(p.ck, p.v); putMyVar(p.nk, ''); refreshPage(false); return 'hiker://empty';
        }, { ck: catKey, nk: curKey, v: cats[i].path })));
      }
      d.push({ col_type: 'blank_block' });
    }
    var reqUrl = (pg === 1) ? sel : getMyVar(curKey, '');
    if(!reqUrl) return;
    var html = fetchHtml(reqUrl);
    var nextCur = extractNextCursor(html);
    putMyVar(curKey, nextCur || '');
    var items = parseItems(html);
    for(var k = 0; k < items.length; k++) d.push(videoCard(items[k]));
  }

  function renderActors(d, pg){
    var reqUrl = (pg === 1) ? '/film/home_actor_list' : getMyVar('s91_actor_cur', '');
    if(!reqUrl) return;
    var html = fetchHtml(reqUrl);
    var next = extractNextCursor(html);
    putMyVar('s91_actor_cur', next && next !== reqUrl ? next : '');
    var groups = parseActorGroups(html);
    if(pg === 1) d.push(sec('全部女优'));
    for(var i = 0; i < groups.length; i++){
      var g = groups[i];
      d.push({
        title: g.name,
        img: g.avatar ? coverUrl(g.avatar) : localIcon('actor'),
        col_type: 'icon_2_round',
        url: 'hiker://page/s91Actor?rule=&simple=true&path=' + encodeURIComponent(g.path) + '&name=' + encodeURIComponent(g.name)
      });
    }
    if(pg === 1 && !groups.length){
      d.push({ title: '列表暂未加载', desc: '点击重试', col_type: 'text_1',
        url: $('#noLoading#').lazyRule(function(){ refreshPage(false); return 'hiker://empty'; }) });
    }
  }

  function renderMine(d, pg){
    if(pg > 1) return;
    var favs = readList(KEY_FAV);
    var his = readList(KEY_HIS);
    var curCol = getItem(KEY_COL, 'movie_2') || 'movie_2';
    d.push(sec('我的收藏 (' + favs.length + ')', favs.length ? '清空' : '', favs.length ? $('#noLoading#').lazyRule(function(){ $.require('s91').clearLocal('fav'); refreshPage(false); return 'toast://已清空收藏'; }) : 'hiker://empty'));
    for(var i = 0; i < Math.min(favs.length, 12); i++){
      var f = favs[i];
      d.push({
        title: clean(f.title),
        desc: f.badge || '视频',
        img: f.cover ? coverUrl(f.cover) : localIcon('logo'),
        col_type: 'movie_1_left_pic',
        url: 'hiker://page/s91Detail?rule=&simple=true&path=' + encodeURIComponent(f.path)
      });
    }
    d.push(sec('观看历史 (' + his.length + ')', his.length ? '清空' : '', his.length ? $('#noLoading#').lazyRule(function(){ $.require('s91').clearLocal('his'); refreshPage(false); return 'toast://已清空历史'; }) : 'hiker://empty'));
    for(var j = 0; j < Math.min(his.length, 10); j++){
      var h = his[j];
      d.push({
        title: clean(h.title),
        desc: h.badge || '视频',
        img: h.cover ? coverUrl(h.cover) : localIcon('logo'),
        col_type: 'movie_1_left_pic',
        url: 'hiker://page/s91Detail?rule=&simple=true&path=' + encodeURIComponent(h.path)
      });
    }
    d.push(sec('设置', 'V' + VERSION));
    d.push({
      title: '卡片排版：' + (curCol === 'movie_3' ? '三列紧凑' : '双列大卡'),
      desc: '点击切换双列 / 三列',
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(c){ setItem('s91_card_col_v1', c === 'movie_2' ? 'movie_3' : 'movie_2'); refreshPage(false); return 'toast://已切换排版'; }, curCol)
    });
    d.push({
      title: '本地安装与更新管理',
      desc: CORE_PATH,
      col_type: 'text_1',
      url: 'hiker://page/ruleRepoUpdate?rule=&simple=true'
    });
  }

  /* ==================== SUBPAGE: DETAIL ==================== */
  function videoDetail(){
    var d = [];
    var path = qp('path', '');
    if(!path){ setResult([{ title: '缺少视频地址', col_type: 'text_1', url: 'hiker://empty' }]); return; }
    var html = fetchHtml(path);
    var titleM = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    var title = clean((titleM ? titleM[1] : '') || qp('title', '视频详情')).replace(/\s*-\s*91短视频.*$/i, '');
    setPageTitle(title);
    var cov = qp('cover', '');
    var badge = qp('badge', '');
    pushHistory({ path: path, title: title, cover: cov, badge: badge });

    d.push({
      title: '‘‘’’<b>' + title + '</b>',
      desc: badge || '91短视频 高清资源',
      img: coverUrl(cov),
      col_type: 'movie_1_vertical_pic_blur',
      url: lazyPlay(path)
    });

    d.push({
      title: '‘‘’’<b><font color="' + BRAND + '">▶ 立即播放（高清 HLS）</font></b>',
      desc: '自动补全密钥地址并生成本地 m3u8 极速起播',
      col_type: 'text_center_1',
      url: lazyPlay(path)
    });

    var faved = isFav(path);
    d.push(pill(faved ? '★ 已收藏' : '☆ 收藏视频', faved, $('#noLoading#').lazyRule(function(p){
      var now = $.require('s91').toggleFav(p); refreshPage(false); return 'toast://' + (now ? '已收藏' : '已取消收藏');
    }, { path: path, title: title, cover: cov, badge: badge }), 'flex_button'));

    var rels = parseItems(html).filter(function(x){ return x.path !== path; });
    if(rels.length){
      d.push(sec('猜你喜欢', rels.length + ' 部'));
      for(var i = 0; i < Math.min(rels.length, 16); i++) d.push(videoCard(rels[i], 'movie_2'));
    }
    setResult(d);
  }

  /* ==================== SUBPAGE: ACTOR VIDEOS ==================== */
  function actorVideos(){
    var d = [], pg = curPage();
    var path = qp('path', '');
    var name = clean(qp('name', '女优作品'));
    setPageTitle(name);
    var reqUrl = (pg === 1) ? path : getMyVar('s91_actv_cur', '');
    if(!reqUrl){ setResult(d); return; }
    var html = fetchHtml(reqUrl);
    putMyVar('s91_actv_cur', extractNextCursor(html) || '');
    var items = parseItems(html);
    for(var i = 0; i < items.length; i++) d.push(videoCard(items[i], 'movie_3', false));
    setResult(d);
  }

  /* ==================== SUBPAGE: SEARCH ==================== */
  function search(){
    var d = [], pg = curPage();
    var q = clean(qp('kw', '') || getMyVar('s91_sea_kw', ''));
    if(q) putMyVar('s91_sea_kw', q);
    setPageTitle(q ? ('搜索 · ' + q) : '91短视频 · 搜索');
    if(pg === 1) d.push(searchBox(false));

    if(!q){
      if(pg === 1){
        var hs = readList(KEY_SEA);
        if(hs.length){
          d.push(sec('最近搜索', '清空', $('#noLoading#').lazyRule(function(){ $.require('s91').clearLocal('sea'); refreshPage(false); return 'toast://已清空'; })));
          for(var i = 0; i < hs.length; i++){
            d.push(pill(hs[i], false, $('#noLoading#').lazyRule(function(w){ putMyVar('s91_sea_kw', w); refreshPage(false); return 'hiker://empty'; }, hs[i]), 'flex_button'));
          }
        }
        var hots = ['白丝', '黑丝', '母狗', '萝莉', '91大神', '探花', '少妇', '人妻', '学生', '无码', '中字', '调教'];
        d.push(sec('热门搜索', '点击直达'));
        for(var k = 0; k < hots.length; k++){
          d.push(pill(hots[k], false, $('#noLoading#').lazyRule(function(w){ putMyVar('s91_sea_kw', w); refreshPage(false); return 'hiker://empty'; }, hots[k]), 'flex_button'));
        }
      }
      setResult(d); return;
    }

    if(pg === 1) saveSearch(q);
    var reqUrl = (pg === 1) ? ('/search?wd=' + encodeURIComponent(q)) : getMyVar('s91_sea_cur', '');
    if(!reqUrl){ setResult(d); return; }
    var html = fetchHtml(reqUrl);
    putMyVar('s91_sea_cur', extractNextCursor(html) || '');
    var items = parseItems(html);
    for(var v = 0; v < items.length; v++) d.push(videoCard(items[v]));
    if(pg === 1 && !items.length){
      d.push({ title: '未找到「' + q + '」相关视频', desc: '试试换个关键词', col_type: 'text_1', url: 'hiker://empty' });
    }
    setResult(d);
  }

  return {
    version: VERSION,
    build: BUILD,
    corePath: CORE_PATH,
    localIcon: localIcon,
    safeDecode: safeDecode,
    extractM3u8: extractM3u8,
    absolutizeM3u8: absolutizeM3u8,
    extractNextCursor: extractNextCursor,
    parseItems: parseItems,
    parseActorGroups: parseActorGroups,
    resolvePlay: resolvePlay,
    home: home,
    videoDetail: videoDetail,
    actorVideos: actorVideos,
    search: search,
    toggleFav: toggleFav,
    clearLocal: clearLocal
  };
})();
return Short91V1;

})()
