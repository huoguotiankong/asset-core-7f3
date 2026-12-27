// ES5, evaluated as a local module. No external script fetch.
(function(){
  var empty = 'hiker://empty', brand = '#F1263B', amber = '#D97706', jade = '#097F78';
  // Preserve legacy ttt_favs & ttt_history keys for seamless user data migration.
  var storeKey = { fav: 'ttt_favs', later: 'ttt_later', up: 'ttt_follow', seen: 'ttt_history' };
  var names = { fav: '我的收藏', later: '稍后看', up: '关注创作者', seen: '观看历史' };

  function safe(t){ return String(t || '').replace(/[<>\r\n]/g, ' ').replace(/\u2018\u2018\u2019\u2019/g, '').slice(0, 110); }
  function stripHash(t){ return safe(t).replace(/^[#\s]+/, '').trim(); }
  function load(k){
    try{
      var a = JSON.parse(getItem(storeKey[k], '[]'));
      if(Array.isArray(a)) return a.filter(function(x){ return x && x.id !== undefined && String(x.id).length > 0; });
    }catch(ignore){}
    return [];
  }
  function has(k, x){
    var id = String(x && x.id || '');
    return load(k).some(function(y){ return String(y.id) === id; });
  }
  function change(k, x, record){
    var id = String(x.id || '');
    var a = load(k), rest = a.filter(function(y){ return String(y.id) !== id; });
    var add = record || rest.length === a.length;
    if(add){
      rest.unshift({
        type: x.type || 'v',
        id: id,
        title: safe(x.title),
        pic: x.coverRaw || x.pic || '',
        desc: safe(x.desc),
        time: Date.now()
      });
    }
    if(k === 'seen') rest = rest.slice(0, 100);
    setItem(storeKey[k], JSON.stringify(rest));
    return add;
  }
  function lazy(k, x){
    return $(empty + '#noLoading#').lazyRule(function(k, x){
      return $.require('shelf').act(k, x);
    }, k, x);
  }
  function fancy(){ return getItem('ttt_style', 'glass') === 'glass'; }
  function cols(){ return getItem('ttt_cols', '2') === '3' ? 3 : 2; }
  function act(k, x){
    var msg = '';
    if(k === 'library'){
      putMyVar('ttt.tab', x); clearMyVar('ttt.confirm');
      return 'hiker://page/library#noHistory#';
    }
    if(k === 'style') setItem('ttt_style', fancy() ? 'native' : 'glass');
    else if(k === 'pick') putMyVar('ttt.pick', String((parseInt(getMyVar('ttt.pick', '0'), 10) || 0) + 1));
    else if(k === 'hero') setItem('ttt_hero', getItem('ttt_hero', '1') === '1' ? '0' : '1');
    else if(k === 'cols') setItem('ttt_cols', cols() === 2 ? '3' : '2');
    else if(k === 'free') setItem('ttt_free_only', getItem('ttt_free_only', '0') === '1' ? '0' : '1');
    else if(k === 'record') setItem('ttt_record', getItem('ttt_record', '1') === '1' ? '0' : '1');
    else if(k === 'img') setItem('ttt_img', getItem('ttt_img', 'aes') === 'aes' ? 'raw' : 'aes');
    else if(k === 'tab') putMyVar('ttt.tab', x);
    else if(k === 'clear'){
      if(getMyVar('ttt.confirm', '') !== 'yes'){
        putMyVar('ttt.confirm', 'yes'); refreshPage(false); return 'toast://再次点击确认清空历史';
      }
      setItem(storeKey.seen, '[]'); clearMyVar('ttt.confirm');
    } else if(k === 'reset'){
      clearItem('ttt_tabs_cache'); clearItem('ttt_vlog_tags');
      msg = '已清理分类缓存';
    } else if(names[k] && x && x.id){
      msg = change(k, x, false) ? ('已加入' + names[k]) : ('已移出' + names[k]);
    }
    if(k !== 'clear') clearMyVar('ttt.confirm');
    refreshPage(k === 'cols' || k === 'reload' || k === 'free');
    return msg ? ('toast://' + msg) : empty;
  }
  function link(k){ return lazy('library', k); }
  function softBg(color){
    if(!color) return '';
    var c = String(color).trim();
    if(/^#[0-9a-fA-F]{6}$/.test(c)) return '#22' + c.slice(1);
    return c;
  }
  function button(d, t, url, color){
    d.push({
      title: stripHash(t),
      url: url,
      col_type: 'scroll_button',
      extra: color ? { backgroundColor: softBg(color), lineVisible: false } : {}
    });
  }
  function heading(d, t, url){
    d.push({
      title: '▍ ' + safe(t),
      col_type: url ? 'text_icon' : 'text_1',
      pic_url: url ? 'hiker://images/icon_right5' : '',
      url: url || empty
    });
  }
  function card(d, it, n){
    if(!it || !it.url || !it.title) return;
    d.push({
      title: safe(it.title),
      desc: safe(it.desc).replace(/·\s*·/g, '·'),
      pic_url: it.pic || '',
      url: it.url,
      extra: { lineVisible: false },
      col_type: 'movie_' + (n || cols())
    });
  }

  var showcase = // Native image hooks don't run inside X5. Decrypt AES-128-CBC cover into compact local JPEG Data URI.
(function(){
  var DEFAULT_KEY = 'f5d965df75336270';
  var DEFAULT_IV = '97b60394abc2fbe1';
  var DEFAULT_REF = 'https://new.wirqed.cn/';

  function isPlainImage(raw){
    if(!raw || raw.length < 4) return false;
    var b0 = raw[0] & 255, b1 = raw[1] & 255, b2 = raw[2] & 255, b3 = raw[3] & 255;
    if(b0 === 255 && b1 === 216 && b2 === 255) return true;
    if(b0 === 137 && b1 === 80 && b2 === 78 && b3 === 71) return true;
    if(b0 === 71 && b1 === 73 && b2 === 70 && b3 === 56) return true;
    if(b0 === 66 && b1 === 77) return true;
    if(raw.length >= 12 && b0 === 82 && b1 === 73 && b2 === 70 && b3 === 70 &&
      (raw[8] & 255) === 87 && (raw[9] & 255) === 69 && (raw[10] & 255) === 66 && (raw[11] & 255) === 80) return true;
    return false;
  }

  function thumb(url, key, iv, deadline){
    var conn, stream, bitmap, scaled;
    try{
      if(!/^https?:\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}\/[^\s\\#]+$/i.test(url)) return '';
      var J = Packages.java, A = Packages.android, X = Packages.javax.crypto;
      var ms = Math.min(900, (deadline || (Date.now() + 900)) - Date.now());
      if(ms < 150) return '';
      conn = new J.net.URL(url).openConnection();
      conn.setInstanceFollowRedirects(true);
      conn.setConnectTimeout(ms);
      conn.setReadTimeout(ms);
      conn.setRequestProperty('User-Agent', 'Mozilla/5.0');
      conn.setRequestProperty('Referer', DEFAULT_REF);
      if(conn.getResponseCode() !== 200 || conn.getContentLength() > 1572864) return '';
      stream = conn.getInputStream();
      var buf = J.lang.reflect.Array.newInstance(J.lang.Byte.TYPE, 8192);
      var bytes = new J.io.ByteArrayOutputStream(), n;
      while((n = stream.read(buf)) > 0){
        if((deadline && Date.now() > deadline) || bytes.size() + n > 1572864) return '';
        bytes.write(buf, 0, n);
      }
      var raw = bytes.toByteArray();
      if(!isPlainImage(raw) && raw.length >= 16 && (raw.length % 16) === 0){
        var kStr = String(key || DEFAULT_KEY);
        var ivStr = String(iv || DEFAULT_IV);
        var cipher = X.Cipher.getInstance('AES/CBC/PKCS5Padding');
        cipher.init(X.Cipher.DECRYPT_MODE,
          new X.spec.SecretKeySpec(new J.lang.String(kStr).getBytes('UTF-8'), 'AES'),
          new X.spec.IvParameterSpec(new J.lang.String(ivStr).getBytes('UTF-8')));
        raw = cipher.doFinal(raw);
      }
      if(!isPlainImage(raw)) return '';
      var G = A.graphics, opts = new G.BitmapFactory.Options();
      opts.inJustDecodeBounds = true;
      G.BitmapFactory.decodeByteArray(raw, 0, raw.length, opts);
      var w = Number(opts.outWidth), h = Number(opts.outHeight);
      if(w < 1 || h < 1 || w * h > 24000000) return '';
      opts.inJustDecodeBounds = false;
      opts.inSampleSize = 1;
      while(Math.max(w, h) / opts.inSampleSize > 880) opts.inSampleSize *= 2;
      bitmap = G.BitmapFactory.decodeByteArray(raw, 0, raw.length, opts);
      if(!bitmap) return '';
      var ratio = Math.min(1, 420 / Math.max(w, h));
      scaled = G.Bitmap.createScaledBitmap(bitmap, Math.max(1, Math.round(w * ratio)), Math.max(1, Math.round(h * ratio)), true);
      bytes.reset();
      if(!scaled.compress(G.Bitmap.CompressFormat.JPEG, 78, bytes) || bytes.size() > 60000) return '';
      return 'data:image/jpeg;base64,' + String(A.util.Base64.encodeToString(bytes.toByteArray(), 2));
    }catch(ignore){ return ''; }
    finally{
      try{ if(stream) stream.close(); }catch(e){}
      try{ if(conn) conn.disconnect(); }catch(e2){}
      try{ if(scaled && scaled !== bitmap) scaled.recycle(); if(bitmap) bitmap.recycle(); }catch(e3){}
    }
  }

  function esc(t){
    return String(t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function carousel(){
    var cards = document.querySelectorAll('article'), index = 0, x = 0, y = 0, hold = 0, moved = false;
    function go(i, manual){
      index = (i + cards.length) % cards.length;
      if(manual) hold = Date.now() + 7000;
      var dots = document.querySelectorAll('i');
      for(var j = 0; j < cards.length; j++){
        cards[j].className = j === index ? 'front' : j === (index + 1) % cards.length ? 'right' : 'left';
        if(dots[j]) dots[j].className = j === index ? 'current' : '';
      }
      var wash = document.getElementById('wash');
      if(wash && cards[index].querySelector('img')) wash.src = cards[index].querySelector('img').src;
    }
    document.addEventListener('touchstart', function(e){ x = e.touches[0].clientX; y = e.touches[0].clientY; moved = false; });
    document.addEventListener('touchend', function(e){
      var dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
      moved = Math.abs(dx) > 18 || Math.abs(dy) > 18;
      if(Math.abs(dx) > 28 && Math.abs(dx) > Math.abs(dy)) go(index + (dx < 0 ? 1 : -1), true);
    });
    function bind(j){
      var dots = document.querySelectorAll('i');
      if(dots[j]) dots[j].onclick = function(){ go(j, true); };
      cards[j].onclick = function(){
        if(moved){ moved = false; return; }
        if(j !== index){ go(j, true); return; }
        var u = 'hiker://page/work?rule=汤头条&vid=' + encodeURIComponent(cards[j].getAttribute('data-id'));
        var b = window.fy_bridge_app || window.fba;
        try{
          if(b && b.open){
            b.open(JSON.stringify({ rule: '汤头条', title: '作品详情', url: u, group: '', col_type: '', findRule: '', preRule: '', extra: {} }));
            return;
          }
        }catch(e){}
        location.href = u;
      };
    }
    for(var j = 0; j < cards.length; j++) bind(j);
    go(0, false);
    setInterval(function(){ if(!document.hidden && Date.now() > hold) go(index + 1, false); }, 4800);
  }

  var css = '*{box-sizing:border-box;margin:0}body{background:transparent;color:#fff;font:13px system-ui,sans-serif;overflow:hidden;-webkit-tap-highlight-color:transparent}' +
    'main{position:relative;overflow:hidden;background:#1D141C;border-radius:18px;isolation:isolate}' +
    '#wash{position:absolute;inset:-20%;width:140%;height:140%;object-fit:cover;filter:blur(22px) saturate(1.45);opacity:.48;z-index:-2}' +
    'main:before,article:after{content:"";position:absolute;inset:0;background:linear-gradient(145deg,#2A142066,#120D18D8);z-index:-1}' +
    'img{width:100%;height:100%;object-fit:cover}small{font-size:11px;letter-spacing:.8px;color:#FFD08A}' +
    'header{padding:13px 18px;font-size:17px;font-weight:700}header small{float:right;line-height:24px}header span{color:#FF4D62;padding-right:8px}' +
    'article{position:absolute;top:46px;left:18%;width:64%;height:182px;border-radius:15px;overflow:hidden;box-shadow:0 10px 22px #0007;transition:transform .45s,opacity .45s;isolation:isolate}' +
    'article:after{z-index:1;background:linear-gradient(transparent 28%,#140B144A 50%,#0C0811F0)}' +
    'article div{position:absolute;bottom:13px;left:13px;right:13px;z-index:2}' +
    'b{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;font-size:16px;line-height:21px;margin-bottom:5px}' +
    'em{font-style:normal;font-size:11px;color:#FFE6D5;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.front{z-index:3;border:1px solid #FFB020AA;box-shadow:0 6px 24px #F1263B55}' +
    '.left,.right{opacity:.66;transform:translateX(-56%) scale(.82) rotate(-6deg)}.right{transform:translateX(56%) scale(.82) rotate(6deg)}' +
    'footer{position:absolute;bottom:3px;display:flex;justify-content:center;width:100%}' +
    'i{padding:10px 3px}i:after{content:"";display:block;background:#ffffff65;width:6px;height:5px;border-radius:4px}i.current:after{width:21px;background:#F1263B}';

  function render(items, detail, section){
    var limit = Date.now() + (detail ? 950 : 2100), cards = [], seen = {}, dots = '', html = '';
    for(var i = 0; i < items.length && cards.length < (detail ? 1 : 3) && i < 5; i++){
      var it = items[i];
      if(!it || !it.id || seen[it.id] || !it.thumb) continue;
      seen[it.id] = true;
      var src = '';
      try{ src = it.thumb(limit); }catch(ignore){ continue; }
      if(!src || !/^data:image\/jpeg;base64,[a-z0-9+/=]+$/i.test(src)) continue;
      cards.push(src);
      if(!detail){
        html += '<article data-id="' + esc(it.id) + '"><img src="' + src + '"><div><b>' + esc(it.title) + '</b><em>' + esc(it.desc) + '</em></div></article>';
        dots += '<i></i>';
      }
    }
    if(cards.length < (detail ? 1 : 3)) return null;
    var height = detail ? 184 : 256;
    var body = '<main style="height:' + height + 'px"><img id="wash">';
    if(detail){
      var x = items[0];
      body += '<section><img src="' + cards[0] + '"><div><small>' + (x.type === 'u' ? '关注创作者' : '汤头条  /  作品详情') + '</small><b>' + esc(x.title) + '</b>';
      String(x.desc || '').split(' · ').slice(0, 4).forEach(function(t){ if(t) body += '<label>' + esc(t) + '</label>'; });
      body += '</div></section>';
    } else {
      body += '<header><span>汤头条</span>精选<small>' + esc(String(section || '今日头条').slice(0, 10)) + '</small></header>' + html + '<footer>' + dots + '</footer>';
    }
    var styles = css + 'section{display:flex;align-items:center;padding:16px;gap:16px;height:100%}section img{width:34%;height:100%;border-radius:12px;box-shadow:0 6px 18px #0006}section div{flex:1;min-width:0;max-height:166px;overflow:hidden}section b{margin:6px 0;font-size:17px;line-height:22px;-webkit-line-clamp:3}label{vertical-align:top;display:inline-block;font-size:11px;background:#ffffff24;border-radius:6px;padding:4px 7px;margin:3px 4px 0 0;max-width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}';
    var doc = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>' + styles + '</style>' + body + '</main>';
    if(detail) doc += '<script>document.getElementById("wash").src=document.querySelector("section img").src;</script>';
    else doc += '<script>(' + carousel.toString() + ')();</script>';
    return { col_type: 'x5_webview_single', desc: height + '&&list', url: 'data:text/html;charset=utf-8,' + encodeURIComponent(doc), extra: { showProgress: false, imgLongClick: false } };
  }

  return { thumb: thumb, render: render, isPlainImage: isPlainImage };
})();
  var icons = {"fav":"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","later":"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","up":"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","seen":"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","settings":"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"};
  var createEngine = // Pure ES5 standalone Tangtoutiao engine based on attachment PWA protocol & playback core (all Packages.*)
(function(deps){
  deps = deps || {};
  var showcase = deps.showcase;
  var shelf = deps.shelf;

  var DEFAULT_BASE = 'https://dpi4.tbrapi.org/pwa.php';
  var ATTACH_OAUTH_ID = 'egzmJgnUCTYIlCxD_1722416055782';
  var API_KEY = '7205a6c3883caf95b52db5b534e12ec3';
  var API_IV = '81d7beac44a86f43';
  var IMG_KEY = 'f5d965df75336270';
  var IMG_IV = '97b60394abc2fbe1';
  var M3U8_KEY_HEX = '13d47399bda541b85e55830528d4e66f1791585b2d2216f23215c4c63ebace31';
  var IMG_REFERER = 'https://new.wirqed.cn/';
  var PLAY_UA = 'Mozilla/5.0 (Linux Android 13 HikerView) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36';
  var EMPTY = 'hiker://empty';
  var BRAND = '#F1263B';
  var BRAND_SOFT = '#22F1263B';
  var AMBER = '#D97706';
  var JADE = '#097F78';

  function s(v){ return v === undefined || v === null ? '' : String(v); }
  function trim(v){ return s(v).replace(/^\s+|\s+$/g, ''); }
  function stripTagHash(t){ return trim(s(t).replace(/^[#\s]+/, '')); }
  function fmtPlay(v){
    var txt = trim(s(v));
    if(!txt) return '';
    return /播放$/.test(txt) ? txt : (txt + '播放');
  }
  function stripHtml(t){
    return trim(s(t).replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'));
  }
  function gi(k, d){
    try{
      var v = getItem(k, d === undefined ? '' : String(d));
      return v === undefined || v === null ? (d === undefined ? '' : String(d)) : String(v);
    }catch(e){ return d === undefined ? '' : String(d); }
  }
  function si(k, v){ try{ setItem(k, s(v)); }catch(e){} }
  function ci(k){ try{ clearItem(k); }catch(e){} }
  function decodeQueryVal(v){
    var cur = trim(s(v));
    if(!cur) return '';
    cur = cur.replace(/\+/g, ' ');
    var i, next;
    for(i = 0; i < 2; i++){
      if(!/%[0-9A-Fa-f]{2}/.test(cur)) break;
      try{ next = decodeURIComponent(cur); }catch(e){ break; }
      if(next === cur) break;
      cur = next;
    }
    return trim(cur);
  }
  function readParam(name){
    try{
      if(typeof getParam === 'function'){
        var gp = getParam(name);
        if(gp !== undefined && gp !== null && String(gp) !== '') return decodeQueryVal(gp);
      }
    }catch(e){}
    var u = s(typeof MY_URL === 'undefined' ? '' : MY_URL);
    var re = new RegExp('[?&]' + name + '=([^&#]*)');
    var m = u.match(re);
    return m ? decodeQueryVal(m[1]) : '';
  }
  function hashStr(str){
    var h = 2166136261, x = s(str), i;
    for(i = 0; i < x.length; i++){
      h ^= x.charCodeAt(i);
      h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
    }
    return h.toString(36);
  }
  function pageNum(){
    try{ return Math.max(1, parseInt(typeof MY_PAGE === 'undefined' ? 1 : MY_PAGE, 10) || 1); }catch(e){ return 1; }
  }
  function apiBase(){
    var custom = trim(gi('ttt_api_base', '')).replace(/\/+$/, '');
    return /^https?:\/\//i.test(custom) ? custom : DEFAULT_BASE;
  }

  /* ---------------- Crypto & Protocol (100% Packages.*) ---------------- */
  function _jbytes(text){ return new Packages.java.lang.String(s(text)).getBytes('UTF-8'); }
  function _newBytes(n){ return Packages.java.lang.reflect.Array.newInstance(Packages.java.lang.Byte.TYPE, n); }
  function _bytesToHex(bytes, upper){
    var out = '', i, v;
    for(i = 0; i < bytes.length; i++){
      v = Number(bytes[i]) & 255;
      out += ('0' + v.toString(16)).slice(-2);
    }
    return upper ? out.toUpperCase() : out;
  }
  function _hexToBytes(hex){
    var clean = trim(hex);
    if(!clean || (clean.length % 2) !== 0 || !/^[0-9a-fA-F]+$/.test(clean)) return null;
    var out = _newBytes(clean.length / 2), i, v;
    for(i = 0; i < out.length; i++){
      v = parseInt(clean.substr(i * 2, 2), 16);
      out[i] = v > 127 ? v - 256 : v;
    }
    return out;
  }
  function _digest(alg, text){
    var md = Packages.java.security.MessageDigest.getInstance(alg);
    return _bytesToHex(md.digest(_jbytes(text)), false);
  }
  function _md5(text){ return _digest('MD5', text); }
  function _sha256(text){ return _digest('SHA-256', text); }
  function _aesCfbEncrypt(plain){
    var c = Packages.javax.crypto.Cipher.getInstance('AES/CFB/NoPadding');
    c.init(Packages.javax.crypto.Cipher.ENCRYPT_MODE,
      new Packages.javax.crypto.spec.SecretKeySpec(_jbytes(API_KEY), 'AES'),
      new Packages.javax.crypto.spec.IvParameterSpec(_jbytes(API_IV)));
    return _bytesToHex(c.doFinal(_jbytes(plain)), true);
  }
  function _aesCfbDecrypt(hex){
    var raw = _hexToBytes(hex);
    if(!raw) return '';
    var c = Packages.javax.crypto.Cipher.getInstance('AES/CFB/NoPadding');
    c.init(Packages.javax.crypto.Cipher.DECRYPT_MODE,
      new Packages.javax.crypto.spec.SecretKeySpec(_jbytes(API_KEY), 'AES'),
      new Packages.javax.crypto.spec.IvParameterSpec(_jbytes(API_IV)));
    return String(new Packages.java.lang.String(c.doFinal(raw), 'UTF-8'));
  }
  function _signPayload(dataHex, ts){
    return _md5(_sha256('client=pwa&data=' + dataHex + '&timestamp=' + ts + API_KEY));
  }
  function _deviceId(){
    var v = trim(gi('ttt_pwa_device_id', ''));
    // Migrate legacy random hiker_* ids to attachment's verified oauth id so full videos unlock automatically.
    if(!v || /^hiker_/i.test(v)){
      v = ATTACH_OAUTH_ID;
      si('ttt_pwa_device_id', v);
    }
    return v;
  }
  function api(ep, payload){
    try{
      var p = {
        system_oauth_type: 'pwa',
        system_oauth_id: _deviceId(),
        system_oauth_new_id: '',
        system_version: '3.0.1',
        system_token: '',
        system_app_type: '',
        system_build: '',
        system_build_id: ''
      };
      if(payload && typeof payload === 'object'){
        var keys = Object.keys(payload), i, k;
        for(i = 0; i < keys.length; i++){
          k = keys[i];
          if(payload[k] !== undefined && payload[k] !== null) p[k] = String(payload[k]);
        }
      }
      var dataHex = _aesCfbEncrypt(JSON.stringify(p));
      var ts = String(Math.floor(Date.now() / 1000));
      var sign = _signPayload(dataHex, ts);
      var body = 'client=pwa&timestamp=' + ts + '&data=' + dataHex + '&sign=' + sign;
      var url = apiBase() + '/' + s(ep).replace(/^\/+/, '');
      var raw = fetch(url, {
        method: 'POST',
        timeout: 15000,
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'User-Agent': 'Mozilla/5.0',
          'Cache-Control': 'no-cache'
        },
        body: body
      });
      if(!raw) return null;
      var outer = JSON.parse(s(raw));
      if(!outer || typeof outer.data !== 'string' || !outer.data) return outer;
      var plain = _aesCfbDecrypt(outer.data);
      if(!plain) return null;
      return JSON.parse(plain);
    }catch(e){ return null; }
  }

  /* ---------------- Cover Extraction & Image Decrypt Hook ---------------- */
  function extractCover(item){
    if(!item) return '';
    if(typeof item === 'string'){
      var st = trim(item);
      if(/^https?:\/\//i.test(st)) return st;
      item = { thumb_cover_str: st };
    }
    var fields = ['thumb_cover_str', 'thumb_cover', 'thumb', 'thumbnail', 'img_url', 'cover', 'image', 'pic', 'avatar'];
    var i, val, str, m;
    for(i = 0; i < fields.length; i++){
      val = item[fields[i]];
      if(!val) continue;
      if(typeof val === 'object'){
        val = val.ori || val['720'] || val['360'] || val.url || '';
        if(val && /^https?:\/\//i.test(s(val))) return s(val);
        continue;
      }
      str = trim(s(val));
      if(!str) continue;
      if(/^https?:\/\//i.test(str)) return str;
      m = str.match(/"ori"\s*:\s*"([^"]+)"/) || str.match(/"720"\s*:\s*"([^"]+)"/) || str.match(/"360"\s*:\s*"([^"]+)"/);
      if(m && m[1]) return m[1].replace(/\\\//g, '/');
    }
    return '';
  }

  var _imgHookCache = null;
  function imgHook(){
    if(_imgHookCache !== null) return _imgHookCache;
    try{
      if(typeof $ === 'function' && $('') && typeof $('').image === 'function'){
        _imgHookCache = $('').image(function(){
          var raw = null;
          try{
            var bos = new Packages.java.io.ByteArrayOutputStream();
            var buf = Packages.java.lang.reflect.Array.newInstance(Packages.java.lang.Byte.TYPE, 8192);
            var n = 0;
            while((n = input.read(buf)) > 0) bos.write(buf, 0, n);
            raw = bos.toByteArray();
          }catch(eR){ return input; }
          if(!raw || raw.length < 4) return input;
          var b0 = raw[0] & 255, b1 = raw[1] & 255, b2 = raw[2] & 255, b3 = raw[3] & 255;
          if((b0 === 255 && b1 === 216 && b2 === 255) ||
            (b0 === 137 && b1 === 80 && b2 === 78 && b3 === 71) ||
            (b0 === 71 && b1 === 73 && b2 === 70 && b3 === 56) ||
            (b0 === 66 && b1 === 77) ||
            (raw.length >= 12 && b0 === 82 && b1 === 73 && b2 === 70 && b3 === 70 &&
              (raw[8] & 255) === 87 && (raw[9] & 255) === 69 && (raw[10] & 255) === 66 && (raw[11] & 255) === 80)){
            return new Packages.java.io.ByteArrayInputStream(raw);
          }
          if((raw.length % 16) !== 0) return new Packages.java.io.ByteArrayInputStream(raw);
          try{
            var key = new Packages.java.lang.String('f5d965df75336270').getBytes('UTF-8');
            var iv = new Packages.java.lang.String('97b60394abc2fbe1').getBytes('UTF-8');
            var cipher = Packages.javax.crypto.Cipher.getInstance('AES/CBC/PKCS5Padding');
            cipher.init(Packages.javax.crypto.Cipher.DECRYPT_MODE,
              new Packages.javax.crypto.spec.SecretKeySpec(key, 'AES'),
              new Packages.javax.crypto.spec.IvParameterSpec(iv));
            return new Packages.java.io.ByteArrayInputStream(cipher.doFinal(raw));
          }catch(e){ return new Packages.java.io.ByteArrayInputStream(raw); }
        });
        return _imgHookCache;
      }
    }catch(e){}
    _imgHookCache = '';
    return _imgHookCache;
  }

  function pic(rawUrl){
    var u = extractCover(rawUrl);
    if(!u) return '';
    if(gi('ttt_img', 'aes') === 'raw') return u + '@Referer=' + IMG_REFERER + '@User-Agent=Mozilla/5.0';
    return u + '@Referer=' + IMG_REFERER + '@User-Agent=Mozilla/5.0' + imgHook();
  }
  function preview(rawUrl){
    var clean = extractCover(rawUrl);
    return function(deadline){
      if(!showcase || !showcase.thumb || !clean) return '';
      return showcase.thumb(clean, IMG_KEY, IMG_IV, deadline);
    };
  }

  /* ---------------- Core Playback (Attachment Verified Logic) ---------------- */
  function isPaid(item){
    if(!item) return false;
    return String(item.isfree) === '0' || Number(item.coins || 0) > 0;
  }
  function extractSources(item){
    if(!item) return [];
    var raw = [], seen = {};
    function add(name, url){
      var u = trim(s(url));
      if(!/^https?:\/\//i.test(u) || seen[u]) return;
      seen[u] = 1;
      raw.push({ name: name, url: u });
    }
    function isFullUrl(u){ return /^https?:\/\//i.test(s(u)) && !/10play/i.test(s(u)); }
    var hasHd = !!(item.source_720 || item.source_480);
    // Attachment rule: if source_720 or source_480 exists, those are fake/paid stubs; prefer preview_video.
    // Otherwise source_240 is the real full video.
    if(hasHd){
      add(isFullUrl(item.preview_video) ? '完整正片' : '试看预览', item.preview_video);
      add(isFullUrl(item.source_240) ? '完整正片 240P' : '240P', item.source_240);
      add('480P', item.source_480);
      add('720P', item.source_720);
      add('1080P', item.source_1080);
    } else if(item.source_240){
      add(isFullUrl(item.source_240) ? '完整正片 240P' : '试看 240P', item.source_240);
      add('试看预览', item.preview_video);
      add('原画', item.source_origin);
    } else {
      add(isFullUrl(item.preview_video) ? '完整正片' : '试看预览', item.preview_video);
      add('原画', item.source_origin);
    }
    return raw;
  }
  function rewriteM3u8(txt, baseUrl){
    var originMatch = s(baseUrl).match(/^(https?:\/\/[^\/]+)/i);
    var origin = originMatch ? originMatch[1] : '';
    var dir = s(baseUrl).replace(/[?#].*$/, '').replace(/[^\/]*$/, '');
    var lines = s(txt).split(/\r?\n/), out = [], i, ln;
    function toAbs(u){
      u = trim(u);
      if(/^https?:\/\//i.test(u)) return u;
      if(u.indexOf('//') === 0) return 'https:' + u;
      if(u.charAt(0) === '/') return origin + u;
      return dir + u;
    }
    for(i = 0; i < lines.length; i++){
      ln = trim(lines[i]);
      if(!ln){ out.push(''); continue; }
      if(ln.indexOf('#EXT-X-KEY') === 0 || ln.indexOf('#EXT-X-MAP') === 0){
        ln = ln.replace(/URI="([^"]+)"/i, function(_, u){ return 'URI="' + toAbs(u) + '"'; });
        out.push(ln);
      } else if(ln.charAt(0) === '#'){
        out.push(ln);
      } else {
        out.push(toAbs(ln));
      }
    }
    return out.join('\n');
  }
  function decryptM3u8Hex(hexBody){
    var m = trim(hexBody).match(/^([0-9a-fA-F]{32})([0-9a-fA-F]+)$/);
    if(!m) return '';
    try{
      var key = _hexToBytes(M3U8_KEY_HEX);
      var iv = _hexToBytes(m[1]);
      var ct = _hexToBytes(m[2]);
      if(!key || !iv || !ct) return '';
      var c = Packages.javax.crypto.Cipher.getInstance('AES/CFB/NoPadding');
      c.init(Packages.javax.crypto.Cipher.DECRYPT_MODE,
        new Packages.javax.crypto.spec.SecretKeySpec(key, 'AES'),
        new Packages.javax.crypto.spec.IvParameterSpec(iv));
      return String(new Packages.java.lang.String(c.doFinal(ct), 'UTF-8'));
    }catch(e){ return ''; }
  }
  function writeLocalM3u8(content, key){
    var hikerPath = 'hiker://files/cache/ttt_play_' + hashStr(key) + '.m3u8';
    try{
      if(typeof getPath === 'function' && typeof Packages !== 'undefined' && Packages.java){
        var realPath = s(getPath(hikerPath) || '').replace(/^file:\/\//i, '');
        if(realPath){
          var f = new Packages.java.io.File(realPath);
          var parent = f.getParentFile();
          if(parent && !parent.exists()) parent.mkdirs();
          var fos = new Packages.java.io.FileOutputStream(f);
          try{ fos.write(_jbytes(content)); fos.flush(); }finally{ try{ fos.close(); }catch(_c){} }
          if(f.exists() && Number(f.length()) > 20) return 'file://' + realPath;
        }
      }
    }catch(je){}
    try{
      if(typeof writeFile === 'function' && typeof getPath === 'function'){
        writeFile(hikerPath, content);
        var p = s(getPath(hikerPath) || '');
        if(p) return p.indexOf('file://') === 0 ? p : ('file://' + p);
      }
    }catch(e){}
    return '';
  }
  function resolvePlayUrl(rawUrl){
    var u = trim(s(rawUrl));
    if(!u) return 'toast://播放地址为空';
    if(/\.m3u8(\?|$)/i.test(u)) return u + '#isVideo=true#';
    var html = '';
    try{
      html = s(fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 12000 }) || '');
    }catch(e){ html = ''; }
    if(html && html.indexOf('#EXTM3U') >= 0) return u + '#isVideo=true#';
    if(html && html.length < 200000 && /^([0-9a-fA-F]{32})/.test(trim(html))){
      var plain = decryptM3u8Hex(html);
      if(plain && plain.indexOf('#EXTM3U') >= 0){
        var fixed = rewriteM3u8(plain, u);
        var localU = writeLocalM3u8(fixed, u);
        if(localU) return localU + '#isVideo=true#';
      }
    }
    return u + '#isVideo=true#';
  }
  function play(vid, lineIdx){
    vid = trim(s(vid));
    if(!vid) return 'toast://缺少作品编号';
    var res = api('/api/MvDetail/detail', { id: vid });
    var item = (res && res.data && res.data.detail) || null;
    if(!item) return 'toast://获取播放信息失败，请重试';
    var sources = extractSources(item);
    if(!sources.length) return 'toast://该作品暂无可用播放线路';
    var idx = parseInt(lineIdx, 10);
    if(isNaN(idx) || idx < 0 || idx >= sources.length) idx = 0;
    return resolvePlayUrl(sources[idx].url);
  }
  function playDirectLazy(rawUrl){
    return $(EMPTY + '#noLoading#').lazyRule(function(u){
      try{ return $.require('ttt').resolvePlayUrl(u); }catch(e){ return 'toast://播放失败：' + String(e && e.message || e); }
    }, s(rawUrl));
  }
  function playLazy(vid, idx){
    return $(EMPTY + '#noLoading#').lazyRule(function(id, i){
      try{ return $.require('ttt').play(id, i); }catch(e){ return 'toast://播放失败：' + String(e && e.message || e); }
    }, s(vid), Number(idx || 0));
  }

  /* ---------------- Dynamic Categories & Tags ---------------- */
  function _defaultTabs(){
    return [
      { id: 11, name: '今日头条', type: 'featured', api: '/api/MvList/featured', params: { tabId: 11 } },
      { id: 10, name: '最新', type: 'featured', api: '/api/MvList/featured', params: { tabId: 10 } },
      { id: -2, name: '推荐', type: 'recommend', api: '/api/MvList/recommend', params: {} },
      { id: 4, name: '国产', type: 'featured', api: '/api/MvList/featured', params: { tabId: 4 } },
      { id: 1, name: '日韩', type: 'featured', api: '/api/MvList/featured', params: { tabId: 1 } },
      { id: 2, name: '欧美', type: 'featured', api: '/api/MvList/featured', params: { tabId: 2 } },
      { id: 5, name: '经典三级', type: 'featured', api: '/api/MvList/featured', params: { tabId: 5 } },
      { id: 12, name: '动漫CG', type: 'featured', api: '/api/MvList/featured', params: { tabId: 12 } },
      { id: 6, name: '伦理精选', type: 'featured', api: '/api/MvList/featured', params: { tabId: 6 } },
      { id: -3, name: '精选AV', type: 'featuredAv', api: '/api/MvList/featuredAv', params: {} },
      { id: -4, name: '小视频', type: 'small', api: '/api/MvList/small', params: {} },
      { id: -5, name: '合集精选', type: 'compilation', api: '/api/compilation/list', params: { sort: 'hot' } }
    ];
  }
  function videoTabs(){
    var cached = gi('ttt_tabs_cache', '');
    if(cached){
      try{
        var parsed = JSON.parse(cached);
        if(Array.isArray(parsed) && parsed.length) return parsed;
      }catch(e){}
    }
    var r = api('/api/tab/list', {});
    var out = [], i, x;
    if(r && Array.isArray(r.data)){
      for(i = 0; i < r.data.length; i++){
        x = r.data[i];
        if(!x || x.type === 'follow' || !x.name) continue;
        out.push({
          id: x.id,
          name: stripTagHash(x.name),
          type: s(x.type || 'featured'),
          api: s(x.api || '/api/MvList/featured'),
          params: x.params || {}
        });
      }
    }
    if(out.length){
      if(!out.some(function(t){ return t.type === 'featuredAv'; })){
        out.push({ id: -3, name: '精选AV', type: 'featuredAv', api: '/api/MvList/featuredAv', params: {} });
      }
      if(!out.some(function(t){ return t.type === 'compilation'; })){
        out.push({ id: -5, name: '合集精选', type: 'compilation', api: '/api/compilation/list', params: { sort: 'hot' } });
      }
      si('ttt_tabs_cache', JSON.stringify(out));
      return out;
    }
    return _defaultTabs();
  }
  function vlogTags(){
    var cached = gi('ttt_vlog_tags', '');
    if(cached){
      try{
        var arr = JSON.parse(cached);
        if(Array.isArray(arr) && arr.length) return arr;
      }catch(e){}
    }
    var r = api('/api/home/getOpenAdsAndVersion', {});
    var raw = (r && r.data && Array.isArray(r.data.vlog_nav_find_tag)) ? r.data.vlog_nav_find_tag : [];
    var out = [], i;
    for(i = 0; i < raw.length; i++){
      if(raw[i] && raw[i].name && raw[i].value){
        out.push({ name: stripTagHash(raw[i].name), value: s(raw[i].value) });
      }
    }
    if(out.length){
      si('ttt_vlog_tags', JSON.stringify(out));
      return out;
    }
    return [
      { name: '最新', value: 'newest' },
      { name: '最热', value: 'hottest' },
      { name: '原创', value: '原创' },
      { name: '自拍', value: '自拍' },
      { name: '诱惑女神', value: '诱惑女神' },
      { name: '萝莉', value: '萝莉' }
    ];
  }
  function normalizeTags(rawTags){
    var out = [], seen = {}, i, name;
    var arr = Array.isArray(rawTags) ? rawTags : (typeof rawTags === 'string' ? rawTags.split(/[,，\s]+/) : []);
    for(i = 0; i < arr.length; i++){
      name = stripTagHash(typeof arr[i] === 'object' ? (arr[i] && (arr[i].name || arr[i].title)) : arr[i]);
      if(!name || seen[name]) continue;
      seen[name] = 1;
      out.push(name);
    }
    return out;
  }

  /* ---------------- Cards & Helpers ---------------- */
  function extractList(res){
    var d = res && res.data;
    if(Array.isArray(d)) return d;
    if(d && Array.isArray(d.list)) return d.list;
    if(d && Array.isArray(d.data)) return d.data;
    return [];
  }
  function isSpamPost(p){
    var txt = s(p && (p.content || p.title || ''));
    return /全国上门|高端外围|一企聊|约炮下载|同城约炮/.test(txt);
  }
  function card(it){
    if(!it || !it.id) return null;
    var vid = s(it.id);
    var paid = isPaid(it);
    var coins = Number(it.coins || 0);
    var title = s(it.title || it.name || vid);
    var badge = paid ? (coins > 0 ? ('[付费' + coins + '币] ') : '[付费] ') : (it.source_240 && !it.source_720 && !it.source_480 ? '[免费] ' : '');
    var parts = [];
    if(it.duration_str) parts.push(s(it.duration_str));
    if(it.count_play_str || it.views_count_str) parts.push(fmtPlay(it.count_play_str || it.views_count_str));
    if(it.refresh_at) parts.push(s(it.refresh_at).slice(0, 10));
    var coverRaw = extractCover(it);
    return {
      id: vid,
      title: badge + title,
      rawTitle: title,
      pic: pic(coverRaw),
      coverRaw: coverRaw,
      thumb: preview(coverRaw),
      desc: parts.join(' · '),
      paid: paid,
      url: 'hiker://page/work?rule=&simple=true&vid=' + encodeURIComponent(vid)
    };
  }
  function browseLink(spec){
    return $('hiker://empty?p=fypage&kind=' + encodeURIComponent(s(spec.kind)) + '&id=' + encodeURIComponent(s(spec.id || ''))).rule(function(raw){
      $.require('ttt').browse(JSON.parse(raw));
    }, JSON.stringify(spec));
  }
  function searchLink(kw){
    return $('hiker://empty?kw=' + encodeURIComponent(s(kw)) + '&p=fypage').rule(function(q){
      $.require('ttt').search(q);
    }, s(kw));
  }
  function subDetailLink(kind, id, title){
    return 'hiker://page/work?rule=&simple=true&kind=' + encodeURIComponent(kind) + '&id=' + encodeURIComponent(s(id)) + '&title=' + encodeURIComponent(s(title || ''));
  }
  function creatorLink(uuid, nickname, avatar){
    return browseLink({ kind: 'creator', id: s(uuid), title: s(nickname || '创作者'), pic: extractCover(avatar || '') });
  }
  function choiceLazy(key, val){
    return $(EMPTY + '#noLoading#').lazyRule(function(k, v){
      putMyVar(k, v);
      refreshPage(true);
      return 'hiker://empty';
    }, key, s(val));
  }
  function filterFree(list){
    if(gi('ttt_free_only', '0') !== '1') return list;
    return list.filter(function(it){ return it && !isPaid(it); });
  }

  /* ---------------- Home ---------------- */
  function home(){
    var pg = pageNum();
    if(pg > 1){ setResult([]); return; }
    setPageTitle('汤头条');
    var homeFeeds = [
      { title: '今日头条', id: 11, ep: '/api/MvList/featured', params: { tabId: 11, page: 1 } },
      { title: '国产精选', id: 4, ep: '/api/MvList/featured', params: { tabId: 4, page: 1 } },
      { title: '日韩热播', id: 1, ep: '/api/MvList/featured', params: { tabId: 1, page: 1 } },
      { title: '动漫CG', id: 12, ep: '/api/MvList/featured', params: { tabId: 12, page: 1 } }
    ];
    var sections = [], i, f, r, arr, cards, j, c;
    for(i = 0; i < homeFeeds.length; i++){
      f = homeFeeds[i];
      r = api(f.ep, f.params);
      arr = filterFree(extractList(r));
      cards = [];
      for(j = 0; j < arr.length; j++){
        c = card(arr[j]);
        if(c) cards.push(c);
      }
      if(cards.length){
        sections.push({
          title: f.title,
          url: browseLink({ kind: 'tab', id: f.id, title: f.title, ep: f.ep, params: { tabId: f.id } }),
          items: cards
        });
      }
    }
    shelf.homeRows({ tabs: videoTabs(), sections: sections });
  }

  /* ---------------- Search ---------------- */
  function search(query){
    var kw = decodeQueryVal(query);
    if(!kw){ try{ if(typeof MY_KEYWORD !== 'undefined' && MY_KEYWORD) kw = decodeQueryVal(MY_KEYWORD); }catch(e){} }
    if(!kw) kw = readParam('kw') || readParam('s') || readParam('word') || readParam('q');
    if(!kw){ setResult([]); return; }
    var pg = pageNum();
    if(pg === 1) setPageTitle('搜索 · ' + kw);
    var res = api('/api/MvSearch/video', { page: pg, size: 15, keyword: kw });
    var arr = filterFree(extractList(res)), items = [], i, c;
    for(i = 0; i < arr.length; i++){
      c = card(arr[i]);
      if(c) items.push(c);
    }
    shelf.results({ items: items, keyword: kw });
  }

  /* ---------------- Browse (All Categories, Sub-channels, Rank, Creator) ---------------- */
  function browse(spec){
    spec = spec || { kind: 'directory', title: '全分类' };
    var kind = s(spec.kind || 'directory');
    var pg = pageNum();
    var first = pg === 1;
    var rows = [];
    if(first) setPageTitle(stripTagHash(spec.title || '汤头条'));

    if(kind === 'directory'){
      if(first){
        var tabs = videoTabs();
        shelf.heading(rows, '视频频道');
        var i, t;
        for(i = 0; i < tabs.length; i++){
          t = tabs[i];
          rows.push({
            title: stripTagHash(t.name),
            col_type: 'text_3',
            url: t.type === 'small'
              ? browseLink({ kind: 'small', id: 'small', title: '小视频' })
              : browseLink({ kind: 'tab', id: t.id, title: t.name, ep: t.api, params: t.params || {} })
          });
        }
        rows.push({ col_type: 'line_blank' });
        shelf.heading(rows, '内容专区');
        var zones = [
          ['排行榜', { kind: 'rank', id: 'all', title: '创作者排行榜' }],
          ['创作者', { kind: 'rank', id: 'all', title: '精选创作者' }],
          ['美图', { kind: 'picture', id: '15', title: '美图' }],
          ['漫画', { kind: 'comic', id: '1', title: '漫画' }],
          ['小说', { kind: 'novel', id: '1', title: '小说' }],
          ['有声', { kind: 'audio', id: '3', title: '有声' }],
          ['社区', { kind: 'community', id: '0', title: '社区' }],
          ['合集', { kind: 'tab', id: 'comp', title: '合集精选', ep: '/api/compilation/list', params: { sort: 'hot' } }]
        ];
        for(i = 0; i < zones.length; i++){
          rows.push({ title: zones[i][0], col_type: 'text_4', url: browseLink(zones[i][1]) });
        }
        rows.push({ col_type: 'line_blank' });
        shelf.heading(rows, '小视频标签');
        var vtags = vlogTags();
        for(i = 0; i < vtags.length; i++){
          shelf.button(rows, stripTagHash(vtags[i].name), browseLink({ kind: 'small', id: vtags[i].value, title: vtags[i].name }));
        }
      }
      setResult(rows);
      return;
    }

    if(kind === 'small'){
      var sk = 'ttt.small.tag';
      var curTag = getMyVar(sk, s(spec.id && spec.id !== 'small' ? spec.id : 'newest'));
      if(first){
        var tags = vlogTags(), ti;
        for(ti = 0; ti < tags.length; ti++){
          shelf.button(rows, stripTagHash(tags[ti].name), choiceLazy(sk, tags[ti].value), curTag === tags[ti].value ? BRAND : '');
        }
        rows.push({ col_type: 'line_blank' });
      }
      var sr = api('/api/MvList/smallVideoByTag', { page: pg, tag: curTag });
      var sArr = filterFree(extractList(sr)), si0, sc;
      for(si0 = 0; si0 < sArr.length; si0++){
        sc = card(sArr[si0]);
        if(sc) shelf.card(rows, sc);
      }
      if(first && !sArr.length) rows.push({ title: '暂无小视频内容', desc: '请切换上方标签或下拉刷新', col_type: 'text_1', url: EMPTY });
      setResult(rows);
      return;
    }

    if(kind === 'rank'){
      if(!first){ setResult([]); return; }
      var rk = api('/api/RankList/getPlayRank', { type: 'all' });
      var rArr = extractList(rk), ri, u;
      shelf.heading(rows, '创作者播放榜');
      for(ri = 0; ri < rArr.length; ri++){
        u = rArr[ri];
        if(!u) continue;
        rows.push({
          title: (ri + 1) + '  ·  ' + s(u.nickname || u.name || '创作者'),
          desc: s(u.plays_str || u.count_play_str || '点击查看作品'),
          pic_url: pic(u.thumb || u.avatar || ''),
          col_type: 'movie_1_left_pic',
          url: creatorLink(u.uuid || u.uid || u.id, u.nickname, u.thumb || u.avatar),
          extra: { lineVisible: false }
        });
      }
      if(!rArr.length) rows.push({ title: '排行榜暂时为空', desc: '请下拉刷新重试', col_type: 'text_1', url: EMPTY });
      setResult(rows);
      return;
    }

    if(kind === 'creator'){
      var ck = 'ttt.cr.' + hashStr(s(spec.id));
      var lastId = first ? '0' : s(getMyVar(ck, '0'));
      if(first){
        var entry = { id: s(spec.id), type: 'u', title: s(spec.title), pic: s(spec.pic || ''), desc: '创作者 · 精选作品', thumb: preview(spec.pic || '') };
        shelf.poster(rows, { entry: entry, poster: { title: entry.title, pic: pic(entry.pic), desc: entry.desc, url: EMPTY } });
        shelf.toolbar(rows, entry);
      }
      var cr = api('/api/Creator/featured', { uuid: s(spec.id), lastId: lastId, limit: 15 });
      var cArr = filterFree(extractList(cr)), ci0, cc;
      for(ci0 = 0; ci0 < cArr.length; ci0++){
        cc = card(cArr[ci0]);
        if(cc) shelf.card(rows, cc);
      }
      if(cArr.length){
        putMyVar(ck, s(cArr[cArr.length - 1].id || '0'));
      }
      if(first && !cArr.length) rows.push({ title: '暂无创作者作品', col_type: 'text_1', url: EMPTY });
      setResult(rows);
      return;
    }

    if(kind === 'picture' || kind === 'comic' || kind === 'novel' || kind === 'audio'){
      var hRes = api('/api/' + kind + '/home', {});
      var hTabs = (hRes && Array.isArray(hRes.data)) ? hRes.data.filter(function(x){ return x && x.type !== 'follow' && x.api_list; }) : [];
      var tk = 'ttt.sub.' + kind;
      var defTab = hTabs.length ? s(hTabs[0].id) : s(spec.id || '1');
      var curTabId = getMyVar(tk, defTab);
      var chosen = hTabs[0] || null, hi;
      for(hi = 0; hi < hTabs.length; hi++){
        if(s(hTabs[hi].id) === curTabId){ chosen = hTabs[hi]; break; }
      }
      if(first && hTabs.length){
        for(hi = 0; hi < hTabs.length && hi < 12; hi++){
          shelf.button(rows, stripTagHash(hTabs[hi].name), choiceLazy(tk, hTabs[hi].id), chosen && s(chosen.id) === s(hTabs[hi].id) ? BRAND : '');
        }
        rows.push({ col_type: 'line_blank' });
      }
      var listEp = chosen && chosen.api_list ? s(chosen.api_list) : ('/api/' + kind + '/construct');
      var listParams = {};
      if(chosen && chosen.params_list && typeof chosen.params_list === 'object'){
        var pks = Object.keys(chosen.params_list), pk0;
        for(pk0 = 0; pk0 < pks.length; pk0++) listParams[pks[pk0]] = chosen.params_list[pks[pk0]];
      } else {
        listParams.id = curTabId;
      }
      listParams.page = pg;
      var lr = api(listEp, listParams);
      var blocks = extractList(lr), bi, blk, bItems, ii, it, name, cov, desc;
      var shown = 0;
      for(bi = 0; bi < blocks.length; bi++){
        blk = blocks[bi];
        if(!blk) continue;
        bItems = Array.isArray(blk.list) ? blk.list : (Array.isArray(blk.items) ? blk.items : null);
        if(bItems && bItems.length){
          if(first && blk.title) shelf.heading(rows, stripTagHash(blk.title));
          for(ii = 0; ii < bItems.length; ii++){
            it = bItems[ii];
            if(!it || !it.id) continue;
            name = s(it.title || it.name || it.id);
            cov = pic(extractCover(it));
            desc = stripHtml(it.category_title || it.author || it.desc || it.description || '').slice(0, 40);
            rows.push({
              title: name, desc: desc, pic_url: cov,
              col_type: kind === 'novel' ? 'movie_1_left_pic' : ('movie_' + (kind === 'picture' || kind === 'comic' ? 3 : 2)),
              url: subDetailLink(kind, it.id, name),
              extra: { lineVisible: false }
            });
            shown++;
          }
          if(first) rows.push({ col_type: 'line_blank' });
        } else if(blk.id){
          name = s(blk.title || blk.name || blk.id);
          cov = pic(extractCover(blk));
          desc = stripHtml(blk.category_title || blk.author || blk.desc || blk.description || '').slice(0, 40);
          rows.push({
            title: name, desc: desc, pic_url: cov,
            col_type: kind === 'novel' ? 'movie_1_left_pic' : 'movie_3',
            url: subDetailLink(kind, blk.id, name),
            extra: { lineVisible: false }
          });
          shown++;
        }
      }
      if(first && !shown) rows.push({ title: '当前频道暂未加载到内容', desc: '请切换标签或下拉刷新', col_type: 'text_1', url: EMPTY });
      setResult(rows);
      return;
    }

    if(kind === 'community'){
      var cRes = api('/api/community/home', {});
      var cTabs = (cRes && Array.isArray(cRes.data)) ? cRes.data.filter(function(x){ return x && x.api_list && x.api_list.indexOf('follow') < 0; }) : [];
      var ctk = 'ttt.comm.tab';
      var curCid = getMyVar(ctk, cTabs.length ? s(cTabs[0].id) : '0');
      var cChosen = cTabs[0] || null, ci;
      for(ci = 0; ci < cTabs.length; ci++){
        if(s(cTabs[ci].id) === curCid){ cChosen = cTabs[ci]; break; }
      }
      if(first && cTabs.length){
        for(ci = 0; ci < cTabs.length; ci++){
          shelf.button(rows, stripTagHash(cTabs[ci].name), choiceLazy(ctk, cTabs[ci].id), cChosen && s(cChosen.id) === s(cTabs[ci].id) ? BRAND : '');
        }
        rows.push({ col_type: 'line_blank' });
      }
      var cEp = cChosen && cChosen.api_list ? s(cChosen.api_list) : '/api/community/list_post2';
      var cParams = {};
      if(cChosen && cChosen.params_list && typeof cChosen.params_list === 'object'){
        var cpks = Object.keys(cChosen.params_list), cpk;
        for(cpk = 0; cpk < cpks.length; cpk++) cParams[cpks[cpk]] = cChosen.params_list[cpks[cpk]];
      }
      cParams.page = pg;
      var cr2 = api(cEp, cParams);
      var posts = extractList(cr2), pi, p, pTitle, pCov, pDesc, pShown = 0;
      for(pi = 0; pi < posts.length; pi++){
        p = posts[pi];
        if(!p || !p.id || isSpamPost(p)) continue;
        pTitle = stripHtml(p.title || p.content || '社区动态').slice(0, 48);
        pCov = pic(extractCover(p) || (Array.isArray(p.medias) && p.medias[0] && (p.medias[0].media_url_full || p.medias[0].thumb || p.medias[0].img_url)));
        pDesc = (p.user && p.user.nickname ? (s(p.user.nickname) + ' · ') : '') + (p.like_num || 0) + '赞 · ' + (p.comment_num || 0) + '评';
        rows.push({
          title: pTitle, desc: pDesc, pic_url: pCov,
          col_type: pCov ? 'movie_1_left_pic' : 'text_1',
          url: subDetailLink('post', p.id, pTitle),
          extra: { lineVisible: false }
        });
        pShown++;
      }
      if(first && !pShown) rows.push({ title: '暂无社区动态', desc: '请下拉刷新重试', col_type: 'text_1', url: EMPTY });
      setResult(rows);
      return;
    }

    // Default video tab / featuredAv / recommend / compilation
    var ep = s(spec.ep || '/api/MvList/featured');
    var q = {};
    if(spec.params && typeof spec.params === 'object'){
      var qks = Object.keys(spec.params), qk;
      for(qk = 0; qk < qks.length; qk++) q[qks[qk]] = spec.params[qks[qk]];
    }
    q.page = pg;
    if(ep.indexOf('compilation') >= 0){
      var compRes = api(ep, q);
      var comps = extractList(compRes), mi, cm;
      for(mi = 0; mi < comps.length; mi++){
        cm = comps[mi];
        if(!cm || !cm.id) continue;
        rows.push({
          title: s(cm.title || cm.name),
          desc: s(cm.desc || cm.sub_title || '精选合集'),
          pic_url: pic(extractCover(cm)),
          col_type: 'movie_2',
          url: searchLink(s(cm.title || cm.name).slice(0, 10)),
          extra: { lineVisible: false }
        });
      }
      if(first && !comps.length) rows.push({ title: '暂无合集', col_type: 'text_1', url: EMPTY });
      setResult(rows);
      return;
    }
    var tr = api(ep, q);
    var tArr = filterFree(extractList(tr)), ti0, tc;
    for(ti0 = 0; ti0 < tArr.length; ti0++){
      tc = card(tArr[ti0]);
      if(tc) shelf.card(rows, tc);
    }
    if(first && !tArr.length) rows.push({ title: '当前分类暂无内容', desc: '请下拉刷新重试', col_type: 'text_1', url: EMPTY });
    setResult(rows);
  }

  /* ---------------- Detail Pages (Video / Picture / Comic / Novel / Audio / Post) ---------------- */
  function _subDetail(kind, id, titleArg){
    var rows = [];
    setPageTitle(titleArg || '详情');
    if(kind === 'post'){
      var pr = api('/api/community/post_detail', { id: id });
      var pd = pr && pr.data;
      if(!pd){ setResult([{ title: '帖子加载失败', col_type: 'text_1', url: EMPTY }]); return; }
      var pt = stripHtml(pd.title || pd.content || '社区动态');
      setPageTitle(pt.slice(0, 24));
      shelf.heading(rows, (pd.user && pd.user.nickname) ? s(pd.user.nickname) : '社区动态');
      if(pt) rows.push({ title: pt.slice(0, 3000), col_type: 'long_text', url: EMPTY });
      var medias = Array.isArray(pd.medias) ? pd.medias : [], mi, m;
      for(mi = 0; mi < medias.length; mi++){
        m = medias[mi];
        if(!m) continue;
        if(Number(m.type) === 2 && m.media_url_full){
          rows.push({
            title: '▶ 播放帖子视频',
            col_type: 'text_center_1',
            url: playDirectLazy(m.media_url_full),
            extra: { backgroundColor: BRAND_SOFT, lineVisible: false }
          });
        } else if(m.media_url_full || m.img_url){
          rows.push({ pic_url: pic(m.media_url_full || m.img_url), col_type: 'pic_1_full', url: EMPTY });
        }
      }
      setResult(rows);
      return;
    }
    var ep = { picture: '/api/picture/detail', comic: '/api/comic/detail', novel: '/api/novel/detail', audio: '/api/audio/detail' }[kind];
    if(!ep){ setResult([{ title: '未知内容类型', col_type: 'text_1', url: EMPTY }]); return; }
    var r = api(ep, { id: id });
    var data = r && r.data;
    var obj = (data && data.detail) || data || {};
    var name = s(obj.title || obj.name || titleArg || id);
    setPageTitle(name);
    rows.push({
      title: name,
      desc: stripHtml(obj.category_title || obj.author || obj.desc || obj.description || '').slice(0, 140),
      pic_url: pic(extractCover(obj)),
      col_type: 'movie_1_vertical_pic_blur',
      url: EMPTY
    });
    if(kind === 'novel'){
      var cr = api('/api/novel/chaptersList', { id: id, page: 1, limit: 30 });
      var chs = extractList(cr), ci, ch;
      if(chs.length){
        shelf.heading(rows, '章节列表 · ' + chs.length);
        for(ci = 0; ci < chs.length; ci++){
          ch = chs[ci];
          rows.push({ title: s(ch.name || ch.title || ('第' + (ci + 1) + '章')), col_type: 'text_2', url: EMPTY });
        }
      }
      if(obj.description || obj.content){
        rows.push({ title: stripHtml(obj.content || obj.description).slice(0, 3000), col_type: 'long_text', url: EMPTY });
      }
    } else if(kind === 'audio'){
      var aUrl = obj.audio_url || obj.url || obj.source || (Array.isArray(obj.episodes) && obj.episodes[0] && obj.episodes[0].url) || '';
      if(aUrl){
        rows.push({
          title: '▶ 播放音频',
          col_type: 'text_center_1',
          url: playDirectLazy(aUrl),
          extra: { backgroundColor: BRAND_SOFT, lineVisible: false }
        });
      } else {
        rows.push({ title: '暂无可直接播放的音频地址', col_type: 'text_1', url: EMPTY });
      }
    } else {
      var imgs = obj.images || obj.pics || (data && data.images) || obj.chapter_images || [], ii, iu;
      if(Array.isArray(imgs) && imgs.length){
        for(ii = 0; ii < imgs.length; ii++){
          iu = extractCover(imgs[ii]);
          if(iu) rows.push({ pic_url: pic(iu), col_type: 'pic_1_full', url: EMPTY });
        }
      } else if(extractCover(obj)){
        rows.push({ pic_url: pic(extractCover(obj)), col_type: 'pic_1_full', url: EMPTY });
      }
    }
    setResult(rows);
  }

  function detail(vidArg){
    var kind = !vidArg ? readParam('kind') : '';
    var subId = !vidArg ? readParam('id') : '';
    if(kind && kind !== 'video' && subId){
      _subDetail(kind, subId, readParam('title'));
      return;
    }
    var vid = trim(s(vidArg || readParam('vid') || subId));
    if(!vid){
      setResult([{ title: '缺少作品编号', col_type: 'text_1', url: EMPTY }]);
      return;
    }
    var res = api('/api/MvDetail/detail', { id: vid });
    var root = (res && res.data) || null;
    var d = root && root.detail;
    if(!d){
      setResult([{ title: '作品详情加载失败', desc: '请检查网络或下拉刷新重试', col_type: 'text_1', url: EMPTY }]);
      return;
    }
    var title = s(d.title || vid);
    setPageTitle(title);
    var paid = isPaid(d);
    var sources = extractSources(d);
    var hasFull = sources.length > 0 && !/10play/i.test(sources[0].url);
    var meta = [];
    meta.push(hasFull ? '完整正片' : (paid ? (Number(d.coins || 0) > 0 ? ('付费 ' + d.coins + '币') : '付费试看') : '免费完整版'));
    if(d.duration_str) meta.push(s(d.duration_str));
    if(d.count_play_str || d.views_count_str) meta.push(fmtPlay(d.count_play_str || d.views_count_str));
    if(d.refresh_at) meta.push(s(d.refresh_at).slice(0, 10));
    var coverRaw = extractCover(d);
    var entry = {
      id: vid, type: 'v', title: title, pic: coverRaw, coverRaw: coverRaw,
      thumb: preview(coverRaw), desc: meta.join(' · ')
    };
    var rows = [];
    shelf.poster(rows, { entry: entry, poster: { title: title, pic: pic(coverRaw), desc: meta.join(' · '), url: playLazy(vid, 0) } });

    if(d.member && d.member.nickname){
      rows.push({
        title: '创作者 · ' + s(d.member.nickname),
        desc: '查看全部作品',
        col_type: 'text_icon',
        pic_url: 'hiker://images/icon_right5',
        url: d.member.uuid ? creatorLink(d.member.uuid, d.member.nickname, d.member.thumb || d.member.avatar) : searchLink(d.member.nickname)
      });
    }

    var tags = normalizeTags(d.tags);
    if(tags.length){
      var ti;
      for(ti = 0; ti < tags.length && ti < 12; ti++){
        if(ti && (ti % 4) === 0) rows.push({ col_type: 'blank_block' });
        shelf.button(rows, tags[ti], searchLink(tags[ti]));
      }
      rows.push({ col_type: 'line_blank' });
    }

    shelf.toolbar(rows, entry);

    if(sources.length){
      rows.push({
        title: '▶ 立即播放 · ' + sources[0].name,
        url: playLazy(vid, 0),
        col_type: 'text_center_1',
        extra: { backgroundColor: BRAND_SOFT, lineVisible: false }
      });
      var si0;
      for(si0 = 0; si0 < sources.length; si0++){
        rows.push({
          title: sources[si0].name,
          url: playLazy(vid, si0),
          col_type: 'scroll_button',
          extra: { backgroundColor: si0 === 0 ? BRAND_SOFT : '#0F808080', lineVisible: false }
        });
      }
      rows.push({ col_type: 'line_blank' });
    } else {
      rows.push({ title: '暂无可用播放线路', desc: '可尝试返回刷新', col_type: 'text_1', url: EMPTY });
    }

    if(d.desc){
      shelf.intro(rows, { entry: entry, intro: stripHtml(d.desc) });
    }

    var comments = Array.isArray(root.comment) ? root.comment : [];
    if(comments.length){
      shelf.heading(rows, '热门评论 · ' + comments.length);
      var cmI, cm;
      for(cmI = 0; cmI < comments.length && cmI < 6; cmI++){
        cm = comments[cmI];
        if(!cm) continue;
        rows.push({
          title: (cm.user && cm.user.nickname ? (s(cm.user.nickname) + '：') : '') + stripHtml(cm.comment || cm.content || '').slice(0, 160),
          col_type: 'text_1',
          url: EMPTY
        });
      }
    }

    var recs = Array.isArray(root.recommend) ? root.recommend : [];
    if(recs.length){
      shelf.heading(rows, '相关推荐');
      var rcI, rc;
      for(rcI = 0; rcI < recs.length && rcI < 8; rcI++){
        rc = card(recs[rcI]);
        if(rc) shelf.card(rows, rc, 2);
      }
    }
    setResult(rows);
  }

  /* ---------------- Self-test & Diagnostics ---------------- */
  function selftest(){
    setPageTitle('汤头条自检');
    var tabs = videoTabs();
    var r = api('/api/MvList/featured', { tabId: 11, page: 1 });
    var arr = extractList(r);
    setResult([
      { title: '接口地址：' + apiBase(), col_type: 'text_1', url: EMPTY },
      { title: '动态频道：' + tabs.length + ' 个', col_type: 'text_1', url: EMPTY },
      { title: '今日头条：' + arr.length + ' 条', col_type: 'text_1', url: EMPTY },
      { title: '封面解密：' + (gi('ttt_img', 'aes') === 'raw' ? '直连' : 'AES-128-CBC 解密'), col_type: 'text_1', url: EMPTY },
      { title: '免费筛选：' + (gi('ttt_free_only', '0') === '1' ? '仅免费完整版' : '全部内容'), col_type: 'text_1', url: EMPTY }
    ]);
  }
  function diag(){
    setPageTitle('汤头条网络诊断');
    setResult([
      { title: '协议版本：PWA AES-256-CFB（独立运行）', col_type: 'text_1', url: EMPTY },
      { title: '接口节点：' + apiBase(), col_type: 'text_1', url: EMPTY },
      { title: '封面节点：' + IMG_REFERER, col_type: 'text_1', url: EMPTY },
      { title: '设备编号：' + _deviceId().slice(-10), col_type: 'text_1', url: EMPTY }
    ]);
  }

  return {
    home: home,
    search: search,
    browse: browse,
    detail: detail,
    play: play,
    resolvePlayUrl: resolvePlayUrl,
    api: api,
    videoTabs: videoTabs,
    vlogTags: vlogTags,
    normalizeTags: normalizeTags,
    extractCover: extractCover,
    extractSources: extractSources,
    rewriteM3u8: rewriteM3u8,
    pic: pic,
    preview: preview,
    card: card,
    browseLink: browseLink,
    searchLink: searchLink,
    selftest: selftest,
    diag: diag,
    PLAY_UA: PLAY_UA,
    IMG_KEY: IMG_KEY,
    IMG_IV: IMG_IV,
    API_KEY: API_KEY,
    API_IV: API_IV,
    decodeQueryVal: decodeQueryVal,
    stripTagHash: stripTagHash,
    fmtPlay: fmtPlay,
    ATTACH_OAUTH_ID: ATTACH_OAUTH_ID,
    _deviceId: _deviceId,
    _aesCfbEncrypt: _aesCfbEncrypt,
    _aesCfbDecrypt: _aesCfbDecrypt,
    _signPayload: _signPayload
  };
});

  function shortcutIcon(k){
    try{
      var path = String(getPath('hiker://files/tiankong/汤头条/icons/' + k + '.png'));
      var file = new Packages.java.io.File(path.replace(/^file:\/\//, ''));
      var bytes = Packages.android.util.Base64.decode(icons[k], 0);
      if(!file.exists() || Number(file.length()) !== bytes.length){
        file.getParentFile().mkdirs();
        var stream = new Packages.java.io.FileOutputStream(file);
        try{ stream.write(bytes); }finally{ stream.close(); }
      }
      return 'file://' + file.getAbsolutePath();
    }catch(ignore){ return ''; }
  }
  function shortcuts(d){
    var keys = ['fav', 'later', 'up', 'seen', 'settings'], pics = keys.map(shortcutIcon);
    var titles = ['收藏', '稍后看', '关注', '历史', '设置'];
    keys.forEach(function(k, i){
      var url = i === 4 ? 'hiker://page/settings' : link(k);
      if(pics.indexOf('') < 0) d.push({ title: titles[i], url: url, col_type: 'icon_5', img: pics[i], pic_url: pics[i] });
      else button(d, titles[i], url, i === 0 ? brand : '');
    });
  }
  function poster(d, data){
    var p = data.poster || {}, x = data.entry;
    var panel = fancy() && x && showcase.render([x], true);
    if(panel) d.push(panel);
    else d.push({
      title: safe(p.title), desc: p.desc || '', pic_url: p.pic || '', url: p.url || empty,
      col_type: 'movie_1_vertical_pic_blur', extra: { gradient: true }
    });
  }
  function toolbar(d, x){
    if(!x || !x.id) return;
    var rec = { id: String(x.id), type: x.type || 'v', title: x.title, pic: x.coverRaw || x.pic || '', desc: x.desc || '' };
    if(getItem('ttt_record', '1') === '1' && rec.type === 'v'){
      try{ change('seen', rec, true); }catch(ignore){}
    }
    if(rec.type === 'u') button(d, has('up', rec) ? '已关注' : '＋ 关注', lazy('up', rec), jade);
    else {
      button(d, has('fav', rec) ? '★ 已收藏' : '☆ 收藏', lazy('fav', rec), brand);
      button(d, has('later', rec) ? '移出稍后看' : '＋ 稍后看', lazy('later', rec));
    }
    button(d, '我的片库', link(rec.type === 'u' ? 'up' : 'fav'));
    d.push({ col_type: 'line_blank' });
  }
  function intro(d, data){
    var key = 'ttt.desc.' + (data.entry ? data.entry.id : 'detail');
    var full = getMyVar(key, '0') === '1', value = String(data.intro || '').trim().replace(/<[^>]*>/g, '');
    if(!value) return;
    var isLong = value.length > 96;
    d.push({
      title: isLong && !full ? (value.slice(0, 96) + '… 展开') : (value + (isLong ? '  收起' : '')),
      col_type: 'long_text',
      url: isLong ? $(empty + '#noLoading#').lazyRule(function(k){
        putMyVar(k, getMyVar(k, '0') === '1' ? '0' : '1'); refreshPage(false); return 'hiker://empty';
      }, key) : empty
    });
  }
  function library(){
    var k = getMyVar('ttt.tab', 'fav'), d = [];
    if(!names[k]) k = 'fav';
    setPageTitle('我的片库');
    ['fav', 'later', 'up', 'seen'].forEach(function(key){
      button(d, names[key] + ' ' + load(key).length, lazy('tab', key), key === k ? brand : '');
    });
    d.push({ col_type: 'line_blank' });
    if(k === 'seen'){
      button(d, getItem('ttt_record', '1') === '1' ? '暂停记录' : '恢复记录', lazy('record', ''));
      button(d, getMyVar('ttt.confirm', '') === 'yes' ? '确认清空历史' : '清空历史', lazy('clear', ''));
      d.push({ col_type: 'line_blank' });
    }
    var items = load(k);
    if(!items.length){
      d.push({ title: '这里还没有内容', desc: k === 'seen' ? '开启记录后，访问过的视频详情会出现在这里' : '打开详情页即可添加', col_type: 'text_1', url: empty });
    }
    items.forEach(function(it){
      var pic = '';
      try{ pic = ttt.pic(it.pic || ''); }catch(ignore){}
      var url = it.type === 'u'
        ? ttt.browseLink({ kind: 'creator', id: String(it.id), title: String(it.title || '创作者'), pic: it.pic || '' })
        : ('hiker://page/work?rule=&simple=true&vid=' + encodeURIComponent(String(it.id)));
      card(d, { title: it.title, pic: pic, desc: it.desc, url: url });
    });
    setResult(d);
  }
  function settings(){
    var d = [];
    setPageTitle('汤头条设置');
    function row(t, k){ d.push({ title: t, url: lazy(k, ''), col_type: 'text_1' }); }
    heading(d, '显示与内容');
    row('展示风格 · ' + (fancy() ? '叠放轮播与毛玻璃' : '原生卡片'), 'style');
    row('精选大图 · ' + (getItem('ttt_hero', '1') === '1' ? '显示' : '隐藏'), 'hero');
    row('作品布局 · 每行 ' + cols() + ' 张', 'cols');
    row('免费筛选 · ' + (getItem('ttt_free_only', '0') === '1' ? '仅看免费完整版' : '显示全部'), 'free');
    row('观看历史 · ' + (getItem('ttt_record', '1') === '1' ? '记录最近 100 条' : '已暂停'), 'record');
    row('封面模式 · ' + (getItem('ttt_img', 'aes') === 'aes' ? 'AES 解密（默认）' : '原图直连'), 'img');
    heading(d, '连接维护');
    row('清理分类与标签缓存', 'reset');
    ['selftest', 'diag'].forEach(function(name){
      d.push({
        title: name === 'selftest' ? '运行自检' : '网络诊断',
        col_type: 'text_1',
        url: $(empty).rule(function(n){ $.require('ttt')[n](); }, name)
      });
    });
    setResult(d);
  }

  function homeRows(data){
    var d = [];
    d.push({
      title: '搜索', desc: '搜索汤头条视频、番号或关键词', col_type: 'input', extra: { titleVisible: true },
      url: $.toString(function(){
        var kw = String(input || '').trim();
        if(!kw) return 'toast://请输入关键词';
        return $('hiker://empty?kw=' + encodeURIComponent(kw) + '&p=fypage').rule(function(q){
          $.require('ttt').search(q);
        }, kw);
      })
    });
    shortcuts(d);
    d.push({ col_type: 'line_blank' });

    // Primary text_4 grid (strictly <= 3 chars per item)
    [
      ['全分类', { kind: 'directory', title: '全分类' }],
      ['小视频', { kind: 'small', id: 'small', title: '小视频' }],
      ['排行榜', { kind: 'rank', id: 'all', title: '排行榜' }],
      ['创作者', { kind: 'rank', id: 'all', title: '创作者' }]
    ].forEach(function(x){
      d.push({ title: x[0], col_type: 'text_4', url: ttt.browseLink(x[1]) });
    });
    d.push({ col_type: 'line_blank' });

    // Highlighted zone pills + dynamic video category pills (zero # prefix)
    button(d, '社区', ttt.browseLink({ kind: 'community', id: '0', title: '社区' }), brand);
    button(d, '美图', ttt.browseLink({ kind: 'picture', id: '15', title: '美图' }), amber);
    button(d, '漫画', ttt.browseLink({ kind: 'comic', id: '1', title: '漫画' }), jade);
    button(d, '小说', ttt.browseLink({ kind: 'novel', id: '1', title: '小说' }));
    button(d, '有声', ttt.browseLink({ kind: 'audio', id: '3', title: '有声' }));
    var tabs = data.tabs || [];
    tabs.forEach(function(t){
      if(!t || !t.name || t.type === 'small') return;
      button(d, stripHash(t.name), ttt.browseLink({ kind: 'tab', id: t.id, title: t.name, ep: t.api, params: t.params || {} }));
    });
    d.push({ col_type: 'line_blank' });

    // Stacked glass carousel on top when enabled
    var picks = ((data.sections || [])[0] || {}).items || [];
    if(picks.length && getItem('ttt_hero', '1') === '1'){
      var idx = Math.abs(Number(getMyVar('ttt.pick', '0')) || 0) % picks.length;
      var hero = picks[Math.floor(idx)];
      var stack = fancy() && showcase.render(picks, false, '今日头条');
      if(stack) d.unshift(stack);
      else if(hero && hero.pic && hero.url){
        heading(d, '今日精选 · 换一部', lazy('pick', ''));
        d.push({ title: safe(hero.title), desc: safe(hero.desc), img: hero.pic, pic_url: hero.pic, col_type: 'pic_1_card', url: hero.url });
        d.push({ col_type: 'line_blank' });
      }
    }

    var count = 0;
    (data.sections || []).forEach(function(sec){
      var items = (sec.items || []).filter(function(x){ return x && x.url && x.title; });
      if(!items.length) return;
      heading(d, sec.title + '  ·  查看更多', sec.url);
      var n = cols();
      items.slice(0, n * 3).forEach(function(it){ card(d, it, n); });
      d.push({ col_type: 'line_blank' });
      count++;
    });
    if(!count) d.push({ title: '推荐暂时不可用', desc: '点此重试，或在设置中运行自检', col_type: 'text_1', url: lazy('reload', '') });
    setResult(d);
  }
  function results(data){
    var d = [], first = Number(MY_PAGE || 1) <= 1;
    if(first && (data.items || []).length) heading(d, '搜索结果' + (data.keyword ? (' · ' + safe(data.keyword)) : ''));
    (data.items || []).forEach(function(it){ card(d, it); });
    if(first && !d.length) d.push({ title: '未找到相关内容', desc: '换个关键词再试', col_type: 'text_1', url: empty });
    setResult(d);
  }

  var shelfApi = {
    home: function(){ run(false); },
    search: function(){ run(true); },
    detail: function(v){ ttt.detail(v); },
    browse: function(s){ ttt.browse(s); },
    play: function(id, i){ return ttt.play(id, i); },
    resolvePlayUrl: function(u){ return ttt.resolvePlayUrl(u); },
    selftest: function(){ ttt.selftest(); },
    diag: function(){ ttt.diag(); },
    thumb: showcase.thumb,
    poster: poster,
    intro: intro,
    heading: heading,
    button: button,
    toolbar: toolbar,
    library: library,
    settings: settings,
    act: act,
    card: card,
    results: results,
    homeRows: homeRows
  };
  var ttt = createEngine({ showcase: showcase, shelf: shelfApi });
  shelfApi.ttt = ttt;
  function run(isSearch){
    try{
      if(!ttt || typeof ttt.home !== 'function') throw Error('engine');
      if(isSearch) ttt.search(); else ttt.home();
    }catch(e){
      var rows = [{
        title: '页面加载失败',
        desc: '请检查网络并重新加载：' + String(e && e.message || e),
        col_type: 'text_1',
        url: empty
      }];
      button(rows, '重新加载', lazy('reload', ''), brand);
      button(rows, '设置', 'hiker://page/settings');
      setResult(rows);
    }
  }
  return shelfApi;
})()