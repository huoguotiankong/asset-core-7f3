(function(){

/* Tiankong 黄果短剧 V2.0.0-test.1 (Build 20001) — Full V2 Website Parity + XOR Image Decrypt + Local-First */
var HuangGuoV2 = (function(){
  var VERSION = "2.0.0-test.1";
  var BUILD = 20001;
  var CORE_PATH = "hiker://files/tiankong/黄果短剧/main.js";
  var UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
  var ICONS = {"logo":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22g%22%20x1%3D%220%22%20y1%3D%220%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20offset%3D%220%25%22%20stop-color%3D%22%23FBBF24%22%2F%3E%3Cstop%20offset%3D%22100%25%22%20stop-color%3D%22%23EA580C%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2216%22%20fill%3D%22url(%23g)%22%2F%3E%3Cpath%20d%3D%22M24%2019l22%2013-22%2013V19z%22%20fill%3D%22%23FFF%22%2F%3E%3C%2Fsvg%3E","library":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2048%2048%22%3E%3Crect%20width%3D%2248%22%20height%3D%2248%22%20rx%3D%2214%22%20fill%3D%22%23FFF7ED%22%2F%3E%3Crect%20x%3D%2212%22%20y%3D%2212%22%20width%3D%2210%22%20height%3D%2210%22%20rx%3D%223%22%20fill%3D%22%23F59E0B%22%2F%3E%3Crect%20x%3D%2226%22%20y%3D%2212%22%20width%3D%2210%22%20height%3D%2210%22%20rx%3D%223%22%20fill%3D%22%23FB923C%22%2F%3E%3Crect%20x%3D%2212%22%20y%3D%2226%22%20width%3D%2210%22%20height%3D%2210%22%20rx%3D%223%22%20fill%3D%22%23FB923C%22%2F%3E%3Crect%20x%3D%2226%22%20y%3D%2226%22%20width%3D%2210%22%20height%3D%2210%22%20rx%3D%223%22%20fill%3D%22%23EA580C%22%2F%3E%3C%2Fsvg%3E","rank":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2048%2048%22%3E%3Crect%20width%3D%2248%22%20height%3D%2248%22%20rx%3D%2214%22%20fill%3D%22%23FEF2F2%22%2F%3E%3Crect%20x%3D%2212%22%20y%3D%2224%22%20width%3D%226%22%20height%3D%2212%22%20rx%3D%222%22%20fill%3D%22%23FB923C%22%2F%3E%3Crect%20x%3D%2221%22%20y%3D%2214%22%20width%3D%226%22%20height%3D%2222%22%20rx%3D%222%22%20fill%3D%22%23EF4444%22%2F%3E%3Crect%20x%3D%2230%22%20y%3D%2219%22%20width%3D%226%22%20height%3D%2217%22%20rx%3D%222%22%20fill%3D%22%23F59E0B%22%2F%3E%3C%2Fsvg%3E","topic":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2048%2048%22%3E%3Crect%20width%3D%2248%22%20height%3D%2248%22%20rx%3D%2214%22%20fill%3D%22%23EFF6FF%22%2F%3E%3Cpath%20d%3D%22M13%2018a4%204%200%200%201%204-4h14a4%204%200%200%201%204%204v12a4%204%200%200%201-4%204H17a4%204%200%200%201-4-4V18z%22%20fill%3D%22%233B82F6%22%2F%3E%3Cpath%20d%3D%22M21%2020l9%204-9%204v-8z%22%20fill%3D%22%23FFF%22%2F%3E%3C%2Fsvg%3E","latest":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2048%2048%22%3E%3Crect%20width%3D%2248%22%20height%3D%2248%22%20rx%3D%2214%22%20fill%3D%22%23ECFDF5%22%2F%3E%3Ccircle%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%2211%22%20fill%3D%22%2310B981%22%2F%3E%3Cpath%20d%3D%22M24%2017v8l5%203%22%20stroke%3D%22%23FFF%22%20stroke-width%3D%222.8%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22%2F%3E%3C%2Fsvg%3E","mine":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2048%2048%22%3E%3Crect%20width%3D%2248%22%20height%3D%2248%22%20rx%3D%2214%22%20fill%3D%22%23F5F3FF%22%2F%3E%3Ccircle%20cx%3D%2224%22%20cy%3D%2219%22%20r%3D%226%22%20fill%3D%22%238B5CF6%22%2F%3E%3Cpath%20d%3D%22M14%2035c1.5-5.5%205.5-8%2010-8s8.5%202.5%2010%208%22%20fill%3D%22%238B5CF6%22%2F%3E%3C%2Fsvg%3E","settings":"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2048%2048%22%3E%3Crect%20width%3D%2248%22%20height%3D%2248%22%20rx%3D%2214%22%20fill%3D%22%23F1F5F9%22%2F%3E%3Ccircle%20cx%3D%2224%22%20cy%3D%2224%22%20r%3D%225%22%20fill%3D%22%2364748B%22%2F%3E%3Cpath%20d%3D%22M24%2012v4m0%2016v4M12%2024h4m16%200h4m-20.5-8.5l2.8%202.8m11.4%2011.4l2.8%202.8m0-17l-2.8%202.8M18.3%2029.7l-2.8%202.8%22%20stroke%3D%22%2364748B%22%20stroke-width%3D%222.6%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E"};

  /* V2 Official Entry Seeds (automatically follow redirect to active cloudfront/business host) */
  var SEEDS = [
    'https://xovufj.com',
    'https://cxvwyp.com',
    'https://zvbucj.com',
    'https://d22lav3p0cjpkc.cloudfront.net',
    'https://dirglz0t2d41b.cloudfront.net',
    'https://d34wzz73ma7mar.cloudfront.net'
  ];
  var DISCOVERY = ['https://huangguoai.ai/', 'https://huangguo.com/'];

  var KEY_EP = 'huangguo_v2_endpoint';
  var KEY_DIAG = 'huangguo_v2_diag';
  var KEY_FAV = 'huangguo_favs_v1';
  var KEY_HIS = 'huangguo_history_v1';
  var KEY_SEA = 'huangguo_search_history_v1';
  var KEY_COL = 'huangguo_card_layout_v1';
  var KEY_GRP = 'huangguo_ep_group_v2';
  var KEY_REV = 'huangguo_ep_reverse_v2';

  var HOME_TABS = [
    { id:'home',         name:'精选首页', path:'/' },
    { id:'huangguojx',   name:'黄果精选', path:'/category/huangguojx/' },
    { id:'mrgx',         name:'每日更新', path:'/category/mrgx/' },
    { id:'rebang',       name:'热播飙升', path:'/category/rebang/' },
    { id:'yugao',        name:'新剧预告', path:'/category/yugao/' },
    { id:'remendduanju', name:'热门短剧', path:'/category/remendduanju/' }
  ];

  var LIB_SORTS = [
    { id:'latest',   name:'最新更新', path:'/list/ai-short-play/latest/' },
    { id:'popular',  name:'当前热播', path:'/list/ai-short-play/popular/' },
    { id:'original', name:'独家原创', path:'/list/ai-short-play/original/' }
  ];

  var RANK_TABS = [
    { id:'hot',   name:'热播榜', path:'/rank/' },
    { id:'new',   name:'新剧榜', path:'/rank/2/' },
    { id:'chase', name:'追剧榜', path:'/rank/3/' }
  ];

  var DEFAULT_TOPICS = [
    { id:'hggojixn', name:'黄果精选', count:'219部', path:'/topic/hggojixn/' },
    { id:'dushi',    name:'都市幻想', count:'348部', path:'/topic/dushi/' },
    { id:'xxyanyu',  name:'修仙艳遇', count:'118部', path:'/topic/xxyanyu/' },
    { id:'gdhg',     name:'古代后宫', count:'69部',  path:'/topic/gdhg/' },
    { id:'dymogai',  name:'电影魔改', count:'114部', path:'/topic/dymogai/' },
    { id:'cbduanju', name:'擦边短剧', count:'54部',  path:'/topic/cbduanju/' },
    { id:'crav',     name:'成人AV',   count:'70部',  path:'/topic/crav/' },
    { id:'mgdj',     name:'漫改短剧', count:'21部',  path:'/topic/mgdj/' }
  ];

  function clean(s){
    s = String(s==null?'':s)
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&#39;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/\s+/g, ' ')
      .trim();
    return (s==='null'||s==='undefined') ? '' : s;
  }

  function origin(u){
    var m = String(u||'').match(/^(https?:\/\/[^\/?#]+)/i);
    return m ? m[1] : '';
  }

  function abs(u, base){
    u = String(u||'').trim();
    if(!u || u.indexOf('javascript:')===0 || u==='#' || u.indexOf('data:')===0) return '';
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

  function siteCookie(host){
    try{ return String(getCookie(host || getEndpoint(false) || '') || ''); }catch(e){ return ''; }
  }

  function reqHeaders(ref, host){
    var h = { 'User-Agent': UA, 'Accept-Language': 'zh-CN,zh;q=0.9' };
    if(ref) h.Referer = ref;
    var ck = siteCookie(host || origin(ref));
    if(ck) h.Cookie = ck;
    return h;
  }

  function isV2Html(html){
    var s = String(html||'');
    return s.length > 2000 && (s.indexOf('poster-card') >= 0 || s.indexOf('detail-episode') >= 0 || s.indexOf('detail-title') >= 0 || s.indexOf('hero-card') >= 0 || s.indexOf('/topic/hggojixn') >= 0);
  }

  function probeSeed(seedUrl){
    try{
      var raw = fetch(seedUrl + '/', { headers: reqHeaders(seedUrl + '/', seedUrl), timeout: 6500, withHeaders: true });
      var pack = null, body = '', finalUrl = seedUrl;
      try{ pack = JSON.parse(String(raw||'')); }catch(e){}
      if(pack && typeof pack==='object' && pack.body!=null){
        body = String(pack.body||'');
        if(pack.url) finalUrl = String(pack.url);
      }else{
        body = String(raw||'');
      }
      if(isV2Html(body)){
        var o = origin(finalUrl) || origin(seedUrl);
        return { ok:true, origin:o, html:body };
      }
    }catch(e){}
    return { ok:false, origin:'' };
  }

  function discoverEndpoint(){
    var list = SEEDS.slice(), seen = {}, i;
    for(i=0;i<list.length;i++) seen[list[i]] = 1;
    for(i=0;i<list.length;i++){
      var r = probeSeed(list[i]);
      if(r.ok && r.origin){
        setItem(KEY_EP, JSON.stringify({ url:r.origin, t:Date.now() }));
        saveDiag('ENDPOINT_OK', r.origin, '');
        return r.origin;
      }
    }
    /* Fallback: scan discovery pages for new redirect domains */
    for(i=0;i<DISCOVERY.length;i++){
      try{
        var dh = String(fetch(DISCOVERY[i], { headers:{'User-Agent':UA}, timeout:6000 }) || '');
        var re = /https?:\/\/((?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,})/g, m;
        while((m = re.exec(dh)) !== null){
          var cand = 'https://' + m[1];
          if(seen[cand] || /huangguoai|huangguo\.com|google|yandex|t\.me|x\.com|w3\.org/i.test(cand)) continue;
          seen[cand] = 1;
          var pr = probeSeed(cand);
          if(pr.ok && pr.origin){
            setItem(KEY_EP, JSON.stringify({ url:pr.origin, t:Date.now() }));
            saveDiag('ENDPOINT_DISCOVERED', pr.origin, '');
            return pr.origin;
          }
        }
      }catch(e){}
    }
    saveDiag('ENDPOINT_FAIL', '', '未找到可用的黄果 V2 业务域名');
    return '';
  }

  function getEndpoint(force){
    if(!force){
      try{
        var c = JSON.parse(getItem(KEY_EP,'{}')||'{}');
        if(c && c.url && /^https?:\/\//i.test(c.url)) return origin(c.url);
      }catch(e){}
    }
    return discoverEndpoint();
  }

  function req(pathOrUrl, opt){
    opt = opt || {};
    var base = getEndpoint(false);
    if(!base) throw new Error('暂未找到可用的黄果短剧线路，请在设置中点击「重新探测线路」');
    var url = /^https?:\/\//i.test(String(pathOrUrl||'')) ? String(pathOrUrl) : abs(pathOrUrl, base);
    var html = '';
    try{ html = String(fetch(url, { headers: reqHeaders(base+'/', base), timeout: opt.timeout || 10000 }) || ''); }catch(e){ html = ''; }
    if(html && html.length > 500) return { html:html, url:url, base:origin(url)||base };
    if(opt.noRetry) throw new Error('页面请求失败');
    var base2 = discoverEndpoint();
    if(!base2) throw new Error('线路重试失败，请检查网络');
    var relPath = /^https?:\/\//i.test(String(pathOrUrl||'')) ? String(pathOrUrl).replace(/^https?:\/\/[^\/]+/i,'') : String(pathOrUrl||'/');
    var url2 = abs(relPath, base2);
    html = String(fetch(url2, { headers: reqHeaders(base2+'/', base2), timeout: opt.timeout || 10000 }) || '');
    if(!html || html.length < 200) throw new Error('页面内容为空');
    return { html:html, url:url2, base:base2 };
  }

  /* Pure Java XOR-100 Image Decryptor matching official V2 imgDecypt.js ('2019ysapp7527') */
  function imgSuffix(){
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
            var key = new java.lang.String('2019ysapp7527').getBytes('UTF-8');
            var klen = key.length, lim = len < 100 ? len : 100;
            for(var i = 0; i < lim; i++){
              bytes[i] = (bytes[i] ^ key[i % klen]);
            }
          }
        }
        return new java.io.ByteArrayInputStream(bytes);
      }finally{
        try{ if(bis!=null) bis.close(); }catch(_e){}
        try{ out.close(); }catch(_e2){}
      }
    });
  }

  function imgUrl(pic, base){
    pic = abs(pic, base);
    if(!pic) return '';
    if(pic.indexOf('data:')===0 || pic.indexOf('/static/')>=0 || pic.indexOf('placeholder')>=0) return pic;
    return pic + imgSuffix();
  }

  function attr(tag, name){
    var re = new RegExp(name + '\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\')', 'i');
    var m = String(tag||'').match(re);
    return m ? (m[1]!=null ? m[1] : (m[2]||'')) : '';
  }

  /* Parse V2 Poster Cards (.poster-card) & Hero Cards (.hero-card) */
  function parseHeroCards(html, base){
    var out = [], seen = {}, s = String(html||'');
    var re = /<a\b[^>]*class=["'][^"']*\bhero-card\b[^"']*["'][^>]*>([\s\S]*?)<\/a>/gi, m;
    while((m = re.exec(s)) !== null){
      var full = m[0], body = m[1];
      var href = attr(full, 'href');
      if(!href || href.indexOf('/detail/') < 0) continue;
      var u = abs(href, base);
      if(!u || seen[u]) continue;
      seen[u] = 1;
      var imgTag = (body.match(/<img\b[^>]*hero-image[^>]*>/i) || body.match(/<img\b[^>]*>/i) || [''])[0];
      var img = attr(imgTag, 'data-src') || attr(imgTag, 'src');
      var titleM = body.match(/class=["'][^"']*hero-title[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);
      var title = clean(titleM ? titleM[1] : (attr(imgTag, 'alt') || ''));
      if(!title) continue;
      out.push({ url:u, title:title, img:abs(img, base) });
    }
    return out;
  }

  function parsePosterCards(html, base){
    var out = [], seen = {}, s = String(html||'');
    var re = /<a\b([^>]*class=["'][^"']*\bposter-card\b[^"']*["'][^>]*)>([\s\S]*?)<\/a>/gi, m;
    while((m = re.exec(s)) !== null){
      var attrs = m[1], body = m[2];
      var href = attr(attrs, 'href');
      if(!href || href.indexOf('/detail/') < 0) continue;
      var u = abs(href, base);
      if(!u || seen[u]) continue;
      seen[u] = 1;
      var imgTag = (body.match(/<img\b[^>]*poster-cover-img[^>]*>/i) || body.match(/<img\b[^>]*>/i) || [''])[0];
      var img = attr(imgTag, 'data-src') || attr(imgTag, 'data-original') || attr(imgTag, 'src');
      if(img && img.indexOf('placeholder')>=0) img = attr(imgTag, 'data-src') || '';
      var titleM = body.match(/class=["'][^"']*poster-title[^"']*["'][^>]*>([\s\S]*?)<\/(?:div|h3|h2|p|span)>/i);
      var title = clean(titleM ? titleM[1] : (attr(imgTag, 'title') || attr(imgTag, 'alt') || ''));
      var epM = body.match(/class=["'][^"']*episode-badge[^"']*["'][^>]*>([\s\S]*?)<\/div>\s*<\/div>/i) || body.match(/class=["'][^"']*episode-badge[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);
      var ep = clean(epM ? epM[1] : '');
      var likeM = body.match(/class=["'][^"']*poster-like-badge-count[^"']*["'][^>]*>([\s\S]*?)<\/span>/i);
      var likes = clean(likeM ? likeM[1] : '');
      var flagM = body.match(/class=["'][^"']*poster-flag-badge[^"']*["'][^>]*alt=["']([^"']+)["']/i);
      var flag = clean(flagM ? flagM[1] : '');
      if(!title) continue;
      out.push({ url:u, title:title, img:abs(img, base), ep:ep, likes:likes, flag:flag });
    }
    return out;
  }

  function parseTopics(html, base){
    var out = [], seen = {}, s = String(html||'');
    var re = /<a\b([^>]*href=["'](\/topic\/[a-zA-Z0-9_-]+\/?)["'][^>]*)>([\s\S]*?)<\/a>/gi, m;
    while((m = re.exec(s)) !== null){
      var rel = m[2], body = m[3];
      var u = abs(rel, base);
      if(!u || seen[u]) continue;
      var text = clean(body);
      if(!text || text==='查看更多') continue;
      seen[u] = 1;
      var imgTag = (body.match(/<img\b[^>]*>/i) || [''])[0];
      var img = attr(imgTag, 'data-src') || attr(imgTag, 'src');
      var countM = text.match(/(\d+\s*部[^\s]*)/);
      var count = countM ? countM[1] : '';
      var name = clean(text.replace(count, ''));
      out.push({ url:u, name:name||text, count:count, img:abs(img, base) });
    }
    return out;
  }

  /* Parse V2 Detail Page (/detail/<slug>) */
  function parseDetail(html, url, base){
    var s = String(html||'');
    base = base || origin(url) || getEndpoint(false);
    var slugM = String(url||'').match(/\/detail\/([^\/?#]+)/i);
    var slug = slugM ? slugM[1] : '';

    var titleM = s.match(/<h1\b[^>]*class=["'][^"']*detail-title[^"']*["'][^>]*>([\s\S]*?)<\/h1>/i);
    var title = clean(titleM ? titleM[1] : '');
    if(!title){
      var ogT = s.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i);
      if(ogT) title = clean(ogT[1].replace(/\s*-\s*黄果短剧.*$/,''));
    }

    var coverTag = (s.match(/<img\b[^>]*class=["'][^"']*detail-cover[^"']*["'][^>]*>/i) || s.match(/<img\b[^>]*class=["'][^"']*detail-h5-bg-img[^"']*["'][^>]*>/i) || [''])[0];
    var cover = attr(coverTag, 'data-src') || attr(coverTag, 'data-original') || attr(coverTag, 'src');
    if(!cover || cover.indexOf('placeholder')>=0){
      var ogI = s.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i);
      if(ogI) cover = ogI[1];
    }
    cover = abs(cover, base);

    var introM = s.match(/<p\b[^>]*class=["'][^"']*detail-intro[^"']*["'][^>]*>([\s\S]*?)<\/p>/i);
    var desc = clean(introM ? introM[1] : '').replace(/^简介\s*[:：]\s*/, '');

    var metaParts = [];
    var h5m = s.match(/<span\b[^>]*class=["'][^"']*detail-meta-h5[^"']*["'][^>]*>([\s\S]*?)<\/span>/i);
    if(h5m) metaParts.push(clean(h5m[1]));
    var dateM = s.match(/上线时间\s*[:：]\s*([0-9.\-]+)/);
    if(dateM) metaParts.push('上线 ' + dateM[1]);
    var meta = metaParts.join(' · ');

    var tags = [], seenT = {};
    var tr = /<a\b([^>]*class=["'][^"']*detail-tag[^"']*["'][^>]*)>([\s\S]*?)<\/a>/gi, tm;
    while((tm = tr.exec(s)) !== null){
      var th = attr(tm[1], 'href') || attr(tm[1], 'data-tag-href');
      var tn = clean(tm[2]);
      var tu = abs(th, base);
      if(tn && tu && !seenT[tu]){ seenT[tu] = 1; tags.push({ name:tn, url:tu }); }
    }

    var eps = [], seenEp = {};
    var er = /<a\b([^>]*class=["'][^"']*\bdetail-episode\b[^"']*["'][^>]*)>([\s\S]*?)<\/a>/gi, em;
    while((em = er.exec(s)) !== null){
      var ea = em[1], eb = em[2];
      var epNo = parseInt(attr(ea, 'data-ep') || clean(eb).replace(/\D+/g,''), 10);
      if(!(epNo > 0) || seenEp[epNo]) continue;
      seenEp[epNo] = 1;
      var href = attr(ea, 'href');
      var chId = attr(ea, 'data-chapter-id');
      var epSlug = attr(ea, 'data-playlet-slug') || slug;
      var coins = parseInt(attr(ea, 'data-single-coins') || '0', 10) || 0;
      var locked = /data-coin-dialog-open|is-locked/i.test(ea) || !href || href.indexOf('javascript:')===0;
      var playUrl = (!locked && href) ? abs(href, base) : (epSlug && chId ? abs('/play/' + encodeURIComponent(epSlug) + '/' + encodeURIComponent(chId) + '/', base) : abs('/play/' + encodeURIComponent(epSlug) + '/', base));
      eps.push({ no:epNo, name:'第' + epNo + '集', url:playUrl, locked:locked, coins:coins, chapterId:chId });
    }
    eps.sort(function(a,b){ return a.no - b.no; });

    var related = parsePosterCards(s, base).filter(function(x){ return x.url !== url; }).slice(0, 12);
    return { slug:slug, url:url, title:title||'短剧详情', cover:cover, desc:desc, meta:meta, tags:tags, episodes:eps, related:related };
  }

  /* Resolve V2 Play Page (/play/<slug>/<chapterId>/) -> /h5/m3u8/<data-url> */
  function resolvePlay(playUrl, detailUrl, locked){
    var res = req(playUrl);
    var html = res.html, base = res.base;
    var m = html.match(/data-url=["']([^"']+\.m3u8[^"']*)["']/i)
      || html.match(/data-url=["']([^"']+\.mp4[^"']*)["']/i)
      || html.match(/"videoSrc"\s*:\s*"([^"]+)"/i);
    if(m && m[1]){
      var raw = String(m[1]).replace(/&amp;/g,'&').replace(/\\u0026/g,'&').replace(/\\\//g,'/').trim();
      var streamUrl = /^https?:\/\//i.test(raw) ? raw : (base + '/h5/m3u8/' + raw.replace(/^\/+/, ''));
      var h = ['User-Agent@' + UA.replace(/;/g,'；；'), 'Referer@' + playUrl];
      var ck = siteCookie(base);
      if(ck) h.push('Cookie@' + ck.replace(/;/g,'；；'));
      saveDiag('PLAY_READY', streamUrl, '');
      return { ok:true, url:streamUrl + ';{' + h.join('&&') + '}#isVideo=true#' };
    }
    saveDiag('PLAY_LOCKED_OR_MISSING', playUrl, locked ? '付费/解锁集' : '未提取到 data-url');
    return { ok:false, locked:!!locked, webUrl:detailUrl || playUrl };
  }

  /* Local User Data (Favorites, History, Search History) */
  function readList(k){ try{ var a = JSON.parse(getItem(k,'[]')||'[]'); return Array.isArray(a)?a:[]; }catch(e){ return []; } }
  function writeList(k,a){ setItem(k, JSON.stringify(Array.isArray(a)?a:[])); }
  function getFavs(){ return readList(KEY_FAV); }
  function isFav(url){ var a = getFavs(); for(var i=0;i<a.length;i++) if(a[i]&&a[i].url===url) return true; return false; }
  function toggleFav(item){
    if(!item || !item.url) return false;
    var a = getFavs(), on = false, out = [];
    for(var i=0;i<a.length;i++){
      if(a[i] && a[i].url===item.url) on = true;
      else out.push(a[i]);
    }
    if(!on) out.unshift({ url:item.url, title:clean(item.title), cover:item.cover||'', episode:clean(item.episode||''), time:Date.now() });
    writeList(KEY_FAV, out.slice(0, 200));
    return !on;
  }
  function getHistory(){ return readList(KEY_HIS); }
  function addHistory(item){
    if(!item || !item.url) return;
    var a = getHistory().filter(function(x){ return x && x.url !== item.url; });
    a.unshift({ url:item.url, title:clean(item.title), cover:item.cover||'', episode:clean(item.episode||''), epNo:Number(item.epNo||0), time:Date.now() });
    writeList(KEY_HIS, a.slice(0, 100));
  }
  function searchHistory(){ return readList(KEY_SEA).map(function(x){ return typeof x==='string'?x:(x&&x.title||''); }).filter(Boolean); }
  function saveSearch(q){
    q = clean(q); if(!q) return;
    var a = searchHistory().filter(function(x){ return x !== q; });
    a.unshift(q); writeList(KEY_SEA, a.slice(0, 20));
  }
  function clearLocal(which){
    if(which==='fav') writeList(KEY_FAV, []);
    else if(which==='history') writeList(KEY_HIS, []);
    else if(which==='search') writeList(KEY_SEA, []);
  }

  /* UI Helpers (Mango-Gold Tiankong Design) */
  function cardCol(){ return getItem(KEY_COL,'movie_3')==='movie_2' ? 'movie_2' : 'movie_3'; }
  function groupSize(){ var n = parseInt(getItem(KEY_GRP,'30')||'30', 10); return (n>=20 && n<=60) ? n : 30; }
  function pageUrl(path, extra){ return 'hiker://page/' + path + '?rule=黄果短剧&simple=true'; }
  function section(title, sub){
    return {
      title: '‘‘’’<b><font color="#1E293B">' + title + '</font></b>' + (sub ? '  <small><font color="#94A3B8">' + sub + '</font></small>' : ''),
      col_type: 'text_1',
      url: 'hiker://empty',
      extra: { lineVisible: false }
    };
  }
  function chip(label, active, url, col){
    return {
      title: active ? ('‘‘’’<b><font color="#EA580C">' + label + '</font></b>') : label,
      col_type: col || 'scroll_button',
      url: url,
      extra: { backgroundColor: active ? '#FFF7ED' : '', lineVisible: false }
    };
  }
  function emptyCard(title, desc){
    return { title:title, desc:desc||'', col_type:'long_text', url:'hiker://empty', extra:{ lineVisible:false } };
  }
  function dramaCard(item, col, base){
    var bits = [];
    if(item.flag) bits.push(item.flag);
    if(item.ep) bits.push(item.ep);
    if(item.likes) bits.push('♥' + item.likes);
    var pic = imgUrl(item.img || item.cover, base);
    return {
      title: item.title,
      desc: bits.join(' · '),
      pic_url: pic,
      img: pic,
      col_type: col || cardCol(),
      url: pageUrl('hgdramaDetail'),
      extra: { hg_url: item.url, hg_title: item.title, hg_cover: item.img || item.cover || '', pageTitle: item.title }
    };
  }
  function searchBox(isHome){
    return {
      title: '搜索短剧、主角、题材关键词',
      col_type: 'input',
      url: isHome
        ? "(function(){var w=String(input||'').trim();if(!w)return 'toast://请输入关键词';putMyVar('hg_search_kw',w);return 'hiker://page/hgdramaSearch?rule=黄果短剧&simple=true&kw='+encodeURIComponent(w);})()"
        : "(function(){var w=String(input||'').trim();putMyVar('hg_search_kw',w);if(w)$.require('hgdrama').saveSearch(w);refreshPage(false);return 'hiker://empty';})()",
      extra: { defaultValue: isHome ? '' : qp('kw', getMyVar('hg_search_kw','')), titleVisible: true, onChange: $.toString(function(){}) }
    };
  }
  function pagedUrl(basePath, page){
    page = Number(page || 1);
    if(page <= 1) return basePath;
    return basePath.replace(/\/$/, '') + '/page/' + page + '/';
  }

  /* Pages */
  function home(){
    var d = [], pg = Number(typeof MY_PAGE!=='undefined'?MY_PAGE:1) || 1;
    var tab = String(getMyVar('hg_home_tab', 'home') || 'home');
    setPageTitle('黄果短剧');
    try{
      if(pg === 1){
        d.push(searchBox(true));
        d.push({ title:'片库', pic_url:ICONS.library, col_type:'icon_5', url:pageUrl('hgdramaLibrary'), extra:{lineVisible:false} });
        d.push({ title:'热榜', pic_url:ICONS.rank,    col_type:'icon_5', url:pageUrl('hgdramaRank'),    extra:{lineVisible:false} });
        d.push({ title:'专题', pic_url:ICONS.topic,   col_type:'icon_5', url:pageUrl('hgdramaTopics'),  extra:{lineVisible:false} });
        d.push({ title:'最新', pic_url:ICONS.latest,  col_type:'icon_5', url:pageUrl('hgdramaLatest'),  extra:{lineVisible:false} });
        d.push({ title:'我的', pic_url:ICONS.mine,    col_type:'icon_5', url:pageUrl('hgdramaMine'),    extra:{lineVisible:false} });
        for(var i=0;i<HOME_TABS.length;i++){
          var t = HOME_TABS[i];
          d.push(chip(t.name, tab===t.id, $('#noLoading#').lazyRule(function(v){ putMyVar('hg_home_tab', v); refreshPage(false); return 'hiker://empty'; }, t.id), 'scroll_button'));
        }
      }

      var tabObj = HOME_TABS[0];
      for(var ti=0;ti<HOME_TABS.length;ti++) if(HOME_TABS[ti].id===tab){ tabObj = HOME_TABS[ti]; break; }

      if(tab === 'home' && pg > 1){
        setResult(d); return;
      }

      var res = req(tab === 'home' ? '/' : pagedUrl(tabObj.path, pg));
      if(pg === 1 && tab === 'home'){
        var heroes = parseHeroCards(res.html, res.base);
        if(heroes.length){
          var h0 = heroes[0];
          d.push({
            title: '‘‘’’<b>今日推荐 · ' + h0.title + '</b>',
            pic_url: imgUrl(h0.img, res.base),
            col_type: 'pic_1_card',
            url: pageUrl('hgdramaDetail'),
            extra: { hg_url: h0.url, hg_title: h0.title, hg_cover: h0.img, lineVisible: false }
          });
        }
        var hist = getHistory().slice(0, 3);
        if(hist.length){
          d.push(section('继续观看', '点击续播最近记录'));
          for(var hi=0;hi<hist.length;hi++){
            d.push(dramaCard({ url:hist[hi].url, title:hist[hi].title, img:hist[hi].cover, ep:hist[hi].episode||'继续观看' }, 'movie_3', res.base));
          }
        }
        d.push(section('精选热剧', '共 ' + parsePosterCards(res.html, res.base).length + ' 部'));
      }else if(pg === 1){
        d.push(section(tabObj.name, '第 ' + pg + ' 页'));
      }

      var cards = parsePosterCards(res.html, res.base);
      for(var ci=0;ci<cards.length;ci++) d.push(dramaCard(cards[ci], cardCol(), res.base));
      if(!cards.length && pg === 1) d.push(emptyCard('暂无短剧内容', '可切换上方频道或在「我的 → 设置」中重新探测线路'));
    }catch(e){
      d.push(emptyCard('首页加载失败', String(e&&e.message||e)));
      d.push({ title:'打开设置 · 重新探测线路', col_type:'text_center_1', url:pageUrl('hgdramaSettings') });
    }
    setResult(d);
  }

  function library(){
    var d = [], pg = Number(typeof MY_PAGE!=='undefined'?MY_PAGE:1) || 1;
    var sort = String(getMyVar('hg_lib_sort', 'latest') || 'latest');
    setPageTitle('黄果短剧 · 片库');
    try{
      if(pg === 1){
        for(var i=0;i<LIB_SORTS.length;i++){
          var s = LIB_SORTS[i];
          d.push(chip(s.name, sort===s.id, $('#noLoading#').lazyRule(function(v){ putMyVar('hg_lib_sort', v); refreshPage(false); return 'hiker://empty'; }, s.id), 'text_3'));
        }
      }
      var cur = LIB_SORTS[0];
      for(var j=0;j<LIB_SORTS.length;j++) if(LIB_SORTS[j].id===sort){ cur = LIB_SORTS[j]; break; }
      var res = req(pagedUrl(cur.path, pg));
      var cards = parsePosterCards(res.html, res.base);
      if(pg === 1) d.push(section('AI 短剧片库 · ' + cur.name, cards.length + ' 部'));
      for(var k=0;k<cards.length;k++) d.push(dramaCard(cards[k], cardCol(), res.base));
      if(!cards.length && pg === 1) d.push(emptyCard('片库暂无内容'));
    }catch(e){ d.push(emptyCard('片库加载失败', String(e&&e.message||e))); }
    setResult(d);
  }

  function rank(){
    var d = [], pg = Number(typeof MY_PAGE!=='undefined'?MY_PAGE:1) || 1;
    var tab = String(getMyVar('hg_rank_tab', 'hot') || 'hot');
    setPageTitle('黄果短剧 · 榜单');
    try{
      if(pg === 1){
        for(var i=0;i<RANK_TABS.length;i++){
          var r = RANK_TABS[i];
          d.push(chip(r.name, tab===r.id, $('#noLoading#').lazyRule(function(v){ putMyVar('hg_rank_tab', v); refreshPage(false); return 'hiker://empty'; }, r.id), 'text_3'));
        }
      }
      var cur = RANK_TABS[0];
      for(var j=0;j<RANK_TABS.length;j++) if(RANK_TABS[j].id===tab){ cur = RANK_TABS[j]; break; }
      var res = req(pagedUrl(cur.path, pg));
      var cards = parsePosterCards(res.html, res.base);
      if(pg === 1) d.push(section(cur.name, '实时人气排行'));
      for(var k=0;k<cards.length;k++){
        var c = cards[k];
        var prefix = (pg === 1 && k < 3) ? ('TOP' + (k+1) + ' · ') : '';
        d.push(dramaCard({ url:c.url, title:prefix + c.title, img:c.img, ep:c.ep, likes:c.likes, flag:c.flag }, cardCol(), res.base));
      }
      if(!cards.length && pg === 1) d.push(emptyCard('榜单暂无数据'));
    }catch(e){ d.push(emptyCard('榜单加载失败', String(e&&e.message||e))); }
    setResult(d);
  }

  function topics(){
    var d = [];
    setPageTitle('黄果短剧 · 专题合集');
    try{
      var res = req('/topic/');
      var list = parseTopics(res.html, res.base);
      if(!list.length){
        list = DEFAULT_TOPICS.map(function(t){ return { url:abs(t.path, res.base), name:t.name, count:t.count, img:'' }; });
      }
      d.push(section('全部专题', '共 ' + list.length + ' 个精选合集'));
      for(var i=0;i<list.length;i++){
        var tp = list[i];
        d.push({
          title: '‘‘’’<b>' + tp.name + '</b>',
          desc: tp.count || '点击查看专题短剧',
          pic_url: tp.img ? imgUrl(tp.img, res.base) : ICONS.topic,
          col_type: tp.img ? 'movie_2' : 'text_2',
          url: pageUrl('hgdramaList'),
          extra: { hg_list_url: tp.url, hg_title: tp.name, pageTitle: tp.name }
        });
      }
    }catch(e){ d.push(emptyCard('专题加载失败', String(e&&e.message||e))); }
    setResult(d);
  }

  function listing(){
    var d = [], pg = Number(typeof MY_PAGE!=='undefined'?MY_PAGE:1) || 1;
    var url = qp('hg_list_url', ''), title = qp('hg_title', '专题列表');
    setPageTitle(title);
    if(!url){ d.push(emptyCard('列表地址无效', '请从专题或标签进入')); setResult(d); return; }
    try{
      var res = req(pagedUrl(url, pg));
      var cards = parsePosterCards(res.html, res.base);
      if(pg === 1) d.push(section(title, cards.length + ' 部短剧'));
      for(var i=0;i<cards.length;i++) d.push(dramaCard(cards[i], cardCol(), res.base));
      if(!cards.length && pg === 1) d.push(emptyCard('该专题/标签暂无更多内容'));
    }catch(e){ d.push(emptyCard('列表加载失败', String(e&&e.message||e))); }
    setResult(d);
  }

  function latest(){
    var d = [], pg = Number(typeof MY_PAGE!=='undefined'?MY_PAGE:1) || 1;
    setPageTitle('黄果短剧 · 每日最新');
    try{
      var res = req(pagedUrl('/today-update/', pg));
      var cards = parsePosterCards(res.html, res.base);
      if(pg === 1) d.push(section('今日最新更新', cards.length + ' 部'));
      for(var i=0;i<cards.length;i++) d.push(dramaCard(cards[i], cardCol(), res.base));
      if(!cards.length && pg === 1) d.push(emptyCard('暂无最新更新'));
    }catch(e){ d.push(emptyCard('最新列表加载失败', String(e&&e.message||e))); }
    setResult(d);
  }

  function search(){
    var d = [], pg = Number(typeof MY_PAGE!=='undefined'?MY_PAGE:1) || 1;
    var q = clean(qp('kw', getMyVar('hg_search_kw', '')));
    if(q) putMyVar('hg_search_kw', q);
    setPageTitle(q ? ('搜索 · ' + q) : '搜索短剧');
    if(pg === 1) d.push(searchBox(false));
    if(!q){
      if(pg === 1){
        var hs = searchHistory();
        if(hs.length){
          d.push(section('最近搜索', '点击快速检索'));
          for(var i=0;i<hs.length;i++){
            d.push(chip(hs[i], false, $('#noLoading#').lazyRule(function(w){ putMyVar('hg_search_kw', w); refreshPage(false); return 'hiker://empty'; }, hs[i]), 'flex_button'));
          }
        }else{
          d.push(emptyCard('输入关键词开始搜索', '支持剧名、题材与主角名搜索'));
        }
      }
      setResult(d); return;
    }
    try{
      if(pg === 1) saveSearch(q);
      var path = pg <= 1 ? ('/search/?q=' + encodeURIComponent(q)) : ('/search/page/' + pg + '/?q=' + encodeURIComponent(q));
      var res = req(path);
      var cards = parsePosterCards(res.html, res.base);
      if(pg === 1) d.push(section('搜索结果', '找到 ' + cards.length + ' 部相关短剧'));
      for(var j=0;j<cards.length;j++) d.push(dramaCard(cards[j], cardCol(), res.base));
      if(!cards.length && pg === 1) d.push(emptyCard('未找到相关短剧', '试试更短的关键词'));
    }catch(e){ d.push(emptyCard('搜索失败', String(e&&e.message||e))); }
    setResult(d);
  }

  function playEpisode(playUrl, detailUrl, title, cover, epNo, locked, coins){
    try{
      addHistory({ url:detailUrl, title:title, cover:cover, episode:'看到第' + epNo + '集', epNo:epNo });
      setItem('hg_last_' + detailUrl, String(epNo));
    }catch(e){}
    try{
      var r = resolvePlay(playUrl, detailUrl, locked);
      if(r.ok) return r.url;
      if(locked){
        var tip = '第 ' + epNo + ' 集为官网金币/会员集' + (coins ? ('（' + coins + '金币）') : '') + '，当前会话未解锁。是否打开官网登录/解锁？';
        return 'confirm://' + tip + '.js:' + JSON.stringify('web://' + detailUrl);
      }
      return 'confirm://未提取到该集直链，是否使用网页播放？.js:' + JSON.stringify('video://' + playUrl);
    }catch(e){
      return 'toast://播放解析失败：' + String(e&&e.message||e);
    }
  }

  function detail(){
    var d = [], url = qp('hg_url', ''), hintTitle = qp('hg_title', '短剧详情'), hintCover = qp('hg_cover', '');
    if(!url){ setPageTitle(hintTitle); setResult([emptyCard('详情地址无效', '请返回列表重新点击')]); return; }
    try{
      var res = req(url);
      var x = parseDetail(res.html, res.url, res.base);
      if(!x.cover && hintCover) x.cover = hintCover;
      setPageTitle(x.title);

      var poster = imgUrl(x.cover, res.base);
      var lastEp = parseInt(getItem('hg_last_' + x.url, '0') || '0', 10);
      var fav = isFav(x.url);

      /* Hero Blurred Poster Header */
      d.push({
        title: x.title,
        desc: x.meta || (x.episodes.length ? ('共 ' + x.episodes.length + ' 集') : ''),
        pic_url: poster,
        img: poster,
        url: poster || 'hiker://empty',
        col_type: 'movie_1_vertical_pic_blur',
        extra: { gradient: true, lineVisible: false }
      });

      /* Primary Play Button */
      var target = null;
      if(lastEp > 0){
        for(var ti=0;ti<x.episodes.length;ti++) if(x.episodes[ti].no === lastEp){ target = x.episodes[ti]; break; }
      }
      if(!target && x.episodes.length) target = x.episodes[0];
      if(target){
        d.push({
          title: '‘‘’’<b><font color="#FFFFFF">' + (lastEp > 0 ? ('▶ 继续观看 · 第 ' + target.no + ' 集') : ('▶ 立即播放 · 第 ' + target.no + ' 集')) + '</font></b>',
          col_type: 'text_center_1',
          url: $('#noLoading#').lazyRule(function(pu, du, t, c, no, lk, cn){
            return $.require('hgdrama').playEpisode(pu, du, t, c, no, lk, cn);
          }, target.url, x.url, x.title, x.cover, target.no, !!target.locked, Number(target.coins||0)),
          extra: { backgroundColor: '#F59E0B', lineVisible: false }
        });
      }

      /* 3-Column Quick Action Row */
      d.push({
        title: fav ? '★ 已收藏' : '☆ 收藏',
        col_type: 'text_3',
        url: $('#noLoading#').lazyRule(function(obj){
          var on = $.require('hgdrama').toggleFav(obj);
          refreshPage(false);
          return 'toast://' + (on ? '已加入本地收藏' : '已取消收藏');
        }, { url:x.url, title:x.title, cover:x.cover, episode:x.episodes.length ? ('共'+x.episodes.length+'集') : '' })
      });
      d.push({ title:'🌐 官网解锁', col_type:'text_3', url:'web://' + x.url });
      d.push({ title:'🔗 复制链接', col_type:'text_3', url:'copy://' + x.url });

      /* Clickable Tags */
      if(x.tags.length){
        for(var gi=0;gi<x.tags.length;gi++){
          d.push({
            title: '#' + x.tags[gi].name,
            col_type: 'scroll_button',
            url: pageUrl('hgdramaList'),
            extra: { hg_list_url: x.tags[gi].url, hg_title: '#' + x.tags[gi].name, pageTitle: x.tags[gi].name }
          });
        }
      }

      /* Synopsis */
      if(x.desc){
        d.push(section('剧情简介', ''));
        d.push({ title:x.desc, col_type:'long_text', url:'hiker://empty', extra:{ lineVisible:false } });
      }

      /* Episode Playlist */
      if(x.episodes.length){
        var rev = getItem(KEY_REV, '0') === '1';
        var eps = x.episodes.slice();
        if(rev) eps.reverse();
        var freeCount = 0;
        for(var fc=0;fc<eps.length;fc++) if(!eps[fc].locked) freeCount++;
        d.push({
          title: '‘‘’’<b>选集列表</b>',
          desc: '共 ' + eps.length + ' 集（免费 ' + freeCount + ' 集）· ' + (rev ? '倒序' : '正序') + '（点此切换）',
          col_type: 'text_1',
          url: $('#noLoading#').lazyRule(function(){
            setItem('huangguo_ep_reverse_v2', getItem('huangguo_ep_reverse_v2','0')==='1'?'0':'1');
            refreshPage(false);
            return 'hiker://empty';
          }),
          extra: { lineVisible: false }
        });
        var gs = groupSize(), groups = Math.ceil(eps.length / gs);
        var gk = 'hg_ep_grp_' + x.slug, gIdx = parseInt(getMyVar(gk, '0') || '0', 10);
        if(gIdx < 0 || gIdx >= groups) gIdx = 0;
        if(groups > 1){
          for(var g=0;g<groups;g++){
            var st = g * gs + 1, ed = Math.min((g+1) * gs, eps.length);
            d.push(chip(st + '-' + ed, g===gIdx, $('#noLoading#').lazyRule(function(k,v){ putMyVar(k,v); refreshPage(false); return 'hiker://empty'; }, gk, String(g)), 'flex_button'));
          }
        }
        var show = groups > 1 ? eps.slice(gIdx * gs, Math.min((gIdx+1) * gs, eps.length)) : eps;
        for(var ei=0;ei<show.length;ei++){
          var ep = show[ei];
          var isCur = lastEp === ep.no;
          var label = ep.locked ? ('【锁】' + ep.no) : ('第' + ep.no + '集');
          d.push({
            title: isCur ? ('‘‘’’<b><font color="#EA580C">' + label + '</font></b>') : label,
            col_type: 'text_4',
            url: $('#noLoading#').lazyRule(function(pu, du, t, c, no, lk, cn){
              return $.require('hgdrama').playEpisode(pu, du, t, c, no, lk, cn);
            }, ep.url, x.url, x.title, x.cover, ep.no, !!ep.locked, Number(ep.coins||0)),
            extra: { backgroundColor: isCur ? '#FFF7ED' : '', lineVisible: false }
          });
        }
      }else{
        d.push(emptyCard('暂未解析到选集', '可点击上方「官网解锁」直接查看原网页'));
      }

      /* Related Dramas */
      if(x.related.length){
        d.push(section('猜你喜欢', '更多热门短剧'));
        for(var ri=0;ri<x.related.length;ri++) d.push(dramaCard(x.related[ri], 'movie_3', res.base));
      }
    }catch(e){
      setPageTitle(hintTitle);
      d.push(emptyCard('详情加载失败', String(e&&e.message||e)));
    }
    setResult(d);
  }

  function mine(){
    var d = [], tab = String(getMyVar('hg_mine_tab', 'fav') || 'fav');
    setPageTitle('我的 · 黄果短剧');
    d.push(chip('本地收藏 (' + getFavs().length + ')', tab==='fav', $('#noLoading#').lazyRule(function(){ putMyVar('hg_mine_tab','fav'); refreshPage(false); return 'hiker://empty'; }), 'text_2'));
    d.push(chip('观看历史 (' + getHistory().length + ')', tab==='his', $('#noLoading#').lazyRule(function(){ putMyVar('hg_mine_tab','his'); refreshPage(false); return 'hiker://empty'; }), 'text_2'));
    d.push({ title:'设置与线路诊断', pic_url:ICONS.settings, col_type:'text_1', url:pageUrl('hgdramaSettings') });
    var base = ''; try{ base = getEndpoint(false); }catch(e){}
    var list = tab === 'his' ? getHistory() : getFavs();
    if(!list.length){
      d.push(emptyCard(tab==='his' ? '暂无观看历史' : '暂无本地收藏', '观看或收藏短剧后会在这里显示'));
    }else{
      for(var i=0;i<list.length;i++){
        d.push(dramaCard({ url:list[i].url, title:list[i].title, img:list[i].cover, ep:list[i].episode }, 'movie_3', base));
      }
    }
    setResult(d);
  }

  function settings(){
    var d = [], ep = '';
    try{ ep = getEndpoint(false) || '未获取'; }catch(e){ ep = '未获取'; }
    setPageTitle('黄果短剧 · 设置');
    d.push(section('显示设置', ''));
    d.push({
      title: '海报网格布局',
      desc: cardCol()==='movie_2' ? '双列大卡' : '三列竖海报（推荐）',
      col_type: 'text_1',
      url: 'select://' + JSON.stringify({ title:'海报网格布局', options:['三列竖海报','双列大卡'], col:2, js:"setItem('huangguo_card_layout_v1', input==='双列大卡'?'movie_2':'movie_3');refreshPage(false);'hiker://empty'" })
    });
    d.push({
      title: '选集每组显示数量',
      desc: groupSize() + ' 集 / 组',
      col_type: 'text_1',
      url: 'select://' + JSON.stringify({ title:'选集分组', options:['20','30','50'], col:3, js:"setItem('huangguo_ep_group_v2', input);refreshPage(false);'hiker://empty'" })
    });
    d.push(section('站点线路', '当前：' + ep));
    d.push({
      title: '重新探测可用 V2 线路',
      desc: '自动从最新引导域名切换可用业务站',
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(){
        var u = $.require('hgdrama').discoverEndpoint();
        refreshPage(false);
        return u ? ('toast://已切换可用线路：' + u) : 'toast://暂未探测到可用线路';
      })
    });
    d.push({ title:'打开官网登录 / 会员解锁', desc:'登录后的 Cookie 会自动带入播放请求', col_type:'text_1', url:'web://' + (ep.indexOf('http')===0 ? ep : SEEDS[0]) + '/' });
    d.push(section('本地数据', ''));
    d.push({ title:'清空搜索历史', col_type:'text_2', url:$('#noLoading#').lazyRule(function(){ $.require('hgdrama').clearLocal('search'); return 'toast://搜索历史已清空'; }) });
    d.push({ title:'清空观看历史', col_type:'text_2', url:$('#noLoading#').lazyRule(function(){ $.require('hgdrama').clearLocal('history'); return 'toast://观看历史已清空'; }) });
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
    home: home,
    library: library,
    rank: rank,
    topics: topics,
    listing: listing,
    latest: latest,
    search: search,
    detail: detail,
    mine: mine,
    settings: settings,
    playEpisode: playEpisode,
    toggleFav: toggleFav,
    saveSearch: saveSearch,
    clearLocal: clearLocal,
    discoverEndpoint: discoverEndpoint,
    parseHeroCards: parseHeroCards,
    parsePosterCards: parsePosterCards,
    parseTopics: parseTopics,
    parseDetail: parseDetail,
    resolvePlay: resolvePlay
  };
})();
return HuangGuoV2;

})()
