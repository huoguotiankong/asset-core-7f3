/* Tiankong JavBus Local-First Test 2.1.0-test.1 (Build 21001) */

(function(){

/* module: core (apps/video/javbus/releases/2.0.0-alpha1/core.js) */
/* JavBus Remote Core 2.0.0-alpha1 - site-owned parser/provider layer */
var JavBusCore=(function(){
  var C={};
  C.version='2.0.0-alpha1';
  C.build=20001;
  C.base='https://www.javbus.com';
  C.ua='Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36';
  C.videoFavPath='hiker://files/rules/JavBus/favorites_videos.json';
  C.actorFavPath='hiker://files/rules/JavBus/favorites_actors.json';
  C.legacyVideoFavPath='hiker://files/rules/Apollo/javbus/javbus_video.txt';
  C.legacyActorFavPath='hiker://files/rules/Apollo/javbus/javbus_actor.txt';

  C.s=function(v){return v===undefined||v===null?'':String(v);};
  C.trim=function(v){return C.s(v).replace(/^\s+|\s+$/g,'');};
  C.strip=function(v){return C.trim(C.s(v).replace(/<br\s*\/?\s*>/ig,'\n').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/\s+/g,' '));};
  C.origin=function(u){var m=C.s(u).match(/^(https?:\/\/[^/]+)/i);return m?m[1]:C.base;};
  C.abs=function(u,base){u=C.trim(u);base=base||C.base;if(!u)return'';if(/^https?:\/\//i.test(u))return u;if(/^\/\//.test(u))return'https:'+u;var o=C.origin(base);if(u.charAt(0)==='/')return o+u;if(String(base).replace(/\/$/,'')===o)return o+'/'+u;return String(base).replace(/[^/]*(?:[?#].*)?$/,'')+u;};
  C.image=function(u,ref){u=C.abs(u,ref||C.base);if(!u)return'';return u+'@headers='+JSON.stringify({'User-Agent':C.ua,'Referer':ref||C.base+'/'});};
  C.typeName=function(type){return type==='uncensored'?'无码':type==='western'?'欧美':'有码';};
  C.typePrefix=function(type){return type==='uncensored'?'/uncensored':type==='western'?'/western':'';};
  C.magMode=function(){return getItem('javbus_mag_mode','all')==='exist'?'exist':'all';};
  C.cookie=function(){return 'existmag='+(C.magMode()==='exist'?'mag':'all');};
  C.headers=function(ref){return {'User-Agent':C.ua,'Referer':ref||C.base+'/','Cookie':C.cookie(),'Accept-Language':'zh-CN,zh;q=0.9,en;q=0.6'};};
  C.isBadHtml=function(h){var s=C.s(h),l=s.toLowerCase();return s.length<250||l.indexOf('just a moment')>=0||l.indexOf('cf-chl-')>=0||l.indexOf('attention required')>=0;};
  C.fetchHtml=function(url,timeout){var h='';try{h=C.s(fetch(url,{timeout:timeout||9000,headers:C.headers(url)}));}catch(e){h='';}if(C.isBadHtml(h)){try{h=C.s(fetchCodeByWebView(url,{timeout:12000,headers:C.headers(url)}));}catch(e2){}}return h;};
  C.fetchText=function(url,ref,timeout){try{return C.s(fetch(url,{timeout:timeout||9000,headers:C.headers(ref||url)}));}catch(e){return'';}};
  C.page=function(path,params){var a=['rule='+encodeURIComponent(MY_RULE.title),'simple=true'];params=params||{};Object.keys(params).forEach(function(k){if(params[k]!==undefined&&params[k]!==null&&String(params[k])!=='')a.push(encodeURIComponent(k)+'='+encodeURIComponent(String(params[k])));});return'hiker://page/'+path+'?'+a.join('&');};
  C.external=function(path,params){var a=[];params=params||{};Object.keys(params).forEach(function(k){if(params[k]!==undefined&&params[k]!==null)a.push(encodeURIComponent(k)+'='+encodeURIComponent(String(params[k])));});return'hiker://page/'+path+'?'+a.join('&');};

  C.listUrl=function(type,page,filterType,filterValue){var p=C.typePrefix(type),url=C.base+p;page=Number(page||1);if(filterType&&filterValue){url+='/'+filterType+'/'+encodeURIComponent(filterValue);if(page>1)url+='/'+page;}else if(page>1){url+='/page/'+page;}return url;};
  C.searchUrl=function(type,kw,page){var p=C.typePrefix(type);return C.base+p+'/search/'+encodeURIComponent(C.trim(kw))+'/'+Number(page||1)+'&type=1';};
  C.genreUrl=function(type){return C.base+C.typePrefix(type)+'/genre';};
  C.actressUrl=function(type,page){var u=C.base+C.typePrefix(type)+'/actresses';if(Number(page||1)>1)u+='/'+Number(page);return u;};
  C.detailUrl=function(id){return C.base+'/'+encodeURIComponent(C.trim(id));};

  C.pathInfo=function(href){href=C.abs(href,C.base);var path=href.replace(/^https?:\/\/[^/]+/i,'').replace(/[?#].*$/,'').replace(/^\/+/,'');var seg=path.split('/'),type='normal',i=0;if(seg[0]==='uncensored'||seg[0]==='western'){type=seg[0];i=1;}var kind=seg[i]||'',id=seg[i+1]||'';return{href:href,type:type,kind:kind,id:id};};
  C.itemLink=function(item){var u='';try{u=pdfh(item,'a&&href')||'';}catch(e){}return C.abs(u,C.base);};
  C.parseTags=function(item){var out=[];try{var ns=pdfa(item,'.item-tag&&button')||[];for(var i=0;i<ns.length;i++){var t=C.strip(pdfh(ns[i],'Text'));if(t)out.push(t);}}catch(e){}return out;};
  C.parseMovieItem=function(item,type){var img='',title='',href='',id='',date='',dates=[];try{img=pdfh(item,'.photo-frame&&img&&src')||pdfh(item,'img&&src')||'';}catch(e){}try{title=C.strip(pdfh(item,'.photo-frame&&img&&title')||pdfh(item,'img&&title')||'');}catch(e2){}href=C.itemLink(item);try{dates=pdfa(item,'.photo-info&&date')||[];}catch(e3){dates=[];}if(dates.length){try{id=C.strip(pdfh(dates[0],'Text'));}catch(e4){}if(dates.length>1){try{date=C.strip(pdfh(dates[1],'Text'));}catch(e5){}}}if(!id&&href){var z=href.replace(/[?#].*$/,'').split('/');id=decodeURIComponent(z[z.length-1]||'');}if(!title)title=id;return{id:id,title:title,img:C.image(img,href||C.base),rawImg:C.abs(img,href||C.base),date:date,tags:C.parseTags(item),href:href,type:type||'normal'};};
  C.parseMovies=function(html,type){var nodes=[],out=[],seen={};try{nodes=pdfa(html,'#waterfall&&.item')||[];}catch(e){nodes=[];}if(!nodes.length){try{nodes=pdfa(html,'.movie-box')||[];}catch(e2){nodes=[];}}for(var i=0;i<nodes.length;i++){var m=C.parseMovieItem(nodes[i],type);if(!m.id||seen[m.href||m.id])continue;seen[m.href||m.id]=1;out.push(m);}return out;};
  C.hasNext=function(html){try{return (pdfa(html,'.pagination&&#next')||[]).length>0;}catch(e){}return /id=["']next["']/i.test(C.s(html));};

  C.linkProp=function(infoNodes,label){for(var i=0;i<infoNodes.length;i++){var txt=C.strip(pdfh(infoNodes[i],'Text'));if(txt.indexOf(label)<0)continue;var href='',name='';try{href=pdfh(infoNodes[i],'a&&href')||'';name=C.strip(pdfh(infoNodes[i],'a&&Text'));}catch(e){}if(href)return{name:name,href:C.abs(href,C.base),path:C.pathInfo(href)};}return null;};
  C.textProp=function(infoNodes,label){for(var i=0;i<infoNodes.length;i++){var txt=C.strip(pdfh(infoNodes[i],'Text'));if(txt.indexOf(label)>=0)return C.trim(txt.replace(label,'').replace(/^[:：]\s*/,''));}return'';};
  C.parseDetail=function(html,id){var d={id:id,title:id,img:'',rawImg:'',date:'',length:'',director:null,studio:null,label:null,series:null,genres:[],stars:[],samples:[],related:[],gid:'',uc:'',html:html};try{d.title=C.strip(pdfh(html,'.container&&h3&&Text')||pdfh(html,'h3&&Text'))||id;}catch(e){}try{d.rawImg=C.abs(pdfh(html,'.movie&&.bigImage&&img&&src')||pdfh(html,'.bigImage&&img&&src')||'',C.detailUrl(id));d.img=C.image(d.rawImg,C.detailUrl(id));}catch(e2){}var ps=[];try{ps=pdfa(html,'.movie&&.info&&p')||[];}catch(e3){ps=[];}d.date=C.textProp(ps,'發行日期');d.length=C.textProp(ps,'長度').replace(/分鐘/g,'').replace(/\s+/g,'');d.director=C.linkProp(ps,'導演');d.studio=C.linkProp(ps,'製作商');d.label=C.linkProp(ps,'發行商');d.series=C.linkProp(ps,'系列');
    var links=[];try{links=pdfa(html,'.movie&&.info&&a')||[];}catch(e4){links=[];}var sg={},ss={};for(var i=0;i<links.length;i++){var href='',name='';try{href=C.abs(pdfh(links[i],'href')||pdfh(links[i],'a&&href')||'',C.base);name=C.strip(pdfh(links[i],'Text'));}catch(e5){}if(!href||!name)continue;var pi=C.pathInfo(href);if(pi.kind==='genre'&&!sg[href]){sg[href]=1;d.genres.push({name:name,href:href,path:pi});}if(pi.kind==='star'&&!ss[href]){ss[href]=1;d.stars.push({name:name,href:href,path:pi});}}
    var mg=C.s(html).match(/var\s+gid\s*=\s*(\d+)\s*;/i),mu=C.s(html).match(/var\s+uc\s*=\s*(\d+)\s*;/i);d.gid=mg?mg[1]:'';d.uc=mu?mu[1]:'';
    var samples=[];try{samples=pdfa(html,'#sample-waterfall&&.sample-box')||[];}catch(e6){samples=[];}for(i=0;i<samples.length;i++){var su='',si='',st='';try{su=pdfh(samples[i],'href')||pdfh(samples[i],'a&&href')||'';si=pdfh(samples[i],'.photo-frame&&img&&src')||pdfh(samples[i],'img&&src')||'';st=C.strip(pdfh(samples[i],'.photo-frame&&img&&title')||pdfh(samples[i],'img&&title')||'');}catch(e7){}su=C.abs(su,C.detailUrl(id));si=C.abs(si,C.detailUrl(id));if(su||si)d.samples.push({src:su||si,thumb:C.image(si||su,C.detailUrl(id)),title:st||('样品 '+(i+1))});}
    var rel=[];try{rel=pdfa(html,'#related-waterfall&&a')||[];}catch(e8){rel=[];}var sr={};for(i=0;i<rel.length;i++){var rh='',rt='',ri='';try{rh=C.abs(pdfh(rel[i],'href')||'',C.base);rt=C.strip(pdfh(rel[i],'title')||pdfh(rel[i],'img&&title')||'');ri=pdfh(rel[i],'img&&src')||'';}catch(e9){}if(!rh||sr[rh])continue;sr[rh]=1;var rid=decodeURIComponent(rh.replace(/[?#].*$/,'').split('/').pop()||'');if(!rid)continue;d.related.push({id:rid,title:rt||rid,img:C.image(ri,rh),href:rh});}
    return d;
  };

  C.parseGenres=function(html,type){var out=[],seen={},re=/<a\b[^>]*href=["']([^"']*\/genre\/[^"']+)["'][^>]*>([\s\S]*?)<\/a>/ig,m;while((m=re.exec(C.s(html)))){var href=C.abs(m[1],C.base),name=C.strip(m[2]);if(!name||seen[href])continue;var p=C.pathInfo(href);if(p.kind!=='genre')continue;seen[href]=1;out.push({name:name,href:href,id:p.id,type:p.type||type||'normal'});}return out;};
  C.parseActors=function(html,type){var nodes=[],out=[],seen={};try{nodes=pdfa(html,'.avatar-box')||[];}catch(e){nodes=[];}for(var i=0;i<nodes.length;i++){var href='',img='',name='';try{href=C.abs(pdfh(nodes[i],'a&&href')||'',C.base);img=pdfh(nodes[i],'.photo-frame&&img&&src')||pdfh(nodes[i],'img&&src')||'';name=C.strip(pdfh(nodes[i],'.photo-info&&.pb10&&Text')||pdfh(nodes[i],'img&&title')||pdfh(nodes[i],'.photo-info&&Text')||'');}catch(e2){}var p=C.pathInfo(href);if(p.kind!=='star'||!p.id||seen[href])continue;seen[href]=1;out.push({id:p.id,name:name||p.id,img:C.image(img,href),href:href,type:p.type||type||'normal'});}if(!out.length){var re=/<a\b[^>]*href=["']([^"']*\/star\/[^"']+)["'][^>]*>[\s\S]*?<img\b[^>]*?(?:src=["']([^"']+)["'])?[^>]*?(?:title=["']([^"']+)["'])?[^>]*>/ig,m;while((m=re.exec(C.s(html)))){var h=C.abs(m[1],C.base),pi=C.pathInfo(h);if(!pi.id||seen[h])continue;seen[h]=1;out.push({id:pi.id,name:C.strip(m[3])||pi.id,img:C.image(m[2]||'',h),href:h,type:pi.type||type||'normal'});}}return out;};
  C.parseActorProfile=function(html,id,type){var a={id:id,type:type||'normal',name:id,img:'',fields:[]},box='';try{var ns=pdfa(html,'.avatar-box')||[];box=ns.length?ns[0]:html;}catch(e){box=html;}try{a.name=C.strip(pdfh(box,'.photo-info&&.pb10&&Text')||pdfh(box,'img&&title')||id);var raw=pdfh(box,'.photo-frame&&img&&src')||pdfh(box,'img&&src')||'';a.img=C.image(raw,C.base+C.typePrefix(type)+'/star/'+id);}catch(e2){}var ps=[];try{ps=pdfa(box,'.photo-info&&p')||[];}catch(e3){ps=[];}for(var i=0;i<ps.length;i++){var t=C.strip(pdfh(ps[i],'Text'));if(t&&t!==a.name)a.fields.push(t);}return a;};

  C.magnets=function(detail,sort){if(!detail||!detail.gid||detail.uc==='')return[];var url=C.base+'/ajax/uncledatoolsbyajax.php?gid='+encodeURIComponent(detail.gid)+'&lang=zh&uc='+encodeURIComponent(detail.uc);if(detail.rawImg)url+='&img='+encodeURIComponent(detail.rawImg);var raw='';try{raw=C.s(fetch(url,{timeout:9000,headers:{'User-Agent':C.ua,'Referer':C.detailUrl(detail.id),'Cookie':'existmag=all','X-Requested-With':'XMLHttpRequest'}}));}catch(e){raw='';}if(!raw)return[];var rows=[];try{rows=pdfa('<table>'+raw+'</table>','tr')||[];}catch(e2){rows=[];}var out=[];for(var i=0;i<rows.length;i++){var as=[],tds=[],link='',title='',size='',date='';try{as=pdfa(rows[i],'td&&a')||[];tds=pdfa(rows[i],'td')||[];}catch(e3){}if(as.length){try{link=pdfh(as[0],'href')||'';title=C.strip(pdfh(as[0],'Text'));}catch(e4){}}if(!/^magnet:\?/i.test(link))continue;if(tds.length>1){try{size=C.strip(pdfh(tds[1],'Text'));}catch(e5){}}if(tds.length>2){try{date=C.strip(pdfh(tds[2],'Text'));}catch(e6){}}var hd=/高清/.test(title),sub=/字幕/.test(title);title=C.trim(title.replace(/高清/g,'').replace(/字幕/g,''));var bytes=C.sizeBytes(size);out.push({link:link,title:title||detail.id,size:size,date:date,bytes:bytes,hd:hd,sub:sub});}sort=sort||'size_desc';out.sort(function(a,b){if(sort==='size_asc')return a.bytes-b.bytes;if(sort==='date_asc')return C.s(a.date).localeCompare(C.s(b.date));if(sort==='date_desc')return C.s(b.date).localeCompare(C.s(a.date));return b.bytes-a.bytes;});return out;};
  C.sizeBytes=function(s){var m=C.s(s).replace(/,/g,'').match(/([0-9.]+)\s*(TB|GB|MB|KB|B)/i);if(!m)return 0;var n=parseFloat(m[1]),u=m[2].toUpperCase(),p={B:1,KB:1024,MB:1048576,GB:1073741824,TB:1099511627776};return n*(p[u]||1);};

  C.readJson=function(path){try{var x=JSON.parse(fetchPC(path)||'[]');return Array.isArray(x)?x:[];}catch(e){return[];}};
  C.writeJson=function(path,a){writeFile(path,JSON.stringify(a||[]));};
  C.migrateFav=function(kind){var np=kind==='actor'?C.actorFavPath:C.videoFavPath,cur=C.readJson(np);if(cur.length)return cur;var old=C.readJson(kind==='actor'?C.legacyActorFavPath:C.legacyVideoFavPath),out=[];for(var i=0;i<old.length;i++){var row=old[i];if(typeof row==='string'){var a=row.split('@@');if(a[2])out.push({id:decodeURIComponent(C.s(a[2]).replace(/[?#].*$/,'').split('/').pop()||''),title:a[0]||'',img:a[1]||'',url:a[2]||'',type:'normal',savedAt:new Date().getTime()});}else if(row&&typeof row==='object')out.push(row);}if(out.length)C.writeJson(np,out);return out;};
  C.favs=function(kind){return C.migrateFav(kind);};
  C.isFav=function(kind,id){id=C.s(id).toLowerCase();var a=C.favs(kind);for(var i=0;i<a.length;i++)if(C.s(a[i].id).toLowerCase()===id)return true;return false;};
  C.toggleFav=function(kind,item){var path=kind==='actor'?C.actorFavPath:C.videoFavPath,a=C.favs(kind),id=C.s(item.id).toLowerCase(),idx=-1;for(var i=0;i<a.length;i++)if(C.s(a[i].id).toLowerCase()===id){idx=i;break;}if(idx>=0){a.splice(idx,1);C.writeJson(path,a);return false;}item.savedAt=new Date().getTime();a.unshift(item);C.writeJson(path,a);return true;};

  C.loadPlayback=function(channel){var m='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/shared/jav-playback/manager.js';eval(fetch(m,{timeout:10000,headers:{'Cache-Control':'no-cache'}}));if(typeof JAVPlaybackManager!=='object')throw new Error('共享 JAV Playback Manager 未加载');return JAVPlaybackManager.load(channel||'stable');};
  C.playbackUrl=function(provider,code){var manager='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/shared/jav-playback/manager.js';return $('#noLoading#').lazyRule(function(manager,provider,code){try{eval(fetch(manager,{timeout:10000,headers:{'Cache-Control':'no-cache'}}));var sdk=JAVPlaybackManager.load('stable');return sdk.resolve(provider,code);}catch(e){return'toast://播放解析失败：'+String(e.message||e);}},manager,provider,code);};

  C.magnetLongClicks=function(magnet,code){return[
    {title:'123云盘 · 离线播放',js:$.toString(function(m){try{if(fetch('hiker://home@123云盘')==='null')return'toast://未安装 123云盘';var x=$.require('hiker://page/csdown?rule=123云盘');return x.share_down(m);}catch(e){return'toast://123云盘调用失败：'+String(e.message||e);}},magnet)},
    {title:'磁力君 · 选择云盘/播放器',js:$.toString(function(m){if(fetch('hiker://home@磁力君.简')==='null')return'toast://未安装 磁力君.简';return'hiker://page/SelectTorrent?rule=磁力君.简&curl='+encodeURIComponent(m);},magnet)},
    {title:'云盘君 · 搜索该番号',js:$.toString(function(code){if(fetch('hiker://home@云盘君.简')==='null')return'toast://未安装 云盘君.简';return'hiker://page/sou?rule=云盘君.简&p=fypage&hideSetting=true&searchTerms='+encodeURIComponent(code);},code)},
    {title:'复制磁力链接',js:$.toString(function(m){return'copy://'+m;},magnet)}
  ];};

  return C;
})();


/* module: compat (apps/video/javbus/releases/2.0.0-alpha1/compat.js) */
/* JavBus alpha1 local-file compatibility guard */
if(typeof JavBusCore==='object'){
  JavBusCore.readJson=function(path){try{var x=JSON.parse(fetch(path)||'[]');return Array.isArray(x)?x:[];}catch(e){return[];}};
}


/* module: runtime (apps/video/javbus/releases/2.0.0-alpha1/runtime.js) */
/* JavBus Remote Runtime 2.0.0-alpha1 - native Hiker product/UI layer */
var JavBusRemoteRuntime=(function(){
  var R={version:'2.0.0-alpha1',build:'2.0.0-alpha1'};
  function C(){if(typeof JavBusCore!=='object')throw new Error('JavBusCore 未加载');return JavBusCore;}
  function section(title,desc){return{title:'▌ '+title,desc:desc||'',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}
  function activeTitle(name,on){return on?'““””<b><font color=#E75480>'+name+'</font></b>':name;}
  function page(path,params){return C().page(path,params);}
  function movieUrl(m){return page('javbusDetail',{id:m.id,type:m.type||'normal'});}
  function actorUrl(a){return page('javbusActor',{id:a.id,type:a.type||'normal'});}
  function movieCard(m){var tags=(m.tags||[]).join(' · '),desc=[m.id,m.date,tags].filter(function(x){return !!x;}).join(' · ');return{title:m.title||m.id,desc:desc,img:m.img,pic_url:m.img,url:movieUrl(m),col_type:'movie_3',extra:{pageTitle:m.id||m.title,lineVisible:false,longClick:[{title:'收藏/取消收藏',js:$.toString(function(m){var J=$.require('javbus');return J.toggleVideoFavorite(m);},m)},{title:'复制番号',js:$.toString(function(id){return'copy://'+id;},m.id)},{title:'云盘君搜番号',js:$.toString(function(id){if(fetch('hiker://home@云盘君.简')==='null')return'toast://未安装 云盘君.简';return'hiker://page/sou?rule=云盘君.简&p=fypage&hideSetting=true&searchTerms='+encodeURIComponent(id);},m.id)}]}};}
  function actorCard(a){return{title:a.name||a.id,desc:C().typeName(a.type),img:a.img,pic_url:a.img,url:actorUrl(a),col_type:'card_pic_3',extra:{pageTitle:a.name||a.id,lineVisible:false}};}
  function listError(d,msg,url){d.push(section('暂时无法读取',''));d.push({title:'页面读取失败',desc:msg||'JavBus 当前连接失败',url:url?'web://'+url:'hiker://empty',col_type:'text_center_1',extra:{lineVisible:false}});}
  function renderMovies(d,html,type,emptyText){var a=C().parseMovies(html,type),i;for(i=0;i<a.length;i++)d.push(movieCard(a[i]));if(!a.length)d.push({title:emptyText||'没有解析到影片',desc:'可尝试刷新、切换磁力筛选，或从原站网页打开确认',url:'hiker://empty',col_type:'text_center_1',extra:{lineVisible:false}});return a.length;}
  function typeTabs(d,current,refreshMode){['normal','uncensored','western'].forEach(function(t){d.push({title:activeTitle(C().typeName(t),current===t),url:$('#noLoading#').lazyRule(function(t,mode){if(mode==='home'){putMyVar('javbus_home_type',t);refreshPage(false);return'hiker://empty';}return'hiker://page/'+mode+'?rule='+MY_RULE.title+'&simple=true&type='+encodeURIComponent(t);},t,refreshMode||'home'),col_type:'scroll_button',extra:{lineVisible:false}});});}
  function magnetToggle(d){var on=C().magMode();d.push({title:activeTitle(on==='all'?'全部影片':'只看有磁力',true),url:'select://'+JSON.stringify({title:'影片范围',options:['全部影片','只看有磁力'],col:2,js:$.toString(function(){setItem('javbus_mag_mode',input==='只看有磁力'?'exist':'all');refreshPage(false);return'toast://已切换 '+input;})}),col_type:'scroll_button',extra:{lineVisible:false}});}
  function topSearch(d,type){d.push({title:'搜索番号 / 标题 / 演员 / 厂商',url:$.toString(function(type){var kw=String(input||'').trim();if(!kw)return'toast://请输入关键词';return'hiker://page/javbusSearch?rule='+MY_RULE.title+'&simple=true&type='+encodeURIComponent(type)+'&kw='+encodeURIComponent(kw);},type),col_type:'input',extra:{titleVisible:false,lineVisible:false,hint:'搜索番号、标题、演员、厂商…'}});}
  function quickTools(d,type){d.push({title:'演员',img:'hiker://images/icon_people',url:page('javbusActors',{type:type}),col_type:'icon_small_4',extra:{lineVisible:false}});d.push({title:'分类',img:'hiker://images/icon_menu5',url:page('javbusGenres',{type:type}),col_type:'icon_small_4',extra:{lineVisible:false}});d.push({title:'收藏',img:'hiker://images/icon_star',url:page('javbusFav',{}),col_type:'icon_small_4',extra:{lineVisible:false}});d.push({title:'更多',img:'hiker://images/icon_menu6',url:page('javbusMore',{}),col_type:'icon_small_4',extra:{lineVisible:false}});}

  R.home=function(){var d=[],type=getMyVar('javbus_home_type',getItem('javbus_default_type','normal')||'normal'),pg=Number(MY_PAGE||1),url=C().listUrl(type,pg,'',''),html='';if(pg===1){setPageTitle('JavBus');typeTabs(d,type,'home');magnetToggle(d);topSearch(d,type);quickTools(d,type);d.push(section(C().typeName(type)+' · 最新影片',C().magMode()==='exist'?'仅显示有磁力资源':'显示全部影片'));}html=C().fetchHtml(url);if(!html){if(pg===1)listError(d,'无法连接 JavBus；旧版仍可从正式通道恢复',url);setResult(d);return;}renderMovies(d,html,type,'本页暂无影片');setResult(d);};

  R.search=function(){var d=[],kw=decodeURIComponent(getParam('kw','')||getMyVar('javbus_search_kw','')||''),type=getParam('type','normal')||'normal',pg=Number(MY_PAGE||1);if(!kw&&typeof MY_KEYWORD!=='undefined')kw=String(MY_KEYWORD||'');kw=String(kw||'').trim();if(pg===1){setPageTitle('搜索 · '+kw);typeTabs(d,type,'javbusSearch');magnetToggle(d);d.push(section('搜索结果',kw||'未输入关键词'));}if(!kw){d.push({title:'请输入搜索关键词',url:'hiker://empty',col_type:'text_center_1'});setResult(d);return;}putMyVar('javbus_search_kw',kw);var url=C().searchUrl(type,kw,pg),html=C().fetchHtml(url);if(!html){listError(d,'搜索请求失败',url);setResult(d);return;}renderMovies(d,html,type,'没有找到匹配影片');setResult(d);};

  R.filter=function(){var d=[],type=getParam('type','normal')||'normal',kind=getParam('kind','genre')||'genre',id=getParam('id',''),name=decodeURIComponent(getParam('name','')||id),pg=Number(MY_PAGE||1),url=C().listUrl(type,pg,kind,id),html=C().fetchHtml(url);if(pg===1){setPageTitle(name);d.push(section(name,C().typeName(type)+' · '+kind));}if(!html){listError(d,'筛选页面读取失败',url);setResult(d);return;}renderMovies(d,html,type,'暂无相关影片');setResult(d);};

  R.genres=function(){var d=[],type=getParam('type','normal')||'normal',html='',url=C().genreUrl(type);setPageTitle('分类');typeTabs(d,type,'javbusGenres');d.push(section(C().typeName(type)+'分类','来自 JavBus 分类页'));html=C().fetchHtml(url);if(!html){listError(d,'分类页读取失败',url);setResult(d);return;}var a=C().parseGenres(html,type);for(var i=0;i<a.length;i++){var g=a[i];d.push({title:g.name,url:page('javbusFilter',{type:g.type||type,kind:'genre',id:g.id,name:g.name}),col_type:'flex_button',extra:{lineVisible:false}});}if(!a.length)d.push({title:'未解析到分类',desc:'当前网站结构可能已经变化，保留网页入口便于核对',url:'web://'+url,col_type:'text_center_1'});setResult(d);};

  R.actors=function(){var d=[],type=getParam('type','normal')||'normal',pg=Number(MY_PAGE||1),url=C().actressUrl(type,pg),html='';if(pg===1){setPageTitle('演员');typeTabs(d,type,'javbusActors');d.push(section(C().typeName(type)+'演员','点击演员进入资料与作品页'));}html=C().fetchHtml(url);if(!html){if(pg===1)listError(d,'演员页读取失败',url);setResult(d);return;}var a=C().parseActors(html,type);for(var i=0;i<a.length;i++)d.push(actorCard(a[i]));if(!a.length&&pg===1)d.push({title:'未解析到演员列表',desc:'可先从影片详情点击演员进入个人页',url:'web://'+url,col_type:'text_center_1'});setResult(d);};

  R.actor=function(){var d=[],id=getParam('id',''),type=getParam('type','normal')||'normal',pg=Number(MY_PAGE||1),url=C().listUrl(type,pg,'star',id),html=C().fetchHtml(url);if(!html){listError(d,'演员页面读取失败',url);setResult(d);return;}if(pg===1){var a=C().parseActorProfile(html,id,type),saved=C().isFav('actor',id);setPageTitle(a.name||id);d.push({title:a.name||id,desc:(a.fields||[]).join('\n')||C().typeName(type)+'演员',img:a.img,pic_url:a.img,url:'hiker://empty',col_type:'movie_1_vertical_pic_blur',extra:{lineVisible:false}});d.push({title:saved?'已收藏':'收藏演员',url:$('#noLoading#').lazyRule(function(a){var J=$.require('javbus'),r=J.toggleActorFavorite(a);refreshPage(false);return'toast://'+(r?'已收藏演员':'已取消演员收藏');},a),col_type:'text_3',extra:{lineVisible:false}});d.push({title:'复制姓名',url:'copy://'+(a.name||id),col_type:'text_3',extra:{lineVisible:false}});d.push({title:'原站页面',url:'web://'+url,col_type:'text_3',extra:{lineVisible:false}});d.push(section('出演作品',''));}renderMovies(d,html,type,'暂无出演作品');setResult(d);};

  function clickableProp(d,label,p,type){if(!p||!p.name)return;var pi=p.path||C().pathInfo(p.href);d.push({title:label+' · '+p.name,url:page('javbusFilter',{type:pi.type||type,kind:pi.kind,id:pi.id,name:p.name}),col_type:'flex_button',extra:{lineVisible:false}});}
  function playbackButtons(d,code){var ps=[{id:'missav',name:'MissAV',icon:'https://missav.live/favicon.ico'},{id:'123av',name:'123AV',icon:'https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/shared/jav-playback/assets/123av.svg'},{id:'jable',name:'Jable',icon:'https://jable.tv/favicon.ico'}];for(var i=0;i<ps.length;i++){var p=ps[i];d.push({title:p.name,img:p.icon,pic_url:p.icon,url:C().playbackUrl(p.id,code),col_type:'icon_1_left_pic',extra:{lineVisible:false,pageTitle:p.name+' · '+code}});}}
  function magnetRows(d,detail){var sort=getMyVar('javbus_mag_sort','size_desc');d.push({title:activeTitle('大小↓',sort==='size_desc'),url:$('#noLoading#').lazyRule(function(){putMyVar('javbus_mag_sort','size_desc');refreshPage(false);return'hiker://empty';}),col_type:'scroll_button'});d.push({title:activeTitle('大小↑',sort==='size_asc'),url:$('#noLoading#').lazyRule(function(){putMyVar('javbus_mag_sort','size_asc');refreshPage(false);return'hiker://empty';}),col_type:'scroll_button'});d.push({title:activeTitle('日期↓',sort==='date_desc'),url:$('#noLoading#').lazyRule(function(){putMyVar('javbus_mag_sort','date_desc');refreshPage(false);return'hiker://empty';}),col_type:'scroll_button'});d.push({title:activeTitle('日期↑',sort==='date_asc'),url:$('#noLoading#').lazyRule(function(){putMyVar('javbus_mag_sort','date_asc');refreshPage(false);return'hiker://empty';}),col_type:'scroll_button'});var ms=C().magnets(detail,sort);if(!ms.length){d.push({title:'暂无磁力资源',desc:detail.gid?'当前影片未返回磁力，或 AJAX 接口暂不可用':'详情页未取得 GID/UC，磁力接口无法请求',url:'hiker://empty',col_type:'text_center_1',extra:{lineVisible:false}});return;}for(var i=0;i<ms.length;i++){var m=ms[i],tag=(m.hd?'高清 ': '')+(m.sub?'字幕 ': '');d.push({title:(tag?'【'+tag.trim()+'】 ':'')+(m.title||detail.id),desc:[m.size,m.date].filter(function(x){return!!x;}).join(' · ')+'\n长按可调用 123云盘 / 磁力君 / 云盘君',url:'copy://'+m.link,col_type:'text_1',extra:{lineVisible:false,longClick:C().magnetLongClicks(m.link,detail.id)}});}}

  R.detail=function(){var d=[],id=decodeURIComponent(getParam('id','')||''),type=getParam('type','normal')||'normal';if(!id){d.push({title:'缺少影片番号',url:'hiker://empty',col_type:'text_center_1'});setResult(d);return;}var url=C().detailUrl(id),html=C().fetchHtml(url);if(!html){listError(d,'影片详情读取失败',url);setResult(d);return;}var x=C().parseDetail(html,id),saved=C().isFav('video',id);setPageTitle(id);var desc=[x.date,x.length?x.length+' 分钟':'',C().typeName(type)].filter(function(v){return!!v;}).join(' · ');d.push({title:x.title||id,desc:desc,img:x.img,pic_url:x.img,url:'hiker://empty',col_type:'movie_1_vertical_pic_blur',extra:{lineVisible:false}});
    d.push({title:'在线播放',url:'select://'+JSON.stringify({title:'选择播放站点',options:['MissAV','123AV','Jable'],col:3,js:$.toString(function(id){var map={'MissAV':'missav','123AV':'123av','Jable':'jable'};var J=$.require('javbus');return J.play(map[input],id);},id)}),col_type:'text_4',extra:{lineVisible:false}});
    d.push({title:saved?'已收藏':'收藏',url:$('#noLoading#').lazyRule(function(x,type){var J=$.require('javbus'),ok=J.toggleVideoFavorite({id:x.id,title:x.title,img:x.img,url:'https://www.javbus.com/'+x.id,type:type});refreshPage(false);return'toast://'+(ok?'影片已收藏':'已取消收藏');},x,type),col_type:'text_4',extra:{lineVisible:false}});
    d.push({title:'复制番号',url:'copy://'+id,col_type:'text_4',extra:{lineVisible:false}});d.push({title:'原站',url:'web://'+url,col_type:'text_4',extra:{lineVisible:false}});
    d.push(section('影片资料','点击人物、厂商、系列或类别可继续筛选'));clickableProp(d,'导演',x.director,type);clickableProp(d,'制作商',x.studio,type);clickableProp(d,'发行商',x.label,type);clickableProp(d,'系列',x.series,type);for(var i=0;i<x.stars.length;i++){var s=x.stars[i],pi=s.path||C().pathInfo(s.href);d.push({title:'演员 · '+s.name,url:actorUrl({id:pi.id,name:s.name,type:pi.type||type}),col_type:'flex_button',extra:{lineVisible:false}});}for(i=0;i<x.genres.length;i++){var g=x.genres[i],gp=g.path||C().pathInfo(g.href);d.push({title:g.name,url:page('javbusFilter',{type:gp.type||type,kind:'genre',id:gp.id,name:g.name}),col_type:'flex_button',extra:{lineVisible:false}});}
    d.push(section('第三方在线播放','共用已实机验证的 JAV Playback Stable'));playbackButtons(d,id);
    if(x.samples.length){d.push(section('样品图',x.samples.length+' 张'));for(i=0;i<x.samples.length;i++){var sm=x.samples[i];d.push({title:sm.title,img:sm.thumb,pic_url:sm.thumb,url:'pics://'+sm.src,col_type:'pic_2',extra:{lineVisible:false}});}}
    d.push(section('磁力资源','点击复制；长按调用云盘/磁力工具'));magnetRows(d,x);
    if(x.related.length){d.push(section('相似影片',''));for(i=0;i<x.related.length;i++)d.push(movieCard({id:x.related[i].id,title:x.related[i].title,img:x.related[i].img,date:'',tags:[],href:x.related[i].href,type:type}));}
    setResult(d);
  };

  R.favorites=function(){var d=[],kind=getMyVar('javbus_fav_kind','video'),list=C().favs(kind);setPageTitle('本地收藏');d.push({title:activeTitle('影片',kind==='video'),url:$('#noLoading#').lazyRule(function(){putMyVar('javbus_fav_kind','video');refreshPage(false);return'hiker://empty';}),col_type:'text_2',extra:{lineVisible:false}});d.push({title:activeTitle('演员',kind==='actor'),url:$('#noLoading#').lazyRule(function(){putMyVar('javbus_fav_kind','actor');refreshPage(false);return'hiker://empty';}),col_type:'text_2',extra:{lineVisible:false}});d.push(section(kind==='actor'?'演员收藏':'影片收藏',list.length+' 条'));if(!list.length){d.push({title:'暂无收藏',desc:'在影片详情或演员页点击收藏后会出现在这里',url:'hiker://empty',col_type:'text_center_1'});setResult(d);return;}for(var i=0;i<list.length;i++){var x=list[i];if(kind==='actor'){d.push(actorCard({id:x.id,name:x.name||x.title||x.id,img:x.img||'',type:x.type||'normal'}));}else{d.push(movieCard({id:x.id,title:x.title||x.id,img:x.img||'',date:'',tags:[],type:x.type||'normal'}));}}setResult(d);};

  R.more=function(){var d=[];setPageTitle('更多');d.push(section('JavBus',''));d.push({title:'本地收藏',desc:'影片与演员独立管理，首次会兼容迁移旧 Apollo 收藏',url:page('javbusFav',{}),col_type:'text_1',extra:{lineVisible:false}});d.push({title:'设置',desc:'默认分区、磁力筛选、测试版更新与恢复',url:page('javbusSettings',{}),col_type:'text_1',extra:{lineVisible:false}});d.push({title:'JavBus 论坛',desc:'网站社区功能保留网页入口',url:'web://'+C().base+'/forum',col_type:'text_1',extra:{lineVisible:false}});d.push({title:'JavBus 官网',desc:C().base,url:'web://'+C().base,col_type:'text_1',extra:{lineVisible:false}});d.push(section('联动工具',''));d.push({title:'磁力君.简',desc:'磁力查询 / 云盘与播放器打开方式',url:'hiker://home@磁力君.简',col_type:'text_1'});d.push({title:'云盘君.简',desc:'按番号聚合搜索云盘资源',url:'hiker://home@云盘君.简',col_type:'text_1'});d.push({title:'123云盘',desc:'磁力离线下载与盘内播放',url:'hiker://home@123云盘',col_type:'text_1'});setResult(d);};

  function bootAction(action){var boot='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/javbus/bootstrap_test_v1.js?v=20001';return $('#noLoading#').lazyRule(function(boot,action){try{require(boot,{headers:{'Cache-Control':'no-cache'}},20001);var r=JavBusBoot[action]();if(action==='check')return'toast://当前 '+r.current.version+' / 最新 '+r.latest.version+(r.hasUpdate?' · 有更新':' · 已最新');if(action==='update')return'toast://'+(r.ok?(r.changed?'已切换到 '+r.current.version:'已经是最新版'):'更新失败：'+r.error);if(action==='rollback')return'toast://'+(r.ok?'已回退到 '+r.current.version:'回退失败：'+r.error);if(action==='reinstall')return'toast://'+(r.ok?'当前测试版已重新加载':'重装失败：'+r.error);return'toast://操作完成';}catch(e){return'toast://操作失败：'+String(e.message||e);}},boot,action);}
  R.settings=function(){var d=[],def=getItem('javbus_default_type','normal')||'normal',mag=C().magMode();setPageTitle('JavBus 设置');d.push(section('浏览偏好',''));d.push({title:'默认首页 · '+C().typeName(def),url:'select://'+JSON.stringify({title:'默认首页',options:['有码','无码','欧美'],col:3,js:$.toString(function(){var m={'有码':'normal','无码':'uncensored','欧美':'western'};setItem('javbus_default_type',m[input]);putMyVar('javbus_home_type',m[input]);return'toast://默认首页已设为 '+input;})}),col_type:'text_1'});d.push({title:'影片范围 · '+(mag==='exist'?'只看有磁力':'全部影片'),url:'select://'+JSON.stringify({title:'影片范围',options:['全部影片','只看有磁力'],col:2,js:$.toString(function(){setItem('javbus_mag_mode',input==='只看有磁力'?'exist':'all');return'toast://已保存';})}),col_type:'text_1'});d.push(section('测试版维护','当前 2.0.0-alpha1 / Build 20001'));d.push({title:'检查更新',url:bootAction('check'),col_type:'text_1'});d.push({title:'更新到最新 Test',url:bootAction('update'),col_type:'text_1'});d.push({title:'回退上一 Test',url:bootAction('rollback'),col_type:'text_1'});d.push({title:'重新加载当前 Test',url:bootAction('reinstall'),col_type:'text_1'});d.push(section('说明',''));d.push({title:'解析架构',desc:'JavBus 网页 Parser / UI / 收藏 / 磁力由本程序维护；在线播放复用共享 JAV Playback Stable；旧 2026081903 仍保留为正式恢复基线。',url:'hiker://empty',col_type:'long_text'});setResult(d);};

  R.toggleVideoFavorite=function(m){return C().toggleFav('video',{id:m.id,title:m.title||m.id,img:m.img||'',url:m.url||C().detailUrl(m.id),type:m.type||'normal'});};
  R.toggleActorFavorite=function(a){return C().toggleFav('actor',{id:a.id,name:a.name||a.id,title:a.name||a.id,img:a.img||'',url:C().base+C().typePrefix(a.type)+'/star/'+a.id,type:a.type||'normal'});};
  R.play=function(provider,code){try{return C().loadPlayback('stable').resolve(provider,code);}catch(e){return'toast://播放解析失败：'+String(e.message||e);}};
  R.module=function(){return{home:R.home,search:R.search,detail:R.detail,filter:R.filter,genres:R.genres,actors:R.actors,actor:R.actor,favorites:R.favorites,more:R.more,settings:R.settings,toggleVideoFavorite:R.toggleVideoFavorite,toggleActorFavorite:R.toggleActorFavorite,play:R.play};};
  return R;
})();


/* module: alpha2Patch (apps/video/javbus/releases/2.0.0-alpha2/patch_alpha2.js) */
/* JavBus 2.0.0-alpha2 - device feedback fixes: actress list, in-page tabs, detail UI, magnet entry, search action */
(function(){
  if(typeof JavBusCore!=='object'||typeof JavBusRemoteRuntime!=='object')throw new Error('JavBus alpha2 base runtime missing');
  var C=JavBusCore,R=JavBusRemoteRuntime;
  var OFFICIAL_ICON='https://www.javbus.com/favicon.ico';
  R.version='2.0.0-alpha2';R.build='2.0.0-alpha2';R.officialIcon=OFFICIAL_ICON;

  function s(v){return v===undefined||v===null?'':String(v);}
  function section(title,desc){return{title:'▌ '+title,desc:desc||'',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}
  function activeTitle(name,on){return on?'““””<b><font color=#E75480>'+name+'</font></b>':name;}
  function page(path,params){return C.page(path,params||{});}
  function typeKey(scope){return'javbus_'+scope+'_type';}
  function currentType(scope,fallback){return getMyVar(typeKey(scope),getParam('type',fallback||'normal')||fallback||'normal');}
  function typeTabsInline(d,scope,current){
    var types=['normal','uncensored','western'];
    for(var i=0;i<types.length;i++)(function(t){d.push({title:activeTitle(C.typeName(t),current===t),url:$('#noLoading#').lazyRule(function(scope,t){putMyVar('javbus_'+scope+'_type',t);refreshPage(false);return'hiker://empty';},scope,t),col_type:'scroll_button',extra:{lineVisible:false}});})(types[i]);
  }
  function magnetToggle(d){var on=C.magMode();d.push({title:activeTitle(on==='all'?'全部影片':'只看有磁力',true),url:'select://'+JSON.stringify({title:'影片范围',options:['全部影片','只看有磁力'],col:2,js:$.toString(function(){setItem('javbus_mag_mode',input==='只看有磁力'?'exist':'all');refreshPage(false);return'toast://已切换 '+input;})}),col_type:'scroll_button',extra:{lineVisible:false}});}
  function searchBar(d,type){
    d.push({title:'搜索',url:$.toString(function(type){var kw=String(input||'').trim();if(!kw)return'toast://请输入内容';putMyVar('javbus_search_kw',kw);putMyVar('javbus_search_type',type);return'hiker://page/javbusSearch?rule='+MY_RULE.title+'&simple=true&kw='+encodeURIComponent(kw);},type),col_type:'input',extra:{titleVisible:true,lineVisible:false,hint:'请输入内容'}});
  }
  function quickTools(d,type){
    d.push({title:'👤 演员',url:page('javbusActors',{type:type}),col_type:'text_4',extra:{lineVisible:false}});
    d.push({title:'🏷 分类',url:page('javbusGenres',{type:type}),col_type:'text_4',extra:{lineVisible:false}});
    d.push({title:'★ 收藏',url:page('javbusFav',{}),col_type:'text_4',extra:{lineVisible:false}});
    d.push({title:'⚙ 更多',url:page('javbusMore',{}),col_type:'text_4',extra:{lineVisible:false}});
  }
  function movieUrl(m){return page('javbusDetail',{id:m.id,type:m.type||'normal'});}
  function actorUrl(a){return page('javbusActor',{id:a.id,type:a.type||'normal'});}
  function movieCard(m){var tags=(m.tags||[]).join(' · '),desc=[m.id,m.date,tags].filter(function(x){return!!x;}).join(' · ');return{title:m.title||m.id,desc:desc,img:m.img,pic_url:m.img,url:movieUrl(m),col_type:'movie_3',extra:{pageTitle:m.id||m.title,lineVisible:false,longClick:[{title:'收藏/取消收藏',js:$.toString(function(m){var J=$.require('javbus');return J.toggleVideoFavorite(m);},m)},{title:'复制番号',js:$.toString(function(id){return'copy://'+id;},m.id)},{title:'云盘君搜番号',js:$.toString(function(id){if(fetch('hiker://home@云盘君.简')==='null')return'toast://未安装 云盘君.简';return'hiker://page/sou?rule=云盘君.简&p=fypage&hideSetting=true&searchTerms='+encodeURIComponent(id);},m.id)}]}};}
  function renderMovies(d,html,type,emptyText){var a=C.parseMovies(html,type),i;for(i=0;i<a.length;i++)d.push(movieCard(a[i]));if(!a.length)d.push({title:emptyText||'没有解析到影片',desc:'可尝试刷新，或从原站网页核对',url:'hiker://empty',col_type:'text_center_1',extra:{lineVisible:false}});return a.length;}
  function listError(d,msg,url){d.push(section('暂时无法读取',''));d.push({title:'页面读取失败',desc:msg||'JavBus 当前连接失败',url:url?'web://'+url:'hiker://empty',col_type:'text_center_1',extra:{lineVisible:false}});}
  function actorCard(a){return{title:a.name||a.id,desc:C.typeName(a.type),img:a.img,pic_url:a.img,url:actorUrl(a),col_type:'card_pic_3',extra:{pageTitle:a.name||a.id,lineVisible:false}};}
  function clickableProp(d,icon,label,p,type){if(!p||!p.name)return;var pi=p.path||C.pathInfo(p.href);d.push({title:icon+' '+label+' · '+p.name,url:page('javbusFilter',{type:pi.type||type,kind:pi.kind,id:pi.id,name:p.name}),col_type:'flex_button',extra:{lineVisible:false}});}
  function playbackButtons(d,code){var ps=[{id:'missav',name:'MissAV'},{id:'123av',name:'123AV'},{id:'jable',name:'Jable'}];for(var i=0;i<ps.length;i++){var p=ps[i];d.push({title:'▶ '+p.name,url:C.playbackUrl(p.id,code),col_type:'text_3',extra:{lineVisible:false,pageTitle:p.name+' · '+code}});}}
  function sortTabs(d,sort){var xs=[['大小↓','size_desc'],['大小↑','size_asc'],['日期↓','date_desc'],['日期↑','date_asc']];for(var i=0;i<xs.length;i++)(function(x){d.push({title:activeTitle(x[0],sort===x[1]),url:$('#noLoading#').lazyRule(function(v){putMyVar('javbus_mag_sort',v);refreshPage(false);return'hiker://empty';},x[1]),col_type:'scroll_button',extra:{lineVisible:false}});})(xs[i]);}
  function magnetRows(d,detail){var sort=getMyVar('javbus_mag_sort','size_desc');sortTabs(d,sort);var ms=C.magnets(detail,sort);if(!ms.length){d.push({title:'暂无磁力资源',desc:detail.gid?'当前影片未返回磁力，或 AJAX 接口暂不可用':'详情页未取得 GID/UC，磁力接口无法请求',url:'hiker://empty',col_type:'text_center_1',extra:{lineVisible:false}});return 0;}for(var i=0;i<ms.length;i++){var m=ms[i],tag=(m.hd?'高清 ':'')+(m.sub?'字幕 ':'');d.push({title:'🧲 '+(tag?'【'+tag.replace(/\s+$/,'')+'】 ':'')+(m.title||detail.id),desc:[m.size,m.date].filter(function(x){return!!x;}).join(' · ')+'\n点击复制磁力 · 长按调用 123云盘 / 磁力君 / 云盘君',url:'copy://'+m.link,col_type:'text_1',extra:{lineVisible:false,longClick:C.magnetLongClicks(m.link,detail.id)}});}return ms.length;}

  /* Verified JavBus actress list contract: /actresses/{page}, .item a, .photo-info span, .photo-frame img. */
  C.actressUrl=function(type,pageNo){var p=C.typePrefix(type),n=Number(pageNo||1);return C.base+p+'/actresses/'+n;};
  C.parseActors=function(html,type){var nodes=[],out=[],seen={};try{nodes=pdfa(html,'#waterfall&&.item')||[];}catch(e){nodes=[];}if(!nodes.length){try{nodes=pdfa(html,'.item')||[];}catch(e2){nodes=[];}}for(var i=0;i<nodes.length;i++){var href='',img='',name='';try{href=C.abs(pdfh(nodes[i],'a&&href')||'',C.base);img=pdfh(nodes[i],'.photo-frame&&img&&src')||pdfh(nodes[i],'img&&src')||'';name=C.strip(pdfh(nodes[i],'.photo-info&&span&&Text')||pdfh(nodes[i],'.photo-info&&Text')||pdfh(nodes[i],'img&&title')||'');}catch(e3){}var pi=C.pathInfo(href);if(pi.kind!=='star'||!pi.id||seen[href])continue;seen[href]=1;out.push({id:pi.id,name:name||pi.id,img:C.image(img,href),href:href,type:pi.type||type||'normal'});}return out;};
  var oldActorProfile=C.parseActorProfile;
  C.parseActorProfile=function(html,id,type){var a=oldActorProfile(html,id,type)||{id:id,type:type||'normal',name:id,img:'',fields:[]};var ref=C.base+C.typePrefix(type)+'/star/'+id;if(!a.img)a.img=C.image(C.base+'/pics/actress/'+id+'_a.jpg',ref);if(!a.name||a.name===id){try{a.name=C.strip(pdfh(html,'#waterfall&&.avatar-box&&.photo-info&&.pb10&&Text')||pdfh(html,'.photo-info&&span&&Text')||id);}catch(e){a.name=id;}}if(!a.fields||!a.fields.length){a.fields=[];var labels=['生日','年齡','身高','胸圍','腰圍','臀圍','出生地','愛好'];for(var i=0;i<labels.length;i++){var re=new RegExp(labels[i]+'\\s*[:：]\\s*([^<\\r\\n]+)','i'),m=s(html).match(re);if(m&&m[1])a.fields.push(labels[i]+'：'+C.strip(m[1]));}}return a;};

  R.home=function(){var d=[],type=getMyVar('javbus_home_type',getItem('javbus_default_type','normal')||'normal'),pg=Number(MY_PAGE||1),url=C.listUrl(type,pg,'',''),html='';if(pg===1){setPageTitle('JavBus');typeTabsInline(d,'home',type);magnetToggle(d);searchBar(d,type);quickTools(d,type);d.push(section(C.typeName(type)+' · 最新影片',C.magMode()==='exist'?'仅显示有磁力资源':'显示全部影片'));}html=C.fetchHtml(url);if(!html){if(pg===1)listError(d,'无法连接 JavBus；旧版仍可从正式通道恢复',url);setResult(d);return;}renderMovies(d,html,type,'本页暂无影片');setResult(d);};

  R.search=function(){var d=[],kw=decodeURIComponent(getParam('kw','')||getMyVar('javbus_search_kw','')||''),type=currentType('search',getParam('type','normal')||'normal'),pg=Number(MY_PAGE||1);if(!kw&&typeof MY_KEYWORD!=='undefined')kw=String(MY_KEYWORD||'');kw=String(kw||'').trim();if(pg===1){setPageTitle('搜索');typeTabsInline(d,'search',type);magnetToggle(d);searchBar(d,type);d.push(section('搜索结果',kw||'未输入关键词'));}if(!kw){d.push({title:'请输入搜索关键词',url:'hiker://empty',col_type:'text_center_1'});setResult(d);return;}putMyVar('javbus_search_kw',kw);var url=C.searchUrl(type,kw,pg),html=C.fetchHtml(url);if(!html){listError(d,'搜索请求失败',url);setResult(d);return;}renderMovies(d,html,type,'没有找到匹配影片');setResult(d);};

  R.genres=function(){var d=[],type=currentType('genres',getParam('type','normal')||'normal'),url=C.genreUrl(type),html='';setPageTitle('分类');typeTabsInline(d,'genres',type);d.push(section(C.typeName(type)+'分类','切换有码 / 无码 / 欧美在当前页面刷新，不再叠加新页面'));html=C.fetchHtml(url);if(!html){listError(d,'分类页读取失败',url);setResult(d);return;}var a=C.parseGenres(html,type);for(var i=0;i<a.length;i++){var g=a[i];d.push({title:g.name,url:page('javbusFilter',{type:g.type||type,kind:'genre',id:g.id,name:g.name}),col_type:'flex_button',extra:{lineVisible:false}});}if(!a.length)d.push({title:'未解析到分类',desc:'当前网站结构可能已经变化，保留网页入口便于核对',url:'web://'+url,col_type:'text_center_1'});setResult(d);};

  R.actors=function(){var d=[],type=currentType('actors',getParam('type','normal')||'normal'),pg=Number(MY_PAGE||1),url=C.actressUrl(type,pg),html='';if(pg===1){setPageTitle('演员');typeTabsInline(d,'actors',type);d.push(section(C.typeName(type)+'演员','当前页切换分类；演员列表使用 JavBus /actresses/{page}'));}html=C.fetchHtml(url);if(!html){if(pg===1)listError(d,'演员页读取失败',url);setResult(d);return;}var a=C.parseActors(html,type);for(var i=0;i<a.length;i++)d.push(actorCard(a[i]));if(!a.length&&pg===1)d.push({title:'未解析到演员列表',desc:'可先从影片详情点击演员进入个人页',url:'web://'+url,col_type:'text_center_1'});setResult(d);};

  R.actor=function(){var d=[],id=getParam('id',''),type=getParam('type','normal')||'normal',pg=Number(MY_PAGE||1),url=C.listUrl(type,pg,'star',id),html=C.fetchHtml(url);if(!html){listError(d,'演员页面读取失败',url);setResult(d);return;}if(pg===1){var a=C.parseActorProfile(html,id,type),saved=C.isFav('actor',id),info=(a.fields||[]).join(' · ');setPageTitle(a.name||id);d.push({title:'👤 '+(a.name||id),desc:(C.typeName(type)+'演员')+(info?'\n'+info:''),img:a.img,pic_url:a.img,url:'hiker://empty',col_type:'movie_1_left_pic',extra:{lineVisible:false}});d.push({title:saved?'★ 已收藏':'☆ 收藏演员',url:$('#noLoading#').lazyRule(function(a){var J=$.require('javbus'),r=J.toggleActorFavorite(a);refreshPage(false);return'toast://'+(r?'已收藏演员':'已取消演员收藏');},a),col_type:'text_3',extra:{lineVisible:false}});d.push({title:'⧉ 复制姓名',url:'copy://'+(a.name||id),col_type:'text_3',extra:{lineVisible:false}});d.push({title:'🌐 原站页面',url:'web://'+url,col_type:'text_3',extra:{lineVisible:false}});d.push(section('出演作品','共用同一演员筛选结果，继续向下翻页'));}renderMovies(d,html,type,'暂无出演作品');setResult(d);};

  R.detail=function(){var d=[],id=decodeURIComponent(getParam('id','')||''),type=getParam('type','normal')||'normal';if(!id){d.push({title:'缺少影片番号',url:'hiker://empty',col_type:'text_center_1'});setResult(d);return;}var url=C.detailUrl(id),html=C.fetchHtml(url);if(!html){listError(d,'影片详情读取失败',url);setResult(d);return;}var x=C.parseDetail(html,id),saved=C.isFav('video',id),desc=[x.date,x.length?x.length+' 分钟':'',C.typeName(type)].filter(function(v){return!!v;}).join(' · ');setPageTitle(id);d.push({title:x.title||id,desc:desc,img:x.img,pic_url:x.img,url:'hiker://empty',col_type:'movie_1_vertical_pic_blur',extra:{lineVisible:false}});
    d.push({title:'▶ 在线播放',url:'select://'+JSON.stringify({title:'选择播放站点',options:['MissAV','123AV','Jable'],col:3,js:$.toString(function(id){var map={'MissAV':'missav','123AV':'123av','Jable':'jable'},J=$.require('javbus');return J.play(map[input],id);},id)}),col_type:'text_4',extra:{lineVisible:false}});
    d.push({title:'🧲 磁力资源',url:page('javbusMagnets',{id:id,type:type}),col_type:'text_4',extra:{lineVisible:false}});
    d.push({title:saved?'★ 已收藏':'☆ 收藏',url:$('#noLoading#').lazyRule(function(x,type){var J=$.require('javbus'),ok=J.toggleVideoFavorite({id:x.id,title:x.title,img:x.img,url:'https://www.javbus.com/'+x.id,type:type});refreshPage(false);return'toast://'+(ok?'影片已收藏':'已取消收藏');},x,type),col_type:'text_4',extra:{lineVisible:false}});
    d.push({title:'🌐 原站',url:'web://'+url,col_type:'text_4',extra:{lineVisible:false}});
    d.push({title:'⧉ '+id,url:'copy://'+id,col_type:'scroll_button',extra:{lineVisible:false}});if(x.date)d.push({title:'📅 '+x.date,url:'hiker://empty',col_type:'scroll_button',extra:{lineVisible:false}});if(x.length)d.push({title:'⏱ '+x.length+' 分钟',url:'hiker://empty',col_type:'scroll_button',extra:{lineVisible:false}});
    d.push(section('核心资料','点击厂商、系列、演员或标签继续筛选'));clickableProp(d,'🎥','导演',x.director,type);clickableProp(d,'🎬','制作商',x.studio,type);clickableProp(d,'🏷','发行商',x.label,type);clickableProp(d,'📚','系列',x.series,type);
    if(x.stars&&x.stars.length){d.push(section('演员',''));for(var i=0;i<x.stars.length;i++){var st=x.stars[i],pi=st.path||C.pathInfo(st.href);d.push({title:'👤 '+st.name,url:actorUrl({id:pi.id,name:st.name,type:pi.type||type}),col_type:'flex_button',extra:{lineVisible:false}});}}
    if(x.genres&&x.genres.length){d.push(section('标签',''));for(i=0;i<x.genres.length;i++){var g=x.genres[i],gp=g.path||C.pathInfo(g.href);d.push({title:'# '+g.name,url:page('javbusFilter',{type:gp.type||type,kind:'genre',id:gp.id,name:g.name}),col_type:'flex_button',extra:{lineVisible:false}});}}
    d.push(section('第三方在线播放','MissAV / 123AV / Jable 共用 JAV Playback Stable'));playbackButtons(d,id);
    if(x.samples&&x.samples.length){d.push(section('样品图',x.samples.length+' 张'));for(i=0;i<x.samples.length;i++){var sm=x.samples[i];d.push({title:sm.title,img:sm.thumb,pic_url:sm.thumb,url:'pics://'+sm.src,col_type:'pic_2',extra:{lineVisible:false}});}}
    d.push(section('磁力资源','顶部“🧲 磁力资源”可直接进入完整磁力页；这里保留快速预览'));var preview=C.magnets(x,'size_desc');if(preview.length){for(i=0;i<Math.min(preview.length,3);i++){var m=preview[i];d.push({title:'🧲 '+(m.title||id),desc:[m.size,m.date].filter(function(v){return!!v;}).join(' · ')+'\n点击复制 · 长按调用云盘工具',url:'copy://'+m.link,col_type:'text_1',extra:{lineVisible:false,longClick:C.magnetLongClicks(m.link,id)}});}if(preview.length>3)d.push({title:'查看全部 '+preview.length+' 条磁力 ›',url:page('javbusMagnets',{id:id,type:type}),col_type:'text_center_1',extra:{lineVisible:false}});}else d.push({title:'当前未取得磁力',desc:x.gid?'可进入磁力页重试并查看诊断':'详情未解析到 GID/UC',url:page('javbusMagnets',{id:id,type:type}),col_type:'text_center_1',extra:{lineVisible:false}});
    if(x.related&&x.related.length){d.push(section('相似影片',''));for(i=0;i<x.related.length;i++)d.push(movieCard({id:x.related[i].id,title:x.related[i].title,img:x.related[i].img,date:'',tags:[],href:x.related[i].href,type:type}));}
    setResult(d);
  };

  R.magnets=function(){var d=[],id=decodeURIComponent(getParam('id','')||''),type=getParam('type','normal')||'normal';setPageTitle('磁力 · '+id);if(!id){d.push({title:'缺少影片番号',url:'hiker://empty',col_type:'text_center_1'});setResult(d);return;}var url=C.detailUrl(id),html=C.fetchHtml(url);if(!html){listError(d,'影片详情读取失败，无法取得磁力参数',url);setResult(d);return;}var x=C.parseDetail(html,id);d.push(section('🧲 '+id,'点击磁力复制；长按可调用 123云盘 / 磁力君 / 云盘君'));magnetRows(d,x);setResult(d);};

  function bootAction(action){return $('#noLoading#').lazyRule(function(action){try{require('https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/javbus/bootstrap_test_v2.js?v=20002',{headers:{'Cache-Control':'no-cache'}},20002);var r=JavBusBoot[action]();if(action==='check')return'toast://'+(r.hasUpdate?('发现新版本 '+r.latest.version):('当前已是最新 '+r.current.version));if(r&&r.ok){refreshPage(false);return'toast://操作完成';}return'toast://'+String(r&&r.error||'操作失败');}catch(e){return'toast://'+String(e.message||e);}},action);}
  R.settings=function(){var d=[],def=getItem('javbus_default_type','normal')||'normal',mag=C.magMode();setPageTitle('JavBus 设置');d.push(section('浏览偏好',''));d.push({title:'默认首页 · '+C.typeName(def),url:'select://'+JSON.stringify({title:'默认首页',options:['有码','无码','欧美'],col:3,js:$.toString(function(){var m={'有码':'normal','无码':'uncensored','欧美':'western'};setItem('javbus_default_type',m[input]);putMyVar('javbus_home_type',m[input]);return'toast://默认首页已设为 '+input;})}),col_type:'text_1'});d.push({title:'影片范围 · '+(mag==='exist'?'只看有磁力':'全部影片'),url:'select://'+JSON.stringify({title:'影片范围',options:['全部影片','只看有磁力'],col:2,js:$.toString(function(){setItem('javbus_mag_mode',input==='只看有磁力'?'exist':'all');return'toast://已保存';})}),col_type:'text_1'});d.push(section('测试版维护','当前 2.0.0-alpha2 / Build 20002'));d.push({title:'检查更新',url:bootAction('check'),col_type:'text_1'});d.push({title:'更新到最新 Test',url:bootAction('update'),col_type:'text_1'});d.push({title:'回退上一 Test',url:bootAction('rollback'),col_type:'text_1'});d.push({title:'重新加载当前 Test',url:bootAction('reinstall'),col_type:'text_1'});d.push(section('说明',''));d.push({title:'alpha2 修复重点',desc:'演员列表按 /actresses/{page} 重新解析；有码/无码/欧美标签改为当前页刷新；搜索框显示右侧“搜索”；影片详情新增显眼磁力入口并重排；演员详情头像增加官网路径兜底；易失效图片图标改为文字/Emoji 原生按钮。',url:'hiker://empty',col_type:'long_text'});setResult(d);};

  R.module=function(){return{home:R.home,search:R.search,detail:R.detail,filter:R.filter,genres:R.genres,actors:R.actors,actor:R.actor,magnets:R.magnets,favorites:R.favorites,more:R.more,settings:R.settings,toggleVideoFavorite:R.toggleVideoFavorite,toggleActorFavorite:R.toggleActorFavorite,play:R.play};};
})();


/* module: alpha3Patch (apps/video/javbus/releases/2.0.0-alpha3/patch_alpha3.js) */
/* JavBus 2.0.0-alpha3 - magnet recovery + preview entry + official playback icon grid */
(function(){
  if(typeof JavBusCore!=='object'||typeof JavBusRemoteRuntime!=='object')throw new Error('JavBus alpha3 base runtime missing');
  var C=JavBusCore,R=JavBusRemoteRuntime;
  R.version='2.0.0-alpha3';R.build='2.0.0-alpha3';

  function s(v){return v===undefined||v===null?'':String(v);}
  function section(title,desc){return{title:'▌ '+title,desc:desc||'',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}
  function page(path,params){return C.page(path,params||{});}
  function htmlText(v){return C.strip(s(v).replace(/&nbsp;/ig,' ').replace(/&amp;/ig,'&').replace(/&#39;/ig,"'").replace(/&quot;/ig,'"'));}
  function decodeHtml(v){return s(v).replace(/&amp;/ig,'&').replace(/&#38;/ig,'&').replace(/&#x26;/ig,'&').replace(/&quot;/ig,'"').replace(/&#39;/ig,"'");}
  function jsVar(html,name){var re=new RegExp('var\\s+'+name+'\\s*=\\s*[\\"\\\']?([^;\\n\\r\\"\\\']+)[\\"\\\']?\\s*;','i'),m=s(html).match(re);return m&&m[1]?String(m[1]).replace(/\\\//g,'/').trim():'';}
  function sizeBytes(v){var m=s(v).replace(/,/g,'').match(/([0-9]+(?:\.[0-9]+)?)\s*(TB|GB|MB|KB|B)/i);if(!m)return 0;var n=parseFloat(m[1]),u=m[2].toUpperCase(),p={B:1,KB:1024,MB:1048576,GB:1073741824,TB:1099511627776};return n*(p[u]||1);}
  function officialImage(url,referer){return url+'@headers='+JSON.stringify({'User-Agent':C.ua,'Referer':referer||url});}

  var oldParseDetail=C.parseDetail;
  C.parseDetail=function(html,id){
    var x=oldParseDetail(html,id)||{id:id};
    var gid=jsVar(html,'gid'),uc=jsVar(html,'uc'),img=jsVar(html,'img');
    if(gid)x.gid=gid;
    if(uc!=='')x.uc=uc;
    x.magnetImg=img||x.rawImg||'';
    x.magnetSource='detail-vars';
    return x;
  };

  function parseMagnetRows(raw){
    raw=s(raw);var out=[],seen={},rows=raw.match(/<tr\b[\s\S]*?<\/tr>/ig)||[];
    for(var i=0;i<rows.length;i++){
      var row=rows[i],lm=row.match(/href=["'](magnet:\?[^"']+)["']/i);if(!lm)continue;
      var link=decodeHtml(lm[1]);if(!link||seen[link])continue;seen[link]=1;
      var tds=row.match(/<td\b[\s\S]*?<\/td>/ig)||[],title='',size='',date='';
      if(tds.length>0)title=htmlText(tds[0]).replace(/高清|字幕/g,'').replace(/\s+/g,' ').trim();
      if(tds.length>1)size=htmlText(tds[1]).replace(/\s+/g,' ').trim();
      if(tds.length>2)date=htmlText(tds[2]).replace(/\s+/g,' ').trim();
      if(!title){var dm=link.match(/[?&]dn=([^&]+)/i);if(dm){try{title=decodeURIComponent(dm[1].replace(/\+/g,' '));}catch(e){title=dm[1];}}}
      out.push({link:link,title:title||'磁力资源',size:size,date:date,bytes:sizeBytes(size),hd:/高清|FHD|(?:^|[_.-])HD(?:[_.-]|$)/i.test(row+' '+title),sub:/字幕|(?:^|[_.-])CH(?:[_.-]|$)|中文字幕/i.test(row+' '+title)});
    }
    if(!out.length){
      var re=/href=["'](magnet:\?[^"']+)["']/ig,m;while((m=re.exec(raw))){var l=decodeHtml(m[1]);if(!l||seen[l])continue;seen[l]=1;var dn='',dm=l.match(/[?&]dn=([^&]+)/i);if(dm){try{dn=decodeURIComponent(dm[1].replace(/\+/g,' '));}catch(e2){dn=dm[1];}}out.push({link:l,title:dn||'磁力资源',size:'',date:'',bytes:0,hd:/FHD|(?:^|[_.-])HD(?:[_.-]|$)/i.test(dn),sub:/(?:^|[_.-])CH(?:[_.-]|$)|字幕/i.test(dn)});}
    }
    return out;
  }
  function sortMagnets(list,sort){
    var a=(list||[]).slice();sort=sort||'size_desc';a.sort(function(x,y){if(sort.indexOf('date_')===0){var c=s(x.date).localeCompare(s(y.date));return sort==='date_asc'?c:-c;}var d=(x.bytes||0)-(y.bytes||0);return sort==='size_asc'?d:-d;});return a;
  }

  C.magnets=function(detail,sort){
    if(!detail)return[];
    var html=s(detail.html),gid=s(detail.gid||jsVar(html,'gid')),uc=s(detail.uc!==undefined?detail.uc:jsVar(html,'uc')),img=s(detail.magnetImg||jsVar(html,'img')||detail.rawImg||'');
    if(!gid||uc==='')return[];
    var api=C.base+'/ajax/uncledatoolsbyajax.php?gid='+encodeURIComponent(gid)+'&lang=zh&img='+encodeURIComponent(img)+'&uc='+encodeURIComponent(uc);
    var ref=C.detailUrl(detail.id),ua='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';
    var headers={'User-Agent':ua,'Accept':'text/html, */*; q=0.01','Accept-Language':'zh-CN,zh;q=0.9,en;q=0.7','Referer':ref,'Cookie':'existmag=all','X-Requested-With':'XMLHttpRequest'};
    var raw='';try{raw=s(fetch(api,{timeout:12000,headers:headers}));}catch(e){raw='';}
    var list=parseMagnetRows(raw);
    if(!list.length){try{var w=s(fetchCodeByWebView(api,{timeout:12000,headers:headers}));list=parseMagnetRows(w);}catch(e2){}}
    if(!list.length){try{var rendered=s(fetchCodeByWebView(ref,{timeout:15000,headers:{'User-Agent':ua,'Referer':C.base+'/','Cookie':'existmag=all'}}));list=parseMagnetRows(rendered);}catch(e3){}}
    detail.magnetDebug={gid:gid,uc:uc,img:img,api:api,rawLength:raw.length,count:list.length};
    return sortMagnets(list,sort);
  };

  C.magnetLongClicks=function(link,code){
    return [
      {title:'迅雷',js:$.toString(function(m){if(fetch('hiker://home@迅雷')==='null')return'toast://未安装 迅雷';return'hiker://page/diaoyong?rule=迅雷&page=fypage#'+m;},link)},
      {title:'PikPak',js:$.toString(function(m){if(fetch('hiker://home@PikPak')==='null')return'toast://未安装 PikPak';return'hiker://page/fxlj?rule=PikPak&realurl='+encodeURIComponent(m);},link)},
      {title:'123云盘',js:$.toString(function(m){if(fetch('hiker://home@123云盘')==='null')return'toast://未安装 123云盘';return'hiker://page/diaoyong?rule=123云盘&page=fypage&realurl='+encodeURIComponent(m);},link)},
      {title:'光鸭云盘',js:$.toString(function(m){if(fetch('hiker://home@光鸭云盘')==='null')return'toast://未安装 光鸭云盘';return'hiker://page/magnet?rule=光鸭云盘&realurl='+encodeURIComponent(m);},link)},
      {title:'复制磁力',js:$.toString(function(m){return'copy://'+m;},link)}
    ];
  };

  function playbackGrid(d,code){
    var ps=[
      {id:'missav',name:'MissAV',icon:'https://missav.live/favicon.ico',ref:'https://missav.live/'},
      {id:'123av',name:'123AV',icon:'https://123av.com/favicon.ico',ref:'https://123av.com/'},
      {id:'jable',name:'Jable',icon:'https://jable.tv/favicon.ico',ref:'https://jable.tv/'}
    ];
    for(var i=0;i<ps.length;i++){var p=ps[i];d.push({title:p.name,img:officialImage(p.icon,p.ref),pic_url:officialImage(p.icon,p.ref),url:C.playbackUrl(p.id,code),col_type:'icon_3',extra:{lineVisible:false,pageTitle:p.name+' · '+code}});}
  }
  function clickableProp(d,icon,label,p,type){if(!p||!p.name)return;var pi=p.path||C.pathInfo(p.href);d.push({title:icon+' '+label+' · '+p.name,url:page('javbusFilter',{type:pi.type||type,kind:pi.kind,id:pi.id,name:p.name}),col_type:'flex_button',extra:{lineVisible:false}});}
  function actorUrl(a){return page('javbusActor',{id:a.id,type:a.type||'normal'});}
  function movieUrl(m){return page('javbusDetail',{id:m.id,type:m.type||'normal'});}
  function movieCard(m){var tags=(m.tags||[]).join(' · '),desc=[m.id,m.date,tags].filter(function(x){return!!x;}).join(' · ');return{title:m.title||m.id,desc:desc,img:m.img,pic_url:m.img,url:movieUrl(m),col_type:'movie_3',extra:{pageTitle:m.id||m.title,lineVisible:false}};}
  function sortTabs(d,sort){var xs=[['大小↓','size_desc'],['大小↑','size_asc'],['日期↓','date_desc'],['日期↑','date_asc']];for(var i=0;i<xs.length;i++)(function(x){d.push({title:(sort===x[1]?'““””<b><font color=#E75480>'+x[0]+'</font></b>':x[0]),url:$('#noLoading#').lazyRule(function(v){putMyVar('javbus_mag_sort',v);refreshPage(false);return'hiker://empty';},x[1]),col_type:'scroll_button',extra:{lineVisible:false}});})(xs[i]);}
  function magnetRows(d,detail,limit){var sort=getMyVar('javbus_mag_sort','size_desc');sortTabs(d,sort);var ms=C.magnets(detail,sort),max=limit?Math.min(limit,ms.length):ms.length;if(!ms.length){var dbg=detail.magnetDebug||{};d.push({title:'暂无磁力资源',desc:'JavBus 原站有磁力时这里也应返回。当前参数：gid='+s(dbg.gid||detail.gid)+' · uc='+s(dbg.uc||detail.uc)+' · img='+(dbg.img?'已取得':'缺失')+' · AJAX '+s(dbg.rawLength||0)+'B',url:'web://'+C.detailUrl(detail.id),col_type:'text_center_1',extra:{lineVisible:false}});return 0;}for(var i=0;i<max;i++){var m=ms[i],tag=(m.hd?'高清 ':'')+(m.sub?'字幕 ':'');d.push({title:'🧲 '+(tag?'【'+tag.replace(/\s+$/,'')+'】 ':'')+(m.title||detail.id),desc:[m.size,m.date].filter(function(x){return!!x;}).join(' · ')+'\n点击复制 · 长按：迅雷 / PikPak / 123云盘 / 光鸭云盘',url:'copy://'+m.link,col_type:'text_1',extra:{lineVisible:false,longClick:C.magnetLongClicks(m.link,detail.id)}});}return ms.length;}

  R.preview=function(){var d=[],id=decodeURIComponent(getParam('id','')||''),type=getParam('type','normal')||'normal';setPageTitle('预览 · '+id);if(!id){d.push({title:'缺少影片番号',url:'hiker://empty',col_type:'text_center_1'});setResult(d);return;}var url=C.detailUrl(id),html=C.fetchHtml(url);if(!html){d.push({title:'预览图读取失败',url:'web://'+url,col_type:'text_center_1'});setResult(d);return;}var x=C.parseDetail(html,id);d.push(section('🖼 '+id,(x.samples||[]).length+' 张预览图'));if(!x.samples||!x.samples.length){d.push({title:'暂无预览图',url:'web://'+url,col_type:'text_center_1'});setResult(d);return;}for(var i=0;i<x.samples.length;i++){var sm=x.samples[i];d.push({title:sm.title||('预览 '+(i+1)),img:sm.thumb,pic_url:sm.thumb,url:'pics://'+sm.src,col_type:'pic_1_full',extra:{lineVisible:false}});}setResult(d);};

  R.detail=function(){
    var d=[],id=decodeURIComponent(getParam('id','')||''),type=getParam('type','normal')||'normal';if(!id){d.push({title:'缺少影片番号',url:'hiker://empty',col_type:'text_center_1'});setResult(d);return;}
    var url=C.detailUrl(id),html=C.fetchHtml(url);if(!html){d.push({title:'影片详情读取失败',url:'web://'+url,col_type:'text_center_1'});setResult(d);return;}
    var x=C.parseDetail(html,id),saved=C.isFav('video',id),desc=[x.date,x.length?x.length+' 分钟':'',C.typeName(type)].filter(function(v){return!!v;}).join(' · '),i;
    setPageTitle(id);
    d.push({title:x.title||id,desc:desc,img:x.img,pic_url:x.img,url:'hiker://empty',col_type:'movie_1_vertical_pic_blur',extra:{lineVisible:false}});
    d.push({title:'🧲 磁力',url:page('javbusMagnets',{id:id,type:type}),col_type:'text_4',extra:{lineVisible:false}});
    d.push({title:'🖼 预览'+((x.samples&&x.samples.length)?' '+x.samples.length:'') ,url:page('javbusPreview',{id:id,type:type}),col_type:'text_4',extra:{lineVisible:false}});
    d.push({title:saved?'★ 已收藏':'☆ 收藏',url:$('#noLoading#').lazyRule(function(x,type){var J=$.require('javbus'),ok=J.toggleVideoFavorite({id:x.id,title:x.title,img:x.img,url:'https://www.javbus.com/'+x.id,type:type});refreshPage(false);return'toast://'+(ok?'影片已收藏':'已取消收藏');},x,type),col_type:'text_4',extra:{lineVisible:false}});
    d.push({title:'🌐 原站',url:'web://'+url,col_type:'text_4',extra:{lineVisible:false}});

    d.push(section('第三方在线播放','使用原站图标 · MissAV / 123AV / Jable'));playbackGrid(d,id);
    d.push({title:'⧉ '+id,url:'copy://'+id,col_type:'scroll_button',extra:{lineVisible:false}});if(x.date)d.push({title:'📅 '+x.date,url:'hiker://empty',col_type:'scroll_button',extra:{lineVisible:false}});if(x.length)d.push({title:'⏱ '+x.length+' 分钟',url:'hiker://empty',col_type:'scroll_button',extra:{lineVisible:false}});

    d.push(section('核心资料','点击厂商、系列、演员或标签继续筛选'));clickableProp(d,'🎥','导演',x.director,type);clickableProp(d,'🎬','制作商',x.studio,type);clickableProp(d,'🏷','发行商',x.label,type);clickableProp(d,'📚','系列',x.series,type);
    if(x.stars&&x.stars.length){d.push(section('演员',''));for(i=0;i<x.stars.length;i++){var st=x.stars[i],pi=st.path||C.pathInfo(st.href);d.push({title:'👤 '+st.name,url:actorUrl({id:pi.id,name:st.name,type:pi.type||type}),col_type:'flex_button',extra:{lineVisible:false}});}}
    if(x.genres&&x.genres.length){d.push(section('标签',''));for(i=0;i<x.genres.length;i++){var g=x.genres[i],gp=g.path||C.pathInfo(g.href);d.push({title:'# '+g.name,url:page('javbusFilter',{type:gp.type||type,kind:'genre',id:gp.id,name:g.name}),col_type:'flex_button',extra:{lineVisible:false}});}}

    if(x.samples&&x.samples.length){d.push(section('预览图','顶部“🖼 预览”可打开完整预览页'));for(i=0;i<Math.min(4,x.samples.length);i++){var sm=x.samples[i];d.push({title:sm.title,img:sm.thumb,pic_url:sm.thumb,url:'pics://'+sm.src,col_type:'pic_2',extra:{lineVisible:false}});}if(x.samples.length>4)d.push({title:'查看全部 '+x.samples.length+' 张预览 ›',url:page('javbusPreview',{id:id,type:type}),col_type:'text_center_1',extra:{lineVisible:false}});}
    d.push(section('磁力资源','顶部“🧲 磁力”进入完整列表；这里预览前 3 条'));var total=magnetRows(d,x,3);if(total>3)d.push({title:'查看全部 '+total+' 条磁力 ›',url:page('javbusMagnets',{id:id,type:type}),col_type:'text_center_1',extra:{lineVisible:false}});
    if(x.related&&x.related.length){d.push(section('相似影片',''));for(i=0;i<x.related.length;i++)d.push(movieCard({id:x.related[i].id,title:x.related[i].title,img:x.related[i].img,date:'',tags:[],href:x.related[i].href,type:type}));}
    setResult(d);
  };

  R.magnets=function(){var d=[],id=decodeURIComponent(getParam('id','')||''),type=getParam('type','normal')||'normal';setPageTitle('磁力 · '+id);if(!id){d.push({title:'缺少影片番号',url:'hiker://empty',col_type:'text_center_1'});setResult(d);return;}var url=C.detailUrl(id),html=C.fetchHtml(url);if(!html){d.push({title:'影片详情读取失败，无法取得磁力参数',url:'web://'+url,col_type:'text_center_1'});setResult(d);return;}var x=C.parseDetail(html,id);d.push(section('🧲 '+id,'点击复制；长按调用 迅雷 / PikPak / 123云盘 / 光鸭云盘'));magnetRows(d,x,0);setResult(d);};

  function bootAction3(action){return $('#noLoading#').lazyRule(function(action){try{require('https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/javbus/bootstrap_test_v3.js?v=20003',{headers:{'Cache-Control':'no-cache'}},20003);var r=JavBusBoot[action]();if(action==='check')return'toast://'+(r.hasUpdate?('发现新版本 '+r.latest.version):('当前已是最新 '+r.current.version));if(r&&r.ok){refreshPage(false);return'toast://操作完成';}return'toast://'+String(r&&r.error||'操作失败');}catch(e){return'toast://'+String(e.message||e);}},action);}
  R.settings=function(){var d=[],def=getItem('javbus_default_type','normal')||'normal',mag=C.magMode();setPageTitle('JavBus 设置');d.push(section('浏览偏好',''));d.push({title:'默认首页 · '+C.typeName(def),url:'select://'+JSON.stringify({title:'默认首页',options:['有码','无码','欧美'],col:3,js:$.toString(function(){var m={'有码':'normal','无码':'uncensored','欧美':'western'};setItem('javbus_default_type',m[input]);putMyVar('javbus_home_type',m[input]);return'toast://默认首页已设为 '+input;})}),col_type:'text_1'});d.push({title:'影片范围 · '+(mag==='exist'?'只看有磁力':'全部影片'),url:'select://'+JSON.stringify({title:'影片范围',options:['全部影片','只看有磁力'],col:2,js:$.toString(function(){setItem('javbus_mag_mode',input==='只看有磁力'?'exist':'all');return'toast://已保存';})}),col_type:'text_1'});d.push(section('测试版维护','当前 2.0.0-alpha3 / Build 20003'));d.push({title:'检查更新',url:bootAction3('check'),col_type:'text_1'});d.push({title:'更新到最新 Test',url:bootAction3('update'),col_type:'text_1'});d.push({title:'回退上一 Test',url:bootAction3('rollback'),col_type:'text_1'});d.push({title:'重新加载当前 Test',url:bootAction3('reinstall'),col_type:'text_1'});d.push(section('alpha3',''));d.push({title:'本轮重点',desc:'磁力改用详情源码 gid / uc / img 原始变量请求 JavBus AJAX，并加入 HTML 正则解析与 WebView 后级兜底；磁力长按固定为 迅雷 / PikPak / 123云盘 / 光鸭云盘；详情顶部增加完整预览入口；第三方在线播放改为 MissAV / 123AV / Jable 原站图标宫格。',url:'hiker://empty',col_type:'long_text'});setResult(d);};
  var oldModule=R.module;
  R.module=function(){var m=oldModule();m.detail=R.detail;m.magnets=R.magnets;m.preview=R.preview;m.settings=R.settings;return m;};
})();


/* module: alpha4Patch (apps/video/javbus/releases/2.0.0-alpha4/patch_alpha4.js) */
/* JavBus 2.0.0-alpha4 - original preview images + compact playback row */
(function(){
  if(typeof JavBusCore!=='object'||typeof JavBusRemoteRuntime!=='object')throw new Error('JavBus alpha4 base runtime missing');
  var C=JavBusCore,R=JavBusRemoteRuntime;
  R.version='2.0.0-alpha4';R.build='2.0.0-alpha4';

  function section(title,desc){return{title:'▌ '+title,desc:desc||'',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}
  function page(path,params){return C.page(path,params||{});}
  function actorUrl(a){return page('javbusActor',{id:a.id,type:a.type||'normal'});}
  function movieUrl(m){return page('javbusDetail',{id:m.id,type:m.type||'normal'});}
  function movieCard(m){var tags=(m.tags||[]).join(' · '),desc=[m.id,m.date,tags].filter(function(x){return!!x;}).join(' · ');return{title:m.title||m.id,desc:desc,img:m.img,pic_url:m.img,url:movieUrl(m),col_type:'movie_3',extra:{pageTitle:m.id||m.title,lineVisible:false}};}
  function clickableProp(d,icon,label,p,type){if(!p||!p.name)return;var pi=p.path||C.pathInfo(p.href);d.push({title:icon+' '+label+' · '+p.name,url:page('javbusFilter',{type:pi.type||type,kind:pi.kind,id:pi.id,name:p.name}),col_type:'flex_button',extra:{lineVisible:false}});}
  function siteImg(url,ref){return url+'@headers='+JSON.stringify({'User-Agent':C.ua,'Referer':ref||url});}
  function playbackCompact(d,code){
    var ps=[
      {id:'missav',name:'MissAV',icon:'https://missav.live/favicon.ico',ref:'https://missav.live/'},
      {id:'123av',name:'123AV',icon:'https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/shared/jav-playback/assets/123av.svg',ref:'https://raw.githubusercontent.com/'},
      {id:'jable',name:'Jable',icon:'https://jable.tv/favicon.ico',ref:'https://jable.tv/'}
    ];
    for(var i=0;i<ps.length;i++){var p=ps[i],im=siteImg(p.icon,p.ref);d.push({title:p.name,img:im,pic_url:im,url:C.playbackUrl(p.id,code),col_type:'icon_small_3',extra:{lineVisible:false,pageTitle:p.name+' · '+code}});}
  }
  function detailMagnetPreview(d,x,id,type){
    var ms=C.magnets(x,'size_desc');
    if(!ms.length){d.push({title:'当前未取得磁力',desc:'可进入完整磁力页重试',url:page('javbusMagnets',{id:id,type:type}),col_type:'text_center_1',extra:{lineVisible:false}});return;}
    for(var i=0;i<Math.min(3,ms.length);i++){var m=ms[i],tag=(m.hd?'高清 ':'')+(m.sub?'字幕 ':'');d.push({title:'🧲 '+(tag?'【'+tag.replace(/\s+$/,'')+'】 ':'')+(m.title||id),desc:[m.size,m.date].filter(function(v){return!!v;}).join(' · ')+'\n点击复制 · 长按调用云盘',url:'copy://'+m.link,col_type:'text_1',extra:{lineVisible:false,longClick:C.magnetLongClicks(m.link,id)}});}
    if(ms.length>3)d.push({title:'查看全部 '+ms.length+' 条磁力 ›',url:page('javbusMagnets',{id:id,type:type}),col_type:'text_center_1',extra:{lineVisible:false}});
  }

  R.preview=function(){
    var d=[],id=decodeURIComponent(getParam('id','')||''),type=getParam('type','normal')||'normal';setPageTitle('预览 · '+id);
    if(!id){d.push({title:'缺少影片番号',url:'hiker://empty',col_type:'text_center_1'});setResult(d);return;}
    var url=C.detailUrl(id),html=C.fetchHtml(url);if(!html){d.push({title:'预览图读取失败',url:'web://'+url,col_type:'text_center_1'});setResult(d);return;}
    var x=C.parseDetail(html,id);d.push(section('🖼 '+id,(x.samples||[]).length+' 张原图预览'));
    if(!x.samples||!x.samples.length){d.push({title:'暂无预览图',url:'web://'+url,col_type:'text_center_1'});setResult(d);return;}
    for(var i=0;i<x.samples.length;i++){var sm=x.samples[i],full=C.image(sm.src,C.detailUrl(id));d.push({title:sm.title||('预览 '+(i+1)),img:full,pic_url:full,url:'pics://'+sm.src,col_type:'pic_1_full',extra:{lineVisible:false}});}
    setResult(d);
  };

  R.detail=function(){
    var d=[],id=decodeURIComponent(getParam('id','')||''),type=getParam('type','normal')||'normal';
    if(!id){d.push({title:'缺少影片番号',url:'hiker://empty',col_type:'text_center_1'});setResult(d);return;}
    var url=C.detailUrl(id),html=C.fetchHtml(url);if(!html){d.push({title:'影片详情读取失败',url:'web://'+url,col_type:'text_center_1'});setResult(d);return;}
    var x=C.parseDetail(html,id),saved=C.isFav('video',id),desc=[x.date,x.length?x.length+' 分钟':'',C.typeName(type)].filter(function(v){return!!v;}).join(' · '),i;
    setPageTitle(id);
    d.push({title:x.title||id,desc:desc,img:x.img,pic_url:x.img,url:'hiker://empty',col_type:'movie_1_vertical_pic_blur',extra:{lineVisible:false}});
    d.push({title:'🧲 磁力',url:page('javbusMagnets',{id:id,type:type}),col_type:'text_4',extra:{lineVisible:false}});
    d.push({title:'🖼 预览'+((x.samples&&x.samples.length)?' '+x.samples.length:''),url:page('javbusPreview',{id:id,type:type}),col_type:'text_4',extra:{lineVisible:false}});
    d.push({title:saved?'★ 已收藏':'☆ 收藏',url:$('#noLoading#').lazyRule(function(x,type){var J=$.require('javbus'),ok=J.toggleVideoFavorite({id:x.id,title:x.title,img:x.img,url:'https://www.javbus.com/'+x.id,type:type});refreshPage(false);return'toast://'+(ok?'影片已收藏':'已取消收藏');},x,type),col_type:'text_4',extra:{lineVisible:false}});
    d.push({title:'🌐 原站',url:'web://'+url,col_type:'text_4',extra:{lineVisible:false}});

    d.push(section('第三方在线播放','选择线路'));playbackCompact(d,id);
    d.push({title:'⧉ '+id,url:'copy://'+id,col_type:'scroll_button',extra:{lineVisible:false}});if(x.date)d.push({title:'📅 '+x.date,url:'hiker://empty',col_type:'scroll_button',extra:{lineVisible:false}});if(x.length)d.push({title:'⏱ '+x.length+' 分钟',url:'hiker://empty',col_type:'scroll_button',extra:{lineVisible:false}});

    d.push(section('核心资料','点击厂商、系列、演员或标签继续筛选'));clickableProp(d,'🎥','导演',x.director,type);clickableProp(d,'🎬','制作商',x.studio,type);clickableProp(d,'🏷','发行商',x.label,type);clickableProp(d,'📚','系列',x.series,type);
    if(x.stars&&x.stars.length){d.push(section('演员',''));for(i=0;i<x.stars.length;i++){var st=x.stars[i],pi=st.path||C.pathInfo(st.href);d.push({title:'👤 '+st.name,url:actorUrl({id:pi.id,name:st.name,type:pi.type||type}),col_type:'flex_button',extra:{lineVisible:false}});}}
    if(x.genres&&x.genres.length){d.push(section('标签',''));for(i=0;i<x.genres.length;i++){var g=x.genres[i],gp=g.path||C.pathInfo(g.href);d.push({title:'# '+g.name,url:page('javbusFilter',{type:gp.type||type,kind:'genre',id:gp.id,name:g.name}),col_type:'flex_button',extra:{lineVisible:false}});}}

    if(x.samples&&x.samples.length){d.push(section('预览图','顶部“🖼 预览”可查看全部原图'));for(i=0;i<Math.min(4,x.samples.length);i++){var sm=x.samples[i];d.push({title:sm.title,img:sm.thumb,pic_url:sm.thumb,url:'pics://'+sm.src,col_type:'pic_2',extra:{lineVisible:false}});}if(x.samples.length>4)d.push({title:'查看全部 '+x.samples.length+' 张预览 ›',url:page('javbusPreview',{id:id,type:type}),col_type:'text_center_1',extra:{lineVisible:false}});}
    d.push(section('磁力资源','顶部“🧲 磁力”进入完整列表'));detailMagnetPreview(d,x,id,type);
    if(x.related&&x.related.length){d.push(section('相似影片',''));for(i=0;i<x.related.length;i++)d.push(movieCard({id:x.related[i].id,title:x.related[i].title,img:x.related[i].img,date:'',tags:[],href:x.related[i].href,type:type}));}
    setResult(d);
  };

  function bootAction4(action){return $('#noLoading#').lazyRule(function(action){try{require('https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/javbus/bootstrap_test_v4.js?v=20004',{headers:{'Cache-Control':'no-cache'}},20004);var r=JavBusBoot[action]();if(action==='check')return'toast://'+(r.hasUpdate?('发现新版本 '+r.latest.version):('当前已是最新 '+r.current.version));if(r&&r.ok){refreshPage(false);return'toast://操作完成';}return'toast://'+String(r&&r.error||'操作失败');}catch(e){return'toast://'+String(e.message||e);}},action);}
  R.settings=function(){var d=[],def=getItem('javbus_default_type','normal')||'normal',mag=C.magMode();setPageTitle('JavBus 设置');d.push(section('浏览偏好',''));d.push({title:'默认首页 · '+C.typeName(def),url:'select://'+JSON.stringify({title:'默认首页',options:['有码','无码','欧美'],col:3,js:$.toString(function(){var m={'有码':'normal','无码':'uncensored','欧美':'western'};setItem('javbus_default_type',m[input]);putMyVar('javbus_home_type',m[input]);return'toast://默认首页已设为 '+input;})}),col_type:'text_1'});d.push({title:'影片范围 · '+(mag==='exist'?'只看有磁力':'全部影片'),url:'select://'+JSON.stringify({title:'影片范围',options:['全部影片','只看有磁力'],col:2,js:$.toString(function(){setItem('javbus_mag_mode',input==='只看有磁力'?'exist':'all');return'toast://已保存';})}),col_type:'text_1'});d.push(section('测试版维护','当前 2.0.0-alpha4 / Build 20004'));d.push({title:'检查更新',url:bootAction4('check'),col_type:'text_1'});d.push({title:'更新到最新 Test',url:bootAction4('update'),col_type:'text_1'});d.push({title:'回退上一 Test',url:bootAction4('rollback'),col_type:'text_1'});d.push({title:'重新加载当前 Test',url:bootAction4('reinstall'),col_type:'text_1'});d.push(section('alpha4',''));d.push({title:'本轮重点',desc:'alpha3 实机已验证 JavBus 磁力恢复成功。本版不动磁力主链：独立预览页从缩略图改为直接加载 sample 原图；第三方在线播放由大块 icon_3 改为紧凑 icon_small_3，一行三列；123AV 使用共享 Playback SDK 已固定的仓库 SVG，避免 favicon 空白。',url:'hiker://empty',col_type:'long_text'});setResult(d);};

  var oldModule=R.module;
  R.module=function(){var m=oldModule();m.detail=R.detail;m.preview=R.preview;m.settings=R.settings;return m;};
})();


/* module: stablePatch (apps/video/javbus/releases/2.0.0/stable_patch.js) */
/* JavBus 2.0.0 Stable - domain failover + stable identity */
(function(){
  if(typeof JavBusCore!=='object'||typeof JavBusRemoteRuntime!=='object')throw new Error('JavBus stable base runtime missing');
  var C=JavBusCore,R=JavBusRemoteRuntime;
  R.version='2.0.0';R.build='2.0.0';C.version='2.0.0';C.build=20005;

  var STATIC_DOMAINS=['https://www.javbus.com','https://www.busjav.cyou','https://www.fanbus.bond','https://www.buscdn.bond'];
  var CONFIG_URL='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/javbus/domains.json';
  var ACTIVE_KEY='javbus_active_domain',CFG_KEY='javbus_domain_config_cache',CFG_TS_KEY='javbus_domain_config_ts';
  var oldFetchHtml=C.fetchHtml,oldFetchText=C.fetchText;

  function s(v){return v===undefined||v===null?'':String(v);}
  function normBase(v){v=s(v).trim().replace(/\/+$/,'');return /^https?:\/\/[^/]+$/i.test(v)?v:'';}
  function uniq(a){var o=[],m={};for(var i=0;i<a.length;i++){var x=normBase(a[i]);if(!x||m[x])continue;m[x]=1;o.push(x);}return o;}
  function parseCfg(raw){try{var j=JSON.parse(s(raw)),a=[];if(j.canonical)a.push(j.canonical);if(j.mirrors&&j.mirrors.length)a=a.concat(j.mirrors);return uniq(a);}catch(e){return[];}}
  function loadCfg(){
    var cached=getItem(CFG_KEY,''),ts=Number(getItem(CFG_TS_KEY,'0')||0),now=new Date().getTime(),list=parseCfg(cached);
    if(!list.length||now-ts>21600000){
      try{var raw=s(fetch(CONFIG_URL+'?_='+now,{timeout:5000,headers:{'Cache-Control':'no-cache'}})),fresh=parseCfg(raw);if(fresh.length){list=fresh;setItem(CFG_KEY,raw);setItem(CFG_TS_KEY,String(now));}}catch(e){}
    }
    return uniq(list.concat(STATIC_DOMAINS));
  }
  function allDomains(preferred){var a=[],stored=normBase(getItem(ACTIVE_KEY,''));if(preferred)a.push(preferred);if(stored)a.push(stored);a=a.concat(loadCfg());return uniq(a);}
  function siteRest(url){var m=s(url).match(/^https?:\/\/[^/]+([\s\S]*)$/i);return m?m[1]||'/':'';}
  function siteOrigin(url){var m=s(url).match(/^(https?:\/\/[^/]+)/i);return m?normBase(m[1]):'';}
  function looksValid(h){var t=s(h),l=t.toLowerCase();if(C.isBadHtml(t))return false;return l.indexOf('movie-box')>=0||l.indexOf('waterfall')>=0||l.indexOf('photo-info')>=0||l.indexOf('sample-waterfall')>=0||l.indexOf('/genre/')>=0||l.indexOf('/star/')>=0||l.indexOf('var gid')>=0||(l.indexOf('navbar')>=0&&l.indexOf('javbus')>=0)||/magnet:\?xt=urn:btih:/i.test(t);}
  function setActive(base){base=normBase(base);if(!base)return;C.base=base;setItem(ACTIVE_KEY,base);setItem('javbus_active_domain_at',String(new Date().getTime()));}
  function headersFor(url){var o=siteOrigin(url);return {'User-Agent':C.ua,'Referer':o?o+'/':C.base+'/','Cookie':C.cookie(),'Accept-Language':'zh-CN,zh;q=0.9,en;q=0.6'};}
  function fetchOne(url,timeout){
    var h='';try{h=s(fetch(url,{timeout:timeout||7000,headers:headersFor(url)}));}catch(e){h='';}
    if(!looksValid(h)&&typeof fetchCodeByWebView==='function'){try{h=s(fetchCodeByWebView(url,{timeout:10000,headers:headersFor(url)}));}catch(e2){}}
    return h;
  }

  C.domainConfigUrl=CONFIG_URL;
  C.domainCandidates=function(){return allDomains(C.base);};
  C.currentDomain=function(){return C.base;};
  C.resetDomain=function(){clearItem(ACTIVE_KEY);clearItem(CFG_TS_KEY);C.base=STATIC_DOMAINS[0];return C.base;};
  C.resolveBase=function(force){
    if(force)C.resetDomain();
    var list=allDomains(C.base),last='';
    for(var i=0;i<list.length;i++){
      var u=list[i]+'/';last=fetchOne(u,5000);
      if(looksValid(last)){setActive(list[i]);return list[i];}
    }
    return C.base;
  };

  var stored=normBase(getItem(ACTIVE_KEY,''));if(stored)C.base=stored;
  C.fetchHtml=function(url,timeout){
    var rest=siteRest(url),origin=siteOrigin(url),configured=allDomains('');
    if(!rest||!origin||configured.indexOf(origin)<0)return oldFetchHtml(url,timeout);
    var known=allDomains(origin),h='';
    for(var i=0;i<known.length;i++){
      var target=known[i]+rest;h=fetchOne(target,timeout||7000);
      if(looksValid(h)){setActive(known[i]);return h;}
    }
    return'';
  };
  C.fetchText=function(url,ref,timeout){
    var rest=siteRest(url),origin=siteOrigin(url),configured=allDomains('');if(!rest||!origin||configured.indexOf(origin)<0)return oldFetchText(url,ref,timeout);
    var list=allDomains(origin),raw='';for(var i=0;i<list.length;i++){var target=list[i]+rest;try{raw=s(fetch(target,{timeout:timeout||7000,headers:C.headers(ref?list[i]+siteRest(ref):target)}));}catch(e){raw='';}if(raw){setActive(list[i]);return raw;}}return'';
  };

  function section(title,desc){return{title:'▌ '+title,desc:desc||'',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}
  function stableBootAction(action){return $('#noLoading#').lazyRule(function(action){try{require('https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/javbus/bootstrap_stable_v1_b20005.js?v=20005',{headers:{'Cache-Control':'no-cache'}},20005);var r=JavBusBoot[action]();if(action==='check')return'toast://'+(r.hasUpdate?('发现新版本 '+r.latest.version):('当前已是最新 '+r.current.version));if(r&&r.ok){refreshPage(false);return'toast://操作完成';}return'toast://'+String(r&&r.error||'操作失败');}catch(e){return'toast://'+String(e.message||e);}},action);}
  R.settings=function(){
    var d=[],def=getItem('javbus_default_type','normal')||'normal',mag=C.magMode(),domains=C.domainCandidates();setPageTitle('JavBus 设置');
    d.push(section('浏览偏好',''));
    d.push({title:'默认首页 · '+C.typeName(def),url:'select://'+JSON.stringify({title:'默认首页',options:['有码','无码','欧美'],col:3,js:$.toString(function(){var m={'有码':'normal','无码':'uncensored','欧美':'western'};setItem('javbus_default_type',m[input]);putMyVar('javbus_home_type',m[input]);return'toast://默认首页已设为 '+input;})}),col_type:'text_1'});
    d.push({title:'影片范围 · '+(mag==='exist'?'只看有磁力':'全部影片'),url:'select://'+JSON.stringify({title:'影片范围',options:['全部影片','只看有磁力'],col:2,js:$.toString(function(){setItem('javbus_mag_mode',input==='只看有磁力'?'exist':'all');return'toast://已保存';})}),col_type:'text_1'});
    d.push(section('域名自动切换','当前：'+C.currentDomain()));
    d.push({title:'重新检测可用域名',desc:'当前域名访问失败时程序会自动按候选域名切换，并记住最后一次成功域名。',url:$('#noLoading#').lazyRule(function(){clearItem('javbus_active_domain');clearItem('javbus_domain_config_ts');refreshPage(false);return'toast://已重置，下一次请求将重新自动选择域名';}),col_type:'text_1',extra:{lineVisible:false}});
    d.push({title:'候选域名',desc:domains.join('\n'),url:'hiker://empty',col_type:'long_text',extra:{lineVisible:false}});
    d.push(section('正式版维护','当前 2.0.0 / Build 20005'));
    d.push({title:'检查更新',url:stableBootAction('check'),col_type:'text_1'});d.push({title:'更新到最新 Stable',url:stableBootAction('update'),col_type:'text_1'});d.push({title:'回退上一 Stable',url:stableBootAction('rollback'),col_type:'text_1'});d.push({title:'重新加载当前 Stable',url:stableBootAction('reinstall'),col_type:'text_1'});
    d.push(section('说明',''));d.push({title:'JavBus 2.0.0',desc:'由重写 Test alpha4 晋级。保留已实机恢复的磁力链、演员/分类/搜索/预览/收藏和共享 JAV Playback；新增域名健康检查、自动故障切换、成功域名持久记忆与远程候选域名配置。旧 Apollo 本地规则不再属于正式运行链。',url:'hiker://empty',col_type:'long_text'});setResult(d);
  };

  var oldModule=R.module;
  R.module=function(){var m=oldModule();m.settings=R.settings;return m;};
})();


/* module: javPlaybackManager (shared/jav-playback/manager.js) */
/* Shared JAV Playback Manager - permanent entry */
var JAVPlaybackManager={
  base:'https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/shared/jav-playback/',
  load:function(channel){
    channel=channel||'stable';
    var metaRaw=fetch(this.base+'channels.json?_='+new Date().getTime(),{timeout:10000,headers:{'Cache-Control':'no-cache'}}),meta=JSON.parse(metaRaw),c=meta[channel]||meta.stable||meta.test;
    if(!c||!c.path)throw new Error('JAV Playback '+channel+' 通道不可用');
    var key='jav_playback_sdk_'+String(c.version||'').replace(/[^0-9A-Za-z_.-]/g,'_'),src=getItem(key,'');
    if(!src){src=fetch(this.base+c.path,{timeout:12000,headers:{'Cache-Control':'no-cache'}});if(!src||src.indexOf(String(c.version))<0)throw new Error('JAV Playback SDK下载失败');setItem(key,src);}
    eval(src);if(typeof JAVPlayback==='undefined'||String(JAVPlayback.version)!==String(c.version))throw new Error('JAV Playback SDK校验失败');
    JAVPlayback.channel=channel;JAVPlayback.managerUrl=this.base+'manager.js';return JAVPlayback;
  }
};


if(typeof JavBusRemoteRuntime==="undefined")throw new Error("本地模块未导出: JavBusRemoteRuntime");return (typeof JavBusRemoteRuntime.module==="function")?JavBusRemoteRuntime.module():JavBusRemoteRuntime;

})()
