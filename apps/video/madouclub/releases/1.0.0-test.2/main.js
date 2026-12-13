// Madou Club · local-first ES5. All navigation is generated here, never taken from remote script.
(function(){
  var base='https://madou.club', empty='hiker://empty', accent='#BF4358', ink='#393049';
  var icons={"catalog":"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","rank":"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","fav":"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","later":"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","history":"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"}, pages=(function(){
// Pure native row builders. Bind trusted navigation/actions separately from remote data.
var HikerPages = (function () {
  'use strict';
  var EMPTY = 'hiker://empty';
  var layouts = {
    home:'text_2', film:'movie_2', comic:'movie_3', search:'movie_1', filter:'movie_2',
    ranking:'movie_1', favorites:'movie_2', history:'movie_1', settings:'text_1',
    repository:'text_1', sources:'text_1'
  };

  function plain(value) {
    return String(value == null ? '' : value).replace(/[\x00-\x1f]/g,' ')
      .replace(/</g,'＜').replace(/>/g,'＞').replace(/&/g,'＆');
  }

  function route(path, params, paged) {
    if (!/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(path)) throw Error('invalid page');
    var parts = ['rule='];
    Object.keys(params || {}).sort().forEach(function (key) {
      if (!/^[a-zA-Z][a-zA-Z0-9_]*$/.test(key) || /^(rule|p)$/i.test(key)) throw Error('reserved key');
      var value = params[key];
      if (typeof value !== 'string' && typeof value !== 'number') throw Error('invalid parameter');
      // Avoid substituting a literal fypage in business data.
      parts.push(key + '=' + encodeURIComponent(String(value)).replace(/fypage/g,'%66ypage'));
    });
    if (paged) parts.push('p=fypage');
    return 'hiker://page/' + path + '?' + parts.join('&');
  }

  function row(type, title, action) {
    return {col_type:type, title:plain(title), url:action || EMPTY};
  }
  function heading(title) {
    return {col_type:'rich_text',title:'<b>' + plain(title) + '</b>',
      extra:{textSize:16,lineSpacing:2},url:EMPTY};
  }
  function state(status, retry) {
    if (status === 'loading') return [row('text_center_1','加载中…')];
    if (status === 'empty') return [row('text_center_1','暂无内容')];
    if (status !== 'error') throw Error('unknown state');
    var rows = [row('long_text','暂时无法加载，请检查网络或数据源。')];
    if (retry) rows.push(row('text_center_1','重新加载',retry));
    return rows;
  }

  // The caller owns stable page instance IDs and the mapping to trusted actions.
  function filterRow(filters, selected, select) {
    var rows = filters.map(function (f) {
      return row('scroll_button',(f.id === selected ? '● ' : '') + f.title,select(f.id));
    });
    if (rows.length) rows.push({col_type:'line_blank'});
    return rows;
  }
  function list(kind, model, actions) {
    if (!Object.prototype.hasOwnProperty.call(layouts,kind)) throw Error('unknown layout');
    var page = Number(model.page);
    if (!(page > 0 && page <= 10000 && page % 1 === 0)) throw Error('invalid page');
    var rows = [], offset = model.offset || 0;
    if (page === 1) {
      if (model.heading) rows.push(heading(model.heading));
      if (kind === 'search') {
        if (!actions.submit) throw Error('missing submit');
        rows.push({col_type:'input',title:'搜索',desc:plain(model.hint || '输入关键词'),
          url:actions.submit,extra:{defaultValue:String(model.keyword || '')}});
      }
      if (kind === 'filter') {
        rows = rows.concat(filterRow(model.filters || [],model.selected,actions.select));
      }
    }
    if (model.status === 'error' || model.status === 'loading') return rows.concat(state(model.status,actions.retry));
    if (!Array.isArray(model.items)) throw Error('items required');
    if (model.status === 'stale') rows.push(row('text_1',actions.retry ? '离线缓存 · 点此重试' : '离线缓存',actions.retry));
    if (!model.items.length) return page === 1 ? rows.concat(state('empty')) : [];
    model.items.forEach(function (item,i) {
      var prefix = kind === 'ranking' ? (offset+i+1) + '  ' : '';
      if (kind === 'sources' && item.id === model.selected) prefix = '● ';
      var pic = actions.picture && actions.picture(item.id);
      var type = layouts[kind];
      if (!pic && /^movie_/.test(type)) type = 'text_1';
      var card = row(type,prefix+item.title,actions.open(item.id));
      if (item.desc) card.desc = plain(item.desc);
      if (pic && /^movie_/.test(type)) card.pic_url = pic;
      if (model.instance) card.extra = {id:elementId(model.instance,item.id)};
      rows.push(card);
    });
    return rows;
  }
  // Ordered display facts only. Keep source keys and click targets out of presentation.
  function mediaGrid(model, actions) {
    var columns = model.columns;
    if (columns !== 2 && columns !== 3) throw Error('invalid columns');
    var copy = {}, limit = columns === 3 ? 1 : 2;
    Object.keys(model).forEach(function (key) { copy[key] = model[key]; });
    if (Array.isArray(model.items)) copy.items = model.items.map(function (item) {
      var facts = [];
      (item.facts || []).forEach(function (value) {
        var fact = typeof value === 'string' ? value.trim() : '';
        if (fact && facts.length < limit && facts.indexOf(fact) < 0) facts.push(fact);
      });
      return {id:item.id, title:item.title, desc:facts.join(' · ')};
    });
    return list(columns === 3 ? 'comic' : 'film', copy, actions);
  }
  function elementId(instance,id) {
    if (typeof instance !== 'string' || typeof id !== 'string' || !/^[\w-]+$/.test(instance) || !/^[\w-]+$/.test(id)) throw Error('invalid row id');
    return 'tk.'+instance+'.'+id;
  }
  function patch(host,instance,id,title) {
    host.updateItem(elementId(instance,id),{title:plain(title)});
  }
  function detail(kind, item, actions) {
    if (['film','comic','novel'].indexOf(kind) < 0) throw Error('unknown detail');
    var rows = [], cover = actions.picture && actions.picture(item.id);
    if (kind === 'film' && cover) rows.push({col_type:'pic_1_full',pic_url:cover,url:actions.primary});
    var title = row(kind !== 'film' && cover ? 'movie_1_vertical_pic' : 'long_text',item.title);
    if (title.col_type === 'movie_1_vertical_pic') title.pic_url = cover;
    rows.push(title);
    if (item.meta) rows.push(row('text_1',item.meta));
    if (!actions.primary) throw Error('missing primary action');
    rows.push(row('text_center_1',kind === 'film' ? '立即播放' : '开始阅读',actions.primary));
    if (item.summary) rows.push(row('long_text',item.summary));
    if (item.parts && item.parts.length) {
      rows.push(heading(kind === 'film' ? '选集' : '章节'));
      item.parts.forEach(function (part) {
        rows.push(row(kind === 'film' ? 'text_3' : 'text_1',part.title,actions.open(part.id)));
      });
    }
    return rows;
  }
  return {list:list, filterRow:filterRow, mediaGrid:mediaGrid, detail:detail, route:route, patch:patch, state:state};
}());

return HikerPages;})(), banner=(function(){
  function key(s){
    var n=0;
    for(var i=0;i<s.length;i++)n=(31*n+s.charCodeAt(i))>>>0;
    return String(n);
  }
  function esc(t){return String(t||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function slider(){
    var panels=document.querySelectorAll('article'),buttons=document.querySelectorAll('button'),n=panels.length;
    var cur=0,x=0,y=0,moved=false,hold=0;
    function go(i,manual){
      cur=(i+n)%n;
      for(var j=0;j<n;j++)panels[j].className=buttons[j].className=j===cur?'on':'';
      if(manual)hold=Date.now()+6500;
    }
    function bind(i){
      buttons[i].onclick=function(){go(i,true);};
      panels[i].onclick=function(){
        if(moved || cur!==i){moved=false;return;}
        var u='hiker://page/work?rule=麻豆社&pick='+panels[i].getAttribute('data-id');
        var b=window.fy_bridge_app || window.fba;
        try{if(b && b.open){b.open(JSON.stringify({rule:'麻豆社',title:'作品详情',url:u,group:'',col_type:'',findRule:'',preRule:'',extra:{}}));return;}}catch(ignore){}
        location.href=u;
      };
    }
    document.addEventListener('touchstart',function(e){x=e.touches[0].clientX;y=e.touches[0].clientY;moved=false;});
    document.addEventListener('touchend',function(e){
      var dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
      moved=Math.abs(dx)>15 || Math.abs(dy)>15;
      if(Math.abs(dx)>30 && Math.abs(dx)>Math.abs(dy))go(cur+(dx<0?1:-1),true);
    });
    for(var i=0;i<n;i++)bind(i);
    go(0,false);
    if(n>1)setInterval(function(){if(!document.hidden && Date.now()>hold)go(cur+1,false);},4600);
  }
  var style='*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}body{color:#fff;background:transparent;overflow:hidden;font:13px system-ui,sans-serif}'+
    'main{position:relative;overflow:hidden;height:222px;border-radius:20px;background:linear-gradient(110deg,#241e34,#693947 75%,#e99873)}'+
    'article{position:absolute;inset:0;opacity:0;pointer-events:none;transition:opacity .55s}article.on{opacity:1;pointer-events:auto}'+
    'img{width:76%;height:100%;position:absolute;right:0;object-fit:cover}article:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#211a2ffb 2%,#261c32ea 24%,#39213892 54%,transparent 92%),linear-gradient(0deg,#1a142de6,transparent 64%)}'+
    'header,section,footer{position:absolute;z-index:1;left:18px}header{top:17px;display:flex;gap:7px;align-items:center;font-weight:750;font-size:18px;letter-spacing:2px}'+
    'header:before{content:"";border-left:4px solid #ff9a86;height:16px;border-radius:3px;box-shadow:6px 0 #cf5168;margin-right:6px;transform:skew(-16deg)}'+
    'section{bottom:43px;width:76%}small{font-size:11px;color:#ffc5ac;font-weight:600;letter-spacing:1px}b{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere;font-size:21px;line-height:28px;margin:6px 0 7px;text-shadow:0 1px 8px #28142650}'+
    'span{font-size:11px;color:#f7e3df}em{font-style:normal;position:absolute;right:15px;bottom:15px;z-index:1;color:#281c31;background:#fff0e8;border-radius:20px;font-size:12px;padding:8px 14px;font-weight:650}'+
    'footer{bottom:8px;left:14px;display:flex}button{padding:12px 4px;border:none;background:none}button:after{content:"";display:block;width:5px;height:5px;background:#ffffff70;border-radius:8px}button.on:after{background:#ffae93;width:22px}';
  function render(items){
    var slides='',dots='';
    items.forEach(function(x,i){
      var label=x.category || (x.hot?'人气推荐':'本期精选');
      slides+='<article class="'+(i?'':'on')+'" data-id="'+key(x.path)+'"><img referrerpolicy="no-referrer" src="'+esc(x.pic)+'"><section><small>'+esc(label)+'　/　0'+(i+1)+'</small><b>'+esc(x.title)+'</b><span>'+esc([x.views?x.views+' 次浏览':'',x.likes?x.likes+' 人喜欢':''].filter(Boolean).join('　·　'))+'</span></section><em>查看详情 ›</em></article>';
      dots+='<button aria-label="第'+(i+1)+'项"></button>';
    });
    var doc='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+style+'</style><main><header>麻豆社</header>'+slides+'<footer>'+dots+'</footer></main><script>('+slider.toString()+')();</script>';
    return {col_type:'x5_webview_single',url:'data:text/html;charset=utf-8,'+encodeURIComponent(doc),desc:'222&&list',extra:{showProgress:false,imgLongClick:false}};
  }
  render.key=key;
  return render;
})();
  function trim(s){return String(s==null?'':s).trim();}
  function plain(s){
    return trim(s).replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ')
      .replace(/&quot;/g,'"').replace(/&#(?:x([a-f\d]+)|(\d+));/gi,function(_,h,n){
        var v=h?parseInt(h,16):Number(n);
        return v>31 && v<65536 && !(v>=55296 && v<=57343)?String.fromCharCode(v):' ';
      }).replace(/[<>]|‘‘’’|[\u200b-\u200f]/g,'').replace(/\s+/g,' ').trim().slice(0,200);
  }
  function attr(t,name){
    var m=String(t).match(new RegExp('\\s'+name+'\\s*=\\s*(?:"([^"]*)"|\\x27([^\\x27]*)\\x27|([^\\s>]+))','i'));
    return m?trim(m[1]||m[2]||m[3]).replace(/&amp;/g,'&'):'';
  }
  function cleanPath(path){
    var s=trim(path).replace(/^https?:\/\/madou\.club(?=\/)/i,'').replace(/^\/\/madou\.club(?=\/)/i,'');
    if(!/^\/(?!\/)/.test(s) || /[\x00-\x20\\"'<>@#;{}]|\/\.\.?\/|%(?:00|0a|0d|5c)/i.test(s))return '';
    return s;
  }
  function work(p){p=cleanPath(p);return /^\/[^/?]+\.html$/i.test(p)?p:'';}
  function channel(p){p=cleanPath(p).replace(/\/$/,'');return /^\/(?:tag|category)\/[^/?]+$/.test(p)?p:'';}
  function cover(s){
    var path=cleanPath(s);
    return /^\/covers\/[^?]+\.(?:webp|jpeg|jpg|png)$/i.test(path)?base+path:'';
  }
  function imageOf(html){
    var img=html.match(/<img\b[^>]*>/i);
    return img?(cover(attr(img[0],'data-src')) || cover(attr(img[0],'src'))):'';
  }
  function part(s,re){var m=re.exec(s);return m?plain(m[1]):'';}
  function taxonomy(s,kind){
    var links=[],seen={},re=/<a\b([^>]*)>([\s\S]*?)<\/a>/ig,m;
    while((m=re.exec(s))){
      var path=channel(attr(' '+m[1],'href')),name=plain(m[2]);
      if(path.indexOf('/'+kind+'/')!==0 || !name || seen[path])continue;
      seen[path]=true;links.push({path:path,title:name});
    }
    return links;
  }
  function cards(s,related){
    var re=related?/<li\b[^>]*>([\s\S]*?)<\/li>/gi:/<article\b[^>]*>([\s\S]*?)<\/article>/gi;
    var list=[],seen={},m;
    while((m=re.exec(s))){
      var block=m[1],a=block.match(/<a\b[^>]*>/i),path=a && work(attr(a[0],'href'));
      var title=part(block,related?/<a\b[^>]*>([\s\S]*?)<\/a>/i:/<h2\b[^>]*>([\s\S]*?)<\/h2>/i);
      if(!title || !path || seen[path])continue;
      seen[path]=1;
      var category=taxonomy(block,'category')[0];
      list.push({path:path,title:title,pic:imageOf(block),category:category?category.title:'',
        likes:part(block,/class=["']post-like["'][^>]*>[\s\S]*?<span>([\s\S]*?)<\/span>/i),
        views:part(block,/class=["']post-view["'][^>]*>[^()]*\(([^)]+)\)/i),hot:/<time class=["']hot/.test(block)});
    }
    return list;
  }
  function listing(html){
    var s=String(html || '').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,'');
    return {items:cards(s,false),categories:taxonomy(s,'category'),tags:taxonomy(s,'tag'),
      next:/class=["']next-page["'][^>]*>\s*<a\b/i.test(s),empty:/excerpts-none/.test(s)};
  }
  var dash='https://dash.madou.club';
  function playerFrame(article){
    var frames=article.match(/<iframe\b[^>]*>/ig)||[];
    for(var i=0;i<frames.length;i++){
      var src=attr(frames[i],'src').replace(/^\/\//,'https://');
      if(/^https:\/\/dash\.madou\.club\/share\/[\w-]+\/?$/.test(src))return src;
    }
    return '';
  }
  function media(html){
    // Only the player's declared HLS path and temporary query value. Never evaluate page scripts.
    var path=/\b(?:var|let|const)\s+m3u8\s*=\s*['"](\/videos\/[\w-]+\/index\.m3u8)['"]/.exec(html);
    var token=/\b(?:var|let|const)\s+token\s*=\s*['"]([a-zA-Z0-9_.~=-]*)['"]/.exec(html);
    if(!path || !token)return '';
    return dash+path[1]+(token[1]?'?token='+encodeURIComponent(token[1]):'')+'#isVideo=true#';
  }
  function play(path){
    var pageUrl=base+path;
    if(getItem('mc.web','0')==='1')return pageUrl;
    try{
      var frame=detailData(get(pageUrl),path).player;
      if(!frame)return pageUrl;
      return media(get(frame,pageUrl)) || frame;
    }catch(ignore){return pageUrl;}
  }
  function detailData(s,path){
    var tags=(s.match(/class=["']article-tags["'][^>]*>([\s\S]*?)<\/div>/i)||[])[1]||'';
    var related=(s.match(/class=["']postitems["'][^>]*>([\s\S]*?)<\/ul>/i)||[])[1]||'';
    var article=(s.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i)||[])[1]||'';
    var meta=(s.match(/class=["']article-meta["'][^>]*>([\s\S]*?)<\/div>/i)||[])[1]||'';
    return {title:part(s,/<h1\b[^>]*>([\s\S]*?)<\/h1>/i),tags:taxonomy(tags,'tag'),
      categories:taxonomy(meta,'category'),views:part(meta,/item-4[^>]*>[^()]*\(([^)]+)\)/),
      player:playerFrame(article),
      related:cards(related,true).filter(function(x){return x.path!==path;})};
  }
  function target(s,pg){
    var p=s.path || '/';
    if(!/^(\/|\/week|\/month|\/likes|\/tags)$/.test(p) && !channel(p))throw Error('未知栏目');
    var suffix=pg>1?'/page/'+pg:'';
    return base+(p==='/'?(suffix || '/'):p+suffix)+(s.q?'?s='+encodeURIComponent(s.q):'');
  }
  function get(url,referer){
    if(url.indexOf(base+'/')!==0 && url.indexOf(dash+'/share/')!==0)throw Error('站点不匹配');
    var raw=String(fetch(url,{timeout:11000,withStatusCode:true,headers:{'User-Agent':'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/121.0.0.0 Mobile Safari/537.36','Referer':referer||base+'/'}})||'').trim();
    if(raw.charAt(0)==='{'){
      var response=JSON.parse(raw);
      if(Number(response.statusCode || 200)!==200)throw Error('HTTP '+Number(response.statusCode));
      raw=String(response.body||'');
    }
    if(!raw || raw.length>3000000 || /cf-chl-|just a moment|challenge-platform/i.test(raw))throw Error('未取得页面');
    return raw;
  }
  function load(k){
    try{var a=JSON.parse(getItem('mc1.'+k,'[]'));return Array.isArray(a)?a:[];}catch(e){return [];}
  }
  function save(k,a){setItem('mc1.'+k,JSON.stringify(a));}
  function merge(a,b,limit){
    var out=[],seen={};
    a.concat(b).forEach(function(x){
      if(!x || !work(x.path) || !x.title || seen[x.path] || (limit && out.length>=limit))return;
      seen[x.path]=1;out.push(x);
    });
    return out;
  }
  function page(){return Math.min(10000,Math.max(1,parseInt(typeof MY_PAGE==='undefined'?1:MY_PAGE,10)||1));}
  function lazy(k,obj){
    return $(empty+'#noLoading#').lazyRule(function(key,payload){
      return $.require('ruleRepoCore').act(key,JSON.parse(payload));
    },k,JSON.stringify(obj || {}));
  }
  function link(s){
    var paged=s.kind==='feed'||s.kind==='local';
    return $(empty+'?mc='+encodeURIComponent(s.kind+'_'+(s.path||s.q||s.key||'')).replace(/fypage/g,'%66ypage')+(paged?'&p=fypage':'')).rule(function(json){
      $.require('ruleRepoCore').open(JSON.parse(json));
    },JSON.stringify(s));
  }
  function feedLink(t,path){return link({kind:'feed',title:t,path:path});}
  function itemLink(x){return link({kind:'detail',path:x.path,item:x});}
  function has(k,x){return load(k).some(function(o){return o.path===x.path;});}
  function act(k,x){
    if(k==='fav'||k==='later'){
      if(!work(x.path))return 'toast://作品地址无效';
      var exists=has(k,x),a=load(k).filter(function(y){return y.path!==x.path;});
      if(!exists)a.unshift(x);
      save(k,a);
    }else if(k==='clear'){
      if(getMyVar('mc.clear','')!=='1'){
        putMyVar('mc.clear','1');refreshPage(false);return 'toast://再次点击确认清空历史';
      }
      save('history',[]);clearMyVar('mc.clear');
    }else if(k==='layout')setItem('mc.cols',cols()===2?'3':'2');
    else if(k==='hero'||k==='record'||k==='web'){
      var key='mc.'+k;setItem(key,getItem(key,k==='web'?'0':'1')==='1'?'0':'1');
    }else if(k==='index'){
      save('index',[]);save('recent',[]);save('featured',[]);
    }else if(k==='retry'){}
    else if(k==='play' && work(x.path))return play(work(x.path));
    else return empty;
    refreshPage(k==='retry');return empty;
  }
  function cols(){return getItem('mc.cols','2')==='3'?3:2;}
  function line(d){d.push({col_type:'line_blank'});}
  function heading(d,title,url){
    d.push({title:'‘‘’’<font color="'+accent+'">▍</font><b>'+plain(title)+'</b>',col_type:url?'text_icon':'text_1',
      pic_url:url?'hiker://images/icon_right5':'',url:url||empty});
  }
  function pill(d,title,url,color){
    d.push({title:color?'‘‘’’<b><font color="#FFFFFF">'+plain(title)+'</font></b>':plain(title),
      url:url,col_type:'scroll_button',extra:color?{backgroundColor:color,lineVisible:false}:{lineVisible:false}});
  }
  function searchRow(d){
    d.push({title:'搜索',desc:'输入片名、番号或关键词',col_type:'input',extra:{titleVisible:true},
      url:$.toString(function(){
        var q=String(input || '').trim().slice(0,64);
        if(!q)return 'toast://请输入关键词';
        return $.require('ruleRepoCore').query(q);
      })});
  }
  function query(q){return link({kind:'feed',q:q,title:'搜索 · '+q});}
  function grid(d,a,rank,offset){
    a.forEach(function(x,i){
      var desc=[x.category,x.views?x.views+' 次浏览':'',x.likes?'♡ '+x.likes:''].filter(Boolean).join('  ·  ');
      d.push({title:(rank?String(offset+i+1)+'  ·  ':'')+plain(x.title),desc:plain(desc),
        img:cover(x.pic),pic_url:cover(x.pic),col_type:'movie_'+cols(),url:itemLink(x),extra:{lineVisible:false}});
    });
  }
  function icon(k){
    try{
      var path=String(getPath('hiker://files/tiankong/麻豆社/icons/'+k+'-10002.png')).replace(/^file:\/\//,'');
      if(path.charAt(0)!=='/')return '';
      var file=new Packages.java.io.File(path),bytes=Packages.android.util.Base64.decode(icons[k],0);
      if(!file.exists() || Number(file.length())!==bytes.length){
        file.getParentFile().mkdirs();
        var stream=new Packages.java.io.FileOutputStream(file);
        try{stream.write(bytes);}finally{stream.close();}
      }
      return 'file://'+path;
    }catch(ignore){return '';}
  }
  function menu(d){
    var keys=['catalog','rank','fav','later','history'],pictures=keys.map(icon);
    ['分类','榜单','收藏','稍后看','历史'].forEach(function(t,i){
      var u=i===0?link({kind:'catalog',title:'分类与标签'}):i===1?feedLink('点赞榜','/likes'):link({kind:'local',key:keys[i],title:t});
      if(pictures.indexOf('')>=0)pill(d,t,u,i===0?accent:'');
      else d.push({title:t,pic_url:pictures[i],img:pictures[i],url:u,col_type:'icon_5'});
    });
    line(d);
    pill(d,'全部标签',link({kind:'tags',title:'热门标签'}),ink);
    load('cats').slice(0,3).forEach(function(x){pill(d,x.title,feedLink(x.title,x.path));});
    pill(d,'设置',link({kind:'settings',title:'显示与隐私'}));
    line(d);
  }
  function lookup(q){
    var needle=trim(q).toLowerCase().replace(/[\s-]/g,'');
    if(!needle)return [];
    return merge(load('fav').concat(load('later'),load('history'),load('index')).filter(function(x){
      return [x.title,x.category,x.labels].join(' ').toLowerCase().replace(/[\s-]/g,'').indexOf(needle)>=0;
    }),[]);
  }
  function errorRows(d,url){
    pages.state('error',lazy('retry')).forEach(function(x){d.push(x);});
    if(url)d.push({title:'打开原网页',url:url,col_type:'text_icon'});
  }
  function feed(d,s,pg){
    var home=s.kind==='home',first=pg===1,url=target(s,pg);
    var key='mc.end.'+encodeURIComponent((s.path||'/')+'|'+(s.q||''));
    if(first)clearMyVar(key);
    else if(Number(getMyVar(key,'10000'))<pg)return;
    var data,failed=false;
    try{data=listing(get(url));failed=!data.items.length && !data.empty;}
    catch(e){failed=true;data={items:[],categories:[]};}
    if(data.categories.length>=4)save('cats',data.categories);
    if(first && home){
      if(data.items.length && getItem('mc.hero','1')==='1'){
        var picks=data.items.filter(function(x){return x.pic;}).slice(0,5);
        if(picks.length){
          save('featured',picks);
          d.push(banner(picks));
        }
      }
      searchRow(d);menu(d);
    }
    if(first && s.path==='/likes'){
      pill(d,'点赞榜',empty,accent);pill(d,'本周热门',feedLink('本周热门','/week'));pill(d,'本月热门',feedLink('本月热门','/month'));line(d);
    }
    if(!data.items.length){
      putMyVar(key,String(pg));
      if(!first){if(failed)errorRows(d,url);return;}
      if(s.q){
        var local=lookup(s.q);
        heading(d,failed?'站内搜索暂不可用 · 本地匹配 '+local.length:'站内未找到 · 本地匹配 '+local.length);
        pill(d,'网页搜索',url,accent);pill(d,'重新搜索',lazy('retry'));line(d);
        grid(d,local,false,0);
        if(!local.length)d.push({title:'试试其他关键词，或浏览分类与标签',col_type:'text_1',url:link({kind:'catalog',title:'分类与标签'})});
      }else if(failed){
        errorRows(d,url);
        if(home && load('recent').length){heading(d,'上次加载的首页');grid(d,load('recent'),false,0);}
      }else{
        d.push({title:'本站本期暂无内容',col_type:'text_1',url:empty});
        if(s.path==='/week'||s.path==='/month')pill(d,'浏览点赞榜',feedLink('点赞榜','/likes'),accent);
      }
      return;
    }
    if(!data.next)putMyVar(key,String(pg));
    if(home && first)save('recent',data.items);
    var previous=load('index'),labels={};
    previous.forEach(function(x){if(x.labels)labels[x.path]=x.labels;});
    data.items.forEach(function(x){if(labels[x.path])x.labels=labels[x.path];});
    save('index',merge(data.items,previous,240));
    if(first && home)heading(d,'今日片库',link({kind:'catalog',title:'全部分类'}));
    if(first && s.q)heading(d,'站内搜索结果');
    var rank=s.path==='/likes'||s.path==='/week'||s.path==='/month';
    grid(d,data.items,rank,(pg-1)*20);
  }
  function directory(d,onlyTags){
    var list=load('cats'),cloud=load('cloud');
    if(!list.length || onlyTags || !cloud.length){
      try{
        var data=listing(get(base+'/tags'));
        if(data.tags.length){cloud=data.tags;save('cloud',cloud);}
        if(data.categories.length){list=data.categories;save('cats',list);}
      }catch(ignore){}
    }
    if(!onlyTags){
      heading(d,'频道  ·  '+list.length);
      list.forEach(function(x,i){
        d.push({title:plain(x.title),url:feedLink(x.title,x.path),col_type:i<3?'text_3':'text_2'});
      });
      line(d);
    }
    if(cloud.length)heading(d,'标签索引  ·  '+cloud.length);
    cloud.forEach(function(x,i){
      if(i && i%4===0)d.push({col_type:'blank_block'});
      pill(d,x.title,feedLink('# '+x.title,x.path),i%4===0?accent:'');
    });
    if(!cloud.length)errorRows(d,base+'/tags');
  }
  function detail(d,x){
    var path=work(x.path);
    if(!path)throw Error('无效作品');
    var meta;
    try{meta=detailData(get(base+path),path);}catch(e){}
    var title=meta && meta.title || x.title;
    var labels=meta?meta.tags.map(function(t){return t.title;}).join(' '):'';
    var record={title:title,path:path,pic:cover(x.pic),category:meta && meta.categories[0]?meta.categories[0].title:x.category,
      views:meta && meta.views || x.views,likes:x.likes,labels:labels};
    if(meta && meta.title){
      if(getItem('mc.record','1')==='1'){
        save('history',merge([record],load('history'),100));
        save('index',merge([record],load('index'),240));
      }
    }
    setPageTitle(plain(title)||'作品详情');
    var facts=[record.category,record.views?record.views+' 次浏览':'',x.likes?'♡ '+x.likes:''].filter(Boolean);
    d.push({title:plain(title),desc:plain(facts.join('   ·   ')),img:record.pic,pic_url:record.pic,
      col_type:record.pic?'movie_1_vertical_pic_blur':'text_1',url:base+path,extra:{gradient:true}});
    // A separate component type keeps utility buttons out of the native episode group.
    var direct=meta && meta.player && getItem('mc.web','0')!=='1';
    d.push({title:'‘‘’’<b><font color="'+accent+'">'+(direct?'▶ 播放':'网页播放')+'</font></b>',
      col_type:'text_center_1',url:direct?lazy('play',{path:path}):base+path,
      extra:{pageTitle:plain(title),inheritTitle:false}});
    line(d);
    pill(d,has('fav',x)?'★ 已收藏':'☆ 收藏',lazy('fav',record),has('fav',x)?ink:'');
    pill(d,has('later',x)?'移出稍后看':'＋ 稍后看',lazy('later',record));
    pill(d,'原网页',base+path);
    line(d);
    if(!meta || !meta.title){errorRows(d,base+path);return;}
    meta.categories.concat(meta.tags).forEach(function(t,i){
      if(i && i%4===0)d.push({col_type:'blank_block'});
      pill(d,(t.path.indexOf('/tag/')===0?'# ':'')+t.title,feedLink(t.title,t.path),i===0?ink:'');
    });
    if(meta.related.length){line(d);heading(d,'相关推荐');grid(d,meta.related,false,0);}
  }
  function settings(d){
    function option(t,k){d.push({title:t,col_type:'text_1',url:lazy(k)});}
    heading(d,'界面与播放');
    option('封面布局  ·  每行 '+cols()+' 张','layout');
    option('首页轮播  ·  '+(getItem('mc.hero','1')==='1'?'显示':'隐藏'),'hero');
    option('默认播放  ·  '+(getItem('mc.web','0')==='1'?'原网页':'海阔播放器'),'web');
    heading(d,'本地数据');
    option('浏览历史  ·  '+(getItem('mc.record','1')==='1'?'最近 100 条':'已暂停'),'record');
    option(getMyVar('mc.clear','')==='1'?'确认清空历史':'清空浏览历史','clear');
    d.push({title:'本地搜索索引  ·  '+load('index').length+' 条',desc:'保存最近加载的片单，站内搜索失败时使用。点击清空',col_type:'text_1',url:lazy('index')});
  }
  function local(d,s,pg){
    if(['fav','later','history'].indexOf(s.key)<0)return;
    var a=load(s.key);
    if(pg===1){
      heading(d,s.title+'  ·  '+a.length);
      if(s.key==='history')pill(d,'历史设置',link({kind:'settings',title:'隐私设置'}));
      if(!a.length)d.push({title:'这里还没有作品',desc:'打开详情页即可收藏或加入稍后看',col_type:'text_1',url:empty});
    }
    grid(d,a.slice((pg-1)*24,pg*24),false,0);
  }
  function open(s){
    var d=[],pg=page();
    if(s.kind!=='settings')clearMyVar('mc.clear');
    if(s.title && pg===1)setPageTitle(plain(s.title));
    if(s.kind==='home'||s.kind==='feed')feed(d,s,pg);
    else if(s.kind==='catalog'||s.kind==='tags')directory(d,s.kind==='tags');
    else if(s.kind==='detail')detail(d,s.item);
    else if(s.kind==='local')local(d,s,pg);
    else if(s.kind==='settings')settings(d);
    setResult(d);
  }
  function search(){
    var q=trim(typeof MY_KEYWORD!=='undefined'?MY_KEYWORD:'') || trim(getParam('kw'));
    if(!q){setResult([]);return;}
    open({kind:'feed',q:q.slice(0,64),title:'搜索 · '+q});
  }
  function workPage(){
    var key=String(getParam('pick') || ''),it=load('featured').filter(function(x){return banner.key(x.path)===key;})[0];
    if(it)open({kind:'detail',item:it});
    else setResult([{title:'精选已更新，请返回首页重新选择',col_type:'text_1',url:empty}]);
  }
  return {home:function(){open({kind:'home'});},open:open,act:act,query:query,search:search,work:workPage,
    listing:listing,detailData:detailData,target:target};
})()
