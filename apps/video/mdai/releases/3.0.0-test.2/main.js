(function(){

/* Tiankong 麻豆AI V3.0.0-test.1 (Build 30001) — Live API Auto-Discovery + XOR-100 ('2020-zq3-888') + Local PNG Icons */
var MdaiV3 = (function(){
  var VERSION = "3.0.0-test.2";
  var BUILD = 30002;
  var DIR = "hiker://files/tiankong/麻豆AI";
  var CORE_PATH = "hiker://files/tiankong/麻豆AI/main.js";
  var UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
  var ICON_B64 = {"logo":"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","category":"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","drama":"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","community":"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","hot":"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","mine":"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","settings":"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"};

  var DEFAULT_API = 'https://mdaiapi.2346dv1m.work/api/v1';
  var WEB_SEEDS = ['https://mdcmai4.xyz', 'https://mdcmai5.xyz', 'https://mdcmai3.xyz', 'https://mdcmai2.xyz', 'https://mdcmai1.xyz'];
  var REF_ORIGIN = 'https://mdcmai4.xyz';

  var KEY_API = 'mdai_v3_api_base';
  var KEY_DIAG = 'mdai_v3_diag';
  var KEY_FAV = 'mdai_favorites_v1';
  var KEY_HIS = 'mdai_watch_history_v1';
  var KEY_SEA = 'mdai_search_history_v1';
  var KEY_COL = 'mdai_card_layout_v3';

  var FALLBACK_VIDEO_CATS = [
    { id:27, name:'每日更新', menuId:1 }, { id:29, name:'成人短剧', menuId:1 },
    { id:6,  name:'麻豆原创AI', menuId:1 }, { id:10, name:'麻豆联合原创', menuId:1 },
    { id:9,  name:'麻豆传媒', menuId:1 }, { id:13, name:'清纯少女', menuId:1 },
    { id:19, name:'黑料吃瓜', menuId:1 }, { id:16, name:'网红主播', menuId:1 },
    { id:15, name:'直播大秀', menuId:1 }, { id:14, name:'重口调教', menuId:1 },
    { id:18, name:'白虎少女', menuId:1 }, { id:17, name:'媚黑母狗', menuId:1 },
    { id:1,  name:'国产自拍', menuId:2 }, { id:4,  name:'探花大神', menuId:2 },
    { id:7,  name:'91大神',   menuId:2 }, { id:21, name:'反差母狗', menuId:2 },
    { id:20, name:'破解偷拍', menuId:2 }, { id:25, name:'网黄原创', menuId:2 },
    { id:24, name:'熟女偷情', menuId:2 }, { id:23, name:'家庭乱伦', menuId:2 },
    { id:2,  name:'AV中文字幕', menuId:3 }, { id:8, name:'AV无码流出', menuId:3 }
  ];
  var FALLBACK_POST_CATS = [
    { id:26, name:'每日吃瓜', menuId:4 },
    { id:3,  name:'交友闲谈', menuId:4 }
  ];

  /* Materialize real 96x96 PNG icons to hiker://files/tiankong/麻豆AI/icons/<name>.png (100% Glide compatible) */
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

  function saveDiag(stage, api, err){
    try{ setItem(KEY_DIAG, JSON.stringify({ time:Date.now(), stage:String(stage||''), api:String(api||''), error:clean(err||'').slice(0,180) })); }catch(e){}
  }
  function getDiag(){ try{ return JSON.parse(getItem(KEY_DIAG,'{}')||'{}'); }catch(e){ return {}; } }

  function apiHeaders(){
    return {
      'User-Agent': UA,
      'Accept': 'application/json,text/plain,*/*',
      'Referer': REF_ORIGIN + '/',
      'Origin': REF_ORIGIN
    };
  }

  function testApi(base){
    try{
      var raw = String(fetch(base.replace(/\/+$/,'') + '/categories?type=video', { headers: apiHeaders(), timeout: 6500 }) || '').trim();
      if(raw.charAt(0) !== '{') return false;
      var j = JSON.parse(raw);
      return !!(j && (j.code === 200 || Array.isArray(j.data)));
    }catch(e){ return false; }
  }

  /* Self-healing API discovery: tries known API first, then scrapes live API URL from mdcmai4.xyz SPA bundle */
  function discoverApi(){
    if(testApi(DEFAULT_API)){
      setItem(KEY_API, JSON.stringify({ url: DEFAULT_API, time: Date.now() }));
      saveDiag('API_OK', DEFAULT_API, '');
      return DEFAULT_API;
    }
    for(var i=0;i<WEB_SEEDS.length;i++){
      var web = WEB_SEEDS[i];
      try{
        var html = String(fetch(web + '/', { headers: { 'User-Agent': UA }, timeout: 6000 }) || '');
        var sm = html.match(/src="(\/assets\/index-[^"]+\.js)"/i);
        if(!sm) continue;
        var js = String(fetch(web + sm[1], { headers: { 'User-Agent': UA, 'Referer': web + '/' }, timeout: 8000 }) || '');
        var am = js.match(/https:\/\/[a-z0-9.-]+\.[a-z]{2,}\/api\/v1/i);
        if(am && testApi(am[0])){
          setItem(KEY_API, JSON.stringify({ url: am[0], time: Date.now() }));
          saveDiag('API_DISCOVERED', am[0], '');
          return am[0];
        }
      }catch(e){}
    }
    saveDiag('API_FAIL', '', '未探测到可用的麻豆AI接口');
    return '';
  }

  function getApi(force){
    if(!force){
      try{
        var c = JSON.parse(getItem(KEY_API, '{}') || '{}');
        if(c && c.url && /^https?:\/\/.+\/api\/v1$/i.test(c.url)) return c.url;
      }catch(e){}
    }
    return discoverApi() || DEFAULT_API;
  }

  function apiGet(path, opt){
    opt = opt || {};
    var base = getApi(false);
    var url = /^https?:\/\//i.test(String(path||'')) ? String(path) : (base + String(path||''));
    var raw = '';
    try{ raw = String(fetch(url, { headers: apiHeaders(), timeout: opt.timeout || 10000 }) || '').trim(); }catch(e){ raw = ''; }
    if(raw && raw.charAt(0) === '{'){
      try{ return JSON.parse(raw); }catch(e0){}
    }
    if(opt.noRetry) throw new Error('接口返回异常');
    var base2 = discoverApi();
    if(!base2) throw new Error('麻豆AI接口暂不可用，请检查网络或在设置中重新探测');
    var url2 = base2 + String(path||'');
    raw = String(fetch(url2, { headers: apiHeaders(), timeout: opt.timeout || 10000 }) || '').trim();
    if(!raw || raw.charAt(0) !== '{') throw new Error('接口返回非 JSON 数据');
    return JSON.parse(raw);
  }

  function payload(j){ return (j && j.data != null) ? j.data : (j || {}); }
  function listOf(j){
    var x = payload(j);
    if(Array.isArray(x)) return x;
    if(!x) return [];
    return x.items || x.records || x.list || x.rows || [];
  }

  /* Pure Java XOR-100 Image Decryptor matching official mdcmai4.xyz key '2020-zq3-888' */
  function xorSuffix(){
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
          var isPlain = (b0===0xFF&&b1===0xD8) || (b0===0x89&&b1===0x50&&b2===0x4E&&b3===0x47) || (b0===0x47&&b1===0x49&&b2===0x46) || (b0===0x52&&b1===0x49&&b2===0x46&&b3===0x46);
          if(!isPlain){
            var k = [50,48,50,48,45,122,113,51,45,56,56,56]; /* '2020-zq3-888' */
            var lim = Math.min(100, len);
            for(var i=0;i<lim;i++) bytes[i] = (bytes[i] ^ k[i % 12]);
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

  function coverUrl(u, encrypted){
    u = String(u || '').trim();
    if(!u) return localIcon('logo');
    var api = getApi(false);
    if(!/^https?:\/\//i.test(u)){
      u = u.indexOf('/api/v1/') === 0 ? (api.replace(/\/api\/v1$/, '') + u) : (api + '/image/proxy?path=' + encodeURIComponent(u));
    }
    var needXor = !!encrypted || /\/jhimage\/|\/hr-ai\/images\/madou\//i.test(u);
    return needXor ? (u + xorSuffix()) : u;
  }

  var GWBE_DECODE = 'https://gwbe.jw5cqzrc.work/api/resource-pool/m3u8/decode/by/path';

  function extractMediaPath(rawUrl){
    var u = String(rawUrl || '').trim();
    if(!u) return '';
    u = u.split('##')[0].replace(/#isVideo=true#/g,'').replace(/;\{[\s\S]*$/,'').trim();
    var m = u.match(/[?&]path=([^&#]+)/i);
    if(m){ try{ return decodeURIComponent(m[1]).replace(/^\/+/, ''); }catch(e){ return m[1].replace(/^\/+/, ''); } }
    if(/^https?:\/\//i.test(u)){
      var pm = u.match(/^https?:\/\/[^\/]+\/(.+)$/i);
      return pm ? pm[1] : '';
    }
    return u.replace(/^\/+/, '');
  }

  function playUrl(rawUrl){
    var u = String(rawUrl || '').trim();
    if(!u) return '';
    if(/\.mp4(?:\?|$)/i.test(u) && /^https?:\/\//i.test(u)) return u + '#isVideo=true#';
    var p = extractMediaPath(u);
    var api = getApi(false);
    if(p && p.indexOf('short-drama-preview/') === 0){
      return api + '/m3u8/proxy?path=' + encodeURIComponent(p) + '#.m3u8#isVideo=true#';
    }
    if(p) return GWBE_DECODE + '?path=' + encodeURIComponent(p) + '#.m3u8#isVideo=true#';
    return u + '#.m3u8#isVideo=true#';
  }

  /* Fetch fresh #EXTM3U at click time and materialize to local play.m3u8 so ExoPlayer ALWAYS uses HlsMediaSource */
  function resolvePlay(rawUrl){
    var u = String(rawUrl || '').trim();
    if(!u) return 'toast://暂无可用播放源';
    if(/\.mp4(?:\?|$)/i.test(u) && /^https?:\/\//i.test(u)) return u + '#isVideo=true#';
    var p = extractMediaPath(u);
    var api = getApi(false);
    var candidates = [];
    if(p && p.indexOf('short-drama-preview/') === 0){
      candidates.push(api + '/m3u8/proxy?path=' + encodeURIComponent(p));
    }else if(p){
      candidates.push(GWBE_DECODE + '?path=' + encodeURIComponent(p));
      candidates.push(api + '/m3u8/proxy?path=' + encodeURIComponent(p));
    }else if(/^https?:\/\//i.test(u)){
      candidates.push(u);
    }
    for(var i=0;i<candidates.length;i++){
      try{
        var txt = String(fetch(candidates[i], { headers: apiHeaders(), timeout: 10000 }) || '');
        if(txt && txt.indexOf('#EXTM3U') >= 0){
          var localFile = DIR + '/cache_play.m3u8';
          if(typeof writeFile === 'function' && typeof getPath === 'function'){
            writeFile(localFile, txt);
            var realPath = String(getPath(localFile) || '');
            if(realPath) return realPath;
          }
          return candidates[i] + '#.m3u8#isVideo=true#';
        }
      }catch(e){}
    }
    return playUrl(u);
  }

  function lazyPlay(rawUrl){
    return $('#noLoading#').lazyRule(function(u){ return $.require('mdai').resolvePlay(u); }, String(rawUrl || ''));
  }

  /* Local Storage Helpers (preserves existing mdai_favorites_v1 / mdai_watch_history_v1 / mdai_search_history_v1) */
  function readList(key){ try{ var a = JSON.parse(getItem(key,'[]')||'[]'); return Array.isArray(a)?a:[]; }catch(e){ return []; } }
  function writeList(key, arr){ try{ setItem(key, JSON.stringify((arr||[]).slice(0, 100))); }catch(e){} }
  function getFavs(){ return readList(KEY_FAV); }
  function isFav(id, type){ var a = getFavs(); for(var i=0;i<a.length;i++) if(a[i]&&String(a[i].id)===String(id)&&String(a[i].type||'video')===String(type||'video')) return true; return false; }
  function toggleFav(item){
    var a = getFavs(), out = [], found = false, tp = String(item.type||'video');
    for(var i=0;i<a.length;i++){
      if(a[i] && String(a[i].id) === String(item.id) && String(a[i].type||'video') === tp){ found = true; continue; }
      out.push(a[i]);
    }
    if(!found) out.unshift({ id:item.id, type:tp, title:item.title, coverUrl:item.coverUrl||'', coverEncrypted:!!item.coverEncrypted, duration:item.duration||'', time:Date.now() });
    writeList(KEY_FAV, out);
    return !found;
  }
  function getHistory(){ return readList(KEY_HIS); }
  function addHistory(item){
    if(!item || item.id == null) return;
    var tp = String(item.type || 'video');
    var a = getHistory(), out = [{ id:item.id, type:tp, title:item.title, coverUrl:item.coverUrl||'', coverEncrypted:!!item.coverEncrypted, duration:item.duration||'', time:Date.now() }];
    for(var i=0;i<a.length;i++) if(a[i] && !(String(a[i].id)===String(item.id) && String(a[i].type||'video')===tp)) out.push(a[i]);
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
    else if(kind==='history') writeList(KEY_HIS, []);
    else if(kind==='search') writeList(KEY_SEA, []);
    else if(kind==='api') setItem(KEY_API, '');
  }
  function cardCol(){ return getItem(KEY_COL, 'movie_2') === 'movie_3' ? 'movie_3' : 'movie_2'; }

  function getCategories(type){
    type = type || 'video';
    var ck = 'mdai_v3_cats_' + type, tk = ck + '_ts';
    try{
      var cached = getItem(ck, ''), ts = parseInt(getItem(tk, '0') || '0', 10);
      if(cached && (Date.now() - ts) < 21600000){
        var arr = JSON.parse(cached);
        if(Array.isArray(arr) && arr.length) return arr;
      }
    }catch(e){}
    try{
      var a = listOf(apiGet('/categories?type=' + encodeURIComponent(type), { timeout: 8000 }))
        .filter(function(c){ return c && c.enabled !== false; })
        .sort(function(x, y){ return (Number(x.sortOrder||0) - Number(y.sortOrder||0)) || (Number(x.id||0) - Number(y.id||0)); });
      if(a.length){
        setItem(ck, JSON.stringify(a));
        setItem(tk, String(Date.now()));
        return a;
      }
    }catch(e2){}
    return (type === 'post' ? FALLBACK_POST_CATS : FALLBACK_VIDEO_CATS).slice();
  }

  /* UI Helpers */
  function pageUrl(path, paged){
    return 'hiker://page/' + path + '?rule=&simple=true' + (paged ? '&p=fypage' : '');
  }
  function curPage(){
    var p = Number(typeof MY_PAGE !== 'undefined' ? MY_PAGE : qp('p', '1'));
    return p > 0 ? p : 1;
  }
  function section(title, sub){
    return {
      title: '‘‘’’<b><font color="#4F46E5">▍</font> ' + title + '</b>',
      desc: sub ? ('‘‘’’<small><font color="#64748B">' + sub + '</font></small>') : '',
      col_type: 'text_1',
      url: 'hiker://empty',
      extra: { lineVisible: false }
    };
  }
  function chip(label, active, url, col){
    return {
      title: active ? ('‘‘’’<b><font color="#4F46E5">' + label + '</font></b>') : label,
      col_type: col || 'scroll_button',
      url: url,
      extra: { backgroundColor: active ? '#EEF2FF' : '', lineVisible: false }
    };
  }
  function emptyCard(title, desc){
    return { title:title, desc:desc||'', col_type:'long_text', url:'hiker://empty', extra:{ lineVisible:false } };
  }
  function searchBox(isHome){
    return {
      title: '搜索',
      desc: '搜索麻豆AI视频、短剧、题材、关键词',
      col_type: 'input',
      url: isHome
        ? "(function(){var w=String(input||'').trim();if(!w)return 'toast://请输入关键词';putMyVar('mdai_search_kw',w);return 'hiker://page/mdaiSearch?rule=&simple=true&p=fypage&kw='+encodeURIComponent(w);})()"
        : "(function(){var w=String(input||'').trim();putMyVar('mdai_search_kw',w);if(w)$.require('mdai').saveSearch(w);refreshPage(false);return 'hiker://empty';})()",
      extra: { defaultValue: isHome ? '' : qp('kw', getMyVar('mdai_search_kw','')), titleVisible: true, onChange: $.toString(function(){}) }
    };
  }
  function videoCard(v, col){
    var bits = [];
    var dur = fmtDuration(v.durationSec) || v.duration || '';
    if(dur) bits.push(dur);
    if(v.categoryName) bits.push(clean(v.categoryName));
    if(v.viewCount) bits.push(compactNum(v.viewCount) + '播放');
    var pic = coverUrl(v.coverUrl || v.cover, v.coverEncrypted);
    return {
      title: clean(v.title || '未命名视频'),
      desc: bits.join(' · '),
      pic_url: pic,
      img: pic,
      col_type: col || cardCol(),
      url: pageUrl('mdaiDetail'),
      extra: { md_id: String(v.id), md_title: clean(v.title||''), md_cover: v.coverUrl || '', md_enc: !!v.coverEncrypted, pageTitle: clean(v.title||'') }
    };
  }
  function dramaCard(dr, col){
    var bits = [];
    if(dr.episodeCount) bits.push((dr.completed ? '全' : '更新至') + dr.episodeCount + '集');
    if(dr.rating) bits.push(Number(dr.rating).toFixed(1) + '分');
    if(dr.heatCount) bits.push(compactNum(dr.heatCount) + '热度');
    var pic = coverUrl(dr.coverUrl, true);
    return {
      title: clean(dr.title || '短剧'),
      desc: bits.join(' · '),
      pic_url: pic,
      img: pic,
      col_type: col || 'movie_3',
      url: pageUrl('mdaiDramaDetail'),
      extra: { md_drama_id: String(dr.id), md_title: clean(dr.title||''), md_cover: dr.coverUrl || '', pageTitle: clean(dr.title||'') }
    };
  }

  /* Pages */
  function home(){
    var d = [], pg = Number(typeof MY_PAGE!=='undefined'?MY_PAGE:1) || 1;
    var catId = String(getMyVar('mdai_home_cat', '0') || '0');
    setPageTitle('麻豆AI');
    try{
      var cats = getCategories('video');
      if(pg === 1){
        d.push(searchBox(true));
        d.push({ title:'分类', pic_url:localIcon('category'),  col_type:'icon_5', url:pageUrl('mdaiCategories'),      extra:{lineVisible:false} });
        d.push({ title:'短剧', pic_url:localIcon('drama'),     col_type:'icon_5', url:pageUrl('mdaiDramas', true),    extra:{lineVisible:false} });
        d.push({ title:'社区', pic_url:localIcon('community'), col_type:'icon_5', url:pageUrl('mdaiPosts', true),     extra:{lineVisible:false} });
        d.push({ title:'热搜', pic_url:localIcon('hot'),       col_type:'icon_5', url:pageUrl('mdaiSearch', true),    extra:{lineVisible:false} });
        d.push({ title:'我的', pic_url:localIcon('mine'),      col_type:'icon_5', url:pageUrl('mdaiMine'),            extra:{lineVisible:false} });

        d.push(chip('全部最新', catId==='0', $('#noLoading#').lazyRule(function(){ putMyVar('mdai_home_cat','0'); refreshPage(false); return 'hiker://empty'; }), 'scroll_button'));
        for(var i=0;i<Math.min(cats.length, 12);i++){
          var c = cats[i];
          d.push(chip(clean(c.name).replace(/（.*?）/g,''), catId===String(c.id), $('#noLoading#').lazyRule(function(v){ putMyVar('mdai_home_cat', v); refreshPage(false); return 'hiker://empty'; }, String(c.id)), 'scroll_button'));
        }
      }

      var path = '/videos?page=' + pg + '&size=24' + (catId !== '0' ? ('&categoryId=' + encodeURIComponent(catId)) : '');
      var list = listOf(apiGet(path));
      if(pg === 1){
        var curName = '全部最新';
        for(var ci=0;ci<cats.length;ci++) if(String(cats[ci].id)===catId){ curName = clean(cats[ci].name); break; }
        d.push(section(curName, '共 ' + list.length + ' 部 · 下拉加载更多'));
      }
      for(var vi=0;vi<list.length;vi++) d.push(videoCard(list[vi], cardCol()));
      if(!list.length && pg === 1) d.push(emptyCard('暂无视频内容', '可切换上方分类或在「我的 → 设置」中重新探测接口'));
    }catch(e){
      d.push(emptyCard('首页加载失败', String(e&&e.message||e)));
      d.push({ title:'打开设置 · 重新探测接口', col_type:'text_center_1', url:pageUrl('mdaiSettings') });
    }
    setResult(d);
  }

  function categories(){
    var d = [];
    setPageTitle('麻豆AI · 全部分类');
    var vCats = getCategories('video');
    var groups = [
      { id:1, name:'麻豆精选 & AI 原创' },
      { id:2, name:'国产自拍 & 探花合集' },
      { id:3, name:'日韩 AV 专区' }
    ];
    for(var gi=0;gi<groups.length;gi++){
      var g = groups[gi];
      var sub = vCats.filter(function(c){ return Number(c.menuId) === g.id; });
      if(!sub.length) continue;
      d.push(section(g.name, sub.length + ' 个频道'));
      for(var i=0;i<sub.length;i++){
        d.push({
          title: clean(sub[i].name),
          col_type: 'flex_button',
          url: pageUrl('mdaiCategory', true),
          extra: { md_cat_id: String(sub[i].id), md_cat_name: clean(sub[i].name), pageTitle: clean(sub[i].name) }
        });
      }
    }
    var others = vCats.filter(function(c){ var m = Number(c.menuId); return m !== 1 && m !== 2 && m !== 3; });
    if(others.length){
      d.push(section('更多频道', others.length + ' 个频道'));
      for(var oi=0;oi<others.length;oi++){
        d.push({
          title: clean(others[oi].name),
          col_type: 'flex_button',
          url: pageUrl('mdaiCategory', true),
          extra: { md_cat_id: String(others[oi].id), md_cat_name: clean(others[oi].name), pageTitle: clean(others[oi].name) }
        });
      }
    }
    setResult(d);
  }

  function category(){
    var d = [], pg = Number(typeof MY_PAGE!=='undefined'?MY_PAGE:1) || 1;
    var catId = qp('md_cat_id', ''), catName = qp('md_cat_name', '分类视频');
    var sort = String(getMyVar('mdai_cat_sort', '') || '');
    var timeR = String(getMyVar('mdai_cat_time', '') || '');
    setPageTitle('麻豆AI · ' + catName);
    try{
      if(pg === 1){
        var sorts = [{k:'',n:'最新'},{k:'views',n:'最多播放'},{k:'likes',n:'最多点赞'}];
        for(var si=0;si<sorts.length;si++){
          d.push(chip(sorts[si].n, sort===sorts[si].k, $('#noLoading#').lazyRule(function(v){ putMyVar('mdai_cat_sort', v); refreshPage(false); return 'hiker://empty'; }, sorts[si].k), 'text_3'));
        }
        var times = [{k:'',n:'全部时间'},{k:'today',n:'今日'},{k:'week',n:'本周'},{k:'month',n:'本月'}];
        for(var ti=0;ti<times.length;ti++){
          d.push(chip(times[ti].n, timeR===times[ti].k, $('#noLoading#').lazyRule(function(v){ putMyVar('mdai_cat_time', v); refreshPage(false); return 'hiker://empty'; }, times[ti].k), 'scroll_button'));
        }
      }
      var p = '/videos?page=' + pg + '&size=24';
      if(catId) p += '&categoryId=' + encodeURIComponent(catId);
      if(sort) p += '&sortBy=' + encodeURIComponent(sort);
      if(timeR) p += '&timeRange=' + encodeURIComponent(timeR);
      var list = listOf(apiGet(p));
      if(pg === 1) d.push(section(catName, '当前页 ' + list.length + ' 部'));
      for(var i=0;i<list.length;i++) d.push(videoCard(list[i], cardCol()));
      if(!list.length && pg === 1) d.push(emptyCard('当前筛选条件下暂无视频', '可切换上方排序或时间范围'));
    }catch(e){ d.push(emptyCard('分类加载失败', String(e&&e.message||e))); }
    setResult(d);
  }

  function dramas(){
    var d = [], pg = Number(typeof MY_PAGE!=='undefined'?MY_PAGE:1) || 1;
    setPageTitle('麻豆AI · 原创短剧剧场');
    try{
      if(pg === 1){
        try{
          var homeData = payload(apiGet('/short-dramas/home?productId=1', { timeout: 8000 }));
          var banners = Array.isArray(homeData.banner) ? homeData.banner : [];
          if(banners.length){
            var b0 = banners[0];
            d.push({
              title: clean(b0.title || '精品短剧推荐'),
              pic_url: coverUrl(b0.bannerH5Url || b0.bannerPcUrl || b0.coverUrl, true),
              col_type: 'pic_1_card',
              url: pageUrl('mdaiDramaDetail'),
              extra: { md_drama_id: String(b0.id), md_title: clean(b0.title||''), md_cover: b0.coverUrl||'', lineVisible: false }
            });
          }
        }catch(e0){}
      }
      var list = listOf(apiGet('/short-dramas?productId=1&page=' + pg + '&size=24'));
      if(pg === 1) d.push(section('精品短剧库', '共 ' + list.length + ' 部 · 下拉翻页'));
      for(var i=0;i<list.length;i++) d.push(dramaCard(list[i], 'movie_3'));
      if(!list.length && pg === 1) d.push(emptyCard('暂无短剧'));
    }catch(e){ d.push(emptyCard('短剧剧场加载失败', String(e&&e.message||e))); }
    setResult(d);
  }

  function dramaDetail(){
    var d = [], id = qp('md_drama_id', ''), hintTitle = qp('md_title', '短剧详情'), hintCover = qp('md_cover', '');
    if(!id){ setPageTitle(hintTitle); setResult([emptyCard('短剧参数无效')]); return; }
    try{
      var x = payload(apiGet('/short-dramas/' + encodeURIComponent(id) + '?productId=1'));
      var title = clean(x.title || hintTitle);
      setPageTitle(title);
      var pic = coverUrl(x.coverUrl || hintCover, true);
      var eps = Array.isArray(x.episodes) ? x.episodes : (Array.isArray(x.videos) ? x.videos : []);
      var lastEp = parseInt(getItem('mdai_drama_last_' + id, '0') || '0', 10);
      var fav = isFav(id, 'drama');

      var meta = [];
      if(x.episodeCount || eps.length) meta.push((x.completed ? '全' : '更新至') + (x.episodeCount || eps.length) + '集');
      if(x.rating) meta.push(Number(x.rating).toFixed(1) + '分');
      if(x.heatCount) meta.push(compactNum(x.heatCount) + '热度');
      d.push({
        title: title,
        desc: meta.join(' · '),
        pic_url: pic,
        img: pic,
        url: pic,
        col_type: 'movie_1_vertical_pic_blur',
        extra: { gradient: true, lineVisible: false }
      });

      var firstTarget = null;
      if(lastEp > 0){
        for(var ti=0;ti<eps.length;ti++) if(Number(eps[ti].episodeNumber || (ti+1)) === lastEp){ firstTarget = eps[ti]; break; }
      }
      if(!firstTarget && eps.length) firstTarget = eps[0];
      if(firstTarget && (firstTarget.videoUrl || (firstTarget.video && firstTarget.video.videoUrl))){
        var rawVu = firstTarget.videoUrl || firstTarget.video.videoUrl;
        var fno = Number(firstTarget.episodeNo || firstTarget.episodeNumber || 1);
        d.push({
          title: '‘‘’’<b><font color="#4F46E5">' + (lastEp > 0 ? ('▶ 继续观看 · 第 ' + fno + ' 集') : ('▶ 立即播放 · 第 ' + fno + ' 集')) + '</font></b>',
          col_type: 'text_center_1',
          url: lazyPlay(rawVu),
          extra: { lineVisible: false }
        });
      }

      d.push({
        title: fav ? '★ 已收藏' : '☆ 收藏短剧',
        col_type: 'text_2',
        url: $('#noLoading#').lazyRule(function(obj){
          var on = $.require('mdai').toggleFav(obj);
          refreshPage(false);
          return 'toast://' + (on ? '已收藏' : '已取消收藏');
        }, { id:id, type:'drama', title:title, coverUrl:x.coverUrl||hintCover, coverEncrypted:true })
      });
      d.push({ title:'🔄 刷新剧集', col_type:'text_2', url:$('#noLoading#').lazyRule(function(){ refreshPage(false); return 'hiker://empty'; }) });

      if(x.description){
        d.push(section('剧情简介', ''));
        d.push({ title:clean(x.description), col_type:'long_text', url:'hiker://empty', extra:{lineVisible:false} });
      }

      if(eps.length){
        d.push(section('全集选集', '共 ' + eps.length + ' 集 · 点击原生播放'));
        for(var ei=0;ei<eps.length;ei++){
          var ep = eps[ei];
          var no = Number(ep.episodeNo || ep.episodeNumber || (ei + 1));
          var vu = ep.videoUrl || (ep.video && ep.video.videoUrl) || '';
          var epLabel = '第' + no + '集' + (ep.durationSec ? (' ' + fmtDuration(ep.durationSec)) : '');
          d.push({
            title: lastEp === no ? ('‘‘’’<b><font color="#4F46E5">' + epLabel + '</font></b>') : epLabel,
            col_type: 'text_3',
            url: vu ? $('#noLoading#').lazyRule(function(did, eno, rawU, obj){
              setItem('mdai_drama_last_' + did, String(eno));
              $.require('mdai').addHistory(obj);
              return $.require('mdai').resolvePlay(rawU);
            }, id, no, vu, { id:id, type:'drama', title:title, coverUrl:x.coverUrl||hintCover, coverEncrypted:true, duration:'看到第'+no+'集' }) : (ep.videoId ? pageUrl('mdaiDetail') : 'toast://该集暂无播放源'),
            extra: { md_id: String(ep.videoId || ''), md_title: title + ' 第' + no + '集', lineVisible: false }
          });
        }
      }else{
        d.push(emptyCard('暂未获取到剧集列表'));
      }
    }catch(e){ d.push(emptyCard('短剧详情加载失败', String(e&&e.message||e))); }
    setResult(d);
  }

  function detail(){
    var d = [], id = qp('md_id', ''), hintTitle = qp('md_title', '视频详情'), hintCover = qp('md_cover', '');
    if(!id){ setPageTitle(hintTitle); setResult([emptyCard('视频参数无效')]); return; }
    try{
      var x = payload(apiGet('/videos/' + encodeURIComponent(id)));
      var title = clean(x.title || hintTitle);
      setPageTitle(title);
      var covRaw = x.coverUrl || hintCover;
      var pic = coverUrl(covRaw, x.coverEncrypted);
      var dur = fmtDuration(x.durationSec);
      addHistory({ id:id, type:'video', title:title, coverUrl:covRaw, coverEncrypted:!!x.coverEncrypted, duration:dur });
      var fav = isFav(id, 'video');

      var meta = [];
      if(dur) meta.push(dur);
      if(x.categoryName) meta.push(clean(x.categoryName));
      if(x.viewCount) meta.push(compactNum(x.viewCount) + '播放');
      if(x.likeCount) meta.push('♥' + compactNum(x.likeCount));
      d.push({
        title: title,
        desc: meta.join(' · '),
        pic_url: pic,
        img: pic,
        url: pic,
        col_type: 'movie_1_vertical_pic_blur',
        extra: { gradient: true, lineVisible: false }
      });

      var pUrl = playUrl(x.videoUrl);
      if(x.videoUrl){
        d.push({
          title: '‘‘’’<b><font color="#4F46E5">▶ 立即播放高清视频</font></b>',
          col_type: 'text_center_1',
          url: lazyPlay(x.videoUrl),
          extra: { lineVisible: false }
        });
      }

      var cmTotal = 0, cmItems = [];
      try{
        var cmData = payload(apiGet('/comments?videoId=' + encodeURIComponent(id) + '&page=1&size=10', { noRetry:true, timeout:6000 }));
        cmItems = Array.isArray(cmData.items) ? cmData.items : [];
        cmTotal = Number(cmData.total || cmData.publicCount || cmItems.length);
      }catch(e0){}

      d.push({
        title: fav ? '★ 已收藏' : '☆ 收藏',
        col_type: 'text_3',
        url: $('#noLoading#').lazyRule(function(obj){
          var on = $.require('mdai').toggleFav(obj);
          refreshPage(false);
          return 'toast://' + (on ? '已加入收藏' : '已取消收藏');
        }, { id:id, type:'video', title:title, coverUrl:covRaw, coverEncrypted:!!x.coverEncrypted, duration:dur })
      });
      d.push({
        title: '💬 评论 (' + cmTotal + ')',
        col_type: 'text_3',
        url: pageUrl('mdaiComments', true),
        extra: { md_target_type:'video', md_target_id:String(id), md_title:title, pageTitle:title + ' · 评论' }
      });
      d.push({ title:'🔗 复制直链', col_type:'text_3', url: pUrl ? ('copy://' + pUrl.split(';{')[0]) : 'toast://暂无直链' });

      if(x.description){
        d.push(section('视频简介', ''));
        d.push({ title:clean(x.description), col_type:'long_text', url:'hiker://empty', extra:{lineVisible:false} });
      }

      if(cmItems.length){
        d.push({
          title: '‘‘’’<b><font color="#4F46E5">▍</font> 热门评论</b>',
          desc: '共 ' + cmTotal + ' 条 · 点此查看全部 →',
          col_type: 'text_1',
          url: pageUrl('mdaiComments', true),
          extra: { md_target_type:'video', md_target_id:String(id), md_title:title, pageTitle:title + ' · 评论' }
        });
        for(var ci=0;ci<Math.min(cmItems.length, 6);ci++){
          var cm = cmItems[ci];
          d.push({
            title: '‘‘’’<b>' + clean(cm.username || cm.nickname || '影友') + '</b>  <small><font color="#94A3B8">' + fmtDate(cm.createdAt) + '</font></small>',
            desc: clean(cm.content || ''),
            col_type: 'text_1',
            url: 'hiker://empty',
            extra: { lineVisible: true }
          });
        }
      }

      if(x.categoryId){
        try{
          var rel = listOf(apiGet('/videos?page=1&size=12&categoryId=' + encodeURIComponent(x.categoryId), { noRetry:true, timeout:7000 }))
            .filter(function(r){ return String(r.id) !== String(id); }).slice(0, 8);
          if(rel.length){
            d.push(section('同类推荐', clean(x.categoryName || '猜你喜欢')));
            for(var ri=0;ri<rel.length;ri++) d.push(videoCard(rel[ri], cardCol()));
          }
        }catch(e1){}
      }
    }catch(e){ d.push(emptyCard('视频详情加载失败', String(e&&e.message||e))); }
    setResult(d);
  }

  function posts(){
    var d = [], pg = Number(typeof MY_PAGE!=='undefined'?MY_PAGE:1) || 1;
    var catId = String(getMyVar('mdai_post_cat', '0') || '0');
    setPageTitle('麻豆AI · 社区吃瓜');
    try{
      var cats = getCategories('post');
      if(pg === 1){
        d.push(chip('全部帖子', catId==='0', $('#noLoading#').lazyRule(function(){ putMyVar('mdai_post_cat','0'); refreshPage(false); return 'hiker://empty'; }), 'scroll_button'));
        for(var i=0;i<cats.length;i++){
          d.push(chip(clean(cats[i].name), catId===String(cats[i].id), $('#noLoading#').lazyRule(function(v){ putMyVar('mdai_post_cat', v); refreshPage(false); return 'hiker://empty'; }, String(cats[i].id)), 'scroll_button'));
        }
      }
      var p = '/posts?page=' + pg + '&size=20' + (catId !== '0' ? ('&categoryId=' + encodeURIComponent(catId)) : '');
      var list = listOf(apiGet(p));
      if(pg === 1) d.push(section('社区动态', '共 ' + list.length + ' 篇 · 下拉翻页'));
      for(var pi=0;pi<list.length;pi++){
        var it = list[pi];
        var pic = coverUrl(it.coverUrl || (Array.isArray(it.images) && it.images[0]) || '', it.coverEncrypted);
        var meta = [];
        if(it.categoryName) meta.push(clean(it.categoryName));
        if(it.viewCount) meta.push(compactNum(it.viewCount) + '阅读');
        if(it.createdAt) meta.push(fmtDate(it.createdAt));
        d.push({
          title: clean(it.title || '社区帖子'),
          desc: meta.join(' · ') + (it.content ? ('\n' + clean(it.content).slice(0, 60)) : ''),
          pic_url: pic,
          img: pic,
          col_type: 'movie_1_left_pic',
          url: pageUrl('mdaiPostDetail'),
          extra: { md_post_id: String(it.id), md_title: clean(it.title||''), pageTitle: clean(it.title||'') }
        });
      }
      if(!list.length && pg === 1) d.push(emptyCard('暂无社区帖子'));
    }catch(e){ d.push(emptyCard('社区加载失败', String(e&&e.message||e))); }
    setResult(d);
  }

  function postDetail(){
    var d = [], id = qp('md_post_id', ''), hintTitle = qp('md_title', '帖子详情');
    if(!id){ setPageTitle(hintTitle); setResult([emptyCard('帖子参数无效')]); return; }
    try{
      var x = payload(apiGet('/posts/' + encodeURIComponent(id)));
      var title = clean(x.title || hintTitle);
      setPageTitle(title);
      d.push(section(title, fmtDate(x.createdAt) + (x.viewCount ? (' · ' + compactNum(x.viewCount) + '阅读') : '')));
      if(x.videoUrl){
        d.push({
          title: '‘‘’’<b><font color="#4F46E5">▶ 立即播放帖子视频</font></b>',
          col_type: 'text_center_1',
          url: lazyPlay(x.videoUrl),
          extra: { lineVisible: false }
        });
      }
      if(x.content){
        d.push({ title:clean(x.content), col_type:'long_text', url:'hiker://empty', extra:{lineVisible:false} });
      }
      var imgs = Array.isArray(x.images) ? x.images : (Array.isArray(x.imageUrls) ? x.imageUrls : []);
      if(!imgs.length && x.coverUrl) imgs = [x.coverUrl];
      if(imgs.length){
        var dec = imgs.map(function(u){ return coverUrl(u, x.coverEncrypted); });
        var gal = 'pics://' + dec.join('&&');
        d.push({ title:'‘‘’’<b><font color="#4F46E5">▍</font> 帖子图集</b>', desc:'共 ' + dec.length + ' 张 · 点此全屏连看 →', col_type:'text_1', url:gal, extra:{lineVisible:false} });
        for(var i=0;i<dec.length;i++){
          d.push({ title:'', pic_url:dec[i], img:dec[i], col_type:'pic_1_full', url:gal, extra:{lineVisible:false} });
        }
      }
      d.push({
        title: '‘‘’’<b><font color="#4F46E5">查看全部评论 →</font></b>',
        col_type: 'text_center_1',
        url: pageUrl('mdaiComments', true),
        extra: { md_target_type:'post', md_target_id:String(id), md_title:title, pageTitle:title + ' · 评论', lineVisible:false }
      });
    }catch(e){ d.push(emptyCard('帖子详情加载失败', String(e&&e.message||e))); }
    setResult(d);
  }

  function comments(){
    var d = [], pg = Number(typeof MY_PAGE!=='undefined'?MY_PAGE:1) || 1;
    var tType = qp('md_target_type', 'video'), tid = qp('md_target_id', ''), title = qp('md_title', '全部评论');
    setPageTitle(title + ' · 评论');
    if(!tid){ d.push(emptyCard('评论参数无效')); setResult(d); return; }
    try{
      var param = (tType === 'post' ? 'postId=' : 'videoId=') + encodeURIComponent(tid);
      var data = payload(apiGet('/comments?' + param + '&page=' + pg + '&size=20'));
      var items = Array.isArray(data.items) ? data.items : [];
      if(pg === 1) d.push(section('全部评论', '共 ' + Number(data.total || items.length) + ' 条 · 下拉加载更多'));
      for(var i=0;i<items.length;i++){
        var cm = items[i];
        d.push({
          title: '‘‘’’<b>' + clean(cm.username || cm.nickname || '影友') + '</b>  <small><font color="#94A3B8">' + fmtDate(cm.createdAt) + '</font></small>',
          desc: clean(cm.content || ''),
          col_type: 'text_1',
          url: 'hiker://empty',
          extra: { lineVisible: true }
        });
      }
      if(!items.length && pg === 1) d.push(emptyCard('暂无评论'));
    }catch(e){ if(pg === 1) d.push(emptyCard('评论加载失败', String(e&&e.message||e))); }
    setResult(d);
  }

  function search(){
    var d = [], pg = Number(typeof MY_PAGE!=='undefined'?MY_PAGE:1) || 1;
    var q = clean(qp('kw', getMyVar('mdai_search_kw', '')));
    if(q) putMyVar('mdai_search_kw', q);
    setPageTitle(q ? ('搜索 · ' + q) : '麻豆AI · 热搜与搜索');
    if(pg === 1) d.push(searchBox(false));
    if(!q){
      if(pg === 1){
        var hs = searchHistory();
        if(hs.length){
          d.push({
            title: '‘‘’’<b><font color="#4F46E5">▍</font> 最近搜索</b>',
            desc: '点击清空',
            col_type: 'text_1',
            url: $('#noLoading#').lazyRule(function(){ $.require('mdai').clearLocal('search'); refreshPage(false); return 'toast://搜索历史已清空'; }),
            extra: { lineVisible: false }
          });
          for(var i=0;i<hs.length;i++){
            d.push(chip(hs[i], false, $('#noLoading#').lazyRule(function(w){ putMyVar('mdai_search_kw', w); refreshPage(false); return 'hiker://empty'; }, hs[i]), 'flex_button'));
          }
        }
        try{
          var hots = listOf(apiGet('/hot-searches?period=day', { noRetry:true, timeout:6000 }));
          if(hots.length){
            d.push(section('实时热搜榜', '点击直达搜索结果'));
            for(var hi=0;hi<hots.length;hi++){
              var hw = clean(hots[hi].name || '');
              if(!hw) continue;
              d.push(chip(hw + (hots[hi].heat ? (' · ' + hots[hi].heat) : ''), false, $('#noLoading#').lazyRule(function(w){ putMyVar('mdai_search_kw', w); refreshPage(false); return 'hiker://empty'; }, hw), 'flex_button'));
            }
          }
        }catch(e0){}
      }
      setResult(d); return;
    }
    try{
      if(pg === 1) saveSearch(q);
      var list = listOf(apiGet('/videos/search?q=' + encodeURIComponent(q) + '&page=' + pg + '&size=24'));
      if(pg === 1) d.push(section('搜索结果', '找到 ' + list.length + ' 部相关视频'));
      for(var j=0;j<list.length;j++) d.push(videoCard(list[j], cardCol()));
      if(!list.length && pg === 1) d.push(emptyCard('未找到相关视频', '试试更短的关键词'));
    }catch(e){ d.push(emptyCard('搜索失败', String(e&&e.message||e))); }
    setResult(d);
  }

  function mine(){
    var d = [], tab = String(getMyVar('mdai_mine_tab', 'fav') || 'fav');
    setPageTitle('麻豆AI · 我的');
    d.push({
      title: '‘‘’’<b>麻豆AI · 本地智享版</b>',
      desc: VERSION + ' (Build ' + BUILD + ') · 后端自动探测 · 本地优先运行',
      pic_url: localIcon('logo'),
      col_type: 'avatar',
      url: pageUrl('mdaiSettings')
    });
    d.push({ title:'分类', pic_url:localIcon('category'),  col_type:'icon_4', url:pageUrl('mdaiCategories'), extra:{lineVisible:false} });
    d.push({ title:'短剧', pic_url:localIcon('drama'),     col_type:'icon_4', url:pageUrl('mdaiDramas', true), extra:{lineVisible:false} });
    d.push({ title:'社区', pic_url:localIcon('community'), col_type:'icon_4', url:pageUrl('mdaiPosts', true),  extra:{lineVisible:false} });
    d.push({ title:'设置', pic_url:localIcon('settings'),  col_type:'icon_4', url:pageUrl('mdaiSettings'),   extra:{lineVisible:false} });

    var favs = getFavs(), hist = getHistory();
    d.push(chip('我的收藏 (' + favs.length + ')', tab==='fav', $('#noLoading#').lazyRule(function(){ putMyVar('mdai_mine_tab','fav'); refreshPage(false); return 'hiker://empty'; }), 'text_2'));
    d.push(chip('观看历史 (' + hist.length + ')', tab==='history', $('#noLoading#').lazyRule(function(){ putMyVar('mdai_mine_tab','history'); refreshPage(false); return 'hiker://empty'; }), 'text_2'));
    var list = tab === 'fav' ? favs : hist;
    if(!list.length){
      d.push(emptyCard(tab==='fav'?'还没有收藏':'暂无观看历史', '浏览任意视频或短剧后将自动记录'));
    }else{
      for(var i=0;i<list.length;i++){
        var it = list[i];
        if(it.type === 'drama') d.push(dramaCard({ id:it.id, title:it.title, coverUrl:it.coverUrl, episodeCount:'' }, 'movie_3'));
        else d.push(videoCard({ id:it.id, title:it.title, coverUrl:it.coverUrl, coverEncrypted:it.coverEncrypted, duration:it.duration }, cardCol()));
      }
    }
    setResult(d);
  }

  function settings(){
    var d = [], api = getApi(false), col = cardCol();
    setPageTitle('麻豆AI · 设置与接口');
    d.push(section('后端接口管理', '当前接口：' + api));
    d.push({
      title: '重新自动探测可用接口',
      desc: '自动检测主接口或从官网 SPA 提取最新后端地址',
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(){
        var u = $.require('mdai').discoverApi();
        refreshPage(false);
        return 'toast://' + (u ? ('已连接 ' + u) : '未探测到可用接口');
      })
    });
    d.push(section('界面偏好', ''));
    d.push({
      title: '视频卡片排列：' + (col === 'movie_2' ? '双列横图' : '三列紧凑'),
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(){
        setItem('mdai_card_layout_v3', getItem('mdai_card_layout_v3','movie_2')==='movie_2'?'movie_3':'movie_2');
        refreshPage(false);
        return 'hiker://empty';
      })
    });
    d.push(section('数据维护', ''));
    d.push({ title:'清空搜索历史', col_type:'text_2', url:$('#noLoading#').lazyRule(function(){ $.require('mdai').clearLocal('search'); return 'toast://搜索历史已清空'; }) });
    d.push({ title:'清空观看历史', col_type:'text_2', url:$('#noLoading#').lazyRule(function(){ $.require('mdai').clearLocal('history'); return 'toast://观看历史已清空'; }) });
    var dg = getDiag();
    d.push(section('本地运行状态', VERSION + ' · Build ' + BUILD));
    d.push({ title:'运行目录：' + CORE_PATH, desc:'最近诊断：' + (dg.stage||'正常') + (dg.error ? (' · ' + dg.error) : ''), col_type:'long_text', url:'hiker://empty' });
    d.push({ title:'本地程序安装 / 修复', desc:'重新安装或修复本地 main.js，完整保留收藏与观看记录', col_type:'text_1', url:'hiker://page/ruleRepoUpdate?rule=&simple=true' });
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
    dramas: dramas,
    dramaDetail: dramaDetail,
    detail: detail,
    posts: posts,
    postDetail: postDetail,
    comments: comments,
    search: search,
    mine: mine,
    settings: settings,
    toggleFav: toggleFav,
    addHistory: addHistory,
    saveSearch: saveSearch,
    clearLocal: clearLocal,
    discoverApi: discoverApi,
    coverUrl: coverUrl,
    playUrl: playUrl,
    resolvePlay: resolvePlay
  };
})();
return MdaiV3;

})()
