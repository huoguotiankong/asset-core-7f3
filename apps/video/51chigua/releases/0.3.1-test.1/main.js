(function(){

/* Tiankong 51吃瓜 V0.3.0-test.1 (Build 10301) — BlogPosting AES Covers + Pure Post-Content Images + Local PNG Icons */
var Cg51V3 = (function(){
  var VERSION = "0.3.1-test.1";
  var BUILD = 10305;
  var DIR = "hiker://files/tiankong/51吃瓜";
  var CORE_PATH = "hiker://files/tiankong/51吃瓜/main.js";
  var UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
  var ICON_B64 = {"logo":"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","category":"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","hot":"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","rank":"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","video":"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","mine":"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","settings":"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"};

  var SEEDS = [
    'https://51cg1.com',
    'https://cg51.com',
    'https://51cgo9.com',
    'https://51cgo10.com'
  ];

  var KEY_EP = 'cg51_v3_endpoint';
  var KEY_DIAG = 'cg51_v3_diag';
  var KEY_FAV = 'cg51_favs_v1';
  var KEY_HIS = 'cg51_history_v1';
  var KEY_SEA = 'cg51_search_history_v1';
  var KEY_COL = 'cg51_card_layout_v1';

  var HOME_TABS = [
    { id:'home', name:'最新吃瓜', path:'/' },
    { id:'wpcz', name:'今日吃瓜', path:'/category/wpcz/' },
    { id:'rdsj', name:'热门大瓜', path:'/category/rdsj/' },
    { id:'bkdg', name:'必看大瓜', path:'/category/bkdg/' },
    { id:'whhl', name:'网红黑料', path:'/category/whhl/' },
    { id:'whmx', name:'明星爆料', path:'/category/whmx/' }
  ];

  var CATEGORY_GROUPS = [
    {
      group: '热门吃瓜',
      items: [
        { name:'今日吃瓜', path:'/category/wpcz/' },
        { name:'热门大瓜', path:'/category/rdsj/' },
        { name:'必看大瓜', path:'/category/bkdg/' },
        { name:'吃瓜榜单', path:'/category/mrdg/' },
        { name:'网红黑料', path:'/category/whhl/' },
        { name:'明星爆料', path:'/category/whmx/' },
        { name:'吃瓜新闻', path:'/category/cgxw/' },
        { name:'海外吃瓜', path:'/category/hwcg/' }
      ]
    },
    {
      group: '专题频道',
      items: [
        { name:'学生校园', path:'/category/xsxy/' },
        { name:'伦理道德', path:'/category/lldd/' },
        { name:'每日大赛', path:'/category/mrds/' },
        { name:'网黄合集', path:'/category/whhj/' },
        { name:'瓜友点播', path:'/category/qghj/' },
        { name:'人人吃瓜', path:'/category/rrcg/' },
        { name:'领导干部', path:'/category/ldcg/' },
        { name:'竞技吃瓜', path:'/category/sjb/' },
        { name:'吃瓜看戏', path:'/category/qubk/' },
        { name:'原创博主', path:'/category/yczq/' }
      ]
    },
    {
      group: '视频与短剧',
      items: [
        { name:'成人视频', path:'/category/ysyl/' },
        { name:'国产视频', path:'/category/gcjq/' },
        { name:'探花精选', path:'/category/thjx/' },
        { name:'骚男骚女', path:'/category/snsn/' },
        { name:'软萌甜妹', path:'/category/jpll/' },
        { name:'擦边撩骚', path:'/category/dcbq/' },
        { name:'51原创短剧', path:'/category/51djc/' },
        { name:'AI成人短剧', path:'/category/cbdj/' },
        { name:'性爱技巧', path:'/category/zzs/' },
        { name:'往期活动', path:'/category/51hd/' }
      ]
    }
  ];

  /* Materialize real 96x96 PNG icons to hiker://files/tiankong/51吃瓜/icons/<name>.png (100% Glide compatible) */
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
      .replace(/&#58;/g, ':')
      .replace(/&quot;/g, '"')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&#(\d+);/g, function(_, n){ try{ return String.fromCharCode(parseInt(n, 10)); }catch(e){ return ''; } })
      .replace(/\uFFFD/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    return (s==='null'||s==='undefined') ? '' : s;
  }

  function origin(u){
    var m = String(u||'').match(/^(https?:\/\/[^\/?#]+)/i);
    return m ? m[1] : '';
  }

  function abs(u, base){
    u = String(u||'').trim().replace(/\\\//g,'/').replace(/&amp;/gi,'&');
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

  function isLive51Html(html){
    var s = String(html||'');
    return s.length > 3000 && (s.indexOf('schema.org/BlogPosting') >= 0 || s.indexOf('post-content') >= 0 || s.indexOf('/archives/') >= 0);
  }

  function discoverEndpoint(){
    for(var i=0;i<SEEDS.length;i++){
      var seed = SEEDS[i];
      try{
        var html = String(fetch(seed + '/', { headers: reqHeaders(seed + '/'), timeout: 7500 }) || '');
        if(isLive51Html(html)){
          setItem(KEY_EP, JSON.stringify({ url: seed, time: Date.now() }));
          saveDiag('ENDPOINT_OK', seed, '');
          return seed;
        }
      }catch(e){}
    }
    saveDiag('ENDPOINT_FAIL', '', '未找到可用的 51吃瓜 线路');
    return '';
  }

  function getEndpoint(force){
    if(!force){
      try{
        var c = JSON.parse(getItem(KEY_EP,'{}')||'{}');
        if(c && c.url && /^https?:\/\//i.test(c.url)) return origin(c.url);
      }catch(e){}
    }
    return discoverEndpoint() || SEEDS[0];
  }

  function req(pathOrUrl, opt){
    opt = opt || {};
    var base = getEndpoint(false);
    var url = /^https?:\/\//i.test(String(pathOrUrl||'')) ? String(pathOrUrl) : abs(pathOrUrl, base);
    var html = '';
    try{ html = String(fetch(url, { headers: reqHeaders(base+'/'), timeout: opt.timeout || 10000 }) || ''); }catch(e){ html = ''; }
    if(html && html.length > 500) return { html:html, url:url, base:origin(url)||base };
    if(opt.noRetry) throw new Error('页面请求失败');
    var base2 = discoverEndpoint();
    if(!base2) throw new Error('线路重试失败，请检查网络');
    var relPath = /^https?:\/\//i.test(String(pathOrUrl||'')) ? String(pathOrUrl).replace(/^https?:\/\/[^\/]+/i,'') : String(pathOrUrl||'/');
    var url2 = abs(relPath, base2);
    html = String(fetch(url2, { headers: reqHeaders(base2+'/'), timeout: opt.timeout || 10000 }) || '');
    if(!html || html.length < 200) throw new Error('页面内容为空');
    return { html:html, url:url2, base:base2 };
  }

  /* Pure Java AES-128-CBC/NoPadding Image Decryptor (key=f5d965df75336270, iv=97b60394abc2fbe1) + plain passthrough */
  function aesSuffix(){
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
          if(!isPlain && len >= 16){
            var aligned = len - (len % 16);
            var cipher = javax.crypto.Cipher.getInstance('AES/CBC/NoPadding');
            var keySpec = new javax.crypto.spec.SecretKeySpec(new java.lang.String('f5d965df75336270').getBytes('UTF-8'), 'AES');
            var ivSpec = new javax.crypto.spec.IvParameterSpec(new java.lang.String('97b60394abc2fbe1').getBytes('UTF-8'));
            cipher.init(javax.crypto.Cipher.DECRYPT_MODE, keySpec, ivSpec);
            var dec = cipher.doFinal(bytes, 0, aligned);
            return new java.io.ByteArrayInputStream(dec);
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

  function isNoiseImage(u){
    var x = String(u||'').replace(/[?#].*$/,'').toLowerCase();
    if(!x) return true;
    return /\/usr\/themes\/|\/usr\/plugins\/|\/upload-images\/d\d+\/common\/|\/(?:logos?|favicon|avatars?|placeholder|icons?|emojis?|smilies|stickers?|ads?|banners?)\//i.test(x) ||
      /(?:^|\/)(?:51cg|51chigua|chigua|download|article-wish|logo|default-cover|share-image|placeholder|favicon|emoji|smiley)(?:[._/-]|$)/i.test(x) ||
      /\.(?:svg|ico|gif)$/i.test(x);
  }

  function imgUrl(u, base){
    u = abs(u, base);
    if(!u || isNoiseImage(u)) return '';
    return u + aesSuffix();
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
    if(!found) out.unshift({ id:item.id||'', url:item.url, title:item.title, cover:item.cover||'', date:item.date||'', time:Date.now() });
    writeList(KEY_FAV, out);
    return !found;
  }
  function getHistory(){ return readList(KEY_HIS); }
  function addHistory(item){
    if(!item || !item.url) return;
    var a = getHistory(), out = [{ id:item.id||'', url:item.url, title:item.title, cover:item.cover||'', date:item.date||'', time:Date.now() }];
    for(var i=0;i<a.length;i++) if(a[i] && a[i].url !== item.url) out.push(a[i]);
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

  /* Test5 BlogPosting Article List Parser (Exact per-article cover binding + duplicate rejection) */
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
      var hrefM = chunk.match(/href="(?:https?:\/\/[^"]+)?(\/archives\/(\d+)\/)"/i);
      if(!hrefM) continue;
      var url = abs(hrefM[1], base), id = hrefM[2];
      if(seen[id]) continue;
      seen[id] = true;

      var titleM = chunk.match(/<h\d[^>]*class="[^"]*post-card-title[^"]*"[^>]*>([\s\S]*?)<\/h\d>/i) ||
                   chunk.match(/<h\d[^>]*>([\s\S]*?)<\/h\d>/i) ||
                   chunk.match(/title="([^"]{4,120})"/i);
      var title = clean(titleM ? titleM[1] : '');
      if(!title) continue;

      var dateM = chunk.match(/itemprop="date(?:Published|Modified)"[^>]+content="([^"]+)"/i) ||
                  chunk.match(/(\d{4}年\d{1,2}月\d{1,2}日|\d{4}-\d{2}-\d{2})/);
      var dateStr = dateM ? String(dateM[1]).slice(0, 10) : '';

      var authorM = chunk.match(/itemprop="author"[\s\S]{0,180}?itemprop="name"[^>]+content="([^"]+)"/i);
      var author = clean(authorM ? authorM[1] : '');

      // Exact Test5 cover extraction: [a-z]-bg-loader-url > loadBannerDirect > [a-z]-image-loader-url
      var bgM = chunk.match(/(?:^|[\s<])(?:[a-z]|data)-bg-loader-url\s*=\s*(["'])(.*?)\1/i) ||
                chunk.match(/(?:loadBannerDirect|loadImage)\s*\(\s*(["'])(.*?)\1/i) ||
                chunk.match(/(?:^|[\s<])(?:[a-z]|data)-image-loader-url\s*=\s*(["'])(.*?)\1/i);
      var rawImg = bgM ? abs(bgM[2], base) : '';
      if(rawImg && isNoiseImage(rawImg)) rawImg = '';
      if(rawImg){
        var k = rawImg.replace(/[?#].*$/,'').toLowerCase();
        imgCount[k] = (imgCount[k] || 0) + 1;
      }
      out.push({ id:id, url:url, title:title, rawImg:rawImg, date:dateStr, author:author });
    }
    // Reject cross-article duplicate promotional covers
    for(var j=0;j<out.length;j++){
      if(out[j].rawImg){
        var key = out[j].rawImg.replace(/[?#].*$/,'').toLowerCase();
        if(imgCount[key] > 1) out[j].rawImg = '';
      }
    }
    return out;
  }

  /* Pure Post-Content Detail Parser (Zero Ad GIFs, Zero Emojis, Zero Theme Icons!) */
  function extractPostContent(html){
    var s = String(html||'');
    var start = s.indexOf('<div class="post-content"');
    if(start < 0) start = s.search(/<div[^>]+class="[^"]*\bpost-content\b[^"]*"/i);
    if(start < 0) return '';
    var end = -1;
    var stopMarkers = ['<div class="tags"', '<div class="content-tabs"', '<div class="post-near"', '<div id="comments"', '<section class="comments"'];
    for(var i=0;i<stopMarkers.length;i++){
      var idx = s.indexOf(stopMarkers[i], start + 20);
      if(idx > start && (end < 0 || idx < end)) end = idx;
    }
    return end > start ? s.slice(start, end) : s.slice(start, start + 45000);
  }

  function parseDetail(html, pageUrl, base){
    html = String(html||'');
    var id = articleId(pageUrl);
    var titleM = html.match(/<h1[^>]*class="[^"]*post-title[^"]*"[^>]*>([\s\S]*?)<\/h1>/i) || html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
    var title = clean(titleM ? titleM[1] : '51吃瓜详情');
    var dateM = html.match(/itemprop="date(?:Published|Modified)"[^>]+content="([^"]+)"/i) || html.match(/(\d{4}年\d{1,2}月\d{1,2}日|\d{4}-\d{2}-\d{2})/);
    var dateStr = dateM ? String(dateM[1]).slice(0, 10) : '';
    var authorM = html.match(/itemprop="author"[\s\S]{0,180}?itemprop="name"[^>]+content="([^"]+)"/i);
    var author = clean(authorM ? authorM[1] : '');

    var pc = extractPostContent(html);

    // 1. Extract ONLY real article images inside .post-content
    var images = [], imgSeen = {};
    var imgRe = /<img\b[^>]*>/gi, im;
    while((im = imgRe.exec(pc)) !== null){
      var tag = im[0];
      if(/no-zoom\s*=\s*["']?true["']?/i.test(tag)) continue;
      var loaderM = tag.match(/(?:^|[\s<])(?:[a-z]|data)-image-loader-url\s*=\s*(["'])(.*?)\1/i) ||
                    tag.match(/\bdata-xkrkllgl\s*=\s*(["'])(.*?)\1/i);
      var isPreview = /data-image-preview\s*=\s*["']?true["']?/i.test(tag);
      var srcM = tag.match(/\b(?:data-original|data-src|src)\s*=\s*(["'])(.*?)\1/i);
      var raw = loaderM ? loaderM[2] : (isPreview && srcM ? srcM[2] : '');
      var u = abs(raw, base);
      if(!u || isNoiseImage(u)) continue;
      // Reject non-article ad/common paths explicitly
      if(/\/upload-images\/d\d+\/common\//i.test(u)) continue;
      var key = u.replace(/[?#].*$/,'').toLowerCase();
      if(imgSeen[key]) continue;
      imgSeen[key] = true;
      images.push(u);
    }

    // 2. Extract DPlayer HLS / MP4 videos inside .post-content (or full page fallback) + <video>/<source>
    var videos = [], vidSeen = {};
    var dpRe = /data-config=(?:'([^']+)'|"([^"]+)")/gi, dm;
    var scanArea = pc || html;
    while((dm = dpRe.exec(scanArea)) !== null){
      try{
        var rawJson = (dm[1] || dm[2] || '').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
        var cfg = JSON.parse(rawJson);
        var vu = cfg && cfg.video && cfg.video.url ? abs(cfg.video.url, base) : '';
        if(vu && !vidSeen[vu]){
          vidSeen[vu] = true;
          videos.push({ url: vu, pic: cfg.video.pic ? abs(cfg.video.pic, base) : '' });
        }
      }catch(e){}
    }
    var srcRe = /<(?:source|video)\b[^>]*\bsrc\s*=\s*["']([^"']+(?:\.m3u8|\.mp4)[^"']*)["']/gi, sm;
    while((sm = srcRe.exec(scanArea)) !== null){
      var sv = abs(sm[1], base);
      if(sv && !vidSeen[sv]){
        vidSeen[sv] = true;
        videos.push({ url: sv, pic: '' });
      }
    }

    // 3. Extract clean readable paragraphs from .post-content (skip ad/promo/address boilerplate)
    var paragraphs = [];
    var pRe = /<p\b[^>]*>([\s\S]*?)<\/p>/gi, pm;
    while((pm = pRe.exec(pc)) !== null){
      var txt = clean(pm[1]);
      if(!txt || txt.length < 4) continue;
      if(/^(?:关键词|相关推荐|往期回顾|点击下载|免费下载|官方APP|商务合作|广告招租|回家地址|防走丢)/i.test(txt)) continue;
      if(/51吃瓜最新地址|51吃瓜APP|加入交流群|官方微信QQ群|chigua\.com@pm\.me|播放异常\?|\b51cgf\d+\.com\b/i.test(txt)) continue;
      paragraphs.push(txt);
    }

    // 4. Extract article tags
    var tags = [], tagSeen = {};
    var tagRe = /<a[^>]+href="(?:https?:\/\/[^"]+)?(\/tag\/[^"\/]+\/)"[^>]*>([\s\S]*?)<\/a>/gi, tm;
    while((tm = tagRe.exec(html)) !== null){
      var turl = abs(tm[1], base), tname = clean(tm[2]);
      if(tname && tname.length <= 16 && !tagSeen[turl]){
        tagSeen[turl] = true;
        tags.push({ name:tname, url:turl });
        if(tags.length >= 12) break;
      }
    }

    // 5. Related articles (below .post-content)
    var related = parseArticles(html, base).filter(function(r){ return r.id !== id; }).slice(0, 8);
    return {
      id: id,
      url: pageUrl,
      title: title,
      date: dateStr,
      author: author,
      cover: images[0] || '',
      images: images,
      videos: videos,
      paragraphs: paragraphs,
      tags: tags,
      related: related
    };
  }

  /* Real Comments JSON Parser (/comments/<postId>.json) */
  function fetchComments(postId, base, ref){
    if(!postId) return [];
    try{
      var raw = String(fetch(base + '/comments/' + encodeURIComponent(postId) + '.json', {
        headers: reqHeaders(ref || (base + '/archives/' + postId + '/'), { 'Accept':'application/json' }),
        timeout: 8000
      }) || '');
      var arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    }catch(e){ return []; }
  }

  function buildCommentThreads(arr){
    var roots = [], children = {};
    for(var i=0;i<arr.length;i++){
      var it = arr[i];
      if(!it) continue;
      var pid = String(it.parent || '0');
      if(pid === '0' || !pid) roots.push(it);
      else{
        if(!children[pid]) children[pid] = [];
        children[pid].push(it);
      }
    }
    return { roots: roots, children: children };
  }

  /* UI Helpers */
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
      extra: { backgroundColor: active ? '#FFF1F2' : '', lineVisible: false }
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
      url: pageUrl('cg51Detail'),
      extra: { cg_url: item.url, cg_id: item.id || '', cg_title: item.title, cg_cover: item.rawImg || item.cover || '', pageTitle: item.title }
    };
  }
  function searchBox(isHome){
    return {
      title: '搜索',
      desc: '搜索吃瓜事件、关键词、人物',
      col_type: 'input',
      url: isHome
        ? "(function(){var w=String(input||'').trim();if(!w)return 'toast://请输入关键词';putMyVar('cg51_search_kw',w);return 'hiker://page/cg51Search?rule=&simple=true&p=fypage&kw='+encodeURIComponent(w);})()"
        : "(function(){var w=String(input||'').trim();putMyVar('cg51_search_kw',w);if(w)$.require('cg51').saveSearch(w);refreshPage(false);return 'hiker://empty';})()",
      extra: { defaultValue: isHome ? '' : qp('kw', getMyVar('cg51_search_kw','')), titleVisible: true, onChange: $.toString(function(){}) }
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
    var tab = String(getMyVar('cg51_home_tab', 'home') || 'home');
    setPageTitle('51吃瓜');
    try{
      if(pg === 1){
        d.push(searchBox(true));
        d.push({ title:'分类', pic_url:localIcon('category'), col_type:'icon_5', url:pageUrl('cg51Categories'), extra:{lineVisible:false} });
        d.push({ title:'热瓜', pic_url:localIcon('hot'),      col_type:'icon_5', url:pageUrl('cg51Category', true),   extra:{cg_cat_url:'/category/rdsj/', cg_cat_name:'热门大瓜', lineVisible:false} });
        d.push({ title:'榜单', pic_url:localIcon('rank'),     col_type:'icon_5', url:pageUrl('cg51Category', true),   extra:{cg_cat_url:'/category/mrdg/', cg_cat_name:'吃瓜榜单', lineVisible:false} });
        d.push({ title:'视频', pic_url:localIcon('video'),    col_type:'icon_5', url:pageUrl('cg51Category', true),   extra:{cg_cat_url:'/category/ysyl/', cg_cat_name:'成人视频', lineVisible:false} });
        d.push({ title:'我的', pic_url:localIcon('mine'),     col_type:'icon_5', url:pageUrl('cg51Mine'),       extra:{lineVisible:false} });
        for(var i=0;i<HOME_TABS.length;i++){
          var t = HOME_TABS[i];
          d.push(chip(t.name, tab===t.id, $('#noLoading#').lazyRule(function(v){ putMyVar('cg51_home_tab', v); refreshPage(false); return 'hiker://empty'; }, t.id), 'scroll_button'));
        }
      }

      var tabObj = HOME_TABS[0];
      for(var ti=0;ti<HOME_TABS.length;ti++) if(HOME_TABS[ti].id===tab){ tabObj = HOME_TABS[ti]; break; }
      var res = req(pagedPath(tabObj.path, pg));
      var list = parseArticles(res.html, res.base);
      if(pg === 1) d.push(section(tabObj.name, '共 ' + list.length + ' 篇 · 下拉翻页'));
      for(var ci=0;ci<list.length;ci++) d.push(articleCard(list[ci], cardCol(), res.base));
      if(!list.length && pg === 1) d.push(emptyCard('暂无吃瓜内容', '可切换上方频道或在「我的 → 设置」中重新探测线路'));
    }catch(e){
      d.push(emptyCard('首页加载失败', String(e&&e.message||e)));
      d.push({ title:'打开设置 · 重新探测线路', col_type:'text_center_1', url:pageUrl('cg51Settings') });
    }
    setResult(d);
  }

  function categories(){
    var d = [];
    setPageTitle('51吃瓜 · 全部分类');
    for(var gi=0;gi<CATEGORY_GROUPS.length;gi++){
      var grp = CATEGORY_GROUPS[gi];
      d.push(section(grp.group, grp.items.length + ' 个官方频道'));
      for(var i=0;i<grp.items.length;i++){
        var it = grp.items[i];
        d.push({
          title: it.name,
          col_type: 'flex_button',
          url: pageUrl('cg51Category', true),
          extra: { cg_cat_url: it.path, cg_cat_name: it.name, pageTitle: it.name }
        });
      }
    }
    setResult(d);
  }

  function category(){
    var d = [], pg = Number(typeof MY_PAGE!=='undefined'?MY_PAGE:1) || 1;
    var catUrl = qp('cg_cat_url', '/category/wpcz/'), catName = qp('cg_cat_name', '分类浏览');
    setPageTitle('51吃瓜 · ' + catName);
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
    var q = clean(qp('kw', getMyVar('cg51_search_kw', '')));
    if(q) putMyVar('cg51_search_kw', q);
    setPageTitle(q ? ('搜索 · ' + q) : '搜索吃瓜');
    if(pg === 1) d.push(searchBox(false));
    if(!q){
      if(pg === 1){
        var hs = searchHistory();
        if(hs.length){
          d.push({
            title: '‘‘’’<b><font color="#E11D48">▍</font> 最近搜索</b>',
            desc: '点击清空',
            col_type: 'text_1',
            url: $('#noLoading#').lazyRule(function(){ $.require('cg51').clearLocal('search'); refreshPage(false); return 'toast://搜索历史已清空'; }),
            extra: { lineVisible: false }
          });
          for(var i=0;i<hs.length;i++){
            d.push(chip(hs[i], false, $('#noLoading#').lazyRule(function(w){ putMyVar('cg51_search_kw', w); refreshPage(false); return 'hiker://empty'; }, hs[i]), 'flex_button'));
          }
        }
        var hots = ['网红', '明星', '学生', '校园', '探花', '反差', '黑料', '短剧'];
        d.push(section('热门吃瓜词', '点击一键检索'));
        for(var hi=0;hi<hots.length;hi++){
          d.push(chip(hots[hi], false, $('#noLoading#').lazyRule(function(w){ putMyVar('cg51_search_kw', w); refreshPage(false); return 'hiker://empty'; }, hots[hi]), 'flex_button'));
        }
      }
      setResult(d); return;
    }
    try{
      if(pg === 1) saveSearch(q);
      var path = '/search/' + encodeURIComponent(q) + '/' + pg + '/';
      var res = req(path);
      var list = parseArticles(res.html, res.base);
      if(pg === 1) d.push(section('搜索结果', '找到 ' + list.length + ' 篇相关吃瓜'));
      for(var j=0;j<list.length;j++) d.push(articleCard(list[j], cardCol(), res.base));
      if(!list.length && pg === 1) d.push(emptyCard('未找到相关文章', '试试更简短的关键词'));
    }catch(e){ d.push(emptyCard('搜索失败', String(e&&e.message||e))); }
    setResult(d);
  }

  function detail(){
    var d = [], url = qp('cg_url', ''), hintTitle = qp('cg_title', '51吃瓜详情'), hintCover = qp('cg_cover', '');
    if(!url){ setPageTitle(hintTitle); setResult([emptyCard('文章地址无效', '请返回列表重新点击')]); return; }
    try{
      var res = req(url);
      var x = parseDetail(res.html, res.url, res.base);
      var heroRaw = hintCover || x.cover;
      addHistory({ id:x.id, url:x.url, title:x.title, cover:heroRaw, date:x.date });
      setPageTitle(x.title);

      var heroPic = imgUrl(heroRaw, res.base) || localIcon('logo');
      var fav = isFav(x.url);
      var allComments = fetchComments(x.id, res.base, x.url);
      var threads = buildCommentThreads(allComments);

      /* Hero Header */
      var metaBits = [];
      if(x.date) metaBits.push(x.date);
      if(x.author) metaBits.push(x.author);
      if(x.images.length) metaBits.push(x.images.length + ' 张实拍图');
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
          var on = $.require('cg51').toggleFav(obj);
          refreshPage(false);
          return 'toast://' + (on ? '已加入本地收藏' : '已取消收藏');
        }, { id:x.id, url:x.url, title:x.title, cover:heroRaw, date:x.date })
      });
      d.push({
        title: '💬 评论 (' + allComments.length + ')',
        col_type: 'text_3',
        url: pageUrl('cg51Comments', true),
        extra: { cg_id: x.id, cg_title: x.title, cg_url: x.url, pageTitle: x.title + ' · 评论' }
      });
      d.push({ title:'🌐 原网页', col_type:'text_3', url:'web://' + x.url });

      /* Clickable Tags */
      if(x.tags.length){
        for(var ti=0;ti<x.tags.length;ti++){
          d.push({
            title: '#' + x.tags[ti].name,
            col_type: 'scroll_button',
            url: pageUrl('cg51Category', true),
            extra: { cg_cat_url: x.tags[ti].url, cg_cat_name: '#' + x.tags[ti].name, pageTitle: x.tags[ti].name }
          });
        }
      }

      /* Native HLS Videos (must append #isVideo=true#; use high-contrast #E11D48 text so visible on light & dark themes!) */
      if(x.videos.length){
        d.push(section('现场视频', '共 ' + x.videos.length + ' 段 · 点击直接原生播放'));
        for(var vi=0;vi<x.videos.length;vi++){
          var vUrl = x.videos[vi].url + ';{Referer@' + res.base + '/&&User-Agent@' + UA + '}#isVideo=true#';
          d.push({
            title: '‘‘’’<b><font color="#E11D48">▶ 立即播放现场视频' + (x.videos.length > 1 ? (' ' + (vi + 1)) : '') + '</font></b>',
            col_type: 'text_center_1',
            url: vUrl,
            extra: { lineVisible: false }
          });
        }
      }

      /* Readable Article Text */
      if(x.paragraphs.length){
        d.push(section('吃瓜正文', '已自动净化广告与推广段落'));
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
        var galleryUri = 'pics://' + decPics.join('&&');
        d.push({
          title: '‘‘’’<b><font color="#E11D48">▍</font> 正文实拍图集</b>',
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

      /* Hot Comments Preview + Full Comments Link */
      if(threads.roots.length){
        d.push({
          title: '‘‘’’<b><font color="#E11D48">▍</font> 瓜友热评</b>',
          desc: '共 ' + allComments.length + ' 条 · 点此查看全部评论 →',
          col_type: 'text_1',
          url: pageUrl('cg51Comments', true),
          extra: { cg_id: x.id, cg_title: x.title, cg_url: x.url, pageTitle: x.title + ' · 评论' }
        });
        for(var cm=0;cm<Math.min(threads.roots.length, 10);cm++){
          var c = threads.roots[cm];
          var kids = threads.children[String(c.coid)] || [];
          var replyText = '';
          if(kids.length){
            var rl = [];
            for(var ki=0;ki<Math.min(kids.length, 2);ki++){
              var kt = clean(kids[ki].text || '');
              if(kt) rl.push('↳ ' + clean(kids[ki].author || '瓜友') + '：' + kt);
            }
            if(rl.length) replyText = '\n' + rl.join('\n');
          }
          d.push({
            title: '‘‘’’<b>' + clean(c.author || '瓜友') + '</b>  <small><font color="#94A3B8">' + clean(c.date || '') + '</font></small>',
            desc: clean(c.text || '') + replyText,
            col_type: 'text_1',
            url: 'hiker://empty',
            extra: { lineVisible: true }
          });
        }
        if(threads.roots.length > 10){
          d.push({
            title: '‘‘’’<b><font color="#E11D48">查看全部评论（共 ' + allComments.length + ' 条）→</font></b>',
            col_type: 'text_center_1',
            url: pageUrl('cg51Comments', true),
            extra: { cg_id: x.id, cg_title: x.title, cg_url: x.url, backgroundColor: '#FFF1F2', lineVisible: false }
          });
        }
      }

      /* Related Articles */
      if(x.related.length){
        d.push(section('相关吃瓜', '继续探索热门大瓜'));
        for(var ri=0;ri<x.related.length;ri++) d.push(articleCard(x.related[ri], cardCol(), res.base));
      }
    }catch(e){
      d.push(emptyCard('详情加载失败', String(e&&e.message||e)));
    }
    setResult(d);
  }

  function comments(){
    var d = [], pg = Number(typeof MY_PAGE!=='undefined'?MY_PAGE:1) || 1;
    var postId = qp('cg_id', ''), title = qp('cg_title', '全部评论'), detailUrl = qp('cg_url', '');
    var base = origin(detailUrl) || getEndpoint(false);
    setPageTitle(title + ' · 评论');
    if(!postId){ d.push(emptyCard('评论参数无效', '请从文章详情页进入')); setResult(d); return; }
    var all = fetchComments(postId, base, detailUrl);
    var threads = buildCommentThreads(all);
    var pageSize = 25, start = (pg - 1) * pageSize, slice = threads.roots.slice(start, start + pageSize);
    if(pg === 1) d.push(section('全部瓜友评论', '共 ' + all.length + ' 条 · 下拉加载更多'));
    for(var i=0;i<slice.length;i++){
      var c = slice[i];
      var kids = threads.children[String(c.coid)] || [];
      var replyText = '';
      if(kids.length){
        var rl = [];
        for(var ki=0;ki<Math.min(kids.length, 4);ki++){
          var kt = clean(kids[ki].text || '');
          if(kt) rl.push('↳ ' + clean(kids[ki].author || '瓜友') + '：' + kt);
        }
        if(rl.length) replyText = '\n' + rl.join('\n');
      }
      d.push({
        title: '‘‘’’<b>' + clean(c.author || '瓜友') + '</b>  <small><font color="#94A3B8">' + clean(c.date || '') + '</font></small>',
        desc: clean(c.text || '') + replyText,
        col_type: 'text_1',
        url: 'hiker://empty',
        extra: { lineVisible: true }
      });
    }
    if(!slice.length && pg === 1) d.push(emptyCard('暂无评论'));
    setResult(d);
  }

  function mine(){
    var d = [], tab = String(getMyVar('cg51_mine_tab', 'fav') || 'fav');
    var base = getEndpoint(false);
    setPageTitle('51吃瓜 · 我的');
    d.push({
      title: '‘‘’’<b>51吃瓜 · 本地纯净版</b>',
      desc: VERSION + ' (Build ' + BUILD + ') · 零广告纯图阅读 · 本地优先运行',
      pic_url: localIcon('logo'),
      col_type: 'avatar',
      url: pageUrl('cg51Settings')
    });
    d.push({ title:'分类', pic_url:localIcon('category'), col_type:'icon_4', url:pageUrl('cg51Categories'), extra:{lineVisible:false} });
    d.push({ title:'热瓜', pic_url:localIcon('hot'),      col_type:'icon_4', url:pageUrl('cg51Category', true),   extra:{cg_cat_url:'/category/rdsj/', cg_cat_name:'热门大瓜', lineVisible:false} });
    d.push({ title:'视频', pic_url:localIcon('video'),    col_type:'icon_4', url:pageUrl('cg51Category', true),   extra:{cg_cat_url:'/category/ysyl/', cg_cat_name:'成人视频', lineVisible:false} });
    d.push({ title:'设置', pic_url:localIcon('settings'), col_type:'icon_4', url:pageUrl('cg51Settings'),   extra:{lineVisible:false} });

    var favs = getFavs(), hist = getHistory();
    d.push(chip('我的收藏 (' + favs.length + ')', tab==='fav', $('#noLoading#').lazyRule(function(){ putMyVar('cg51_mine_tab','fav'); refreshPage(false); return 'hiker://empty'; }), 'text_2'));
    d.push(chip('阅读历史 (' + hist.length + ')', tab==='history', $('#noLoading#').lazyRule(function(){ putMyVar('cg51_mine_tab','history'); refreshPage(false); return 'hiker://empty'; }), 'text_2'));
    var list = tab === 'fav' ? favs : hist;
    if(!list.length){
      d.push(emptyCard(tab==='fav'?'还没有收藏文章':'暂无阅读历史', '进入任意文章后可收藏或自动记录阅读历史'));
    }else{
      for(var i=0;i<list.length;i++) d.push(articleCard({ id:list[i].id||'', url:list[i].url, title:list[i].title, rawImg:list[i].cover||'', date:list[i].date||'' }, cardCol(), base));
    }
    setResult(d);
  }

  function settings(){
    var d = [], ep = getEndpoint(false), col = cardCol();
    setPageTitle('51吃瓜 · 设置与线路');
    d.push(section('线路管理', '当前可用站点：' + (ep || '未探测')));
    d.push({
      title: '重新探测可用线路',
      desc: '自动检测 51cg1.com 及备用域名',
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(){
        var u = $.require('cg51').discoverEndpoint();
        refreshPage(false);
        return 'toast://' + (u ? ('已切换至 ' + u) : '未探测到可用线路');
      })
    });
    d.push({ title:'打开官网原页', desc: ep || SEEDS[0], col_type:'text_1', url:'web://' + (ep || SEEDS[0]) + '/' });
    d.push(section('界面偏好', ''));
    d.push({
      title: '列表卡片视图：' + (col === 'movie_2' ? '双列大图' : (col === 'movie_1_left_pic' ? '单列左图资讯' : '三列紧凑')),
      desc: '点击循环切换双列 / 单列资讯 / 三列视图',
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(){
        var c = getItem('cg51_card_layout_v1','movie_2');
        setItem('cg51_card_layout_v1', c==='movie_2'?'movie_1_left_pic':(c==='movie_1_left_pic'?'movie_3':'movie_2'));
        refreshPage(false);
        return 'hiker://empty';
      })
    });
    d.push(section('数据维护', ''));
    d.push({ title:'清空搜索历史', col_type:'text_2', url:$('#noLoading#').lazyRule(function(){ $.require('cg51').clearLocal('search'); return 'toast://搜索历史已清空'; }) });
    d.push({ title:'清空阅读历史', col_type:'text_2', url:$('#noLoading#').lazyRule(function(){ $.require('cg51').clearLocal('history'); return 'toast://阅读历史已清空'; }) });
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
    discoverEndpoint: discoverEndpoint,
    parseArticles: parseArticles,
    parseDetail: parseDetail,
    isNoiseImage: isNoiseImage
  };
})();
return Cg51V3;

})()
