(function(){
var iconData={"discover":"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","fresh":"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","saved":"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","recent":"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"};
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
      if (href && title && !seen[href]) { seen[href] = true; var time = clean(block).match(/\b(?:\d{1,2}:)?\d{1,2}:\d{2}\b/);
        var code = href.match(/\/([a-z0-9]+-\d+)(?:-|$)/i);
        items.push({title:title,url:href,image:image,desc:[code ? code[1].toUpperCase() : '',time ? time[0] : ''].filter(Boolean).join('  ·  ')}); }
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
    var sources = [], seen = {}, rejected = false;
    function collect(script, packed) {
      var pattern = /(?:^|[;\s])(?:source\d*\s*=\s*)?["'](https:\/\/[^"'\s]+)["']/g, m;
      if (packed && /^https:\/\/[^\s"']+$/.test(script)) script = "'" + script + "'";
      while ((m = pattern.exec(script)) && sources.length < 8) {
        if (!packed && m[0].indexOf('=') < 0) continue;
        var parts = /^https:\/\/([a-z0-9.-]+)(\/[a-z0-9_~-]+\/(?:(\d{3,4}p)\/video|playlist)\.m3u8)$/i.exec(m[1]);
        if (!parts || !publicHost(parts[1])) continue;
        var host = parts[1].toLowerCase();
        if (host !== 'c.surrit.com' && !(Array.isArray(allowedMediaHosts) && allowedMediaHosts.indexOf(host) >= 0)) {
          rejected = true;
          continue;
        }
        var url = BASE + '/jmpres/' + host + parts[2];
        if (seen[url]) continue;
        seen[url] = true;
        sources.push({label:parts[3] || '自动',url:url});
      }
    }
    var scripts = /<script\b[^>]*>([\s\S]*?)<\/script\s*>/gi, block;
    while ((block = scripts.exec(html))) {
      collect(unpack(block[1]),true);
      collect(block[1],false);
    }
    if (!sources.length) return rejected ? error('media_host','媒体域名未获授权') : error('player','未找到公开播放清单');
    sources.sort(function(a,b){return (parseInt(b.label,10)||9999) - (parseInt(a.label,10)||9999);});
    return {ok:true,url:sources[0].url,sources:sources};
  }
  function playback(url, ref) {
    if (!/^https:\/\/www\.missav9\.net\/jmpres\/c\.surrit\.com\/[a-z0-9_~-]+\/(?:\d{3,4}p\/video|playlist)\.m3u8$/i.test(url)) return '';
    if (!siteUrl(ref) || !/^https:\/\/www\.missav9\.net\/[a-z0-9_~%./-]+$/i.test(ref)) return '';
    return url + ';{Referer@' + ref + '}#isVideo=true#';
  }
  function detail(fetch, url, allowedMediaHosts) {
    var u = siteUrl(url); if (!u) return error('input','仅允许配置中的站点详情地址');
    var r = request(fetch,u); if (!r.ok) return r;
    var m = r.body.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i), title = m ? clean(m[1]) : '';
    if (!title) return error('format','未识别详情页面');
    var metas = r.body.match(/<meta\b[^>]*>/gi) || [], image = '', description = '', i, name, meta = {}, actors = [];
    var code = u.match(/\/([a-z0-9]+-\d+)(?:-|$)/i);
    if (code) meta['番号'] = code[1].toUpperCase();
    for (i=0;i<metas.length;i++) {
      name = (attr(metas[i],'property') || attr(metas[i],'name')).toLowerCase();
      var value = attr(metas[i],'content');
      if (name === 'og:video:actor' && value && actors.indexOf(value) < 0) actors.push(value);
      if (name === 'og:video:release_date') meta['发行'] = value;
      if (name === 'og:video:duration' && +value > 0) meta['时长'] = Math.round(+value/60) + ' 分钟';
      if (name === 'og:video:director') meta['导演'] = value;
      if (name === 'og:title' && value) title = value;
      if (name === 'og:image' && !image) image = imageUrl(attr(metas[i],'content'));
      if ((name === 'description' || name === 'og:description') && !description) description = attr(metas[i],'content');
    }
    var related = parseList(r.body);
    var player = resolve(r.body, allowedMediaHosts);
    return {ok:true, title:title, url:u, image:image, description:description, metadata:meta, actors:actors, related:related.ok ? related.items.filter(function(x){return x.url !== u;}).slice(0,8) : [], player:player};
  }
  function getCategories() { var out=[], i; for (i=0;i<categories.length;i++) out.push({index:i,title:categories[i][0],path:categories[i][1]}); return out; }
  return {playback:playback,siteUrl:siteUrl,base:BASE,categories:getCategories,categoryUrl:categoryUrl,searchUrl:searchUrl,parseList:parseList,list:list,search:search,detail:detail,resolve:resolve};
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
    {title:'无码', names:['无码流出','FC2','HEYZO','东京热','一本道','Caribbeancom']},
    {title:'素人', names:['SIRO','LUXU','GANA','PRESTIGE','S-CUTE']},
    {title:'国产', names:['麻豆传媒']},
    {title:'VR', names:['VR']}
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
    var tabs = ['发现','新片','收藏','最近'];
    function icon(name) {
      try {
        var file = String(getPath('hiker://files/tiankong/MissAV/icons/' + name + '.png')).replace(/^file:\/\//,'');
        if (file.charAt(0) !== '/') return '';
        var target = new Packages.java.io.File(file);
        var bytes = Packages.android.util.Base64.decode(host.icons[name],0);
        if (!target.exists() || Number(target.length()) !== bytes.length) {
          target.getParentFile().mkdirs();
          var out = new Packages.java.io.FileOutputStream(target);
          try { out.write(bytes); } finally { out.close(); }
        }
        return 'file://' + file;
      } catch(e) { return ''; }
    }
    function library(key) {
      var raw = key === 'saved' && host.read ? host.read('MissAV.saved.v1','[]') : get('MissAV.'+key,'[]');
      var items = JSON.parse(raw || '[]');
      if (!Array.isArray(items)) throw Error('invalid data');
      return items;
    }
    function change(key, item, remove) {
      var items = library(key).filter(function(x){return x.url !== item.url;});
      if (!remove) {
        if (key === 'saved' && items.length >= 300) return false;
        items.unshift({url:item.url,title:item.title,image:item.image,desc:item.desc});
      }
      if (key === 'saved') {
        if (!host.write || !host.read) throw Error('storage');
        host.write('MissAV.saved.v1',JSON.stringify(items));
      } else host.putMyVar('MissAV.recent',JSON.stringify(items.slice(0,40)));
      return true;
    }
    function row(title, link, type) {
      return {title:title,url:link || EMPTY,col_type:type || 'text_1'};
    }
    function cards(rows, items) {
      items.forEach(function(item) {
        if (!item || typeof item.url !== 'string') return;
        var card = row(text(item.title),detailLink(item.url),'movie_2');
        card.pic_url = /^https:\/\/[^\s@#{};]+$/i.test(item.image || '') ? item.image : '';
        card.desc = text(item.desc);
        card.extra = {pageTitle:card.title};
        rows.push(card);
      });
    }
    function render(rows) { host.setResult(rows); return rows; }
    function display(rows, result) {
      if (!result || !result.ok) {
        rows.push(row('加载失败：' + text(result && result.message || '网络异常'),lazy('refresh')));
        rows.push(row('重新加载',lazy('refresh'),'text_center_1'));
      } else if (!result.items.length) rows.push(row('没有找到结果'));
      else cards(rows,result.items);
    }
    function results(q,page) {
      var rows = [];
      try { display(rows,provider.search(host.fetch,q,Number(page))); }
      catch(e) { display(rows,null); }
      return render(rows);
    }
    function home(page) {
      page = Number(page);
      if (!(page >= 1 && page % 1 === 0 && page <= 10000)) return render([]);
      var rows = [], tab = indexValue(get('MissAV.ui.tab','0'),4);
      var group = indexValue(get('MissAV.ui.group','0'),GROUPS.length);
      var cats = provider.categories(), options = optionsFor(group,cats);
      var sub = indexValue(get('MissAV.ui.sub','0'),options.length);
      var q = String(get('MissAV.ui.query','') || '');
      var first = page === (Number(get('MissAV.ui.page','1')) || 1);
      if (first) {
        var icons = ['discover','fresh','saved','recent'].map(icon);
        tabs.forEach(function(label,n){
          var button = row((!q && n===tab ? '● ' : '')+label,lazy('tab',n),icons[n]?'icon_4':'text_4');
          if (icons[n]) button.pic_url = icons[n];
          rows.push(button);
        });
        rows.push({title:'搜索',desc:'输入番号、片名或演员',url:searchLink(),col_type:'input',extra:{defaultValue:q}});
        if (q) rows.push(row('退出搜索  ·  '+text(q),lazy('tab',tab),'text_center_1'));
        if (tab===0 && !q) {
          GROUPS.forEach(function(item,n){
            rows.push(row((n===group?'● ':'')+item.title,lazy('group',n),'scroll_button'));
          });
          if (options.length > 1) {
            rows.push({col_type:'blank_block'});
            options.forEach(function(item,n){
              rows.push(row((n===sub?'● ':'')+item.title,lazy('sub',n),'scroll_button'));
            });
          }
        }
        rows.push({col_type:'line'});
      }
      var result, items, local = !q && tab >= 2;
      try {
        if (local) {
          items = library(tab===2?'saved':'recent');
          if (first && tab===3 && items.length) rows.push(row('本次浏览  ·  清空记录',lazy('clear'),'text_center_1'));
          result = {ok:true,items:items.slice((page-1)*20,page*20)};
        } else if (q) result = provider.search(host.fetch,q,page);
        else result = provider.list(host.fetch,tab===1?1:options[sub].index,page);
      } catch(e) { result = {ok:false,message:local?'本地记录读取失败':'网络异常'}; }
      if (local && result.ok && !result.items.length && page===1) {
        rows.push(row(tab===2?'暂无收藏，打开详情即可收藏':'本次还没有浏览记录',lazy('tab',0)));
      } else if (!first && result.ok && !result.items.length) return render([]);
      else display(rows,result);
      if (first && page > 1) rows.push(row('上一页',lazy('page',page-1),'scroll_button'));
      if (first) rows.push(row('第'+page+'页',EMPTY,'scroll_button'));
      if (first && result.ok && page<10000 && (!local || items.length>page*20) && result.items.length)
        rows.push(row('下一页',lazy('page',page+1),'scroll_button'));
      return render(rows);
    }
    function detail(url) {
      var d, rows = [];
      try { d = provider.detail(host.fetch,url); } catch(e) {}
      if (!d || !d.ok) {
        rows.push(row('加载失败：'+text(d && d.message || '网络异常')));
        rows.push(row('重新加载',lazy('refresh'),'text_center_1'));
        return render(rows);
      }
      var item = {url:d.url,title:text(d.title),image:d.image,desc:(d.metadata||{})['番号']||''};
      var saved = false;
      try { change('recent',item,false); } catch(e) {}
      try { saved = library('saved').some(function(x){return x.url===d.url;}); } catch(e) {}
      rows.push(row(item.title,EMPTY,'long_text'));
      var player = d.player, sources = player && player.ok ? player.sources || [player] : [];
      var links = [];
      sources.forEach(function(source){
        var target = provider.playback(source.url,d.url);
        if (target) links.push(row(source.label || '播放',lazy('stream',{url:source.url,ref:d.url}), 'scroll_button'));
      });
      if (d.image && /^https:\/\/[^\s@#{};]+$/i.test(d.image)) {
        rows.push({pic_url:d.image,url:links.length?links[0].url:EMPTY,col_type:'pic_1_full'});
      }
      if (links.length) {
        rows.push(row('▶  立即播放  ·  '+links[0].title,links[0].url,'text_center_1'));
        if (links.length>1) rows = rows.concat(links);
      } else rows.push(row('播放不可用：'+text(player && player.message || '未找到播放地址')));
      rows.push(row(saved?'取消收藏':'收藏',lazy('save',{item:item,remove:saved}),'text_2'));
      rows.push(row('重新解析',lazy('refresh'),'text_2'));
      var facts = [];
      Object.keys(d.metadata || {}).forEach(function(k){facts.push(text(k)+' : '+text(d.metadata[k]));});
      if (facts.length) rows.push(row(facts.join('   ·   '),EMPTY,'long_text'));
      (d.actors || []).forEach(function(name){
        rows.push(row(text(name),host.$('hiker://empty?actor=1&p=fypage').rule(function(q){
          $.require('hiker://page/ruleRepoCore?rule=MissAV').results(q,MY_PAGE);
        },name),'scroll_button'));
      });
      if (d.description) rows.push(row(text(d.description),EMPTY,'long_text'));
      if (d.related && d.related.length) {
        rows.push({col_type:'line'});
        rows.push(row('相关推荐'));
        cards(rows,d.related);
      }
      return render(rows);
    }
    function action(kind, payload, inputValue) {
      if (kind === 'stream') {
        var target = payload && provider.playback(payload.url,payload.ref);
        return target || 'toast://播放地址无效，请重新解析';
      }
      if (kind === 'refresh') { host.refreshPage(false); return EMPTY; }
      if (kind === 'save') {
        try {
          if (!change('saved',payload.item,payload.remove)) return 'toast://收藏已满，请先整理';
          host.refreshPage(false);
          return payload.remove ? 'toast://已取消收藏' : 'toast://已收藏';
        } catch(e) { return 'toast://收藏读写失败'; }
      }
      if (kind === 'clear') {
        host.clearMyVar('MissAV.recent');
        payload = 3;
        kind = 'tab';
      }
      if (kind === 'tab') {
        if (indexValue(payload,4)!==payload) return 'toast://无效页面';
        host.putMyVar('MissAV.ui.tab',String(payload));
        host.clearMyVar('MissAV.ui.query');
        host.putMyVar('MissAV.ui.page','1');
        host.refreshPage(true);
        return EMPTY;
      }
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
        try { var d = provider.detail(host.fetch,payload); if (d && d.ok && d.player && d.player.ok && /^https:\/\/[^\s@#]+$/i.test(d.player.url)) return provider.playback(d.player.url,d.url) || 'toast://播放不可用'; return 'toast://播放不可用'; }
        catch(e) { return 'toast://播放不可用'; }
      }
      return 'toast://未支持的操作';
    }
    return {home:home,results:results,detail:detail,action:action};
  }
  return {createUI:createUI};
}());
if (typeof module !== 'undefined' && module.exports) module.exports = MissAVUI;

;return typeof MissAVUI!=="undefined"?MissAVUI:module.exports;})();
function publicFetch(url){if(typeof url!=="string"||!/^https:\/\/www\.missav9\.net(?:\/|$)/.test(url)||/[\\\s]/.test(url))throw new Error("只允许固定站点 HTTPS URL");var raw=fetch(url,{withStatusCode:true,redirect:false,headers:{}}),r=JSON.parse(String(raw));if(!r||typeof r.statusCode!=="number"||r.statusCode%1!==0||r.statusCode<100||r.statusCode>599||typeof r.body!=="string"||!r.headers||typeof r.headers!=="object")throw new Error("请求结果格式无效");return {status:r.statusCode,body:r.statusCode>=200&&r.statusCode<300?r.body:"",url:url};}
function makeUI(){var host={icons:iconData,read:typeof getItem==="function"?getItem:null,write:typeof setItem==="function"?setItem:null,$:$,getMyVar:getMyVar,putMyVar:putMyVar,clearMyVar:clearMyVar,refreshPage:refreshPage,setResult:setResult,fetch:publicFetch};return ui.createUI(core,host);}
function currentPage(){var fallback=typeof MY_PAGE!=="undefined"?MY_PAGE:1;var n=Number(getMyVar("MissAV.ui.page","1"));if(Number(fallback)>1)return (n||1)+Number(fallback)-1;return isFinite(n)&&n>=1?Math.floor(n):1;}
var app={results:function(q,p){return makeUI().results(q,p);},home:function(){return makeUI().home(currentPage());},search:function(){var q=typeof MY_KEYWORD!=="undefined"&&MY_KEYWORD||typeof getParam==="function"&&getParam("kw");return q?makeUI().results(String(q),typeof MY_PAGE==="undefined"?1:MY_PAGE):makeUI().home(currentPage());},detail:function(url){return makeUI().detail(url);},uiDetail:function(url){return makeUI().detail(url);},uiAction:function(kind,payload,input){return makeUI().action(kind,payload,input);}};
if(typeof $!=="undefined")$.exports=app;return app;
})()