(function(){
var iconData={"discover_v2":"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","discover_on_v2":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAMa0lEQVR4nO2d+XMUxxXH50/IiZ37vmwsbgRrwIDNApIAY3IfNhjMIZAQ931IxoBtSpXYhLIVME4FDJWDOFkSII7BhMM4wnZsDkkcOlf3OboXWHfqTaZfent7dmdW3bNKmFf1rdIP0u7W5zvq7X79XrdGZj2rkcd2oj6auQMVfnQ76s6MZ1C3p29D3Zr2tKFQRh6qNz0X1ZO2FdU9dQuqa8pmVOfkTagO/0ZD7ZM2oPRH1qPaHl6Hap24FtUyYQ2qefxqVNNDqww1jluJahi7AlU/Zjmq7sFlqFpfDqpm9FJU9ahsQ8HULFTVyCWoyhGLURXDM1HlwxahyoYuRHnwkwi/dMgCzYOfRPhogCT4/t703Lze9NxAT9rW4p60rXpP2tZw99QthKprymZU5+RNqA7/RkPtkzag9EfWo9oeXodqnbgW1TJhDap5/GpU00OrDDWOW4lqGLsCVT9mOaruwWWoWl8Oqmb0Uqpw9ahsvXpUdnEwNSsQTM3KC6Zm+WXAvzl4vtZX+L5QRl5Bb3qu3pueS0A9aVtR/wfwSfWobEPB1CxU1cglIL1q5JKCyhGLfYnCjzDAIXwAHwhl5BEK/i6Db6hyxGKqQMXwTJ9T+GiAQ/j5AN6Dj/BJxfBMqnwn8G8MekpzAj8llJFX6MG3hE/Khy0CFZYPW5RiB36EAXHg+0MZeboHPy58Q2VDF+plQxf648FHA2zAD3vwbcOnCpcOWeCPBf96yjzNzrDjPfnO4ZPSIQtA+s3B81Os4EcYYPGF6435icMnNwfPBxVawUcDvNmOMviGbgx6Kl8E/9oDc7VY83wPvhz4VD4efoQB3ArXW2TJhU+up8wL8PDRAEF6wYMvFz6Vj4VfMvBJTZRYK/DgK4FPrj0wt4CFjwZwWc27MbHmBnyQzsI3DBCklD34auAbKhn4pJ/CL75/jsZvpuR58JXCB+VR+GgAs5MV8OArhQ8KUPiGAdw2YrEHXyl8Unz/nGIKv+i+2Rq/h6v3Z/iNM3NJS/Yeoj9ziLTv/hPp2HuMdPzqmPFz27bXSHPWL0nd9M39GT5Ip/DRAGYDvV/t4TambSTt2w+TnjfeI3fqW4ndgN/tPnGRtDx9gNRMWtOf4IPCFP7V7zyh8dUL/QJ+W85LBnRZ0XXiImnIfKE/wCdF980mFH6EAWbZSFLhA/hQYYk08Hz0XCgi9Zm/SDZ8QuGjAUzdTlLgN6VvIj1H31EGno+O18+RqokrkwUfDbjy7cc1vmjKdfj62ldsj+8f3QmTW0WVpPtv75LOQ6dI+77jpH3fMdLx2kljzA9drTB+x07crmsh9Tl7kgGfUPgRBpjVaq7C79wTiAsKzAHYMMOpHbM8/lRz9FLSsPhF0n7wTVvGtvz8D27DJxQ+GsCUC7oGv+vgyZhg4Elvyz3Q53l+06ZXSehKecz3att/3E34aMDlb/1M42s1kw4/3NFN9Od/J32R1bzjEAm3d1u+b+v+427BJxR+hAFmkWxSh53es5eNxZaqFW4wbT3pOv2h5fs35//eDfiEwkcDmCpl5V+4VtF1+C3X0gv6gb9bfo7a7N2q4aMBl775U40vEVc61bT6Uux85YTruZ3Wl48KPwvMjkrHLlUJn1D4EQaY9fnKFllW83w3n3x+ttP2mzeEn0k/ckYlfELhowFMc4SyFa4oYMx3G35PYUnEbKfz9AfCzxact0sVfDTgw2/8ROM7U5TkdkTpBZjtqPzCZeGXD88kPe/fMN6Xn2pWTF5D7rR3Rf9nnr+iCj6h8NEApi1ISWJN+G+uYKoZBX90Fum9XIbvCSaIppoN2w4IP2PVvF0q4BMK3zCA68mSnlIWZTVhkaUSfsXYHBIqrox639JhCy3n+T2MUTTa/3pBBXw04IOv/1jjG+Kk5/NFIWOFK4JfOWElCd2oFr5n76WymIusunV7hX933bdENnxC4aMBTDei1J0s2EzhA6aisuFX+deQW+V1QoD49KcujrvIgikoH7Ub9smGTyh8wwCuFVTqNqJo+IHEmiz4sLK9HWyMCd54+osqba1wW359Iupv9b9ckA0fDfjX136k8X24UvdwRQsvI6vZR/jVMzYLn1arKPNl20ovVM19Pupvb9U2y4ZPKHw0gGmClrqBzgfk6m2llC3g18zKJXeadNvgIULXq23ndq4NmifcT7g+YZlM+ITCf/+rP9T4DnRppSNQvRD1NBVV9unJdwofomxcjqPcjmg2VDHnWZnwCYUfYYDZ+i+tbgdKR/iAnay+DDtOI1RW5zixBmM+HzXr98qETyh8NIA5e0Fa0RTU6vABX8CJfuE6GfNplE1c4Tir2fzq8ajXqX/usEz4aMB7X/mBxh98Ia1iDYqm+IA93ERnO07jVrAxoZRy457Xo16r4cUjMuETCj/CAPPEEWnlglCxFm3AsYTm+XammnyU+1cnlFIWGvDCEZnwCYWPBjBHvkir1RQNQVC9kMgiy2nAcJVoPl80BNU9d0gmfDTg3S9/X+PP25FWKAu1mnxA6YjT9EK8Fa4oytPWJZzP14++HfV6wXUFMuETCj/CAPOgI2lVyrDg4gPqdpzmdpzG7Sa9T5sp3ZdKo16z7IkdMuETCh8NYE6aklYiDlXKfMAiB+p27GY1rRJrseBXTN+QMPyigXOEC7GScdky4aMBF7/0PY0/5ktqfb4oFQFFU3ZTyrbB17X0adihc/zy2TujXhtSEZLhEwo/wgDzjDWpzREw5vMBFWt2NlNE+fwoOMHGhGc7otxO0/7omVtb4Lxs+ITCRwOYA+6kdqZAfT4f8F9hZycrVsAKN5FFVrysJjztfATXFsiGjwYUfvG7Gn+6oNS2IGiOEAWUC8baw+0V5GOImVhzmtuxCz+4Srx1enXEAtnwCYWPBjBHO0rvyeoSDENQqxlrA50PyOfbTSknuocrmv20msOPZPiEwjcM4M7VlN4QB50pooBaTcuiqZf+U74I24h2drL6Cr9my37hZyx9fLsK+GjAP78wS+MPNVXSjQidKXxAoSzkeCzr82NsoMuEXzI+R1iW0nH2kir4hMJHA5gTZZW0gkJbkCigUDYJzRERibX2k+JeNPbplwyfUPiGAdxxvsr6cKEtSBRQKJss+KJppzE8/vaUSvhowDuff0zjz1JW1gQNPVlWOX0olHUbfsPuPwo/C0xFrwyfrxI+ofDRAOYga6W1mtCTZRVQKJvsJx+ibP4u1fAJhX/hczM1/hRx5eWC0JNlFVAoC7WaKr9wrcZ8iJqdB92ATyj8CAPM49tdqVKGniyrgBkJ1GqqmGqKZjs0Gl7+s1vwCYWPBjDn57tWn98awwQIqE6AckEZK1zRIiuJ8NGAtz/7qMZfXuDqqSPQkxUv4IsbKtagaArqduyklCGrCeO8KLfDh4vDDoVPKPwIA8xbI1w/8gV6suxWPECuHv4zoHQEtg5h/xYEP8NOFjzpdhu1wRyXvnB5+ITCRwOYazuSct4O9GRBW5BbAfN8F6aaVvDRgPOfmaHxd6Yk9bAjaAuCzhRVAekFxStcO/AJhR9hgHlZTb847Ag6U6A5QlZAVlNhYs0pfELhowHMbUHhZMNnZzvQHAH1+TDm2/lCpQG/CztZsJmiKJ/fF/hhCv/cvdM1/qomvb/AF812oEoZCmWhVhPKBaFiDYqmoG4HSkegekHBBrpM+CCdwo8wwLwnq7i/wpdcn58s+KBiCh8NYC4pC3jwlcIn5+6dHqDwz94zTeNviMvz4CuFD8qj8NEA5no+vwdfKXyQn8I3DBDcjah78JXB11n4ZwZkaKKLKQs8+Ergk7P3TCtg4aMB3MWUPg++EvggHwvfMMDiVtCAB186/AAP/x+fTtesrmT1efClwjeefh4+GmBxH26+B18a/HwR/NOfStPiXUZc6MHvM/xCK/gRBlhcRpxiXkzpwU8Mvn5mQEaKFXw0IM5N0H7zYkoPvjP44TMDMvyx4L/1yama3Wu4/ebFlB58+09+XPgRBti4CTrFvJjSgx9/zI857FD4aIDDa7jzPfjOZzsi+Kc+MUVzCp/KZ96N6MH/7yJLOM+PBT/CAAfw2StZfeb1fPpdCF83cztR6QW78NGABOFr3MWUfvOSsoB5VZNuXljzvw4/bG4jFpubKXl8SjlR+Cc/PlmTBV9jr+dj78liL6xhb45gj3Bnz1JmDzVlTxdkj/liz9thD75gO9DZVlC2J4ttjmCrlNlyQbZuh91AZ3eyZMCPMMCD7z58NMCDnxz4b37Mr/0b8tN4Nz7FbZkAAAAASUVORK5CYII=","fresh_v2":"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","fresh_on_v2":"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","saved_v2":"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","saved_on_v2":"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","recent_v2":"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","recent_on_v2":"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"};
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
    ['PRESTIGE','/dm1004/cn/maan'],['VR','/cn/genres/VR'],['女优一览','/cn/actresses'],
    ['Caribbeancompr','/dm78420/cn/caribbeancompr'],['10musume','/dm6238706/cn/10musume'],
    ['pacopacomama','/dm3240472/cn/pacopacomama'],['Gachinco','/dm150/cn/gachinco'],
    ['XXX-AV','/dm42/cn/xxxav'],['人妻斩','/dm37/cn/marriedslash'],['顽皮4610','/dm33/cn/naughty4610'],
    ['顽皮0930','/dm37/cn/naughty0930'],['ARA','/dm34/cn/ara'],['TWAV','/dm31/cn/twav'],['Furuke','/dm15/cn/furuke']
  ];
  function error(code, message) { return {ok:false, code:code, message:message}; }
  function pageNumber(n) { return typeof n === 'number' && n >= 1 && n <= 10000 && n % 1 === 0 ? n : 0; }
  function clean(s) { return String(s || '').replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#0?39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').replace(/^\s+|\s+$/g,''); }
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
  // Read only public catalog routes. Never hand arbitrary markup or script to the host.
  var directories = {actresses:'演员一览','actresses/ranking':'演员排行',genres:'类型',makers:'发行商',articles:'影评'};
  var labels = {actresses:'演员',genres:'类型',series:'系列',makers:'发行商',directors:'导演',labels:'厂牌'};
  function catalogPath(url) {
    var path = siteUrl(url).slice(BASE.length);
    if (!/^\/(?:dm\d+\/)?cn\/[a-z0-9_-]+(?:\/[a-z0-9_~%.'-]+)?$/i.test(path) || /(?:\.\.|%(?:2e|5c|00))/i.test(path)) return '';
    return path;
  }
  function anchors(html, visit) {
    var re = /<a\b[^>]*>[\s\S]*?<\/a\s*>/gi, m;
    while ((m = re.exec(html))) {
      var tag = m[0].match(/^<a\b[^>]*>/i)[0];
      visit(attr(tag,'href'),m[0],tag);
    }
  }
  function relations(html, kind) {
    var items = [], seen = {};
    anchors(html,function(raw,body,tag){
      var path = catalogPath(raw), match = path.match(/\/cn\/(actresses|makers|genres|series|labels|directors|articles)\/([^/]+)$/);
      if (!match || match[2]==='ranking' || (kind && match[1]!==kind)) return;
      if (!kind && !/\bfont-medium\b/.test(attr(tag,'class'))) return;
      if (match[1]==='articles' && !/^[a-f0-9]{24}$/i.test(match[2])) return;
      if (kind==='genres' && match[2]==='VR' && /\bblock\b/.test(attr(tag,'class'))) return;
      var img = body.match(/<img\b[^>]*>/i), title = img ? attr(img[0],'alt') : clean(body);
      if (!title || title.length>300) return;
      var item = seen[path];
      if (!item) {
        item = {url:BASE+path,title:title,kind:match[1],label:labels[match[1]] || '影评'};
        seen[path] = item;
        items.push(item);
      }
      if (img) {
        var src = attr(img[0],'data-src') || attr(img[0],'src');
        item.image = imageUrl(src) || (/^https:\/\/storage\.ghost\.io\/[a-z0-9_./-]+$/i.test(src) ? src : '');
      } else if (kind && title!==item.title) item.desc = title.replace(item.title,'').replace(/^\s+/,'').slice(0,75);
    });
    return items;
  }
  function filtersFor(html,path,params) {
    var filters=[], seen={};
    var selected={};
    anchors(html,function(raw,body){
      var parts=raw.split('?');
      if (!parts[1] || /(?:^|&)page=/.test(parts[1]) || catalogPath(parts[0])!==path) return;
      parts[1].split('&').forEach(function(pair){
        if (!/^(?:sort|filters)=[a-z0-9_,-]+$/i.test(pair) || seen[pair]) return;
        var label=clean(body);
        if (!label || label.length>18 || /^(所有|全部|默认)$/.test(label)) return;
        var key=pair.split('=')[0], value=pair.split('=')[1];
        if (params && params[key]===value) {
          if (parts[1].split('&').some(function(part){
            var kv=part.split('=');
            return kv[0]!==key && params[kv[0]]!==kv[1];
          })) return;
          // The current sort and filter can share the same href. They occur in separate menus.
          if (parts[1].indexOf('&')>=0 && !selected[label]) {
            var expected=filters.some(function(f){return f.key==='sort';}) ? 'sort' : 'filters';
            if (key!==expected) return;
          }
          if (selected[label]) return;
          selected[label]=true;
        }
        seen[pair]=true;
        filters.push({key:pair.split('=')[0],value:pair.split('=')[1],title:label});
      });
    });
    if (path==='/cn/actresses') {
      var re=/<select\b[^>]*x-model="(height|cup|age|debut)"[^>]*>([\s\S]*?)<\/select>/gi, select, opt;
      while ((select=re.exec(html))) {
        var options=/<option\b[^>]*value="([a-z0-9-]+)"[^>]*>([^<]*|<\s*\d+)\s*<\/option>/gi;
        while ((opt=options.exec(select[2]))) filters.push({key:select[1],value:opt[1],title:clean(opt[2])});
      }
    }
    return filters;
  }
  function browse(fetch,url,page,params) {
    var path=catalogPath(url);
    if (!path || !pageNumber(page)) return error('input','目录地址或页码无效');
    var target=BASE+path+'?page='+page;
    ['sort','filters','height','cup','age','debut'].forEach(function(k){
      if (params && typeof params[k]==='string' && /^[a-z0-9_,-]{1,64}$/i.test(params[k])) target+='&'+k+'='+encodeURIComponent(params[k]);
    });
    var response=request(fetch,target);
    if (!response.ok) return response;
    var html=response.body.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>|<!--[\s\S]*?-->/gi,'');
    var kind=path.replace(/^\/cn\//,''), result;
    if (/^articles\/[a-f0-9]{24}$/i.test(kind)) {
      var article=html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i);
      if (!article) return error('format','未识别影评正文');
      var lines=article[1].match(/<(?:p|h[1-4])\b[^>]*>[\s\S]*?<\/(?:p|h[1-4])>/gi) || [];
      return {ok:true,article:lines.map(clean).filter(Boolean),items:[]};
    }
    if (Object.prototype.hasOwnProperty.call(directories,kind)) {
      result={ok:true,items:relations(html,kind.split('/')[0])};
      if (kind==='actresses/ranking') result.items=result.items.filter(function(x){return !!x.image;});
    } else {
      result=parseList(html);
      if (/\/cn\/search\//.test(path) && page===1) {
        var people=relations(html,'actresses').filter(function(x){return !!x.image;});
        if (people.length && !result.ok) result={ok:true,items:[]};
        result.people=people;
      }
    }
    var pages=html.match(/id="price-currency"[^>]*>\s*\/\s*(\d+)/);
    result.pages=pages ? pageNumber(+pages[1]) : 0;
    if (result.pages && page>result.pages) return {ok:true,items:[],pages:result.pages,filters:[]};
    result.filters=page===1 ? filtersFor(html,path,params) : [];
    result.page=page;
    result.url=target;
    return result;
  }
  function list(fetch,index,page,params) {
    var url=categoryUrl(index,page);
    return url ? browse(fetch,url.split('?')[0],page,params) : error('input','无效分类或页码');
  }
  function search(fetch,query,page,params) {
    var url=searchUrl(query,page);
    return url ? browse(fetch,url.split('?')[0],page,params) : error('input','无效关键词或页码');
  }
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
    return {ok:true, title:title, url:u, image:image, description:description, metadata:meta, links:relations(r.body), actors:actors, related:related.ok ? related.items.filter(function(x){return x.url !== u;}).slice(0,8) : [], player:player};
  }
  function getCategories() { var out=[], i; for (i=0;i<categories.length;i++) out.push({index:i,title:categories[i][0],path:categories[i][1]}); return out; }
  return {browse:browse,directories:directories,playback:playback,siteUrl:siteUrl,base:BASE,categories:getCategories,categoryUrl:categoryUrl,searchUrl:searchUrl,parseList:parseList,list:list,search:search,detail:detail,resolve:resolve};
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
    {title:'无码', names:['无码流出','FC2','HEYZO','东京热','一本道','Caribbeancom','Caribbeancompr','10musume','pacopacomama','Gachinco','XXX-AV','人妻斩','顽皮4610','顽皮0930']},
    {title:'素人', names:['SIRO','LUXU','GANA','PRESTIGE','S-CUTE','ARA']},
    {title:'国产', names:['麻豆传媒','TWAV','Furuke']},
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
    var tabs = ['发现','片库','收藏','最近'];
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
      var raw = key !== 'recent' && host.read ? host.read('MissAV.'+key+'.v1','[]') : get('MissAV.'+key,'[]');
      var items = JSON.parse(raw || '[]');
      if (!Array.isArray(items)) throw Error('invalid data');
      return items;
    }
    function change(key, item, remove) {
      var items = library(key).filter(function(x){return x.url !== item.url;});
      if (!remove) {
        if (key !== 'recent' && items.length >= 300) return false;
        items.unshift({url:item.url,title:item.title,image:item.image,desc:item.desc});
      }
      if (key !== 'recent') {
        if (!host.write || !host.read) throw Error('storage');
        host.write('MissAV.'+key+'.v1',JSON.stringify(items));
      } else host.putMyVar('MissAV.recent',JSON.stringify(items.slice(0,40)));
      return true;
    }
    function row(title, link, type) {
      return {title:title,url:link || EMPTY,col_type:type || 'text_1'};
    }
    function pref(key, fallback) {
      try { return host.read ? host.read('MissAV.pref.'+key,fallback) : get('MissAV.pref.'+key,fallback); }
      catch(e) { return fallback; }
    }
    function heading(label, note, link) {
      var h=row('<b><font color="#E74776">▎</font> '+text(label)+'</b>   <small><font color="#8993A5">'+text(note || '')+'</font></small>',link,'rich_text');
      if (link) { h.col_type='text_1'; h.title='‘‘’’'+h.title; }
      h.extra={textSize:15,lineSpacing:2,lineVisible:false};
      return h;
    }
    function pill(label,active,link) {
      var p=row((active?'● ':'')+label,link,'scroll_button');
      p.extra={lineVisible:false};
      return p;
    }
    function catalogLink(item) {
      return host.$('hiker://empty?catalog=missav&p=fypage#noHistory#').rule(function(target,name){
        try {
          if (typeof setPageTitle==='function') setPageTitle(name);
          $.require('hiker://page/ruleRepoCore?rule=MissAV').catalog(target,name,Number(MY_PAGE)||1);
        } catch (e) { setResult([{title:'目录无法打开，请返回重试',col_type:'text_1',url:'hiker://empty'}]); }
      },item.url,text(item.title));
    }
    function scopeState(scope) {
      try { return JSON.parse(get('MissAV.filter.'+scope,'{}')) || {}; } catch(e) { return {}; }
    }
    function toolbar(rows,scope,result,label) {
      var opts=scopeState(scope), open=get('MissAV.open.'+scope,'')==='1';
      var filters=result.filters || [], names={sort:'排序',filters:'筛选',height:'身高',cup:'罩杯',age:'年龄',debut:'出道'};
      var groups={}, count=Object.keys(opts).length;
      filters.forEach(function(f){ (groups[f.key] || (groups[f.key]=[])).push(f); });
      var note=(result.pages?'共 '+result.pages+' 页   ·   ':'')+(open?'收起  −':(count?'已筛选 '+count+' 项  ·  ':'')+'筛选与视图  ＋');
      rows.push(heading(label,note,lazy('expand',scope)));
      if (!open) return;
      rows.push(pill('恢复默认',false,lazy('filter',{scope:scope})));
      ['双列','三列','列表'].forEach(function(name,n){
        rows.push(pill(name,pref('layout','0')===String(n),lazy('pref',{key:'layout',value:String(n)})));
      });
      Object.keys(groups).forEach(function(k){
        rows.push({col_type:'blank_block'});
        rows.push(pill(names[k]+'不限',!opts[k],lazy('filter',{scope:scope,key:k,value:''})));
        groups[k].forEach(function(f){
          rows.push(pill(text(f.title),opts[k]===f.value,lazy('filter',{scope:scope,key:k,value:f.value})));
        });
      });
      rows.push({col_type:'line_blank'});
    }
    function directoryCards(rows,items) {
      items.forEach(function(x){
        var type=x.kind==='actresses'?'card_pic_3':x.kind==='articles'?'movie_1_left_pic':'text_2';
        var card=row(text(x.title),catalogLink(x),type);
        card.desc=text(x.desc);
        if (x.image) card.pic_url=x.image;
        card.extra={pageTitle:card.title,lineVisible:false};
        rows.push(card);
      });
    }
    function catalog(url,name,page) {
      var rows=[], scope='dir.'+url, result;
      if (page>1 && /\/(?:actresses\/ranking|articles\/[a-f0-9]{24})$/i.test(url)) return render([]);
      try { result=provider.browse(host.fetch,url,page,scopeState(scope)); } catch(e) {}
      if (result && result.people && result.people.length) {
        rows.push(heading('相关演员',result.people.length+' 位'));
        directoryCards(rows,result.people);
        if (!result.items.length) return;
        rows.push(heading('影片',''));
      }
      if (!result || !result.ok) {
        display(rows,result);
        rows.push(row('清除筛选',lazy('filter',{scope:scope}),'text_center_1'));
        return render(rows);
      }
      if (result.article) {
        rows.push(heading('影评',name));
        result.article.forEach(function(p){
          for (var i=0;i<p.length;i+=900) rows.push(row(text(p.slice(i,i+900)),EMPTY,'long_text'));
        });
        if (!result.article.length) rows.push(row('暂无正文'));
      } else {
        var directory=result.items[0] && result.items[0].kind;
        if (page===1) {
          if (!directory || result.filters.length) toolbar(rows,scope,result,name);
          else rows.push(heading(name,result.pages?'共 '+result.pages+' 页':result.items.length+' 项'));
          if (/\/actresses\/[^/]+$/.test(url) && !/\/ranking$/.test(url)) {
            var followed=false;
            try { followed=library('follow').some(function(x){return x.url===url;}); } catch(e) {}
            rows.push(row(followed?'取消关注':'＋ 关注演员',lazy('follow',{item:{url:url,title:name},remove:followed}),'text_center_1'));
          }
        }
        if (directory) directoryCards(rows,result.items);
        else if (result.items.length || page===1) display(rows,result);
      }
      return render(rows);
    }
    function hub(rows,cats) {
      rows.push(heading('探索片库','按演员、题材或厂商选片'));
      var sections=[['演员排行','actresses/ranking'],['演员一览','actresses'],['类型索引','genres'],['发行商','makers'],['影评','articles']];
      sections.forEach(function(pair){
        var item={title:pair[0],url:provider.base+'/cn/'+pair[1]};
        rows.push(row(pair[0],catalogLink(item),'text_3'));
      });
      rows.push(row('新作上市',lazy('category',1),'text_3'));
      var follows=[];
      try { follows=library('follow'); } catch(e) { rows.push(row('关注列表读取失败')); }
      if (follows.length) {
        rows.push(heading('我的关注',follows.length+' 位'));
        follows.forEach(function(item){rows.push(row(text(item.title),catalogLink(item),'flex_button'));});
      }
      GROUPS.forEach(function(g,n){
        rows.push(heading(g.title,''));
        optionsFor(n,cats).forEach(function(c){
          rows.push(row(text(c.title),lazy('category',c.index),'flex_button'));
        });
      });
    }
    function jumpLink(limit) {
      return host.$.toString(function(max){
        var p=Number(input);
        if (!p || p<1 || p%1 || p>max) return 'toast://请输入 1 至 '+max+' 的页码';
        return $.require('hiker://page/ruleRepoCore?rule=MissAV').uiAction('page',p,'');
      },limit);
    }
    function shortcut(title,action,value) {
      return {title:title,js:host.$.toString(function(k,v){
        try { return $.require('hiker://page/ruleRepoCore?rule=MissAV').uiAction(k,v,''); }
        catch(e) { return 'toast://操作失败，请重试'; }
      },action,value)};
    }
    function cards(rows, items, rankFrom, homeResult) {
      var favorites={};
      try { library('saved').forEach(function(x){favorites[x.url]=true;}); } catch(e) {}
      items.forEach(function(item,i) {
        if (!item || typeof item.url !== 'string') return;
        var card = row(text(item.title),detailLink(item.url),['movie_2','movie_3','movie_1_left_pic'][indexValue(pref('layout','0'),3)]);
        card.pic_url = /^https:\/\/[^\s@#{};]+$/i.test(item.image || '') ? item.image : '';
        card.desc = (rankFrom ? 'No. '+(rankFrom+i)+'   ' : '')+text(item.desc);
        var saved=!!favorites[item.url];
        var actions=[shortcut('直接播放','play',item.url),
          shortcut(saved?'取消收藏':'加入收藏','save',{item:item,remove:saved})];
        if (homeResult && homeResult.pages>1) {
          actions.push(shortcut('回到首页','page',1));
          actions.push(shortcut('尾页 · '+homeResult.pages,'page',homeResult.pages));
        }
        if (saved) card.desc='★  '+card.desc;
        card.extra = {pageTitle:card.title,longClick:actions};
        rows.push(card);
      });
    }
    function render(rows) { host.setResult(rows); return rows; }
    function display(rows, result, rankFrom, homeResult) {
      if (!result || !result.ok) {
        rows.push(row('加载失败：' + text(result && result.message || '网络异常'),lazy('refresh')));
        rows.push(row('重新加载',lazy('refresh'),'text_center_1'));
      } else if (!result.items.length) rows.push(row('没有找到结果'));
      else cards(rows,result.items,rankFrom,homeResult);
    }
    function results(q,page) {
      var rows = [];
      try {
        var result=provider.search(host.fetch,q,Number(page));
        if (Number(page)===1 || !result.ok || result.items.length) display(rows,result);
      }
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
        var icons = ['discover','fresh','saved','recent'].map(function(name,i){return icon(name+(i===tab && !q?'_on_v2':'_v2'));});
        tabs.forEach(function(label,n){
          var button = row(!icons[n] && !q && n===tab ? '● '+label : label,lazy('tab',n),icons[n]?'icon_4_card':'text_4');
          button.extra={lineVisible:false};
          if (icons[n]) button.pic_url = icons[n];
          rows.push(button);
        });
        rows.push({title:'搜索',desc:'输入番号、片名或演员',url:searchLink(),col_type:'input',extra:{defaultValue:q}});
        if (tab===1 && !q) hub(rows,cats);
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
      if (tab===1 && !q) return render(rows);
      var result, items, local = !q && tab >= 2;
      try {
        if (local) {
          items = library(tab===2?'saved':'recent');
          if (first && tab===3 && items.length) rows.push(row('本次浏览  ·  清空记录',lazy('clear'),'text_center_1'));
          result = {ok:true,items:items.slice((page-1)*20,page*20)};
        } else if (q) result = provider.search(host.fetch,q,page,scopeState('home'));
        else result = provider.list(host.fetch,options[sub].index,page,scopeState('home'));
      } catch(e) { result = {ok:false,message:local?'本地记录读取失败':'网络异常'}; }
      if (first && !result.ok && Object.keys(scopeState('home')).length) rows.push(row('清除筛选',lazy('filter',{scope:'home'}),'text_center_1'));
      if (first && result.ok) {
        toolbar(rows,'home',result,q?'搜索结果':local?tabs[tab]+'  ·  '+items.length:options[sub].title);
        if (get('MissAV.open.home','')==='1' && result.pages>1)
          rows.push({title:'跳转',desc:'输入页码  1 – '+result.pages,col_type:'input',url:jumpLink(result.pages)});
      }
      if (local && result.ok && !result.items.length && page===1) {
        rows.push(row(tab===2?'暂无收藏，打开详情即可收藏':'本次还没有浏览记录',lazy('tab',0)));
      } else if (!first && result.ok && !result.items.length) return render([]);
      else display(rows,result,tab===0 && !q && group===0 && sub<3 && page===1 ? 1 : 0,result);
      if (first && page > 1) rows.push(row('上一页',lazy('page',page-1),'scroll_button'));
      if (first) rows.push(row('第'+page+'页',EMPTY,'scroll_button'));
      if (first && result.ok && page<(result.pages||10000) && (!local || items.length>page*20) && result.items.length)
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
      var links = [], preferred=pref('quality','自动'), selected=0;
      sources.forEach(function(source){
        var target = provider.playback(source.url,d.url);
        if (target && source.label===preferred) selected=links.length;
        if (target) links.push(row(source.label || '播放',lazy('stream',{url:source.url,ref:d.url}), 'scroll_button'));
      });
      if (d.image && /^https:\/\/[^\s@#{};]+$/i.test(d.image)) {
        rows.push({pic_url:d.image,url:links.length?links[selected].url:EMPTY,col_type:'pic_1_full'});
      }
      if (links.length) {
        var play=row('‘‘’’<b><font color="#E74776">▶  立即播放  ·  '+links[selected].title+'</font></b>',links[selected].url,'text_center_1');
        play.extra={lineVisible:false};
        rows.push(play);
        if (links.length>1) {
          rows=rows.concat(links);
          rows.push(row('播放器选线',lazy('lines',{ref:d.url,sources:sources}),'scroll_button'));
          rows.push(row('首选 · '+preferred,lazy('quality',links.map(function(x){return x.title;})),'scroll_button'));
        }
      } else rows.push(row('播放不可用：'+text(player && player.message || '未找到播放地址')));
      rows.push(row(saved?'取消收藏':'收藏',lazy('save',{item:item,remove:saved}),'text_2'));
      rows.push(row('重新解析',lazy('refresh'),'text_2'));
      var facts = [];
      Object.keys(d.metadata || {}).forEach(function(k){facts.push(text(k)+' : '+text(d.metadata[k]));});
      if (facts.length) rows.push(row(facts.join('   ·   '),EMPTY,'long_text'));
      var byLabel={}, matched=[];
      (d.links||[]).forEach(function(x){
        (byLabel[x.label] || (byLabel[x.label]=[])).push(x);
        if (x.kind==='actresses') matched.push(x.title);
      });
      Object.keys(byLabel).forEach(function(label){
        rows.push(heading(label,'查看作品  ›'));
        byLabel[label].forEach(function(x){rows.push(row(text(x.title),catalogLink(x),'flex_button'));});
      });
      (d.actors || []).forEach(function(name){
        if (matched.indexOf(name)>=0) return;
        rows.push(row(text(name),host.$('hiker://empty?actor=1&p=fypage').rule(function(q){
          $.require('hiker://page/ruleRepoCore?rule=MissAV').results(q,MY_PAGE);
        },name),'scroll_button'));
      });
      if (d.description && d.description!==d.title) {
        var expanded=get('MissAV.desc', '')===d.url;
        var toggle=lazy('desc',expanded?'':d.url);
        rows.push(heading('剧情简介',d.description.length>100?(expanded?'收起  −':'展开  ＋'):'',toggle));
        var copy=!expanded && d.description.length>100 ? d.description.slice(0,100)+'…' : d.description;
        for (var i=0;i<copy.length;i+=900) rows.push(row(text(copy.slice(i,i+900)),toggle,'long_text'));
      }
      if (d.related && d.related.length) {
        rows.push({col_type:'line'});
        rows.push(heading('相关推荐',d.related.length+' 部'));
        cards(rows,d.related);
      }
      return render(rows);
    }
    function action(kind, payload, inputValue) {
      if (kind==='desc') {
        host.putMyVar('MissAV.desc',payload);
        host.refreshPage(false);
        return EMPTY;
      }
      if (kind==='quality') {
        var current=pref('quality','自动');
        var next=payload[(payload.indexOf(current)+1)%payload.length];
        action('pref',{key:'quality',value:next});
        return 'toast://优先播放 '+next+'，无此画质时自动回退';
      }
      if (kind==='lines') {
        var pack={names:[],urls:[],headers:[]};
        payload.sources.forEach(function(x){
          if (!provider.playback(x.url,payload.ref)) return;
          pack.names.push(text(x.label));
          pack.urls.push(x.url);
          pack.headers.push({Referer:payload.ref});
        });
        return pack.urls.length ? JSON.stringify(pack) : 'toast://暂无可用线路';
      }
      if (kind==='expand') {
        var openKey='MissAV.open.'+payload;
        host.putMyVar(openKey,get(openKey,'')==='1'?'0':'1');
        if (payload==='home') host.putMyVar('MissAV.ui.page','1');
        host.refreshPage(false);
        return EMPTY;
      }
      if (kind==='pref') {
        if (['layout','quality'].indexOf(payload.key)<0) return 'toast://无效设置';
        if (host.write && host.read) host.write('MissAV.pref.'+payload.key,payload.value);
        else host.putMyVar('MissAV.pref.'+payload.key,payload.value);
        host.refreshPage(false);
        return EMPTY;
      }
      if (kind==='filter') {
        var state=payload.key ? scopeState(payload.scope) : {};
        if (payload.key) {
          if (payload.value) state[payload.key]=payload.value;
          else delete state[payload.key];
        }
        host.putMyVar('MissAV.filter.'+payload.scope,JSON.stringify(state));
        if (payload.scope==='home') host.putMyVar('MissAV.ui.page','1');
        host.refreshPage(true);
        return EMPTY;
      }
      if (kind==='follow') {
        try {
          if (!change('follow',payload.item,payload.remove)) return 'toast://关注已满';
          host.refreshPage(false);
          return payload.remove?'toast://已取消关注':'toast://已关注，片库中可查看';
        } catch(e) { return 'toast://关注保存失败'; }
      }
      if (kind==='category') {
        var cats=provider.categories();
        for (var g=0;g<GROUPS.length;g++) {
          var opts=optionsFor(g,cats);
          for (var j=0;j<opts.length;j++) if (opts[j].index===payload) {
            host.putMyVar('MissAV.ui.tab','0');
            host.putMyVar('MissAV.ui.group',String(g));
            return action('sub',j);
          }
        }
        return 'toast://分类不存在';
      }
      if (['tab','group','sub','search'].indexOf(kind)>=0) {
        host.clearMyVar('MissAV.filter.home');
        host.clearMyVar('MissAV.open.home');
      }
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
        host.clearMyVar('MissAV.filter.home');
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
        try {
          var d=provider.detail(host.fetch,payload);
          if (d && d.ok && d.player && d.player.ok) {
            var selected=d.player.url, quality=pref('quality','自动');
            (d.player.sources || []).forEach(function(x){if (x.label===quality) selected=x.url;});
            return provider.playback(selected,d.url) || 'toast://播放不可用';
          }
        } catch(e) {}
        return 'toast://播放不可用';
      }
      return 'toast://未支持的操作';
    }
    return {home:home,catalog:catalog,results:results,detail:detail,action:action};
  }
  return {createUI:createUI};
}());
if (typeof module !== 'undefined' && module.exports) module.exports = MissAVUI;

;return typeof MissAVUI!=="undefined"?MissAVUI:module.exports;})();
function publicFetch(url){if(typeof url!=="string"||!/^https:\/\/www\.missav9\.net(?:\/|$)/.test(url)||/[\\\s]/.test(url))throw new Error("只允许固定站点 HTTPS URL");var raw=fetch(url,{withStatusCode:true,redirect:false,headers:{}}),r=JSON.parse(String(raw));if(!r||typeof r.statusCode!=="number"||r.statusCode%1!==0||r.statusCode<100||r.statusCode>599||typeof r.body!=="string"||!r.headers||typeof r.headers!=="object")throw new Error("请求结果格式无效");return {status:r.statusCode,body:r.statusCode>=200&&r.statusCode<300?r.body:"",url:url};}
function makeUI(){var host={icons:iconData,read:typeof getItem==="function"?getItem:null,write:typeof setItem==="function"?setItem:null,$:$,getMyVar:getMyVar,putMyVar:putMyVar,clearMyVar:clearMyVar,refreshPage:refreshPage,setResult:setResult,fetch:publicFetch};return ui.createUI(core,host);}
function currentPage(){var fallback=typeof MY_PAGE!=="undefined"?MY_PAGE:1;var n=Number(getMyVar("MissAV.ui.page","1"));if(Number(fallback)>1)return (n||1)+Number(fallback)-1;return isFinite(n)&&n>=1?Math.floor(n):1;}
var app={catalog:function(url,name,page){return makeUI().catalog(url,name,page);},results:function(q,p){return makeUI().results(q,p);},home:function(){return makeUI().home(currentPage());},search:function(){var q=typeof MY_KEYWORD!=="undefined"&&MY_KEYWORD||typeof getParam==="function"&&getParam("kw");return q?makeUI().results(String(q),typeof MY_PAGE==="undefined"?1:MY_PAGE):makeUI().home(currentPage());},detail:function(url){return makeUI().detail(url);},uiDetail:function(url){return makeUI().detail(url);},uiAction:function(kind,payload,input){return makeUI().action(kind,payload,input);}};
if(typeof $!=="undefined")$.exports=app;return app;
})()