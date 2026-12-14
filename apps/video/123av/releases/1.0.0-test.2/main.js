// 123AV | 海阔原生中文界面
(function(){
 var base='https://123av.com',empty='hiker://empty',gold='#BE531A',ns='av123.';
 var groups=[
 ['发现',[['新发布','new'],['热门','hot'],['最近添加','recent'],['全部影片','all']]],
 ['趋势',[['今天','all','today'],['本周','all','week'],['本月','all','month']]],
 ['类型',[['有码','censored'],['无码','uncensored'],['无码泄露','uncensored-leaked']]],
 ['集合',[['全部类别','genres'],['演员','actresses'],['制作商','makers'],['系列','series']]],
 ['业余',[['SIRO','tags/siro'],['LUXU','tags/259luxu'],['200GANA','tags/200gana'],['PRESTIGE','tags/prestige-premium'],['ORECO','tags/230oreco'],['S-CUTE','makers/s-cute'],['ARA','tags/261ara'],['390JAC','tags/390jac']]],
 ['无码厂牌',[['FC2','makers/fc2'],['HEYZO','makers/heyzo'],['1pondo','makers/1pondo'],['Caribbeancom','makers/caribbeancom'],['10musume','makers/10musume'],['Pacopacomama','makers/pacopacomama'],['Tokyo Hot','makers/tokyo-hot'],['XXX-AV','makers/xxx-av']]]];
 var icons={"actor":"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","fav":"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","later":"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","history":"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"};
  function icon(k){
    try{
      var path=String(getPath('hiker://files/tiankong/123AV/icons/'+k+'-10001.png')).replace(/^file:\/\//,'');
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
 function clean(s){return String(s||'').replace(/<[^>]*>/g,' ').replace(/&lt;/g,'小于').replace(/&gt;/g,'大于').replace(/&amp;/g,'&').replace(/&#0*39;|&apos;/g,"'").replace(/&quot;/g,'"').replace(/&nbsp;/g,' ').replace(/‘‘’’|[<>]/g,'').replace(/\s+/g,' ').trim();}
 function cap(s,re){return (re.exec(s)||[])[1]||'';}
 function txt(s,re){return clean(cap(s,re));}
 function body(html){return cap(String(html),/<main\b[^>]*>([\s\S]*?)<\/main>/i).replace(/<(script|style|svg|template)\b[^>]*>[\s\S]*?<\/\1>/gi,'');}
 function valid(p){return /^\/cn(?:\/(?:all|new|hot|recent|search|censored|uncensored|uncensored-leaked|(?:actresses|series|makers|genres|tags|v)(?:\/(?:[\w.-]|%[a-f0-9]{2})+)?))?$/i.test(p)&&!/\.\.|%2[ef]|%5c/i.test(p);}
 function img(s){return cap(s,/(https:\/\/icdn\.123av\.me\/(?:images|img2)\/[\w.\/%-]+(?:\?[\w.=&%-]+)?)/);}
 function addr(s,pg){
   if(!valid(s.path))throw Error('栏目地址无效');
   var q=[],f=s.f||{};
   Object.keys(f).forEach(function(k){if(/^(keyword|q|sort|height|cup|age|year|type|actress)$/.test(k)&&f[k])q.push(k+'='+encodeURIComponent(f[k]).replace(/'/g,'%27'));});
   if(pg>1)q.push('page='+pg);
   return base+s.path+(q.length?'?'+q.join('&'):'');
 }
 function opts(){return {headers:{'User-Agent':'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/126.0 Mobile Safari/537.36',Referer:base+'/cn'},timeout:9500};}
 function requestPage(s,pg){
   var raw=String(fetch(addr(s,pg),opts()));
   if(!body(raw))throw Error('站点暂未返回内容，请重试或查看原网页');
   return body(raw);
 }
 function matches(s,re,fn){var m;while((m=re.exec(s)))fn(m);}
 function cards(s){
   var list=[],seen={};
   matches(s,/<a class="card__cover" href="([^"]+)"[^>]*>([\s\S]*?)<\/a>([\s\S]*?)<a class="card__link"[^>]*>([\s\S]*?)<\/a>/g,function(m){
     if(valid(m[1])&&!seen[m[1]]){seen[m[1]]=1;list.push({path:m[1],title:clean(m[4]),pic:img(m[2]),desc:txt(m[2],/card__dur">([^<]+)/)});}
   });return list;
 }
 function actors(s){
   var list=[];
   matches(s,/<a class="actress__avatar" href="([^"]+)"([^>]*)>[\s\S]*?class="actress__name"[^>]*>([^<]+)<\/a>([\s\S]*?)<\/a>/g,function(m){
     if(valid(m[1]))list.push({path:m[1],title:clean(m[3]),pic:img(m[2]),desc:txt(m[4],/title="视频">([^<]+)/)+' 部'});
   });return list;
 }
 function directory(s){
   var list=[];
   matches(s,/<a class="(?:gchip|mcard|srow)" href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g,function(m){
     if(valid(m[1]))list.push({path:m[1],title:txt(m[2],/__name">([^<]+)/),desc:txt(m[2],/__(?:count|meta)">([^<]+)/)});
   });return list;
 }
 function facets(s){
   var out=[];
   matches(cap(s,/<form class="filters"[^>]*>([\s\S]*?)<\/form>/),/<input[^>]*name="(sort|height|cup|age|year|type|actress)" value="([^"]*)"([\s\S]*?)(?=<input|$)/g,function(m){
     var values=[];
     matches(m[3],/input\.value='([^']*)';[^>]*>([^<]+)<\/button>/g,function(a){values.push([a[1],clean(a[2])]);});
     if(values.length)out.push({key:m[1],active:m[2],values:values});
   });return out;
 }
 function episodes(s){
   var raw=cap(s,/player\(JSON\.parse\('([^']+)'/);
   try{return JSON.parse(JSON.parse('"'+raw+'"')).filter(function(e){return e&&/^https:\/\/(?:sadie-shop\.site|(?:[\w-]+\.)?123av\.com)\/e\/[\w-]+(?:\?[\w%=.&+-]+)?$/.test(e.url);});}catch(e){return [];}
 }
 function playback(e){
   // The embed query carries an image, not the media. Resolve the selected episode on each tap.
   var m=/^(https:\/\/(?:sadie-shop\.site|(?:[\w-]+\.)?123av\.com))\/e\/([\w-]+)(?:\?|$)/.exec(e.url);
   if(!m)return '';
   var origin=m[1],o=opts();
   o.headers.Referer=origin+'/e/'+m[2];o.headers.Accept='application/json';
   var data=JSON.parse(String(fetch(origin+'/stream?id='+m[2],o)));
   var url=data && data.status==='ok' && data.media && data.media.stream;
   if(typeof url!=='string'||!/^https:\/\/[a-z0-9-]+\.[a-z0-9-]+\.[a-z]{2,24}\/[\w./%+=-]+\.m3u8(?:\?[\w.=&%+/-]+)?$/i.test(url))return '';
   return url+';{Referer@'+origin+'/&&Origin@'+origin+'}#isVideo=true#';
 }
 function load(k){try{return JSON.parse(getItem(ns+k,'[]'))||[];}catch(e){return [];}}
 function save(k,a){setItem(ns+k,JSON.stringify(a));}
 function has(k,x){return load(k).some(function(t){return t.path===x.path;});}
 function remember(k,x,toggle){
   var a=load(k),rest=a.filter(function(y){return y.path!==x.path;});
   if(!toggle||rest.length===a.length)rest.unshift(x);
   save(k,k==='history'?rest.slice(0,120):rest);
 }
 function avatar(s){return img(cap(s,/class="ahero__avatar"([^>]*)>/));}
 function enrich(a){
   var cache=load('faces'),miss=[];
   a.forEach(function(x){
     var hit=cache.filter(function(y){return y.path===x.path;})[0];
     if(!x.pic&&hit)x.pic=hit.pic;
     if(!x.pic)miss.push(x);
   });
   if(miss.length)try{
     var req=miss.map(function(x){var o=opts();o.timeout=3500;return {url:addr(x,1),options:o};});
     var res=typeof batchFetch==='function'?batchFetch(req):req.map(function(r){try{return fetch(r.url,r.options);}catch(e){return '';}});
     miss.forEach(function(x,i){x.pic=avatar(String(res[i]||''));});
   }catch(ignore){}
   var fresh=a.filter(function(x){return x.pic;}).map(function(x){return {path:x.path,pic:x.pic};});
   if(fresh.length)save('faces',fresh.concat(cache.filter(function(y){return !fresh.some(function(x){return x.path===y.path;});})).slice(0,360));
 }
 function lazy(k,x){return $(empty+'#noLoading#').lazyRule(function(k,json){return $.require('ruleRepoCore').act(k,JSON.parse(json));},k,JSON.stringify(x||{}));}
 function link(s){
   s.slot=ns+'view.'+Date.now()+'_'+Math.floor(Math.random()*1e8);
   return $(empty+'?id='+s.slot+(s.kind==='video'?'':'&p=fypage')).rule(function(json){$.require('ruleRepoCore').open(JSON.parse(json));},JSON.stringify(s));
 }
 function go(slot,s){return slot?lazy('switch',{slot:slot,state:s}):link(s);}
 function feed(title,path){return {title:title,path:path,kind:'feed'};}
 function act(k,x){
   if(k==='accept'){setItem(ns+'adult','1');}
   else if(getItem(ns+'adult','')!=='1')return empty;
   else if(k==='pick')putMyVar(ns+'pick',String(x.i));
   else if(k==='cast'&&x.key.indexOf(ns+'cast.')===0)putMyVar(x.key,String(x.i));
   else if(k==='switch'){
     if(!/^av123\.view\.\d+_\d+$/.test(x.slot))return empty;
     putMyVar(x.slot,JSON.stringify(x.state));clearMyVar(x.slot+'.end');refreshPage(true);return empty;
   }else if(k==='movies'||k==='stars'||k==='later'){if(valid(x.path))remember(k,x,true);}
   else if(k==='clear'){
     if(getMyVar(ns+'confirm','')!=='yes'){putMyVar(ns+'confirm','yes');return 'toast://再次点击确认清空播放历史';}
     clearMyVar(ns+'confirm');save('history',[]);
   }else if(k==='play'){
     try{
       var e=episodes(requestPage(x.item,1))[x.index];
       if(!e)return 'toast://当前播放源不可用，请尝试原网页';
       var stream=playback(e);
       if(!stream)return 'toast://没有可用的视频流，请重试或打开原网页';
       remember('history',x.item,false);return stream;
     }catch(ignore){return 'toast://获取播放源失败，请重试';}
   }else if(k==='reset')setItem(ns+'adult','0');
   refreshPage(false);return empty;
 }
 function line(d){d.push({col_type:'line_blank'});}
 function head(d,t,url){d.push({title:'‘‘’’<font color="'+gold+'">▍</font><b>'+clean(t)+'</b>',url:url||empty,col_type:url?'text_icon':'text_1',pic_url:url?'hiker://images/icon_right5':''});}
 function btn(d,t,u,on,col){d.push({title:on?'‘‘’’<b><font color="'+(col?gold:'#FFFFFF')+'">'+clean(t)+'</font></b>':clean(t),col_type:col||'scroll_button',url:u,extra:on&&!col?{backgroundColor:gold,lineVisible:false}:{lineVisible:false}});}
 function homeNav(d){
   [['新片','new'],['热门','hot'],['最近','recent'],['演员','actresses'],['类别','genres'],['全部分类','']].forEach(function(a){
     btn(d,a[0],link(a[1]?feed(a[0],'/cn/'+a[1]):{kind:'catalog',title:'全部分类'}),false,'text_3');
   });line(d);
 }
 function searchBox(d,path,title){
   d.push({title:'搜索',desc:title||'搜索影片、番号或制作商',col_type:'input',extra:{titleVisible:true},
    url:$.toString(function(path){return $.require('ruleRepoCore').query(String(input||''),path);},path||'/cn/search')});
 }
 function query(q,path){
   q=q.trim().slice(0,70);if(!q)return 'toast://请输入关键词';
   var s=feed('搜索 · '+q,path||'/cn/search');s.f=s.path==='/cn/search'?{keyword:q}:{q:q};return link(s);
 }
 function movie(d,x){d.push({title:x.title,desc:x.desc,img:x.pic,pic_url:x.pic,url:link({kind:'video',item:x}),col_type:x.pic?'movie_2':'text_2'});}
 function face(d,x,slot){
   var s=feed(x.title,x.path);s.item=x;
   d.push({title:x.title.split(' (')[0],desc:x.desc||'',url:go(slot,s),img:x.pic||icon('actor'),pic_url:x.pic||icon('actor'),col_type:'icon_4'});
 }
 function fav(d,k,x,name){var on=has(k,x);btn(d,on?(k==='later'?'移出稍后看':'取消'+name):'＋ '+name,lazy(k,x),on);}
 function localMenu(d,slot,active){
   [['影片收藏','movies'],['演员收藏','stars'],['稍后看','later'],['历史','history']].forEach(function(a,i){
     var u=go(slot,{kind:'local',key:a[1],title:a[0]}),pic=!slot&&icon(['fav','actor','later','history'][i]);
     if(pic)d.push({title:a[0],img:pic,pic_url:pic,url:u,col_type:'icon_4'});
     else btn(d,a[0],u,active===a[1],'text_4');
   });line(d);
 }

 function home(d){
   head(d,'123AV   ·   发现');searchBox(d);homeNav(d);localMenu(d);
   var html=requestPage({path:'/cn'},1),featured=[];
   matches(html,/class="featured__poster">([\s\S]*?)class="card__link featured__link" href="([^"]+)"[^>]*>\s*<h2[^>]*>([^<]+)/g,function(m){
     if(valid(m[2]))featured.push({path:m[2],title:clean(m[3]),pic:img(m[1]),desc:txt(m[1],/featured__dur">([^<]+)/)});
   });
   if(featured.length){
     var i=Number(getMyVar(ns+'pick','0'))%featured.length,x=featured[i];
     d.push({img:x.pic,pic_url:x.pic,col_type:'pic_1_full',url:link({kind:'video',item:x})});
     btn(d,x.title+'  ·  '+x.desc,link({kind:'video',item:x}),true);
     btn(d,'换一部  ›',lazy('pick',{i:i+1}));line(d);
   }
   groups[1][1].forEach(function(a){btn(d,a[0]+'趋势',link({kind:'feed',path:'/cn/all',title:a[0]+'趋势',f:{sort:a[2]}}),false,'text_3');});
   matches(html,/<h2 class="section__title"><i><\/i>([^<]+)<\/h2>\s*<a class="section__all" href="([^"]+)"([\s\S]*?)<\/section>/g,function(m){
     if(!valid(m[2]))return;
     head(d,clean(m[1])+'  ·  查看全部',link(feed(clean(m[1]),m[2])));
     cards(m[3]).slice(0,6).forEach(function(x){movie(d,x);});
   });
   head(d,'显示与隐私',link({kind:'settings',title:'显示与隐私'}));
 }
 function catalog(d,s){
   groups.forEach(function(g){
     head(d,g[0]);g[1].forEach(function(a){
       var x=feed(a[0],'/cn/'+a[1]);x.fromCatalog=true;if(a[2])x.f={sort:a[2]};
       btn(d,a[0],go(s.slot,x),false,g[1].length===3?'text_3':'text_2');
     });line(d);
   });
 }
 function filters(d,s,html){
   facets(html).forEach(function(group){
     group.values.forEach(function(v){
       var next=JSON.parse(JSON.stringify(s));delete next.slot;
       next.f=next.f||{};next.f[group.key]=v[0];
       btn(d,v[1],v[0]===group.active?empty:go(s.slot,next),v[0]===group.active);
     });line(d);
   });
 }
 function list(d,s,pg){
   var key=s.slot+'.end',path=s.path,first=pg===1;
   if(first)clearMyVar(key);else if(pg>Number(getMyVar(key,'9999')))return;
   var html=requestPage(s,pg);
   if(!/rel="next"/.test(html))putMyVar(key,String(pg));
   if(first){
     if(/^\/cn\/actresses\//.test(path)){
       var star={title:txt(html,/<h1[^>]*>([^<]+)/)||s.title,path:path,pic:avatar(html)||(s.item||{}).pic};
       d.push({title:star.title,desc:txt(html,/ahero__meta">([^<]+)/),img:star.pic,pic_url:star.pic,col_type:'movie_1_left_pic',url:empty});
       fav(d,'stars',star,'收藏演员');btn(d,'演员收藏',link({kind:'local',key:'stars',title:'演员收藏'}));btn(d,'返回演员库',go(s.slot,feed('演员','/cn/actresses')));line(d);
     }
     if(/^\/cn\/(actresses|makers|series|genres)$/.test(path))searchBox(d,path,'搜索'+({genres:'类别',actresses:'演员',series:'系列',makers:'制作商'})[path.split('/')[2]]);
     if(s.f&&s.f.q)btn(d,'清除搜索',go(s.slot,feed(({genres:'类别',actresses:'演员',series:'系列',makers:'制作商'})[path.split('/')[2]],path)),true);
     var count=txt(html,/pagehead__count">([^<]+)/);
     head(d,s.title+(count?'  ·  '+count:''));
     filters(d,s,html);
   }
   var a;
   if(path==='/cn/actresses'){
     a=actors(html);a.forEach(function(x){face(d,x,null);});
   }else if(/^\/cn\/(genres|makers|series)$/.test(path)){
     a=directory(html);
     if(path==='/cn/genres'&&s.f&&s.f.q){
       a=a.filter(function(x){return x.title.toLowerCase().indexOf(s.f.q.toLowerCase())>=0;});
       if(first)head(d,'匹配 '+a.length+' 个类别');
     }
     a.forEach(function(x){d.push({title:x.title,desc:x.desc,col_type:path==='/cn/series'?'text_1':'text_2',url:go(s.slot,{kind:'feed',title:x.title,path:x.path,fromCatalog:s.fromCatalog})});});
   }else{
     a=cards(html);a.forEach(function(x){movie(d,x);});
   }
   if(!a.length&&first)d.push({title:'未找到内容，点击查看原网页',col_type:'text_1',url:addr(s,1)});
 }
 function detail(d,s){
   var item=s.item,html=requestPage(item,1),title=txt(html,/<h1 class="watch__title">([^<]+)/)||item.title;
   var x={path:item.path,title:title,pic:item.pic||img(cap(html,/<div class="player"([^>]+)>/)),desc:item.desc||''};
   setPageTitle(title.split(' — ')[0]);
   if(x.pic)d.push({img:x.pic,pic_url:x.pic,col_type:'pic_1_full',url:empty});
   var date=txt(html,/<dt>发布日期<\/dt>\s*<dd>([^<]+)/);
   d.push({title:title,desc:[date,x.desc].filter(Boolean).join(' · '),col_type:'text_1',url:empty});
   var eps=episodes(html);
   eps.forEach(function(e,i){
     var name=eps.length===1?'▶  立即播放':clean(e.name||e.number||String(i+1));
     d.push({title:name,col_type:eps.length===1||name.length>7?'text_center_1':'text_3',url:lazy('play',{item:x,index:i}),extra:{cls:'playlist',id:base+x.path+'#'+i,pageTitle:title,inheritTitle:false}});
   });
   if(!eps.length)head(d,'本页未识别到播放器，打开原网页',base+x.path);
   fav(d,'movies',x,'收藏影片');fav(d,'later',x,'稍后看');btn(d,'原网页',base+x.path);line(d);
   var stars=[],tags=[],seen={};
   matches(html,/<a class="(chip|watch__version)" href="([^"]+)"[^>]*>([^<]+)<\/a>/g,function(m){
     var p=m[2],v={path:p,title:clean(m[3])};
     if(!valid(p)||seen[p])return;seen[p]=1;
     if(p.indexOf('/cn/actresses/')===0)stars.push(v);
     else if(p.indexOf('/cn/v/')===0)btn(d,'其他版本 · '+v.title,link({kind:'video',item:v}));
     else tags.push(v);
   });
   if(stars.length){
     head(d,'出演  ·  '+stars.length);
     var key=ns+'cast.'+x.path,i=Number(getMyVar(key,'0'));if(i>=stars.length)i=0;
     var batch=stars.slice(i,i+8);enrich(batch);batch.forEach(function(t){face(d,t,null);});
     if(stars.length>8)btn(d,'换一组演员  ·  '+(Math.floor(i/8)+1)+' / '+Math.ceil(stars.length/8),lazy('cast',{key:key,i:i+8>=stars.length?0:i+8}),false,'text_center_1');
   }
   if(tags.length){head(d,'分类与标签');tags.forEach(function(t){btn(d,t.title,link(feed(t.title,t.path)));});line(d);}
   var desc=txt(html,/class="watch__desc-text"[^>]*>([\s\S]*?)<\/p>/);
   if(desc)d.push({title:desc,col_type:'long_text',url:empty});
   var related=cards(html).filter(function(t){return t.path!==x.path;});
   if(related.length){head(d,'相关推荐');related.forEach(function(t){movie(d,t);});}
 }
 function open(s){
   var d=[],pg=Math.max(1,parseInt(typeof MY_PAGE==='undefined'?1:MY_PAGE,10)||1);
   if(getItem(ns+'adult','')!=='1'){
     if(pg===1){head(d,'123AV  ·  年龄确认');d.push({title:'仅限年满 18 周岁者访问。未成年人请退出。确认只保存在本机，可在显示与隐私中重置。',col_type:'long_text',url:empty});btn(d,'我已满 18 周岁，进入',lazy('accept'),true);}
     setResult(d);return;
   }
   try{
     if(s.slot&&s.kind!=='video'){
       var slot=s.slot,current=getMyVar(slot,'');
       if(!current&&pg===1){
         putMyVar(slot,'{}');
         if(typeof addListener==='function')addListener('onClose',$.toString(function(k){clearMyVar(k);clearMyVar(k+'.end');},slot));
       }
       var state=JSON.parse(current||'{}');if(state.kind){s=state;s.slot=slot;}
     }
     if(pg===1&&s.title)setPageTitle(clean(s.title));
     if(s.kind==='home'&&pg===1)home(d);
     else if(s.kind==='video'&&pg===1)detail(d,s);
     else if(s.kind==='local'){
       var a=load(s.key);
       if(pg===1){
         localMenu(d,s.slot,s.key);head(d,s.title+'  ·  '+a.length);
         if(!a.length)head(d,'这里还没有记录');
         if(s.key==='history'&&a.length)btn(d,'清空播放历史',lazy('clear'));
       }
       a.slice((pg-1)*32,pg*32).forEach(function(x){if(s.key==='stars')face(d,x,null);else movie(d,x);});
     }else if(s.kind==='settings'&&pg===1){
       head(d,'重置本机年龄确认',lazy('reset'));head(d,'打开原网站',base+'/cn');
     }else if(s.kind==='feed'||s.kind==='catalog'){
       if(pg===1&&s.fromCatalog)btn(d,'‹ 返回分类目录',go(s.slot,{kind:'catalog',title:'全部分类'}),false,'text_center_1');
       if(s.kind==='feed')list(d,s,pg);else if(pg===1)catalog(d,s);
     }
   }catch(err){
     head(d,'加载失败，点击重试',lazy('retry'));
     var p=s.path||(s.item||{}).path||'/cn';if(valid(p))btn(d,'原网页',base+p);
   }
   setResult(d);
 }
 return {home:function(){open({kind:'home'});},open:open,act:act,query:query,
   search:function(){var q=String((typeof MY_KEYWORD==='undefined'?'':MY_KEYWORD)||getParam('kw')||'').trim().slice(0,70);
     if(!q){setResult([]);return;}open({kind:'feed',path:'/cn/search',f:{keyword:q},title:'搜索 · '+q,slot:ns+'view.0_'+q.split('').reduce(function(n,c){return (31*n+c.charCodeAt(0))>>>0;},0)});},
   cards:cards,actors:actors,facets:facets,body:body,episodes:episodes,directory:directory,addr:addr,groups:groups};
})()
