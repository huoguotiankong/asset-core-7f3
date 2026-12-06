(function(){

/* Tiankong 黄果短剧 V2.0.0-test.2 (Build 20002) — Official Free huangguoai.com + AES-CBC Cover + Local PNG Icons */
var HuangGuoV2 = (function(){
  var VERSION = "2.0.1-test.1";
  var BUILD = 20007;
  var DIR = "hiker://files/tiankong/黄果短剧";
  var CORE_PATH = "hiker://files/tiankong/黄果短剧/main.js";
  var UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
  var ICON_B64 = {"logo":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAF+klEQVR42u2d2XIbRRSG8wY24FiWRGTPM/hFnJhc6i6BLKxiCxCzheAYxVkmiR32bBASEi9yuHQVm1Uq4BVcxZLAjfaRZI1LnqaO1A4QnJozUveckXz+qv8Fvr816ull/h07WCwWi8VSKDtlxOxFI24vGqa9YCzX50dW6/MjVn1uxKnPjYj6belb0l8Pt3xzWKyBbwyLta+kr4NjYu1L6S+kr8VEDXwVvEvUruwStcvSl6Q/l/7s8aarn0p/Iv2x9EdRUf1Q+mLUqV6MWpXZ6GplNrpcmYmalZlIvHIhEgs29CVjwE4ZCTtlZOxFQzS9YIj6/EjLc9LBht90ZVZ6BhwRlQvS5yOZyvlIonIuMhAk8DF7yTDtlOHYKQm+N+G3fC4iKmbEqZgR0zobjlHDn7CXJPjtA79p62wY7FhnwhP+g79jjNpLRsZekuC3J3xhnZE+Hc5Yp8OjfsGPN0c9w9+E3/KpsGOdCsd1w080wTP8B+G3PD0ETjB8OvjCOtl0Qsdjh+Hj4ItyckiUPxiKq/zD5We+N/hgpzw1NKpiqsmzHe/wRXkKHMqomOcz/Pbgi/KJpic6ecN1GH5H8EV5MuSUJ0OxdgIwGX7H8Ft+P2S2s7DmMHwl8MFO6XgIv4AnVzUZvhr4onQcPJjwEkCG4SuFL0rvDWaw8GMMXzl8UTrWtPufsdzJYvjq4YvSu4NxTAAmw9cCH+w+G5J7uAxfPXxRemdw2TUAuYHO8NXDB69iArAo4W/8le5V+KL09k7LPQDioyObqn+zt9fggx1MAKSPnX9r48+0qN/Z2yvwRfGtncI9AOJn/lZa/2W6J+DjAyD8w32YNu6lRT31RFfDL76JCYB4tuOm9Z+nuxY+PgDCqSZGjXtpsbYw3nXwixOYAIjn+V60/tN0V8EvHsUGQPiS1Y7Wbo93Bfzi0QFEAMRvuO2qcTcdePjFNxABUC8vdKrarfHAwscFQLy2o0KNP9KBhF98HRMA8cKaStVu7gkUfHwAhKuaqtX4fUXUbuwJBPzCa5gAiJeUdcleOUkOHxkA7Xq+TsGvoXp9Nxn8whFMAMSbKX7I/jFJAr9w5DFkAIQ7WX6p8duKqF7b7Sv8wquYAIi3Ef1W/fukb/DxARDu4VKpemVMO/zCK5gAiDfQKdX4dUUrfFQA1KcXgqDq5TEt8AsvYwIgPjoSiAAujWmBX3gJFQDtuR3yR5CmkQ/wcQEQH5rqxcfOJvzCi48iAiA+seb7NPTbpLY/3Afh59EBEB4X9PNx0xz1PsLPJzABEJ/V9GXUf5fUOtV8GHx8AIQHZX0b9QTw8y9gAiA+pax11Gt+yXKDjw+A8Ii4tlEfAPj55zEBEJ/PV76+o3ltxwt8dACU5/OVvVD5sLDmFX7+uUfcA6C+HNEtq5rtwMcHQHgzpeNRH2D4+WcxARBfC2pr1F8d6wr4+WewARBeC/K8m+XTTpYK+DlUAMR3svD7uWNdBz/3NDYAwjtZQdvDVQkfFwDxhTi3UwzdDD93GBMA8W3ELc/x/JD09eiILvi5w/3IAAhvI2496nsDfu4QJoDW9/PJbiPen1oSHJrSDT93qN/BBGBRXgWFUe/3cUGf4IvcwX73TxXI5oiuvgoaUPjgVUwAywxfC3yRO9Dv/rka2ZnC8NXDB5uIAJqFNQxfPXyRfarf/ZNl0BbE8LXAF9kn+3Bf0JVtQQxfLXz8h7xlVRPDVwcfjP9wK/Rkyaomhq8GvpPd3+ete0z2ZDH8zuGL7P4+bx/vBkFJmezJYvidwYfR317hG5SUMfyO4IM7K3qTJWUMvz34nVWYyABGZUkZw/cG38nu61PTrgcNcQzfE3yR3dentlUPGuIYPhq+njY9aIhj+ETwNwUNcbKkjOH//5mvt8zzfghTQ6NQUsbw/5ntKPvD9RTEidCE7Mnazi9Z/hc6/yeEyVAMerJkVdN2Wtsx237D1SHoyYKqJmgL6uUlZVjV9Lyw5nsYxwZjUFgDnSlQ2wHNEVBeAN/P74ajI3B6ATbQYQ8XthFhJwu9mcJisVgsFlJ/AxQWvA2LptyuAAAAAElFTkSuQmCC","library":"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","rank":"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","topic":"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","tags":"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","latest":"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","mine":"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","settings":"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"};

  /* Official Free HuangGuo Entry Seeds (from https://huangguoai.com/go-home/) */
  var SEEDS = [
    'https://huangguoai.com',
    'https://huangguoai.ai',
    'https://huangguoai.me',
    'https://d2f1636icqru0f.cloudfront.net',
    'https://hgai49.com',
    'https://545.dfyywnzli.cc',
    'https://a8a44.hdylxmbk.cc'
  ];

  var KEY_EP = 'huangguo_free_endpoint_v2';
  var KEY_DIAG = 'huangguo_free_diag_v2';
  var KEY_FAV = 'huangguo_favs_v1';
  var KEY_HIS = 'huangguo_history_v1';
  var KEY_SEA = 'huangguo_search_history_v1';
  var KEY_COL = 'huangguo_card_layout_v1';
  var KEY_GRP = 'huangguo_ep_group_v2';
  var KEY_REV = 'huangguo_ep_reverse_v2';
  var KEY_HEVC = 'huangguo_prefer_hevc_v2';

  var HOME_TABS = [
    { id:'home',      name:'精选首页', path:'/' },
    { id:'original',  name:'黄果原创', path:'/original/' },
    { id:'aiduanju',  name:'AI短剧',   path:'/ai-duanju/' },
    { id:'aimanju',   name:'AI漫剧',   path:'/ai-manju/' },
    { id:'recommend', name:'编辑推荐', path:'/recommend' },
    { id:'newest',    name:'今日最新', path:'/newest' }
  ];

  var LIB_ZONES = [
    { id:'original',  name:'黄果原创', path:'/original/' },
    { id:'aiduanju',  name:'AI短剧',   path:'/ai-duanju/' },
    { id:'aimanju',   name:'AI漫剧',   path:'/ai-manju/' },
    { id:'recommend', name:'编辑推荐', path:'/recommend' }
  ];

  var RANK_TABS = [
    { id:'hot',       name:'热播榜', path:'/ranks/hot/' },
    { id:'recommend', name:'推荐榜', path:'/ranks/recommend/' },
    { id:'potential', name:'潜力榜', path:'/ranks/potential/' }
  ];

  var DEFAULT_TOPICS = [
    { slug:'huangguoduanjuyuanchuang', name:'黄果短剧原创爆款专辑', path:'/topics/huangguoduanjuyuanchuang/' },
    { slug:'hot-aiduanju',             name:'热门AI短剧精选',       path:'/topics/hot-aiduanju/' },
    { slug:'luanlun-aiduanju',         name:'禁忌伦理短剧',         path:'/topics/luanlun-aiduanju/' },
    { slug:'xiaoyuan-qingcun',         name:'校园青春合集',         path:'/topics/xiaoyuan-qingcun/' },
    { slug:'aimori-chongsheng',        name:'末日重生合集',         path:'/topics/aimori-chongsheng/' },
    { slug:'gufen-wuxiachuanyue',      name:'古风武侠穿越',         path:'/topics/gufen-wuxiachuanyue/' },
    { slug:'xianxia-qihuanyaoxiai',    name:'仙侠奇幻爱恋',         path:'/topics/xianxia-qihuanyaoxiai/' },
    { slug:'paranormal-aiduanju',      name:'灵异悬疑短剧',         path:'/topics/paranormal-aiduanju/' },
    { slug:'xiangcun-aichengren',      name:'乡村都市合集',         path:'/topics/xiangcun-aichengren/' },
    { slug:'baihe-nvtong',             name:'百合甜恋合集',         path:'/topics/baihe-nvtong/' },
    { slug:'tiancai-nantong',          name:'高能逆袭合集',         path:'/topics/tiancai-nantong/' },
    { slug:'oumei-duanju',             name:'欧美风情短剧',         path:'/topics/oumei-duanju/' }
  ];

  var OFFICIAL_TAGS = [
    { slug:'dushi',     name:'都市',   group:'热门题材' },
    { slug:'xiandai',   name:'现代',   group:'热门题材' },
    { slug:'gufeng',    name:'古风',   group:'热门题材' },
    { slug:'xiaoyuan',  name:'校园',   group:'热门题材' },
    { slug:'tianchong', name:'甜宠',   group:'热门题材' },
    { slug:'nixi',      name:'逆袭',   group:'热门题材' },
    { slug:'qihuan',    name:'奇幻',   group:'热门题材' },
    { slug:'hougong',   name:'后宫',   group:'热门题材' },
    { slug:'zhichang',  name:'职场',   group:'人气风格' },
    { slug:'youxi',     name:'游戏',   group:'人气风格' },
    { slug:'naodong',   name:'脑洞',   group:'人气风格' },
    { slug:'xitong',    name:'系统',   group:'人气风格' },
    { slug:'danvzhu',   name:'大女主', group:'人气风格' },
    { slug:'dananzhu',  name:'大男主', group:'人气风格' },
    { slug:'shunv',     name:'熟女',   group:'特色标签' },
    { slug:'nianxia',   name:'年下',   group:'特色标签' },
    { slug:'luanlun',   name:'伦理',   group:'特色标签' },
    { slug:'muzi',      name:'母子',   group:'特色标签' },
    { slug:'ntr',       name:'NTR',    group:'特色标签' },
    { slug:'lvmao',     name:'绿帽',   group:'特色标签' }
  ];

  /* Materialize real 96x96 PNG icons into hiker://files/tiankong/黄果短剧/icons/<name>.png (100% Glide compatible!) */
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

  function reqHeaders(ref, extra){
    var h = { 'User-Agent': UA, 'Accept-Language': 'zh-CN,zh;q=0.9' };
    if(ref) h.Referer = ref;
    if(extra){ for(var k in extra) if(Object.prototype.hasOwnProperty.call(extra, k)) h[k] = extra[k]; }
    return h;
  }

  function isFreeSiteHtml(html){
    var s = String(html||'');
    return s.length > 2000 && (s.indexOf('hg-drama-card') >= 0 || s.indexOf('videoInitialData') >= 0 || s.indexOf('hg-topic-card') >= 0 || s.indexOf('/ai-duanju/') >= 0);
  }

  function discoverEndpoint(){
    for(var i=0;i<SEEDS.length;i++){
      var seed = SEEDS[i];
      try{
        var html = String(fetch(seed + '/', { headers: reqHeaders(seed + '/'), timeout: 7000 }) || '');
        if(isFreeSiteHtml(html)){
          setItem(KEY_EP, JSON.stringify({ url: seed, time: Date.now() }));
          saveDiag('ENDPOINT_OK', seed, '');
          return seed;
        }
      }catch(e){}
    }
    saveDiag('ENDPOINT_FAIL', '', '未找到可用的免费黄果短剧线路');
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

  /* Pure Java AES-128-CBC/NoPadding Image Decryptor matching huangguoai.com CryptoImageProtocol */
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

  function imgUrl(u, base){
    u = abs(u, base);
    if(!u || /cover-placeholder|placeholder\.png/i.test(u)) return '';
    return u + '@Referer=' + encodeURIComponent((base || getEndpoint(false)) + '/') + imgSuffix();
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
    if(!found) out.unshift({ url:item.url, id:item.id||'', title:item.title, cover:item.cover||'', episode:item.episode||'', time:Date.now() });
    writeList(KEY_FAV, out);
    return !found;
  }
  function getHistory(){ return readList(KEY_HIS); }
  function addHistory(item){
    if(!item || !item.url) return;
    var a = getHistory(), out = [{ url:item.url, id:item.id||'', title:item.title, cover:item.cover||'', episode:item.episode||'', epNo:item.epNo||1, time:Date.now() }];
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
  function cardCol(){ return getItem(KEY_COL, 'movie_3') === 'movie_2' ? 'movie_2' : 'movie_3'; }
  function groupSize(){ var n = parseInt(getItem(KEY_GRP, '30')||'30', 10); return n===20||n===50 ? n : 30; }

  /* Free Site HTML & JSON Parsers */
  function parseDramaCards(html, base){
    var out = [], seen = {};
    var parts = String(html||'').split(/<div\s+class="hg-drama-card(?:"|\s)/i);
    for(var i=1;i<parts.length;i++){
      var block = parts[i].slice(0, 2600);
      var hrefM = block.match(/href="(\/video\/(\d+)\/)"/i);
      if(!hrefM) continue;
      var url = abs(hrefM[1], base);
      var vid = hrefM[2];
      if(seen[vid]) continue;
      var imgM = block.match(/data-src="([^"]+)"/i) || block.match(/<img[^>]+src="([^"]+)"/i);
      var titleM = block.match(/class="hg-drama-card__title"[^>]*>[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>/i) || block.match(/data-track-title="([^"]+)"/i) || block.match(/alt="([^"]+)"/i);
      var badgeM = block.match(/class="hg-drama-card__badge"[^>]*>([\s\S]*?)<\/span>/i);
      var scoreM = block.match(/class="hg-drama-card__score"[^>]*>([\s\S]*?)<\/span>/i);
      var epM = block.match(/class="hg-drama-card__episode"[^>]*>([\s\S]*?)<\/span>/i);
      var viewM = block.match(/class="hg-drama-card__views"[^>]*>([\s\S]*?)<\/span>/i);
      var title = clean(titleM ? titleM[1] : '');
      if(!title) continue;
      seen[vid] = true;
      out.push({
        id: vid,
        url: url,
        title: title,
        img: imgM ? abs(imgM[1], base) : '',
        badge: clean(badgeM ? badgeM[1] : ''),
        score: clean(scoreM ? scoreM[1] : ''),
        ep: clean(epM ? epM[1] : ''),
        views: clean(viewM ? viewM[1] : '')
      });
    }
    return out;
  }

  function parseRankItems(html, base){
    var out = [], seen = {};
    var parts = String(html||'').split(/class="hg-rank-item(?:"|\s)/i);
    for(var i=1;i<parts.length;i++){
      var block = parts[i].slice(0, 2800);
      var hrefM = block.match(/href="(\/video\/(\d+)\/)"/i);
      if(!hrefM) continue;
      var url = abs(hrefM[1], base), vid = hrefM[2];
      if(seen[vid]) continue;
      var imgM = block.match(/data-src="([^"]+)"/i) || block.match(/<img[^>]+src="([^"]+)"/i);
      var titleM = block.match(/class="hg-rank-item__title"[^>]*>[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>/i) || block.match(/data-track-title="([^"]+)"/i) || block.match(/alt="([^"]+)"/i);
      var epM = block.match(/class="hg-rank-item__ep"[^>]*>([\s\S]*?)<\/span>/i);
      var scoreM = block.match(/class="hg-rank-item__score"[^>]*>([\s\S]*?)<\/span>/i);
      var descM = block.match(/class="hg-rank-item__desc"[^>]*>([\s\S]*?)<\/p>/i);
      var heatM = block.match(/class="hg-rank-item__heat-value"[^>]*>([\s\S]*?)<\/span>/i);
      var title = clean(titleM ? titleM[1] : '');
      if(!title) continue;
      seen[vid] = true;
      out.push({
        rank: out.length + 1,
        id: vid,
        url: url,
        title: title,
        img: imgM ? abs(imgM[1], base) : '',
        ep: clean(epM ? epM[1] : ''),
        score: clean(scoreM ? scoreM[1] : ''),
        desc: clean(descM ? descM[1] : ''),
        heat: clean(heatM ? heatM[1] : '')
      });
    }
    return out;
  }

  function parseHotSearches(html){
    var out = [], seen = {}, re = /data-search-hot="([^"]+)"/gi, m;
    while((m = re.exec(String(html||''))) !== null){
      var w = clean(m[1]);
      if(w && !seen[w]){ seen[w] = true; out.push(w); }
      if(out.length >= 12) break;
    }
    return out;
  }

  function parseTopics(html, base){
    var out = [], seen = {};
    var re = /<a[^>]+class="[^"]*hg-topic-card[^"]*"[^>]+href="(\/topics\/[^"\/]+\/)"[^>]*>([\s\S]*?)<\/a>/gi, m;
    while((m = re.exec(String(html||''))) !== null){
      var url = abs(m[1], base);
      if(!url || seen[url]) continue;
      var body = m[2];
      var imgM = body.match(/data-src="([^"]+)"/i) || body.match(/<img[^>]+src="([^"]+)"/i);
      var nameM = body.match(/class="hg-topic-card__title"[^>]*>([\s\S]*?)<\/h\d>/i) || body.match(/alt="([^"]+)"/i);
      var metaM = body.match(/class="hg-topic-card__meta"[^>]*>([\s\S]*?)<\/p>/i);
      var name = clean(nameM ? nameM[1] : '');
      if(!name) continue;
      seen[url] = true;
      out.push({ url:url, name:name, count:clean(metaM?metaM[1]:''), img:imgM?abs(imgM[1], base):'' });
    }
    return out;
  }

  function fmtDur(sec){
    sec = parseInt(sec || '0', 10);
    if(!sec || sec <= 0) return '';
    var m = Math.floor(sec / 60), s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function parseDetail(html, pageUrl, base){
    html = String(html||'');
    var data = null;
    var jm = html.match(/<script[^>]+id="videoInitialData"[^>]*>([\s\S]*?)<\/script>/i);
    if(jm){
      try{ data = JSON.parse(jm[1].trim()); }catch(e){ data = null; }
    }
    var vidM = String(pageUrl||'').match(/\/video\/(\d+)/i);
    var id = (data && data.id ? String(data.id) : (vidM ? vidM[1] : ''));
    var title = clean((data && data.title) || (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)||[])[1] || '黄果短剧');
    var cover = abs((data && (data.coverSrc || data.posterSrc)) || '', base);
    var desc = clean(data && data.description || '');
    var author = clean(data && data.author || '');
    var metaParts = [];
    if(author) metaParts.push('导演/出品：' + author);
    if(data && data.views) metaParts.push(String(data.views) + '播放');
    if(data && data.likes) metaParts.push('♥' + String(data.likes));
    if(data && data.time) metaParts.push(String(data.time));

    var tags = [];
    if(data && Array.isArray(data.tagLinks)){
      for(var ti=0;ti<data.tagLinks.length;ti++){
        var tl = data.tagLinks[ti];
        if(tl && tl.name && tl.url) tags.push({ name:clean(tl.name), url:abs(tl.url, base) });
      }
    }

    var episodes = [], epSeen = {};
    var synopses = (data && data.episodeSynopses && typeof data.episodeSynopses === 'object') ? data.episodeSynopses : {};
    if(data && data.trackingEpisodes && typeof data.trackingEpisodes === 'object'){
      var keys = Object.keys(data.trackingEpisodes).sort(function(a,b){ return Number(a) - Number(b); });
      for(var ki=0;ki<keys.length;ki++){
        var item = data.trackingEpisodes[keys[ki]];
        var no = Number(item && item.episode || keys[ki]);
        if(!no || epSeen[no]) continue;
        epSeen[no] = true;
        episodes.push({
          no: no,
          title: '第' + no + '集',
          duration: fmtDur(item && item.drama_duration),
          synopsis: clean(synopses[String(no)] || ''),
          videoId: id
        });
      }
    }
    if(!episodes.length){
      var epRe = /href="\/video\/\d+(?:\/ep-(\d+))?\/"/gi, em;
      while((em = epRe.exec(html)) !== null){
        var eno = em[1] ? parseInt(em[1], 10) : 1;
        if(eno > 0 && !epSeen[eno]){
          epSeen[eno] = true;
          episodes.push({ no:eno, title:'第'+eno+'集', duration:'', synopsis:clean(synopses[String(eno)]||''), videoId:id });
        }
      }
      episodes.sort(function(a,b){ return a.no - b.no; });
    }
    if(!episodes.length && id){
      episodes.push({ no:1, title:'第1集', duration:'', synopsis:'', videoId:id });
    }

    var comments = [];
    var commentsCount = Number(data && data.commentsCount || 0);
    if(data && Array.isArray(data.comments)){
      for(var ci=0;ci<Math.min(data.comments.length, 15);ci++){
        var c = data.comments[ci];
        if(c && c.text) comments.push({ author:clean(c.author||'网友'), text:clean(c.text), time:clean(c.time||''), likes:String(c.likes||'0'), pinned:!!c.pinned });
      }
      if(!commentsCount) commentsCount = data.comments.length;
    }

    var related = parseDramaCards(html, base).filter(function(r){ return r.id !== id; }).slice(0, 12);
    return { id:id, url:pageUrl, title:title, cover:cover, desc:desc, meta:metaParts.join(' · '), tags:tags, episodes:episodes, comments:comments, commentsCount:commentsCount, related:related };
  }

  /* 100% Free Playback Resolver: POST /api/videos/<id>/episodes/<ep>/playback (GET /m3m/play fallback) */
  function buildHikerPlayUrl(streamUrl, cdn, base){
    var h = { 'User-Agent': UA, 'Referer': base + '/' };
    if(cdn && cdn.m3u8Enabled && cdn.authKey && cdn.authValue) h[cdn.authKey] = String(cdn.authValue);
    if(cdn && cdn.app) h['x-cdn-app'] = String(cdn.app);
    var parts = [];
    for(var k in h) if(Object.prototype.hasOwnProperty.call(h, k)) parts.push(k + '@' + h[k]);
    return streamUrl + ';{' + parts.join('&&') + '}';
  }

  function resolvePlay(videoId, epNo, detailUrl){
    var base = origin(detailUrl) || getEndpoint(false);
    var vid = String(videoId||'').trim();
    var ep = Math.max(1, parseInt(epNo || '1', 10) || 1);
    if(!vid) return { ok:false, error:'视频编号无效' };

    var preferHevc = getItem(KEY_HEVC, '0') === '1';
    var ref = detailUrl || (base + '/video/' + vid + '/');
    var payload = null;

    // 1. Primary: Official POST /api/videos/<id>/episodes/<ep>/playback
    try{
      var apiUrl = base + '/api/videos/' + vid + '/episodes/' + ep + '/playback';
      var raw = String(fetch(apiUrl, {
        method: 'POST',
        headers: reqHeaders(ref, { 'Content-Type':'application/json', 'Accept':'application/json', 'Origin': base }),
        body: '{}',
        timeout: 10000
      }) || '');
      var j = JSON.parse(raw);
      if(j && j.data && j.data.streams) payload = j.data;
    }catch(e){}

    // 2. Fallback: Official public GET /m3m/play/<id>/<bucket>.json?kind=episode&ep=<ep>
    if(!payload){
      try{
        var bucket = Math.floor(Date.now() / 1800000);
        var getUrl = base + '/m3m/play/' + vid + '/' + bucket + '.json?kind=episode&ep=' + ep;
        var raw2 = String(fetch(getUrl, { headers: reqHeaders(ref, { 'Accept':'application/json' }), timeout: 10000 }) || '');
        var j2 = JSON.parse(raw2);
        if(j2 && j2.status === 1 && j2.data) payload = j2.data;
      }catch(e2){}
    }

    if(payload){
      var streams = payload.streams || {};
      var streamUrl = (preferHevc && streams.hevc) ? streams.hevc : (streams.main || streams.hevc || payload.url || '');
      if(streamUrl && /^https?:\/\//i.test(streamUrl)){
        return { ok:true, url: buildHikerPlayUrl(streamUrl, payload.cdn || {}, base), rawUrl: streamUrl };
      }
    }
    return { ok:false, error:'未获取到播放直链' };
  }

  /* UI Helpers */
  function pageUrl(path, paged){
    return 'hiker://page/' + path + '?rule=&simple=true' + (paged ? '&p=fypage' : '');
  }
  function section(title, sub){
    return {
      title: '‘‘’’<b><font color="#EA580C">▍</font> ' + title + '</b>',
      desc: sub ? ('‘‘’’<small><font color="#64748B">' + sub + '</font></small>') : '',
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
    if(item.badge) bits.push(item.badge);
    if(item.score) bits.push(item.score);
    if(item.ep) bits.push(item.ep);
    else if(item.episode) bits.push(item.episode);
    if(item.views) bits.push(item.views);
    var pic = imgUrl(item.img || item.cover, base);
    return {
      title: item.title,
      desc: bits.join(' · '),
      pic_url: pic,
      img: pic,
      col_type: col || cardCol(),
      url: pageUrl('hgdramaDetail'),
      extra: { hg_url: item.url, hg_id: item.id || '', hg_title: item.title, hg_cover: item.img || item.cover || '', pageTitle: item.title }
    };
  }
  function searchBox(isHome){
    return {
      title: '搜索',
      desc: '搜索短剧、主角、题材关键词',
      col_type: 'input',
      url: isHome
        ? "(function(){var w=String(input||'').trim();if(!w)return 'toast://请输入关键词';putMyVar('hg_search_kw',w);return 'hiker://page/hgdramaSearch?rule=&simple=true&p=fypage&kw='+encodeURIComponent(w);})()"
        : "(function(){var w=String(input||'').trim();putMyVar('hg_search_kw',w);if(w)$.require('hgdrama').saveSearch(w);refreshPage(false);return 'hiker://empty';})()",
      extra: { defaultValue: isHome ? '' : qp('kw', getMyVar('hg_search_kw','')), titleVisible: true, onChange: $.toString(function(){}) }
    };
  }
  function pagedUrl(basePath, page){
    page = Number(page || 1);
    if(page <= 1) return basePath;
    return basePath + (basePath.indexOf('?') >= 0 ? '&' : '?') + 'page=' + page;
  }

  /* Pages */
  function home(){
    var d = [], pg = Number(typeof MY_PAGE!=='undefined'?MY_PAGE:1) || 1;
    var tab = String(getMyVar('hg_home_tab', 'home') || 'home');
    setPageTitle('黄果短剧');
    try{
      if(pg === 1){
        d.push(searchBox(true));
        d.push({ title:'片库', pic_url:localIcon('library'), col_type:'icon_5', url:pageUrl('hgdramaLibrary', true), extra:{lineVisible:false} });
        d.push({ title:'热榜', pic_url:localIcon('rank'),    col_type:'icon_5', url:pageUrl('hgdramaRank'),    extra:{lineVisible:false} });
        d.push({ title:'专题', pic_url:localIcon('topic'),   col_type:'icon_5', url:pageUrl('hgdramaTopics'),  extra:{lineVisible:false} });
        d.push({ title:'标签', pic_url:localIcon('tags'),    col_type:'icon_5', url:pageUrl('hgdramaTags'),    extra:{lineVisible:false} });
        d.push({ title:'我的', pic_url:localIcon('mine'),    col_type:'icon_5', url:pageUrl('hgdramaMine'),    extra:{lineVisible:false} });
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
      var cards = parseDramaCards(res.html, res.base);
      if(pg === 1 && tab === 'home'){
        var hist = getHistory().filter(function(h){ return h && /\/video\/\d+/i.test(String(h.url||'')); }).slice(0, 3);
        if(hist.length){
          d.push(section('继续观看', '自动记忆每部短剧播放集数'));
          for(var hi=0;hi<hist.length;hi++){
            d.push(dramaCard({ id:hist[hi].id||'', url:hist[hi].url, title:hist[hi].title, img:hist[hi].cover, ep:hist[hi].episode||'继续观看' }, 'movie_3', res.base));
          }
        }
        d.push(section('精选热剧', '全集免费 · 共 ' + cards.length + ' 部'));
      }else if(pg === 1){
        d.push(section(tabObj.name, '全集免费 · 第 ' + pg + ' 页'));
      }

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
    var zone = String(getMyVar('hg_lib_zone', 'original') || 'original');
    setPageTitle('黄果短剧 · 片库');
    try{
      if(pg === 1){
        for(var i=0;i<LIB_ZONES.length;i++){
          var z = LIB_ZONES[i];
          d.push(chip(z.name, zone===z.id, $('#noLoading#').lazyRule(function(v){ putMyVar('hg_lib_zone', v); refreshPage(false); return 'hiker://empty'; }, z.id), 'text_4'));
        }
      }
      var cur = LIB_ZONES[0];
      for(var j=0;j<LIB_ZONES.length;j++) if(LIB_ZONES[j].id===zone){ cur = LIB_ZONES[j]; break; }
      var res = req(pagedUrl(cur.path, pg));
      var cards = parseDramaCards(res.html, res.base);
      if(pg === 1){
        d.push({
          title: '‘‘’’<b><font color="#EA580C">▍</font> ' + cur.name + '</b>',
          desc: cards.length + ' 部 · 当前' + (cardCol()==='movie_3'?'三列':'双列') + '（点此切换视图）',
          col_type: 'text_1',
          url: $('#noLoading#').lazyRule(function(){
            setItem('huangguo_card_layout_v1', getItem('huangguo_card_layout_v1','movie_3')==='movie_3'?'movie_2':'movie_3');
            refreshPage(false);
            return 'hiker://empty';
          }),
          extra: { lineVisible: false }
        });
      }
      for(var k=0;k<cards.length;k++) d.push(dramaCard(cards[k], cardCol(), res.base));
      if(!cards.length && pg === 1) d.push(emptyCard('片库暂无内容'));
    }catch(e){ d.push(emptyCard('片库加载失败', String(e&&e.message||e))); }
    setResult(d);
  }

  function rank(){
    var d = [], pg = Number(typeof MY_PAGE!=='undefined'?MY_PAGE:1) || 1;
    var tab = String(getMyVar('hg_rank_tab', 'hot') || 'hot');
    setPageTitle('黄果短剧 · 排行榜');
    if(pg > 1){ setResult(d); return; }
    try{
      for(var i=0;i<RANK_TABS.length;i++){
        var r = RANK_TABS[i];
        d.push(chip(r.name, tab===r.id, $('#noLoading#').lazyRule(function(v){ putMyVar('hg_rank_tab', v); refreshPage(false); return 'hiker://empty'; }, r.id), 'text_3'));
      }
      var cur = RANK_TABS[0];
      for(var j=0;j<RANK_TABS.length;j++) if(RANK_TABS[j].id===tab){ cur = RANK_TABS[j]; break; }
      var res = req(cur.path);
      var items = parseRankItems(res.html, res.base);
      if(!items.length){
        var fallback = parseDramaCards(res.html, res.base);
        for(var fi=0;fi<fallback.length;fi++){
          items.push({ rank:fi+1, id:fallback[fi].id, url:fallback[fi].url, title:fallback[fi].title, img:fallback[fi].img, ep:fallback[fi].ep, score:fallback[fi].score, desc:'', heat:fallback[fi].views });
        }
      }
      d.push(section(cur.name, 'TOP ' + items.length + ' 实时完整榜单'));
      for(var k=0;k<items.length;k++){
        var c = items[k];
        var noStr = c.rank < 10 ? ('0' + c.rank) : String(c.rank);
        var metaBits = [];
        if(c.ep) metaBits.push(c.ep);
        if(c.score) metaBits.push(c.score);
        if(c.heat) metaBits.push('热度 ' + c.heat);
        var descLine = metaBits.join(' · ') + (c.desc ? ('\n' + c.desc) : '');
        var pic = imgUrl(c.img, res.base);
        d.push({
          title: 'TOP' + noStr + ' · ' + c.title,
          desc: descLine,
          pic_url: pic,
          img: pic,
          col_type: 'movie_1_vertical_pic',
          url: pageUrl('hgdramaDetail'),
          extra: { hg_url: c.url, hg_id: c.id, hg_title: c.title, hg_cover: c.img, pageTitle: c.title }
        });
      }
      if(!items.length) d.push(emptyCard('榜单暂无数据'));
    }catch(e){ d.push(emptyCard('榜单加载失败', String(e&&e.message||e))); }
    setResult(d);
  }

  function topics(){
    var d = [];
    setPageTitle('黄果短剧 · 专题合集');
    try{
      var res = req('/topics/');
      var list = parseTopics(res.html, res.base);
      if(!list.length){
        list = DEFAULT_TOPICS.map(function(t){ return { url:abs(t.path, res.base), name:t.name, count:'官方合集', img:'' }; });
      }
      d.push(section('全部专题', '共 ' + list.length + ' 个精选合集'));
      for(var i=0;i<list.length;i++){
        var tp = list[i];
        d.push({
          title: tp.name,
          desc: tp.count || '点击查看专题短剧',
          pic_url: tp.img ? imgUrl(tp.img, res.base) : localIcon('topic'),
          col_type: tp.img ? 'movie_2' : 'text_2',
          url: pageUrl('hgdramaList', true),
          extra: { hg_list_url: tp.url, hg_title: tp.name, pageTitle: tp.name }
        });
      }
    }catch(e){ d.push(emptyCard('专题加载失败', String(e&&e.message||e))); }
    setResult(d);
  }

  function tags(){
    var d = [];
    setPageTitle('黄果短剧 · 标签广场');
    var base = getEndpoint(false);
    var groups = ['热门题材', '人气风格', '特色标签'];
    for(var gi=0;gi<groups.length;gi++){
      var g = groups[gi];
      d.push(section(g, '点击探索同类免费短剧'));
      for(var i=0;i<OFFICIAL_TAGS.length;i++){
        var t = OFFICIAL_TAGS[i];
        if(t.group !== g) continue;
        d.push({
          title: '#' + t.name,
          col_type: 'flex_button',
          url: pageUrl('hgdramaList', true),
          extra: { hg_list_url: abs('/tag/' + t.slug + '/', base), hg_title: '#' + t.name, pageTitle: t.name }
        });
      }
    }
    setResult(d);
  }

  function listing(){
    var d = [], pg = Number(typeof MY_PAGE!=='undefined'?MY_PAGE:1) || 1;
    var url = qp('hg_list_url', ''), title = qp('hg_title', '专题列表');
    setPageTitle(title);
    if(!url){ d.push(emptyCard('列表地址无效', '请从专题或标签进入')); setResult(d); return; }
    try{
      var res = req(pagedUrl(url, pg));
      var cards = parseDramaCards(res.html, res.base);
      if(pg === 1) d.push(section(title, cards.length + ' 部免费短剧'));
      for(var i=0;i<cards.length;i++) d.push(dramaCard(cards[i], cardCol(), res.base));
      if(!cards.length && pg === 1) d.push(emptyCard('该专题/标签暂无更多内容'));
    }catch(e){ d.push(emptyCard('列表加载失败', String(e&&e.message||e))); }
    setResult(d);
  }

  function latest(){
    var d = [], pg = Number(typeof MY_PAGE!=='undefined'?MY_PAGE:1) || 1;
    setPageTitle('黄果短剧 · 今日最新');
    try{
      var res = req(pagedUrl('/newest', pg));
      var cards = parseDramaCards(res.html, res.base);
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
          d.push({
            title: '‘‘’’<b><font color="#EA580C">▍</font> 最近搜索</b>',
            desc: '点击清空',
            col_type: 'text_1',
            url: $('#noLoading#').lazyRule(function(){ $.require('hgdrama').clearLocal('search'); refreshPage(false); return 'toast://搜索记录已清空'; }),
            extra: { lineVisible: false }
          });
          for(var i=0;i<hs.length;i++){
            d.push(chip(hs[i], false, $('#noLoading#').lazyRule(function(w){ putMyVar('hg_search_kw', w); refreshPage(false); return 'hiker://empty'; }, hs[i]), 'flex_button'));
          }
        }
        var hots = ['都市', '甜宠', '逆袭', '古风', '校园', '后宫', '奇幻', '系统'];
        try{
          var hr = req('/', { noRetry: true, timeout: 6000 });
          var liveHots = parseHotSearches(hr.html);
          if(liveHots.length) hots = liveHots;
        }catch(e){}
        d.push(section('大家都在搜', '点击直达搜索结果'));
        for(var hi=0;hi<hots.length;hi++){
          d.push(chip(hots[hi], false, $('#noLoading#').lazyRule(function(w){ putMyVar('hg_search_kw', w); refreshPage(false); return 'hiker://empty'; }, hots[hi]), 'flex_button'));
        }
      }
      setResult(d); return;
    }
    try{
      if(pg === 1) saveSearch(q);
      var path = '/search/?q=' + encodeURIComponent(q) + (pg > 1 ? ('&page=' + pg) : '');
      var res = req(path);
      var cards = parseDramaCards(res.html, res.base);
      if(pg === 1) d.push(section('搜索结果', '找到 ' + cards.length + ' 部相关短剧'));
      for(var j=0;j<cards.length;j++) d.push(dramaCard(cards[j], cardCol(), res.base));
      if(!cards.length && pg === 1) d.push(emptyCard('未找到相关短剧', '试试更短的关键词'));
    }catch(e){ d.push(emptyCard('搜索失败', String(e&&e.message||e))); }
    setResult(d);
  }

  function playEpisode(videoId, detailUrl, title, cover, epNo){
    try{
      addHistory({ id:videoId, url:detailUrl, title:title, cover:cover, episode:'上次看到第' + epNo + '集', epNo:epNo });
      setItem('hg_last_' + videoId, String(epNo));
    }catch(e){}
    try{
      var r = resolvePlay(videoId, epNo, detailUrl);
      if(r.ok) return r.url;
      var epPage = detailUrl.replace(/\/$/, '') + (Number(epNo) > 1 ? ('/ep-' + epNo + '/') : '/');
      return 'confirm://未提取到该集直链，是否使用网页播放？.js:' + JSON.stringify('video://' + epPage);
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
      var lastEp = parseInt(getItem('hg_last_' + x.id, '0') || '0', 10);
      var fav = isFav(x.url);

      /* Hero Blurred Poster Header */
      d.push({
        title: x.title,
        desc: (x.episodes.length ? ('全' + x.episodes.length + '集 · 免费播放') : '免费播放') + (x.meta ? ('\n' + x.meta) : ''),
        pic_url: poster,
        img: poster,
        url: poster || 'hiker://empty',
        col_type: 'movie_1_vertical_pic_blur',
        extra: { gradient: true, lineVisible: false }
      });

      /* Primary Play / Resume Button */
      var target = null;
      if(lastEp > 0){
        for(var ti=0;ti<x.episodes.length;ti++) if(x.episodes[ti].no === lastEp){ target = x.episodes[ti]; break; }
      }
      if(!target && x.episodes.length) target = x.episodes[0];
      if(target){
        d.push({
          title: '‘‘’’<b><font color="#FFFFFF">' + (lastEp > 0 ? ('▶ 继续观看 · 第 ' + target.no + ' 集') : ('▶ 立即免费播放 · 第 ' + target.no + ' 集')) + '</font></b>',
          col_type: 'text_center_1',
          url: $('#noLoading#').lazyRule(function(vid, du, t, c, no){
            return $.require('hgdrama').playEpisode(vid, du, t, c, no);
          }, x.id, x.url, x.title, x.cover, target.no),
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
        }, { id:x.id, url:x.url, title:x.title, cover:x.cover, episode:x.episodes.length ? ('全'+x.episodes.length+'集') : '' })
      });
      d.push({ title:'🌐 官网原页', col_type:'text_3', url:'web://' + x.url });
      d.push({ title:'🔗 复制链接', col_type:'text_3', url:'copy://' + x.url });

      /* Clickable Tags */
      if(x.tags.length){
        for(var gi=0;gi<x.tags.length;gi++){
          d.push({
            title: '#' + x.tags[gi].name,
            col_type: 'scroll_button',
            url: pageUrl('hgdramaList', true),
            extra: { hg_list_url: x.tags[gi].url, hg_title: '#' + x.tags[gi].name, pageTitle: x.tags[gi].name }
          });
        }
      }

      /* Synopsis */
      if(x.desc){
        d.push(section('剧情简介', ''));
        d.push({ title:x.desc, col_type:'long_text', url:'hiker://empty', extra:{ lineVisible:false } });
      }

      /* Full Free Episode Playlist */
      if(x.episodes.length){
        var rev = getItem(KEY_REV, '0') === '1';
        var eps = x.episodes.slice();
        if(rev) eps.reverse();
        d.push({
          title: '‘‘’’<b><font color="#EA580C">▍</font> 全集选集</b>',
          desc: '全 ' + eps.length + ' 集免费 · ' + (rev ? '倒序' : '正序') + '（点此切换）',
          col_type: 'text_1',
          url: $('#noLoading#').lazyRule(function(){
            setItem('huangguo_ep_reverse_v2', getItem('huangguo_ep_reverse_v2','0')==='1'?'0':'1');
            refreshPage(false);
            return 'hiker://empty';
          }),
          extra: { lineVisible: false }
        });
        var gs = groupSize(), groups = Math.ceil(eps.length / gs);
        var gk = 'hg_ep_grp_' + x.id, gIdx = parseInt(getMyVar(gk, '0') || '0', 10);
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
          var label = '第' + ep.no + '集' + (ep.duration ? (' ' + ep.duration) : '');
          d.push({
            title: isCur ? ('‘‘’’<b><font color="#EA580C">' + label + '</font></b>') : label,
            col_type: 'text_3',
            url: $('#noLoading#').lazyRule(function(vid, du, t, c, no){
              return $.require('hgdrama').playEpisode(vid, du, t, c, no);
            }, x.id, x.url, x.title, x.cover, ep.no),
            extra: { backgroundColor: isCur ? '#FFF7ED' : '', lineVisible: false }
          });
        }
      }

      /* Hot Comments + Full Paginated Comments Entry */
      if(x.comments.length || x.commentsCount > 0){
        var cTotal = x.commentsCount || x.comments.length;
        d.push({
          title: '‘‘’’<b><font color="#EA580C">▍</font> 热门评论</b>',
          desc: '共 ' + cTotal + ' 条 · 点此查看全部评论 →',
          col_type: 'text_1',
          url: pageUrl('hgdramaComments', true),
          extra: { hg_id: x.id, hg_title: x.title, hg_url: x.url, pageTitle: x.title + ' · 评论' }
        });
        for(var cm=0;cm<x.comments.length;cm++){
          var c = x.comments[cm];
          d.push({
            title: '‘‘’’' + (c.pinned ? '<font color="#EA580C">[置顶]</font> ' : '') + '<b>' + c.author + '</b>  <small><font color="#94A3B8">' + c.time + (c.likes && c.likes !== '0' ? (' · ♥' + c.likes) : '') + '</font></small>',
            desc: c.text,
            col_type: 'text_1',
            url: 'hiker://empty',
            extra: { lineVisible: true }
          });
        }
        d.push({
          title: '‘‘’’<b><font color="#EA580C">查看更多评论（共 ' + cTotal + ' 条）→</font></b>',
          col_type: 'text_center_1',
          url: pageUrl('hgdramaComments', true),
          extra: { hg_id: x.id, hg_title: x.title, hg_url: x.url, backgroundColor: '#FFF7ED', lineVisible: false }
        });
      }

      /* Related Dramas */
      if(x.related.length){
        d.push(section('猜你喜欢', '更多热门免费短剧'));
        for(var ri=0;ri<x.related.length;ri++) d.push(dramaCard(x.related[ri], cardCol(), res.base));
      }
    }catch(e){
      d.push(emptyCard('详情加载失败', String(e&&e.message||e)));
    }
    setResult(d);
  }

  function comments(){
    var d = [], pg = Number(typeof MY_PAGE!=='undefined'?MY_PAGE:1) || 1;
    var vid = qp('hg_id', ''), title = qp('hg_title', '全部评论'), detailUrl = qp('hg_url', '');
    var base = origin(detailUrl) || getEndpoint(false);
    setPageTitle(title + ' · 评论');
    if(!vid){ d.push(emptyCard('评论参数无效', '请从短剧详情页进入')); setResult(d); return; }
    try{
      var apiUrl = base + '/api/videos/' + encodeURIComponent(vid) + '/comments?page=' + pg + '&limit=20';
      var raw = String(fetch(apiUrl, { headers: reqHeaders(detailUrl || (base + '/video/' + vid + '/'), { 'Accept':'application/json' }), timeout: 10000 }) || '');
      var j = JSON.parse(raw);
      var items = (j && j.data && Array.isArray(j.data.items)) ? j.data.items : [];
      if(pg === 1) d.push(section('全部评论', '下拉加载更多 · 当前第 1 页'));
      for(var i=0;i<items.length;i++){
        var it = items[i];
        var author = clean(it.nickname || it.author || '网友');
        var text = clean(it.text || it.content || '');
        var tm = clean(it.time || it.created_at || '');
        var likes = Number(it.like_count || it.likes || 0);
        if(!text) continue;
        var replies = Array.isArray(it.reply_list) ? it.reply_list : [];
        var extraReply = '';
        if(replies.length){
          var rLines = [];
          for(var ri=0;ri<Math.min(replies.length, 3);ri++){
            var rp = replies[ri];
            var ra = clean(rp.nickname || rp.author || '网友'), rt = clean(rp.text || rp.content || '');
            if(rt) rLines.push('↳ ' + ra + '：' + rt);
          }
          if(rLines.length) extraReply = '\n' + rLines.join('\n');
        }
        d.push({
          title: '‘‘’’' + (it.is_pinned ? '<font color="#EA580C">[置顶]</font> ' : '') + '<b>' + author + '</b>  <small><font color="#94A3B8">' + tm + (likes > 0 ? (' · ♥' + likes) : '') + '</font></small>',
          desc: text + extraReply,
          col_type: 'text_1',
          url: 'hiker://empty',
          extra: { lineVisible: true }
        });
      }
      if(!items.length && pg === 1) d.push(emptyCard('暂无评论', '快来成为第一个评论的人'));
    }catch(e){
      if(pg === 1) d.push(emptyCard('评论加载失败', String(e&&e.message||e)));
    }
    setResult(d);
  }

  function mine(){
    var d = [], tab = String(getMyVar('hg_mine_tab', 'fav') || 'fav');
    var base = getEndpoint(false);
    setPageTitle('黄果短剧 · 我的');
    d.push({
      title: '‘‘’’<b>黄果短剧 · 本地免费版</b>',
      desc: VERSION + ' (Build ' + BUILD + ') · 全集免费直连 · 本地优先运行',
      pic_url: localIcon('logo'),
      col_type: 'avatar',
      url: pageUrl('hgdramaSettings')
    });
    d.push({ title:'片库', pic_url:localIcon('library'),  col_type:'icon_4', url:pageUrl('hgdramaLibrary', true),  extra:{lineVisible:false} });
    d.push({ title:'最新', pic_url:localIcon('latest'),   col_type:'icon_4', url:pageUrl('hgdramaLatest', true),   extra:{lineVisible:false} });
    d.push({ title:'标签', pic_url:localIcon('tags'),     col_type:'icon_4', url:pageUrl('hgdramaTags'),     extra:{lineVisible:false} });
    d.push({ title:'设置', pic_url:localIcon('settings'), col_type:'icon_4', url:pageUrl('hgdramaSettings'), extra:{lineVisible:false} });

    var favs = getFavs(), hist = getHistory();
    d.push(chip('我的收藏 (' + favs.length + ')', tab==='fav', $('#noLoading#').lazyRule(function(){ putMyVar('hg_mine_tab','fav'); refreshPage(false); return 'hiker://empty'; }), 'text_2'));
    d.push(chip('观看历史 (' + hist.length + ')', tab==='history', $('#noLoading#').lazyRule(function(){ putMyVar('hg_mine_tab','history'); refreshPage(false); return 'hiker://empty'; }), 'text_2'));
    var list = tab === 'fav' ? favs : hist;
    if(!list.length){
      d.push(emptyCard(tab==='fav'?'还没有收藏短剧':'暂无观看历史', '在短剧详情页点击「收藏」或播放后自动记录'));
    }else{
      for(var i=0;i<list.length;i++) d.push(dramaCard({ id:list[i].id||'', url:list[i].url, title:list[i].title, img:list[i].cover, ep:list[i].episode||'' }, cardCol(), base));
    }
    setResult(d);
  }

  function settings(){
    var d = [], ep = getEndpoint(false), col = cardCol(), gs = groupSize(), hevc = getItem(KEY_HEVC,'0')==='1';
    setPageTitle('黄果短剧 · 设置与线路');
    d.push(section('线路管理', '当前免费主站：' + (ep || '未探测')));
    d.push({
      title: '重新探测可用线路',
      desc: '自动检测 huangguoai.com 及官方备用域名',
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(){
        var u = $.require('hgdrama').discoverEndpoint();
        refreshPage(false);
        return 'toast://' + (u ? ('已切换至 ' + u) : '未探测到可用线路');
      })
    });
    d.push({ title:'打开免费官网', desc: ep || SEEDS[0], col_type:'text_1', url:'web://' + (ep || SEEDS[0]) + '/' });
    d.push(section('播放与界面偏好', ''));
    d.push({
      title: '优先画质编码：' + (hevc ? 'HEVC (H.265 省流高清)' : '标准 H.264 (兼容性最佳)'),
      desc: '若部分老机型播放黑屏，建议保持标准 H.264',
      col_type: 'text_1',
      url: $('#noLoading#').lazyRule(function(){
        setItem('huangguo_prefer_hevc_v2', getItem('huangguo_prefer_hevc_v2','0')==='1'?'0':'1');
        refreshPage(false);
        return 'hiker://empty';
      })
    });
    d.push({
      title: '卡片排列：' + (col === 'movie_3' ? '三列紧凑' : '双列大图'),
      col_type: 'text_2',
      url: $('#noLoading#').lazyRule(function(){
        setItem('huangguo_card_layout_v1', getItem('huangguo_card_layout_v1','movie_3')==='movie_3'?'movie_2':'movie_3');
        refreshPage(false);
        return 'hiker://empty';
      })
    });
    d.push({
      title: '选集分组：每组 ' + gs + ' 集',
      col_type: 'text_2',
      url: $('#noLoading#').lazyRule(function(){
        var cur = parseInt(getItem('huangguo_ep_group_v2','30')||'30',10);
        setItem('huangguo_ep_group_v2', cur===20?'30':(cur===30?'50':'20'));
        refreshPage(false);
        return 'hiker://empty';
      })
    });
    d.push(section('数据维护', ''));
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
    localIcon: localIcon,
    home: home,
    library: library,
    rank: rank,
    topics: topics,
    tags: tags,
    listing: listing,
    latest: latest,
    search: search,
    detail: detail,
    comments: comments,
    mine: mine,
    settings: settings,
    playEpisode: playEpisode,
    toggleFav: toggleFav,
    saveSearch: saveSearch,
    clearLocal: clearLocal,
    discoverEndpoint: discoverEndpoint,
    parseDramaCards: parseDramaCards,
    parseRankItems: parseRankItems,
    parseHotSearches: parseHotSearches,
    parseTopics: parseTopics,
    parseDetail: parseDetail,
    resolvePlay: resolvePlay
  };
})();
return HuangGuoV2;

})()
