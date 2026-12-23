// 九色 · 海阔视界本地核心
(function(){
 var base='https://91porny.com',empty='hiker://empty',ns='jiuse.',color='#CC4168';
 var ua='Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/126.0 Mobile Safari/537.36';
 var icons={"grid":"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","rank":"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","trophy":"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","video":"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","mine":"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"};
  function icon(k){
    try{
      var path=String(getPath('hiker://files/tiankong/九色/icons/'+k+'-10001.png')).replace(/^file:\/\//,'');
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
 function cap(s,re){return (re.exec(s||'')||[])[1]||'';}
 function entities(s){
   return String(s||'').replace(/&amp;/gi,'&').replace(/&quot;|&#34;/gi,'"').replace(/&#0*39;|&apos;/gi,"'").replace(/&nbsp;|&#160;/gi,' ');
 }
 function clean(s){
   return entities(String(s||'').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,'').replace(/<[^>]+>/g,' '))
     .replace(/‘‘’’|““””|[<>]/g,'').replace(/\s+/g,' ').trim();
 }
 function decode(s){try{return decodeURIComponent(s);}catch(e){return s;}}
 function excluded(s){
   return /未成年|未滿18|未满18|幼童|幼女|儿童|小女孩|小学|小學|中学|初中|高中|学生妹|校园学生|萝莉|幼齿|(?:^|\D)1[0-7][岁歲]|偷拍|偷录|偷窺|窥拍|针孔|走光|外泄|泄漏|泄密|泄露|流出|灌醉|醉酒|下药|迷药|强迫|强上|强行|强制|不知情|熟睡|睡奸|迷奸|强奸|性侵|强暴|私拍|私密照|换脸|换臉|裸贷|报复|开盒|人肉搜索/.test(clean(s).replace(/\s/g,''));
 }
 function videoId(id){
   return /^\/(?:video\/view(?:hd)?\/[a-z0-9]+|videos\/view\/\d+\/[\w.-]+\/|vod\/view\/[\w-]+)$/i.test(id)&&id.indexOf('/..')<0&&id.indexOf('/./')<0;
 }
 function pagePath(p){
   return /^\/(?:video\/category\/[a-z-]+(?:\/\d+)?|videos\/(?:(?:categories\/[a-z-]+)|latest-updates|top-rated|most-popular)(?:\/\d+)?|vod(?:\/[\w%-]+)?(?:\?page=\d+)?|tags(?:\?page=\d+)?|author\/[\w%.-]+(?:\/\d+|\?page=\d+)?|search\?keywords=[^&#\s]+(?:&page=\d+)?)?$/.test(p)&&p.indexOf('/..')<0;
 }
 function headers(path){return {'User-Agent':ua,Referer:base+path,Origin:base};}
 function page(p){
   if(!pagePath(p)&&!videoId(p))throw Error('path');
   var hd=headers('/');
   if(videoId(p))hd['Cache-Control']='no-cache';
   var s=String(fetch(base+p,{headers:hd,timeout:10000})||'');
   if(!s||/<title>[^<]*(?:Just a moment|Access denied|验证码|安全验证|Forbidden)/i.test(s))throw Error('network');
   return s.replace(/<!--[\s\S]*?-->/g,'').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,'');
 }
 function asset(s,media){
   var u=entities(s).trim().replace(/^\/\//,'https://');
   if(!/^https:\/\/[a-z0-9.-]+\/[^\s"'<>;{}#\\@]+$/i.test(u))return '';
   if(media)return /^https:\/\/(?:[\w-]+\.)*(?:jiuse3\.cloud|cdnkdjs\.com|91porny\.com)\/.+\.(?:mp4|m3u8)(?:\?|$)/i.test(u)?u:'';
   return /^https:\/\/(?:[\w-]+\.)*(?:ucloud165\.xyz|qiniuyun60\.xyz|vcloud18\.xyz|91porny\.com)\/.+\.(?:webp|png|jpe?g)(?:\?|$)/i.test(u)?u:'';
 }
 function cards(html){
   var out=[],seen={};
   html.split(/class=["']video-elem["']/i).slice(1).forEach(function(block){
     var s=block.slice(0,2200).split(/<\/small>\s*<\/div>\s*<\/div>/i)[0],first=s.split('</a>')[0];
     var id=cap(first,/\bhref=["']([^"']+)/i);
     if(!videoId(id)||seen[id])return;
     var a=cap(s,/(<a\b[^>]*class=["']title\b[^>]*>[\s\S]*?<\/a>)/i),title=clean(a);
     if(!title||cap(a,/\bhref=["']([^"']+)/i)!==id||excluded(title))return;
     var img=asset(cap(first,/<img\b[^>]*?\s(?:data-)?src=["']([^"']+)/i)||cap(first,/background-image:\s*url\(\s*['"]?([^'")]+)/i));
     var author=cap(s,/(<a\b[^>]*href=["']\/author\/[^>]+>[\s\S]*?<\/a>)/i);
     var path=cap(author,/href=["']([^"']+)/),meta=clean(s.split('</a>').slice(2).join('</a>'));
     seen[id]=1;
     out.push({id:id,title:title,img:img,duration:clean(cap(first,/class=["']layer["'][^>]*>([^<]+)/i)),
       badge:clean(cap(first,/class=["']vip-layer["'][^>]*>([^<]+)/i)),author:clean(author),authorPath:pagePath(path)?path:'',
       date:cap(meta,/(\d{4}-\d\d-\d\d)/),views:cap(meta,/([\d.,万亿]+\s*次(?:观看|播放))/)});
   });
   return out;
 }
 function links(html,re){
   var out=[],seen={},m,rx=/<a\b[^>]*?\shref=["'](\/[^"']+)["'][^>]*>([\s\S]*?)<\/a>/ig;
   while((m=rx.exec(html))){
     var p=entities(m[1]),label=clean(m[2].split(/<span\b/i)[0]);
     if(re.test(p)&&!seen[p]&&label&&!excluded(label)&&pagePath(p)){
       seen[p]=1;out.push([label,p]);
     }
   }
   return out;
 }
 function nextPage(html,path,pg){
   var next=path.replace(/[?&]page=\d+$/,'');
   if(/^\/videos?\//.test(next))next=next.replace(/\/\d+$/,'');
   var query=/^\/(?:vod|tags|search|author)\b/.test(path);
   var choices=[next+(query?(next.indexOf('?')>=0?'&':'?')+'page=':'/')+(pg+1)];
   if(/^\/author\//.test(path))choices.push(next+'/'+(pg+1));
   var hrefs=entities(html).match(/\bhref=["'][^"']+["']/ig)||[];
   for(var i=0;i<hrefs.length;i++){
     var p=hrefs[i].slice(6,-1);
     if(choices.indexOf(p)!==-1&&pagePath(p))return p;
   }
   return '';
 }
 function source(html){
   var tag=cap(html,/(<video\b[^>]*\sid=["']video-play["'][^>]*>)/i);
   return asset(cap(tag,/\sdata-src=["']([^"']+)/i),true);
 }
 function seconds(s){
   return /^\d+:\d\d(?::\d\d)?$/.test(s)?s.split(':').reduce(function(n,x){return n*60+Number(x);},0):0;
 }
 function streams(u,txt,expected){
   if(!/^#EXTM3U\b/.test(txt))return [];
   var out=[],re=/#EXT-X-STREAM-INF:([^\r\n]+)\s+([^#\s]+)/ig,m;
   while((m=re.exec(txt))){
     var h=Number(cap(m[1],/RESOLUTION=\d+x(\d+)/i)),p=m[2];
     if(!/^https?:|^\/\//i.test(p))p=(p[0]==='/'?cap(u,/^(https:\/\/[^/]+)/):u.split('?')[0].replace(/[^/]+$/,''))+p;
     p=asset(p,true);
     if(h&&p)out.push({url:p,name:h+'P',height:h});
   }
   if(out.length)return out.sort(function(a,b){return b.height-a.height;});
   if(/#EXT-X-STREAM-INF:/i.test(txt))return [{url:u,name:'自动画质'}];
   var total=0,inf=/#EXTINF:([\d.]+)/ig;
   while((m=inf.exec(txt)))total+=Number(m[1]);
   if(!total||(!expected&&total<=6)||(expected>15&&total<Math.min(30,expected*0.45)))return [];
   return [{url:u,name:'原站画质'}];
 }
 function play(x){
   if(!videoId(x.id)||excluded(x.title)||/会员|付费|VIP/i.test(x.badge))return empty;
   try{
     var u=source(page(x.id)),hd=headers(x.id);
     if(!u)return 'toast://未找到公开播放源，请查看原页';
     var lines=/\.mp4(?:\?|$)/i.test(u)?[{url:u,name:'MP4'}]:streams(u,String(fetch(u,{headers:hd,timeout:9000})||'').trim(),seconds(x.duration));
     if(!lines.length)return 'toast://清单异常或仅返回短片段，请查看原页';
     return JSON.stringify({urls:lines.map(function(z){return z.url+'#isVideo=true#';}),names:lines.map(function(z){return z.name;}),headers:lines.map(function(){return hd;})});
   }catch(e){return 'toast://播放源请求失败，请重试或查看原页';}
 }
 function array(s){try{var a=JSON.parse(s);return Array.isArray(a)?a:[];}catch(e){return [];}}
 function read(k){return array(getItem(ns+k,'[]')).filter(function(x){return x&&x.title&&videoId(x.id)&&!excluded(x.title);});}
 function remember(k,item){
   var a=read(k),rest=a.filter(function(x){return x.id!==item.id;});
   if(k==='history'||a.length===rest.length)rest.unshift(item);
   setItem(ns+k,JSON.stringify(k==='history'?rest.slice(0,120):rest));
 }
 function record(){return getItem(ns+'record','0')==='1';}
 function lazy(k,data){return $(empty+'#noLoading#').lazyRule(function(k,json){return $.require('ruleRepoCore').act(k,JSON.parse(json));},k,JSON.stringify(data||{}));}
 function link(state){
   state.slot=ns+'view.'+Date.now()+'_'+Math.floor(Math.random()*1e8);
   return $(empty+'?id='+state.slot+(state.kind==='detail'?'':'&p=fypage')).rule(function(json){$.require('ruleRepoCore').open(JSON.parse(json));},JSON.stringify(state));
 }
 function change(slot,s){return lazy('switch',{slot:slot,state:s});}
 function act(k,x){
   if(k==='accept')setItem(ns+'adult','1');
   else if(getItem(ns+'adult','')!=='1')return empty;
   else if(k==='play')return play(x);
   else if(k==='switch'){
     if(!/^jiuse\.(?:home|view\.\d+_\d+)$/.test(x.slot))return empty;
     putMyVar(x.slot,JSON.stringify(x.state));clearMyVar(x.slot+'.next');
   }else if(k==='favorite'&&videoId(x.id)&&!excluded(x.title))remember('favorites',x);
   else if(k==='record'||k==='layout')setItem(ns+k,getItem(ns+k,k==='record'?'0':'1')==='1'?'0':'1');
   else if(k==='reset'){setItem(ns+'adult','0');clearMyVar(ns+'home');}
   else if(k==='clear'){
     if(!/^(history|queries)$/.test(x.key))return empty;
     var key=ns+'clear.'+x.key;
     if(Number(getMyVar(key,'0'))<Date.now()){
       putMyVar(key,String(Date.now()+5000));return 'toast://5 秒内再点一次确认清空';
     }
     clearMyVar(key);setItem(ns+x.key,'[]');
   }
   refreshPage(k==='switch'||k==='retry'||k==='accept');return empty;
 }
 function head(d,title){
   d.push({title:'‘‘’’<font color="'+color+'">▍</font><b>'+clean(title)+'</b>',url:empty,col_type:'text_1',extra:{lineVisible:false}});
 }
 function btn(d,title,url,on,col){
   title=clean(title);
   d.push({title:on&&!col?'● '+title:on?'‘‘’’<b><font color="'+color+'">'+title+'</font></b>':title,url:url,col_type:col||'scroll_button',extra:{lineVisible:false,backgroundColor:on?'#FCE9EF':'#F5F5F7'}});
 }
 function text(d,s){d.push({title:s,url:empty,col_type:'long_text',extra:{lineVisible:false,textSize:16}});}
 function br(d){d.push({col_type:'blank_block'});}
 function feed(title,path){return {kind:'feed',title:title,path:path};}
 function query(input,slot){
   var q=clean(input).slice(0,80).replace(/[\uD800-\uDBFF]$/,'');
   if(!q||/^\.{1,2}$/.test(q)||excluded(q))return 'toast://请更换搜索词';
   var state={kind:'search',q:q,title:'搜索 · '+q};
   return slot?act('switch',{slot:slot,state:state}):link(state);
 }
 function searchBox(d,s){
   d.push({title:'搜索',desc:'搜索片名、作者或标签',col_type:'input',extra:{defaultValue:s.q||'',titleVisible:true},
     url:$.toString(function(slot){return $.require('ruleRepoCore').query(input,slot);},s.kind==='search'?s.slot:'')});
 }
 var tabs=[['推荐','/'],['最新','/video/category/latest'],['热播','/video/category/hot-list'],['高清','/video/category/hd'],['原创','/video/category/ori'],['精选','/video/category/recent-favorite'],['长片','/video/category/longer-list']];
 function card(d,x){
   if(!videoId(x.id)||excluded(x.title))return;
   var u=asset(x.img),cols=getItem(ns+'layout','1')==='1';
   if(u)u+='@Referer='+base+'/';
   var caption=[x.badge,x.duration];
   if(!cols)caption.push(x.date,x.views);
   d.push({title:clean(x.title),desc:caption.filter(Boolean).join(' · '),img:u,pic_url:u,col_type:cols?'movie_2':'movie_1_left_pic',url:link({kind:'detail',title:x.title,item:x}),extra:{lineVisible:false,pageTitle:x.title}});
 }
 function homeNav(d,s){
   searchBox(d,s);
   [['九色','video',feed('九色','/video/category/latest')],['蝌蚪','trophy',feed('蝌蚪','/videos/top-rated')],['精品','rank',feed('精品','/vod')],['标签','grid',{kind:'tags',title:'标签索引',path:'/tags'}],['我的','mine',{kind:'mine',title:'我的'}]].forEach(function(a){
     var u=icon(a[1]);d.push({title:a[0],pic_url:u,img:u,col_type:u?'icon_5':'scroll_button',url:link(a[2])});
   });
   tabs.forEach(function(t){btn(d,t[0],change(s.slot,{kind:'home',title:'九色',label:t[0],path:t[1]}),s.path===t[1]);});br(d);
 }
 function errorRow(d){
   head(d,'暂时无法加载');
   btn(d,'重新请求',lazy('retry'),true,'text_center_1');
 }
 function categories(d,s,html){
   var second=s.path.indexOf('/videos/')===0;
   var nav=html.replace(/<div\b[^>]*\sdata-href="(\/[^\"]+)"[^>]*>([^<]+)<\/div>/ig,'<a href="$1">$2</a>');
   var groups=links(nav,/^\/(?:video\/category\/[a-z-]+|videos\/categories\/[a-z-]+|vod\/[\w%-]+)$/);
   if(second)groups=[['最高评分','/videos/top-rated'],['最近更新','/videos/latest-updates'],['最受欢迎','/videos/most-popular']].concat(groups);
   if(s.path.indexOf('/vod')===0)groups.unshift(['全部','/vod']);
   if(!groups.length)return;
   groups.forEach(function(z){btn(d,z[0],change(s.slot,feed(z[0],z[1])),z[1]===s.path,'flex_button');});br(d);
 }
 function listing(d,s,pg){
   var key=s.slot+'.next',path=s.path||'/',q=s.q||'',next;
   if(pg>1){
     next=JSON.parse(getMyVar(key,'{}'));
     if(next.pg!==pg||!next.path)return;
     path=next.path;
   }else{
     clearMyVar(key);
     if(s.kind==='home')homeNav(d,s);
     if(s.kind==='search'){
       searchBox(d,s);
       if(!q||excluded(q)){head(d,'请更换搜索词');return;}
       path='/search?keywords='+encodeURIComponent(q);
       if(record()){
         var recent=array(getItem(ns+'queries','[]')).filter(function(v){return v!==q;});
         setItem(ns+'queries',JSON.stringify([q].concat(recent).slice(0,20)));
       }
     }
   }
   var requestPath=/^\/videos\/(?:latest-updates|most-popular|top-rated)$/.test(path)?path+'/1':path;
   var html=page(requestPath),tags=s.kind==='tags',items=tags?links(html,/^\/search\?keywords=[^&]+$/):cards(html);
   if(pg===1){
     if(s.kind==='feed'&&!/^\/author/.test(path))categories(d,s,html);
     if(path!=='/')head(d,s.label||s.title);
   }
   var stamp=items.map(function(x){return x.id||x[1];}).join(',');
   if(pg>1&&next.stamp===stamp&&stamp)return;
   var turn=nextPage(html,path,pg);
   if(turn)putMyVar(key,JSON.stringify({pg:pg+1,path:turn,stamp:stamp}));
   else clearMyVar(key);
   if(!items.length){
     if(!/video-elem|暂无|没有找到|没有搜索|搜索结果/.test(html))throw Error('html');
     text(d,'本页没有可显示的结果');return;
   }
   if(tags){
     items.forEach(function(z){var word=decode(z[1].split('=')[1].replace(/\+/g,' '));if(!excluded(word))btn(d,z[0],link({kind:'search',q:word,title:'搜索 · '+word}),false,'flex_button');});
   }else if(path==='/'){
     [['今日热播','/video/','/video/category/hot-list'],['精品推荐','/vod/','/vod'],['蝌蚪精选','/videos/','/videos/top-rated']].forEach(function(z){
       var list=items.filter(function(x){return x.id.indexOf(z[1])===0;});
       if(!list.length)return;
       head(d,z[0]);list.slice(0,6).forEach(function(x){card(d,x);});
       btn(d,'更多'+z[0]+'  ›',link(feed(z[0],z[2])),false,'text_center_1');br(d);
     });
   }else items.forEach(function(x){card(d,x);});
 }
 function detail(d,s){
   var x=s.item;
   if(!x||!videoId(x.id)||excluded(x.title))throw Error('item');
   if(record())remember('history',x);
   var fav=read('favorites').some(function(y){return y.id===x.id;});
   var html='',src='',u=asset(x.img),failed=false;
   try{html=page(x.id);src=source(html);}catch(e){failed=true;}
   var poster=asset(cap(html,/<video\b[^>]*\sdata-poster=["']([^"']+)/i));
   u=poster||u;
   if(u)u+='@Referer='+base+'/';
   var ready=src&&!/会员|付费|VIP/i.test(x.badge);
   var url=ready?lazy('play',x):lazy('retry');
   if(u)d.push({title:x.title,img:u,pic_url:u,col_type:'pic_1_full',url:url,extra:{lineVisible:false}});
   head(d,x.title);
   var meta=[x.badge,x.duration,x.date,x.views].filter(Boolean);
   if(meta.length)text(d,meta.join('   ·   '));
   if(ready)btn(d,'▶  播放    ·    '+(/\.mp4(?:\?|$)/i.test(src)?'MP4':'优先最高画质'),url,true,'text_center_1');
   else if(failed)errorRow(d);
   else text(d,/class=["']noticeLayer["'][\s\S]{0,420}(?:VIP|会员)/i.test(html)?'原站提示此版本需会员，请在原网页查看权限。':'当前页面未提供可用的公开播放源');
   btn(d,fav?'已收藏  ✓':'＋ 收藏',lazy('favorite',x),fav,'text_2');
   btn(d,'原网页',base+x.id,false,'text_2');
   if(x.author&&/^\/author\//.test(x.authorPath)&&pagePath(x.authorPath))btn(d,'作者  ·  '+x.author+'  ›',link(feed(x.author,x.authorPath)),false,'text_center_1');
   var related=cards(html).filter(function(y){return y.id!==x.id;});
   if(related.length){br(d);head(d,'相关推荐');related.forEach(function(y){card(d,y);});}
 }
 function mine(d,s,pg){
   var tab=s.tab||'favorites',fav=read('favorites'),history=read('history');
   if(pg===1){
     [['收藏 '+fav.length,'favorites'],['历史 '+history.length,'history'],['设置','settings']].forEach(function(a){
       btn(d,a[0],change(s.slot,{kind:'mine',title:'我的',tab:a[1]}),tab===a[1],'text_3');
     });
     if(tab==='settings'){
       head(d,'显示和隐私');
       btn(d,'列表样式 · '+(getItem(ns+'layout','1')==='1'?'双列封面':'左图列表'),lazy('layout'),false,'text_1');
       btn(d,'记录浏览与搜索 · '+(record()?'开启':'暂停'),lazy('record'),false,'text_1');
       btn(d,'清空浏览历史',lazy('clear',{key:'history'}),false,'text_2');
       btn(d,'清空搜索记录',lazy('clear',{key:'queries'}),false,'text_2');
       btn(d,'重置年龄确认',lazy('reset'),false,'text_1');
       head(d,'九色 · 1.0.0-test.1');return;
     }
     if(tab==='history'){
       var queries=array(getItem(ns+'queries','[]'));
       if(queries.length){
         head(d,'最近搜索');
         queries.forEach(function(q){btn(d,q,link({kind:'search',q:q,title:'搜索 · '+q}),false,'flex_button');});br(d);
       }
     }
   }
   if(tab==='settings')return;
   var a=tab==='favorites'?fav:history;
   if(!a.length&&pg===1)head(d,tab==='favorites'?'暂无收藏':'暂无浏览记录');
   a.slice((pg-1)*30,pg*30).forEach(function(x){card(d,x);});
 }
 function open(initial){
   var pg=Math.max(1,parseInt(typeof MY_PAGE==='undefined'?1:MY_PAGE,10)||1),s=initial,d=[],slot=s.slot;
   if(getItem(ns+'adult','')!=='1'){
     if(pg===1){
       head(d,'九色 · 年龄确认');
       text(d,'仅限年满 18 周岁者访问。确认结果保存在本机，可在「我的 → 设置」中重置。');
       btn(d,'我已满 18 周岁，进入',lazy('accept'),true,'text_center_1');
     }
     setResult(d);return;
   }
   try{
     var state=getMyVar(slot,'');
     if(!state&&pg===1&&slot!==ns+'home'){
       putMyVar(slot,'{}');
       if(typeof addListener==='function')addListener('onClose',$.toString(function(k){
         clearMyVar(k);clearMyVar(k+'.next');
       },slot));
     }
     var saved=JSON.parse(state||'{}');
     if(saved.kind){s=saved;s.slot=slot;}
     if(pg===1)setPageTitle(clean(s.title));
     if(s.kind==='mine')mine(d,s,pg);
     else if(s.kind==='detail'){if(pg===1)detail(d,s);}
     else listing(d,s,pg);
   }catch(e){
     errorRow(d);
   }
   setResult(d);
 }
 function home(){open({kind:'home',slot:ns+'home',title:'九色',path:tabs[0][1],label:'推荐'});}
 function search(){
   var q=clean(decode(String((typeof MY_KEYWORD==='undefined'?'':MY_KEYWORD)||getParam('kw')||''))).slice(0,80).replace(/[\uD800-\uDBFF]$/,'');
   if(!q||excluded(q)){setResult([]);return;}
   var id=q.split('').reduce(function(n,c){return (n*31+c.charCodeAt(0))>>>0;},0);
   open({kind:'search',q:q,title:'搜索 · '+q,slot:ns+'view.0_'+id});
 }
 return {home:home,open:open,search:search,act:act,query:query,cards:cards,source:source,streams:streams,nextPage:nextPage};
})()
