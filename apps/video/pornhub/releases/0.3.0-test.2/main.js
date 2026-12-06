/* Tiankong Pornhub Local-First Test 0.3.0-test.1 (Build 10301) */

(function(){

/* module: core (apps/video/pornhub/releases/0.1.0-test.1/core.js) */
/* Pornhub Remote Core 0.1.0-test.1 - clean rewrite */
var PornhubCore=(function(){
  var C={};
  C.version='0.1.0-test.1';
  C.build=10101;
  C.defaultBase='https://www.pornhub.com';
  C.bootstrap='hiker://files/tiankong/Pornhub/main.js';
  C.ua='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/139.0 Safari/537.36';
  C.cachePrefix='ph_v1_';
  C.authCookieKey='ph_auth_cookie_v1';
  C.authEnabledKey='ph_auth_enabled_v1';
  C.accountNameKey='ph_account_name_v1';
  C.favoriteKey='ph_local_favorites_v1';
  C.historyKey='ph_local_history_v1';
  C.baseKey='ph_base_v1';
  C.maxLocalItems=80;
  C.brand='#ff9000';

  C.s=function(v){return v===undefined||v===null?'':String(v);};
  C.trim=function(v){return C.s(v).replace(/^\s+|\s+$/g,'');};
  C.clean=function(v){var s=C.s(v);if(s==='null'||s==='undefined')return'';return C.trim(s);};
  C.decode=function(v){return C.s(v).replace(/&amp;/ig,'&').replace(/&#38;/ig,'&').replace(/&quot;/ig,'"').replace(/&#39;|&apos;/ig,"'").replace(/&nbsp;/ig,' ').replace(/&lt;/ig,'<').replace(/&gt;/ig,'>').replace(/&#x27;/ig,"'");};
  C.strip=function(v){return C.trim(C.decode(C.s(v).replace(/<br\s*\/?\s*>/ig,'\n').replace(/<script\b[\s\S]*?<\/script>/ig,' ').replace(/<style\b[\s\S]*?<\/style>/ig,' ').replace(/<[^>]+>/g,' ')).replace(/\s+/g,' '));};
  C.base=function(){var b=C.trim(getItem(C.baseKey,C.defaultBase));if(!/^https?:\/\//i.test(b))b=C.defaultBase;return b.replace(/\/+$/,'');};
  C.origin=function(u){var m=C.s(u).match(/^(https?:\/\/[^\/]+)/i);return m?m[1]:C.base();};
  C.abs=function(u,base){u=C.decode(C.trim(u));base=base||C.base();if(!u)return'';u=u.replace(/\\\//g,'/');if(/^https?:\/\//i.test(u))return u;if(/^\/\//.test(u))return'https:'+u;if(/^data:/i.test(u)||/^javascript:/i.test(u)||u.charAt(0)==='#')return'';var o=C.origin(base);if(u.charAt(0)==='/')return o+u;if(u.charAt(0)==='?')return C.s(base).replace(/[?#].*$/,'')+u;return C.s(base).replace(/[?#].*$/,'').replace(/[^\/]*$/,'')+u;};
  C.q=function(v){return encodeURIComponent(C.s(v));};
  C.hash=function(s){s=C.s(s);var h=0,i;for(i=0;i<s.length;i++)h=((h<<5)-h+s.charCodeAt(i))|0;return Math.abs(h);};
  C.cacheKey=function(s){return C.cachePrefix+C.hash(s);};
  C.ruleTitle=function(){try{return MY_RULE&&MY_RULE.title?MY_RULE.title:'Pornhub';}catch(e){return'Pornhub';}};
  C.param=function(name,def){var u='';try{u=C.s(MY_URL);}catch(e){}var m=u.match(new RegExp('[?&]'+name+'=([^&#]*)'));if(!m)return def===undefined?'':def;try{return decodeURIComponent(m[1]);}catch(e2){return m[1];}};
  C.page=function(path,params){var a=['rule='+encodeURIComponent(C.ruleTitle()),'simple=true'];params=params||{};for(var k in params)if(params.hasOwnProperty(k)&&params[k]!==undefined&&params[k]!==null&&C.s(params[k])!=='')a.push(encodeURIComponent(k)+'='+encodeURIComponent(C.s(params[k])));return'hiker://page/'+path+'?'+a.join('&');};
  C.pageNo=function(){var p=1;try{p=parseInt(MY_PAGE||1,10)||1;}catch(e){p=parseInt(C.param('page','1'),10)||1;}return p;};
  C.queryPage=function(url,page){page=parseInt(page,10)||1;if(page<=1)return url;if(/[?&]page=\d+/i.test(url))return url.replace(/([?&]page=)\d+/i,'$1'+page);return url+(url.indexOf('?')>=0?'&':'?')+'page='+page;};
  C.form=function(o){var a=[];for(var k in o)if(o.hasOwnProperty(k)&&o[k]!==undefined&&o[k]!==null)a.push(encodeURIComponent(k)+'='+encodeURIComponent(C.s(o[k])));return a.join('&');};

  C.authEnabled=function(){return getItem(C.authEnabledKey,'0')==='1';};
  C.savedCookie=function(){return C.authEnabled()?C.clean(getItem(C.authCookieKey,'')):'';};
  C.headers=function(ref,auth,accept){var h={'User-Agent':C.ua,'Referer':ref||C.base()+'/','Accept':accept||'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8','Accept-Language':'en-US,en;q=0.9'};var cookie=auth?C.savedCookie():'';h.Cookie=cookie||'platform=pc';return h;};
  C.image=function(u,ref){u=C.abs(u,ref||C.base());if(!u)return'';return u+'@headers='+JSON.stringify({'User-Agent':C.ua,'Referer':ref||C.base()+'/'});};
  C.videoUrl=function(u,ref){u=C.clean(u);if(!u)return'';return u+';{Referer@'+(ref||C.base()+'/')+'&&User-Agent@Mozilla/5.0}#isVideo=true#';};
  C.isBad=function(body){var s=C.s(body),l=s.toLowerCase();return s.length<120||l.indexOf('just a moment')>=0||l.indexOf('cf-chl-')>=0||l.indexOf('attention required')>=0||l.indexOf('captcha')>=0&&s.length<5000;};
  C.fetchText=function(url,opt){opt=opt||{};var key=C.cacheKey((opt.auth?'auth:':'anon:')+url),tsKey=key+'_ts',now=new Date().getTime(),ttl=opt.ttl===undefined?5*60*1000:opt.ttl,old=getItem(key,''),ts=parseInt(getItem(tsKey,'0'),10)||0;if(!opt.force&&old&&now-ts<ttl)return old;var body='';try{body=C.s(fetch(url,{timeout:opt.timeout||10000,headers:C.headers(opt.ref||url,!!opt.auth,opt.accept)}));}catch(e){body='';}if(!C.isBad(body)){if(body.length<280000){setItem(key,body);setItem(tsKey,String(now));}return body;}return old||body;};
  C.fetchJson=function(url,opt){var s=C.fetchText(url,opt||{});try{return JSON.parse(s);}catch(e){return null;}};
  C.clearCache=function(){try{deleteCache();}catch(e){} return true;};

  C.meta=function(html,key){var s=C.s(html),k=key.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),re=new RegExp('<meta[^>]+(?:property|name)=["\\\']'+k+'["\\\'][^>]+content=["\\\']([^"\\\']+)["\\\']','i'),m=s.match(re);if(!m){re=new RegExp('<meta[^>]+content=["\\\']([^"\\\']+)["\\\'][^>]+(?:property|name)=["\\\']'+k+'["\\\']','i');m=s.match(re);}return m?C.decode(m[1]):'';};
  C.attr=function(tag,name){var m=C.s(tag).match(new RegExp('(?:^|\\s)'+name+'\\s*=\\s*["\\\']([^"\\\']*)["\\\']','i'));return m?C.decode(m[1]):'';};
  C.imgFrom=function(raw,base){var m=C.s(raw).match(/<img\b[^>]*(?:data-mediumthumb|data-thumb_url|data-src|data-original|data-lazy-src|src)\s*=\s*["']([^"']+)["'][^>]*>/i);return m?C.abs(m[1],base):'';};
  C.allAnchors=function(html,base){var s=C.s(html),out=[],re=/<a\b([^>]*)href\s*=\s*["']([^"']+)["']([^>]*)>([\s\S]*?)<\/a>/ig,m;while((m=re.exec(s))){var href=C.abs(m[2],base||C.base()),raw=m[0],text=C.strip(m[4]);if(!href)continue;out.push({href:href,raw:raw,text:text,title:C.attr(m[1]+' '+m[3],'title'),img:C.imgFrom(raw,href),index:m.index});}return out;};
  C.context=function(html,index,before,after){html=C.s(html);return html.substring(Math.max(0,index-(before||500)),Math.min(html.length,index+(after||1000)));};
  C.unique=function(items,key){var out=[],seen={},i,k;for(i=0;i<items.length;i++){k=key?key(items[i]):C.s(items[i]);if(!k||seen[k])continue;seen[k]=1;out.push(items[i]);}return out;};

  C.parseVideoCards=function(html,base){var s=C.s(html),a=C.allAnchors(s,base||C.base()),out=[],seen={},i,it,ctx,title,img,dur,views,u;for(i=0;i<a.length;i++){it=a[i];u=it.href;if(!/\/view_video\.php\?[^#]*viewkey=/i.test(u)||seen[u])continue;ctx=C.context(s,it.index,700,1500);title=C.clean(it.title||it.text);if(!title){var tm=ctx.match(/(?:title|alt)\s*=\s*["']([^"']{2,220})["']/i);if(tm)title=C.clean(C.decode(tm[1]));}img=it.img||C.imgFrom(ctx,u);if(!img){var im=ctx.match(/(?:data-mediumthumb|data-src|src)=["']([^"']+)["']/i);if(im)img=C.abs(im[1],u);}dur='';var dm=ctx.match(/<var[^>]+class=["'][^"']*duration[^"']*["'][^>]*>([^<]+)<\/var>/i)||ctx.match(/\b(\d{1,2}:\d{2}(?::\d{2})?)\b/);if(dm)dur=C.strip(dm[1]||dm[0]);views='';var vm=ctx.match(/class=["'][^"']*views[^"']*["'][\s\S]{0,180}?<var[^>]*>([^<]+)<\/var>/i);if(vm)views=C.strip(vm[1]);if(!title)title='Video';seen[u]=1;out.push({url:u,title:title,img:C.image(img,u),rawImg:img,duration:dur,views:views,desc:[dur,views?views+' views':''].filter(function(x){return!!x;}).join(' · ')});}return out;};
  C.parseShortCards=function(html,base){var s=C.s(html),a=C.allAnchors(s,base||C.base()),out=[],seen={},i,it,ctx,title,img;for(i=0;i<a.length;i++){it=a[i];if(!/\/short\//i.test(it.href)||seen[it.href])continue;ctx=C.context(s,it.index,500,1000);title=C.clean(it.title||it.text)||'Short';img=it.img||C.imgFrom(ctx,it.href);seen[it.href]=1;out.push({url:it.href,title:title,img:C.image(img,it.href),rawImg:img,desc:'Short'});}return out;};
  C.parseGifCards=function(html,base){var s=C.s(html),a=C.allAnchors(s,base||C.base()),out=[],seen={},i,it,ctx,title,img;for(i=0;i<a.length;i++){it=a[i];if(!/\/gif\/\d+/i.test(it.href)||seen[it.href])continue;ctx=C.context(s,it.index,500,1100);title=C.clean(it.title||it.text)||'GIF';img=it.img||C.imgFrom(ctx,it.href);seen[it.href]=1;out.push({url:it.href,title:title,img:C.image(img,it.href),rawImg:img,desc:'GIF'});}return out;};
  C.profileType=function(u){if(/\/pornstar\//i.test(u))return'pornstar';if(/\/model\//i.test(u))return'model';if(/\/channels\//i.test(u))return'channel';if(/\/users\//i.test(u))return'user';return'';};
  C.parseProfiles=function(html,base,onlyType){var s=C.s(html),a=C.allAnchors(s,base||C.base()),out=[],seen={},i,it,typ,ctx,name,img,desc;for(i=0;i<a.length;i++){it=a[i];typ=C.profileType(it.href);if(!typ||(onlyType&&typ!==onlyType)||seen[it.href])continue;ctx=C.context(s,it.index,600,1200);name=C.clean(it.title||it.text);if(!name||name.length>80){var nm=ctx.match(/(?:title|alt)\s*=\s*["']([^"']{2,100})["']/i);name=nm?C.clean(nm[1]):'';}img=it.img||C.imgFrom(ctx,it.href);if(!name||!img)continue;desc=typ;var sm=ctx.match(/([\d,.]+\s*(?:subscribers?|videos?|views?))/i);if(sm)desc+=' · '+C.strip(sm[1]);seen[it.href]=1;out.push({url:it.href,title:name,img:C.image(img,it.href),rawImg:img,type:typ,desc:desc});}return out;};
  C.parseGenericLinks=function(html,reFilter){var a=C.allAnchors(html,C.base()),out=[],seen={},i,n;for(i=0;i<a.length;i++){if(!reFilter.test(a[i].href))continue;n=C.clean(a[i].text||a[i].title);if(!n||n.length>60||seen[a[i].href])continue;seen[a[i].href]=1;out.push({name:n,url:a[i].href});}return out;};

  C.categories=function(force){var b=C.base(),j=C.fetchJson(b+'/webmasters/categories',{force:!!force,ttl:12*60*60*1000,accept:'application/json'}),out=[],i,x;if(j&&Object.prototype.toString.call(j.categories)==='[object Array]'){for(i=0;i<j.categories.length;i++){x=j.categories[i]||{};if(x.id!==undefined&&x.category)out.push({id:C.s(x.id),name:C.clean(x.category),url:b+'/video?c='+C.q(x.id)});}}if(out.length)return C.unique(out,function(v){return v.id||v.name;});var h=C.fetchText(b+'/categories',{force:!!force,ttl:60*60*1000}),a=C.allAnchors(h,b);for(i=0;i<a.length;i++){var m=a[i].href.match(/[?&]c=(\d+)/);var n=C.clean(a[i].text||a[i].title);if(m&&n&&n.length<80)out.push({id:m[1],name:n,url:a[i].href});else if(/\/categories\//i.test(a[i].href)&&n&&n.length<80)out.push({id:a[i].href,name:n,url:a[i].href});}return C.unique(out,function(v){return v.id+'|'+v.name;});};

  C.searchUrl=function(q,page,opt){opt=opt||{};var u=C.base()+'/video/search?search='+C.q(q);if(opt.o)u+='&o='+C.q(opt.o);if(opt.p)u+='&p='+C.q(opt.p);if(opt.min)u+='&duration_min='+C.q(opt.min);if(opt.max)u+='&duration_max='+C.q(opt.max);return C.queryPage(u,page);};
  C.searchVideos=function(q,page,opt){var u=C.searchUrl(q,page,opt),h=C.fetchText(u,{ttl:2*60*1000}),cards=C.parseVideoCards(h,u);if(cards.length)return{url:u,cards:cards,route:'html'};var api=C.base()+'/webmasters/search?search='+C.q(q)+'&thumbsize=medium&page='+(page||1);if(opt&&opt.o){var map={mr:'newest',mv:'mostviewed',tr:'rating'};if(map[opt.o])api+='&ordering='+map[opt.o];}var j=C.fetchJson(api,{ttl:2*60*1000,accept:'application/json'}),out=[],i,v;if(j&&Object.prototype.toString.call(j.videos)==='[object Array]'){for(i=0;i<j.videos.length;i++){v=j.videos[i]||{};out.push({url:C.clean(v.url),title:C.clean(v.title)||'Video',rawImg:C.clean(v.default_thumb||v.thumb),img:C.image(v.default_thumb||v.thumb,v.url||C.base()),duration:C.clean(v.duration),views:C.clean(v.views),desc:[C.clean(v.duration),C.clean(v.views)?C.clean(v.views)+' views':''].filter(function(z){return!!z;}).join(' · ')});}}return{url:u,cards:out,route:out.length?'webmasters':'empty'};};

  C.jsonBlock=function(s,start){s=C.s(s);var i=start;if(i<0)return'';while(i<s.length&&s.charAt(i)!=='[')i++;if(i>=s.length)return'';var depth=0,quote='',esc=false,j,ch;for(j=i;j<s.length;j++){ch=s.charAt(j);if(quote){if(esc)esc=false;else if(ch==='\\')esc=true;else if(ch===quote)quote='';continue;}if(ch==='"'||ch==="'"){quote=ch;continue;}if(ch==='[')depth++;else if(ch===']'){depth--;if(depth===0)return s.substring(i,j+1);}}return'';};
  C.mediaDefinitions=function(html){var s=C.s(html),keys=['"mediaDefinitions"','mediaDefinitions'],i,k,p,raw,j;for(i=0;i<keys.length;i++){k=keys[i];p=s.indexOf(k);if(p<0)continue;raw=C.jsonBlock(s,p+k.length);if(!raw)continue;try{j=JSON.parse(raw);if(Object.prototype.toString.call(j)==='[object Array]')return j;}catch(e){}}return[];};
  C.playSources=function(html){var defs=C.mediaDefinitions(html),out=[],seen={},i,x,u,q,f;for(i=0;i<defs.length;i++){x=defs[i]||{};u=C.clean(x.videoUrl||x.video_url||x.url);f=C.clean(x.format).toLowerCase();q=C.clean(x.quality||x.height);if(!u||seen[u])continue;if(f&&f!=='hls'&&u.indexOf('.m3u8')<0)continue;seen[u]=1;out.push({url:u,name:q?(q+'P'):'HLS',quality:parseInt(q,10)||0});}out.sort(function(a,b){return(b.quality||0)-(a.quality||0);});return out;};
  C.authorFrom=function(html){var a=C.allAnchors(html,C.base()),i,t;for(i=0;i<a.length;i++){t=C.profileType(a[i].href);if(t){var n=C.clean(a[i].text||a[i].title);if(n&&n.length<100)return{url:a[i].href,name:n,type:t,img:C.image(a[i].img,a[i].href)};}}return null;};
  C.detail=function(html,url){var title=C.meta(html,'og:title')||C.meta(html,'twitter:title')||'',cover=C.meta(html,'og:image')||C.meta(html,'twitter:image')||'',desc=C.meta(html,'og:description')||C.meta(html,'description')||'',duration='',views='',date='',sources=C.playSources(html),tags=[],cats=[],related=C.parseVideoCards(html,url),a=C.authorFrom(html),m;title=C.clean(title.replace(/\s*[-|｜]\s*Pornhub.*$/i,''));m=C.s(html).match(/(?:video_duration|duration)["']?\s*[:=]\s*["']?(\d{2,5})/i);if(m){var sec=parseInt(m[1],10)||0,d=Math.floor(sec/60),r=sec%60;duration=d+':'+(r<10?'0':'')+r;}if(!duration){m=C.s(html).match(/class=["'][^"']*duration[^"']*["'][^>]*>([^<]+)</i);if(m)duration=C.strip(m[1]);}m=C.s(html).match(/class=["'][^"']*views[^"']*["'][\s\S]{0,160}?([\d,.]+)\s*(?:views)?/i);if(m)views=C.clean(m[1]);m=C.s(html).match(/(?:publish|upload|added)[^<]{0,60}<[^>]*>([^<]{2,50})</i);if(m)date=C.strip(m[1]);var links=C.allAnchors(html,url),i,n;for(i=0;i<links.length;i++){n=C.clean(links[i].text||links[i].title);if(!n||n.length>50)continue;if(/\/categories\//i.test(links[i].href)||/[?&]c=\d+/i.test(links[i].href))cats.push({name:n,url:links[i].href});else if(/\/tags\//i.test(links[i].href)||/[?&](?:tag|search)=/i.test(links[i].href)&&n.length<30)tags.push({name:n,url:links[i].href});}cats=C.unique(cats,function(v){return v.url;}).slice(0,20);tags=C.unique(tags,function(v){return v.url;}).slice(0,30);related=related.filter(function(v){return v.url!==url;}).slice(0,20);return{title:title||'Video',cover:cover,desc:C.clean(desc),duration:duration,views:views,date:date,sources:sources,categories:cats,tags:tags,author:a,related:related};};
  C.resolvePlay=function(url){var h=C.fetchText(url,{force:true,ttl:0,timeout:12000}),x=C.detail(h,url),s=x.sources;if(s.length===1)return C.videoUrl(s[0].url,url);if(s.length>1){var urls=[],names=[],headers=[],i;for(i=0;i<s.length;i++){urls.push(s[i].url);names.push(s[i].name);headers.push({'Referer':url,'User-Agent':'Mozilla/5.0'});}return JSON.stringify({urls:urls,names:names,headers:headers});}return'video://'+url;};

  C.profile=function(url){var h=C.fetchText(url,{ttl:10*60*1000,auth:C.authEnabled()}),name=C.meta(h,'og:title')||'',img=C.meta(h,'og:image')||'',desc=C.meta(h,'og:description')||'',videos=C.parseVideoCards(h,url);name=C.clean(name.replace(/\s*[-|｜]\s*Pornhub.*$/i,''));if(!videos.length){var vu=url.replace(/\/+$/,'')+'/videos';var vh=C.fetchText(vu,{ttl:5*60*1000,auth:C.authEnabled()});videos=C.parseVideoCards(vh,vu);}return{name:name||'Creator',img:C.image(img,url),rawImg:img,desc:C.clean(desc),videos:videos};};

  C.detectAccountName=function(html){var s=C.s(html),m=s.match(/href=["']\/users\/([^"'\/?#]+)["'][^>]*class=["'][^"']*(?:username|user)/i)||s.match(/class=["'][^"']*(?:username|profileUserName)[^"']*["'][\s\S]{0,250}?href=["']\/users\/([^"'\/?#]+)/i)||s.match(/href=["']\/users\/([^"'\/?#]+)["']/i);return m?decodeURIComponent(m[1]):'';};
  C.syncWebCookie=function(){var cookie='';try{cookie=C.clean(getCookie(C.base()));}catch(e){cookie='';}if(!cookie)return{ok:false,message:'未读取到网页登录 Cookie，请先在上方网页完成登录。'};setItem(C.authCookieKey,cookie);setItem(C.authEnabledKey,'1');var h=C.fetchText(C.base()+'/',{force:true,ttl:0,auth:true}),name=C.detectAccountName(h);if(name)setItem(C.accountNameKey,name);return{ok:true,message:name?'已同步账号：'+name:'Cookie 已同步；若账号名未识别，可手动填写。',name:name};};
  C.accountName=function(){return C.clean(getItem(C.accountNameKey,''));};
  C.setAccountName=function(n){n=C.clean(n);if(n)setItem(C.accountNameKey,n);return n;};
  C.logoutLocal=function(){setItem(C.authEnabledKey,'0');setItem(C.authCookieKey,'');return true;};
  C.accountReady=function(){return C.authEnabled()&&!!C.savedCookie();};
  C.accountUrl=function(kind,page){var name=C.accountName(),b=C.base(),u='';if(kind==='recommended')u=b+'/recommended';else if(kind==='feed')u=b+'/feeds?section=videos';else if(kind==='subscriptions')u=name?b+'/users/'+C.q(name)+'/subscriptions':'';else if(kind==='history')u=name?b+'/users/'+C.q(name)+'/videos/recent':'';else if(kind==='favorites')u=name?b+'/users/'+C.q(name)+'/videos/favorites':'';return u?C.queryPage(u,page||1):'';};
  C.accountVideos=function(kind,page){var u=C.accountUrl(kind,page);if(!u)return{url:'',cards:[],error:'账号用户名缺失'};var h=C.fetchText(u,{ttl:90*1000,auth:true}),cards=C.parseVideoCards(h,u);return{url:u,cards:cards,error:C.isBad(h)?'账号页返回异常或登录态失效':''};};
  C.subscriptions=function(page){var u=C.accountUrl('subscriptions',page);if(!u)return{url:'',profiles:[],error:'账号用户名缺失'};var h=C.fetchText(u,{ttl:3*60*1000,auth:true});return{url:u,profiles:C.parseProfiles(h,u),error:C.isBad(h)?'订阅页返回异常或登录态失效':''};};

  C.readList=function(key){try{var a=JSON.parse(getItem(key,'[]'));return Object.prototype.toString.call(a)==='[object Array]'?a:[];}catch(e){return[];}};
  C.sanitizeItem=function(x){return{url:C.clean(x.url),title:C.clean(x.title).slice(0,180),img:C.clean(x.img).slice(0,900),rawImg:C.clean(x.rawImg).slice(0,900),desc:C.clean(x.desc).slice(0,180),time:new Date().getTime()};};
  C.writeList=function(key,a){a=(a||[]).slice(0,C.maxLocalItems);try{setItem(key,JSON.stringify(a));return true;}catch(e){try{setItem(key,JSON.stringify(a.slice(0,30)));return true;}catch(e2){return false;}}};
  C.addHistory=function(x){x=C.sanitizeItem(x);if(!x.url)return;var a=C.readList(C.historyKey),out=[x],i;for(i=0;i<a.length;i++)if(a[i].url!==x.url)out.push(a[i]);C.writeList(C.historyKey,out);};
  C.isFav=function(url){var a=C.readList(C.favoriteKey),i;for(i=0;i<a.length;i++)if(a[i].url===url)return true;return false;};
  C.toggleFav=function(x){x=C.sanitizeItem(x);var a=C.readList(C.favoriteKey),out=[],found=false,i;for(i=0;i<a.length;i++){if(a[i].url===x.url){found=true;continue;}out.push(a[i]);}if(!found)out.unshift(x);C.writeList(C.favoriteKey,out);return!found;};

  C.creatorUrl=function(kind,page,q){var b=C.base(),u='';if(q){if(kind==='users')u=b+'/user/search?username='+C.q(q);else u=b+'/pornstars/search?search='+C.q(q);}else if(kind==='pornstars')u=b+'/pornstars';else if(kind==='channels')u=b+'/channels';else if(kind==='models')u=b+'/model';else u=b+'/pornstars';return C.queryPage(u,page||1);};
  C.creatorList=function(kind,page,q){var u=C.creatorUrl(kind,page,q),h=C.fetchText(u,{ttl:5*60*1000,auth:C.authEnabled()}),typ=kind==='pornstars'?'pornstar':kind==='channels'?'channel':kind==='models'?'model':'user',profiles=C.parseProfiles(h,u,q&&kind==='users'?'user':(!q?typ:''));return{url:u,profiles:profiles,html:h};};
  C.gifList=function(page,q){var u=q?C.base()+'/gifs/search?search='+C.q(q):C.base()+'/gifs';u=C.queryPage(u,page||1);var h=C.fetchText(u,{ttl:5*60*1000}),cards=C.parseGifCards(h,u);return{url:u,cards:cards};};
  C.shortList=function(page){var u=C.queryPage(C.base()+'/shorties',page||1),h=C.fetchText(u,{ttl:4*60*1000}),cards=C.parseShortCards(h,u);return{url:u,cards:cards};};
  C.playlistList=function(page){var u=C.queryPage(C.base()+'/playlists',page||1),h=C.fetchText(u,{ttl:5*60*1000}),links=C.parseGenericLinks(h,/\/playlist\//i);return{url:u,links:links};};

  return C;
})();


/* module: corePatch2 (apps/video/pornhub/releases/0.1.0-test.2/core_patch.js) */
/* Pornhub Remote Core Patch 0.1.0-test.2 */
(function(){
  if(typeof PornhubCore!=='object') throw new Error('PornhubCore missing for Test2 core patch');
  var C=PornhubCore;
  C.version='0.1.0-test.2';
  C.build=10102;
  C.bootstrap='hiker://files/tiankong/Pornhub/main.js';
  C.playCachePrefix='ph_play_v2_';
  C.playCacheTtl=4*60*1000;

  C.playCacheKey=function(url){return C.playCachePrefix+C.hash(url);};
  C.cachePlaySources=function(url,sources){
    if(!url||!sources||!sources.length)return;
    var a=[],i,s;
    for(i=0;i<sources.length;i++){
      s=sources[i]||{};
      if(!s.url)continue;
      a.push({url:C.clean(s.url),name:C.clean(s.name),quality:parseInt(s.quality,10)||0});
    }
    if(!a.length)return;
    try{setItem(C.playCacheKey(url),JSON.stringify({time:new Date().getTime(),sources:a}));}catch(e){}
  };
  C.readPlaySources=function(url){
    try{
      var o=JSON.parse(getItem(C.playCacheKey(url),'{}'));
      if(!o||!o.time||new Date().getTime()-o.time>C.playCacheTtl)return[];
      return Object.prototype.toString.call(o.sources)==='[object Array]'?o.sources:[];
    }catch(e){return[];}
  };
  C.playResult=function(url,sources){
    sources=sources||[];
    if(sources.length===1)return C.videoUrl(sources[0].url,url);
    if(sources.length>1){
      var urls=[],names=[],headers=[],i,s;
      for(i=0;i<sources.length;i++){
        s=sources[i];
        urls.push(s.url);
        names.push(s.name||((s.quality||0)+'P'));
        headers.push({'Referer':url,'User-Agent':'Mozilla/5.0'});
      }
      return JSON.stringify({urls:urls,names:names,headers:headers});
    }
    return'';
  };

  var detailV1=C.detail;
  C.detail=function(html,url){
    var x=detailV1(html,url);
    if(x&&x.sources&&x.sources.length)C.cachePlaySources(url,x.sources);
    return x;
  };

  C.resolvePlay=function(url){
    var s=C.readPlaySources(url),r=C.playResult(url,s);
    if(r)return r;
    var h=C.fetchText(url,{force:false,ttl:2*60*1000,auth:C.authEnabled(),timeout:8000});
    if(!C.isBad(h)){
      var x=C.detail(h,url);
      s=x&&x.sources?x.sources:[];
      r=C.playResult(url,s);
      if(r)return r;
    }
    return'video://'+url;
  };

  C.profileSlugName=function(url){
    var s=C.clean(url).replace(/[?#].*$/,'').replace(/\/+$/,''),m=s.match(/\/([^\/]+)$/),n=m?m[1]:'';
    if(!n)return'';
    try{n=decodeURIComponent(n);}catch(e){}
    n=n.replace(/[-_]+/g,' ').replace(/\s+/g,' ');
    return n.replace(/(^|\s)([a-z])/g,function(all,p1,p2){return p1+p2.toUpperCase();});
  };
  C.profileName=function(html,url){
    var n=C.meta(html,'og:title')||C.meta(html,'twitter:title')||'',m;
    n=C.clean(n.replace(/\s*[-|｜]\s*Pornhub.*$/i,''));
    if(!n||/^(creator|profile|pornhub)$/i.test(n)){
      m=C.s(html).match(/<h1\b[^>]*>([\s\S]{1,240}?)<\/h1>/i);
      if(m)n=C.strip(m[1]);
    }
    if(!n||/^(creator|profile|pornhub)$/i.test(n)){
      m=C.s(html).match(/class=["'][^"']*(?:profileUserName|username|name)[^"']*["'][^>]*>([\s\S]{1,180}?)<\//i);
      if(m)n=C.strip(m[1]);
    }
    if(!n||/^(creator|profile|pornhub)$/i.test(n))n=C.profileSlugName(url);
    return C.clean(n);
  };
  C.profileAvatar=function(html,url){
    var s=C.s(html),patterns=[
      /<img\b[^>]*(?:class|id)=["'][^"']*(?:profileAvatar|userAvatar|avatar|profilePic|profileImage|userImage|thumbImage)[^"']*["'][^>]*>/ig,
      /<img\b[^>]*(?:data-testid|itemprop)=["'][^"']*(?:avatar|image|photo)[^"']*["'][^>]*>/ig
    ],i,m,tag,img;
    for(i=0;i<patterns.length;i++){
      while((m=patterns[i].exec(s))){
        tag=m[0];img=C.imgFrom(tag,url)||C.abs(C.attr(tag,'src'),url)||C.abs(C.attr(tag,'data-src'),url);
        if(img&&!/(default|placeholder|blank|loading)/i.test(img))return img;
      }
    }
    m=s.match(/<img\b[^>]*(?:src|data-src)=["']([^"']+)["'][^>]*(?:alt|title)=["'][^"']*(?:profile|avatar)[^"']*["'][^>]*>/i);
    if(m)return C.abs(m[1],url);
    return'';
  };

  C.authorFrom=function(html){
    var a=C.allAnchors(html,C.base()),i,t,n,ctx,img;
    for(i=0;i<a.length;i++){
      t=C.profileType(a[i].href);
      if(!t)continue;
      n=C.clean(a[i].text||a[i].title);
      if(!n||n.length>=100)continue;
      ctx=C.context(html,a[i].index,650,900);
      img=a[i].img||C.profileAvatar(ctx,a[i].href)||C.imgFrom(ctx,a[i].href);
      return{url:a[i].href,name:n,type:t,rawImg:img,img:C.image(img,a[i].href)};
    }
    return null;
  };

  var parseVideosV1=C.parseVideoCards;
  C.parseVideoCards=function(html,base){
    var a=parseVideosV1(html,base),out=[],i,t;
    for(i=0;i<a.length;i++){
      t=C.clean(a[i].title);
      if(!t||/^(play\s*all|watch\s*all|all\s*videos?)$/i.test(t))continue;
      out.push(a[i]);
    }
    return out;
  };

  C.parseProfiles=function(html,base,onlyType){
    var s=C.s(html),a=C.allAnchors(s,base||C.base()),out=[],seen={},i,it,typ,ctx,name,img,desc,sm;
    for(i=0;i<a.length;i++){
      it=a[i];typ=C.profileType(it.href);
      if(!typ||(onlyType&&typ!==onlyType)||seen[it.href])continue;
      ctx=C.context(s,it.index,850,1500);
      name=C.clean(it.title||it.text);
      if(!name||name.length>80||/^(creator|profile)$/i.test(name))name=C.profileName(ctx,it.href);
      img=it.img||C.profileAvatar(ctx,it.href)||C.imgFrom(ctx,it.href);
      if(!name)name=C.profileSlugName(it.href);
      if(!name)continue;
      desc=typ;
      sm=ctx.match(/([\d,.]+\s*(?:subscribers?|videos?|views?))/i);
      if(sm)desc+=' · '+C.strip(sm[1]);
      seen[it.href]=1;
      out.push({url:it.href,title:name,img:C.image(img,it.href),rawImg:img,type:typ,desc:desc});
    }
    return out;
  };

  C.profile=function(url){
    var h=C.fetchText(url,{ttl:10*60*1000,auth:C.authEnabled()}),name=C.profileName(h,url),rawImg=C.profileAvatar(h,url),desc=C.meta(h,'og:description')||C.meta(h,'description')||'',videos=C.parseVideoCards(h,url);
    if(!rawImg){
      var og=C.meta(h,'og:image');
      if(og&&!/(default|placeholder|blank|loading)/i.test(og))rawImg=og;
    }
    if(!videos.length){
      var vu=url.replace(/\/+$/,'')+'/videos',vh=C.fetchText(vu,{ttl:5*60*1000,auth:C.authEnabled()});
      videos=C.parseVideoCards(vh,vu);
      if(!rawImg)rawImg=C.profileAvatar(vh,url);
    }
    return{name:name||C.profileSlugName(url)||'Creator',img:C.image(rawImg,url),rawImg:rawImg,desc:C.clean(desc),videos:videos};
  };
})();


/* module: corePatch3 (apps/video/pornhub/releases/0.1.0-test.3/core_patch.js) */
/* Pornhub Remote Core Patch 0.1.0-test.3 */
(function(){
  if(typeof PornhubCore!=='object')throw new Error('PornhubCore missing for Test3 core patch');
  var C=PornhubCore;
  C.version='0.1.0-test.3';
  C.build=10103;
  C.bootstrap='hiker://files/tiankong/Pornhub/main.js';
  C.accountAvatarKey='ph_account_avatar_v3';
  C.accountIdentitySourceKey='ph_account_identity_source_v3';

  C.isSafeUsername=function(v){
    v=C.clean(v);
    return !!v && v.length>=2 && v.length<=80 && !/^(login|logout|signup|register|users?|account|profile|settings)$/i.test(v) && !/^\d+$/.test(v);
  };
  C.isBadProfileLabel=function(v){
    v=C.clean(v);
    return !v || v.length>100 || /^\d+(?:[.,]\d+)?[KMB]?$/i.test(v) || /^(pornstar|model|channel|user|creator|profile|videos?|views?|subscribers?|rank|play\s*all|watch\s*all)$/i.test(v);
  };
  C.accountAvatar=function(){return C.clean(getItem(C.accountAvatarKey,''));};
  C.accountIdentitySource=function(){return C.clean(getItem(C.accountIdentitySourceKey,''));};
  C.accountIdentityReady=function(){return C.accountReady()&&C.isSafeUsername(C.accountName());};
  C.clearAccountIdentity=function(){setItem(C.accountNameKey,'');setItem(C.accountAvatarKey,'');setItem(C.accountIdentitySourceKey,'');};

  C.fetchWithCookie=function(url,cookie){
    var h=C.headers(url,false);h.Cookie=C.clean(cookie)||'platform=pc';
    try{return C.s(fetch(url,{timeout:12000,headers:h}));}catch(e){return'';}
  };
  C.valueAttr=function(tag){return C.decode(C.attr(tag,'value')||'');};
  C.securityIdentity=function(html){
    var s=C.s(html),m,tag,name='',source='';
    var re=/<input\b[^>]*>/ig;
    while((m=re.exec(s))){
      tag=m[0];
      var key=(C.attr(tag,'name')||C.attr(tag,'id')||'').toLowerCase();
      if(/^(?:username|user_name|user-name|profileusername|profile_username)$/.test(key)||/username/.test(key)){
        name=C.valueAttr(tag);
        if(C.isSafeUsername(name)){source='security-input';break;}
      }
    }
    if(!name){
      m=s.match(/\bdata-(?:user(?:name)?|profile-username)\s*=\s*["']([^"']+)["']/i);
      if(m&&C.isSafeUsername(m[1])){name=C.decode(m[1]);source='security-data';}
    }
    if(!name){
      var a=C.allAnchors(s,C.base()),i,u,raw,n;
      for(i=0;i<a.length;i++){
        u=a[i].href;raw=a[i].raw||'';
        m=u.match(/\/users\/([^\/?#]+)/i);
        if(!m)continue;
        n=C.decode(m[1]);
        if(!C.isSafeUsername(n))continue;
        if(/(?:profile|account|member|username|userMenu|user-menu|topRight|headerLogin)/i.test(raw)){
          name=n;source='security-header';break;
        }
      }
    }
    return{name:C.clean(name),source:source};
  };
  C.securityLooksLogged=function(html){
    var s=C.s(html),l=s.toLowerCase();
    if(C.isBad(s))return false;
    if(/change\s+your\s+username|email\s+and\s+password|user\/security|logout|log\s*out|my\s+settings/i.test(s))return true;
    if(l.indexOf('/front/authenticate')>=0&&l.indexOf('login')>=0)return false;
    return false;
  };
  C.refreshAccountAvatar=function(name,cookie){
    if(!C.isSafeUsername(name))return'';
    var u=C.base()+'/users/'+C.q(name),h=C.fetchWithCookie(u,cookie),img='';
    if(!C.isBad(h))img=C.profileAvatar(h,u)||C.meta(h,'og:image')||'';
    if(img&&!/(default|placeholder|blank|loading)/i.test(img)){setItem(C.accountAvatarKey,img);return img;}
    return'';
  };
  C.syncWebCookie=function(){
    var cookie='';try{cookie=C.clean(getCookie(C.base()));}catch(e){cookie='';}
    if(!cookie)return{ok:false,identity:false,message:'未读取到官方网页登录 Cookie，请先在完整网页完成登录。'};
    var sec=C.fetchWithCookie(C.base()+'/user/security',cookie),id=C.securityIdentity(sec),logged=C.securityLooksLogged(sec)||!!id.name;
    if(!logged){
      C.clearAccountIdentity();setItem(C.authEnabledKey,'0');setItem(C.authCookieKey,'');
      return{ok:false,identity:false,message:'Cookie 已读取，但账号安全页没有确认登录状态。请回到官方网页确认已登录后再同步。'};
    }
    setItem(C.authCookieKey,cookie);setItem(C.authEnabledKey,'1');C.clearAccountIdentity();
    if(id.name){
      setItem(C.accountNameKey,id.name);setItem(C.accountIdentitySourceKey,id.source||'security-page');C.refreshAccountAvatar(id.name,cookie);
      return{ok:true,identity:true,name:id.name,message:'登录状态已验证：'+id.name};
    }
    return{ok:true,identity:false,name:'',message:'Cookie 登录状态已验证，但没有可靠识别到用户名。请手动绑定自己的 Pornhub 用户名；本版不会再从普通推荐链接猜账号。'};
  };
  C.setAccountName=function(n){
    n=C.clean(n);
    if(!C.isSafeUsername(n))return'';
    setItem(C.accountNameKey,n);setItem(C.accountIdentitySourceKey,'manual');
    if(C.savedCookie())C.refreshAccountAvatar(n,C.savedCookie());
    return n;
  };
  C.logoutLocal=function(){setItem(C.authEnabledKey,'0');setItem(C.authCookieKey,'');C.clearAccountIdentity();return true;};

  var oldProfileAvatar=C.profileAvatar;
  C.profileAvatar=function(html,url){
    var s=C.s(html),m,tag,img='';
    m=s.match(/<img\b[^>]*id=["']getAvatar["'][^>]*>/i);
    if(m){tag=m[0];img=C.abs(C.attr(tag,'src')||C.attr(tag,'data-src')||C.attr(tag,'data-original'),url);if(img)return img;}
    m=s.match(/<(?:div|section|header)\b[^>]*class=["'][^"']*topProfileHeader[^"']*["'][^>]*>([\s\S]{0,7000}?)<\/(?:div|section|header)>/i);
    if(m){var im=m[1].match(/<img\b[^>]*(?:src|data-src|data-original)=["']([^"']+)["'][^>]*>/i);if(im){img=C.abs(im[1],url);if(img)return img;}}
    return oldProfileAvatar?oldProfileAvatar(html,url):'';
  };

  C.profileBlockName=function(block,href){
    var n='',m,imgs=C.s(block).match(/<img\b[^>]*>/ig)||[],i,tag;
    for(i=0;i<imgs.length;i++){
      tag=imgs[i];n=C.clean(C.attr(tag,'alt')||C.attr(tag,'title'));
      if(!C.isBadProfileLabel(n))return n;
    }
    var a=C.allAnchors(block,href),t;
    for(i=0;i<a.length;i++){
      t=C.clean(a[i].title||a[i].text);
      if(!C.isBadProfileLabel(t))return t;
    }
    n=C.profileSlugName(href);
    return C.isBadProfileLabel(n)?'':n;
  };
  C.profileBlockImage=function(block,href){
    var img=C.imgFrom(block,href),m;
    if(img&&!/(default|placeholder|blank|loading)/i.test(img))return img;
    m=C.s(block).match(/<img\b[^>]*(?:src|data-src|data-original|data-thumb_url)=["']([^"']+)["'][^>]*>/i);
    img=m?C.abs(m[1],href):'';
    return img&&!/(default|placeholder|blank|loading)/i.test(img)?img:'';
  };
  C.parseProfileBlocks=function(html,base,onlyType){
    var s=C.s(html),out=[],seen={},re=/<(?:li|article)\b[^>]*>[\s\S]*?<\/(?:li|article)>/ig,m,block,a,i,it,typ,name,img,desc,sm;
    while((m=re.exec(s))){
      block=m[0];a=C.allAnchors(block,base||C.base());it=null;typ='';
      for(i=0;i<a.length;i++){typ=C.profileType(a[i].href);if(typ&&(!onlyType||typ===onlyType)){it=a[i];break;}}
      if(!it||seen[it.href])continue;
      name=C.profileBlockName(block,it.href);img=C.profileBlockImage(block,it.href);
      if(!name||!img)continue;
      desc=typ;sm=block.match(/([\d,.]+\s*(?:subscribers?|videos?|views?))/i);if(sm)desc+=' · '+C.strip(sm[1]);
      seen[it.href]=1;out.push({url:it.href,title:name,img:C.image(img,it.href),rawImg:img,type:typ,desc:desc});
    }
    return out;
  };
  C.parseProfiles=function(html,base,onlyType){
    var s=C.s(html),region=s,m,out=[],a,i,it,typ,ctx,name,img,seen={};
    if(onlyType==='pornstar'){
      m=s.match(/<ul\b[^>]*id=["']popularPornstars["'][^>]*>([\s\S]*?)<\/ul>/i);
      if(m)region=m[1];
    }
    out=C.parseProfileBlocks(region,base,onlyType);
    if(out.length)return out;
    a=C.allAnchors(region,base||C.base());
    for(i=0;i<a.length;i++){
      it=a[i];typ=C.profileType(it.href);if(!typ||(onlyType&&typ!==onlyType)||seen[it.href])continue;
      ctx=C.context(region,it.index,500,900);name=C.clean(it.title||it.text);
      if(C.isBadProfileLabel(name))name=C.profileBlockName(it.raw+ctx,it.href);
      img=it.img||C.profileBlockImage(it.raw+ctx,it.href);
      if(!name||!img)continue;
      seen[it.href]=1;out.push({url:it.href,title:name,img:C.image(img,it.href),rawImg:img,type:typ,desc:typ});
    }
    return out;
  };
  C.creatorList=function(kind,page,q){
    var u=C.creatorUrl(kind,page,q),h=C.fetchText(u,{ttl:5*60*1000,auth:C.authEnabled()}),typ=kind==='pornstars'?'pornstar':kind==='channels'?'channel':kind==='models'?'model':'user';
    return{url:u,profiles:C.parseProfiles(h,u,q&&kind==='users'?'user':(!q?typ:'')),html:h};
  };
})();


/* module: corePatch4 (apps/video/pornhub/releases/0.1.0-test.4/core_patch.js) */
/* Pornhub Remote Core Patch 0.1.0-test.4 */
(function(){
  if(typeof PornhubCore!=='object')throw new Error('PornhubCore missing for Test4 core patch');
  var C=PornhubCore;
  C.version='0.1.0-test.4';
  C.build=10104;
  C.bootstrap='hiker://files/tiankong/Pornhub/main.js';
  C.profileFavoriteKey='ph_local_profiles_v4';
  C.playlistFavoriteKey='ph_local_playlists_v4';
  C.authSessionKey='ph_auth_session_fp_v4';

  C.liveCookie=function(){
    var cookie='';
    try{cookie=C.clean(getCookie(C.base()));}catch(e){cookie='';}
    return cookie||C.savedCookie();
  };
  C.cookieFingerprint=function(cookie){cookie=C.clean(cookie||C.liveCookie());return cookie?String(C.hash(cookie+'|'+cookie.length)):'';};
  C.accountSessionFingerprint=function(){return C.clean(getItem(C.authSessionKey,''));};

  var oldHeaders=C.headers;
  C.headers=function(ref,auth,accept){
    var h=oldHeaders(ref,false,accept),cookie=auth?C.liveCookie():'';
    if(auth)h.Cookie=cookie||C.savedCookie()||'platform=pc';
    return h;
  };
  C.fetchAuthPage=function(url,opt){
    opt=opt||{};
    var cookie=C.liveCookie(),fp=C.cookieFingerprint(cookie),ttl=opt.ttl===undefined?60*1000:opt.ttl,now=new Date().getTime();
    if(!cookie)return'';
    var key='ph_auth4_'+fp+'_'+C.hash(url),tsKey=key+'_ts',old=getItem(key,''),ts=parseInt(getItem(tsKey,'0'),10)||0;
    if(!opt.force&&old&&now-ts<ttl)return old;
    var body='';
    try{body=C.s(fetch(url,{timeout:opt.timeout||12000,headers:C.headers(opt.ref||url,true,opt.accept)}));}catch(e){body='';}
    if(!C.isBad(body)){
      if(body.length<280000){try{setItem(key,body);setItem(tsKey,String(now));}catch(e2){}}
      return body;
    }
    return old||body;
  };
  C.authRequest=function(url,method,body,ref){
    var cookie=C.liveCookie();
    if(!cookie)return{ok:false,body:'',error:'未读取到 X5 网页登录 Cookie'};
    var h=C.headers(ref||url,true,'application/json,text/plain,*/*');
    h.Cookie=cookie;h['X-Requested-With']='XMLHttpRequest';
    if((method||'GET').toUpperCase()==='POST')h['Content-Type']='application/x-www-form-urlencoded; charset=UTF-8';
    var raw='';
    try{raw=C.s(fetch(url,{method:(method||'GET').toUpperCase(),body:body||'',timeout:12000,headers:h}));}
    catch(e){return{ok:false,body:'',error:C.s(e)}}
    return{ok:!!raw,body:raw,error:raw?'':'空响应'};
  };
  C.tokenFrom=function(html){
    var s=C.s(html),m=s.match(/\btoken\s*=\s*["']([^"']+)["']/i)||s.match(/<input\b[^>]*name=["']token["'][^>]*value=["']([^"']+)["']/i)||s.match(/<input\b[^>]*value=["']([^"']+)["'][^>]*name=["']token["']/i);
    return m?C.decode(m[1]):'';
  };

  C.syncWebCookie=function(){
    var cookie='';try{cookie=C.clean(getCookie(C.base()));}catch(e){cookie='';}
    if(!cookie)return{ok:false,identity:false,message:'没有读取到 Pornhub X5 登录 Cookie。请用本页的“X5 官方登录”完成登录，不要使用外部浏览器。'};
    var sec='';
    try{sec=C.s(fetch(C.base()+'/user/security',{timeout:12000,headers:(function(){var h=C.headers(C.base()+'/user/security',false);h.Cookie=cookie;return h;})()}));}catch(e2){sec='';}
    var id=C.securityIdentity?C.securityIdentity(sec):{name:'',source:''};
    var logged=(C.securityLooksLogged&&C.securityLooksLogged(sec))||!!id.name;
    if(!logged){
      if(C.clearAccountIdentity)C.clearAccountIdentity();setItem(C.authEnabledKey,'0');setItem(C.authCookieKey,'');setItem(C.authSessionKey,'');
      return{ok:false,identity:false,message:'X5 Cookie 已读取，但账号安全页没有确认登录。请在 X5 官方页面确认登录后再同步。'};
    }
    setItem(C.authCookieKey,cookie);setItem(C.authEnabledKey,'1');setItem(C.authSessionKey,C.cookieFingerprint(cookie));
    if(C.clearAccountIdentity)C.clearAccountIdentity();
    if(id.name&&C.isSafeUsername&&C.isSafeUsername(id.name)){
      setItem(C.accountNameKey,id.name);if(C.accountIdentitySourceKey)setItem(C.accountIdentitySourceKey,id.source||'x5-security');
      if(C.refreshAccountAvatar)C.refreshAccountAvatar(id.name,cookie);
      return{ok:true,identity:true,name:id.name,message:'X5 登录会话已同步：'+id.name};
    }
    return{ok:true,identity:false,name:'',message:'X5 登录会话已验证。用户名未可靠识别时不会猜号；推荐/Feed 可直接使用，用户名专属页面可手动绑定。'};
  };

  C.videoIdFrom=function(html){
    var s=C.s(html),m=s.match(/\bvideo_id["']?\s*[:=]\s*["']?(\d+)/i)||s.match(/\bdata-video-id=["'](\d+)["']/i)||s.match(/\bvideoId["']?\s*[:=]\s*["']?(\d+)/i)||s.match(/"video_id"\s*:\s*"?(\d+)"?/i);
    return m?m[1]:'';
  };
  C.viewKeyFrom=function(url,html){var m=C.s(url).match(/[?&]viewkey=([^&#]+)/i);if(m)return m[1];m=C.s(html).match(/\bvideo_url\b[\s\S]{0,300}?viewkey=([a-z0-9]+)/i);return m?m[1]:'';};
  C.onlineVideoFavoriteState=function(html){return /js-favoriteBtn[^>]*\bactive\b|\bactive\b[^>]*js-favoriteBtn/i.test(C.s(html));};
  C.toggleOnlineVideoFavorite=function(url){
    var h=C.fetchAuthPage(url,{force:true,ttl:0}),id=C.videoIdFrom(h),token=C.tokenFrom(h),on=C.onlineVideoFavoriteState(h);
    if(!h||C.isBad(h))return{ok:false,message:'账号会话未能读取当前视频页，请重新 X5 登录并同步。'};
    if(!id||!token)return{ok:false,message:'当前页面没有解析到在线视频收藏所需的 video id/token。'};
    var r=C.authRequest(C.base()+'/video/favourite','POST',C.form({toggle:on?0:1,id:id,token:token}),url),j=null;
    try{j=JSON.parse(r.body);}catch(e){}
    if(!r.ok||(j&&j.success===false))return{ok:false,message:(j&&j.message)||r.error||'在线收藏操作失败'};
    return{ok:true,on:!on,message:on?'已取消 Pornhub 在线收藏':'已加入 Pornhub 在线收藏'};
  };

  C.creatorSubscribeInfo=function(html,url){
    var s=C.s(html),re=/<(?:button|a)\b[^>]*(?:data-subscribe-url|data-unsubscribe-url)[^>]*>/ig,m,tag,sub,unsub,state;
    while((m=re.exec(s))){
      tag=m[0];sub=C.attr(tag,'data-subscribe-url');unsub=C.attr(tag,'data-unsubscribe-url');
      if(!sub&&!unsub)continue;
      state=C.attr(tag,'data-subscribed');
      return{subUrl:C.abs(sub,url),unsubUrl:C.abs(unsub,url),subscribed:state!==''?state==='1':/class=["'][^"']*\bsubscribed\b/i.test(tag)};
    }
    return{subUrl:'',unsubUrl:'',subscribed:false};
  };
  C.toggleCreatorSubscription=function(url){
    var h=C.fetchAuthPage(url,{force:true,ttl:0}),a=C.creatorSubscribeInfo(h,url),target=a.subscribed?a.unsubUrl:a.subUrl;
    if(!h||C.isBad(h))return{ok:false,message:'未能读取创作者页，请重新 X5 登录并同步。'};
    if(!target)return{ok:false,web:true,message:'当前页面未发现可直接调用的订阅动作，请在官方页完成。'};
    var r=C.authRequest(target,'GET','',url),j=null;
    try{j=JSON.parse(r.body);}catch(e){}
    if(!r.ok||(j&&j.success===false))return{ok:false,message:(j&&j.message)||r.error||'在线订阅操作失败'};
    return{ok:true,on:!a.subscribed,message:a.subscribed?'已取消在线订阅':'已在线订阅'};
  };

  C.isEntityFav=function(key,url){var a=C.readList(key),i;for(i=0;i<a.length;i++)if(a[i].url===url)return true;return false;};
  C.toggleEntityFav=function(key,x){
    x=C.sanitizeItem(x);var a=C.readList(key),out=[],found=false,i;
    for(i=0;i<a.length;i++){if(a[i].url===x.url){found=true;continue;}out.push(a[i]);}
    if(!found)out.unshift(x);C.writeList(key,out);return!found;
  };

  C.parseVideoBlocks=function(html,base){
    var s=C.s(html),out=[],seen={},re=/<li\b[^>]*class=["'][^"']*(?:videoblock|videoBlock)[^"']*["'][^>]*>[\s\S]*?<\/li>/ig,m,a,i;
    while((m=re.exec(s))){a=C.parseVideoCards(m[0],base);for(i=0;i<a.length;i++){if(!seen[a[i].url]){seen[a[i].url]=1;out.push(a[i]);}}}
    return out;
  };
  C.parseSubscriptionProfiles=function(html,base){
    var s=C.s(html),out=[],seen={},re=/<(?:li|div|article)\b[^>]*class=["'][^"']*(?:userLink|subscription|subscribed)[^"']*["'][^>]*>[\s\S]{0,3500}?<\/(?:li|div|article)>/ig,m,block,a,i,it,typ,name,img;
    while((m=re.exec(s))){
      block=m[0];a=C.allAnchors(block,base||C.base());it=null;typ='';
      for(i=0;i<a.length;i++){typ=C.profileType(a[i].href);if(typ){it=a[i];break;}}
      if(!it||seen[it.href])continue;
      name=C.clean(it.title||it.text);if(C.isBadProfileLabel&&C.isBadProfileLabel(name))name=C.profileBlockName?C.profileBlockName(block,it.href):'';
      img=it.img||(C.profileBlockImage?C.profileBlockImage(block,it.href):'');
      if(!name||!img)continue;seen[it.href]=1;out.push({url:it.href,title:name,img:C.image(img,it.href),rawImg:img,type:typ,desc:typ});
    }
    if(out.length)return out;
    var marker=/\buserLink\b/ig,marks=[];while((m=marker.exec(s)))marks.push(m.index);
    for(var z=0;z<marks.length;z++){
      block=s.substring(Math.max(0,marks[z]-250),Math.min(s.length,marks[z]+1800));a=C.allAnchors(block,base||C.base());
      for(i=0;i<a.length;i++){it=a[i];typ=C.profileType(it.href);if(!typ||seen[it.href])continue;name=C.clean(it.title||it.text);img=it.img||(C.profileBlockImage?C.profileBlockImage(block,it.href):'');if(!name||!img)continue;seen[it.href]=1;out.push({url:it.href,title:name,img:C.image(img,it.href),rawImg:img,type:typ,desc:typ});break;}
    }
    return out;
  };
  C.accountVideos=function(kind,page){
    var u=C.accountUrl(kind,page);if(!u)return{url:'',cards:[],error:'账号用户名缺失'};
    var h=C.fetchAuthPage(u,{ttl:60*1000}),cards=C.parseVideoBlocks(h,u);
    if(!cards.length&&(kind==='recommended'||kind==='feed'))cards=C.parseVideoCards(h,u);
    return{url:u,cards:cards,error:C.isBad(h)?'X5 登录会话在账号页未生效或页面返回异常':''};
  };
  C.subscriptions=function(page){
    var u=C.accountUrl('subscriptions',page);if(!u)return{url:'',profiles:[],error:'账号用户名缺失'};
    var h=C.fetchAuthPage(u,{ttl:90*1000}),p=C.parseSubscriptionProfiles(h,u);
    return{url:u,profiles:p,error:C.isBad(h)?'X5 登录会话在订阅页未生效或页面返回异常':''};
  };

  C.parsePlaylistCards=function(html,base){
    var s=C.s(html),a=C.allAnchors(s,base||C.base()),out=[],seen={},i,it,ctx,title,img,count,m;
    for(i=0;i<a.length;i++){
      it=a[i];if(!/\/playlist\/\d+/i.test(it.href)||seen[it.href])continue;
      ctx=C.context(s,it.index,500,1300);title=C.clean(it.title||it.text);
      if(!title||title.length>160){m=ctx.match(/(?:title|alt)=["']([^"']{2,160})["']/i);title=m?C.clean(m[1]):'';}
      if(!title||/^(playlist|play all)$/i.test(title))continue;
      img=it.img||C.imgFrom(ctx,it.href);count='';m=ctx.match(/(\d[\d,.]*)\s+videos?/i);if(m)count=m[1]+' videos';
      seen[it.href]=1;out.push({url:it.href,title:title,img:C.image(img,it.href),rawImg:img,desc:count});
    }
    return out;
  };
  C.playlistList=function(page){var u=C.queryPage(C.base()+'/playlists',page||1),h=C.fetchText(u,{ttl:5*60*1000}),cards=C.parsePlaylistCards(h,u);return{url:u,cards:cards};};
  C.playlistDetail=function(url){
    var h=C.fetchText(url,{ttl:4*60*1000,auth:C.accountReady()}),title=C.meta(h,'og:title')||'',desc=C.meta(h,'og:description')||'',img=C.meta(h,'og:image')||'',videos=C.parseVideoBlocks(h,url);
    title=C.clean(title.replace(/\s*[-|｜]\s*Pornhub.*$/i,''));
    if(!videos.length)videos=C.parseVideoCards(h,url);
    return{url:url,title:title||'Playlist',desc:C.clean(desc),rawImg:img,img:C.image(img,url),videos:videos,html:h};
  };
  C.playlistOnlineInfo=function(html,url){
    var s=C.s(html),re=/<(?:button|a)\b[^>]*(?:playlist|favorite|favourite|save)[^>]*>/ig,m,tag,act,state;
    while((m=re.exec(s))){
      tag=m[0];if(!/playlist/i.test(tag))continue;
      act=C.attr(tag,'data-subscribe-url')||C.attr(tag,'data-favorite-url')||C.attr(tag,'data-favourite-url')||C.attr(tag,'data-save-url')||C.attr(tag,'data-url');
      if(!act)continue;state=/\bactive\b|data-(?:subscribed|saved|favorite|favourite)=["']1["']/i.test(tag);
      return{url:C.abs(act,url),active:state};
    }
    return{url:'',active:false};
  };
  C.togglePlaylistOnline=function(url){
    var h=C.fetchAuthPage(url,{force:true,ttl:0}),a=C.playlistOnlineInfo(h,url);
    if(!h||C.isBad(h))return{ok:false,message:'未能用 X5 登录会话读取片单页。'};
    if(!a.url)return{ok:false,web:true,message:'当前片单没有暴露可安全直调的在线收藏动作，请在官方页完成。'};
    var r=C.authRequest(a.url,'GET','',url);if(!r.ok)return{ok:false,message:r.error||'在线片单操作失败'};
    return{ok:true,message:'在线片单操作已提交'};
  };

  C.commentCount=function(html){var s=C.s(html),m=s.match(/(?:comments?|评论)\s*\(?([\d,.]+)\)?/i)||s.match(/comment_count["']?\s*[:=]\s*["']?(\d+)/i);return m?C.clean(m[1]):'';};
  C.parseComments=function(html,url){
    var s=C.s(html),idx=s.search(/id=["']cmtContent["']|class=["'][^"']*commentBlock/i),region=idx>=0?s.substring(idx,Math.min(s.length,idx+180000)):s;
    var starts=[],re=/<(?:div|li)\b[^>]*class=["'][^"']*commentBlock[^"']*["'][^>]*>/ig,m;
    while((m=re.exec(region)))starts.push(m.index);
    var out=[],seen={},i,block,msg,author='',avatar='',time='',likes='',a,mm;
    for(i=0;i<starts.length&&i<60;i++){
      block=region.substring(starts[i],i+1<starts.length?starts[i+1]:Math.min(region.length,starts[i]+9000));
      mm=block.match(/class=["'][^"']*commentMessage[^"']*["'][^>]*>([\s\S]{0,3500}?)<\/(?:div|span|p)>/i);msg=mm?C.strip(mm[1]):'';
      if(!msg||msg.length<1||msg.length>3000)continue;
      a=C.allAnchors(block,url);author='';avatar='';
      for(var j=0;j<a.length;j++){if(C.profileType(a[j].href)){author=C.clean(a[j].text||a[j].title);avatar=a[j].img||C.imgFrom(block,a[j].href);if(author)break;}}
      if(!author){mm=block.match(/class=["'][^"']*(?:username|userName|commentUsername)[^"']*["'][^>]*>([\s\S]{0,200}?)<\//i);author=mm?C.strip(mm[1]):'用户';}
      if(!avatar)avatar=C.imgFrom(block,url);
      mm=block.match(/class=["'][^"']*(?:commentDate|date|timestamp|time)[^"']*["'][^>]*>([^<]{1,100})</i);time=mm?C.strip(mm[1]):'';
      mm=block.match(/class=["'][^"']*(?:votesUp|likes|voteCount)[^"']*["'][^>]*>([^<]{1,40})</i);likes=mm?C.strip(mm[1]):'';
      var key=author+'|'+msg;if(seen[key])continue;seen[key]=1;
      out.push({author:author,message:msg,time:time,likes:likes,img:C.image(avatar,url),rawImg:avatar});
    }
    return out;
  };
  C.comments=function(url){var h=C.fetchText(url,{force:false,ttl:2*60*1000,auth:C.accountReady()}),a=C.parseComments(h,url);return{url:url,comments:a,count:C.commentCount(h),html:h};};
})();


/* module: corePatch5 (apps/video/pornhub/releases/0.1.0-test.5/core_patch.js) */
/* Pornhub Remote Core Patch 0.1.0-test.5 */
(function(){
  if(typeof PornhubCore!=='object')throw new Error('PornhubCore missing for Test5 core patch');
  var C=PornhubCore;
  C.version='0.1.0-test.5';
  C.build=10105;
  C.bootstrap='hiker://files/tiankong/Pornhub/main.js';
  C.categoryZhKey='ph_category_zh_v5';
  C.creatorAvatarCachePrefix='ph_creator_avatar_v5_';

  C.categoryKey=function(name,url){
    var u=C.clean(url),m=u.match(/\/categories\/([^\/?#]+)/i),k=m?m[1]:C.clean(name);
    try{k=decodeURIComponent(k);}catch(e){}
    return C.clean(k).toLowerCase().replace(/&/g,'and').replace(/[_\s]+/g,'-').replace(/[^a-z0-9\u4e00-\u9fff-]+/g,'').replace(/-+/g,'-').replace(/^-|-$/g,'');
  };
  C.categoryZhFallback={
    '18-25':'18-25岁','180-1':'180°','2d':'2D','360-1':'360°','3d':'3D','60fps-1':'60帧',
    'ai':'AI生成','ai-gay':'AI男同','ai-straight':'AI异性恋','amateur':'业余自拍','amateur-gay':'业余男同','amateur-lesbian':'业余女同',
    'anal':'肛交','anal-lesbian':'女同肛交','arab':'阿拉伯','arab-lesbian':'阿拉伯女同','asian':'亚洲人','asian-gay':'亚洲男同','asian-lesbian':'亚洲女同',
    'babe':'美女','babysitter-18':'保姆','bareback-gay':'无套男同','bbw':'大码丰腴','bbw-lesbian':'大码女同','bear-gay':'熊系男同',
    'behind-the-scenes':'幕后花絮','big-ass':'大屁股','big-ass-lesbian':'大屁股女同','big-dick':'大鸡巴','big-dick-gay':'大鸡巴男同',
    'big-tits':'巨乳','big-tits-lesbian':'巨乳女同','bisexual-male':'双性恋男性','black':'黑人','black-gay':'黑人男同',
    'blonde':'金发','blonde-lesbian':'金发女同','blowjob':'口交','blowjob-gay':'男同口交','bondage':'捆绑','brazilian':'巴西',
    'brazilian-lesbian':'巴西女同','british':'英国','brunette':'棕发','bukkake':'多人颜射','butch-lesbian':'T女同',
    'cartoon':'卡通','cartoon-gay':'男同卡通','cartoon-lesbian':'女同卡通','celebrity':'名人','college':'大学生','compilation':'合集',
    'cosplay':'角色扮演','creampie':'中出','cuckold':'绿帽','cumshot':'射精','double-penetration':'双插','ebony':'黑人女性',
    'european':'欧洲','exclusive':'独家','female-orgasm':'女性高潮','fetish':'恋物','fingering':'指交','fisting':'拳交',
    'french':'法国','funny':'搞笑','gangbang':'多人群交','german':'德国','handjob':'手交','hardcore':'重口硬核','hd-porn':'高清',
    'hentai':'成人动漫','indian':'印度','interracial':'跨种族','italian':'意大利','japanese':'日本人','korean':'韩国人',
    'latina':'拉丁裔','lesbian':'女同','massage':'按摩','masturbation':'自慰','mature':'熟女','milf':'熟女人妻',
    'mom':'妈妈系','muscular-men':'肌肉男','orgy':'群交','party':'派对','pissing':'尿液','pov':'第一视角','public':'公共场所',
    'red-head':'红发','role-play':'角色扮演','rough-sex':'粗暴性爱','russian':'俄罗斯','school':'校园','small-tits':'小胸',
    'solo-female':'女性单人','solo-male':'男性单人','squirt':'潮吹','squirting':'潮吹','teen':'年轻女孩','threesome':'三人',
    'toys':'情趣玩具','transgender':'跨性别','verified-amateurs':'认证业余','verified-models':'认证模特','vintage':'复古',
    'webcam':'网络直播','young-and-old':'老少配'
  };
  C.readCategoryZhMap=function(){
    try{var o=JSON.parse(getItem(C.categoryZhKey,'{}'));return o&&typeof o==='object'?o:{};}catch(e){return{};}
  };
  C.writeCategoryZhMap=function(o){try{setItem(C.categoryZhKey,JSON.stringify(o||{}));}catch(e){}};
  C.cleanCategoryLabel=function(v){
    var s=C.clean(v).replace(/[\d,.]+\s*Videos?/ig,'').replace(/\bVideos?\b/ig,'').replace(/\s+/g,' ');
    return C.trim(s);
  };
  C.learnCategoryZh=function(html,base){
    var a=C.allAnchors(html,base||C.base()),map=C.readCategoryZhMap(),changed=false,i,it,k,n;
    for(i=0;i<a.length;i++){
      it=a[i];if(!(/\/categories\//i.test(it.href)||/[?&]c=\d+/i.test(it.href)))continue;
      n=C.cleanCategoryLabel(it.text||it.title);if(!n||n.length>36)continue;
      k=C.categoryKey(n,it.href);if(!k)continue;
      if(/[\u4e00-\u9fff]/.test(n)&&map[k]!==n){map[k]=n;changed=true;}
    }
    if(changed)C.writeCategoryZhMap(map);
    return map;
  };
  C.zhCategory=function(name,url){
    var k=C.categoryKey(name,url),map=C.readCategoryZhMap(),n=map[k]||C.categoryZhFallback[k]||'';
    if(n)return n;
    var base=k.replace(/-(?:gay|lesbian)$/,'');
    if(/-gay$/.test(k)){
      n=map[base]||C.categoryZhFallback[base]||C.clean(name).replace(/[-_]+/g,' ');
      return n+'·男同';
    }
    if(/-lesbian$/.test(k)){
      n=map[base]||C.categoryZhFallback[base]||C.clean(name).replace(/[-_]+/g,' ');
      return n+'·女同';
    }
    return C.clean(name).replace(/[-_]+/g,' ');
  };
  C.categoryGroup=function(name,url){
    var k=C.categoryKey(name,url);
    if(/lesbian/.test(k))return'lesbian';
    if(/(?:^|-)gay(?:-|$)|bear-gay|bisexual-male|muscular-men/.test(k))return'gay';
    return'straight';
  };
  C.parseCategoryCards=function(html,base){
    var s=C.s(html),a=C.allAnchors(s,base||C.base()),out=[],seen={},i,it,ctx,img,n,k;
    for(i=0;i<a.length;i++){
      it=a[i];if(!(/\/categories\//i.test(it.href)||/[?&]c=\d+/i.test(it.href)))continue;
      ctx=C.context(s,it.index,450,1000);
      img=it.img||C.imgFrom(ctx,it.href);if(!img)continue;
      n=C.cleanCategoryLabel(it.text||it.title);
      if(!n){var m=ctx.match(/(?:alt|title)=[\"']([^\"']{1,80})[\"']/i);n=m?C.cleanCategoryLabel(m[1]):'';}
      if(!n)continue;k=C.categoryKey(n,it.href);if(!k||seen[k])continue;seen[k]=1;
      out.push({key:k,name:C.zhCategory(n,it.href),rawName:n,url:it.href,rawImg:img,img:C.image(img,it.href),group:C.categoryGroup(n,it.href)});
    }
    return out;
  };
  C.categoriesLocalized=function(force){
    var a=C.categories(!!force),out=[],i,x,n;
    for(i=0;i<a.length;i++){x=a[i];n=C.zhCategory(x.name,x.url);out.push({id:x.id,name:n,rawName:x.name,url:x.url,group:C.categoryGroup(x.name,x.url)});}
    return out;
  };
  C.categoryHub=function(force){
    var u=C.base()+'/categories',h=C.fetchText(u,{force:!!force,ttl:30*60*1000}),cn='',cards;
    if(!C.isBad(h))C.learnCategoryZh(h,u);
    try{cn=C.fetchText('https://cn.pornhub.com/categories',{force:false,ttl:6*60*60*1000,timeout:7000});}catch(e){cn='';}
    if(cn&&!C.isBad(cn))C.learnCategoryZh(cn,'https://cn.pornhub.com/categories');
    cards=C.parseCategoryCards(cn&&!C.isBad(cn)?cn:h,cn&&!C.isBad(cn)?'https://cn.pornhub.com/categories':u);
    return{url:u,cards:cards,all:C.categoriesLocalized(false)};
  };

  C.creatorAvatar=function(url,seedHtml){
    var key=C.creatorAvatarCachePrefix+C.hash(url),old=C.clean(getItem(key,'')),img='',h='';
    if(old)return old;
    if(seedHtml&&C.profileAvatar)img=C.profileAvatar(seedHtml,url);
    if(!img){
      h=C.fetchText(url,{ttl:30*60*1000,auth:C.accountReady(),timeout:9000});
      if(!C.isBad(h))img=(C.profileAvatar?C.profileAvatar(h,url):'')||C.meta(h,'og:image')||'';
    }
    img=C.abs(img,url);
    if(img&&!/(default|placeholder|blank|loading)/i.test(img)){try{setItem(key,img);}catch(e){}return img;}
    return'';
  };
  C.authorFrom=function(html){
    var s=C.s(html),a=C.allAnchors(s,C.base()),best=null,bestScore=-1,i,it,t,n,ctx,img,score;
    for(i=0;i<a.length;i++){
      it=a[i];t=C.profileType(it.href);if(!t)continue;
      n=C.clean(it.text||it.title);if(!n||n.length>100||(C.isBadProfileLabel&&C.isBadProfileLabel(n)))continue;
      ctx=C.context(s,it.index,1800,2600);score=1;
      if(/Video Underplayer|usernameBadgesWrapper|underplayer|videoUploader|userInfo|userAvatar|video-author|videoAuthor/i.test((it.raw||'')+ctx))score+=20;
      if(/class=[\"'][^\"']*(?:bolded|username|userName)/i.test(it.raw||''))score+=6;
      if(t==='model'||t==='pornstar'||t==='channel')score+=2;
      if(score>bestScore){bestScore=score;best={it:it,type:t,name:n,ctx:ctx};}
    }
    if(!best)return null;
    img=best.it.img||(C.profileAvatar?C.profileAvatar(best.ctx,best.it.href):'')||C.imgFrom(best.ctx,best.it.href);
    img=C.abs(img,best.it.href);
    if(!img||/(default|placeholder|blank|loading)/i.test(img))img=C.creatorAvatar(best.it.href,best.ctx);
    return{url:best.it.href,name:best.name,type:best.type,rawImg:img,img:C.image(img,best.it.href)};
  };

  var detail4=C.detail;
  C.detail=function(html,url){
    var x=detail4(html,url),i;
    if(x&&x.categories)for(i=0;i<x.categories.length;i++)x.categories[i].name=C.zhCategory(x.categories[i].name,x.categories[i].url);
    if(x&&x.tags)for(i=0;i<x.tags.length;i++)x.tags[i].name=C.zhCategory(x.tags[i].name,x.tags[i].url);
    return x;
  };

  C.commentCandidateUrls=function(html,url){
    var s=C.s(html),out=[],seen={},re=/(?:data-(?:comment|comments|load|ajax)[^=]{0,30}|href)\s*=\s*[\"']([^\"']*comment[^\"']*)[\"']/ig,m,u;
    while((m=re.exec(s))){u=C.abs(m[1],url);if(u&&!seen[u]){seen[u]=1;out.push(u);}}
    return out.slice(0,6);
  };
  C.commentPayloadHtml=function(raw){
    raw=C.s(raw);if(!raw)return'';
    try{
      var j=JSON.parse(raw),parts=[],keys=['html','content','comments','result','template'],i,v;
      for(i=0;i<keys.length;i++){v=j&&j[keys[i]];if(typeof v==='string')parts.push(v);else if(v&&typeof v.html==='string')parts.push(v.html);}
      if(parts.length)return parts.join('\n');
    }catch(e){}
    return raw;
  };
  C.comments=function(url){
    var h=C.fetchText(url,{force:false,ttl:2*60*1000,auth:C.accountReady()}),a=C.parseComments(h,url),count=C.commentCount(h),cands,i,raw,hh,more;
    if(!a.length){
      cands=C.commentCandidateUrls(h,url);
      for(i=0;i<cands.length;i++){
        raw=C.accountReady()?C.fetchAuthPage(cands[i],{ttl:60*1000,timeout:9000}):C.fetchText(cands[i],{ttl:60*1000,timeout:9000});
        hh=C.commentPayloadHtml(raw);more=C.parseComments(hh,cands[i]);
        if(more.length){a=more;break;}
      }
    }
    return{url:url,comments:a,count:count,html:h};
  };
})();

/* module: corePatch6 (apps/video/pornhub/releases/0.1.0-test.6/core_patch.js) */
/* Pornhub Remote Core Patch 0.1.0-test.6 */
(function(){
  if(typeof PornhubCore!=='object')throw new Error('PornhubCore missing for Test6 core patch');
  var C=PornhubCore;
  C.version='0.1.0-test.6';
  C.build=10106;
  C.bootstrap='hiker://files/tiankong/Pornhub/main.js';

  var decode5=C.decode;
  C.decode=function(v){
    var s=decode5?decode5(v):C.s(v);
    s=C.s(s).replace(/&#0*(\d+);?/g,function(all,n){
      var x=parseInt(n,10);return x>0&&x<=1114111?String.fromCharCode(x):all;
    }).replace(/&#x0*([0-9a-f]+);?/ig,function(all,n){
      var x=parseInt(n,16);return x>0&&x<=1114111?String.fromCharCode(x):all;
    });
    return s;
  };

  var cleanCat5=C.cleanCategoryLabel;
  C.cleanCategoryLabel=function(v){
    var s=cleanCat5?cleanCat5(v):C.clean(v);
    s=C.clean(s)
      .replace(/[\d,.]+\s*视频/ig,'')
      .replace(/[\d,.]+\s*(?:videos?|影片)/ig,'')
      .replace(/\s+/g,' ');
    return C.trim(s);
  };

  C.publicFeed=function(mode,page){
    var b=C.base(),u=b+'/video',name='最新';
    mode=mode||'recent';
    if(mode==='recent'){u+='?o=mr';name='最新';}
    else if(mode==='viewed'){u+='?o=mv';name='热门';}
    else if(mode==='rated'){u+='?o=tr';name='高分';}
    else{name='公开视频';}
    u=C.queryPage(u,page||1);
    var h=C.fetchText(u,{ttl:3*60*1000}),cards=C.parseVideoCards(h,u);
    return{url:u,cards:cards,name:name,source:'public'};
  };

  C.homeFeed=function(mode,page){
    mode=mode||((C.accountReady&&C.accountReady())?'recommended':'recent');
    if((mode==='recommended'||mode==='feed')&&C.accountReady&&C.accountReady()){
      var r=C.accountVideos(mode,page||1);
      if(r&&r.cards&&r.cards.length)return{url:r.url,cards:r.cards,name:mode==='recommended'?'为你推荐':'Feed',source:'account'};
      var fb=C.publicFeed('recent',page||1);
      fb.name=mode==='recommended'?'为你推荐':'Feed';
      fb.source='fallback';
      fb.error=r&&r.error?r.error:'';
      return fb;
    }
    return C.publicFeed(mode,page||1);
  };

  C.shortList=function(page){
    var u=C.queryPage(C.base()+'/shorties',page||1),h=C.fetchText(u,{ttl:3*60*1000}),cards=C.parseShortCards(h,u),route='short';
    if(!cards.length){cards=C.parseVideoCards(h,u);route=cards.length?'video-card':'empty';}
    return{url:u,cards:cards,route:route};
  };
})();

/* module: corePatch7 (apps/video/pornhub/releases/0.1.0-test.7/core_patch.js) */
/* Pornhub Remote Core Patch 0.1.0-test.7 */
(function(){
  if(typeof PornhubCore!=='object')throw new Error('PornhubCore missing for Test7 core patch');
  var C=PornhubCore;
  C.version='0.1.0-test.7';
  C.build=10107;
  C.bootstrap='hiker://files/tiankong/Pornhub/main.js';

  C.shortCanonical=function(u){
    u=C.clean(u);var m=u.match(/\/shorties\/([a-z0-9]+)/i)||u.match(/\/short\/([a-z0-9]+)/i);
    return m?C.base()+'/shorties/'+m[1]:'';
  };
  C.shortImageFrom=function(raw,base){
    raw=C.s(raw);var m=raw.match(/<video\b[^>]*(?:poster|data-poster)=["']([^"']+)["'][^>]*>/i)
      ||raw.match(/(?:poster|thumbnail(?:Url)?|thumb(?:Url)?|image(?:Url)?|cover(?:Url)?)\s*["']?\s*[:=]\s*["']([^"']+)["']/i)
      ||raw.match(/<img\b[^>]*(?:data-mediumthumb|data-thumb_url|data-src|data-original|data-lazy-src|src)\s*=\s*["']([^"']+)["'][^>]*>/i)
      ||raw.match(/background-image\s*:\s*url\(["']?([^"')]+)["']?\)/i);
    return m?C.abs(m[1],base||C.base()):'';
  };
  C.shortTitleFrom=function(raw){
    raw=C.s(raw);var m=raw.match(/(?:title|caption|description)\s*["']?\s*[:=]\s*["']([^"']{2,180})["']/i)
      ||raw.match(/<(?:h1|h2|h3|h4)\b[^>]*>([\s\S]{1,300}?)<\/(?:h1|h2|h3|h4)>/i)
      ||raw.match(/<img\b[^>]*(?:alt|title)=["']([^"']{2,180})["'][^>]*>/i);
    var t=m?C.clean(m[1]):'';
    if(!t||/^(shorts?|watch|play)$/i.test(t))return'';
    return C.decode(t);
  };
  C.parseShortCards=function(html,base){
    var s=C.s(html),a=C.allAnchors(s,base||C.base()),out=[],seen={},i,it,u,ctx,img,t,id,re,m;
    function push(url,raw){
      var cu=C.shortCanonical(url);if(!cu||seen[cu])return;
      var mm=cu.match(/\/shorties\/([a-z0-9]+)/i);id=mm?mm[1]:'';
      img=C.shortImageFrom(raw,cu);t=C.shortTitleFrom(raw);
      if(!t)t='Shorts'+(id?' · '+id.slice(-6):'');
      seen[cu]=1;out.push({url:cu,title:t,img:C.image(img,cu),rawImg:img,desc:'Shorts'});
    }
    for(i=0;i<a.length;i++){
      it=a[i];u=C.shortCanonical(it.href);if(!u)continue;
      ctx=C.context(s,it.index,2200,3200);push(u,(it.raw||'')+ctx);
    }
    re=/(?:https?:\\?\/\\?\/[^"'\s]+)?\\?\/shorties\\?\/([a-z0-9]{6,})/ig;
    while((m=re.exec(s))){
      u=C.base()+'/shorties/'+m[1];ctx=C.context(s,m.index,2600,3800);push(u,ctx);
      if(out.length>=80)break;
    }
    return out;
  };
  C.shortList=function(page){
    var u=C.queryPage(C.base()+'/shorties',page||1),h=C.fetchText(u,{ttl:2*60*1000,timeout:10000}),cards=C.parseShortCards(h,u),route='shorties';
    return{url:u,cards:cards,route:cards.length?route:'empty',html:h};
  };

  C.playlistCanonical=function(u){
    u=C.clean(u);var m=u.match(/\/playlist\/(\d+)/i);return m?C.base()+'/playlist/'+m[1]:'';
  };
  C.isGenericPlaylistLabel=function(v){
    v=C.clean(C.decode(v)).replace(/\s+/g,' ');
    return !v||v.length>180||/^(?:view\s+playlist|playlist|play\s*all|watch\s*all|view|open|more|videos?)$/i.test(v)||/^\d[\d,.]*\s*(?:videos?|视频|影片)$/i.test(v);
  };
  C.playlistImageFrom=function(raw,base){
    raw=C.s(raw);var m=raw.match(/<img\b[^>]*(?:data-mediumthumb|data-thumb_url|data-src|data-original|data-lazy-src|data-image|data-thumb|src)\s*=\s*["']([^"']+)["'][^>]*>/i)
      ||raw.match(/(?:poster|thumbnail(?:Url)?|thumb(?:Url)?|image(?:Url)?|cover(?:Url)?)\s*["']?\s*[:=]\s*["']([^"']+)["']/i)
      ||raw.match(/background-image\s*:\s*url\(["']?([^"')]+)["']?\)/i);
    var u=m?C.abs(m[1],base||C.base()):'';
    return /(?:default|placeholder|blank|loading)/i.test(u)?'':u;
  };
  C.playlistTitleFrom=function(raw,url){
    raw=C.s(raw);var c=[],m,re,a,i,t;
    re=/<(?:h1|h2|h3|h4|h5|strong)\b[^>]*>([\s\S]{1,420}?)<\/(?:h1|h2|h3|h4|h5|strong)>/ig;
    while((m=re.exec(raw)))c.push(C.strip(m[1]));
    re=/<[^>]*class=["'][^"']*(?:playlist[^"']*(?:title|name)|(?:title|name)[^"']*playlist)[^"']*["'][^>]*>([\s\S]{1,420}?)<\/[^>]+>/ig;
    while((m=re.exec(raw)))c.push(C.strip(m[1]));
    a=C.allAnchors(raw,url||C.base());
    for(i=0;i<a.length;i++){
      if(C.playlistCanonical(a[i].href)!==C.playlistCanonical(url))continue;
      c.push(C.attr(a[i].raw,'aria-label'));c.push(C.attr(a[i].raw,'data-title'));c.push(a[i].title);c.push(a[i].text);
    }
    re=/<img\b[^>]*(?:alt|title)=["']([^"']+)["'][^>]*>/ig;while((m=re.exec(raw)))c.push(m[1]);
    for(i=0;i<c.length;i++){t=C.clean(C.decode(c[i])).replace(/\s+/g,' ');if(!C.isGenericPlaylistLabel(t))return t;}
    return'';
  };
  C.parsePlaylistCards=function(html,base){
    var s=C.s(html),out=[],seen={},blocks=[],m,re,i,b,a,j,u,title,img,count,id,ctx;
    re=/<(?:li|article)\b[^>]*>[\s\S]*?<\/(?:li|article)>/ig;
    while((m=re.exec(s)))if(/\/playlist\/\d+/i.test(m[0]))blocks.push(m[0]);
    function pushBlock(block){
      a=C.allAnchors(block,base||C.base());
      for(j=0;j<a.length;j++){
        u=C.playlistCanonical(a[j].href);if(!u||seen[u])continue;
        title=C.playlistTitleFrom(block,u);img=C.playlistImageFrom(block,u);
        id=(u.match(/\/playlist\/(\d+)/)||[])[1]||'';
        if(!title)title='片单'+(id?' #'+id:'');
        count='';m=block.match(/(\d[\d,.]*)\s*(?:videos?|视频|影片)/i);if(m)count=m[1]+' 个视频';
        seen[u]=1;out.push({url:u,title:title,img:C.image(img,u),rawImg:img,desc:count||'公开片单'});
      }
    }
    for(i=0;i<blocks.length;i++)pushBlock(blocks[i]);
    if(!out.length){
      a=C.allAnchors(s,base||C.base());
      for(i=0;i<a.length;i++){
        u=C.playlistCanonical(a[i].href);if(!u||seen[u])continue;
        ctx=C.context(s,a[i].index,1800,2600);pushBlock((a[i].raw||'')+ctx);
      }
    }
    return out;
  };
  C.playlistList=function(page){
    var u=C.queryPage(C.base()+'/playlists',page||1),h=C.fetchText(u,{ttl:4*60*1000}),cards=C.parsePlaylistCards(h,u);
    return{url:u,cards:cards,html:h};
  };
  C.playlistMeta=function(html,url){
    var s=C.s(html),title=C.meta(s,'og:title')||'',desc=C.meta(s,'og:description')||'',img=C.meta(s,'og:image')||'',m,j,raw;
    title=C.clean(title.replace(/\s*[-|｜]\s*Pornhub.*$/i,''));
    if(!title||C.isGenericPlaylistLabel(title)){
      m=s.match(/(?:playlistObject|PLAYLIST_VIEW)\s*=\s*({[\s\S]+?});/i);
      if(m){try{j=JSON.parse(m[1]);title=C.clean(j.title||'');desc=C.clean(j.description||desc);}catch(e){}}
    }
    if(!title||C.isGenericPlaylistLabel(title)){m=s.match(/>Videos\s+in\s+(.+?)\s+[Pp]laylist</i);if(m)title=C.strip(m[1]);}
    if(!title||C.isGenericPlaylistLabel(title))title=C.playlistTitleFrom(s.substring(0,Math.min(s.length,24000)),url);
    return{title:title||'片单',desc:C.clean(desc),img:img};
  };
  C.playlistContract=function(html,url){
    var s=C.s(html),m,id='',count=0,token='';
    m=s.match(/var\s+playlistId\s*=\s*["']([^"']+)["']/i);if(m)id=m[1];
    if(!id){m=C.s(url).match(/\/playlist\/(\d+)/i);if(m)id=m[1];}
    m=s.match(/var\s+itemsCount\s*=\s*([0-9]+)\s*\|\|/i)||s.match(/\bitemsCount\s*[:=]\s*([0-9]+)/i);if(m)count=parseInt(m[1],10)||0;
    m=s.match(/var\s+token\s*=\s*["']([^"']+)["']/i)||s.match(/\btoken\s*[:=]\s*["']([^"']+)["']/i);if(m)token=C.decode(m[1]);
    return{id:id,count:count,token:token,pages:count>36?(Math.ceil((count-36)/40)+1):1};
  };
  C.playlistDetail=function(url,page){
    page=parseInt(page||1,10)||1;
    var h=C.fetchText(url,{ttl:4*60*1000,auth:C.accountReady()}),meta=C.playlistMeta(h,url),ct=C.playlistContract(h,url),body=h,videos=[];
    if(page>1&&ct.id&&ct.token){
      var chunk=C.base()+'/playlist/viewChunked?id='+C.q(ct.id)+'&page='+page+'&token='+C.q(ct.token);
      body=C.fetchText(chunk,{ttl:4*60*1000,auth:C.accountReady(),ref:url,timeout:10000});
    }
    videos=C.parseVideoBlocks?C.parseVideoBlocks(body,page>1?url:url):[];
    if(!videos.length)videos=C.parseVideoCards(body,url);
    return{url:url,title:meta.title,desc:meta.desc,rawImg:meta.img,img:C.image(meta.img,url),videos:videos,html:h,count:ct.count,pages:ct.pages,page:page,contract:ct};
  };
})();


(function accountPatch() {
  var C = PornhubCore;
  var verifiedKey = 'ph_account_verified_session_v1';
  var boundKey = 'ph_account_manual_binding_v1';
  var baseKey = 'ph_account_verified_base_v1';
  function rawLive() { try { return C.clean(getCookie(C.base())); } catch (e) { return ''; } }
  function disableVerification() { setItem(verifiedKey, '0'); }
  function activeCookie() {
    if (!C.authEnabled() || getItem(verifiedKey, '0') !== '1') return '';
    var saved = C.savedCookie(), live = rawLive();
    if (!saved || !live || saved !== live || getItem(baseKey,'') !== C.base()) { disableVerification(); setItem(boundKey, '0'); return ''; }
    return saved;
  }
  var readName = C.accountName, readAvatar = C.accountAvatar;
  C.liveCookie = activeCookie;
  var previousHeaders = C.headers;
  C.headers = function (ref,auth,accept) {
    var h=previousHeaders(ref,false,accept), cookie=auth?activeCookie():'';
    h.Cookie=cookie||'platform=pc'; return h;
  };
  C.accountReady = function () { return !!activeCookie(); };
  C.accountIdentityReady = function () {
    return !!activeCookie() && getItem(boundKey, '0') === '1' && C.isSafeUsername(readName());
  };
  C.accountName = function () { return C.accountIdentityReady() ? readName() : ''; };
  C.accountAvatar = function () { return C.accountIdentityReady() ? readAvatar() : ''; };
  C.securityIdentity = function () { return {name:'', source:''}; };
  C.detectAccountName = function () { return ''; };
  C.syncWebCookie = function () {
    var cookie = rawLive();
    if (!cookie) { disableVerification(); return {ok:false,identity:false,message:'未读取到 X5 会话，请在官方网页登录后重新同步。'}; }
    var previous = C.savedCookie(), changed = !previous || previous !== cookie || getItem(baseKey,'') !== C.base();
    // Disarm before requesting: failures preserve stored data but cannot claim a login.
    disableVerification();
    if (changed) setItem(boundKey, '0');
    var sec = C.fetchWithCookie(C.base()+'/user/security', cookie);
    var loginForm = /\/front\/authenticate|<form\b[^>]*(?:login|signin)|name=["'](?:password|passwd)["']/i.test(C.s(sec));
    if (C.isBad(sec) || loginForm || !/logout|log\s*out/i.test(C.s(sec)) || rawLive() !== cookie)
      return {ok:false,identity:false,message:'无法确认 X5 登录状态；普通 Cookie 变化也可能导致重新验证和手动绑定。旧数据已保留，请检查官方登录或网络后重试。'};
    // Invalidate before replacing the session; old identity is never adopted on migration.
    if (changed) setItem(boundKey, '0');
    setItem(C.authCookieKey, cookie); setItem(C.authEnabledKey, '1');
    setItem(C.authSessionKey, C.cookieFingerprint(cookie));
    setItem(baseKey, C.base()); setItem(verifiedKey, '1');
    var identity = C.accountIdentityReady();
    return {ok:true,identity:identity,name:identity?C.accountName():'',message:'检测到可能的登录会话，尚无法自动验证身份；请在官方网页确认并手动绑定自己的用户名。'+(changed?'普通 Cookie 变化也可能需要重新验证并手动绑定，旧数据已保留。':(identity?'此前的手动绑定仍保留，请核对。':''))};
  };
  C.setAccountName = function (n) {
    n = C.clean(n);
    if (!C.isSafeUsername(n) || !activeCookie()) return '';
    setItem(boundKey, '0');
    setItem(C.accountNameKey,n); setItem(C.accountAvatarKey,''); setItem(C.accountIdentitySourceKey,'manual');
    if (!activeCookie()) return '';
    setItem(boundKey,'1'); return n;
  };
  C.logoutLocal = function () {
    disableVerification(); setItem(boundKey,'0'); setItem(C.authEnabledKey,'0');
    setItem(C.authCookieKey,''); setItem(C.authSessionKey,''); setItem(baseKey,''); return true;
  };
  var oldAccountUrl = C.accountUrl;
  C.accountUrl = function (kind,page) {
    if (!C.accountReady()) return '';
    if ((kind==='history'||kind==='favorites'||kind==='subscriptions') && !C.accountIdentityReady()) return '';
    return oldAccountUrl(kind,page);
  };
  // Never reuse the old shared auth cache, including its stale-error fallback.
  var oldFetchText = C.fetchText;
  C.fetchText = function (url,opt) {
    if (opt && opt.auth) return C.fetchAuthPage(url,opt);
    return oldFetchText(url,opt);
  };
  C.fetchAuthPage = function (url,opt) {
    opt=opt||{}; var cookie=activeCookie(); if(!cookie)return '';
    var h=C.headers(opt.ref||url,false,opt.accept); h.Cookie=cookie;
    try { var body=C.s(fetch(url,{timeout:opt.timeout||12000,headers:h})); return activeCookie()===cookie?body:''; } catch(e) { return ''; }
  };
})();

/* module: runtime (apps/video/pornhub/releases/0.1.0-test.1/runtime.js) */
/* Pornhub Remote Runtime 0.1.0-test.1 */
var PornhubRemoteRuntime=(function(){
  var R={version:'0.1.0-test.1',build:10101};
  var A='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/pornhub/assets/';
  function add(d,x){d.push(x);}
  function title(t){try{setPageTitle(t);}catch(e){}}
  function section(d,t,desc){add(d,{title:t,desc:desc||'',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});}
  function icon(d,t,desc,ico,url){add(d,{title:t,desc:desc||'',pic_url:A+ico+'.svg',col_type:'icon_4',url:url,extra:{lineVisible:false}});}
  function videoCard(c){return{title:c.title||'Video',desc:c.desc||'',pic_url:c.img||'',url:PornhubCore.page('pornhubDetail',{u:c.url}),col_type:'movie_2',extra:{id:'ph_video_'+PornhubCore.hash(c.url),lineVisible:false}};}
  function renderVideos(d,a,limit){limit=limit||a.length;for(var i=0;i<a.length&&i<limit;i++)add(d,videoCard(a[i]));}
  function renderProfiles(d,a){for(var i=0;i<a.length;i++){var p=a[i];add(d,{title:p.title,desc:p.desc||p.type||'',pic_url:p.img||'',url:PornhubCore.page('pornhubProfile',{u:p.url}),col_type:'avatar',extra:{id:'ph_profile_'+PornhubCore.hash(p.url),lineVisible:false}});}}
  function empty(d,t,desc,url){section(d,t,desc);if(url)add(d,{title:'在原站网页打开',desc:url,col_type:'text_1',url:'web://'+url,extra:{lineVisible:false}});}
  function searchInputUrl(){return'input://'+JSON.stringify({value:'',hint:'搜索视频、演员、频道',js:"'hiker://page/pornhubSearch?rule='+encodeURIComponent('"+PornhubCore.ruleTitle()+"')+'&simple=true&q='+encodeURIComponent(input)"});}

  R.home=function(){title('Pornhub');var d=[],b=PornhubCore.base();add(d,{title:'',desc:'',pic_url:A+'banner.svg',col_type:'pic_1_full',url:'hiker://empty',extra:{lineVisible:false}});
    icon(d,'搜索','视频 / 创作者','search',searchInputUrl());
    icon(d,'分类','同步站点分类','categories',PornhubCore.page('pornhubCategories'));
    icon(d,'创作者','Pornstars / Channels','creators',PornhubCore.page('pornhubCreators'));
    icon(d,PornhubCore.accountReady()?'我的账号':'登录','推荐 / 历史 / 订阅','account',PornhubCore.accountReady()?PornhubCore.page('pornhubAccount'):PornhubCore.page('pornhubLogin'));
    add(d,{title:'推荐',col_type:'scroll_button',url:PornhubCore.page('pornhubCatalog',{m:'home',n:'推荐'})});
    add(d,{title:'最新',col_type:'scroll_button',url:PornhubCore.page('pornhubCatalog',{m:'recent',n:'最新'})});
    add(d,{title:'最多观看',col_type:'scroll_button',url:PornhubCore.page('pornhubCatalog',{m:'viewed',n:'最多观看'})});
    add(d,{title:'最高评分',col_type:'scroll_button',url:PornhubCore.page('pornhubCatalog',{m:'rated',n:'最高评分'})});
    var h=PornhubCore.fetchText(b+'/video',{ttl:3*60*1000}),cards=PornhubCore.parseVideoCards(h,b+'/video');section(d,'首页视频',cards.length?'匿名公开内容 · '+cards.length+' 项':'当前网络未解析到公开列表');renderVideos(d,cards,18);
    if(!cards.length)add(d,{title:'打开原站首页',desc:b,col_type:'text_1',url:'web://'+b+'/',extra:{lineVisible:false}});
    section(d,'更多内容','GIF / Shorts / Playlists 与本地数据');
    icon(d,'GIF','站点 GIF 区','gifs',PornhubCore.page('pornhubGifs'));
    icon(d,'Shorts','短视频入口','shorts',PornhubCore.page('pornhubShorts'));
    icon(d,'本地收藏','本机独立收藏','favorite',PornhubCore.page('pornhubLocalFavorites'));
    icon(d,'浏览历史','本机详情历史','history',PornhubCore.page('pornhubLocalHistory'));
    add(d,{title:'播放列表',desc:'站点公开 Playlists',col_type:'text_1',url:PornhubCore.page('pornhubPlaylists'),extra:{lineVisible:false}});
    add(d,{title:'设置与诊断',desc:R.version+' · Build '+R.build,col_type:'text_1',url:PornhubCore.page('pornhubSettings'),extra:{lineVisible:false}});setResult(d);
  };

  R.catalog=function(){var mode=PornhubCore.param('m','home'),name=PornhubCore.param('n','视频'),page=PornhubCore.pageNo(),b=PornhubCore.base(),u=b+'/video';if(mode==='recent')u+='?o=mr';else if(mode==='viewed')u+='?o=mv';else if(mode==='rated')u+='?o=tr';u=PornhubCore.queryPage(u,page);title(name);var d=[],h=PornhubCore.fetchText(u,{ttl:3*60*1000}),cards=PornhubCore.parseVideoCards(h,u);if(page===1){add(d,{title:'推荐',col_type:'scroll_button',url:PornhubCore.page('pornhubCatalog',{m:'home',n:'推荐'})});add(d,{title:'最新',col_type:'scroll_button',url:PornhubCore.page('pornhubCatalog',{m:'recent',n:'最新'})});add(d,{title:'最多观看',col_type:'scroll_button',url:PornhubCore.page('pornhubCatalog',{m:'viewed',n:'最多观看'})});add(d,{title:'最高评分',col_type:'scroll_button',url:PornhubCore.page('pornhubCatalog',{m:'rated',n:'最高评分'})});}renderVideos(d,cards);if(!cards.length&&page===1)empty(d,'没有解析到视频','可能是区域访问、验证页或站点 DOM 变化。',u);setResult(d);};

  R.categories=function(){title('分类');var d=[],a=PornhubCore.categories(false);section(d,'全部分类',a.length?'已同步 '+a.length+' 个站点分类':'结构化分类接口与网页分类均未解析成功');for(var i=0;i<a.length;i++)add(d,{title:a[i].name,col_type:'flex_button',url:PornhubCore.page('pornhubCategory',{u:a[i].url,n:a[i].name})});if(!a.length)empty(d,'分类暂不可用','可以打开原站分类页确认当前网络状态。',PornhubCore.base()+'/categories');setResult(d);};
  R.category=function(){var u=PornhubCore.param('u',PornhubCore.base()+'/video'),n=PornhubCore.param('n','分类'),page=PornhubCore.pageNo();u=PornhubCore.queryPage(u,page);title(n);var d=[],h=PornhubCore.fetchText(u,{ttl:4*60*1000}),cards=PornhubCore.parseVideoCards(h,u);if(page===1)add(d,{title:'全部分类',col_type:'scroll_button',url:PornhubCore.page('pornhubCategories')});renderVideos(d,cards);if(!cards.length&&page===1)empty(d,'该分类暂无结果','当前页面未识别到视频卡片。',u);setResult(d);};

  R.searchPage=function(){var q=PornhubCore.param('q',''),o=PornhubCore.param('o',''),p=PornhubCore.param('p',''),min=PornhubCore.param('min',''),max=PornhubCore.param('max',''),page=PornhubCore.pageNo();title(q?'搜索 · '+q:'搜索');var d=[];add(d,{title:'搜索关键词',desc:q||'点击输入',col_type:'input',url:"(function(){var q=String(input||'').trim();return 'hiker://page/pornhubSearch?rule='+encodeURIComponent('"+PornhubCore.ruleTitle()+"')+'&simple=true&q='+encodeURIComponent(q);})()",extra:{defaultValue:q,onChange:"putMyVar('ph_search_input',String(input||''))"}});if(!q){section(d,'开始搜索','输入关键词后可继续按排序、制作类型和时长过滤。');setResult(d);return;}
    section(d,'排序','');var sorts=[['相关',''],['最新','mr'],['最多观看','mv'],['最高评分','tr']],i,x;for(i=0;i<sorts.length;i++){x=sorts[i];add(d,{title:(o===x[1]?'● ':'')+x[0],col_type:'scroll_button',url:PornhubCore.page('pornhubSearch',{q:q,o:x[1],p:p,min:min,max:max})});}
    section(d,'制作类型','');var prods=[['全部',''],['专业','professional'],['自制','homemade']];for(i=0;i<prods.length;i++){x=prods[i];add(d,{title:(p===x[1]?'● ':'')+x[0],col_type:'scroll_button',url:PornhubCore.page('pornhubSearch',{q:q,o:o,p:x[1],min:min,max:max})});}
    section(d,'时长','');var ds=[['全部','',''],['<10分钟','','10'],['10–20','10','20'],['20–30','20','30'],['30+','30','']];for(i=0;i<ds.length;i++){x=ds[i];add(d,{title:(min===x[1]&&max===x[2]?'● ':'')+x[0],col_type:'scroll_button',url:PornhubCore.page('pornhubSearch',{q:q,o:o,p:p,min:x[1],max:x[2]})});}
    var r=PornhubCore.searchVideos(q,page,{o:o,p:p,min:min,max:max});section(d,'搜索结果',r.cards.length?r.cards.length+' 项 · '+r.route:'未识别到结果');renderVideos(d,r.cards);if(!r.cards.length&&page===1)empty(d,'没有匹配结果','可换关键词或打开原站搜索。',r.url);setResult(d);};
  R.search=function(){var q='';try{q=String(MY_KEYWORD||'');}catch(e){q=PornhubCore.param('q','');}var page=PornhubCore.pageNo(),d=[],r=PornhubCore.searchVideos(q,page,{});renderVideos(d,r.cards);if(!r.cards.length&&page===1)empty(d,'没有匹配结果','本次搜索未返回可识别视频。',r.url);setResult(d);};

  R.detail=function(){var u=PornhubCore.param('u',''),d=[];if(!u){empty(d,'缺少视频地址','请从列表重新进入。');setResult(d);return;}var h=PornhubCore.fetchText(u,{force:true,ttl:0,auth:PornhubCore.authEnabled(),timeout:12000});if(PornhubCore.isBad(h)){title('视频详情');empty(d,'详情加载失败','原站返回验证页、空页面或网络异常。',u);setResult(d);return;}var x=PornhubCore.detail(h,u);title(x.title);PornhubCore.addHistory({url:u,title:x.title,img:PornhubCore.image(x.cover,u),rawImg:x.cover,desc:[x.duration,x.views?x.views+' views':''].filter(function(v){return!!v;}).join(' · ')});add(d,{title:x.title,desc:[x.duration,x.views?x.views+' views':'',x.date].filter(function(v){return!!v;}).join(' · '),pic_url:PornhubCore.image(x.cover,u),url:'hiker://empty',col_type:'movie_1_left_pic',extra:{lineVisible:false}});
    add(d,{title:'▶ 立即播放',desc:x.sources.length?(x.sources.length+' 个可用 HLS 画质'):'未发现直链，点击后使用网页媒体提取',col_type:'text_1',url:$(u).lazyRule(function(boot,target){var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();return PornhubCore.resolvePlay(target);},PornhubCore.bootstrap,u),extra:{id:'ph_play_'+PornhubCore.hash(u),lineVisible:false}});
    var fav=PornhubCore.isFav(u);add(d,{title:fav?'取消本地收藏':'加入本地收藏',desc:'独立于 Pornhub 账号收藏，仅保存在本机',col_type:'text_1',url:$(u).lazyRule(function(boot,target,tt,cv,ds){var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();var on=PornhubCore.toggleFav({url:target,title:tt,rawImg:cv,img:PornhubCore.image(cv,target),desc:ds});refreshPage(false);return'toast://'+(on?'已加入本地收藏':'已取消本地收藏');},PornhubCore.bootstrap,u,x.title,x.cover,[x.duration,x.views].filter(function(v){return!!v;}).join(' · ')),extra:{lineVisible:false}});
    add(d,{title:'原站详情 / 评论 / 互动',desc:'站内点赞、评论等写操作先交给官方网页',col_type:'text_1',url:'web://'+u,extra:{lineVisible:false}});
    if(x.author){section(d,'创作者','');add(d,{title:x.author.name,desc:x.author.type,pic_url:x.author.img||'',col_type:'avatar',url:PornhubCore.page('pornhubProfile',{u:x.author.url}),extra:{lineVisible:false}});}if(x.desc){section(d,'简介','');add(d,{title:x.desc,col_type:'rich_text',url:'hiker://empty'});}if(x.categories.length){section(d,'分类','');for(var i=0;i<x.categories.length;i++)add(d,{title:x.categories[i].name,col_type:'scroll_button',url:PornhubCore.page('pornhubCategory',{u:x.categories[i].url,n:x.categories[i].name})});}if(x.tags.length){section(d,'标签','');for(var j=0;j<x.tags.length;j++)add(d,{title:x.tags[j].name,col_type:'flex_button',url:PornhubCore.page('pornhubCategory',{u:x.tags[j].url,n:x.tags[j].name})});}if(x.related.length){section(d,'相关推荐','');renderVideos(d,x.related,16);}setResult(d);};

  R.creators=function(){var kind=PornhubCore.param('kind','pornstars'),q=PornhubCore.param('q',''),page=PornhubCore.pageNo();title('创作者');var d=[];add(d,{title:'Pornstars',col_type:'scroll_button',url:PornhubCore.page('pornhubCreators',{kind:'pornstars'})});add(d,{title:'Channels',col_type:'scroll_button',url:PornhubCore.page('pornhubCreators',{kind:'channels'})});add(d,{title:'Models',col_type:'scroll_button',url:PornhubCore.page('pornhubCreators',{kind:'models'})});add(d,{title:'用户搜索',col_type:'scroll_button',url:PornhubCore.page('pornhubCreators',{kind:'users'})});add(d,{title:'搜索创作者',desc:q||'输入名字',col_type:'input',url:"(function(){var q=String(input||'').trim();return 'hiker://page/pornhubCreators?rule='+encodeURIComponent('"+PornhubCore.ruleTitle()+"')+'&simple=true&kind='+encodeURIComponent('"+kind+"')+'&q='+encodeURIComponent(q);})()",extra:{defaultValue:q}});var r=PornhubCore.creatorList(kind,page,q);renderProfiles(d,r.profiles);if(!r.profiles.length&&page===1)empty(d,'暂未识别到创作者','站点此区域可能变更结构；可从原站网页继续。',r.url);setResult(d);};
  R.profile=function(){var u=PornhubCore.param('u',''),d=[];if(!u){empty(d,'缺少创作者地址','请重新进入。');setResult(d);return;}var x=PornhubCore.profile(u);title(x.name);add(d,{title:x.name,desc:x.desc||PornhubCore.profileType(u),pic_url:x.img||'',col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});add(d,{title:'原站主页',desc:u,col_type:'text_1',url:'web://'+u,extra:{lineVisible:false}});section(d,'公开视频',x.videos.length?x.videos.length+' 项':'当前页未解析到视频');renderVideos(d,x.videos);if(!x.videos.length)empty(d,'暂无可展示视频','可打开原站主页查看其他标签页。',u);setResult(d);};

  R.gifs=function(){var q=PornhubCore.param('q',''),page=PornhubCore.pageNo();title('GIF');var d=[];add(d,{title:'搜索 GIF',desc:q||'输入关键词',col_type:'input',url:"(function(){var q=String(input||'').trim();return 'hiker://page/pornhubGifs?rule='+encodeURIComponent('"+PornhubCore.ruleTitle()+"')+'&simple=true&q='+encodeURIComponent(q);})()",extra:{defaultValue:q}});var r=PornhubCore.gifList(page,q);for(var i=0;i<r.cards.length;i++){var c=r.cards[i];add(d,{title:c.title,desc:'GIF · 点击媒体提取',pic_url:c.img||'',col_type:'movie_2',url:'video://'+c.url,extra:{id:'ph_gif_'+PornhubCore.hash(c.url),lineVisible:false}});}if(!r.cards.length&&page===1)empty(d,'GIF 暂不可用','本版未从当前页面识别到 GIF 卡片。',r.url);setResult(d);};
  R.shorts=function(){var page=PornhubCore.pageNo();title('Shorts');var d=[],r=PornhubCore.shortList(page);for(var i=0;i<r.cards.length;i++){var c=r.cards[i];add(d,{title:c.title,desc:'Short',pic_url:c.img||'',col_type:'movie_2',url:'video://'+c.url,extra:{id:'ph_short_'+PornhubCore.hash(c.url),lineVisible:false}});}if(!r.cards.length&&page===1)empty(d,'Shorts 暂不可用','当前站点入口或 DOM 可能发生变化。',r.url);setResult(d);};
  R.playlists=function(){var page=PornhubCore.pageNo();title('Playlists');var d=[],r=PornhubCore.playlistList(page);section(d,'公开播放列表',r.links.length?r.links.length+' 项':'当前页面未识别到播放列表');for(var i=0;i<r.links.length;i++)add(d,{title:r.links[i].name,col_type:'text_1',url:'web://'+r.links[i].url,extra:{lineVisible:false}});if(!r.links.length)empty(d,'Playlists 暂不可用','先保留原站入口；后续根据实机结构继续原生化。',r.url);setResult(d);};

  R.login=function(){title('Pornhub 登录');var d=[];section(d,'网页登录','不保存密码。请在下方官方页面完成登录、验证码或二次验证，然后点击“同步登录状态”。');add(d,{title:'',desc:'list&&screen-300',col_type:'x5_webview_single',url:PornhubCore.base()+'/login',extra:{ua:PornhubCore.ua,canBack:true,showProgress:true}});add(d,{title:'同步网页登录状态',desc:PornhubCore.accountReady()?'当前已保存 Cookie':'读取官方网页 Cookie 并保存到本小程序账号会话',col_type:'text_1',url:$(PornhubCore.base()).lazyRule(function(boot){var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();var r=PornhubCore.syncWebCookie();if(r.ok){refreshPage(false);return'toast://'+r.message;}return'toast://'+r.message;},PornhubCore.bootstrap),extra:{lineVisible:false}});add(d,{title:'账号用户名',desc:PornhubCore.accountName()||'若自动识别失败，点此手动填写',col_type:'text_1',url:'input://'+JSON.stringify({value:PornhubCore.accountName(),hint:'Pornhub 用户名',js:"(function(){var n=String(input||'').trim();var __phBridge=eval((function readLocalCore(p){\n var uri=getPath(p);if(typeof uri!=='string'||!/^file:\\/\\/\\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');\n var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');\n var input=null,out=new java.io.ByteArrayOutputStream(),count=0;\n try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}\n})(\"hiker://files/tiankong/Pornhub/main.js\"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();PornhubCore.setAccountName(n);refreshPage(false);return 'toast://用户名已保存';})()"}),extra:{lineVisible:false}});add(d,{title:'进入我的账号',desc:'推荐 / Feed / 历史 / 站内收藏 / 订阅',col_type:'text_1',url:PornhubCore.page('pornhubAccount'),extra:{lineVisible:false}});setResult(d);};
  R.account=function(){title('我的账号');var d=[],ready=PornhubCore.accountReady(),name=PornhubCore.accountName();add(d,{title:ready?(name||'已登录'):'未同步登录',desc:ready?'Pornhub Cookie 会话已启用':'请先完成网页登录并同步 Cookie',pic_url:A+'account.svg',col_type:'avatar',url:ready?'hiker://empty':PornhubCore.page('pornhubLogin'),extra:{lineVisible:false}});if(!ready){add(d,{title:'前往登录',col_type:'text_1',url:PornhubCore.page('pornhubLogin'),extra:{lineVisible:false}});setResult(d);return;}icon(d,'为你推荐','账号推荐','home',PornhubCore.page('pornhubAccountList',{kind:'recommended',n:'为你推荐'}));icon(d,'Feed','订阅动态','feed',PornhubCore.page('pornhubAccountList',{kind:'feed',n:'Feed'}));icon(d,'观看历史','站内账号历史','history',PornhubCore.page('pornhubAccountList',{kind:'history',n:'观看历史'}));icon(d,'站内收藏','Pornhub 账号收藏','favorite',PornhubCore.page('pornhubAccountList',{kind:'favorites',n:'站内收藏'}));add(d,{title:'订阅的创作者',desc:'账号 subscriptions',col_type:'text_1',url:PornhubCore.page('pornhubSubscriptions'),extra:{lineVisible:false}});add(d,{title:'重新同步 Cookie',desc:'网页登录状态有变化时使用',col_type:'text_1',url:PornhubCore.page('pornhubLogin'),extra:{lineVisible:false}});add(d,{title:'退出本小程序账号会话',desc:'仅停用本小程序保存的 Cookie，不删除官方网页 Cookie',col_type:'text_1',url:$(PornhubCore.authEnabledKey).lazyRule(function(boot){var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();PornhubCore.logoutLocal();refreshPage(false);return'toast://已退出本小程序账号会话';},PornhubCore.bootstrap),extra:{lineVisible:false}});setResult(d);};
  R.accountList=function(){var kind=PornhubCore.param('kind','recommended'),n=PornhubCore.param('n','账号内容'),page=PornhubCore.pageNo();title(n);var d=[];if(!PornhubCore.accountReady()){empty(d,'登录状态不可用','请先登录并同步 Cookie。');add(d,{title:'去登录',col_type:'text_1',url:PornhubCore.page('pornhubLogin')});setResult(d);return;}var r=PornhubCore.accountVideos(kind,page);renderVideos(d,r.cards);if(!r.cards.length&&page===1)empty(d,r.error||'账号页没有可展示视频','若官方网页能正常查看，请把实机截图发来继续适配。',r.url);setResult(d);};
  R.subscriptions=function(){var page=PornhubCore.pageNo();title('订阅的创作者');var d=[],r=PornhubCore.subscriptions(page);renderProfiles(d,r.profiles);if(!r.profiles.length&&page===1)empty(d,r.error||'暂无订阅列表','如果账号名未自动识别，可在登录页手动填写。',r.url);setResult(d);};

  R.localFavorites=function(){title('本地收藏');var d=[],a=PornhubCore.readList(PornhubCore.favoriteKey);section(d,'本地收藏',a.length+' 项 · 与 Pornhub 账号收藏相互独立');renderVideos(d,a);if(!a.length)section(d,'还没有本地收藏','在视频详情页点击“加入本地收藏”。');setResult(d);};
  R.localHistory=function(){title('浏览历史');var d=[],a=PornhubCore.readList(PornhubCore.historyKey);section(d,'最近浏览',a.length+' 项');renderVideos(d,a);if(!a.length)section(d,'暂无历史','打开视频详情后会自动记录。');setResult(d);};

  R.settings=function(){title('设置与诊断');var d=[],b=PornhubCore.base(),h=PornhubCore.fetchText(b+'/video',{force:true,ttl:0}),cards=PornhubCore.parseVideoCards(h,b+'/video'),cats=PornhubCore.categories(false);section(d,'运行信息','');add(d,{title:'版本',desc:R.version+' · Build '+R.build,col_type:'text_1',url:'hiker://empty'});add(d,{title:'当前站点',desc:b,col_type:'text_1',url:'input://'+JSON.stringify({value:b,hint:'https://www.pornhub.com',js:"(function(){var v=String(input||'').trim().replace(/\\/+$/,'');if(!/^https?:\\/\\//i.test(v))return 'toast://请输入完整 https:// 地址';setItem('"+PornhubCore.baseKey+"',v);refreshPage(false);return 'toast://站点地址已更新';})()"})});add(d,{title:'账号状态',desc:PornhubCore.accountReady()?'已启用 · '+(PornhubCore.accountName()||'用户名待确认'):'未启用',col_type:'text_1',url:PornhubCore.page('pornhubLogin')});section(d,'实时诊断','');add(d,{title:'公开列表',desc:'HTML '+h.length+' 字符 · 视频卡 '+cards.length,col_type:'text_1',url:'hiker://empty'});add(d,{title:'分类接口',desc:cats.length+' 个分类',col_type:'text_1',url:'hiker://empty'});add(d,{title:'重新请求首页',desc:'绕过短缓存重新请求匿名列表',col_type:'text_1',url:$(b).lazyRule(function(boot,u){var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();PornhubCore.fetchText(u+'/video',{force:true,ttl:0});refreshPage(false);return'toast://已重新请求';},PornhubCore.bootstrap,b)});section(d,'本地数据','');add(d,{title:'清空本地浏览历史',col_type:'text_1',url:$(PornhubCore.historyKey).lazyRule(function(boot,key){var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();PornhubCore.writeList(key,[]);refreshPage(false);return'toast://历史已清空';},PornhubCore.bootstrap,PornhubCore.historyKey)});add(d,{title:'清空本地收藏',col_type:'text_1',url:$(PornhubCore.favoriteKey).lazyRule(function(boot,key){var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();PornhubCore.writeList(key,[]);refreshPage(false);return'toast://本地收藏已清空';},PornhubCore.bootstrap,PornhubCore.favoriteKey)});section(d,'远程版本','');add(d,{title:'检查更新',desc:'只检查，不自动切版本',col_type:'text_1',url:$(PornhubCore.bootstrap).lazyRule(function(boot){var r={message:'本地候选不支持远程更新检查'};return'toast://'+(r&&r.message?r.message:'检查完成');},PornhubCore.bootstrap)});add(d,{title:'原站网页',desc:b,col_type:'text_1',url:'web://'+b+'/'});setResult(d);};

  R.module=function(){return{home:R.home,catalog:R.catalog,categories:R.categories,category:R.category,search:R.search,searchPage:R.searchPage,detail:R.detail,creators:R.creators,profile:R.profile,gifs:R.gifs,shorts:R.shorts,playlists:R.playlists,login:R.login,account:R.account,accountList:R.accountList,subscriptions:R.subscriptions,localFavorites:R.localFavorites,localHistory:R.localHistory,settings:R.settings};};
  return R;
})();


/* module: uiPatch2 (apps/video/pornhub/releases/0.1.0-test.2/ui_patch.js) */
/* Pornhub Remote UI Patch 0.1.0-test.2 */
(function(){
  if(typeof PornhubRemoteRuntime!=='object'||typeof PornhubCore!=='object')throw new Error('Pornhub Test2 runtime preflight failed');
  var R=PornhubRemoteRuntime,C=PornhubCore;
  var A='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/pornhub/assets/';
  R.version='0.1.0-test.2';R.build=10102;
  function add(d,x){d.push(x);}
  function title(t){try{setPageTitle(t);}catch(e){}}
  function section(d,t,desc){add(d,{title:t,desc:desc||'',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});}
  function icon(d,t,desc,ico,url){add(d,{title:t,desc:desc||'',pic_url:A+ico+'.svg',col_type:'icon_4',url:url,extra:{lineVisible:false}});}
  function videoCard(c){return{title:c.title||'Video',desc:c.desc||'',pic_url:c.img||'',url:C.page('pornhubDetail',{u:c.url}),col_type:'movie_2',extra:{id:'ph_video_'+C.hash(c.url),lineVisible:false}};}
  function renderVideos(d,a,limit){limit=limit||a.length;for(var i=0;i<a.length&&i<limit;i++)add(d,videoCard(a[i]));}
  function empty(d,t,desc,url){section(d,t,desc);if(url)add(d,{title:'在原站网页打开',desc:url,col_type:'text_1',url:'web://'+url,extra:{lineVisible:false}});}
  function profileTypeText(t){return t==='channel'?'频道':t==='pornstar'?'Pornstar':t==='model'?'Model':t==='user'?'用户':t||'创作者';}
  function profileCard(p){return{title:p.title||C.profileSlugName(p.url)||'创作者',desc:profileTypeText(p.type),pic_url:p.img||A+'account.svg',url:C.page('pornhubProfile',{u:p.url,n:p.title||'',im:p.rawImg||''}),col_type:'avatar',extra:{id:'ph_profile_'+C.hash(p.url),lineVisible:false}};}
  function renderProfiles(d,a){for(var i=0;i<a.length;i++)add(d,profileCard(a[i]));}
  function searchInputUrl(){return'input://'+JSON.stringify({value:'',hint:'搜索视频、演员、频道',js:"'hiker://page/pornhubSearch?rule='+encodeURIComponent('"+C.ruleTitle()+"')+'&simple=true&q='+encodeURIComponent(input)"});}

  R.home=function(){
    title('Pornhub');var d=[],b=C.base();
    add(d,{title:'Pornhub',desc:'原生浏览 · 多画质播放 · 账号会话',pic_url:A+'icon.svg',col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});
    icon(d,'搜索','视频 / 创作者','search',searchInputUrl());
    icon(d,'分类','站点分类','categories',C.page('pornhubCategories'));
    icon(d,'创作者','Pornstars / Channels','creators',C.page('pornhubCreators'));
    icon(d,C.accountReady()?'我的':'登录','账号推荐 / 历史','account',C.accountReady()?C.page('pornhubAccount'):C.page('pornhubLogin'));
    add(d,{title:'推荐',col_type:'scroll_button',url:C.page('pornhubCatalog',{m:'home',n:'推荐'})});
    add(d,{title:'最新',col_type:'scroll_button',url:C.page('pornhubCatalog',{m:'recent',n:'最新'})});
    add(d,{title:'最多观看',col_type:'scroll_button',url:C.page('pornhubCatalog',{m:'viewed',n:'最多观看'})});
    add(d,{title:'最高评分',col_type:'scroll_button',url:C.page('pornhubCatalog',{m:'rated',n:'最高评分'})});
    var h=C.fetchText(b+'/video',{ttl:3*60*1000}),cards=C.parseVideoCards(h,b+'/video');
    section(d,'首页视频',cards.length?'公开内容 · '+cards.length+' 项':'当前网络未解析到公开列表');renderVideos(d,cards,18);
    if(!cards.length)add(d,{title:'打开原站首页',desc:b,col_type:'text_1',url:'web://'+b+'/',extra:{lineVisible:false}});
    section(d,'更多','GIF / Shorts / 本地记录');
    icon(d,'GIF','站点 GIF','gifs',C.page('pornhubGifs'));
    icon(d,'Shorts','短视频','shorts',C.page('pornhubShorts'));
    icon(d,'本地收藏','Test1 兼容记录','favorite',C.page('pornhubLocalFavorites'));
    icon(d,'浏览历史','最近浏览','history',C.page('pornhubLocalHistory'));
    add(d,{title:'播放列表',desc:'公开 Playlists',col_type:'text_1',url:C.page('pornhubPlaylists'),extra:{lineVisible:false}});
    add(d,{title:'设置与诊断',desc:R.version+' · Build '+R.build,col_type:'text_1',url:C.page('pornhubSettings'),extra:{lineVisible:false}});
    setResult(d);
  };

  R.detail=function(){
    var u=C.param('u',''),d=[];if(!u){empty(d,'缺少视频地址','请从列表重新进入。');setResult(d);return;}
    var h=C.fetchText(u,{force:false,ttl:2*60*1000,auth:C.authEnabled(),timeout:10000});
    if(C.isBad(h)){title('视频详情');empty(d,'详情加载失败','原站返回验证页、空页面或网络异常。',u);setResult(d);return;}
    var x=C.detail(h,u);title(x.title);C.addHistory({url:u,title:x.title,img:C.image(x.cover,u),rawImg:x.cover,desc:[x.duration,x.views?x.views+' views':''].filter(function(v){return!!v;}).join(' · ')});
    add(d,{title:x.title,desc:[x.duration,x.views?x.views+' views':'',x.date].filter(function(v){return!!v;}).join(' · '),pic_url:C.image(x.cover,u),url:'hiker://empty',col_type:'movie_1_left_pic',extra:{lineVisible:false}});
    add(d,{title:'▶ 立即播放',desc:x.sources.length?(x.sources.length+' 个 HLS 画质 · 已预缓存播放地址'):'点击后自动解析媒体',col_type:'text_1',url:$(u).lazyRule(function(boot,target){var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();return PornhubCore.resolvePlay(target);},C.bootstrap,u),extra:{id:'ph_play_'+C.hash(u),lineVisible:false}});
    if(x.author){section(d,'创作者','');add(d,{title:x.author.name,desc:profileTypeText(x.author.type),pic_url:x.author.img||A+'account.svg',col_type:'avatar',url:C.page('pornhubProfile',{u:x.author.url,n:x.author.name||'',im:x.author.rawImg||''}),extra:{lineVisible:false}});}
    if(x.desc){section(d,'简介','');add(d,{title:x.desc,col_type:'rich_text',url:'hiker://empty'});}
    if(x.categories.length){section(d,'分类','');for(var i=0;i<x.categories.length;i++)add(d,{title:x.categories[i].name,col_type:'scroll_button',url:C.page('pornhubCategory',{u:x.categories[i].url,n:x.categories[i].name})});}
    if(x.tags.length){section(d,'标签','');for(var j=0;j<x.tags.length;j++)add(d,{title:x.tags[j].name,col_type:'flex_button',url:C.page('pornhubCategory',{u:x.tags[j].url,n:x.tags[j].name})});}
    if(x.related.length){section(d,'相关推荐','');renderVideos(d,x.related,16);}
    section(d,'更多操作','播放页不再混入收藏、设置等次要动作');
    add(d,{title:'原站评论与互动',desc:'点赞、评论等账号写操作继续使用官方页面',col_type:'text_1',url:'web://'+u,extra:{lineVisible:false}});
    setResult(d);
  };

  R.creators=function(){
    var kind=C.param('kind','pornstars'),q=C.param('q',''),page=C.pageNo();title('创作者');var d=[];
    add(d,{title:'Pornstars',col_type:'scroll_button',url:C.page('pornhubCreators',{kind:'pornstars'})});
    add(d,{title:'Channels',col_type:'scroll_button',url:C.page('pornhubCreators',{kind:'channels'})});
    add(d,{title:'Models',col_type:'scroll_button',url:C.page('pornhubCreators',{kind:'models'})});
    add(d,{title:'用户搜索',col_type:'scroll_button',url:C.page('pornhubCreators',{kind:'users'})});
    add(d,{title:'搜索创作者',desc:q||'输入名字',col_type:'input',url:"(function(){var q=String(input||'').trim();return 'hiker://page/pornhubCreators?rule='+encodeURIComponent('"+C.ruleTitle()+"')+'&simple=true&kind='+encodeURIComponent('"+kind+"')+'&q='+encodeURIComponent(q);})()",extra:{defaultValue:q}});
    var r=C.creatorList(kind,page,q);renderProfiles(d,r.profiles);if(!r.profiles.length&&page===1)empty(d,'暂未识别到创作者','站点此区域可能变更结构；可从原站网页继续。',r.url);setResult(d);
  };

  R.profile=function(){
    var u=C.param('u',''),seed=C.param('n',''),seedImg=C.param('im',''),d=[];if(!u){empty(d,'缺少创作者地址','请重新进入。');setResult(d);return;}
    var x=C.profile(u),name=x.name;if(!name||/^(creator|profile)$/i.test(name))name=seed||C.profileSlugName(u)||'创作者';
    var pic=x.img||(seedImg?C.image(seedImg,u):'')||A+'account.svg';title(name);
    add(d,{title:name,desc:profileTypeText(C.profileType(u)),pic_url:pic,col_type:'avatar',url:'hiker://empty',extra:{lineVisible:false}});
    section(d,'公开视频',x.videos.length?x.videos.length+' 项':'当前页未解析到视频');renderVideos(d,x.videos);
    if(!x.videos.length)empty(d,'暂无可展示视频','可打开原站主页查看其他标签页。',u);
    add(d,{title:'原站主页',desc:'查看完整资料 / 动态 / 互动',col_type:'text_1',url:'web://'+u,extra:{lineVisible:false}});
    setResult(d);
  };

  R.login=function(){
    title('Pornhub 登录');var d=[],ready=C.accountReady(),name=C.accountName();
    section(d,'账号登录','Test2 改为完整网页登录，不再把登录框挤在小程序页面里。');
    add(d,{title:'① 打开 Pornhub 官方登录页',desc:'在完整网页中完成邮箱密码、Google / X、验证码或二次验证',pic_url:A+'account.svg',col_type:'movie_1_left_pic',url:'web://'+C.base()+'/login',extra:{lineVisible:false}});
    add(d,{title:'② 登录完成后返回小程序',desc:'网页里确认已经进入账号状态，再按返回键回到本页',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});
    add(d,{title:'③ 同步登录状态',desc:ready?'当前已有本地账号会话，重新同步可刷新 Cookie':'读取官方网页 Cookie；不会保存账号密码',col_type:'text_1',url:$(C.base()).lazyRule(function(boot){var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();var r=PornhubCore.syncWebCookie();if(r.ok){refreshPage(false);return'toast://'+r.message;}return'toast://'+r.message;},C.bootstrap),extra:{lineVisible:false,id:'ph_login_sync'}});
    if(ready){
      section(d,'当前账号','Cookie 会话已启用');
      add(d,{title:name||'已登录',desc:'推荐 / Feed / 历史 / 收藏 / 订阅',pic_url:A+'account.svg',col_type:'avatar',url:C.page('pornhubAccount'),extra:{lineVisible:false}});
      add(d,{title:'进入我的账号',col_type:'text_1',url:C.page('pornhubAccount'),extra:{lineVisible:false}});
    }
    if(ready&&!name){
      section(d,'兼容设置','只有自动识别账号名失败时才需要填写');
      add(d,{title:'手动填写账号用户名',desc:'用于历史 / 收藏 / 订阅 URL',col_type:'text_1',url:'input://'+JSON.stringify({value:'',hint:'Pornhub 用户名',js:"(function(){var n=String(input||'').trim();var __phBridge=eval((function readLocalCore(p){\n var uri=getPath(p);if(typeof uri!=='string'||!/^file:\\/\\/\\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');\n var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');\n var input=null,out=new java.io.ByteArrayOutputStream(),count=0;\n try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}\n})(\"hiker://files/tiankong/Pornhub/main.js\"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();PornhubCore.setAccountName(n);refreshPage(false);return 'toast://用户名已保存';})()"}),extra:{lineVisible:false}});
    }
    setResult(d);
  };

  R.localFavorites=function(){title('本地收藏');var d=[],a=C.readList(C.favoriteKey);section(d,'Test1 本地收藏',a.length+' 项 · Test2 详情页已移除重复收藏按钮，日常收藏建议使用系统标题栏 ♥');renderVideos(d,a);if(!a.length)section(d,'暂无兼容记录','Test2 不再在播放主区域放置自定义收藏按钮。');setResult(d);};
})();


/* module: uiPatch3 (apps/video/pornhub/releases/0.1.0-test.3/ui_patch.js) */
/* Pornhub Remote UI Patch 0.1.0-test.3 */
(function(){
  if(typeof PornhubRemoteRuntime!=='object'||typeof PornhubCore!=='object')throw new Error('Pornhub Test3 runtime preflight failed');
  var R=PornhubRemoteRuntime,C=PornhubCore;
  var A='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/pornhub/assets/';
  R.version='0.1.0-test.3';R.build=10103;
  function add(d,x){d.push(x);}
  function title(t){try{setPageTitle(t);}catch(e){}}
  function section(d,t,desc){add(d,{title:t,desc:desc||'',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});}
  function icon(d,t,desc,ico,url){add(d,{title:t,desc:desc||'',pic_url:A+ico+'.svg',col_type:'icon_4',url:url,extra:{lineVisible:false}});}
  function profileTypeText(t){return t==='channel'?'频道':t==='pornstar'?'Pornstar':t==='model'?'Model':t==='user'?'用户':t||'创作者';}
  function creatorCard(p){
    return{title:p.title||C.profileSlugName(p.url)||'创作者',desc:profileTypeText(p.type)+(p.desc&&p.desc!==p.type?' · '+String(p.desc).replace(/^\w+\s*·?\s*/,''):''),pic_url:p.img||'',url:C.page('pornhubProfile',{u:p.url,n:p.title||'',im:p.rawImg||''}),col_type:'movie_2',extra:{id:'ph_creator3_'+C.hash(p.url),lineVisible:false}};
  }
  function renderCreators(d,a){for(var i=0;i<a.length;i++)add(d,creatorCard(a[i]));}
  function videoCard(c){return{title:c.title||'Video',desc:c.desc||'',pic_url:c.img||'',url:C.page('pornhubDetail',{u:c.url}),col_type:'movie_2',extra:{id:'ph_video_'+C.hash(c.url),lineVisible:false}};}
  function renderVideos(d,a,limit){limit=limit||a.length;for(var i=0;i<a.length&&i<limit;i++)add(d,videoCard(a[i]));}
  function empty(d,t,desc,url){section(d,t,desc);if(url)add(d,{title:'在原站网页打开',desc:url,col_type:'text_1',url:'web://'+url,extra:{lineVisible:false}});}
  function accountNameInput(desc){return{title:'校正账号用户名',desc:desc||'只在自动识别失败时需要；不会读取密码',col_type:'text_1',url:'input://'+JSON.stringify({value:C.accountName()||'',hint:'你自己的 Pornhub 用户名',js:"(function(){var n=String(input||'').trim();var __phBridge=eval((function readLocalCore(p){\n var uri=getPath(p);if(typeof uri!=='string'||!/^file:\\/\\/\\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');\n var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');\n var input=null,out=new java.io.ByteArrayOutputStream(),count=0;\n try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}\n})(\"hiker://files/tiankong/Pornhub/main.js\"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();var v=PornhubCore.setAccountName(n);if(!v)return 'toast://用户名格式无效';refreshPage(false);return 'toast://账号身份已绑定：'+v;})()"}),extra:{lineVisible:false}};}

  R.creators=function(){
    var kind=C.param('kind','pornstars'),q=C.param('q',''),page=C.pageNo();title('创作者');var d=[],tabs=[['pornstars','Pornstars'],['channels','频道'],['models','Models'],['users','用户']],i,t;
    for(i=0;i<tabs.length;i++){t=tabs[i];add(d,{title:(kind===t[0]?'● ':'')+t[1],col_type:'scroll_button',url:C.page('pornhubCreators',{kind:t[0]})});}
    add(d,{title:'搜索创作者',desc:q||'输入名字',col_type:'input',url:"(function(){var q=String(input||'').trim();return 'hiker://page/pornhubCreators?rule='+encodeURIComponent('"+C.ruleTitle()+"')+'&simple=true&kind='+encodeURIComponent('"+kind+"')+'&q='+encodeURIComponent(q);})()",extra:{defaultValue:q}});
    var r=C.creatorList(kind,page,q),label=kind==='pornstars'?'Pornstars':kind==='channels'?'频道':kind==='models'?'Models':'用户';
    section(d,q?'搜索 · '+q:'热门 '+label,r.profiles.length?r.profiles.length+' 位 · 双列资料卡':'当前页没有可靠的创作者卡片');
    renderCreators(d,r.profiles);
    if(!r.profiles.length&&page===1)empty(d,'暂未识别到创作者','Test3 已停止把排名数字和默认图标当作创作者；若原站页面正常，请继续截图当前分类。',r.url);
    setResult(d);
  };

  R.profile=function(){
    var u=C.param('u',''),seed=C.param('n',''),seedImg=C.param('im',''),d=[];if(!u){empty(d,'缺少创作者地址','请重新进入。');setResult(d);return;}
    var x=C.profile(u),name=x.name;if(!name||/^(creator|profile)$/i.test(name))name=seed||C.profileSlugName(u)||'创作者';
    var pic=x.img||(seedImg?C.image(seedImg,u):'');title(name);
    add(d,{title:name,desc:profileTypeText(C.profileType(u))+(x.desc?' · '+x.desc:''),pic_url:pic,col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});
    add(d,{title:'查看原站主页',desc:'完整资料 / 动态 / 互动',col_type:'scroll_button',url:'web://'+u});
    section(d,'公开视频',x.videos.length?x.videos.length+' 项':'当前页未解析到视频');renderVideos(d,x.videos);
    if(!x.videos.length)empty(d,'暂无可展示视频','可以打开原站主页检查该账号的公开视频标签。',u);
    setResult(d);
  };

  R.login=function(){
    title('Pornhub 登录');var d=[],ready=C.accountReady(),name=C.accountName(),avatar=C.accountAvatar();
    section(d,'官方账号登录','账号密码只在 Pornhub 官方网页输入；小程序只同步 Cookie。Test3 不再从首页普通用户链接猜账号身份。');
    add(d,{title:'① 打开官方登录页',desc:'完成邮箱密码 / Google / X / 验证码 / 二次验证',pic_url:A+'account.svg',col_type:'movie_1_left_pic',url:'web://'+C.base()+'/login',extra:{lineVisible:false}});
    add(d,{title:'② 登录成功后返回这里',desc:'建议在网页右上角先确认显示的是你自己的账号',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});
    add(d,{title:'③ 验证并同步账号',desc:ready?'重新读取 Cookie，并通过 /user/security 校验当前登录身份':'读取官方 Cookie → 校验安全页 → 绑定当前账号',col_type:'text_1',url:$(C.base()).lazyRule(function(boot){var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();var r=PornhubCore.syncWebCookie();refreshPage(false);return'toast://'+r.message;},C.bootstrap),extra:{lineVisible:false,id:'ph_login_sync3'}});
    if(ready){
      section(d,'当前同步状态',name?'已确认账号身份':'Cookie 有效，但用户名尚未可靠识别');
      add(d,{title:name||'已登录 · 待绑定用户名',desc:name?('身份来源：'+(C.accountIdentitySource()||'已验证')):'不会再随机显示其他用户；请手动绑定自己的用户名',pic_url:avatar?C.image(avatar,C.base()):A+'account.svg',col_type:'avatar',url:name?C.page('pornhubAccount'):'hiker://empty',extra:{lineVisible:false}});
      if(!name)add(d,accountNameInput('请输入你自己账号主页 /users/ 后面的用户名'));
      else add(d,accountNameInput('如果显示的不是你的账号，可在这里立即校正'));
      add(d,{title:'进入我的账号',desc:name?'账号身份已确认':'推荐 / Feed 可用；历史、收藏、订阅需先绑定用户名',col_type:'text_1',url:C.page('pornhubAccount'),extra:{lineVisible:false}});
    }
    setResult(d);
  };

  R.account=function(){
    title('我的账号');var d=[],ready=C.accountReady(),name=C.accountName(),avatar=C.accountAvatar();
    if(!ready){empty(d,'尚未同步登录','请先在 Pornhub 官方网页登录，再回到小程序同步 Cookie。');add(d,{title:'前往登录',col_type:'text_1',url:C.page('pornhubLogin'),extra:{lineVisible:false}});setResult(d);return;}
    add(d,{title:name||'登录会话已启用',desc:name?('身份已确认 · '+(C.accountIdentitySource()||'verified')):'用户名未确认 · 不会猜测其他用户',pic_url:avatar?C.image(avatar,C.base()):A+'account.svg',col_type:'movie_1_left_pic',url:name?'web://'+C.base()+'/users/'+C.q(name):'hiker://empty',extra:{lineVisible:false}});
    icon(d,'为你推荐','账号推荐','home',C.page('pornhubAccountList',{kind:'recommended',n:'为你推荐'}));
    icon(d,'Feed','订阅动态','feed',C.page('pornhubAccountList',{kind:'feed',n:'Feed'}));
    if(name){
      icon(d,'观看历史','站内账号历史','history',C.page('pornhubAccountList',{kind:'history',n:'观看历史'}));
      icon(d,'站内收藏','Pornhub 账号收藏','favorite',C.page('pornhubAccountList',{kind:'favorites',n:'站内收藏'}));
      section(d,'订阅与主页','与当前已确认用户名绑定');
      add(d,{title:'订阅的创作者',desc:'查看 '+name+' 的 subscriptions',col_type:'text_1',url:C.page('pornhubSubscriptions'),extra:{lineVisible:false}});
      add(d,{title:'我的公开主页',desc:C.base()+'/users/'+name,col_type:'text_1',url:'web://'+C.base()+'/users/'+C.q(name),extra:{lineVisible:false}});
    }else{
      section(d,'需要确认用户名','为避免再次串到别人的账号，观看历史 / 站内收藏 / 订阅暂时锁住。');
      add(d,accountNameInput('绑定你自己的 Pornhub 用户名后立即解锁账号专属页面'));
    }
    section(d,'账号管理','');
    add(d,{title:'重新验证网页登录',desc:'Cookie 或账号变化后使用',col_type:'text_1',url:C.page('pornhubLogin'),extra:{lineVisible:false}});
    if(name)add(d,accountNameInput('显示异常时可手动校正用户名'));
    add(d,{title:'退出本小程序账号会话',desc:'同时清除本小程序保存的用户名和头像，不删除官方网页 Cookie',col_type:'text_1',url:$(C.authEnabledKey).lazyRule(function(boot){var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();PornhubCore.logoutLocal();refreshPage(false);return'toast://已清除本小程序账号会话';},C.bootstrap),extra:{lineVisible:false}});
    setResult(d);
  };

  R.accountList=function(){
    var kind=C.param('kind','recommended'),n=C.param('n','账号内容'),page=C.pageNo();title(n);var d=[];
    if(!C.accountReady()){empty(d,'登录状态不可用','请先登录并同步 Cookie。');setResult(d);return;}
    if((kind==='history'||kind==='favorites')&&!C.accountIdentityReady()){empty(d,'账号用户名未确认','Test3 为避免串号，已阻止使用猜测用户名访问账号专属路径。');add(d,accountNameInput('绑定你自己的用户名后再进入'));setResult(d);return;}
    var r=C.accountVideos(kind,page);renderVideos(d,r.cards);if(!r.cards.length&&page===1)empty(d,r.error||'账号页没有可展示视频','若官方网页能正常查看，请继续截图该账号页面。',r.url);setResult(d);
  };
  R.subscriptions=function(){
    var page=C.pageNo();title('订阅的创作者');var d=[];
    if(!C.accountIdentityReady()){empty(d,'账号用户名未确认','订阅路径依赖当前账号用户名，为避免串号暂不请求。');add(d,accountNameInput('绑定你自己的用户名'));setResult(d);return;}
    var r=C.subscriptions(page);for(var i=0;i<r.profiles.length;i++)add(d,creatorCard(r.profiles[i]));if(!r.profiles.length&&page===1)empty(d,r.error||'暂无订阅列表','若网页端有订阅，请截图继续适配。',r.url);setResult(d);
  };
})();


/* module: uiPatch4 (apps/video/pornhub/releases/0.1.0-test.4/ui_patch.js) */
/* Pornhub Remote UI Patch 0.1.0-test.4 */
(function(){
  if(typeof PornhubRemoteRuntime!=='object'||typeof PornhubCore!=='object')throw new Error('Pornhub Test4 runtime preflight failed');
  var R=PornhubRemoteRuntime,C=PornhubCore;
  var A='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/pornhub/assets/';
  R.version='0.1.0-test.4';R.build=10104;
  function add(d,x){d.push(x);}
  function title(t){try{setPageTitle(t);}catch(e){}}
  function section(d,t,desc){add(d,{title:t,desc:desc||'',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});}
  function empty(d,t,desc,url){section(d,t,desc);if(url)add(d,{title:'在 Pornhub X5 中打开',desc:'使用与账号同步相同的 X5 Cookie 会话',col_type:'text_1',url:'x5://'+url,extra:{lineVisible:false}});}
  function profileTypeText(t){return t==='channel'?'频道':t==='pornstar'?'Pornstar':t==='model'?'Model':t==='user'?'用户':t||'创作者';}
  function videoCard(c){return{title:c.title||'Video',desc:c.desc||'',pic_url:c.img||'',url:C.page('pornhubDetail',{u:c.url}),col_type:'movie_2',extra:{id:'ph_video_'+C.hash(c.url),lineVisible:false}};}
  function renderVideos(d,a,limit){limit=limit||a.length;for(var i=0;i<a.length&&i<limit;i++)add(d,videoCard(a[i]));}
  function creatorCard(p){return{title:p.title||C.profileSlugName(p.url)||'创作者',desc:profileTypeText(p.type)+(p.desc&&p.desc!==p.type?' · '+String(p.desc).replace(/^\w+\s*·?\s*/,'' ):''),pic_url:p.img||'',url:C.page('pornhubProfile',{u:p.url,n:p.title||'',im:p.rawImg||''}),col_type:'movie_2',extra:{id:'ph_creator4_'+C.hash(p.url),lineVisible:false}};}
  function renderCreators(d,a){for(var i=0;i<a.length;i++)add(d,creatorCard(a[i]));}
  function samePageTab(label,value,key,active,clearKey){
    return{title:(active?'● ':'')+label,col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(k,v,ck){putMyVar(k,v);if(ck)putMyVar(ck,'');refreshPage(false);return'hiker://empty';},key,value,clearKey||''),extra:{lineVisible:false}};
  }
  function accountNameInput(desc){return{title:'绑定账号主页用户名',desc:desc||'只用于需要 /users/<name> 的历史、收藏与订阅页；不保存密码',col_type:'text_1',url:'input://'+JSON.stringify({value:C.accountName()||'',hint:'你自己的 Pornhub 用户名',js:"(function(){var n=String(input||'').trim();var __phBridge=eval((function readLocalCore(p){\n var uri=getPath(p);if(typeof uri!=='string'||!/^file:\\/\\/\\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');\n var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');\n var input=null,out=new java.io.ByteArrayOutputStream(),count=0;\n try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}\n})(\"hiker://files/tiankong/Pornhub/main.js\"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();var v=PornhubCore.setAccountName(n);if(!v)return 'toast://用户名格式无效';refreshPage(false);return 'toast://账号主页用户名已绑定：'+v;})()"}),extra:{lineVisible:false}};}

  R.catalog=function(){
    var initMode=C.param('m','home'),initName=C.param('n','视频'),page=C.pageNo(),urlKey='ph_catalog_mode4_'+C.hash(String(typeof MY_URL==='undefined'?'catalog':MY_URL).replace(/&page=\d+/g,'')),mode=getMyVar(urlKey,initMode||'home'),names={home:'推荐',recent:'最新',viewed:'最多观看',rated:'最高评分'},d=[],b=C.base(),u=b+'/video';
    title(names[mode]||initName||'视频');
    add(d,samePageTab('推荐','home',urlKey,mode==='home',''));add(d,samePageTab('最新','recent',urlKey,mode==='recent',''));add(d,samePageTab('最多观看','viewed',urlKey,mode==='viewed',''));add(d,samePageTab('最高评分','rated',urlKey,mode==='rated',''));
    if(mode==='recent')u+='?o=mr';else if(mode==='viewed')u+='?o=mv';else if(mode==='rated')u+='?o=tr';u=C.queryPage(u,page);
    var h=C.fetchText(u,{ttl:3*60*1000}),cards=C.parseVideoCards(h,u);renderVideos(d,cards);if(!cards.length&&page===1)empty(d,'没有解析到视频','可能是区域访问、验证页或站点 DOM 变化。',u);setResult(d);
  };

  R.searchPage=function(){
    var baseId=C.hash(String(typeof MY_URL==='undefined'?'search':MY_URL).replace(/[&?](?:o|p|min|max)=[^&#]*/g,'')),kq='ph_search_q4_'+baseId,ko='ph_search_o4_'+baseId,kp='ph_search_p4_'+baseId,kd='ph_search_d4_'+baseId;
    var q=getMyVar(kq,C.param('q','')),o=getMyVar(ko,C.param('o','')),p=getMyVar(kp,C.param('p','')),dur=getMyVar(kd,(C.param('min','')+'|'+C.param('max',''))),dm=String(dur||'|').split('|'),min=dm[0]||'',max=dm[1]||'',page=C.pageNo(),d=[];title(q?'搜索 · '+q:'搜索');
    add(d,{title:'搜索关键词',desc:q||'点击输入',col_type:'input',url:$(q).lazyRule(function(key){putMyVar(key,String(input||'').trim());refreshPage(false);return'hiker://empty';},kq),extra:{defaultValue:q,lineVisible:false}});
    if(!q){section(d,'开始搜索','输入关键词后，排序 / 制作类型 / 时长都在当前页切换，不再反复压入新页面。');setResult(d);return;}
    section(d,'排序','');var sorts=[['相关',''],['最新','mr'],['最多观看','mv'],['最高评分','tr']],i,x;for(i=0;i<sorts.length;i++){x=sorts[i];add(d,samePageTab(x[0],x[1],ko,o===x[1],''));}
    section(d,'制作类型','');var prods=[['全部',''],['专业','professional'],['自制','homemade']];for(i=0;i<prods.length;i++){x=prods[i];add(d,samePageTab(x[0],x[1],kp,p===x[1],''));}
    section(d,'时长','');var ds=[['全部','|'],['<10分钟','|10'],['10–20','10|20'],['20–30','20|30'],['30+','30|']];for(i=0;i<ds.length;i++){x=ds[i];add(d,samePageTab(x[0],x[1],kd,dur===x[1],''));}
    var r=C.searchVideos(q,page,{o:o,p:p,min:min,max:max});section(d,'搜索结果',r.cards.length?r.cards.length+' 项 · '+r.route:'未识别到结果');renderVideos(d,r.cards);if(!r.cards.length&&page===1)empty(d,'没有匹配结果','可换关键词或在 X5 原站搜索。',r.url);setResult(d);
  };

  R.creators=function(){
    title('创作者');var d=[],kind=getMyVar('ph_creators_kind4',C.param('kind','pornstars')||'pornstars'),q=getMyVar('ph_creators_q4',C.param('q','')||''),page=C.pageNo();
    var tabs=[['pornstars','Pornstars'],['channels','频道'],['models','Models'],['users','用户']],i,t;
    for(i=0;i<tabs.length;i++){t=tabs[i];add(d,samePageTab(t[1],t[0],'ph_creators_kind4',kind===t[0],'ph_creators_q4'));}
    add(d,{title:'搜索创作者',desc:q||'输入名字',col_type:'input',url:"(function(){putMyVar('ph_creators_q4',String(input||'').trim());refreshPage(false);return 'hiker://empty';})()",extra:{defaultValue:q,lineVisible:false}});
    var r=C.creatorList(kind,page,q),label=kind==='pornstars'?'Pornstars':kind==='channels'?'频道':kind==='models'?'Models':'用户';
    section(d,q?'搜索 · '+q:'热门 '+label,r.profiles.length?r.profiles.length+' 位 · 切换分类不会再产生新页面':'当前页没有可靠创作者卡片');
    renderCreators(d,r.profiles);
    if(!r.profiles.length&&page===1)empty(d,'暂未识别到创作者','当前分类 DOM 可能变化；不会使用排名数字或默认头像伪造人物。',r.url);
    setResult(d);
  };

  R.profile=function(){
    var u=C.param('u',''),seed=C.param('n',''),seedImg=C.param('im',''),d=[];if(!u){empty(d,'缺少创作者地址','请重新进入。');setResult(d);return;}
    var x=C.profile(u),name=x.name;if(!name||/^(creator|profile)$/i.test(name))name=seed||C.profileSlugName(u)||'创作者';
    var pic=x.img||(seedImg?C.image(seedImg,u):''),local=C.isEntityFav(C.profileFavoriteKey,u);title(name);
    add(d,{title:name,desc:profileTypeText(C.profileType(u))+(x.desc?' · '+x.desc:''),pic_url:pic,col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});
    add(d,{title:'在线订阅',col_type:'scroll_button',url:$(u).lazyRule(function(boot,target){var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();var r=PornhubCore.toggleCreatorSubscription(target);if(r.web)return'x5://'+target;refreshPage(false);return'toast://'+r.message;},C.bootstrap,u)});
    add(d,{title:local?'取消本地收藏':'本地收藏',col_type:'scroll_button',url:$(u).lazyRule(function(boot,target,n,im,desc){var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();var on=PornhubCore.toggleEntityFav(PornhubCore.profileFavoriteKey,{url:target,title:n,rawImg:im,img:PornhubCore.image(im,target),desc:desc});refreshPage(false);return'toast://'+(on?'已收藏创作者到本机':'已取消本地创作者收藏');},C.bootstrap,u,name,x.rawImg||seedImg,profileTypeText(C.profileType(u)))});
    add(d,{title:'官方主页',col_type:'scroll_button',url:'x5://'+u});
    section(d,'公开视频',x.videos.length?x.videos.length+' 项':'当前页未解析到视频');renderVideos(d,x.videos);
    if(!x.videos.length)empty(d,'暂无可展示视频','可在 X5 官方主页检查其他视频标签。',u);
    setResult(d);
  };

  R.detail=function(){
    var u=C.param('u',''),d=[];if(!u){empty(d,'缺少视频地址','请从列表重新进入。');setResult(d);return;}
    var h=C.accountReady()?C.fetchAuthPage(u,{ttl:2*60*1000}):C.fetchText(u,{force:false,ttl:2*60*1000,timeout:10000});
    if(C.isBad(h)){title('视频详情');empty(d,'详情加载失败','原站返回验证页、空页面或网络异常。',u);setResult(d);return;}
    var x=C.detail(h,u),local=C.isFav(u),online=C.onlineVideoFavoriteState(h),cc=C.commentCount(h);title(x.title);
    C.addHistory({url:u,title:x.title,img:C.image(x.cover,u),rawImg:x.cover,desc:[x.duration,x.views?x.views+' views':''].filter(function(v){return!!v;}).join(' · ')});
    add(d,{title:x.title,desc:[x.duration,x.views?x.views+' views':'',x.date].filter(function(v){return!!v;}).join(' · '),pic_url:C.image(x.cover,u),url:'hiker://empty',col_type:'movie_1_left_pic',extra:{lineVisible:false}});
    add(d,{title:'▶ 立即播放',desc:x.sources.length?(x.sources.length+' 个 HLS 画质 · 点击直接交播放器'):'点击后解析媒体',col_type:'text_1',url:$(u).lazyRule(function(boot,target){var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();return PornhubCore.resolvePlay(target);},C.bootstrap,u),extra:{id:'ph_play_'+C.hash(u),lineVisible:false}});
    add(d,{title:'评论'+(cc?' '+cc:''),col_type:'scroll_button',url:C.page('pornhubComments',{u:u,n:x.title})});
    add(d,{title:local?'取消本地收藏':'本地收藏',col_type:'scroll_button',url:$(u).lazyRule(function(boot,target,tt,cv,ds){var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();var on=PornhubCore.toggleFav({url:target,title:tt,rawImg:cv,img:PornhubCore.image(cv,target),desc:ds});refreshPage(false);return'toast://'+(on?'已加入本地收藏':'已取消本地收藏');},C.bootstrap,u,x.title,x.cover,[x.duration,x.views].filter(function(v){return!!v;}).join(' · '))});
    add(d,{title:online?'取消在线收藏':'在线收藏',col_type:'scroll_button',url:$(u).lazyRule(function(boot,target){var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();var r=PornhubCore.toggleOnlineVideoFavorite(target);if(!r.ok&&/X5|Cookie|账号/.test(r.message||''))return'toast://'+r.message;refreshPage(false);return'toast://'+r.message;},C.bootstrap,u)});
    if(x.author){section(d,'创作者','');add(d,{title:x.author.name,desc:profileTypeText(x.author.type),pic_url:x.author.img||'',col_type:'avatar',url:C.page('pornhubProfile',{u:x.author.url,n:x.author.name||'',im:x.author.rawImg||''}),extra:{lineVisible:false}});}
    if(x.desc){section(d,'简介','');add(d,{title:x.desc,col_type:'rich_text',url:'hiker://empty'});}
    if(x.categories.length){section(d,'分类','');for(var i=0;i<x.categories.length;i++)add(d,{title:x.categories[i].name,col_type:'scroll_button',url:C.page('pornhubCategory',{u:x.categories[i].url,n:x.categories[i].name})});}
    if(x.tags.length){section(d,'标签','');for(var j=0;j<x.tags.length;j++)add(d,{title:x.tags[j].name,col_type:'flex_button',url:C.page('pornhubCategory',{u:x.tags[j].url,n:x.tags[j].name})});}
    if(x.related.length){section(d,'相关推荐','');renderVideos(d,x.related,16);}
    setResult(d);
  };

  R.comments=function(){
    var u=C.param('u',''),n=C.param('n','评论'),d=[];title('评论 · '+n);if(!u){empty(d,'缺少视频地址','');setResult(d);return;}
    var r=C.comments(u),a=r.comments;section(d,'视频评论',a.length?(a.length+' 条已加载'+(r.count?' · 页面标记 '+r.count:'') ):'当前 HTML 没有解析到评论');
    for(var i=0;i<a.length;i++){
      add(d,{title:a[i].author||'用户',desc:[a[i].time,a[i].likes?('👍 '+a[i].likes):''].filter(function(v){return!!v;}).join(' · '),pic_url:a[i].img||'',col_type:'avatar',url:'hiker://empty',extra:{lineVisible:false}});
      add(d,{title:a[i].message,col_type:'rich_text',url:'hiker://empty',extra:{lineVisible:false}});
    }
    if(!a.length)empty(d,'评论可能由网页异步加载','先提供官方 X5 评论作为兜底；下一轮可根据这页实机结果继续补评论接口。',u+'#cmtWrapper');
    setResult(d);
  };

  R.playlists=function(){
    var page=C.pageNo(),d=[],r=C.playlistList(page);title('播放列表');section(d,'公开片单',r.cards.length?r.cards.length+' 个':'当前页未识别到片单');
    for(var i=0;i<r.cards.length;i++){var p=r.cards[i];add(d,{title:p.title,desc:p.desc||'Playlist',pic_url:p.img||'',col_type:'movie_2',url:C.page('pornhubPlaylistDetail',{u:p.url,n:p.title,im:p.rawImg||''}),extra:{lineVisible:false}});}
    if(!r.cards.length&&page===1)empty(d,'暂无可展示片单','可先从 Pornhub 官方片单页浏览。',r.url);setResult(d);
  };
  R.playlistDetail=function(){
    var u=C.param('u',''),seed=C.param('n',''),seedImg=C.param('im',''),d=[];if(!u){empty(d,'缺少片单地址','');setResult(d);return;}
    var x=C.playlistDetail(u),name=x.title||seed||'Playlist',pic=x.img||(seedImg?C.image(seedImg,u):''),local=C.isEntityFav(C.playlistFavoriteKey,u);title(name);
    add(d,{title:name,desc:x.desc||('共 '+x.videos.length+' 个已解析视频'),pic_url:pic,col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});
    add(d,{title:'在线收藏/订阅',col_type:'scroll_button',url:$(u).lazyRule(function(boot,target){var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();var r=PornhubCore.togglePlaylistOnline(target);if(r.web)return'x5://'+target;refreshPage(false);return'toast://'+r.message;},C.bootstrap,u)});
    add(d,{title:local?'取消本地收藏':'本地收藏',col_type:'scroll_button',url:$(u).lazyRule(function(boot,target,n,im,desc){var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();var on=PornhubCore.toggleEntityFav(PornhubCore.playlistFavoriteKey,{url:target,title:n,rawImg:im,img:PornhubCore.image(im,target),desc:desc});refreshPage(false);return'toast://'+(on?'已收藏片单到本机':'已取消本地片单收藏');},C.bootstrap,u,name,x.rawImg||seedImg,x.desc||'Playlist')});
    add(d,{title:'官方片单页',col_type:'scroll_button',url:'x5://'+u});
    section(d,'片单视频',x.videos.length?x.videos.length+' 项':'当前页未解析到视频');renderVideos(d,x.videos);
    if(!x.videos.length)empty(d,'片单视频暂未识别','可打开官方片单页。',u);setResult(d);
  };

  R.localFavorites=function(){
    title('本地收藏');var d=[],kind=getMyVar('ph_local_fav_kind4','video'),tabs=[['video','影片'],['profile','创作者'],['playlist','片单']],i,t;
    for(i=0;i<tabs.length;i++){t=tabs[i];add(d,samePageTab(t[1],t[0],'ph_local_fav_kind4',kind===t[0],''));}
    if(kind==='video'){
      var v=C.readList(C.favoriteKey);section(d,'本地影片',v.length+' 项');renderVideos(d,v);if(!v.length)section(d,'暂无影片收藏','在视频详情页点击“本地收藏”。');
    }else if(kind==='profile'){
      var p=C.readList(C.profileFavoriteKey);section(d,'本地创作者',p.length+' 位');for(i=0;i<p.length;i++)add(d,{title:p[i].title,desc:p[i].desc||'创作者',pic_url:p[i].img||'',col_type:'movie_2',url:C.page('pornhubProfile',{u:p[i].url,n:p[i].title,im:p[i].rawImg||''}),extra:{lineVisible:false}});if(!p.length)section(d,'暂无创作者收藏','在创作者详情页点击“本地收藏”。');
    }else{
      var pl=C.readList(C.playlistFavoriteKey);section(d,'本地片单',pl.length+' 个');for(i=0;i<pl.length;i++)add(d,{title:pl[i].title,desc:pl[i].desc||'Playlist',pic_url:pl[i].img||'',col_type:'movie_2',url:C.page('pornhubPlaylistDetail',{u:pl[i].url,n:pl[i].title,im:pl[i].rawImg||''}),extra:{lineVisible:false}});if(!pl.length)section(d,'暂无片单收藏','在片单详情页点击“本地收藏”。');
    }
    setResult(d);
  };

  R.login=function(){
    title('Pornhub 登录');var d=[],ready=C.accountReady(),name=C.accountName();
    section(d,'X5 官方登录','请使用下方 X5 页面登录；外部浏览器的会话可能无法同步。密码只在官方网页输入。');section(d,'会话提示','可能的网页会话，登录状态未自动验证。Cookie 变化（包括普通 Cookie 波动）可能需要重新同步并重新绑定用户名。');
    add(d,{title:'① X5 全屏打开 Pornhub 登录',desc:'在官方网页完成登录、验证码或二次验证',pic_url:A+'account.svg',col_type:'movie_1_left_pic',url:'x5://'+C.base()+'/login',extra:{lineVisible:false}});
    add(d,{title:'② 登录成功后返回本页',desc:'在网页确认是自己的账号，按返回键回到本规则',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});
    add(d,{title:'③ 同步 X5 登录会话',desc:'返回本规则后同步；可能的网页会话，登录状态未自动验证',col_type:'text_1',url:$(C.base()).lazyRule(function(boot){var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();var r=PornhubCore.syncWebCookie();refreshPage(false);return r.ok?'toast://可能的网页会话已同步，登录状态未自动验证':'toast://同步未完成，请在 X5 核对登录和网络后重试';},C.bootstrap),extra:{lineVisible:false,id:'ph_login_sync4'}});
    if(ready){section(d,'当前状态',C.accountIdentityReady()&&name?('用户名：'+name+' · 手动核对/绑定（未自动验证）'):'可能的网页会话，登录状态未自动验证；身份未确认');section(d,'同步提示','Cookie 变化（包括普通 Cookie 波动）可能需要重新同步并重新绑定用户名。');add(d,{title:'进入我的账号',desc:'查看账号功能或重新同步',col_type:'text_1',url:C.page('pornhubAccount'),extra:{lineVisible:false}});add(d,accountNameInput('历史 / 收藏 / 订阅路径需要账号主页用户名；若自动识别不准请填你自己的'));}
    setResult(d);
  };

  R.account=function(){
    title('我的账号');var d=[],ready=C.accountReady(),name=C.accountName();if(!ready){empty(d,'尚未同步 X5 登录','请先使用小程序里的 X5 官方登录。');add(d,{title:'前往登录',col_type:'text_1',url:C.page('pornhubLogin'),extra:{lineVisible:false}});setResult(d);return;}
    add(d,{title:'Pornhub X5 会话',desc:name?('账号主页绑定：'+name):'已登录 · 用户名待绑定',pic_url:A+'account.svg',col_type:'movie_1_left_pic',url:'x5://'+C.base()+'/user/security',extra:{lineVisible:false}});
    add(d,{title:'为你推荐',col_type:'scroll_button',url:C.page('pornhubAccountList',{kind:'recommended',n:'为你推荐'})});
    add(d,{title:'Feed',col_type:'scroll_button',url:C.page('pornhubAccountList',{kind:'feed',n:'Feed'})});
    if(name){add(d,{title:'观看历史',col_type:'scroll_button',url:C.page('pornhubAccountList',{kind:'history',n:'观看历史'})});add(d,{title:'站内收藏',col_type:'scroll_button',url:C.page('pornhubAccountList',{kind:'favorites',n:'站内收藏'})});add(d,{title:'订阅创作者',col_type:'scroll_button',url:C.page('pornhubSubscriptions')});}
    else{section(d,'用户名专属功能暂未打开','历史 / 站内收藏 / 订阅需要你的 /users/<name> 路径。');add(d,accountNameInput('填入你自己的账号主页用户名后开放'));}
    section(d,'账号校验','如果原生列表和网页仍有差异，以 X5 官方页面为准并截图给我继续适配。');
    add(d,{title:'X5 查看官方账号安全页',desc:'用于确认当前 X5 到底登录的是哪个账号',col_type:'text_1',url:'x5://'+C.base()+'/user/security',extra:{lineVisible:false}});
    add(d,{title:'重新同步登录',desc:'重新读取当前 X5 Cookie',col_type:'text_1',url:C.page('pornhubLogin'),extra:{lineVisible:false}});
    add(d,{title:'退出本小程序账号会话',desc:'只清除小程序保存的会话，不删除 X5 官方 Cookie',col_type:'text_1',url:$(C.authEnabledKey).lazyRule(function(boot){var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();PornhubCore.logoutLocal();setItem(PornhubCore.authSessionKey,'');refreshPage(false);return'toast://已清除本小程序账号会话';},C.bootstrap),extra:{lineVisible:false}});
    setResult(d);
  };

  R.accountList=function(){
    var kind=C.param('kind','recommended'),n=C.param('n','账号内容'),page=C.pageNo();title(n);var d=[];
    if(!C.accountReady()){empty(d,'会话未确认','请在 X5 官方网页登录，返回本规则后同步；登录状态未自动验证。');add(d,{title:'前往登录与同步',col_type:'text_1',url:C.page('pornhubLogin'),extra:{lineVisible:false}});setResult(d);return;}
    if((kind==='history'||kind==='favorites')&&!C.accountIdentityReady()){empty(d,'账号主页用户名未绑定','为避免串到其他用户，不请求用户名专属路径。');add(d,accountNameInput('填入你自己的用户名'));setResult(d);return;}
    var r=C.accountVideos(kind,page);renderVideos(d,r.cards);if(!r.cards.length&&page===1)empty(d,r.error||'当前账号页没有解析到视频','可能没有内容，也可能加载或解析失败；可打开官方页面核对，或返回重新同步。',r.url);setResult(d);
  };
  R.subscriptions=function(){
    var page=C.pageNo();title('订阅创作者');var d=[];if(!C.accountIdentityReady()){empty(d,'账号主页用户名未绑定','订阅路径需要当前账号用户名。');add(d,accountNameInput('填入你自己的用户名'));setResult(d);return;}
    var r=C.subscriptions(page);renderCreators(d,r.profiles);if(!r.profiles.length&&page===1)empty(d,r.error||'当前订阅页没有解析到创作者','可能没有订阅，也可能加载或解析失败；可打开官方页面核对，或返回重新同步。',r.url);setResult(d);
  };
})();


/* module: uiPatch5 (apps/video/pornhub/releases/0.1.0-test.5/ui_patch.js) */
/* Pornhub Remote UI Patch 0.1.0-test.5 */
(function(){
  if(typeof PornhubRemoteRuntime!=='object'||typeof PornhubCore!=='object')throw new Error('Pornhub Test5 runtime preflight failed');
  var R=PornhubRemoteRuntime,C=PornhubCore;
  var A='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/pornhub/assets/';
  R.version='0.1.0-test.5';R.build=10105;

  function add(d,x){d.push(x);}
  function title(t){try{setPageTitle(t);}catch(e){}}
  function section(d,t,desc){add(d,{title:t,desc:desc||'',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});}
  function icon(d,t,desc,ico,url){add(d,{title:t,desc:desc||'',pic_url:A+ico+'.svg',col_type:'icon_4',url:url,extra:{lineVisible:false}});}
  function action(d,t,ico,url){add(d,{title:t,pic_url:A+ico+'.svg',col_type:'icon_small_3',url:url,extra:{lineVisible:false}});}
  function videoCard(c){return{title:c.title||'Video',desc:c.desc||'',pic_url:c.img||'',url:C.page('pornhubDetail',{u:c.url}),col_type:'movie_2',extra:{id:'ph_video5_'+C.hash(c.url),lineVisible:false}};}
  function renderVideos(d,a,limit){limit=limit||a.length;for(var i=0;i<a.length&&i<limit;i++)add(d,videoCard(a[i]));}
  function creatorCard(p){return{title:p.title||C.profileSlugName(p.url)||'创作者',desc:p.type==='channel'?'频道':p.type==='model'?'Model':p.type==='pornstar'?'Pornstar':'创作者',pic_url:p.img||A+'account.svg',url:C.page('pornhubProfile',{u:p.url,n:p.title||'',im:p.rawImg||''}),col_type:'movie_2',extra:{lineVisible:false}};}
  function renderCreators(d,a,limit){limit=limit||a.length;for(var i=0;i<a.length&&i<limit;i++)add(d,creatorCard(a[i]));}
  function empty(d,t,desc,url){section(d,t,desc);if(url)add(d,{title:'在 Pornhub X5 中打开',desc:'使用官方网页查看',col_type:'text_1',url:'x5://'+url,extra:{lineVisible:false}});}
  function samePageTab(label,value,key,active){
    return{title:(active?'● ':'')+label,col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);refreshPage(false);return'hiker://empty';},key,value),extra:{lineVisible:false}};
  }

  R.home=function(){
    title('Pornhub');var d=[],b=C.base();
    add(d,{title:'Pornhub',desc:'原生浏览 · 多画质播放 · 账号会话',pic_url:A+'icon.svg',col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});
    icon(d,'搜索','独立搜索页','search',C.page('pornhubSearch'));
    icon(d,'分类','中文分类中心','categories',C.page('pornhubCategories'));
    icon(d,'创作者','Pornstars / Channels','creators',C.page('pornhubCreators'));
    icon(d,C.accountReady()?'我的':'登录','推荐 / 历史 / 订阅','account',C.accountReady()?C.page('pornhubAccount'):C.page('pornhubLogin'));
    add(d,{title:'推荐',col_type:'scroll_button',url:C.page('pornhubCatalog',{m:'home',n:'推荐'})});
    add(d,{title:'最新',col_type:'scroll_button',url:C.page('pornhubCatalog',{m:'recent',n:'最新'})});
    add(d,{title:'最多观看',col_type:'scroll_button',url:C.page('pornhubCatalog',{m:'viewed',n:'最多观看'})});
    add(d,{title:'最高评分',col_type:'scroll_button',url:C.page('pornhubCatalog',{m:'rated',n:'最高评分'})});
    var h=C.fetchText(b+'/video',{ttl:3*60*1000}),cards=C.parseVideoCards(h,b+'/video');
    section(d,'首页视频',cards.length?'公开内容 · '+cards.length+' 项':'当前网络未解析到公开列表');renderVideos(d,cards,18);
    if(!cards.length)add(d,{title:'打开原站首页',desc:b,col_type:'text_1',url:'x5://'+b+'/',extra:{lineVisible:false}});
    section(d,'更多','GIF / Shorts / 收藏 / 历史');
    icon(d,'GIF','站点 GIF','gifs',C.page('pornhubGifs'));
    icon(d,'Shorts','短视频','shorts',C.page('pornhubShorts'));
    icon(d,'本地收藏','影片 / 创作者 / 片单','favorite',C.page('pornhubLocalFavorites'));
    icon(d,'浏览历史','最近浏览','history',C.page('pornhubLocalHistory'));
    add(d,{title:'播放列表',desc:'公开 Playlists',col_type:'text_1',url:C.page('pornhubPlaylists'),extra:{lineVisible:false}});
    add(d,{title:'设置与诊断',desc:R.version+' · Build '+R.build,col_type:'text_1',url:C.page('pornhubSettings'),extra:{lineVisible:false}});
    setResult(d);
  };

  R.categories=function(){
    title('分类');var d=[],group=getMyVar('ph_categories_group5','straight'),hub=C.categoryHub(false),cards=[],all=[],i,x;
    add(d,samePageTab('异性恋','straight','ph_categories_group5',group==='straight'));
    add(d,samePageTab('男同','gay','ph_categories_group5',group==='gay'));
    add(d,samePageTab('女女','lesbian','ph_categories_group5',group==='lesbian'));
    for(i=0;i<hub.cards.length;i++)if(hub.cards[i].group===group)cards.push(hub.cards[i]);
    for(i=0;i<hub.all.length;i++)if(hub.all[i].group===group)all.push(hub.all[i]);
    section(d,'热门色情片类型',cards.length?'官方分类图 · '+Math.min(cards.length,10)+' 个热门分类':'当前页面未提取到热门分类图');
    for(i=0;i<cards.length&&i<10;i++){
      x=cards[i];
      var cu=x.url.replace(/^https?:\/\/[^\/]+/i,C.base());
      add(d,{title:x.name,desc:'',pic_url:x.img||'',col_type:'movie_2',url:C.page('pornhubCategory',{u:cu,n:x.name}),extra:{lineVisible:false}});
    }
    section(d,'所有色情片类型',all.length+' 个分类 · 标签已中文化');
    for(i=0;i<all.length;i++){x=all[i];add(d,{title:x.name,col_type:'flex_button',url:C.page('pornhubCategory',{u:x.url,n:x.name}),extra:{lineVisible:false}});}
    if(!all.length)empty(d,'分类暂不可用','结构化分类接口与网页分类都没有返回有效数据。',hub.url);
    setResult(d);
  };

  R.category=function(){
    var u=C.param('u',C.base()+'/video'),n=C.zhCategory(C.param('n','分类'),u),page=C.pageNo();u=C.queryPage(u,page);title(n);
    var d=[],h=C.fetchText(u,{ttl:4*60*1000}),cards=C.parseVideoCards(h,u);
    if(page===1)add(d,{title:'← 全部分类',col_type:'scroll_button',url:C.page('pornhubCategories'),extra:{lineVisible:false}});
    renderVideos(d,cards);
    if(!cards.length&&page===1)empty(d,'该分类暂无结果','当前页面未识别到视频卡片。',u);
    setResult(d);
  };

  R.searchPage=function(){
    title('搜索');var d=[],q=getMyVar('ph_search_q5',C.param('q','')||''),scope=getMyVar('ph_search_scope5','video'),
      o=getMyVar('ph_search_o5',''),p=getMyVar('ph_search_p5',''),dur=getMyVar('ph_search_d5','|'),dm=String(dur).split('|'),min=dm[0]||'',max=dm[1]||'',page=C.pageNo();
    add(d,{title:'搜索关键词',desc:q||'视频、演员、频道',pic_url:A+'search.svg',col_type:'input',
      url:"(function(){putMyVar('ph_search_q5',String(input||'').trim());refreshPage(false);return 'hiker://empty';})()",
      extra:{defaultValue:q,lineVisible:false}});
    add(d,samePageTab('视频','video','ph_search_scope5',scope==='video'));
    add(d,samePageTab('创作者','creator','ph_search_scope5',scope==='creator'));
    if(!q){section(d,'搜索 Pornhub','输入关键词后直接在当前搜索页显示结果，不再先弹出输入对话框。');setResult(d);return;}
    if(scope==='creator'){
      var cr=C.creatorList('pornstars',page,q);section(d,'创作者结果',cr.profiles.length?cr.profiles.length+' 位':'未找到创作者');renderCreators(d,cr.profiles);
      if(!cr.profiles.length&&page===1)empty(d,'没有匹配创作者','可以换姓名或频道关键词。',cr.url);setResult(d);return;
    }
    section(d,'排序','');var sorts=[['相关',''],['最新','mr'],['最多观看','mv'],['最高评分','tr']],i,x;
    for(i=0;i<sorts.length;i++){x=sorts[i];add(d,samePageTab(x[0],x[1],'ph_search_o5',o===x[1]));}
    section(d,'制作类型','');var prods=[['全部',''],['专业','professional'],['自制','homemade']];
    for(i=0;i<prods.length;i++){x=prods[i];add(d,samePageTab(x[0],x[1],'ph_search_p5',p===x[1]));}
    section(d,'时长','');var ds=[['全部','|'],['<10分钟','|10'],['10–20','10|20'],['20–30','20|30'],['30+','30|']];
    for(i=0;i<ds.length;i++){x=ds[i];add(d,samePageTab(x[0],x[1],'ph_search_d5',dur===x[1]));}
    var r=C.searchVideos(q,page,{o:o,p:p,min:min,max:max});section(d,'视频结果',r.cards.length?r.cards.length+' 项 · '+r.route:'没有结果');renderVideos(d,r.cards);
    if(!r.cards.length&&page===1)empty(d,'没有匹配视频','可换关键词或减少筛选条件。',r.url);
    setResult(d);
  };

  R.detail=function(){
    var u=C.param('u',''),d=[];if(!u){empty(d,'缺少视频地址','请从列表重新进入。');setResult(d);return;}
    var h=C.accountReady()?C.fetchAuthPage(u,{ttl:2*60*1000}):C.fetchText(u,{force:false,ttl:2*60*1000,timeout:10000});
    if(C.isBad(h)){title('视频详情');empty(d,'详情加载失败','原站返回验证页、空页面或网络异常。',u);setResult(d);return;}
    var x=C.detail(h,u),local=C.isFav(u),online=C.onlineVideoFavoriteState(h),cc=C.commentCount(h);title(x.title);
    C.addHistory({url:u,title:x.title,img:C.image(x.cover,u),rawImg:x.cover,desc:[x.duration,x.views?x.views+' views':''].filter(function(v){return!!v;}).join(' · ')});
    add(d,{title:x.title,desc:[x.duration,x.views?x.views+' views':'',x.date].filter(function(v){return!!v;}).join(' · '),pic_url:C.image(x.cover,u),url:'hiker://empty',col_type:'movie_1_left_pic',extra:{lineVisible:false}});
    add(d,{title:'▶ 立即播放',desc:x.sources.length?(x.sources.length+' 个 HLS 画质 · 点击直接播放'):'点击后解析媒体',col_type:'text_1',
      url:$(u).lazyRule(function(boot,target){var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();return PornhubCore.resolvePlay(target);},C.bootstrap,u),
      extra:{id:'ph_play5_'+C.hash(u),lineVisible:false}});
    action(d,'评论'+(cc?' '+cc:''),'comment',C.page('pornhubComments',{u:u,n:x.title}));
    action(d,local?'取消本地收藏':'本地收藏','local',$(u).lazyRule(function(boot,target,tt,cv,ds){
      var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();
      var on=PornhubCore.toggleFav({url:target,title:tt,rawImg:cv,img:PornhubCore.image(cv,target),desc:ds});refreshPage(false);
      return'toast://'+(on?'已加入本地收藏':'已取消本地收藏');
    },C.bootstrap,u,x.title,x.cover,[x.duration,x.views].filter(function(v){return!!v;}).join(' · ')));
    action(d,online?'取消在线收藏':'在线收藏','favorite',$(u).lazyRule(function(boot,target){
      var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();var r=PornhubCore.toggleOnlineVideoFavorite(target);refreshPage(false);return'toast://'+r.message;
    },C.bootstrap,u));
    if(x.author){
      section(d,'创作者','');
      var ap=x.author.img||C.image(C.creatorAvatar(x.author.url,''),x.author.url)||A+'account.svg';
      add(d,{title:x.author.name,desc:x.author.type==='channel'?'频道':x.author.type==='pornstar'?'Pornstar':x.author.type==='model'?'Model':'创作者',
        pic_url:ap,col_type:'avatar',url:C.page('pornhubProfile',{u:x.author.url,n:x.author.name||'',im:x.author.rawImg||''}),extra:{lineVisible:false}});
    }
    if(x.desc){section(d,'简介','');add(d,{title:x.desc,col_type:'rich_text',url:'hiker://empty',extra:{lineVisible:false}});}
    if(x.categories.length){section(d,'分类','');for(var i=0;i<x.categories.length;i++)add(d,{title:x.categories[i].name,col_type:'scroll_button',url:C.page('pornhubCategory',{u:x.categories[i].url,n:x.categories[i].name})});}
    if(x.tags.length){section(d,'标签','');for(var j=0;j<x.tags.length;j++)add(d,{title:x.tags[j].name,col_type:'flex_button',url:C.page('pornhubCategory',{u:x.tags[j].url,n:x.tags[j].name})});}
    if(x.related.length){section(d,'相关推荐','');renderVideos(d,x.related,16);}
    setResult(d);
  };

  R.comments=function(){
    var u=C.param('u',''),n=C.param('n','视频'),d=[];title('评论');if(!u){empty(d,'缺少视频地址','');setResult(d);return;}
    var r=C.comments(u),a=r.comments;section(d,n,a.length?(a.length+' 条评论'+(r.count?' · 页面计数 '+r.count:'')):'当前页面还没有解析到结构化评论');
    for(var i=0;i<a.length;i++){
      add(d,{title:a[i].author||'用户',desc:[a[i].time,a[i].likes?('👍 '+a[i].likes):''].filter(function(v){return!!v;}).join(' · '),
        pic_url:a[i].img||A+'account.svg',col_type:'avatar',url:'hiker://empty',extra:{lineVisible:false}});
      add(d,{title:a[i].message,col_type:'rich_text',url:'hiker://empty',extra:{lineVisible:false,textSize:16}});
    }
    if(!a.length)empty(d,'评论可能由异步接口加载','Test5 已尝试页面内 comment/AJAX 地址；若这里仍为空，保留官方 X5 评论区作为兜底。',u+'#cmtWrapper');
    setResult(d);
  };

  R.profile=(function(old){
    return function(){
      var u=C.param('u',''),seed=C.param('n',''),seedImg=C.param('im',''),d=[];if(!u){empty(d,'缺少创作者地址','请重新进入。');setResult(d);return;}
      var x=C.profile(u),name=x.name;if(!name||/^(creator|profile)$/i.test(name))name=seed||C.profileSlugName(u)||'创作者';
      var pic=x.img||(seedImg?C.image(seedImg,u):'')||A+'account.svg',local=C.isEntityFav(C.profileFavoriteKey,u);title(name);
      add(d,{title:name,desc:x.desc||'',pic_url:pic,col_type:'avatar',url:'hiker://empty',extra:{lineVisible:false}});
      action(d,'在线订阅','subscribe',$(u).lazyRule(function(boot,target){var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();var r=PornhubCore.toggleCreatorSubscription(target);if(r.web)return'x5://'+target;refreshPage(false);return'toast://'+r.message;},C.bootstrap,u));
      action(d,local?'取消本地收藏':'本地收藏','local',$(u).lazyRule(function(boot,target,n,im,desc){var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();var on=PornhubCore.toggleEntityFav(PornhubCore.profileFavoriteKey,{url:target,title:n,rawImg:im,img:PornhubCore.image(im,target),desc:desc});refreshPage(false);return'toast://'+(on?'已收藏创作者到本机':'已取消本地创作者收藏');},C.bootstrap,u,name,x.rawImg||seedImg,'创作者'));
      action(d,'官方主页','home','x5://'+u);
      section(d,'公开视频',x.videos.length?x.videos.length+' 项':'当前页未解析到视频');renderVideos(d,x.videos);
      if(!x.videos.length)empty(d,'暂无可展示视频','可在官方主页检查其他视频标签。',u);
      setResult(d);
    };
  })(R.profile);

  // Test1 的 module() 返回固定白名单，Test4 新增 comments/playlistDetail 因此没有被导出。
  // 从 Test5 起直接返回运行时对象本身，后续 Patch 新增页面方法无需再重复维护导出快照。
  R.module=function(){return R;};
})();

/* module: uiPatch6 (apps/video/pornhub/releases/0.1.0-test.6/ui_patch.js) */
/* Pornhub Remote UI Patch 0.1.0-test.6 */
(function(){
  if(typeof PornhubRemoteRuntime!=='object'||typeof PornhubCore!=='object')throw new Error('Pornhub Test6 runtime preflight failed');
  var R=PornhubRemoteRuntime,C=PornhubCore;
  var A='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/pornhub/assets/';
  R.version='0.1.0-test.6';R.build=10106;

  function add(d,x){d.push(x);}
  function title(t){try{setPageTitle(t);}catch(e){}}
  function section(d,t,desc){add(d,{title:t,desc:desc||'',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});}
  function icon(d,t,desc,ico,url){add(d,{title:t,desc:desc||'',pic_url:A+ico+'.svg',col_type:'icon_4',url:url,extra:{lineVisible:false}});}
  function action(d,t,ico,url){add(d,{title:t,pic_url:A+ico+'.svg',col_type:'icon_small_3',url:url,extra:{lineVisible:false}});}
  function chip(d,t,url){add(d,{title:t,col_type:'flex_button',url:url,extra:{lineVisible:false}});}
  function tab(label,value,key,active){
    return{title:(active?'● ':'')+label,col_type:'flex_button',
      url:$('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);refreshPage(false);return'hiker://empty';},key,value),
      extra:{lineVisible:false}};
  }
  function empty(d,t,desc,url){section(d,t,desc);if(url)add(d,{title:'在 Pornhub X5 中打开',desc:'使用官方网页查看',col_type:'text_1',url:'x5://'+url,extra:{lineVisible:false}});}
  function videoCard(c){return{title:C.decode(c.title||'Video'),desc:c.desc||'',pic_url:c.img||'',url:C.page('pornhubDetail',{u:c.url}),col_type:'movie_2',extra:{id:'ph_video6_'+C.hash(c.url),lineVisible:false}};}
  function renderVideos(d,a,limit){limit=limit||a.length;for(var i=0;i<a.length&&i<limit;i++)add(d,videoCard(a[i]));}
  function creatorCard(p){return{title:C.decode(p.title||C.profileSlugName(p.url)||'创作者'),desc:p.type==='channel'?'频道':p.type==='model'?'Model':p.type==='pornstar'?'Pornstar':'创作者',pic_url:p.img||A+'account.svg',url:C.page('pornhubProfile',{u:p.url,n:p.title||'',im:p.rawImg||''}),col_type:'movie_2',extra:{lineVisible:false}};}
  function renderCreators(d,a,limit){limit=limit||a.length;for(var i=0;i<a.length&&i<limit;i++)add(d,creatorCard(a[i]));}
  function accountListUrl(kind,name){
    if(!C.accountReady())return C.page('pornhubLogin');
    if((kind==='history'||kind==='favorites')&&!C.accountIdentityReady())return C.page('pornhubAccount');
    return C.page('pornhubAccountList',{kind:kind,n:name});
  }

  R.home=function(){
    title('Pornhub');var d=[],ready=C.accountReady(),identity=C.accountIdentityReady&&C.accountIdentityReady(),name=C.accountName(),mode=getMyVar('ph_home_feed6',ready?'recommended':'recent');
    if(!ready&&(mode==='recommended'||mode==='feed'))mode='recent';
    add(d,{title:'Pornhub'+(name?' · '+name:''),desc:ready?'账号推荐已启用 · 多画质播放':'公开浏览 · 登录后首页自动使用账号推荐',pic_url:A+'icon.svg',col_type:'avatar',url:ready?C.page('pornhubAccount'):C.page('pornhubLogin'),extra:{lineVisible:false}});

    icon(d,'站内收藏',identity?'账号收藏':'需账号','favorite',accountListUrl('favorites','站内收藏'));
    icon(d,'观看历史',identity?'账号历史':'需账号','history',accountListUrl('history','观看历史'));
    var lv=C.readList(C.favoriteKey).length+(C.profileFavoriteKey?C.readList(C.profileFavoriteKey).length:0)+(C.playlistFavoriteKey?C.readList(C.playlistFavoriteKey).length:0);
    icon(d,'本地收藏',lv+' 项','local',C.page('pornhubLocalFavorites'));
    icon(d,'本地足迹',C.readList(C.historyKey).length+' 项','history',C.page('pornhubLocalHistory'));

    chip(d,'搜索',C.page('pornhubSearch'));
    chip(d,'分类',C.page('pornhubCategories'));
    chip(d,'创作者',C.page('pornhubCreators'));
    chip(d,'订阅',ready?C.page('pornhubSubscriptions'):C.page('pornhubLogin'));
    chip(d,'片单',C.page('pornhubPlaylists'));
    chip(d,'Shorts',C.page('pornhubShorts'));
    chip(d,'GIF',C.page('pornhubGifs'));
    chip(d,'我的',ready?C.page('pornhubAccount'):C.page('pornhubLogin'));

    add(d,tab('为你推荐','recommended','ph_home_feed6',mode==='recommended'));
    add(d,tab('Feed','feed','ph_home_feed6',mode==='feed'));
    add(d,tab('最新','recent','ph_home_feed6',mode==='recent'));
    add(d,tab('热门','viewed','ph_home_feed6',mode==='viewed'));
    add(d,tab('高分','rated','ph_home_feed6',mode==='rated'));

    var r=C.homeFeed(mode,1),desc='';
    if(r.source==='account')desc='账号内容 · '+r.cards.length+' 项';
    else if(r.source==='fallback')desc='账号推荐暂未解析，已回退公开内容 · '+r.cards.length+' 项';
    else desc='公开内容 · '+r.cards.length+' 项';
    section(d,r.name||'视频',desc);
    renderVideos(d,r.cards,24);
    if(!r.cards.length)empty(d,'当前没有可展示内容','可切换最新/热门，或在 X5 检查账号和网络状态。',r.url||C.base()+'/video');
    setResult(d);
  };

  R.account=function(){
    title('我的账号');var d=[],ready=C.accountReady(),name=C.accountName(),identity=C.accountIdentityReady&&C.accountIdentityReady();
    if(!ready){empty(d,'会话未确认','请在 X5 官方网页登录，返回本规则后同步；登录状态未自动验证。');chip(d,'前往登录',C.page('pornhubLogin'));setResult(d);return;}
    var av=C.accountAvatar?C.accountAvatar():'',ref=name?C.base()+'/users/'+C.q(name):C.base()+'/user/security';
    add(d,{title:identity&&name?name:'Pornhub X5 会话',desc:identity?'未自动验证':'身份未确认',pic_url:av?C.image(av,ref):A+'account.svg',col_type:'avatar',url:'x5://'+C.base()+'/user/security',extra:{lineVisible:false}});

    chip(d,'为你推荐',C.page('pornhubAccountList',{kind:'recommended',n:'为你推荐'}));
    chip(d,'Feed',C.page('pornhubAccountList',{kind:'feed',n:'Feed'}));
    chip(d,'观看历史',accountListUrl('history','观看历史'));
    chip(d,'站内收藏',accountListUrl('favorites','站内收藏'));
    chip(d,'订阅创作者',identity?C.page('pornhubSubscriptions'):C.page('pornhubAccount'));

    section(d,'账号工具',identity?'手动绑定（未自动验证）：'+name:'身份未确认；历史 / 收藏 / 订阅需要手动绑定用户名');section(d,'会话提示','可能的网页会话，登录状态未自动验证。Cookie 变化（包括普通 Cookie 波动）可能需要重新同步并重新绑定用户名。');
    action(d,'官方账号','account','x5://'+C.base()+'/user/security');
    action(d,'重新同步','feed',C.page('pornhubLogin'));
    action(d,'退出会话','local',$(C.authEnabledKey).lazyRule(function(boot){
      var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();
      PornhubCore.logoutLocal();if(PornhubCore.authSessionKey)setItem(PornhubCore.authSessionKey,'');refreshPage(false);return'toast://已退出本小程序账号会话';
    },C.bootstrap));
    if(!identity){
      add(d,{title:'绑定账号主页用户名',desc:'只用于需要 /users/<name> 的账号页面，不保存密码',col_type:'input',
        url:"(function(){var n=String(input||'').trim();var __phBridge=eval((function readLocalCore(p){\n var uri=getPath(p);if(typeof uri!=='string'||!/^file:\\/\\/\\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');\n var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');\n var input=null,out=new java.io.ByteArrayOutputStream(),count=0;\n try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}\n})(\"hiker://files/tiankong/Pornhub/main.js\"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();var v=PornhubCore.setAccountName(n);refreshPage(false);return v?'toast://已绑定：'+v:'toast://用户名格式无效';})()",
        extra:{defaultValue:name||'',lineVisible:false}});
    }
    setResult(d);
  };

  R.categories=function(){
    title('分类');var d=[],group=getMyVar('ph_categories_group5','straight'),hub=C.categoryHub(false),cards=[],all=[],i,x;
    add(d,tab('异性恋','straight','ph_categories_group5',group==='straight'));
    add(d,tab('男同','gay','ph_categories_group5',group==='gay'));
    add(d,tab('女女','lesbian','ph_categories_group5',group==='lesbian'));
    for(i=0;i<hub.cards.length;i++)if(hub.cards[i].group===group)cards.push(hub.cards[i]);
    for(i=0;i<hub.all.length;i++)if(hub.all[i].group===group)all.push(hub.all[i]);
    section(d,'热门分类',cards.length?Math.min(cards.length,10)+' 个':'当前页面未提取到热门分类图');
    for(i=0;i<cards.length&&i<10;i++){
      x=cards[i];
      var cu=x.url.replace(/^https?:\/\/[^\/]+/i,C.base());
      add(d,{title:C.cleanCategoryLabel(x.name),desc:'',pic_url:x.img||'',col_type:'movie_2',url:C.page('pornhubCategory',{u:cu,n:C.cleanCategoryLabel(x.name)}),extra:{lineVisible:false}});
    }
    section(d,'全部分类','共 '+all.length+' 个');
    for(i=0;i<all.length;i++){x=all[i];add(d,{title:C.cleanCategoryLabel(x.name),col_type:'flex_button',url:C.page('pornhubCategory',{u:x.url,n:C.cleanCategoryLabel(x.name)}),extra:{lineVisible:false}});}
    if(!all.length)empty(d,'分类暂不可用','当前分类接口没有返回有效数据。',hub.url);
    setResult(d);
  };

  R.searchPage=function(){
    title('搜索');var d=[],q=getMyVar('ph_search_q5',C.param('q','')||''),scope=getMyVar('ph_search_scope5','video'),
      o=getMyVar('ph_search_o5',''),p=getMyVar('ph_search_p5',''),dur=getMyVar('ph_search_d5','|'),dm=String(dur).split('|'),min=dm[0]||'',max=dm[1]||'',page=C.pageNo();
    add(d,{title:'搜索关键词',desc:q||'视频、演员、频道',pic_url:A+'search.svg',col_type:'input',
      url:"(function(){putMyVar('ph_search_q5',String(input||'').trim());refreshPage(false);return 'hiker://empty';})()",
      extra:{defaultValue:q,lineVisible:false}});
    add(d,tab('视频','video','ph_search_scope5',scope==='video'));add(d,tab('创作者','creator','ph_search_scope5',scope==='creator'));
    if(!q){section(d,'搜索 Pornhub','输入关键词后直接在本页显示结果。');setResult(d);return;}
    if(scope==='creator'){
      var ck=getMyVar('ph_search_creator_kind6','pornstars'),ct=[['演员','pornstars'],['频道','channels'],['模特','models'],['用户','users']],ci,cx;
      for(ci=0;ci<ct.length;ci++){cx=ct[ci];add(d,tab(cx[0],cx[1],'ph_search_creator_kind6',ck===cx[1]));}
      var cr=C.creatorList(ck,page,q),cl=ck==='pornstars'?'演员':ck==='channels'?'频道':ck==='models'?'模特':'用户';
      section(d,cl+'结果',cr.profiles.length?'找到 '+cr.profiles.length+' 位':'未找到'+cl);renderCreators(d,cr.profiles);
      if(!cr.profiles.length&&page===1)empty(d,'没有匹配'+cl,'可以换关键词或切换创作者类型。',cr.url);setResult(d);return;
    }
    section(d,'排序','');var sorts=[['相关',''],['最新','mr'],['最多观看','mv'],['最高评分','tr']],i,x;
    for(i=0;i<sorts.length;i++){x=sorts[i];add(d,tab(x[0],x[1],'ph_search_o5',o===x[1]));}
    section(d,'制作类型','');var prods=[['全部',''],['专业','professional'],['自制','homemade']];
    for(i=0;i<prods.length;i++){x=prods[i];add(d,tab(x[0],x[1],'ph_search_p5',p===x[1]));}
    section(d,'时长','');var ds=[['全部','|'],['<10分钟','|10'],['10–20','10|20'],['20–30','20|30'],['30+','30|']];
    for(i=0;i<ds.length;i++){x=ds[i];add(d,tab(x[0],x[1],'ph_search_d5',dur===x[1]));}
    var r=C.searchVideos(q,page,{o:o,p:p,min:min,max:max});section(d,'视频结果',r.cards.length?'找到 '+r.cards.length+' 个':'没有结果');renderVideos(d,r.cards);
    if(!r.cards.length&&page===1)empty(d,'没有匹配视频','可换关键词或减少筛选条件。',r.url);
    setResult(d);
  };

  R.detail=(function(old){
    return function(){
      var u=C.param('u',''),d=[];if(!u){empty(d,'缺少视频地址','请从列表重新进入。');setResult(d);return;}
      var h=C.accountReady()?C.fetchAuthPage(u,{ttl:2*60*1000}):C.fetchText(u,{force:false,ttl:2*60*1000,timeout:10000});
      if(C.isBad(h)){title('视频详情');empty(d,'详情加载失败','原站返回验证页、空页面或网络异常。',u);setResult(d);return;}
      var x=C.detail(h,u),local=C.isFav(u),online=C.onlineVideoFavoriteState(h),cc=C.commentCount(h);x.title=C.decode(x.title);title(x.title);
      C.addHistory({url:u,title:x.title,img:C.image(x.cover,u),rawImg:x.cover,desc:[x.duration,x.views?x.views+' views':''].filter(function(v){return!!v;}).join(' · ')});
      add(d,{title:x.title,desc:[x.duration,x.views?x.views+' views':'',x.date].filter(function(v){return!!v;}).join(' · '),pic_url:C.image(x.cover,u),url:'hiker://empty',col_type:'movie_1_left_pic',extra:{lineVisible:false}});
      add(d,{title:'▶ 立即播放',desc:x.sources.length?(x.sources.length+' 个 HLS 画质 · 点击直接播放'):'点击后解析媒体',col_type:'text_1',
        url:$(u).lazyRule(function(boot,target){var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();return PornhubCore.resolvePlay(target);},C.bootstrap,u),
        extra:{id:'ph_play6_'+C.hash(u),lineVisible:false}});
      action(d,'评论'+(cc?' '+cc:''),'comment',C.page('pornhubComments',{u:u,n:x.title}));
      action(d,local?'取消本地收藏':'本地收藏','local',$(u).lazyRule(function(boot,target,tt,cv,ds){
        var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();
        var on=PornhubCore.toggleFav({url:target,title:tt,rawImg:cv,img:PornhubCore.image(cv,target),desc:ds});refreshPage(false);
        return'toast://'+(on?'已加入本地收藏':'已取消本地收藏');
      },C.bootstrap,u,x.title,x.cover,[x.duration,x.views].filter(function(v){return!!v;}).join(' · ')));
      action(d,online?'取消在线收藏':'在线收藏','favorite',$(u).lazyRule(function(boot,target){
        var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();var r=PornhubCore.toggleOnlineVideoFavorite(target);refreshPage(false);return'toast://'+r.message;
      },C.bootstrap,u));
      if(x.author){
        section(d,'创作者','');
        var ap=x.author.img||C.image(C.creatorAvatar(x.author.url,''),x.author.url)||A+'account.svg';
        add(d,{title:C.decode(x.author.name),desc:x.author.type==='channel'?'频道':x.author.type==='pornstar'?'Pornstar':x.author.type==='model'?'Model':'创作者',
          pic_url:ap,col_type:'avatar',url:C.page('pornhubProfile',{u:x.author.url,n:x.author.name||'',im:x.author.rawImg||''}),extra:{lineVisible:false}});
      }
      if(x.desc){section(d,'简介','');add(d,{title:C.decode(x.desc),col_type:'rich_text',url:'hiker://empty',extra:{lineVisible:false}});}
      if(x.categories.length){section(d,'分类','');for(var i=0;i<x.categories.length;i++)add(d,{title:C.cleanCategoryLabel(x.categories[i].name),col_type:'flex_button',url:C.page('pornhubCategory',{u:x.categories[i].url,n:C.cleanCategoryLabel(x.categories[i].name)}),extra:{lineVisible:false}});}
      if(x.tags.length){section(d,'标签','');for(var j=0;j<x.tags.length;j++)add(d,{title:C.cleanCategoryLabel(x.tags[j].name),col_type:'flex_button',url:C.page('pornhubCategory',{u:x.tags[j].url,n:C.cleanCategoryLabel(x.tags[j].name)}),extra:{lineVisible:false}});}
      if(x.related.length){section(d,'相关推荐','');renderVideos(d,x.related,16);}
      setResult(d);
    };
  })(R.detail);

  R.comments=function(){
    var u=C.param('u',''),n=C.decode(C.param('n','视频')),d=[];title('评论');if(!u){empty(d,'缺少视频地址','');setResult(d);return;}
    var r=C.comments(u),a=r.comments;section(d,'评论',a.length?(a.length+' 条 · '+n):n);
    for(var i=0;i<a.length;i++){
      add(d,{title:C.decode(a[i].author||'用户'),desc:[a[i].time,a[i].likes?('👍 '+a[i].likes):''].filter(function(v){return!!v;}).join(' · '),
        pic_url:a[i].img||A+'account.svg',col_type:'avatar',url:'hiker://empty',extra:{lineVisible:false}});
      add(d,{title:C.decode(a[i].message||''),col_type:'rich_text',url:'hiker://empty',extra:{lineVisible:false}});
    }
    if(!a.length)empty(d,'暂未读取到评论','可以在官方页面确认该视频是否有可见评论。',u+'#cmtWrapper');
    setResult(d);
  };

  R.shorts=function(){
    var page=C.pageNo(),d=[],r=C.shortList(page);title('Shorts');section(d,'Shorts',r.cards.length?(r.cards.length+' 个短视频'):'当前页没有解析到短视频');
    renderVideos(d,r.cards);
    if(!r.cards.length&&page===1)empty(d,'Shorts 暂不可用','已兼容 /short 与普通 view_video 卡片；若仍为空请继续用实机页面适配。',r.url);
    setResult(d);
  };

  R.localHistory=function(){
    title('本地足迹');var d=[],a=C.readList(C.historyKey);section(d,'最近浏览',a.length+' 项');renderVideos(d,a);
    if(!a.length)section(d,'暂无浏览记录','打开视频详情后会自动记录。');
    setResult(d);
  };

  R.module=function(){return R;};
})();

/* module: uiPatch7 (apps/video/pornhub/releases/0.1.0-test.7/ui_patch.js) */
/* Pornhub Remote UI Patch 0.1.0-test.7 */
(function(){
  if(typeof PornhubRemoteRuntime!=='object'||typeof PornhubCore!=='object')throw new Error('Pornhub Test7 runtime preflight failed');
  var R=PornhubRemoteRuntime,C=PornhubCore;
  var A='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/pornhub/assets/';
  R.version='0.1.0-test.7';R.build=10107;

  function add(d,x){d.push(x);}
  function title(t){try{setPageTitle(t);}catch(e){}}
  function section(d,t,desc){add(d,{title:t,desc:desc||'',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});}
  function smallIcon(d,t,ico,url){add(d,{title:t,pic_url:A+ico+'.svg',col_type:'icon_small_4',url:url,extra:{lineVisible:false}});}
  function action(d,t,ico,url){add(d,{title:t,pic_url:A+ico+'.svg',col_type:'icon_small_3',url:url,extra:{lineVisible:false}});}
  function tab(label,value,key,active){return{title:(active?'● ':'')+label,col_type:'flex_button',url:$('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);refreshPage(false);return'hiker://empty';},key,value),extra:{lineVisible:false}};}
  function empty(d,t,desc,url){section(d,t,desc);if(url)add(d,{title:'在 Pornhub X5 中打开',desc:'使用官方网页查看',col_type:'text_1',url:'x5://'+url,extra:{lineVisible:false}});}
  function videoCard(c){return{title:C.decode(c.title||'Video'),desc:c.desc||'',pic_url:c.img||'',url:C.page('pornhubDetail',{u:c.url}),col_type:'movie_2',extra:{id:'ph_video7_'+C.hash(c.url),lineVisible:false}};}
  function renderVideos(d,a,limit){limit=limit||a.length;for(var i=0;i<a.length&&i<limit;i++)add(d,videoCard(a[i]));}
  function accountListUrl(kind,name){
    if(!C.accountReady())return C.page('pornhubLogin');
    if((kind==='history'||kind==='favorites')&&C.accountIdentityReady&&!C.accountIdentityReady())return C.page('pornhubAccount');
    return C.page('pornhubAccountList',{kind:kind,n:name});
  }

  R.home=function(){
    title('Pornhub');var d=[],ready=C.accountReady(),identity=C.accountIdentityReady&&C.accountIdentityReady(),name=C.accountName(),mode=getMyVar('ph_home_feed6',ready?'recommended':'recent');
    if(!ready&&(mode==='recommended'||mode==='feed'))mode='recent';
    add(d,{title:'Pornhub'+(identity&&name?' · '+name:''),desc:ready?'未自动验证':'公开浏览',pic_url:A+'icon.svg',col_type:'avatar',url:ready?C.page('pornhubAccount'):C.page('pornhubLogin'),extra:{lineVisible:false}});

    smallIcon(d,'站内收藏','favorite',accountListUrl('favorites','站内收藏'));
    smallIcon(d,'观看历史','history',accountListUrl('history','观看历史'));
    smallIcon(d,'本地收藏','local',C.page('pornhubLocalFavorites'));
    smallIcon(d,'本地足迹','history',C.page('pornhubLocalHistory'));

    smallIcon(d,'搜索','search',C.page('pornhubSearch'));
    smallIcon(d,'分类','categories',C.page('pornhubCategories'));
    smallIcon(d,'创作者','creators',C.page('pornhubCreators'));
    smallIcon(d,'订阅','feed',ready?C.page('pornhubSubscriptions'):C.page('pornhubLogin'));

    smallIcon(d,'片单','favorite',C.page('pornhubPlaylists'));
    smallIcon(d,'Shorts','shorts',C.page('pornhubShorts'));
    smallIcon(d,'GIF','gifs',C.page('pornhubGifs'));
    smallIcon(d,'我的','account',ready?C.page('pornhubAccount'):C.page('pornhubLogin'));

    add(d,tab('为你推荐','recommended','ph_home_feed6',mode==='recommended'));
    add(d,tab('Feed','feed','ph_home_feed6',mode==='feed'));
    add(d,tab('最新','recent','ph_home_feed6',mode==='recent'));
    add(d,tab('热门','viewed','ph_home_feed6',mode==='viewed'));
    add(d,tab('高分','rated','ph_home_feed6',mode==='rated'));

    var r=C.homeFeed(mode,1),desc='';
    if(r.source==='account')desc='账号内容 · '+r.cards.length+' 项';
    else if(r.source==='fallback')desc='账号内容未获取或解析，已显示公开内容 · '+r.cards.length+' 项';
    else desc='公开内容 · '+r.cards.length+' 项';
    section(d,r.name||'视频',desc);renderVideos(d,r.cards,24);
    if(!r.cards.length)empty(d,'当前没有可展示内容','可能没有内容，也可能加载或解析失败；可切换最新/热门或在 X5 核对网络。',r.url||C.base()+'/video');
    setResult(d);
  };

  R.shorts=function(){
    var page=C.pageNo(),d=[],r=C.shortList(page);title('Shorts');
    section(d,'Shorts',r.cards.length?('找到 '+r.cards.length+' 个短视频'):'当前页没有解析到短视频');
    renderVideos(d,r.cards);
    if(!r.cards.length&&page===1)empty(d,'Shorts 暂不可用','当前未获取到内容；请检查网络，或打开官方页面核对。',r.url);
    setResult(d);
  };

  R.playlists=function(){
    var page=C.pageNo(),d=[],r=C.playlistList(page);title('播放列表');
    section(d,'公开片单',r.cards.length?('共 '+r.cards.length+' 个'):'当前页没有解析到有效片单');
    for(var i=0;i<r.cards.length;i++){
      var p=r.cards[i];
      add(d,{title:p.title||'片单',desc:p.desc||'',pic_url:p.img||A+'icon.svg',col_type:'movie_2',url:C.page('pornhubPlaylistDetail',{u:p.url,n:p.title||'',im:p.rawImg||''}),extra:{lineVisible:false,id:'ph_playlist7_'+C.hash(p.url)}});
    }
    if(!r.cards.length&&page===1)empty(d,'暂无可展示片单','当前页面没有识别到真实 playlist 卡片。',r.url);
    setResult(d);
  };

  R.playlistDetail=function(){
    var u=C.param('u',''),seed=C.param('n',''),seedImg=C.param('im',''),d=[];
    if(!u){empty(d,'缺少片单地址','');setResult(d);return;}
    var key='ph_playlist_loaded7_'+C.hash(u),loaded=parseInt(getMyVar(key,'1'),10)||1,first=C.playlistDetail(u,1),pages=first.pages||1;
    if(loaded>pages)loaded=pages;
    var name=first.title&&first.title!=='片单'?first.title:(seed||'片单'),pic=first.img||(seedImg?C.image(seedImg,u):A+'icon.svg'),local=C.isEntityFav(C.playlistFavoriteKey,u),videos=[],seen={},p,i,x,v;
    title(name);
    add(d,{title:name,desc:first.desc||(first.count?('共 '+first.count+' 个视频'):'公开片单'),pic_url:pic,col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});
    action(d,'在线收藏','favorite',$(u).lazyRule(function(boot,target){
      var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();var r=PornhubCore.togglePlaylistOnline(target);if(r.web)return'x5://'+target;refreshPage(false);return'toast://'+r.message;
    },C.bootstrap,u));
    action(d,local?'取消本地收藏':'本地收藏','local',$(u).lazyRule(function(boot,target,n,im,desc){
      var __phBridge=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/Pornhub/main.js"));if(!__phBridge||!__phBridge.__tiankongPornhubCore)throw Error('本地 Pornhub 核心不可用');var PornhubCore=__phBridge.__tiankongPornhubCore;var PornhubBoot={loadOnly:function(){return __phBridge;}};PornhubBoot.loadOnly();var on=PornhubCore.toggleEntityFav(PornhubCore.playlistFavoriteKey,{url:target,title:n,rawImg:im,img:PornhubCore.image(im,target),desc:desc});refreshPage(false);return'toast://'+(on?'已收藏片单到本机':'已取消本地片单收藏');
    },C.bootstrap,u,name,first.rawImg||seedImg,first.desc||'片单'));
    action(d,'官方片单','account','x5://'+u);

    for(p=1;p<=loaded;p++){
      x=p===1?first:C.playlistDetail(u,p);
      for(i=0;i<x.videos.length;i++){v=x.videos[i];if(!seen[v.url]){seen[v.url]=1;videos.push(v);}}
    }
    section(d,'片单视频',first.count?('已加载 '+videos.length+' / '+first.count):('已加载 '+videos.length+' 个'));
    renderVideos(d,videos);
    if(loaded<pages){
      add(d,{title:'加载更多 · 第 '+(loaded+1)+' / '+pages+' 页',col_type:'text_center_1',url:$('#noLoading#').lazyRule(function(k,n){putMyVar(k,String(n));refreshPage(false);return'hiker://empty';},key,loaded+1),extra:{lineVisible:false}});
    }
    if(!videos.length)empty(d,'片单视频暂未识别','可以打开官方片单页继续核对当前页面结构。',u);
    setResult(d);
  };

  R.module=function(){return R;};
})();


/* module: stablePatch (apps/video/pornhub/releases/0.1.0/stable_patch.js) */
/* Pornhub 0.1.0 Stable - promoted from Test7 */
(function(){
  if(typeof PornhubCore!=='object'||typeof PornhubRemoteRuntime!=='object')throw new Error('Pornhub stable base runtime missing');
  var C=PornhubCore,R=PornhubRemoteRuntime;
  C.version='0.1.0';C.build=10108;C.channel='stable';
  C.bootstrap='hiker://files/tiankong/Pornhub/main.js';
  R.version='0.1.0';R.build=10108;R.channel='stable';
  R.module=function(){return R;};
})();


PornhubRemoteRuntime.__tiankongPornhubCore=PornhubCore;
if(typeof PornhubRemoteRuntime==="undefined")throw new Error("本地模块未导出: PornhubRemoteRuntime");return (typeof PornhubRemoteRuntime.module==="function")?PornhubRemoteRuntime.module():PornhubRemoteRuntime;

})()
