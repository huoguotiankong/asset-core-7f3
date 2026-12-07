(function(){
var core=(function(){var module={exports:{}},exports=module.exports;
/* MissAV public-page data core. No network occurs until a caller supplies and invokes fetch.
 * fetch(url, {headers:{}}) returns {status, body, url}; the adapter requests no
 * redirect and does not explicitly add credentials. Host cookie and redirect behavior
 * and final response URL are not independently verified on the target device.
 * This module does not authenticate, discover mirrors, or execute page scripts. */
var MissAVCore = (function () {
  'use strict';
  var BASE = 'https://www.missav9.net';
  var categories = [
    ['最近更新','/dm539/cn/new'],['新作上市','/dm635/cn/release'],
    ['中文字幕','/dm278/cn/chinese-subtitle'],['无码流出','/dm817/cn/uncensored-leak'],
    ['今日热门','/dm301/cn/today-hot'],['本周热门','/dm170/cn/weekly-hot'],
    ['本月热门','/dm273/cn/monthly-hot'],['FC2','/dm597/cn/fc2'],
    ['东京热','/dm42/cn/tokyohot'],['一本道','/dm4551182/cn/1pondo'],
    ['Caribbeancom','/dm6840813/cn/caribbeancom'],['麻豆传媒','/dm63/cn/madou'],
    ['SIRO','/dm36/cn/siro'],['LUXU','/dm34/cn/luxu'],['GANA','/dm35/cn/gana'],
    ['HEYZO','/dm2020563/cn/heyzo'],['S-CUTE','/dm38/cn/scute'],
    ['PRESTIGE','/dm1004/cn/maan'],['VR','/cn/genres/VR'],['女优一览','/cn/actresses']
  ];
  function error(code, message) { return {ok:false, code:code, message:message}; }
  function pageNumber(n) { return typeof n === 'number' && n >= 1 && n <= 10000 && n % 1 === 0 ? n : 0; }
  function clean(s) { return String(s || '').replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').replace(/^\s+|\s+$/g,''); }
  function attr(tag, name) { var m = tag.match(new RegExp('\\b' + name + '\\s*=\\s*(["\'])([\\s\\S]*?)\\1','i')); return m ? clean(m[2]) : ''; }
  function siteUrl(raw) {
    raw = String(raw || '').replace(/&amp;/g,'&');
    if (/^\/(?!\/)/.test(raw)) raw = BASE + raw;
    if (!/^https:\/\/www\.missav9\.net(?:\/[^\s\\#]*)?$/i.test(raw) || /[\x00-\x20\x7f]/.test(raw)) return '';
    return raw;
  }
  function publicHost(host) {
    host = String(host || '').toLowerCase();
    if (host.length > 253 || host.indexOf('.') < 0 || /[^a-z0-9.-]/.test(host) || /(^|\.)-|-($|\.)|\.\./.test(host)) return false;
    if (/^(?:[0-9]+\.)*[0-9]+$/.test(host) || /(^|\.)(localhost|local|internal|lan|home|test|invalid|example|onion)$/.test(host)) return false;
    return /\.[a-z]{2,}$/.test(host);
  }
  function request(fetch, url) {
    if (typeof fetch !== 'function') return error('adapter','需要公开网页请求适配器');
    var r;
    try { r = fetch(url, {headers:{}}); } catch (e) { return error('network','公开业务网络请求失败'); }
    if (!r || typeof r !== 'object' || typeof r.status !== 'number' || typeof r.body !== 'string' || typeof r.url !== 'string') return error('adapter','请求适配器必须返回状态、正文及最终 URL');
    if (r.url !== url) return error('redirect','重定向已拒绝');
    if (r.status === 401 || r.status === 403 || r.status === 429) return error('restricted','访问受限或需要验证，请在官方页面处理');
    if (r.status < 200 || r.status >= 300) return error('http','公开网页请求失败 HTTP ' + r.status);
    if (r.body.length > 2000000) return error('format','网页超过解析大小限制');
    var visible = r.body.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi,'');
    if (/cf-chl-|challenges\.cloudflare/i.test(r.body) || /\bcaptcha\b|verify you are human|just a moment|checking your browser|access denied|验证您是|人机验证/i.test(visible)) return error('verification','网页要求验证，不进行绕过');
    if (/login required|sign in to (?:watch|view)|members only|premium only|付费观看|登录后观看|地域限制|not available in your (?:country|region)/i.test(visible)) return error('restricted','网页显示登录、付费或地域限制');
    return {ok:true, body:r.body};
  }
  function categoryUrl(index, page) {
    if (typeof index !== 'number' || index % 1 || !categories[index] || !pageNumber(page)) return '';
    return BASE + categories[index][1] + '?page=' + page;
  }
  function searchUrl(query, page) {
    if (typeof query !== 'string' || !query.replace(/\s/g,'') || query.length > 200 || !pageNumber(page)) return '';
    return BASE + '/cn/search/' + encodeURIComponent(query) + '?page=' + page;
  }
  function imageUrl(raw) {
    var same = siteUrl(raw);
    if (same) return same;
    raw = String(raw || '').replace(/&amp;/g,'&');
    return /^https:\/\/imgcdn10\.vcwinford\.cc\/[a-z0-9_./~-]+$/i.test(raw) && raw.indexOf('..') < 0 ? raw : '';
  }
  function parseList(html) {
    if (typeof html !== 'string' || html.length > 2000000 || !/class\s*=\s*["'][^"']*\bgrid\b/i.test(html)) return error('format','未识别列表结构，页面可能已改变');
    html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
    var items = [], seen = {}, tags = /<\/?div\b[^>]*>/gi, m, depth = 0, start = -1, tag, block, anchors, a, open, href, im, image, title, candidate;
    while ((m = tags.exec(html))) {
      tag = m[0];
      if (start < 0) {
        if (!/^<\//.test(tag) && /(?:^|\s)thumbnail(?:\s|$)/.test(attr(tag,'class'))) { start = tags.lastIndex; depth = 1; }
        continue;
      }
      if (/^<\//.test(tag)) depth--; else depth++;
      if (depth !== 0) continue;
      block = html.slice(start,m.index); start = -1;
      anchors = /<a\b[^>]*>[\s\S]*?<\/a\s*>/gi; href = ''; image = ''; title = '';
      while ((a = anchors.exec(block))) {
        open = a[0].match(/^<a\b[^>]*>/i)[0]; candidate = siteUrl(attr(open,'href'));
        if (!candidate || candidate === BASE || candidate === BASE + '/') continue;
        im = a[0].match(/<img\b[^>]*>/i);
        if (im && !href) { href = candidate; image = imageUrl(attr(im[0],'data-src') || attr(im[0],'src')); title = attr(im[0],'alt') || attr(open,'title'); }
        else if (candidate === href && /(?:^|\s)text-secondary(?:\s|$)/.test(attr(open,'class'))) title = clean(a[0]) || title;
      }
      if (href && title && !seen[href]) { seen[href] = true; items.push({title:title,url:href,image:image}); }
    }
    return {ok:true, items:items};
  }
  function list(fetch, index, page) { var u = categoryUrl(index,page); if (!u) return error('input','无效分类或页码'); var r = request(fetch,u); if (!r.ok) return r; r = parseList(r.body); if (r.ok) { r.page = page; r.url = u; } return r; }
  function search(fetch, query, page) { var u = searchUrl(query,page); if (!u) return error('input','无效关键词或页码'); var r = request(fetch,u); if (!r.ok) return r; r = parseList(r.body); if (r.ok) { r.page = page; r.url = u; } return r; }
  function readQuoted(s, pos) {
    if (s.charAt(pos) !== "'") return null;
    var out = '', i = pos + 1, c, n;
    for (; i < s.length && out.length < 500000; i++) {
      c = s.charAt(i);
      if (c === "'") return {value:out, end:i+1};
      if (c === '\\') { n = s.charAt(++i); if (n === "'" || n === '\\' || n === '/') out += n; else return null; }
      else if (c === '\n' || c === '\r') return null; else out += c;
    }
    return null;
  }
  function unpack(html) {
    var start = html.indexOf('eval(function(p,a,c,k,e,d)');
    if (start < 0) return '';
    var end = html.indexOf('return p}', start); if (end < 0) return '';
    var tail = html.slice(end + 9, end + 600000), pfx = tail.match(/^\s*\(\s*/); if (!pfx) return '';
    var p = readQuoted(tail,pfx[0].length); if (!p) return '';
    var nums = tail.slice(p.end).match(/^\s*,\s*(\d{1,2})\s*,\s*(\d{1,5})\s*,\s*/); if (!nums) return '';
    var radix = +nums[1], count = +nums[2]; if (radix < 2 || radix > 36 || count > 10000) return '';
    var k = readQuoted(tail,p.end + nums[0].length); if (!k || !/^\s*\.split\(\s*'\|'\s*\)\s*,\s*0\s*,\s*\{\s*\}\s*\)\s*\)/.test(tail.slice(k.end))) return '';
    var words = k.value.split('|'); if (words.length > 10000) return '';
    var dict = {}, i; for (i = 0; i < count; i++) if (words[i]) dict[i.toString(radix)] = words[i];
    return p.value.replace(/\b\w+\b/g,function (word) { return Object.prototype.hasOwnProperty.call(dict,word) ? dict[word] : word; });
  }
  function resolve(html, allowedMediaHosts) {
    if (typeof html !== 'string' || html.length > 2000000) return error('format','播放器页面无效');
    var visible = html.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi,'');
    if (/cf-chl-|challenges\.cloudflare/i.test(html) || /\bcaptcha\b|verify you are human|just a moment|login required|members only|premium only|付费观看|登录后观看|地域限制/i.test(visible)) return error('restricted','页面受限或要求验证，不进行绕过');
    var decoded = unpack(html), m = decoded.match(/https?:\/\/([^\/'"\s]+)(\/[^'"\s]*?playlist\.m3u8)(?:['"\s]|$)/i);
    if (!m || !/^https:\/\//i.test(m[0]) || !publicHost(m[1]) || /(?:%|\\|\.\.|[\x00-\x20])/.test(m[2]) || !/^\/[a-zA-Z0-9_./~-]+$/.test(m[2])) return error('player','未找到可安全解析的公开播放地址');
    // 2026-12-07 local static sample only; this is not a DNS or proxy safety guarantee.
    // The sample's empty dictionary slot 12 leaves token c unchanged (radix 16).
    var host = m[1].toLowerCase(), allowed = host === 'c.surrit.com', i;
    if (Object.prototype.toString.call(allowedMediaHosts) === '[object Array]') for (i=0;i<allowedMediaHosts.length;i++) if (allowedMediaHosts[i] === host) allowed = true;
    if (!allowed) return error('media_host','外部媒体域名未经明确授权，已拒绝；域名语法检查不能验证 DNS');
    return {ok:true,url:BASE + '/jmpres/' + host + m[2],notice:'播放依赖公开业务网络；未主动附加认证信息，宿主 Cookie 行为及站点代理行为尚未验证'};
  }
  function detail(fetch, url, allowedMediaHosts) {
    var u = siteUrl(url); if (!u) return error('input','仅允许配置中的站点详情地址');
    var r = request(fetch,u); if (!r.ok) return r;
    var m = r.body.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i), title = m ? clean(m[1]) : '';
    if (!title) return error('format','未识别详情页面');
    var metas = r.body.match(/<meta\b[^>]*>/gi) || [], image = '', description = '', i, name;
    for (i=0;i<metas.length;i++) {
      name = (attr(metas[i],'property') || attr(metas[i],'name')).toLowerCase();
      if (name === 'og:image' && !image) image = imageUrl(attr(metas[i],'content'));
      if ((name === 'description' || name === 'og:description') && !description) description = attr(metas[i],'content');
    }
    var player = resolve(r.body, allowedMediaHosts);
    return {ok:true, title:title, url:u, image:image, description:description, metadata:{}, player:player};
  }
  function getCategories() { var out=[], i; for (i=0;i<categories.length;i++) out.push({index:i,title:categories[i][0],path:categories[i][1]}); return out; }
  return {base:BASE,categories:getCategories,categoryUrl:categoryUrl,searchUrl:searchUrl,parseList:parseList,list:list,search:search,detail:detail,resolve:resolve};
}());
if (typeof module !== 'undefined' && module.exports) module.exports = MissAVCore;

;return typeof MissAVCore!=="undefined"?MissAVCore:module.exports;})();
var ui=(function(){var module={exports:{}},exports=module.exports;
/* Native MissAV UI. Provider and host are injected; no remote program is loaded.
 * Serialized callbacks require the installed local core bridge, never this closure. */
var MissAVUI = (function () {
  'use strict';
  var EMPTY = 'hiker://empty';
  var GROUPS = [
    {title:'推荐', names:['今日热门','本周热门','本月热门','最近更新','新作上市']},
    {title:'中字', names:['中文字幕']},
    {title:'无码', names:['无码流出','流出','FC2','HEYZO','东京热','一本道','Caribbeancom','Caribbeancompr','10musume','pacopacomama','Gachinco','XXX-AV','人妻斩','顽皮 4610','顽皮 0930']},
    {title:'素人', names:['SIRO','LUXU','GANA','PRESTIGE','PRESTIGE PREMIUM','S-CUTE','ARA']},
    {title:'国产', names:['麻豆传媒','TWAV','Furuke']},
    {title:'VR', names:['VR']},
    {title:'更多', names:['123AV','Njav','Supjav']}
  ];
  function text(value) {
    return String(value == null ? '' : value).replace(/[\x00-\x1f\x7f]/g, ' ').replace(/[<>]/g, function(c){return c === '<' ? '＜' : '＞';}).replace(/&/g,'＆').slice(0,1000);
  }
  function indexValue(value, length) { var n = Number(value); return n >= 0 && n < length && n % 1 === 0 ? n : 0; }
  function createUI(provider, host) {
    if (!provider || !host || typeof host.$ !== 'function') throw new Error('MissAV UI requires provider and host');
    function get(k, d) { return host.getMyVar(k, d); }
    function lazy(kind, payload) {
      return host.$(EMPTY + '#noLoading#').lazyRule(function(k, p) {
        try { return $.require('hiker://page/ruleRepoCore?rule=MissAV').uiAction(k, p, typeof input === 'undefined' ? '' : input); }
        catch (e) { return 'toast://本地核心不可用'; }
      }, kind, payload);
    }
    function detailLink(url) {
      return host.$(EMPTY + '#noHistory#').rule(function(u) {
        try { $.require('hiker://page/ruleRepoCore?rule=MissAV').uiDetail(u); }
        catch (e) { setResult([{title:'本地核心不可用',url:'hiker://empty',col_type:'text_1'}]); }
      }, url);
    }
    function searchLink() {
      return host.$.toString(function() {
        try { return $.require('hiker://page/ruleRepoCore?rule=MissAV').uiAction('search', null, typeof input === 'undefined' ? '' : input); }
        catch (e) { return 'toast://本地核心不可用'; }
      });
    }
    function optionsFor(group, cats) {
      var found = [], names = GROUPS[group].names;
      names.forEach(function(name) { for (var i=0;i<cats.length;i++) if (cats[i].title === name) { found.push(cats[i]); break; } });
      return found;
    }
    function home(page) {
      page = Number(page); if (!(page >= 1 && page % 1 === 0 && page <= 10000)) page = 1;
      var list = [], group = indexValue(get('MissAV.ui.group','0'), GROUPS.length), sub, cats = provider.categories(), options = optionsFor(group, cats), i;
      if (!options.length) for (i=0;i<GROUPS.length;i++) if (optionsFor(i,cats).length) { group=i; options=optionsFor(i,cats); break; }
      sub = indexValue(get('MissAV.ui.sub','0'), options.length);
      var query = String(get('MissAV.ui.query','') || '');
      if (page === 1) {
        GROUPS.forEach(function(item, n) { if (optionsFor(n,cats).length) list.push({title:(n === group ? '● ' : '') + item.title,url:lazy('group',n),col_type:'scroll_button'}); });
        if (options.length > 1) {
          list.push({col_type:'blank_block'});
          options.forEach(function(item,n) { list.push({title:(n === sub ? '● ' : '') + text(item.title),url:lazy('sub',n),col_type:'scroll_button'}); });
        }
        list.push({title:'🔍',desc:'搜索...',url:searchLink(),col_type:'input',extra:{defaultValue:text(query)}});
      }
      var result;
      try { result = query ? provider.search(host.fetch,query,page) : options.length ? provider.list(host.fetch,options[sub].index,page) : {ok:false,message:'此分类尚未支持'}; }
      catch (e) { result = {ok:false,message:'加载失败'}; }
      if (!result || !result.ok) list.push({title:'加载失败：' + text(result && result.message || '未知错误'),url:EMPTY,col_type:'text_1'});
      else if (!Array.isArray(result.items) || !result.items.length) list.push({title:'没有找到结果',url:EMPTY,col_type:'text_1'});
      else result.items.forEach(function(item) {
        if (!item || typeof item.url !== 'string') return;
        list.push({title:text(item.title),desc:text(item.desc || ''),pic_url:typeof item.image === 'string' && /^https:\/\/[^\s@#]+$/i.test(item.image) ? item.image : '',url:detailLink(item.url),col_type:'movie_2',extra:{pageTitle:text(item.title)}});
      });
      if (page > 1) list.push({title:'上一页',url:lazy('page',page - 1),col_type:'scroll_button'});
      list.push({title:'第' + page + '页',url:EMPTY,col_type:'scroll_button'});
      if (page < 10000) list.push({title:'下一页',url:lazy('page',page + 1),col_type:'scroll_button'});
      host.setResult(list); return list;
    }
    function detail(url) {
      var d, rows=[];
      try { d = provider.detail(host.fetch,url); } catch(e) { d = {ok:false,message:'加载失败'}; }
      if (!d || !d.ok) rows.push({title:'加载失败：' + text(d && d.message || '未知错误'),url:EMPTY,col_type:'text_1'});
      else {
        rows.push({title:text(d.title),url:EMPTY,col_type:'text_1'});
        rows.push({desc:text(d.description || ''),pic_url:typeof d.image === 'string' && /^https:\/\/[^\s@#]+$/i.test(d.image) ? d.image : '',url:lazy('play',d.url),col_type:'pic_1_full'});
        if (!d.image) rows.push({title:'封面不可用',url:EMPTY,col_type:'text_1'});
        if (d.description) rows.push({title:text(d.description),url:EMPTY,col_type:'rich_text'});
        if (d.metadata && typeof d.metadata === 'object') Object.keys(d.metadata).forEach(function(k) { var value=d.metadata[k]; if (typeof value === 'string' || typeof value === 'number') rows.push({title:text(k) + ' : ' + text(value),url:EMPTY,col_type:'text_1'}); });
        rows.push({title:'播放',url:lazy('play',d.url),col_type:'scroll_button'});
        if (!d.player || !d.player.ok) rows.push({title:'播放不可用：' + text(d.player && d.player.message || '未找到播放地址'),url:EMPTY,col_type:'text_1'});
      }
      host.setResult(rows); return rows;
    }
    function action(kind, payload, inputValue) {
      if (kind === 'group' || kind === 'sub') {
        var n = Number(payload); if (n < 0 || n % 1 !== 0 || !isFinite(n)) return 'toast://无效分类';
        if (kind === 'group') { if (n >= GROUPS.length || !optionsFor(n,provider.categories()).length) return 'toast://无效分类'; host.putMyVar('MissAV.ui.group',String(n)); host.putMyVar('MissAV.ui.sub','0'); }
        else { var selected = indexValue(get('MissAV.ui.group','0'),GROUPS.length), available = optionsFor(selected,provider.categories()); if (n >= available.length) return 'toast://无效分类'; host.putMyVar('MissAV.ui.sub',String(n)); }
        host.clearMyVar('MissAV.ui.query'); host.putMyVar('MissAV.ui.page','1'); host.refreshPage(true); return EMPTY;
      }
      if (kind === 'search') {
        var q = String(inputValue || '').replace(/^\s+|\s+$/g,'');
        if (!q || q.length > 200) return 'toast://请输入有效搜索内容';
        host.putMyVar('MissAV.ui.query',q); host.putMyVar('MissAV.ui.page','1'); host.refreshPage(true); return EMPTY;
      }
      if (kind === 'page') {
        var page = Number(payload);
        if (!isFinite(page) || page < 1 || page > 10000 || page % 1 !== 0) return 'toast://无效页码';
        host.putMyVar('MissAV.ui.page',String(page)); host.refreshPage(true); return EMPTY;
      }
      if (kind === 'play') {
        try { var d = provider.detail(host.fetch,payload); if (d && d.ok && d.player && d.player.ok && /^https:\/\/[^\s@#]+$/i.test(d.player.url)) return d.player.url; return 'toast://播放不可用'; }
        catch(e) { return 'toast://播放不可用'; }
      }
      return 'toast://未支持的操作';
    }
    return {home:home,detail:detail,action:action};
  }
  return {createUI:createUI};
}());
if (typeof module !== 'undefined' && module.exports) module.exports = MissAVUI;

;return typeof MissAVUI!=="undefined"?MissAVUI:module.exports;})();
function publicFetch(url){if(typeof url!=="string"||!/^https:\/\/www\.missav9\.net(?:\/|$)/.test(url)||/[\\\s]/.test(url))throw new Error("只允许固定站点 HTTPS URL");var raw=fetch(url,{withStatusCode:true,redirect:false,headers:{}}),r=JSON.parse(String(raw));if(!r||typeof r.statusCode!=="number"||r.statusCode%1!==0||r.statusCode<100||r.statusCode>599||typeof r.body!=="string"||!r.headers||typeof r.headers!=="object")throw new Error("请求结果格式无效");return {status:r.statusCode,body:r.statusCode>=200&&r.statusCode<300?r.body:"",url:url};}
function makeUI(){var host={$:$,getMyVar:getMyVar,putMyVar:putMyVar,clearMyVar:clearMyVar,refreshPage:refreshPage,setResult:setResult,fetch:publicFetch};return ui.createUI(core,host);}
function currentPage(){var fallback=typeof MY_PAGE!=="undefined"?MY_PAGE:1;var n=Number(getMyVar("MissAV.ui.page",String(fallback)));return isFinite(n)&&n>=1?Math.floor(n):1;}
var app={home:function(){return makeUI().home(currentPage());},search:function(){return makeUI().home(currentPage());},detail:function(url){return makeUI().detail(url);},uiDetail:function(url){return makeUI().detail(url);},uiAction:function(kind,payload,input){return makeUI().action(kind,payload,input);}};
if(typeof $!=="undefined")$.exports=app;return app;
})()