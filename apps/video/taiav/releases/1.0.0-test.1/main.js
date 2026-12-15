// TaiAV · 海阔本地小程序
(function(){
 var base='https://taiav.com',empty='hiker://empty',gold='#C04763',ns='taiav.';
 var icons={"actor":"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","fav":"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","later":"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","history":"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"};
  function icon(k){
    try{
      var path=String(getPath('hiker://files/tiankong/TaiAV/icons/'+k+'-10001.png')).replace(/^file:\/\//,'');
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
 function opts(){return {headers:{'User-Agent':'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/126.0 Mobile Safari/537.36',Referer:base+'/cn'},timeout:9500};}
 function valid(p){return /^\/(?:cn(?:\/(?:news|search|(?:tag|category)\/[^/?#;\\\s]{1,180}|(?:movie|play)\/[a-f0-9]{24}))?|hots|random|discover)$/.test(p);}
 function addr(s,pg){
   if(!valid(s.path))throw Error('path');
   var q=s.q?'q='+encodeURIComponent(s.q):'';
   if(pg>1)q+=(q?'&':'')+'page='+pg;
   return base+encodeURI(s.path)+(q?'?'+q:'');
 }
 function requestPage(s,pg){
   var h=String(fetch(addr(s,pg),opts())||'');
   if(!/movie-card|uk-heading-bullet|id="player"|<h1\b/.test(h))throw Error('page');
   return h;
 }
 function picture(u){
   return /^https:\/\/(?:[\w-]+\.)*(?:taiav\.com|louloufans\.net)\/[^;{}#\s"<>]+$/i.test(u)?u+'@Referer='+base+'/':'';
 }
 function cards(h,period){
   var rows=[],seen={};
   h.split(/<div\b(?=[^>]*class="movie-card")/i).slice(1).forEach(function(b){
     if(period&&cap(b,/data-date="(\w+)"/)!==period)return;
     var p=cap(b,/<a\b[^>]*href="([^"]+)"/),title=txt(b,/<h5\b[^>]*>([\s\S]*?)<\/h5>/i);
     if(!/^\/cn\/(movie|play)\//.test(p)||!valid(p)||seen[p]||!title)return;
     seen[p]=1;
     rows.push({path:p,title:title,pic:picture(cap(b,/<img\b[^>]*src="([^"]+)"/)),desc:p.indexOf('/play/')>0?'剧集':txt(b,/class="uk-tag uk-type rounded">([^<]+)/)});
   });
   return rows;
 }
 function tags(h){
   var out=[],seen={},r=/href="(\/cn\/(?:tag|category)\/[^"]+)"[^>]*>([^<]+)</g,m;
   while((m=r.exec(h))){
     var p=m[1];try{p=decodeURIComponent(p);}catch(ignore){}
     if(valid(p)&&!seen[p]){seen[p]=1;var label=clean(m[2]);out.push(feed(label==='更多'?p.split('/').pop():label,p));}
   }
   return out;
 }
 function groups(h){
   var rows=[];
   h.split(/<h3\b[^>]*uk-heading-bullet[^>]*>/).slice(1).forEach(function(b){
     var items=tags(b.split(/<footer|id="offcanvas|<script/i)[0]);
     if(items.length)rows.push({name:clean(b.split('</h3>')[0]),items:items});
   });
   return rows;
 }
 function episodes(h,x){
   var r=/<a\b[^>]*href="\/(?:cn\/)?play\/([a-f0-9]{24})"[^>]*button-episode[^>]*>([^<]+)</g,m,a=[],seen={};
   while((m=r.exec(h)))if(!seen[m[1]]){seen[m[1]]=1;a.push({id:m[1],label:clean(m[2])});}
   return a.length?a:[{id:x.path.split('/').pop(),label:'正片'}];
 }
 function playback(id,path){
   if(!/^[a-f0-9]{24}$/.test(id)||!valid(path)||path.split('/').pop()!==id)return '';
   var o=opts();o.headers.Referer=base+path;
   var data=JSON.parse(fetch(base+'/api/getmovie?type=1280&id='+id,o)),u=String(data.m3u8||'');
   if(/^\/videos\//.test(u))u=base+u;
   if(!/^https:\/\/[\w.-]+\/[^;{}#\s"'<>]*\.m3u8(?:\?[^;{}#\s"'<>]*)?$/i.test(u))return '';
   return u+';{Referer@'+base+path+'}#isVideo=true#';
 }
 function load(k){try{return JSON.parse(getItem(ns+k,'[]'))||[];}catch(e){return [];}}
 function save(k,a){setItem(ns+k,JSON.stringify(a));}
 function has(k,x){return load(k).some(function(t){return t.path===x.path;});}
 function remember(k,x,toggle){
   var a=load(k),rest=a.filter(function(y){return y.path!==x.path;});
   if(!toggle||rest.length===a.length)rest.unshift(x);
   save(k,k==='history'?rest.slice(0,120):rest);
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
   else if(k==='pick'){putMyVar(ns+'pick',String(x.i));clearMyVar(ns+'news.end');}
   else if(k==='period')putMyVar(ns+'period',x.value);
   else if(k==='layout')setItem(ns+'layout',getItem(ns+'layout','grid')==='grid'?'wide':'grid');
   else if(k==='switch'){
     if(!/^taiav\.view\.\d+_\d+$/.test(x.slot))return empty;
     putMyVar(x.slot,JSON.stringify(x.state));clearMyVar(x.slot+'.end');refreshPage(true);return empty;
   }else if(k==='movies'||k==='tags'||k==='later'){if(valid(x.path))remember(k,x,true);}
   else if(k==='clear'){
     if(Number(getMyVar(ns+'confirm','0'))<Date.now()){putMyVar(ns+'confirm',String(Date.now()+5000));return 'toast://再次点击确认清空播放历史';}
     clearMyVar(ns+'confirm');save('history',[]);
   }else if(k==='play'){
     try{
       var stream=playback(x.id,x.item.path);
       if(!stream)return 'toast://没有可用的视频流，请重试或打开原网页';
       remember('history',x.item,false);return stream;
     }catch(ignore){return 'toast://获取播放源失败，请重试';}
   }else if(k==='reset')setItem(ns+'adult','0');
   refreshPage(k==='pick'||k==='period'||k==='layout');return empty;
 }
 function line(d){d.push({col_type:'line_blank'});}
 function head(d,t,url){d.push({title:'‘‘’’<font color="'+gold+'">▍</font><b>'+clean(t)+'</b>',url:url||empty,col_type:url?'text_icon':'text_1',pic_url:url?'hiker://images/icon_right5':''});}
 function btn(d,t,u,on,col){d.push({title:on?'‘‘’’<b><font color="'+(col?gold:'#FFFFFF')+'">'+clean(t)+'</font></b>':clean(t),col_type:col||'scroll_button',url:u,extra:on&&!col?{backgroundColor:gold,lineVisible:false}:{lineVisible:false}});}
 function searchBox(d,path,title){
   d.push({title:'搜索',desc:title||'搜索影片、番号或制作商',col_type:'input',extra:{titleVisible:true},
    url:$.toString(function(path){return $.require('ruleRepoCore').query(String(input||''),path);},path||'/cn/search')});
 }
 function query(q,path){
   q=q.trim().slice(0,70);if(!q)return 'toast://请输入关键词';
   var s=feed('搜索 · '+q,path||'/cn/search');s.q=q;return link(s);
 }
 function fav(d,k,x,name){var on=has(k,x);btn(d,on?(k==='later'?'移出稍后看':'取消'+name):'＋ '+name,lazy(k,x),on);}
 var main=[['精选','/cn'],['最新','/cn/news'],['热门','/hots'],['随机','/random']];
 var ranks=[['周榜','week'],['月榜','month'],['年榜','year']];
 function menu(d,slot,active){
   [['收藏','movies','fav'],['稍后看','later','later'],['历史','history','history'],['订阅','tags','actor']].forEach(function(a){
     var u=go(slot,{kind:'local',key:a[1],title:a[0]}),pic=!slot&&icon(a[2]);
     if(pic)d.push({title:a[0],img:pic,pic_url:pic,url:u,col_type:'icon_4'});
     else btn(d,a[0],u,active===a[1],'text_4');
   });line(d);
 }
 function home(d,pg){
   var i=+getMyVar(ns+'pick','0')||0,s=feed(main[i][0],main[i][1]);
   if(pg===1){
     menu(d);
     searchBox(d,'','搜索影片、演员或关键词');
     main.forEach(function(a,n){btn(d,a[0],lazy('pick',{i:n}),i===n);});
     btn(d,'全部分类 ›',link({kind:'catalog',title:'分类与标签'}));btn(d,'显示与隐私',link({kind:'settings',title:'显示与隐私'}));line(d);
   }
   s.period=getMyVar(ns+'period','week');s.home=true;if(i===1)s.slot=ns+'news';list(d,s,pg);
 }
 function catalog(d,s){
   var key=s.slot+'.groups',a=JSON.parse(getMyVar(key,'[]')),i=s.group||0;
   if(!a.length){a=groups(requestPage({path:'/discover'},1));if(a.length)putMyVar(key,JSON.stringify(a));}
   if(!a[i])throw Error('catalog');
   a.forEach(function(x,n){btn(d,x.name,go(s.slot,{kind:'catalog',group:n,title:'分类与标签'}),n===i,'text_4');});
   line(d);head(d,a[i].name+'  ·  '+a[i].items.length);
   a[i].items.forEach(function(x){
     x.group=i;btn(d,x.title,go(s.slot,x),false,x.title.length>12?'text_1':'text_2');
   });
 }
 function show(d,x,rank){
   var wide=getItem(ns+'layout','grid')==='wide';
   d.push({title:(rank?'TOP '+rank+'  ·  ':'')+x.title,desc:x.desc||'',img:x.pic,pic_url:x.pic,
     url:link({kind:'video',item:x}),col_type:x.pic?(wide?'movie_1_left_pic':'movie_2'):'text_2'});
 }
 function list(d,s,pg){
   var hot=s.path==='/hots',period=hot?s.period||'week':'',single=hot||s.path==='/cn'||s.path==='/random';
   if(pg>1&&(single||s.slot&&pg>Number(getMyVar(s.slot+'.end','999999'))))return;
   if(pg===1){
     if(hot){ranks.forEach(function(x){btn(d,x[0],lazy('period',{value:x[1]}),period===x[1]);});line(d);}
     if(s.q)searchBox(d,'','更换关键词');
     if(s.path==='/random')btn(d,'换一批',lazy('retry'));
     if(/^\/cn\/(tag|category)\//.test(s.path)){
       btn(d,'‹ 分类目录',go(s.slot,{kind:'catalog',group:s.group||0,title:'分类与标签'}));
       fav(d,'tags',feed(s.title,s.path),'订阅');line(d);
     }
   }
   var h=requestPage(s,pg),rows=cards(h,period);
   if(pg===1&&s.slot)clearMyVar(s.slot+'.end');
   if(!single&&s.slot&&!new RegExp('[?&]page='+(pg+1)+'(?:&|")').test(h))putMyVar(s.slot+'.end',String(pg));
   if(!rows.length){if(pg===1)head(d,s.q?'没有匹配的影片，换个关键词试试':'暂无内容，点击重试',lazy('retry'));return;}
   if(pg===1){
     if(s.home){
       tags(h).filter(function(x){return x.path.indexOf('/category/')>=0;}).forEach(function(x){btn(d,x.title,link(x));});line(d);
     }
     head(d,s.title+'  ·  '+(getItem(ns+'layout','grid')==='grid'?'双列':'列表'),lazy('layout'));
   }
   function render(x,i){
     if(s.path==='/cn'&&i===0)d.push({title:x.title,desc:'精选推荐',pic_url:x.pic,img:x.pic,col_type:'movie_1_vertical_pic',url:link({kind:'video',item:x})});
     else show(d,x,hot?i+1:0);
   }
   if(s.path==='/cn'){
     var used={},n=0;
     h.split(/<h3[^>]*uk-heading-bullet[^>]*>/).forEach(function(block,i){
       var name=txt(block,/^([^<]+)<\/h3>/),a=cards(block).filter(function(x){return !used[x.path];});
       if(!a.length)return;
       if(i&&name){
         line(d);head(d,name+'   ›',link(feed(name,name==='最新更新'?'/cn/news':'/cn/category/'+name)));
       }
       a.forEach(function(x){used[x.path]=true;render(x,n++);});
     });
   }else rows.forEach(render);

 }
 function detail(d,s){
   var x=s.item,h=requestPage(x,1),b=h.split('<h1').pop().split('class="movie-card"')[0];
   if(h.indexOf('id="player"')<0)throw Error('player');
   var eps=episodes(h,x),date=cap(b,/class="time">(\d{4}-\d\d-\d\d)/);
   setPageTitle(x.title);
   d.push({title:x.title,desc:[date,eps.length>1?'共 '+eps.length+' 集':x.desc].filter(Boolean).join('  ·  '),pic_url:x.pic,img:x.pic,col_type:'movie_1_left_pic',url:'copy://'+x.title});
   fav(d,'movies',x,'收藏');fav(d,'later',x,'稍后看');btn(d,'原网页',base+x.path);line(d);
   head(d,eps.length>1?'选集':'在线播放');
   eps.forEach(function(e){
     var item={path:eps.length>1?'/cn/play/'+e.id:x.path,title:x.title,pic:x.pic,desc:eps.length>1?'第 '+e.label+' 集':x.desc};
     btn(d,eps.length>1?e.label:'▶  播放正片',lazy('play',{item:item,id:e.id}),item.path===x.path,eps.length>1?'text_4':'text_center_1');
     d[d.length-1].extra={id:'taiav_ep_'+e.id,cls:'playlist',pageTitle:x.title+' · '+e.label,inheritTitle:false};
   });
   var a=tags(b);if(a.length){line(d);head(d,'相关标签');a.forEach(function(t){btn(d,t.title,link(t));});}
   var rel=cards(h).filter(function(t){return t.path!==x.path;});
   if(rel.length){line(d);head(d,'相关推荐');rel.forEach(function(t){show(d,t);});}
 }
 function open(s){
   var d=[],pg=Math.max(1,parseInt(typeof MY_PAGE==='undefined'?1:MY_PAGE,10)||1);
   if(getItem(ns+'adult','')!=='1'){
     if(pg===1){head(d,'TaiAV  ·  年龄确认');d.push({title:'仅限年满 18 周岁者访问。未成年人请退出。确认只保存在本机，可在显示与隐私中重置。',col_type:'long_text',url:empty});btn(d,'我已满 18 周岁，进入',lazy('accept'),true);}
     setResult(d);return;
   }
   try{
     if(s.slot&&s.kind!=='video'){
       var slot=s.slot,current=getMyVar(slot,'');
       if(!current&&pg===1){
         putMyVar(slot,'{}');
         if(typeof addListener==='function')addListener('onClose',$.toString(function(k){clearMyVar(k);clearMyVar(k+'.end');clearMyVar(k+'.groups');},slot));
       }
       var state=JSON.parse(current||'{}');if(state.kind){s=state;s.slot=slot;}
     }
     if(pg===1&&s.title)setPageTitle(clean(s.title));
     if(s.kind==='home')home(d,pg);
     else if(s.kind==='video'&&pg===1)detail(d,s);
     else if(s.kind==='local'){
       var a=load(s.key);
       if(pg===1){
         menu(d,s.slot,s.key);head(d,s.title+'  ·  '+a.length);
         if(!a.length)head(d,'这里还没有记录');
         if(s.key==='history'&&a.length)btn(d,'清空播放历史',lazy('clear'));
       }
       a.slice((pg-1)*32,pg*32).forEach(function(x){if(s.key==='tags')btn(d,x.title,link(x),false,'text_2');else show(d,x);});
     }else if(s.kind==='settings'&&pg===1){
       head(d,'切换双列与列表',lazy('layout'));head(d,'重置年龄确认',lazy('reset'));head(d,'打开 TaiAV',base+'/cn');
     }else if(s.kind==='feed')list(d,s,pg);
     else if(s.kind==='catalog'&&pg===1)catalog(d,s);
   }catch(err){
     head(d,'加载失败，点击重试',lazy('retry'));
     var path=s.kind==='catalog'?'/discover':s.path||(s.item||{}).path||'/cn';if(valid(path))btn(d,'原网页',base+encodeURI(path));
   }
   setResult(d);
 }
 return {home:function(){open({kind:'home'});},open:open,act:act,query:query,
   search:function(){var q=String((typeof MY_KEYWORD==='undefined'?'':MY_KEYWORD)||getParam('kw')||'').trim().slice(0,70);
     if(!q){setResult([]);return;}open({kind:'feed',path:'/cn/search',q:q,title:'搜索 · '+q});},
   cards:cards,groups:groups,episodes:episodes,addr:addr,playback:playback};
})()
