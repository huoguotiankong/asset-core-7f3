(function(){

/* Tiankong 91Hub V1.0.0-test.1 (Build 10001) — https://91hubw.com/ AES-CBC Cover + Packer HLS + Hub Gold UI */
var Hub91V1 = (function(){
  var VERSION = "1.0.0-test.2";
  var BUILD = 10002;
  var DIR = "hiker://files/tiankong/91Hub";
  var CORE_PATH = "hiker://files/tiankong/91Hub/main.js";
  var UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
  var ICON_B64 = {"logo":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAFT0lEQVR42u2dPW/bVhSGDRgIkG6yVIsUP9yFUj0rATKkHQI47VJ7aBEkA4EEQYrOQvMFxGOATC7AoU5+jLYMan9CC/2CetNcsjkOCSuuFZ5z77nkJXku8AIapeeh7hd5eba2pEmTJk2aNMbmB1HoB1HsB1HiB9H8w+elH0QrP4hSP4gyDxP/IqNPMkbFpcT7GOdjUscbrxxvvHS88dzxxsmHz7HjjUPboQ/8IJr5QbQAyJtiOfySTBaON5k53mRg29WeFFd3i+GvJx16k2ToTcK64R9jwLcMfja8CIg4rgP8tKyr6QD89SyG3mRaFfwYe9V3BP76vyE2DX+GBd8x+OuZCfz64JuRkHc7Ah+Z3dF5Ys4BV/p8GnxIujtiGJhltqMEv8iCY54v8NXgFznWWeGmAl8LftEVhSoCEoGvDb9IorKxlgp8FvjFv2DAOucX+LR8OSKsDVq+pVwHfMiCMvgKfF74eb4OtVa9Al8LPiRWnv0IfG34kAQjYC7wjcCHzDEClgLfCHzIEiNgxQ3//rd+9u5RL/vz1fXs7Lft7N+3W1n2zq7Ad4LvBt/x9FEvu/eNzw0fssIIYHt05MXRbvb362vWwcYGvvuzwyEXfEiKEaAN//ub4fmV1FTwlwO/5WC6pwv/PKUCdOH/8p1rZRfD0UU9ORhpwecRUAK/beAvZ10CFb6+gJJup41X/lX/BOiOVOAPtASUDLht6vPL8ser60rw1QUgZjtdgV/k6eGQDH/gqghAzPObPNVUzV+vr5Hh0wUgF1kmf+gPt4Ls/csvrJTw0+2ABJ8mALm9ACtckz+y50zOAyJsE3D6cIcEHy+AsLdjevAtBBR582Bg2WCMh48TQNxYg/2TKgXYJOLsZJsEnyQAu6tpeu6/SYANIuC3U+CjBVC2lE3/yDIBxfhQ10BNgY8SQN3Pt0FAnSIo8IkCxo0TUIcICnyCAPydLBsFVDk+UOAjBdBuI9osoAoRFPh9LgFuwwSYFEGBzyLAbbCAIpzjAwW+tgC3JQI4B2oKfC0BrgggC+hzCXBbJqCKLqjPJcBtkYCqBuE+lwC3JQKqnIb2uQS4LRBQyUKMAB8twG24gEq3Igjw++5+uQDqg7Jd34yjwOcV4NkjoM7taAp8PgFrj4h3/YYMBT6PgEvP53f5luQ/J9sk+DvaAq44HNH1m/IU+HoCNpxMedvhx1J+f7hDgq8u4DPHguAkSVcfzPrxdkCCv+OoCECcyerqo4lU+HQByANxzzv4cO6vhw4ZPk0A8TRi1x5PV4GPF6BwFPTujb3OHNC4M/1KCT5OgMY53J/vjlov4PHBSBk+WoDOIWiQ0NZDerrwUQI4TqAf3Nhr1ZgAfb5Ot0MVkHId/392NGz0FBWmmqqznQ1JMQJW3O9egMXaafGqghN7X1UAeztwtcMKV2WRhcgKI2DZkBdfkA9HUG+gM8PPes7+EiNgLvCNwIfMMQISgW8EPiTBCIgFvhH4kBgjIBT4RuBDcG/QzasFCXxe+PgXeeelmgQ+H3zIjCJgkJdqEvg88NOes0+rPZbXyRL4+vBxs58rBIRDwr9A4H/26lcr+AZFygS+FnyIXqG3vEiZwFeDr1fCJBcw3dQVCfzSroenuh5UiBP4JPi4VS9Rwkzgo+GbqaYHEgR+TfCLBhXi8pooAv//fb7ZYp5rEqZQpEzgX8x22AZcoojjq/4NHVtkVV/Q+ZKEEOpkFSI6tLeTKK9wDYkYQKkmqBbU5i1lGGTJG2tVN6gWBAVroGYKlO2AyhFQvADen98A+Ck8vQA30OEebn6lx1Zd7dKkSZMmrRXtP8b5bWZW3fdvAAAAAElFTkSuQmCC","home":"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","movie":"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","av":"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","chigua":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAGt0lEQVR42u2dz2sTWxTH/SO6DqT1t7VpMom/zXRREBEXgtuAm9asBAOCiBVXCropAcF/QdStuCn69D3N0zZV+zttbO2vJA95vja2Curcx5nOpNNamnMnM+fetPfAF0KTbj7fc3/MnXvv2bFDhQoVKlSo8DCKuh4o6nqiEI+nC/F4TyEezxfi8fJ8PG7MnzzJQHNOnTjBZh2aOX58jaZBx45V9MnW0aNsap0mjxyp6KOtw4dN5W0dOsQm1mk8FrNl5GKxci4Wy+ei0Z5cNJoei0YTY9FoQGroJV1vKOp6qqjrmaKus0I8vkbzIPnhs5ytaNTUmFOalhnVtNSopjXIBD5Q0vV0UdcNAL+F4bPRVRkjmpYeiUQCouF3lRzgtwl8NgKKREDGSCTSRQ++rU0r6Xqm5AC/DeGbGgaFw5nhcFijgp+ArFfwK/BNDYXDxlA4nPAbfgrAK/i/wV9Va2tKwRcHnw2uKOVHt6Pg4+CbGmhtTXg54Ko+nw8+GwiFjIFQSPNiqqlmO/zwbWW8mOcr+O7gsw8r6qrlCddQ8GuCzz60tBjvW1oCbgxIK/g1w2fvV5R2s7BmKPiewAdBK8Av4Fmrmgq+N/BNvTt4MMVjQF0sKc8lk6bqAD4og4UfqJfMX+7rM1UH8G0FMAYk6gE+ZL4ds8lkPcBn/c3N1Z+OrdeI0vf5kPl2wOc6gA9KYwzokR2+M/vtmEkmZYcP6sEYkJd9tuPM/kor6O2VHT7LNjfnMQaUZYY/u0H2V1rBxYsywweVqxog+9aRjbLf2Qokhs+yBw4Y1Q2QGP5m2V9pBZ2dssI3hTJA1ifczbLfjqXeXmnh92EMkBU+JvvtmO7slBI+nwGSre1gst/ZCmSEjzdAMvgzHNlvx6eODung9+7fjzBAwlVNnux3tgLZ4KMMkA2+m+y3Y6qjQyr4XAbIsp4Pc3u3Aa1AJvhoA2SBD0+2tQa0Alngv8UYINObrFqyf00rkAT+2337+AwQCf/z/fvMqyjduycFfC4DRML/7/Fj5nX8++iRcPhvsAaIgv/x9Gm23N/P/IqlbJaNtLcLg48yQCT87+PjzO/4lsuZJoiAjzNA1IDrY+avj6/ZrBD4b/buxRtQ731+tfj88CE5/L+xBlDCn79yhYmKqcuXSeGjDKDesUbR7282HlDCxxtABL9w8yYTHdPXr5PBz+zZgzCAcK8m5cC72YBMBR9lABX8yfPnXQH7MTTElrq72cKFC+zLqVOm4DP8Db5zE8Nnz5LA5zbAz13Kpbt3+R+kurvZl/b2TQW/4Y3Z27dJ4HMZ4PcW8cWnT7kgla9erQrfFvyWa5niyRMS+K+xBlDsz+eZ/WAyv5aWsJzLkcB/vXt3dQOoDkf8XFxE9/m88G1hx4SfCwsk8LkM8PtkCjMM37KfuxX8+kUCH20AxbEgrAHmbMelAfC/WAMo4L/CGEB1JgvbBZlTTZcGwP9iuyAK+HgDCA7EYQdhCgOWx8ZI4L/atQthANFpxAXkNJSiC4JpKAX8v7AGUBwFLd65I80gPH3rFgl8lAFU53Anzp2TZho6eOYMCXy8AUSHoJeQi3F+PoiV+/rI4OMMIDyBPnfjhvCliMlr18jg/7lzZ3UDqI//f8/lhC3GweyHEj63ARQn0KdTKWHL0ROXLpHC5zKA8vg/bJqijn8ePCCH/xJrgIi7F2DTFFXAwCsCPsoAURdfwGapbxzjgduAfv9dW5sQ+C+bmvAGiLh7AUz46mNLgMwXCR9rgCH64gvYNLVV+nwn/BdNTdUPalvFC4RffAGbprzokqDLETHb2QA+qIwxIC/TrSOwb8dNtwTdDfVDVhX47EVjY/XLOqyyHdLdOgJbR2D3AqxcwjtcWMOHFykg+AyZDt/Bwhrl2g4HfPZHY2MPxoC05Fe+kL1A9xg+qPqFTVbBGgXfe/igBMaAgILvC3wQ7gZdq1qQgu8tfPxF3lapJgXfO/jseTCY4jGgwSrVpOB7A994Hgzy1R6z6mQp+LXDB/Fd3m0aEIkErDpZCn5t8CH73RV8gyJlCn5N8EG1FXqzipQp+O7g11bCxDJAs4qUKfh88I1nwaA31fWgQpyCzwWfPQsGva2qBxXiFHw0fH+q6Q1aJij4AuDbARXirCJlCv7vfb6/xTwrJoRCGhQpU/BXZzueDbg8AUXKrDpZ2/khi76gszOgSBnUybJKNW2ntZ206ydcn4xogFJNUC1oKy8pw6om98IadUC1IChYAzVToGwHVI6A4gVwf34dwDdg9wK8QId3uPAaEd5koV+mqFChQoUKFcj4H746mb45l9pyAAAAAElFTkSuQmCC","discover":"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"};

  var DEFAULT_HOST = 'https://91hubw.com';
  var KEY_HOST = 'hub91_v1_host';
  var KEY_FAV = 'hub91_favorites_v1';
  var KEY_HIS = 'hub91_history_v1';
  var KEY_SEA = 'hub91_search_history_v1';
  var KEY_COL = 'hub91_card_col_v1';

  var BRAND = '#FF9900';
  var SUB_CLR = '#64748B';

  var MOVIE_CATS = [
    { slug: 'zxsj', name: '最新上架' },
    { slug: 'tjgn', name: '推荐国产' },
    { slug: 'jtll', name: '家庭乱伦' },
    { slug: 'llsn', name: '萝莉少女' },
    { slug: 'jmtt', name: '禁漫天堂' },
    { slug: 'whmx', name: '网黄明星' },
    { slug: 'snsf', name: '熟女少妇' },
    { slug: 'tpzp', name: '偷拍自拍' },
    { slug: 'qjmj', name: '强奸迷奸' },
    { slug: 'zwgc', name: '自慰高潮' },
    { slug: 'lqzk', name: '猎奇重口' },
    { slug: 'hsam', name: '会所按摩' },
    { slug: 'hlcg', name: '黑料吃瓜' },
    { slug: 'xyss', name: '校园师生' },
    { slug: 'tyjr', name: '童颜巨乳' },
    { slug: 'gccm', name: '国产传媒' },
    { slug: 'gcsj', name: '国产三级' },
    { slug: 'rhll', name: '日韩伦理' },
    { slug: 'omjq', name: '欧美激情' },
    { slug: 'mhyz', name: '媚黑一族' },
    { slug: 'thds', name: '探花大神' },
    { slug: 'flj',  name: '福利姬' },
    { slug: 'zfyh', name: '制服诱惑' },
    { slug: 'wtns', name: '无套内射' },
    { slug: 'aihl', name: 'AI换脸' },
    { slug: 'ryts', name: '人妖TS' },
    { slug: 'nsjn', name: '男上加男' }
  ];

  var NOVEL_CATS = [
    { path: '/novel/', name: '全部小说' },
    { path: '/novel/update/yczq/', name: '原创专区' },
    { path: '/novel/update/jtll/', name: '家庭乱伦' },
    { path: '/novel/update/lm-ntr/', name: '绿帽NTR' },
    { path: '/novel/update/lr-tj/', name: '凌辱调教' }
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

  function fetchHtml(path){
    var u = /^https?:\/\//i.test(path) ? path : (getHost() + '/' + String(path || '').replace(/^\/+/, ''));
    try{
      return String(fetch(u, {
        headers: { 'User-Agent': UA, 'Referer': getHost() + '/', 'Accept': 'text/html,application/xhtml+xml,*/*' },
        timeout: 9000
      }) || '');
    }catch(e){ return ''; }
  }

  /* Pure Java AES-128-CBC/NoPadding Image Decryptor ('f5d965df75336270' / '97b60394abc2fbe1') — ZERO '&&' */
  function aesImgSuffix(){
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
            var keyBytes = new java.lang.String('f5d965df75336270').getBytes('UTF-8');
            var ivBytes = new java.lang.String('97b60394abc2fbe1').getBytes('UTF-8');
            var cipher = Packages.javax.crypto.Cipher.getInstance('AES/CBC/NoPadding');
            cipher.init(Packages.javax.crypto.Cipher.DECRYPT_MODE, new Packages.javax.crypto.spec.SecretKeySpec(keyBytes, 'AES'), new Packages.javax.crypto.spec.IvParameterSpec(ivBytes));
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

  function absUrl(u){
    u = String(u || '').trim();
    if(!u) return '';
    if(/^https?:\/\//i.test(u)) return u;
    if(u.indexOf('//') === 0) return 'https:' + u;
    return getHost() + '/' + u.replace(/^\/+/, '');
  }

  function coverUrl(raw){
    var u = absUrl(raw);
    if(!u || /poster_loading|default\.jpeg/i.test(u)) return localIcon('logo');
    return u + aesImgSuffix();
  }

  /* Dean Edwards Packer Unpacker -> extract signed /media/m3u8/ URL */
  function unpackPacker(p, a, c, k){
    function e(n){
      return (n < a ? '' : e(parseInt(n / a, 10))) + ((n = n % a) > 35 ? String.fromCharCode(n + 29) : n.toString(36));
    }
    while(c--){
      if(k[c]) p = p.replace(new RegExp('\\b' + e(c) + '\\b', 'g'), k[c]);
    }
    return p;
  }

  function extractM3u8FromHtml(html){
    if(!html) return '';
    var re = /eval\(function\(p,a,c,k,e,d\)\{[\s\S]*?\}\('([\s\S]*?)',(\d+),(\d+),'([^']+)'\.split\('\|'\)/g;
    var m;
    while((m = re.exec(html)) !== null){
      try{
        var unpacked = unpackPacker(m[1].replace(/\\'/g, "'"), parseInt(m[2], 10), parseInt(m[3], 10), m[4].split('|'));
        var um = unpacked.match(/['"](?:h264_url|url)['"]\s*:\s*["']([^"']*m3u8[^"']*)["']/i);
        if(um && um[1]) return absUrl(um[1].replace(/\\\//g, '/').replace(/\\u0026/g, '&'));
      }catch(e){}
    }
    var direct = html.match(/https?:\/\/[^"'\s<>]+\.m3u8[^"'\s<>]*/i);
    return direct ? direct[0].replace(/\\\//g, '/').replace(/\\u0026/g, '&') : '';
  }

  function resolvePlay(pagePath){
    var html = fetchHtml(pagePath);
    var m3u8Url = extractM3u8FromHtml(html);
    if(!m3u8Url) return 'toast://未解析到播放地址，请重试';
    try{
      var txt = String(fetch(m3u8Url, { headers: { 'User-Agent': UA, 'Referer': getHost() + '/' }, timeout: 10000 }) || '');
      if(txt && txt.indexOf('#EXTM3U') >= 0){
        var localFile = DIR + '/cache_play.m3u8';
        if(typeof writeFile === 'function' && typeof getPath === 'function'){
          writeFile(localFile, txt);
          var real = String(getPath(localFile) || '');
          if(real) return real + '#isVideo=true#';
        }
        return m3u8Url + '#.m3u8#isVideo=true#';
      }
    }catch(e){}
    return m3u8Url + '#.m3u8#isVideo=true#';
  }

  function lazyPlay(pagePath){
    return $('#noLoading#').lazyRule(function(p){ return $.require('hub91').resolvePlay(p); }, String(pagePath || ''));
  }

  /* HTML Parsers */
  function parseVideos(html){
    var out = [], seen = {};
    if(!html) return out;
    // Match <a ... href="/video/123/" or "/av/123/"> ... </a>
    var re = /<a[^>]+href=["'](?:https?:\/\/[^"']+)?(\/(?:video|av)\/\d+\/?)["'][^>]*>([\s\S]{0,1200}?)<\/a>/gi;
    var m;
    while((m = re.exec(html)) !== null){
      var path = m[1];
      if(seen[path]) continue;
      var inner = m[2];
      var imgM = inner.match(/data-src=["']([^"']+)["']/i) || inner.match(/src=["']([^"']+)["']/i);
      if(!imgM || /upload-images\/d27\/common|poster_loading/i.test(imgM[1])) continue;
      var altM = inner.match(/alt=["']([^"']+)["']/i) || inner.match(/title=["']([^"']+)["']/i);
      var title = clean(altM ? altM[1] : '');
      if(!title){
        // Look ahead right after </a> for title text
        var after = html.slice(re.lastIndex, re.lastIndex + 350);
        var tm = after.match(/<a[^>]+href=["'][^"']*\d+\/?["'][^>]*>([\s\S]{1,120}?)<\/a>/i);
        if(tm) title = clean(tm[1]);
      }
      var durM = inner.match(/>(\d{1,2}:\d{2}(?::\d{2})?)</);
      var dur = durM ? durM[1] : '';
      seen[path] = 1;
      out.push({ path: path, title: title || ('视频 ' + path.replace(/\D/g, '')), cover: imgM[1], duration: dur });
    }
    return out;
  }

  function parseArchives(html){
    var out = [], seen = {};
    if(!html) return out;
    var re = /<a[^>]+href=["'](?:https?:\/\/[^"']+)?(\/archives\/\d+\/?)["'][^>]*>([\s\S]{0,1200}?)<\/a>/gi;
    var m;
    while((m = re.exec(html)) !== null){
      var path = m[1];
      if(seen[path]) continue;
      var inner = m[2];
      var imgM = inner.match(/data-src=["']([^"']+)["']/i);
      var altM = inner.match(/alt=["']([^"']+)["']/i) || inner.match(/title=["']([^"']+)["']/i);
      var title = clean(altM ? altM[1] : inner);
      if(!title || title.length < 3) continue;
      seen[path] = 1;
      out.push({ path: path, title: title, cover: imgM ? imgM[1] : '' });
    }
    return out;
  }

  function parseNovels(html){
    var out = [], seen = {};
    if(!html) return out;
    var re = /<a[^>]+href=["'](?:https?:\/\/[^"']+)?(\/novel\/\d+\/?)["'][^>]*>([\s\S]{0,1600}?)<\/a>/gi;
    var m;
    while((m = re.exec(html)) !== null){
      var path = m[1];
      if(seen[path]) continue;
      var inner = m[2];
      var imgM = inner.match(/data-src=["']([^"']+)["']/i);
      var altM = inner.match(/alt=["']([^"']+)["']/i) || inner.match(/title=["']([^"']+)["']/i);
      var title = clean(altM ? altM[1] : inner);
      if(!title || title.length < 2) continue;
      seen[path] = 1;
      out.push({ path: path, title: title, cover: imgM ? imgM[1] : '' });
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
    if(!found) out.unshift({ path: item.path, type: item.type || 'video', title: clean(item.title), cover: item.cover || '', sub: item.sub || '', time: Date.now() });
    writeList(KEY_FAV, out);
    return !found;
  }
  function pushHistory(item){
    var a = readList(KEY_HIS), out = [];
    for(var i = 0; i < a.length; i++) if(a[i] && a[i].path !== item.path) out.push(a[i]);
    out.unshift({ path: item.path, type: item.type || 'video', title: clean(item.title), cover: item.cover || '', sub: item.sub || '', time: Date.now() });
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

  /* UI Helpers */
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
    var kw = fromHome ? '' : getMyVar('hub_sea_kw', '');
    return {
      title: '搜索',
      desc: '搜索 91原创 / 岛国AV / 吃瓜 / 标签...',
      col_type: 'input',
      url: $.toString(function(isHome){
        var q = String(input || '').trim();
        if(!q) return 'toast://请输入搜索关键词';
        putMyVar('hub_sea_kw', q);
        if(isHome) return 'hiker://page/hubSearch?rule=&simple=true&kw=' + encodeURIComponent(q);
        refreshPage(false);
        return 'hiker://empty';
      }, !!fromHome),
      extra: { defaultValue: kw, onChange: '', titleVisible: true }
    };
  }

  function navBar(active){
    var items = [
      { id: 'home',     title: '首页',   icon: 'home' },
      { id: 'movie',    title: '分类',   icon: 'movie' },
      { id: 'av',       title: '岛国AV', icon: 'av' },
      { id: 'chigua',   title: '吃瓜',   icon: 'chigua' },
      { id: 'discover', title: '发现',   icon: 'discover' }
    ];
    var out = [];
    for(var i = 0; i < items.length; i++){
      var it = items[i], on = (it.id === active);
      out.push({
        title: on ? ('‘‘’’<b><font color="' + BRAND + '">' + it.title + '</font></b>') : it.title,
        img: localIcon(it.icon),
        col_type: 'icon_5',
        url: $('#noLoading#').lazyRule(function(t){ putMyVar('hub_tab', t); refreshPage(false); return 'hiker://empty'; }, it.id)
      });
    }
    return out;
  }

  function videoCard(v, colType){
    return {
      title: clean(v.title),
      desc: v.duration || '',
      img: coverUrl(v.cover),
      col_type: colType || getItem(KEY_COL, 'movie_2') || 'movie_2',
      url: 'hiker://page/hubVideo?rule=&simple=true&path=' + encodeURIComponent(v.path),
      extra: { path: v.path, title: clean(v.title), cover: v.cover || '', duration: v.duration || '' }
    };
  }

  /* ==================== HOME ==================== */
  function home(){
    var d = [], pg = curPage();
    var tab = getMyVar('hub_tab', 'home') || 'home';
    setPageTitle('91Hub');
    if(pg === 1){
      d.push(searchBox(true));
      var nav = navBar(tab);
      for(var i = 0; i < nav.length; i++) d.push(nav[i]);
    }

    if(tab === 'home') renderHomeFeed(d, pg);
    else if(tab === 'movie') renderMovies(d, pg);
    else if(tab === 'av') renderAv(d, pg);
    else if(tab === 'chigua') renderChigua(d, pg);
    else renderDiscover(d, pg);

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

  function renderHomeFeed(d, pg){
    var sub = getMyVar('hub_home_sub', 'latest') || 'latest';
    if(pg === 1){
      d.push(pill('🔥 首页精选', sub === 'latest', $('#noLoading#').lazyRule(function(){ putMyVar('hub_home_sub', 'latest'); refreshPage(false); return 'hiker://empty'; })));
      d.push(pill('🆕 最新上架', sub === 'zxsj', $('#noLoading#').lazyRule(function(){ putMyVar('hub_home_sub', 'zxsj'); refreshPage(false); return 'hiker://empty'; })));
      d.push(pill('⭐ 推荐国产', sub === 'tjgn', $('#noLoading#').lazyRule(function(){ putMyVar('hub_home_sub', 'tjgn'); refreshPage(false); return 'hiker://empty'; })));
      d.push(pill('⚡ 短视频', sub === 'short', $('#noLoading#').lazyRule(function(){ putMyVar('hub_home_sub', 'short'); refreshPage(false); return 'hiker://empty'; })));
      d.push({ col_type: 'blank_block' });
    }
    var path = '/';
    if(sub === 'zxsj') path = pg > 1 ? ('/movie/zxsj/page/' + pg + '/') : '/movie/zxsj/';
    else if(sub === 'tjgn') path = pg > 1 ? ('/movie/tjgn/page/' + pg + '/') : '/movie/tjgn/';
    else if(sub === 'short') path = pg > 1 ? ('/short-videos/page/' + pg + '/') : '/short-videos/';
    else path = pg > 1 ? ('/movie/zxsj/page/' + pg + '/') : '/';

    var html = fetchHtml(path);
    var list = parseVideos(html);
    for(var i = 0; i < list.length; i++) d.push(videoCard(list[i]));
  }

  function renderMovies(d, pg){
    var slug = getMyVar('hub_mv_slug', 'zxsj') || 'zxsj';
    var sort = getMyVar('hub_mv_sort', '') || '';
    if(pg === 1){
      for(var i = 0; i < MOVIE_CATS.length; i++){
        var c = MOVIE_CATS[i];
        d.push(pill(c.name, slug === c.slug, $('#noLoading#').lazyRule(function(s){ putMyVar('hub_mv_slug', s); refreshPage(false); return 'hiker://empty'; }, c.slug)));
      }
      d.push({ col_type: 'blank_block' });
      var sorts = [{ v: '', t: '默认' }, { v: 'latest/', t: '最新' }, { v: 'hot/', t: '最热' }, { v: 'popular/', t: '人气' }];
      for(var j = 0; j < sorts.length; j++){
        d.push(pill(sorts[j].t, sort === sorts[j].v, $('#noLoading#').lazyRule(function(s){ putMyVar('hub_mv_sort', s); refreshPage(false); return 'hiker://empty'; }, sorts[j].v)));
      }
      d.push({ col_type: 'blank_block' });
    }
    var base = '/movie/' + slug + '/' + sort;
    var path = pg > 1 ? (base + 'page/' + pg + '/') : base;
    var list = parseVideos(fetchHtml(path));
    for(var k = 0; k < list.length; k++) d.push(videoCard(list[k]));
  }

  function renderAv(d, pg){
    var sub = getMyVar('hub_av_sub', 'update') || 'update';
    if(pg === 1){
      d.push(pill('🆕 最近更新', sub === 'update', $('#noLoading#').lazyRule(function(){ putMyVar('hub_av_sub', 'update'); refreshPage(false); return 'hiker://empty'; })));
      d.push(pill('✨ 最新发行', sub === 'new', $('#noLoading#').lazyRule(function(){ putMyVar('hub_av_sub', 'new'); refreshPage(false); return 'hiker://empty'; })));
      d.push(pill('🔥 热门AV', sub === 'hotmovie', $('#noLoading#').lazyRule(function(){ putMyVar('hub_av_sub', 'hotmovie'); refreshPage(false); return 'hiker://empty'; })));
      d.push({ col_type: 'blank_block' });
    }
    var path = pg > 1 ? ('/av/' + sub + '/page/' + pg + '/') : ('/av/' + sub + '/');
    var list = parseVideos(fetchHtml(path));
    for(var i = 0; i < list.length; i++) d.push(videoCard(list[i]));
  }

  function renderChigua(d, pg){
    var path = pg > 1 ? ('/category/page/' + pg + '/') : '/category/';
    var list = parseArchives(fetchHtml(path));
    for(var i = 0; i < list.length; i++){
      var it = list[i];
      d.push({
        title: it.title,
        desc: '黑料吃瓜 · 点击查看图文/视频',
        img: coverUrl(it.cover),
        col_type: 'movie_1_left_pic',
        url: 'hiker://page/hubArchive?rule=&simple=true&path=' + encodeURIComponent(it.path),
        extra: { path: it.path, title: it.title, cover: it.cover || '' }
      });
    }
  }

  function renderDiscover(d, pg){
    var sub = getMyVar('hub_disc_sub', 'novel') || 'novel';
    if(pg === 1){
      d.push(pill('📖 小说', sub === 'novel', $('#noLoading#').lazyRule(function(){ putMyVar('hub_disc_sub', 'novel'); refreshPage(false); return 'hiker://empty'; })));
      d.push(pill('⭐ 收藏与历史', sub === 'mine', $('#noLoading#').lazyRule(function(){ putMyVar('hub_disc_sub', 'mine'); refreshPage(false); return 'hiker://empty'; })));
      d.push({ col_type: 'blank_block' });
    }
    if(sub === 'novel'){
      var npath = getMyVar('hub_novel_cat', '/novel/') || '/novel/';
      if(pg === 1){
        for(var i = 0; i < NOVEL_CATS.length; i++){
          d.push(pill(NOVEL_CATS[i].name, npath === NOVEL_CATS[i].path, $('#noLoading#').lazyRule(function(p){ putMyVar('hub_novel_cat', p); refreshPage(false); return 'hiker://empty'; }, NOVEL_CATS[i].path)));
        }
        d.push({ col_type: 'blank_block' });
      }
      var req = pg > 1 ? (npath.replace(/\/+$/, '') + '/page/' + pg + '/') : npath;
      var list = parseNovels(fetchHtml(req));
      for(var j = 0; j < list.length; j++){
        var nv = list[j];
        d.push({
          title: nv.title,
          desc: '小说',
          img: nv.cover ? coverUrl(nv.cover) : localIcon('discover'),
          col_type: nv.cover ? 'movie_3' : 'text_1',
          url: 'hiker://page/hubNovel?rule=&simple=true&path=' + encodeURIComponent(nv.path) + '&title=' + encodeURIComponent(nv.title)
        });
      }
      return;
    }
    if(pg > 1) return;
    renderMine(d);
  }

  function renderMine(d){
    var favs = readList(KEY_FAV);
    var his = readList(KEY_HIS);
    var curCol = getItem(KEY_COL, 'movie_2') || 'movie_2';
    d.push(sec('我的收藏 (' + favs.length + ')', favs.length ? '清空' : '', favs.length ? $('#noLoading#').lazyRule(function(){ $.require('hub91').clearLocal('fav'); refreshPage(false); return 'toast://已清空收藏'; }) : 'hiker://empty'));
    for(var i = 0; i < Math.min(favs.length, 12); i++){
      var f = favs[i];
      var p = f.type === 'archive' ? 'hubArchive' : (f.type === 'novel' ? 'hubNovel' : 'hubVideo');
      d.push({
        title: clean(f.title),
        desc: f.sub || f.type,
        img: f.cover ? coverUrl(f.cover) : localIcon('logo'),
        col_type: 'movie_1_left_pic',
        url: 'hiker://page/' + p + '?rule=&simple=true&path=' + encodeURIComponent(f.path)
      });
    }
    d.push(sec('观看历史 (' + his.length + ')', his.length ? '清空' : '', his.length ? $('#noLoading#').lazyRule(function(){ $.require('hub91').clearLocal('his'); refreshPage(false); return 'toast://已清空历史'; }) : 'hiker://empty'));
    for(var j = 0; j < Math.min(his.length, 10); j++){
      var h = his[j];
      var hp = h.type === 'archive' ? 'hubArchive' : (h.type === 'novel' ? 'hubNovel' : 'hubVideo');
      d.push({
        title: clean(h.title),
        desc: h.sub || h.type,
        img: h.cover ? coverUrl(h.cover) : localIcon('logo'),
        col_type: 'movie_1_left_pic',
        url: 'hiker://page/' + hp + '?rule=&simple=true&path=' + encodeURIComponent(h.path)
      });
    }
    d.push(sec('设置', 'V' + VERSION));
    d.push({
      title: '卡片排版：' + (curCol === 'movie_3' ? '三列紧凑' : '双列大卡'),
      desc: '点击切换双列 / 三列',
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(c){ setItem('hub91_card_col_v1', c === 'movie_2' ? 'movie_3' : 'movie_2'); refreshPage(false); return 'toast://已切换排版'; }, curCol)
    });
    d.push({
      title: '本地安装与更新管理',
      desc: CORE_PATH,
      col_type: 'text_1',
      url: 'hiker://page/ruleRepoUpdate?rule=&simple=true'
    });
  }

  /* ==================== SUBPAGE: VIDEO DETAIL ==================== */
  function videoDetail(){
    var d = [];
    var path = qp('path', '');
    if(!path){ setResult([{ title: '缺少视频地址', col_type: 'long_text', url: 'hiker://empty' }]); return; }
    var html = fetchHtml(path);
    var h1M = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i) || html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    var title = clean((h1M ? h1M[1] : '') || qp('title', '视频详情')).replace(/\s*[-|｜]\s*91Hub.*$/i, '');
    setPageTitle(title);
    var cov = qp('cover', '');
    if(!cov){
      var cm = html.match(/data-src=["']([^"']+\.(?:png|jpg|jpeg|webp)[^"']*)["']/i);
      if(cm) cov = cm[1];
    }
    var dur = qp('duration', '');
    pushHistory({ path: path, type: 'video', title: title, cover: cov, sub: dur });

    d.push({
      title: '‘‘’’<b>' + title + '</b>',
      desc: dur ? ('时长 ' + dur) : '91Hub 高清视频',
      img: coverUrl(cov),
      col_type: 'movie_1_vertical_pic_blur',
      url: lazyPlay(path)
    });

    d.push({
      title: '‘‘’’<b><font color="' + BRAND + '">▶ 立即播放（高清 HLS）</font></b>',
      desc: '自动解包并生成本地 m3u8 极速起播',
      col_type: 'text_center_1',
      url: lazyPlay(path)
    });

    var faved = isFav(path);
    d.push(pill(faved ? '★ 已收藏' : '☆ 收藏视频', faved, $('#noLoading#').lazyRule(function(p){
      var now = $.require('hub91').toggleFav(p); refreshPage(false); return 'toast://' + (now ? '已收藏' : '已取消收藏');
    }, { path: path, type: 'video', title: title, cover: cov, sub: dur }), 'flex_button'));

    // Tags
    var tagRe = /<a[^>]+href=["'][^"']*\/tag\/([^/"']+)\/?["'][^>]*>([\s\S]{1,40}?)<\/a>/gi, tm, tSeen = {};
    while((tm = tagRe.exec(html)) !== null){
      var tg = clean(tm[2]).replace(/^#/, '');
      if(!tg || tSeen[tg]) continue;
      tSeen[tg] = 1;
      d.push(pill('#' + tg, false, 'hiker://page/hubSearch?rule=&simple=true&tag=' + encodeURIComponent(tg), 'flex_button'));
      if(Object.keys(tSeen).length >= 10) break;
    }

    // Related videos
    var rels = parseVideos(html).filter(function(x){ return x.path !== path; });
    if(rels.length){
      d.push(sec('相关推荐', rels.length + ' 部'));
      for(var i = 0; i < Math.min(rels.length, 12); i++) d.push(videoCard(rels[i], 'movie_2'));
    }
    setResult(d);
  }

  /* ==================== SUBPAGE: CHIGUA ARCHIVE DETAIL ==================== */
  function archiveDetail(){
    var d = [];
    var path = qp('path', '');
    if(!path){ setResult([{ title: '缺少文章地址', col_type: 'long_text', url: 'hiker://empty' }]); return; }
    var html = fetchHtml(path);
    var h1M = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    var title = clean((h1M ? h1M[1] : '') || qp('title', '吃瓜详情'));
    setPageTitle(title);
    var cov = qp('cover', '');
    pushHistory({ path: path, type: 'archive', title: title, cover: cov, sub: '吃瓜' });

    d.push({ title: '<b><font color="' + BRAND + '">' + title + '</font></b>', col_type: 'rich_text', url: 'hiker://empty' });
    var faved = isFav(path);
    d.push(pill(faved ? '★ 已收藏' : '☆ 收藏吃瓜', faved, $('#noLoading#').lazyRule(function(p){
      var now = $.require('hub91').toggleFav(p); refreshPage(false); return 'toast://' + (now ? '已收藏' : '已取消收藏');
    }, { path: path, type: 'archive', title: title, cover: cov, sub: '吃瓜' }), 'flex_button'));

    if(extractM3u8FromHtml(html)){
      d.push({
        title: '‘‘’’<b><font color="' + BRAND + '">▶ 播放文中视频</font></b>',
        col_type: 'text_center_1',
        url: lazyPlay(path)
      });
    }

    // Extract body text paragraphs & real images (filter out ads/common gifs)
    var pRe = /<p[^>]*>([\s\S]*?)<\/p>/gi, pm, texts = [];
    while((pm = pRe.exec(html)) !== null){
      var t = clean(pm[1]);
      if(t && t.length > 8 && !/登录|注册|回家方法|Copyright/i.test(t)) texts.push(t);
    }
    if(texts.length){
      d.push({ title: texts.slice(0, 25).join('<br><br>'), col_type: 'rich_text', url: 'hiker://empty' });
    }

    var imgRe = /data-src=["']([^"']+)["']/gi, im, imgs = [], iSeen = {};
    while((im = imgRe.exec(html)) !== null){
      var u = im[1];
      if(!u || iSeen[u] || /upload-images\/d27\/common|poster_loading|ads|\.gif$/i.test(u)) continue;
      iSeen[u] = 1;
      imgs.push(coverUrl(u));
    }
    if(imgs.length){
      d.push(sec('现场配图 (' + imgs.length + '张)', '全屏连看 ›', 'pics://' + imgs.join('&&')));
      for(var i = 0; i < imgs.length; i++){
        d.push({ img: imgs[i], col_type: 'pic_1_full', url: 'pics://' + imgs.join('&&') });
      }
    }
    setResult(d);
  }

  /* ==================== SUBPAGE: NOVEL DETAIL ==================== */
  function novelDetail(){
    var d = [];
    var path = qp('path', '');
    var title = clean(qp('title', '小说阅读'));
    if(!path){ setResult([{ title: '缺少小说地址', col_type: 'long_text', url: 'hiker://empty' }]); return; }
    var html = fetchHtml(path);
    var h1M = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    if(h1M && clean(h1M[1])) title = clean(h1M[1]);
    setPageTitle(title);
    pushHistory({ path: path, type: 'novel', title: title, cover: '', sub: '小说' });

    d.push({ title: '‘‘’’<b><font color="' + BRAND + '">' + title + '</font></b>', col_type: 'text_center_1', url: 'hiker://empty', extra: { lineVisible: false } });
    var faved = isFav(path);
    d.push(pill(faved ? '★ 已收藏小说' : '☆ 收藏小说', faved, $('#noLoading#').lazyRule(function(p){
      var now = $.require('hub91').toggleFav(p); refreshPage(false); return 'toast://' + (now ? '已收藏' : '已取消收藏');
    }, { path: path, type: 'novel', title: title, cover: '', sub: '小说' }), 'flex_button'));

    var pRe = /<p[^>]*>([\s\S]*?)<\/p>/gi, pm, chunk = '';
    while((pm = pRe.exec(html)) !== null){
      var line = clean(pm[1]);
      if(!line || line.length < 4 || /登录\/|注册|首页|短视频|吃瓜爆料|Copyright/i.test(line)) continue;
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

  /* ==================== SUBPAGE: SEARCH & TAG ==================== */
  function search(){
    var d = [], pg = curPage();
    var tag = clean(qp('tag', ''));
    var q = clean(qp('kw', '') || (tag ? '' : getMyVar('hub_sea_kw', '')));
    if(q) putMyVar('hub_sea_kw', q);
    setPageTitle(tag ? ('标签 · #' + tag) : (q ? ('搜索 · ' + q) : '91Hub · 搜索'));
    if(pg === 1 && !tag) d.push(searchBox(false));

    if(!q && !tag){
      if(pg === 1){
        var hs = readList(KEY_SEA);
        if(hs.length){
          d.push(sec('最近搜索', '清空', $('#noLoading#').lazyRule(function(){ $.require('hub91').clearLocal('sea'); refreshPage(false); return 'toast://已清空'; })));
          for(var i = 0; i < hs.length; i++){
            d.push(pill(hs[i], false, $('#noLoading#').lazyRule(function(w){ putMyVar('hub_sea_kw', w); refreshPage(false); return 'hiker://empty'; }, hs[i]), 'flex_button'));
          }
        }
        var hots = ['巨乳', '白丝', '黑丝', 'cos', '内射', '白虎', '熟女', '少妇', '女仆', '探花', '福利姬', '乱伦'];
        d.push(sec('热门标签', '点击直达'));
        for(var k = 0; k < hots.length; k++){
          d.push(pill('#' + hots[k], false, 'hiker://page/hubSearch?rule=&simple=true&tag=' + encodeURIComponent(hots[k]), 'flex_button'));
        }
      }
      setResult(d); return;
    }

    if(pg === 1 && q) saveSearch(q);
    var req = tag
      ? (pg > 1 ? ('/tag/' + encodeURIComponent(tag) + '/page/' + pg + '/') : ('/tag/' + encodeURIComponent(tag) + '/'))
      : (pg > 1 ? ('/search/' + encodeURIComponent(q) + '/page/' + pg + '/') : ('/search/' + encodeURIComponent(q) + '/'));
    var list = parseVideos(fetchHtml(req));
    for(var v = 0; v < list.length; v++) d.push(videoCard(list[v]));
    if(pg === 1 && !list.length){
      d.push({ title: '未找到相关视频', desc: '试试换个关键词', col_type: 'long_text', url: 'hiker://empty' });
    }
    setResult(d);
  }

  return {
    version: VERSION,
    build: BUILD,
    corePath: CORE_PATH,
    localIcon: localIcon,
    safeDecode: safeDecode,
    unpackPacker: unpackPacker,
    extractM3u8FromHtml: extractM3u8FromHtml,
    parseVideos: parseVideos,
    parseArchives: parseArchives,
    parseNovels: parseNovels,
    resolvePlay: resolvePlay,
    home: home,
    videoDetail: videoDetail,
    archiveDetail: archiveDetail,
    novelDetail: novelDetail,
    search: search,
    toggleFav: toggleFav,
    clearLocal: clearLocal
  };
})();
return Hub91V1;

})()
