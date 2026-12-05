/* Tiankong 51吃瓜 Local-First Test 0.2.0-test.1 (Build 10201) */

(function(){

/* module: core (apps/video/51chigua/releases/0.1.0-test.1/core.js) */
/* 51吃瓜 Remote Core 0.1.0-test.1 */
var Cg51Core=(function(){
  var C={};
  C.version='0.1.0-test.1';
  C.build=10101;
  C.defaultBase='https://51cg1.com';
  C.bootstrap='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/51chigua/bootstrap_test_v1_b10101.js?v=10101';
  C.ua='Mozilla/5.0 (Linux; Android 16) AppleWebKit/537.36 Chrome/139.0 Mobile Safari/537.36';
  C.baseKey='cg51_base_v1';
  C.favoriteKey='cg51_favorites_v1';
  C.historyKey='cg51_history_v1';
  C.diagKey='cg51_diag_v1';
  C.schema='1';
  C.maxHistory=60;
  C.maxFavorites=100;
  C.brand='#20B486';

  C.s=function(v){return v===undefined||v===null?'':String(v);};
  C.trim=function(v){return C.s(v).replace(/^\s+|\s+$/g,'');};
  C.clean=function(v){var s=C.trim(v);return s==='null'||s==='undefined'?'':s;};
  C.decode=function(v){return C.s(v).replace(/\\u0026/ig,'&').replace(/\\\//g,'/').replace(/&amp;/ig,'&').replace(/&#38;/ig,'&').replace(/&quot;/ig,'"').replace(/&#39;|&apos;|&#x27;/ig,"'").replace(/&nbsp;/ig,' ').replace(/&lt;/ig,'<').replace(/&gt;/ig,'>');};
  C.strip=function(v){return C.trim(C.decode(C.s(v).replace(/<br\s*\/?\s*>/ig,'\n').replace(/<script\b[\s\S]*?<\/script>/ig,' ').replace(/<style\b[\s\S]*?<\/style>/ig,' ').replace(/<[^>]+>/g,' ')).replace(/[\t\r ]+/g,' ').replace(/\n\s+/g,'\n'));};
  C.hash=function(s){s=C.s(s);var h=0,i;for(i=0;i<s.length;i++)h=((h<<5)-h+s.charCodeAt(i))|0;return Math.abs(h);};
  C.q=function(v){return encodeURIComponent(C.s(v));};
  C.origin=function(u){var m=C.s(u).match(/^(https?:\/\/[^\/]+)/i);return m?m[1]:'';};
  C.pathOf=function(u){var m=C.s(u).match(/^https?:\/\/[^\/]+(\/[^?#]*)?(\?[^#]*)?/i);return m?(m[1]||'/')+(m[2]||''):C.s(u);};
  C.isSiteHost=function(host){host=C.s(host).replace(/^https?:\/\//i,'').replace(/\/.*$/,'').toLowerCase();return /(^|\.)51cg[a-z0-9-]*\.com$/.test(host)||/(^|\.)cg51\.com$/.test(host)||/(^|\.)chigua\.com$/.test(host);};
  C.abs=function(u,base){u=C.decode(C.trim(u));base=base||C.base();if(!u)return'';if(/^data:|^javascript:|^#/.test(u))return'';if(/^https?:\/\//i.test(u))return u;if(/^\/\//.test(u))return'https:'+u;var o=C.origin(base)||C.base();if(u.charAt(0)==='/')return o+u;if(u.charAt(0)==='?')return C.s(base).replace(/[?#].*$/,'')+u;return C.s(base).replace(/[?#].*$/,'').replace(/[^\/]*$/,'')+u;};
  C.canonical=function(u,ref){u=C.abs(u,ref||C.base());if(!u)return'';var o=C.origin(u);if(o&&C.isSiteHost(o))return C.base()+C.pathOf(u);return u;};
  C.ruleTitle=function(){try{return MY_RULE&&MY_RULE.title?MY_RULE.title:'51吃瓜';}catch(e){return'51吃瓜';}};
  C.param=function(name,def){var u='';try{u=C.s(MY_URL);}catch(e){}var re=new RegExp('[?&]'+name+'=([^&#]*)'),m=u.match(re);if(!m)return def===undefined?'':def;try{return decodeURIComponent(m[1]);}catch(e2){return m[1];}};
  C.pageNo=function(){var p=1;try{p=parseInt(MY_PAGE||1,10)||1;}catch(e){p=parseInt(C.param('page','1'),10)||1;}return p<1?1:p;};
  C.page=function(path,params){var a=['rule='+encodeURIComponent(C.ruleTitle()),'simple=true'],k;params=params||{};for(k in params)if(params.hasOwnProperty(k)&&params[k]!==undefined&&params[k]!==null&&C.s(params[k])!=='')a.push(encodeURIComponent(k)+'='+encodeURIComponent(C.s(params[k])));return'hiker://page/'+path+'?'+a.join('&');};
  C.headers=function(ref,accept){return{'User-Agent':C.ua,'Referer':ref||C.base()+'/','Accept':accept||'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8','Accept-Language':'zh-CN,zh;q=0.9,en;q=0.6'};};
  C.image=function(u,ref){u=C.abs(u,ref||C.base());if(!u)return'';return u+'@headers='+JSON.stringify({'User-Agent':C.ua,'Referer':ref||C.base()+'/'});};
  C.video=function(u,ref){u=C.clean(u);if(!u)return'';return u+';{Referer@'+(ref||C.base()+'/')+'&&User-Agent@'+C.ua+'}#isVideo=true#';};
  C.attr=function(tag,name){var m=C.s(tag).match(new RegExp('(?:^|\\s)'+name+'\\s*=\\s*["\\\']([^"\\\']*)["\\\']','i'));return m?C.decode(m[1]):'';};
  C.meta=function(html,key){var k=C.s(key).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),m=C.s(html).match(new RegExp('<meta[^>]+(?:property|name)=["\\\']'+k+'["\\\'][^>]+content=["\\\']([^"\\\']+)["\\\']','i'));if(!m)m=C.s(html).match(new RegExp('<meta[^>]+content=["\\\']([^"\\\']+)["\\\'][^>]+(?:property|name)=["\\\']'+k+'["\\\']','i'));return m?C.decode(m[1]):'';};
  C.context=function(html,index,before,after){html=C.s(html);return html.substring(Math.max(0,index-(before||700)),Math.min(html.length,index+(after||1600)));};
  C.unique=function(arr,keyFn){var out=[],seen={},i,k;for(i=0;i<(arr||[]).length;i++){k=keyFn?keyFn(arr[i]):C.s(arr[i]);if(!k||seen[k])continue;seen[k]=1;out.push(arr[i]);}return out;};
  C.readList=function(key){var raw=getItem(key,'[]'),a=[];try{a=JSON.parse(raw);}catch(e){a=[];}return Object.prototype.toString.call(a)==='[object Array]'?a:[];};
  C.writeList=function(key,a){try{setItem(key,JSON.stringify(a||[]));}catch(e){}return a||[];};
  C.diag=function(stage,route,url,error){var x={time:new Date().getTime(),stage:C.clean(stage),route:C.clean(route),url:C.clean(url),error:C.clean(error),base:C.base(),version:C.version,build:C.build};try{setItem(C.diagKey,JSON.stringify(x));}catch(e){}return x;};
  C.lastDiag=function(){try{return JSON.parse(getItem(C.diagKey,'{}'))||{};}catch(e){return{};}};

  C.seedBases=function(){return[C.defaultBase,'https://cg51.com','https://chigua.com','https://51cgo9.com','https://51cgo10.com'];};
  C.base=function(){var b=C.trim(getItem(C.baseKey,C.defaultBase));if(!/^https?:\/\//i.test(b)||!C.isSiteHost(b))b=C.defaultBase;return b.replace(/\/+$/,'');};
  C.setBase=function(b){b=C.trim(b).replace(/\/+$/,'');if(/^https?:\/\//i.test(b)&&C.isSiteHost(b))setItem(C.baseKey,b);return b;};
  C.extractOfficialBases=function(html){var s=C.decode(html),re=/https?:\/\/[a-z0-9.-]+/ig,m,out=[];while((m=re.exec(s))){var o=m[0].replace(/\/+$/,'');if(C.isSiteHost(o))out.push(o);}return C.unique(out);};
  C.isValidSiteHtml=function(body){var s=C.s(body),l=s.toLowerCase();if(s.length<500)return false;if(l.indexOf('just a moment')>=0||l.indexOf('cf-chl-')>=0||l.indexOf('captcha')>=0&&s.length<6000)return false;return s.indexOf('51吃瓜')>=0||/\/archives\/\d+\//.test(s)||/\/category\/[a-z0-9-]+\//i.test(s);};
  C.rawFetch=function(url,opt){opt=opt||{};try{return C.s(fetch(url,{timeout:opt.timeout||9000,headers:C.headers(opt.ref||url,opt.accept)}));}catch(e){C.diag('request','fetch',url,C.s(e));return'';}};
  C.probe=function(b){var h=C.rawFetch(b+'/',{timeout:5000,ref:b+'/'});if(C.isValidSiteHtml(h)){C.setBase(b);return{ok:true,base:b,html:h};}return{ok:false,base:b,html:h};};
  C.discoverBase=function(force){var current=C.base(),seeds=C.seedBases(),list=[current],i,p,h,found=[];if(!force){p=C.probe(current);if(p.ok)return p;}for(i=0;i<seeds.length;i++)if(seeds[i]!==current)list.push(seeds[i]);for(i=0;i<list.length;i++){p=C.probe(list[i]);if(p.ok){found=C.extractOfficialBases(p.html);if(found.length){var j;for(j=0;j<found.length;j++)if(found[j]!==p.base){var q=C.probe(found[j]);if(q.ok)return q;}}return p;}}return{ok:false,base:current,html:''};};
  C.request=function(pathOrUrl,opt){opt=opt||{};var b=C.base(),u=/^https?:\/\//i.test(pathOrUrl)?C.canonical(pathOrUrl,b):b+(pathOrUrl.charAt(0)==='/'?pathOrUrl:'/'+pathOrUrl),h=C.rawFetch(u,{timeout:opt.timeout||10000,ref:opt.ref||u,accept:opt.accept});if(C.isValidSiteHtml(h)||opt.allowAny&&h.length>50){C.setBase(C.origin(u)||b);C.diag('ok',opt.route||'html',u,'');return{ok:true,url:u,html:h,base:C.base()};}if(opt.noRetry)return{ok:false,url:u,html:h,base:b};var d=C.discoverBase(true);if(d.ok){var p=C.pathOf(u),u2=d.base+p;h=C.rawFetch(u2,{timeout:opt.timeout||10000,ref:opt.ref||u2,accept:opt.accept});if(C.isValidSiteHtml(h)||opt.allowAny&&h.length>50){C.diag('ok',opt.route||'html-failover',u2,'');return{ok:true,url:u2,html:h,base:d.base};}}C.diag('request','domain-failover',u,'site html invalid');return{ok:false,url:u,html:h,base:C.base()};};

  C.firstImage=function(raw,base){var re=/<img\b([^>]*)>/ig,m,u='';while((m=re.exec(C.s(raw)))){u=C.attr(m[1],'data-original')||C.attr(m[1],'data-src')||C.attr(m[1],'data-lazy-src')||C.attr(m[1],'src');u=C.abs(u,base);if(u&&!/logo|avatar|favicon|icon[-_.]/i.test(u))return u;}return'';};
  C.dateFrom=function(raw){var s=C.strip(raw),m=s.match(/20\d{2}[年\-\/.]\d{1,2}[月\-\/.]\d{1,2}(?:日)?(?:\s+\d{1,2}:\d{2})?/);return m?m[0]:'';};
  C.categoryFrom=function(raw){var m=C.s(raw).match(/<a\b[^>]*href=["'][^"']*\/category\/[^"']+["'][^>]*>([\s\S]*?)<\/a>/i);return m?C.strip(m[1]):'';};
  C.parsePosts=function(html,base){var s=C.s(html),re=/<a\b([^>]*)href\s*=\s*["']([^"']*\/archives\/\d+\/?[^"']*)["']([^>]*)>([\s\S]*?)<\/a>/ig,m,out=[],seen={},ctx,title,img,date,cat,u,inner,tm;while((m=re.exec(s))){u=C.canonical(m[2],base);if(!u||seen[u])continue;inner=m[4];ctx=C.context(s,m.index,950,1900);title=C.clean(C.attr(m[1]+' '+m[3],'title')||C.strip(inner));if(!title||title.length<2||title.length>240){tm=ctx.match(/<(?:h1|h2|h3|h4)[^>]*>[\s\S]{0,300}?<a\b[^>]*href=["'][^"']*\/archives\/\d+\/?[^"']*["'][^>]*>([\s\S]*?)<\/a>[\s\S]{0,200}?<\/(?:h1|h2|h3|h4)>/i);if(tm)title=C.strip(tm[1]);}if(!title||title.length<2){tm=ctx.match(/(?:title|alt)\s*=\s*["']([^"']{2,220})["']/i);if(tm)title=C.clean(tm[1]);}if(!title||/上一篇|下一篇|阅读全文|评论|首页/.test(title))continue;img=C.firstImage(inner,u)||C.firstImage(ctx,u);date=C.dateFrom(ctx);cat=C.categoryFrom(ctx);seen[u]=1;out.push({url:u,title:title,img:C.image(img,u),rawImg:img,date:date,category:cat,desc:[cat,date].filter(function(x){return!!x;}).join(' · ')});}return out;};
  C.extractLinks=function(html,base,pattern){var s=C.s(html),re=/<a\b([^>]*)href\s*=\s*["']([^"']+)["']([^>]*)>([\s\S]*?)<\/a>/ig,m,out=[],seen={},u,n;while((m=re.exec(s))){u=C.canonical(m[2],base);n=C.strip(m[4]);if(!u||!n||n.length>50||!pattern.test(u)||seen[u])continue;seen[u]=1;out.push({name:n,url:u});}return out;};
  C.staticCategories=function(){var b=C.base();return[
    {name:'今日吃瓜',url:b+'/category/wpcz/'},{name:'网红黑料',url:b+'/category/whhl/'},{name:'必看大瓜',url:b+'/category/bkdg/'},{name:'吃瓜榜单',url:b+'/category/mrdg/'},{name:'吃瓜剧场',url:b+'/category/ysyl/'},{name:'热门大瓜',url:b+'/category/rdsj/'},{name:'每日大赛',url:b+'/category/mrds/'},{name:'网黄合集',url:b+'/category/whhj/'},{name:'海外吃瓜',url:b+'/category/hwcg/'},{name:'明星爆料',url:b+'/category/whmx/'}
  ];};
  C.categories=function(){var r=C.request('/',{route:'categories'}),a=r.ok?C.extractLinks(r.html,r.url,/\/category\/[a-z0-9-]+\/?/i):[],s=C.staticCategories(),i;for(i=0;i<s.length;i++)a.push(s[i]);return C.unique(a,function(x){return C.pathOf(x.url).replace(/\?.*$/,'');});};
  C.homePath=function(page){page=parseInt(page,10)||1;return page<=1?'/':'/page/'+page+'/';};
  C.categoryPath=function(categoryUrl,page){var p=C.pathOf(categoryUrl).replace(/\?.*$/,'');if(p.charAt(p.length-1)!=='/')p+='/';page=parseInt(page,10)||1;return page<=1?p:p+'page/'+page+'/';};
  C.searchPath=function(q,page){page=parseInt(page,10)||1;return(page<=1?'/?s=':'/page/'+page+'/?s=')+C.q(q);};
  C.home=function(page){var r=C.request(C.homePath(page),{route:'home'});return{ok:r.ok,url:r.url,posts:r.ok?C.parsePosts(r.html,r.url):[],html:r.html};};
  C.category=function(categoryUrl,page){var r=C.request(C.categoryPath(categoryUrl,page),{route:'category'});return{ok:r.ok,url:r.url,posts:r.ok?C.parsePosts(r.html,r.url):[],html:r.html};};
  C.search=function(q,page){var r=C.request(C.searchPath(q,page),{route:'search'}),posts=r.ok?C.parsePosts(r.html,r.url):[];if(!posts.length&&page>1){r=C.request('/?s='+C.q(q)+'&paged='+page,{route:'search-paged'});posts=r.ok?C.parsePosts(r.html,r.url):[];}return{ok:r.ok,url:r.url,posts:posts,html:r.html};};

  C.articleBlock=function(html){var s=C.s(html),m=s.match(/<article\b[\s\S]*?<\/article>/i);if(m)return m[0];m=s.match(/<div\b[^>]*class=["'][^"']*(?:entry-content|post-content|article-content|single-content)[^"']*["'][^>]*>([\s\S]*?)(?:<div\b[^>]*class=["'][^"']*(?:post-navigation|comments|related)|<\/article>)/i);return m?m[1]:s;};
  C.extractImages=function(raw,base){var s=C.s(raw),re=/<img\b([^>]*)>/ig,m,out=[],seen={},u;while((m=re.exec(s))){u=C.attr(m[1],'data-original')||C.attr(m[1],'data-src')||C.attr(m[1],'data-lazy-src')||C.attr(m[1],'src');u=C.abs(u,base);if(!u||seen[u]||/logo|avatar|favicon|icon[-_.]|emoji|loading/i.test(u))continue;if(/^data:/i.test(u))continue;seen[u]=1;out.push(u);}return out;};
  C.extractParagraphs=function(raw){var s=C.s(raw),re=/<(?:p|h2|h3|h4|blockquote)\b[^>]*>([\s\S]*?)<\/(?:p|h2|h3|h4|blockquote)>/ig,m,out=[],seen={},t;while((m=re.exec(s))){t=C.strip(m[1]);if(!t||t.length<2||t.length>1600||/^https?:\/\//i.test(t)||/下载APP|备用网址|广告合作|商务合作|官方.*群/i.test(t))continue;if(seen[t])continue;seen[t]=1;out.push(t);}return out;};
  C.extractMedia=function(html,base){var s=C.decode(html),out=[],seen={},i,re,m,u;var patterns=[
    /<(?:source|video)\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/ig,
    /["'](?:file|src|url|video_url|play_url)["']\s*[:=]\s*["']([^"']*(?:\.m3u8|\.mp4)(?:\?[^"']*)?)["']/ig,
    /(https?:\\?\/\\?\/[^\s"'<>]+?(?:\.m3u8|\.mp4)(?:\?[^\s"'<>]*)?)/ig
  ];
  for(i=0;i<patterns.length;i++){re=patterns[i];while((m=re.exec(s))){u=C.decode(m[1]||m[0]).replace(/\\\//g,'/');u=C.abs(u,base);if(!u||seen[u]||/\.jpg|\.png|\.gif|\.webp/i.test(u))continue;seen[u]=1;out.push({url:u,ref:base,route:'direct'});}}
  return out;};
  C.extractIframes=function(html,base){var re=/<iframe\b([^>]*)>/ig,m,out=[],seen={},u;while((m=re.exec(C.s(html)))&&out.length<4){u=C.attr(m[1],'src')||C.attr(m[1],'data-src');u=C.abs(u,base);if(!u||seen[u])continue;seen[u]=1;out.push(u);}return out;};
  C.detail=function(url){var r=C.request(url,{route:'detail',timeout:12000}),h=r.html||'',block=C.articleBlock(h),title=C.meta(h,'og:title'),m,x;if(!title){m=h.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);title=m?C.strip(m[1]):'';}title=C.clean(title)||'51吃瓜';var cover=C.meta(h,'og:image')||C.firstImage(block,r.url),date=C.dateFrom(h),cats=C.extractLinks(h,r.url,/\/category\/[a-z0-9-]+\/?/i),tags=C.extractLinks(h,r.url,/\/tag\/[^/?#]+\/?/i),imgs=C.extractImages(block,r.url),paras=C.extractParagraphs(block),media=C.extractMedia(h,r.url),ifr=C.extractIframes(h,r.url),related=C.parsePosts(h,r.url),i;related=related.filter(function(v){return C.pathOf(v.url)!==C.pathOf(r.url);});for(i=0;i<ifr.length&&media.length<8;i++){var ih=C.rawFetch(ifr[i],{timeout:7000,ref:r.url}),im=C.extractMedia(ih,ifr[i]),j;for(j=0;j<im.length;j++){im[j].route='iframe';media.push(im[j]);}}media=C.unique(media,function(v){return v.url;});x={ok:r.ok,url:r.url,title:title,cover:cover,date:date,categories:cats,tags:tags,images:imgs,paragraphs:paras,media:media,iframes:ifr,related:related.slice(0,16),commentCount:''};m=h.match(/(\d+)\s*(?:条)?评论/);if(m)x.commentCount=m[1];return x;};
  C.resolvePlay=function(url){var x=C.detail(url),m=x.media||[],names=[],urls=[],headers=[],i;if(m.length===1){C.diag('play','direct-'+m[0].route,m[0].url,'');return C.video(m[0].url,m[0].ref||x.url);}if(m.length>1){for(i=0;i<m.length&&i<8;i++){urls.push(m[i].url);names.push((m[i].route==='iframe'?'内嵌':'线路')+' '+(i+1));headers.push({'Referer':m[i].ref||x.url,'User-Agent':C.ua});}C.diag('play','multi-direct',x.url,'');return JSON.stringify({urls:urls,names:names,headers:headers});}C.diag('play','video-sniff',x.url,'no structured media');return'video://'+x.url;};

  C.parseComments=function(html,base){var s=C.s(html),re=/<li\b[^>]*id=["']comment-(\d+)["'][^>]*>([\s\S]*?)(?=<li\b[^>]*id=["']comment-|<\/ol>|<\/ul>)/ig,m,out=[],b,author,content,time,img,am,cm,tm;while((m=re.exec(s))&&out.length<80){b=m[2];am=b.match(/(?:comment-author|fn)[^>]*>([\s\S]*?)<\//i)||b.match(/<cite[^>]*>([\s\S]*?)<\/cite>/i);author=am?C.strip(am[1]):'瓜友';cm=b.match(/class=["'][^"']*comment-content[^"']*["'][^>]*>([\s\S]*?)(?:<\/div>|<\/p>)/i);content=cm?C.strip(cm[1]):'';if(!content){cm=b.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i);content=cm?C.strip(cm[1]):'';}tm=b.match(/20\d{2}[年\-\/.]\d{1,2}[月\-\/.]\d{1,2}(?:日)?(?:\s+\d{1,2}:\d{2})?/);time=tm?tm[0]:'';img=C.firstImage(b,base);if(content)out.push({id:m[1],author:author,content:content,time:time,img:C.image(img,base)});}return out;};
  C.comments=function(url){var r=C.request(url,{route:'comments',timeout:12000});return{ok:r.ok,url:r.url,comments:r.ok?C.parseComments(r.html,r.url):[]};};

  C.addHistory=function(p){var a=C.readList(C.historyKey),out=[p],i;for(i=0;i<a.length&&out.length<C.maxHistory;i++)if(C.pathOf(a[i].url)!==C.pathOf(p.url))out.push(a[i]);C.writeList(C.historyKey,out);};
  C.isFavorite=function(url){var a=C.readList(C.favoriteKey),i;for(i=0;i<a.length;i++)if(C.pathOf(a[i].url)===C.pathOf(url))return true;return false;};
  C.toggleFavorite=function(p){var a=C.readList(C.favoriteKey),out=[],found=false,i;for(i=0;i<a.length;i++){if(C.pathOf(a[i].url)===C.pathOf(p.url)){found=true;continue;}out.push(a[i]);}if(!found)out.unshift(p);if(out.length>C.maxFavorites)out=out.slice(0,C.maxFavorites);C.writeList(C.favoriteKey,out);return!found;};
  C.clearHistory=function(){C.writeList(C.historyKey,[]);};
  C.clearFavorites=function(){C.writeList(C.favoriteKey,[]);};
  return C;
})();


/* module: runtime (apps/video/51chigua/releases/0.1.0-test.1/runtime.js) */
/* 51吃瓜 Remote Runtime 0.1.0-test.1 */
var Cg51RemoteRuntime=(function(){
  var R={version:'0.1.0-test.1',build:10101};
  var AS='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/51chigua/assets/';
  function add(d,x){d.push(x);}
  function title(t){try{setPageTitle(t);}catch(e){}}
  function section(d,t,desc){add(d,{title:t,desc:desc||'',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});}
  function postCard(p){return{title:p.title||'51吃瓜',desc:p.desc||'',pic_url:p.img||'',url:Cg51Core.page('cg51Detail',{post_url:p.url}),col_type:'movie_2',extra:{id:'cg51_post_'+Cg51Core.hash(p.url),lineVisible:false}};}
  function renderPosts(d,a,limit){var i,n=limit||a.length;for(i=0;i<a.length&&i<n;i++)add(d,postCard(a[i]));}
  function empty(d,t,desc,url){section(d,t,desc||'');if(url)add(d,{title:'打开原站页面',desc:url,col_type:'text_1',url:url,extra:{lineVisible:false}});}
  function searchInputUrl(q){return"(function(){var q=String(input||'').trim();return 'hiker://page/cg51Search?rule='+encodeURIComponent('"+Cg51Core.ruleTitle()+"')+'&simple=true&q='+encodeURIComponent(q);})()";}

  R.home=function(){var page=Cg51Core.pageNo(),d=[],r,cats,i;if(page===1){title('51吃瓜');add(d,{title:'51吃瓜',desc:'原生资讯流 · 动态域名 · 图文/视频自适应',pic_url:AS+'icon.svg',url:Cg51Core.page('cg51Settings'),col_type:'movie_1_left_pic',extra:{lineVisible:false}});add(d,{title:'搜索',col_type:'text_4',url:'input://'+JSON.stringify({value:'',hint:'搜索吃瓜内容',js:"'hiker://page/cg51Search?rule='+encodeURIComponent('"+Cg51Core.ruleTitle()+"')+'&simple=true&q='+encodeURIComponent(input)"})});add(d,{title:'分类',col_type:'text_4',url:Cg51Core.page('cg51Categories')});add(d,{title:'收藏',col_type:'text_4',url:Cg51Core.page('cg51Favorites')});add(d,{title:'历史',col_type:'text_4',url:Cg51Core.page('cg51History')});cats=Cg51Core.staticCategories();for(i=0;i<6&&i<cats.length;i++)add(d,{title:cats[i].name,col_type:'scroll_button',url:Cg51Core.page('cg51Category',{cat_url:cats[i].url,cat_name:cats[i].name})});section(d,'最新内容','来自当前可用站点 · 自动分页');}
    r=Cg51Core.home(page);renderPosts(d,r.posts);if(!r.posts.length&&page===1)empty(d,'暂未解析到内容','可能是当前域名不可达、站点验证或页面结构变化。',Cg51Core.base()+'/');setResult(d);};

  R.categories=function(){title('分类');var d=[],a=Cg51Core.categories(),i;section(d,'内容分类',a.length+' 个 · 官网动态分类 + 固定兜底');for(i=0;i<a.length;i++)add(d,{title:a[i].name,col_type:'flex_button',url:Cg51Core.page('cg51Category',{cat_url:a[i].url,cat_name:a[i].name})});if(!a.length)empty(d,'分类读取失败','可先在设置中重新探测站点。',Cg51Core.base()+'/');setResult(d);};
  R.category=function(){var u=Cg51Core.param('cat_url',Cg51Core.base()+'/'),n=Cg51Core.param('cat_name','分类'),p=Cg51Core.pageNo(),d=[],r=Cg51Core.category(u,p);title(n);if(p===1)add(d,{title:'全部分类',col_type:'scroll_button',url:Cg51Core.page('cg51Categories')});renderPosts(d,r.posts);if(!r.posts.length&&p===1)empty(d,'该分类暂无可识别内容','若原站有内容，后续可根据实机页面结构继续补 Parser。',r.url);setResult(d);};

  R.searchPage=function(){var q=Cg51Core.param('q',''),p=Cg51Core.pageNo(),d=[],r;title(q?'搜索 · '+q:'搜索');if(p===1)add(d,{title:'搜索关键词',desc:q||'输入关键词',col_type:'input',url:searchInputUrl(q),extra:{defaultValue:q,onChange:"putMyVar('cg51_search_input',String(input||''))"}});if(!q){section(d,'开始搜索','支持站点 WordPress 搜索结果与分页。');setResult(d);return;}r=Cg51Core.search(q,p);renderPosts(d,r.posts);if(!r.posts.length&&p===1)empty(d,'没有匹配结果','可以更换关键词或打开原站搜索页。',r.url);setResult(d);};
  R.search=function(){var q='';try{q=String(MY_KEYWORD||'');}catch(e){q=Cg51Core.param('q','');}var d=[],r=Cg51Core.search(q,Cg51Core.pageNo());renderPosts(d,r.posts);if(!r.posts.length&&Cg51Core.pageNo()===1)empty(d,'没有匹配结果','当前搜索页未识别到文章卡片。',r.url);setResult(d);};

  R.detail=function(){var u=Cg51Core.param('post_url',''),d=[],x,i,ptext;if(!u){empty(d,'缺少文章地址','请从列表重新进入。');setResult(d);return;}x=Cg51Core.detail(u);title(x.title);if(!x.ok){empty(d,'详情读取失败','当前域名或详情页暂不可用。',u);setResult(d);return;}Cg51Core.addHistory({url:x.url,title:x.title,img:Cg51Core.image(x.cover,x.url),rawImg:x.cover,desc:[x.categories.length?x.categories[0].name:'',x.date].filter(function(v){return!!v;}).join(' · ')});add(d,{title:x.title,desc:[x.categories.length?x.categories[0].name:'',x.date,x.commentCount?x.commentCount+' 评论':''].filter(function(v){return!!v;}).join(' · '),pic_url:Cg51Core.image(x.cover,x.url),url:'hiker://empty',col_type:'movie_1_left_pic',extra:{lineVisible:false}});
    if(x.media.length||x.iframes.length)add(d,{title:'▶ 播放视频',desc:x.media.length?(x.media.length+' 条结构化媒体线路'):'检测到内嵌播放器，点击后继续提取',col_type:'text_1',url:$(x.url).lazyRule(function(boot,target){require(boot,{headers:{'Cache-Control':'no-cache'}},10101);Cg51Boot.loadOnly();return Cg51Core.resolvePlay(target);},Cg51Core.bootstrap,x.url),extra:{id:'cg51_play_'+Cg51Core.hash(x.url),lineVisible:false}});
    add(d,{title:Cg51Core.isFavorite(x.url)?'取消本地收藏':'加入本地收藏',desc:'仅保存在本机，不影响原站账号',col_type:'text_1',url:$(x.url).lazyRule(function(boot,target,tt,cv,ds){require(boot,{headers:{'Cache-Control':'no-cache'}},10101);Cg51Boot.loadOnly();var on=Cg51Core.toggleFavorite({url:target,title:tt,rawImg:cv,img:Cg51Core.image(cv,target),desc:ds});refreshPage(false);return'toast://'+(on?'已加入收藏':'已取消收藏');},Cg51Core.bootstrap,x.url,x.title,x.cover,[x.categories.length?x.categories[0].name:'',x.date].filter(function(v){return!!v;}).join(' · ')),extra:{lineVisible:false}});
    add(d,{title:'查看评论',desc:x.commentCount?x.commentCount+' 条评论':'尝试读取静态评论',col_type:'text_1',url:Cg51Core.page('cg51Comments',{post_url:x.url,post_title:x.title}),extra:{lineVisible:false}});
    if(x.paragraphs.length){section(d,'正文','');for(i=0;i<x.paragraphs.length&&i<40;i++){ptext=x.paragraphs[i];add(d,{title:ptext,col_type:'rich_text',url:'hiker://empty',extra:{lineVisible:false}});}}
    if(x.images.length){section(d,'图片','共 '+x.images.length+' 张');for(i=0;i<x.images.length&&i<60;i++)add(d,{title:'',pic_url:Cg51Core.image(x.images[i],x.url),col_type:'pic_1_full',url:x.images[i],extra:{lineVisible:false}});}
    if(x.categories.length){section(d,'分类','');for(i=0;i<x.categories.length;i++)add(d,{title:x.categories[i].name,col_type:'scroll_button',url:Cg51Core.page('cg51Category',{cat_url:x.categories[i].url,cat_name:x.categories[i].name})});}
    if(x.tags.length){section(d,'标签','');for(i=0;i<x.tags.length&&i<24;i++)add(d,{title:x.tags[i].name,col_type:'flex_button',url:Cg51Core.page('cg51Search',{q:x.tags[i].name})});}
    add(d,{title:'在原站打开',desc:x.url,col_type:'text_1',url:x.url,extra:{lineVisible:false}});
    if(x.related.length){section(d,'相关推荐','');renderPosts(d,x.related,12);}setResult(d);};

  R.comments=function(){var u=Cg51Core.param('post_url',''),n=Cg51Core.param('post_title','评论'),d=[],r,i,c;title('评论 · '+n);if(!u){empty(d,'缺少文章地址','请重新进入。');setResult(d);return;}r=Cg51Core.comments(u);section(d,'评论',r.comments.length?r.comments.length+' 条静态评论':'当前 HTML 未解析到评论正文');for(i=0;i<r.comments.length;i++){c=r.comments[i];add(d,{title:c.author,desc:c.time,pic_url:c.img||'',col_type:'avatar',url:'hiker://empty',extra:{lineVisible:false}});add(d,{title:c.content,col_type:'rich_text',url:'hiker://empty',extra:{lineVisible:false}});}if(!r.comments.length)add(d,{title:'在原站查看评论',desc:'若评论由 AJAX/JS 加载，下一版可按实机结果接独立接口。',col_type:'text_1',url:u,extra:{lineVisible:false}});setResult(d);};

  R.favorites=function(){title('本地收藏');var d=[],a=Cg51Core.readList(Cg51Core.favoriteKey);section(d,'我的收藏',a.length+' 项');renderPosts(d,a);if(!a.length)section(d,'还没有收藏','从文章详情点击“加入本地收藏”。');setResult(d);};
  R.history=function(){title('浏览历史');var d=[],a=Cg51Core.readList(Cg51Core.historyKey);section(d,'最近浏览',a.length+' 项');renderPosts(d,a);if(!a.length)section(d,'暂无历史','进入文章详情后自动记录。');setResult(d);};

  R.settings=function(){title('设置与诊断');var d=[],b=Cg51Core.base(),probe=Cg51Core.request('/',{route:'settings-probe',noRetry:true}),posts=probe.ok?Cg51Core.parsePosts(probe.html,probe.url):[],diag=Cg51Core.lastDiag();section(d,'运行信息','');add(d,{title:'版本',desc:R.version+' · Build '+R.build,col_type:'text_1',url:'hiker://empty'});add(d,{title:'当前域名',desc:b,col_type:'text_1',url:'hiker://empty'});add(d,{title:'首页诊断',desc:(probe.ok?'可访问':'不可访问')+' · 识别文章 '+posts.length+' 条',col_type:'text_1',url:'hiker://empty'});add(d,{title:'重新探测站点',desc:'按最后有效域名 → 官方候选域名有限探活',col_type:'text_1',url:$(b).lazyRule(function(boot){require(boot,{headers:{'Cache-Control':'no-cache'}},10101);Cg51Boot.loadOnly();var x=Cg51Core.discoverBase(true);refreshPage(false);return'toast://'+(x.ok?'已切换到 '+x.base:'未找到可用域名');},Cg51Core.bootstrap)});section(d,'本地数据','');add(d,{title:'清空浏览历史',desc:Cg51Core.readList(Cg51Core.historyKey).length+' 项',col_type:'text_1',url:$(b).lazyRule(function(boot){require(boot,{headers:{'Cache-Control':'no-cache'}},10101);Cg51Boot.loadOnly();Cg51Core.clearHistory();refreshPage(false);return'toast://历史已清空';},Cg51Core.bootstrap)});add(d,{title:'清空本地收藏',desc:Cg51Core.readList(Cg51Core.favoriteKey).length+' 项',col_type:'text_1',url:$(b).lazyRule(function(boot){require(boot,{headers:{'Cache-Control':'no-cache'}},10101);Cg51Boot.loadOnly();Cg51Core.clearFavorites();refreshPage(false);return'toast://收藏已清空';},Cg51Core.bootstrap)});section(d,'播放诊断','');add(d,{title:'最近路线',desc:[diag.stage||'暂无',diag.route||'',diag.error||''].filter(function(v){return!!v;}).join(' · '),col_type:'text_1',url:'hiker://empty'});section(d,'远程版本','');add(d,{title:'检查更新',desc:'只检查 Test 元数据，不自动切换',col_type:'text_1',url:$(Cg51Core.bootstrap).lazyRule(function(boot){require(boot,{headers:{'Cache-Control':'no-cache'}},10101);var r=Cg51Boot.check();return'toast://'+(r&&r.message?r.message:'检查完成');},Cg51Core.bootstrap)});add(d,{title:'打开当前官网',desc:b,col_type:'text_1',url:b+'/',extra:{lineVisible:false}});setResult(d);};

  R.module=function(){return R;};
  return R;
})();


/* module: corePatch2 (apps/video/51chigua/releases/0.1.0-test.2/core_patch.js) */
/* 51吃瓜 Core Patch 0.1.0-test.2 */
(function(){
  if(typeof Cg51Core==='undefined') throw new Error('Cg51Core missing');
  var C=Cg51Core;
  C.version='0.1.0-test.2';
  C.build=10102;
  C.bootstrap='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/51chigua/bootstrap_test_v2_b10102.js?v=10102';
  C.schema='2';
  C.page=function(path,params){var a=['rule='+C.ruleTitle(),'simple=true'],k;params=params||{};for(k in params)if(params.hasOwnProperty(k)&&params[k]!==undefined&&params[k]!==null&&C.s(params[k])!=='')a.push(encodeURIComponent(k)+'='+encodeURIComponent(C.s(params[k])));return'hiker://page/'+path+'?'+a.join('&');};
  var oldHeaders=C.headers;C.headers=function(ref,accept){var h=oldHeaders(ref,accept);h.Cookie='user-choose=true';return h;};
  C.isEncryptedImage=function(u){return /\/xiao\/|\/upload\/upload\//i.test(C.s(u));};
  C.imageSuffix=function(){return $('').image(function(){try{const CryptoUtil=$.require('hiker://assets/crypto-java.js');let key=CryptoUtil.Data.parseUTF8('f5d965df75336270');let iv=CryptoUtil.Data.parseUTF8('97b60394abc2fbe1');let textData=CryptoUtil.Data.parseInputStream(input);let encrypted=CryptoUtil.AES.decrypt(textData,key,{mode:'AES/CBC/PKCS7Padding',iv:iv});return encrypted.toInputStream();}catch(e){return input;}});};
  C.image=function(u,ref){u=C.abs(u,ref||C.base());if(!u)return'';var head='@headers='+JSON.stringify({'User-Agent':C.ua,'Referer':ref||C.base()+'/','Cookie':'user-choose=true'});return C.isEncryptedImage(u)?(u+head+C.imageSuffix()):(u+head);};
  C.firstImage=function(raw,base){var s=C.s(raw),m,u='',re;m=s.match(/(?:loadBannerDirect|loadImage)\s*\(\s*['\"]([^'\"]+)['\"]/i);if(m){u=C.abs(m[1],base);if(u&&!/logo|avatar|favicon|icon[-_.]/i.test(u))return u;}re=/<img\b([^>]*)>/ig;while((m=re.exec(s))){u=C.attr(m[1],'data-xkrkllgl')||C.attr(m[1],'data-original')||C.attr(m[1],'data-src')||C.attr(m[1],'data-lazy-src')||C.attr(m[1],'src');u=C.abs(u,base);if(u&&!/^data:/i.test(u)&&!/logo|avatar|favicon|icon[-_.]|emoji|loading/i.test(u))return u;}return'';};
  var oldParsePosts=C.parsePosts;C.parsePosts=function(html,base){var a=oldParsePosts(html,base),out=[],i,x;for(i=0;i<a.length;i++){x=a[i];if(/原创招募|百万现金扶持|往期活动/.test(C.s(x.title)))continue;if(!x.rawImg){var p=C.pathOf(x.url).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');var idx=C.s(html).search(new RegExp(p.replace(/\//g,'\\/'),'i'));if(idx>=0){var ctx=C.context(html,idx,1200,2200),im=C.firstImage(ctx,x.url);if(im){x.rawImg=im;x.img=C.image(im,x.url);}}}out.push(x);}return out;};
  C.staticCategories=function(){var b=C.base();return[{name:'今日吃瓜',url:b+'/category/wpcz/'},{name:'学生校园',url:b+'/category/xsxy/'},{name:'网红黑料',url:b+'/category/whhl/'},{name:'热门大瓜',url:b+'/category/rdsj/'},{name:'吃瓜榜单',url:b+'/category/mrdg/'},{name:'必看大瓜',url:b+'/category/bkdg/'},{name:'看片娱乐',url:b+'/category/ysyl/'},{name:'每日大赛',url:b+'/category/mrds/'},{name:'伦理道德',url:b+'/category/lldd/'},{name:'探花精选',url:b+'/category/thjx/'},{name:'网黄合集',url:b+'/category/whhj/'},{name:'免费短剧',url:b+'/category/cbdj/'},{name:'骚男骚女',url:b+'/category/snsn/'},{name:'明星黑料',url:b+'/category/whmx/'},{name:'海外吃瓜',url:b+'/category/hwcg/'},{name:'领导干部',url:b+'/category/ldcg/'},{name:'吃瓜看戏',url:b+'/category/qubk/'},{name:'擦边聊骚',url:b+'/category/dcbq/'},{name:'51涨知识',url:b+'/category/zzs/'},{name:'原创博主',url:b+'/category/yczq/'},{name:'51剧场',url:b+'/category/51djc/'}];};
  C.extractImages=function(raw,base){var s=C.s(raw),out=[],seen={},m,u,re;function add(u){u=C.abs(u,base);if(!u||seen[u]||/^data:/i.test(u)||/logo|avatar|favicon|icon[-_.]|emoji|loading/i.test(u))return;seen[u]=1;out.push(u);}re=/<img\b([^>]*)>/ig;while((m=re.exec(s))){u=C.attr(m[1],'data-xkrkllgl')||C.attr(m[1],'data-original')||C.attr(m[1],'data-src')||C.attr(m[1],'data-lazy-src')||C.attr(m[1],'src');add(u);}re=/(?:loadBannerDirect|loadImage)\s*\(\s*['\"]([^'\"]+)['\"]/ig;while((m=re.exec(s)))add(m[1]);return out;};
  var oldExtractMedia=C.extractMedia;C.extractMedia=function(html,base){var out=oldExtractMedia(html,base),seen={},i,m,s=C.decode(html),re,u;for(i=0;i<out.length;i++)seen[out[i].url]=1;re=/data-config\s*=\s*['\"]([^'\"]+)['\"]/ig;while((m=re.exec(s))){var cfg=C.decode(m[1]);var vm=cfg.match(/[\"']url[\"']\s*:\s*[\"']([^\"']+)[\"']/i);if(vm){u=C.abs(C.decode(vm[1]).replace(/\\\//g,'/'),base);if(u&&!seen[u]&&/\.m3u8|\.mp4/i.test(u)){seen[u]=1;out.push({url:u,ref:base,route:'dplayer'});}}}return out;};
})();

/* module: runtimePatch2 (apps/video/51chigua/releases/0.1.0-test.2/runtime_patch.js) */
/* 51吃瓜 Runtime Patch 0.1.0-test.2 */
(function(){
  if(typeof Cg51RemoteRuntime==='undefined') throw new Error('Cg51RemoteRuntime missing');
  var R=Cg51RemoteRuntime;R.version='0.1.0-test.2';R.build=10102;
  function add(d,x){d.push(x);}function section(d,t,desc){add(d,{title:t,desc:desc||'',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});}function postCard(p){return{title:p.title||'51吃瓜',desc:p.desc||'',pic_url:p.img||'',url:Cg51Core.page('cg51Detail',{post_url:p.url}),col_type:'movie_2',extra:{id:'cg51_post_'+Cg51Core.hash(p.url),lineVisible:false}};}function renderPosts(d,a,limit){var i,n=limit||a.length;for(i=0;i<a.length&&i<n;i++)add(d,postCard(a[i]));}function empty(d,t,desc,url){section(d,t,desc||'');if(url)add(d,{title:'打开原站页面',desc:url,col_type:'text_1',url:url,extra:{lineVisible:false}});}function searchExpr(){return"(function(){var q=String(input||'').trim();return 'hiker://page/cg51Search?rule=51吃瓜&simple=true&q='+encodeURIComponent(q);})()";}
  R.home=function(){var page=Cg51Core.pageNo(),d=[],r,cats,i;if(page===1){try{setPageTitle('51吃瓜');}catch(e){}add(d,{title:'51吃瓜',desc:'吃瓜爆料 · 图文视频 · 自动切换可用域名',pic_url:'https://51cg1.com/favicon.ico',url:Cg51Core.page('cg51Settings'),col_type:'movie_1_left_pic',extra:{lineVisible:false}});add(d,{title:'搜索',col_type:'text_4',url:'input://'+JSON.stringify({value:'',hint:'搜索吃瓜内容',js:"'hiker://page/cg51Search?rule=51吃瓜&simple=true&q='+encodeURIComponent(input)"})});add(d,{title:'分类',col_type:'text_4',url:Cg51Core.page('cg51Categories')});add(d,{title:'收藏',col_type:'text_4',url:Cg51Core.page('cg51Favorites')});add(d,{title:'历史',col_type:'text_4',url:Cg51Core.page('cg51History')});cats=Cg51Core.staticCategories();for(i=0;i<7&&i<cats.length;i++)add(d,{title:cats[i].name,col_type:'scroll_button',url:Cg51Core.page('cg51Category',{cat_url:cats[i].url,cat_name:cats[i].name})});section(d,'最新内容','官网文章流 · 加密封面已接入解密');}r=Cg51Core.home(page);renderPosts(d,r.posts);if(!r.posts.length&&page===1)empty(d,'暂未解析到内容','可能是当前域名不可达、站点验证或页面结构变化。',Cg51Core.base()+'/');setResult(d);};
  R.searchPage=function(){var q=Cg51Core.param('q',''),p=Cg51Core.pageNo(),d=[],r;try{setPageTitle(q?'搜索 · '+q:'搜索');}catch(e){}if(p===1)add(d,{title:'搜索关键词',desc:q||'输入关键词',col_type:'input',url:searchExpr(),extra:{defaultValue:q,onChange:"putMyVar('cg51_search_input',String(input||''))"}});if(!q){section(d,'开始搜索','输入关键词后搜索官网文章。');setResult(d);return;}r=Cg51Core.search(q,p);renderPosts(d,r.posts);if(!r.posts.length&&p===1)empty(d,'没有匹配结果','可以更换关键词或打开原站搜索页。',r.url);setResult(d);};
  R.module=function(){return R;};
})();

/* module: corePatch3 (apps/video/51chigua/releases/0.1.0-test.3/core_patch.js) */
/* 51吃瓜 Core Patch 0.1.0-test.3 */
(function(){
  if(typeof Cg51Core==='undefined') throw new Error('Cg51Core missing');
  var C=Cg51Core;
  C.version='0.1.0-test.3';
  C.build=10103;
  C.bootstrap='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/51chigua/bootstrap_test_v3_b10103.js?v=10103';
  C.schema='3';

  C.categoryGroups=function(){
    return [
      {name:'吃瓜热门',desc:'全网热瓜 · 校园 · 网红',items:[
        {name:'今日吃瓜',slug:'wpcz'},{name:'学生校园',slug:'xsxy'},{name:'网红黑料',slug:'whhl'},
        {name:'热门大瓜',slug:'rdsj'},{name:'吃瓜榜单',slug:'mrdg'},{name:'必看大瓜',slug:'bkdg'}
      ]},
      {name:'娱乐天地',desc:'剧情 · 短剧 · 合集',items:[
        {name:'看片娱乐',slug:'ysyl'},{name:'每日大赛',slug:'mrds'},{name:'伦理道德',slug:'lldd'},
        {name:'国产剧情',slug:'gcjq'},{name:'探花精选',slug:'thjx'},{name:'网黄合集',slug:'whhj'},
        {name:'免费短剧',slug:'cbdj'}
      ]},
      {name:'黑料事件',desc:'人物 · 海外 · 事件',items:[
        {name:'骚男骚女',slug:'snsn'},{name:'明星黑料',slug:'whmx'},{name:'海外吃瓜',slug:'hwcg'},
        {name:'人人吃瓜',slug:'rrcg'},{name:'领导干部',slug:'ldcg'}
      ]},
      {name:'吃瓜百科',desc:'资讯 · 涨知识 · 看戏',items:[
        {name:'吃瓜看戏',slug:'qubk'},{name:'擦边聊骚',slug:'dcbq'},{name:'51涨知识',slug:'zzs'},{name:'吃瓜新闻',slug:'cgxw'}
      ]},
      {name:'51原创',desc:'原创内容专区',items:[
        {name:'51品茶',slug:'51by'},{name:'原创博主',slug:'yczq'},{name:'51剧场',slug:'51djc'}
      ]}
    ];
  };
  C.categoryUrl=function(slug){return C.base()+'/category/'+slug+'/';};
  C.categoryPath=function(categoryUrl,page){
    var p=C.pathOf(categoryUrl).replace(/\?.*$/,'');
    if(p.charAt(p.length-1)!=='/')p+='/';
    page=parseInt(page,10)||1;
    return page<=1?p:p+page+'/';
  };
  C.searchPath=function(q,page){
    page=parseInt(page,10)||1;
    var p='/search/'+C.q(q)+'/';
    return page<=1?p:p+page+'/';
  };

  var oldExtractMedia3=C.extractMedia;
  C.extractMedia=function(html,base){
    var out=oldExtractMedia3(html,base)||[],s=C.s(html),re=/<div\b([^>]*\bclass\s*=\s*["'][^"']*\bdplayer\b[^"']*["'][^>]*)>/ig,m,a,cfg,vm,u,n,i,found;
    while((m=re.exec(s))){
      a=m[1];
      cfg=C.attr(a,'data-config');
      if(!cfg)continue;
      cfg=C.decode(cfg);
      vm=cfg.match(/["']url["']\s*:\s*["']([^"']+)["']/i);
      if(!vm)continue;
      u=C.abs(C.decode(vm[1]).replace(/\\\//g,'/'),base);
      if(!u)continue;
      n=C.clean(C.attr(a,'data-video_title')||C.attr(a,'data-video_id'));
      found=false;
      for(i=0;i<out.length;i++){
        if(out[i].url===u){
          if(n)out[i].name=n;
          out[i].route='dplayer';
          found=true;break;
        }
      }
      if(!found)out.push({url:u,ref:base,route:'dplayer',name:n});
    }
    for(i=0;i<out.length;i++)if(!out[i].name)out[i].name='视频 '+(i+1);
    return C.unique(out,function(v){return v.url;});
  };

  C.playerContract=function(media,articleUrl){
    media=media||[];
    var i,urls=[],names=[],headers=[],h,u;
    if(!media.length)return'video://'+articleUrl;
    if(media.length===1){
      C.diag('play','detail-contract-'+(media[0].route||'direct'),media[0].url,'');
      return C.video(media[0].url,media[0].ref||articleUrl);
    }
    for(i=0;i<media.length&&i<20;i++){
      u=media[i];
      urls.push(u.url);
      names.push(C.clean(u.name)||('视频 '+(i+1)));
      h={'Referer':u.ref||articleUrl,'User-Agent':C.ua,'Cookie':'user-choose=true'};
      if(C.origin(articleUrl))h.Origin=C.origin(articleUrl);
      headers.push(h);
    }
    C.diag('play','detail-playlist',articleUrl,'');
    return JSON.stringify({urls:urls,names:names,headers:headers});
  };

  C.postId=function(url){
    var m=C.s(url).match(/\/archives\/(\d+)/i);
    return m?m[1]:'';
  };
  C.commentApi=function(url){
    var id=C.postId(url);
    return id?C.base()+'/comments/'+id+'.json':'';
  };
  C.commentTime=function(v){
    if(v===undefined||v===null||v==='')return'';
    if(typeof v==='number'||/^\d{10,13}$/.test(C.s(v))){
      var n=parseInt(v,10);if(n<100000000000)n*=1000;
      try{var d=new Date(n),z=function(x){return x<10?'0'+x:x;};return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())+' '+z(d.getHours())+':'+z(d.getMinutes());}catch(e){}
    }
    return C.clean(v);
  };
  C.parseCommentJson=function(raw){
    var root,out=[],seen={},limit=120;
    try{root=JSON.parse(raw);}catch(e){return[];}
    function pick(o,keys){
      var i,v;
      if(!o||typeof o!=='object')return'';
      for(i=0;i<keys.length;i++){v=o[keys[i]];if(v!==undefined&&v!==null&&typeof v!=='object'&&C.clean(v)!=='')return v;}
      return'';
    }
    function cleanBody(v){
      v=C.s(v);
      if(!v)return'';
      return C.strip(v);
    }
    function visit(node,depth){
      var i,k,body,author,id,time,img,parent,key,childKeys;
      if(out.length>=limit||node===undefined||node===null)return;
      if(Object.prototype.toString.call(node)==='[object Array]'){
        for(i=0;i<node.length&&out.length<limit;i++)visit(node[i],depth);
        return;
      }
      if(typeof node!=='object')return;
      body=cleanBody(pick(node,['content','text','comment','body','message','comment_text','commentText','html','contentText']));
      author=C.clean(pick(node,['author','name','nickname','nick','user_name','username','screenName','screen_name']));
      id=C.clean(pick(node,['cid','coid','comment_id','commentId','id']));
      time=C.commentTime(pick(node,['created','created_at','createTime','time','date','datetime']));
      img=C.clean(pick(node,['avatar','avatar_url','avatarUrl','head','headimg','face','photo']));
      parent=C.clean(pick(node,['parent','parent_id','parentId','pid']));
      if(body&&(author||id||time)){
        key=(id||author+'|'+time+'|'+body.slice(0,80));
        if(!seen[key]){
          seen[key]=1;
          out.push({id:id,author:author||'瓜友',content:body,time:time,img:img,parent:parent,depth:depth||0});
        }
      }
      childKeys=['children','child','replies','reply','sons','subComments','sub_comments'];
      for(i=0;i<childKeys.length;i++){k=childKeys[i];if(node[k]&&typeof node[k]==='object')visit(node[k],(depth||0)+1);}
      if(!body){
        childKeys=['data','items','list','comments','rows','result'];
        for(i=0;i<childKeys.length;i++){k=childKeys[i];if(node[k]&&typeof node[k]==='object')visit(node[k],depth||0);}
      }
    }
    visit(root,0);
    return out;
  };
  var oldParseComments3=C.parseComments;
  C.comments=function(url){
    var api=C.commentApi(url),raw='',a=[],r;
    if(api){
      raw=C.rawFetch(api,{timeout:12000,ref:url,accept:'application/json,text/plain,*/*'});
      if(raw)a=C.parseCommentJson(raw);
      if(a.length)return{ok:true,url:api,comments:a,source:'json',rawLength:raw.length};
    }
    r=C.request(url,{route:'comments-fallback',timeout:12000});
    a=r.ok?oldParseComments3(r.html,r.url):[];
    return{ok:r.ok,url:r.url,comments:a,source:a.length?'html':'none',rawLength:raw.length};
  };
})();

/* module: runtimePatch3 (apps/video/51chigua/releases/0.1.0-test.3/runtime_patch.js) */
/* 51吃瓜 Runtime Patch 0.1.0-test.3 */
(function(){
  if(typeof Cg51RemoteRuntime==='undefined') throw new Error('Cg51RemoteRuntime missing');
  var R=Cg51RemoteRuntime,C=Cg51Core;
  R.version='0.1.0-test.3';R.build=10103;
  var AS='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/51chigua/assets/';
  function add(d,x){d.push(x);}
  function pageTitle(t){try{setPageTitle(t);}catch(e){}}
  function richSection(d,t,desc){add(d,{title:'‘‘’’<strong>'+t+'</strong>'+(desc?'<small><font color=#8A8A8A>　'+desc+'</font></small>':''),col_type:'rich_text',url:'hiker://empty',extra:{lineVisible:false}});}
  function divider(d){add(d,{col_type:'line'});}
  function postCard(p){return{title:p.title||'51吃瓜',desc:p.desc||'',pic_url:p.img||'',url:C.page('cg51Detail',{post_url:p.url}),col_type:'movie_2',extra:{id:'cg51_post_'+C.hash(p.url),lineVisible:false}};}
  function renderPosts(d,a,limit){var i,n=limit||a.length;for(i=0;i<a.length&&i<n;i++)add(d,postCard(a[i]));}
  function icon(d,title,pic,url){add(d,{title:title,pic_url:AS+pic,col_type:'icon_4',url:url,extra:{lineVisible:false}});}
  function catFeed(c){return C.page('cg51Feed',{cat_url:c.url||C.categoryUrl(c.slug),cat_name:c.name});}
  function searchInput(){return'input://'+JSON.stringify({value:'',hint:'搜索吃瓜内容',js:"'hiker://page/cg51Search?rule=51吃瓜&simple=true&q='+encodeURIComponent(input)"});}

  R.home=function(){
    var page=C.pageNo(),d=[],r,cats,i;
    if(page===1){
      pageTitle('51吃瓜');
      add(d,{title:'51吃瓜',desc:'吃瓜爆料 · 图文视频 · 自动切换可用域名',pic_url:'https://51cg1.com/favicon.ico',url:C.page('cg51Settings'),col_type:'movie_1_left_pic',extra:{lineVisible:false}});
      icon(d,'搜索','search.svg',searchInput());
      icon(d,'分类','categories.svg',C.page('cg51Hub'));
      icon(d,'收藏','favorite.svg',C.page('cg51Favorites'));
      icon(d,'历史','history.svg',C.page('cg51History'));
      cats=[
        {name:'今日吃瓜',slug:'wpcz'},{name:'学生校园',slug:'xsxy'},{name:'网红黑料',slug:'whhl'},
        {name:'热门大瓜',slug:'rdsj'},{name:'吃瓜榜单',slug:'mrdg'},{name:'必看大瓜',slug:'bkdg'},{name:'51剧场',slug:'51djc'}
      ];
      for(i=0;i<cats.length;i++)add(d,{title:cats[i].name,col_type:'scroll_button',url:catFeed(cats[i])});
      richSection(d,'最新内容','官网文章流 · 加密封面已解密');
    }
    r=C.home(page);renderPosts(d,r.posts);
    if(!r.posts.length&&page===1){
      richSection(d,'暂未解析到内容','可能是当前域名不可达或页面结构变化');
      add(d,{title:'打开当前官网',col_type:'text_center_1',url:C.base()+'/'});
    }
    setResult(d);
  };

  R.categories=R.categoryHub=function(){
    var d=[],groups=C.categoryGroups(),dynamic=C.categories(),known={},g,i,j,x,extra=[];
    pageTitle('分类');
    add(d,{title:'内容分类',desc:'按官网导航重新分组 · 点击分类直接进入内容',pic_url:AS+'categories.svg',url:'hiker://empty',col_type:'movie_1_left_pic',extra:{lineVisible:false}});
    for(i=0;i<groups.length;i++)for(j=0;j<groups[i].items.length;j++)known[groups[i].items[j].slug]=1;
    for(i=0;i<dynamic.length;i++){
      x=dynamic[i];
      var m=C.pathOf(x.url).match(/\/category\/([^\/]+)/i),slug=m?m[1]:'';
      if(slug&&!known[slug])extra.push({name:x.name,slug:slug,url:x.url});
    }
    for(i=0;i<groups.length;i++){
      g=groups[i];
      richSection(d,g.name,g.desc);
      for(j=0;j<g.items.length;j++)add(d,{title:g.items[j].name,col_type:'flex_button',url:catFeed(g.items[j]),extra:{lineVisible:false}});
      if(i<groups.length-1)divider(d);
    }
    if(extra.length){
      divider(d);richSection(d,'更多分类','官网动态发现');
      for(i=0;i<extra.length;i++)add(d,{title:extra[i].name,col_type:'flex_button',url:catFeed(extra[i]),extra:{lineVisible:false}});
    }
    setResult(d);
  };

  R.category=R.categoryFeed=function(){
    var u=C.param('cat_url',C.categoryUrl('wpcz')),n=C.param('cat_name','分类'),p=C.pageNo(),d=[],r;
    pageTitle(n);
    if(p===1){
      add(d,{title:n,desc:'点击上方返回可重新选择分类',pic_url:AS+'categories.svg',url:C.page('cg51Hub'),col_type:'movie_1_left_pic',extra:{lineVisible:false}});
      add(d,{title:'全部分类',col_type:'scroll_button',url:C.page('cg51Hub')});
    }
    r=C.category(u,p);renderPosts(d,r.posts);
    if(!r.posts.length&&p===1){
      richSection(d,'该分类暂无可识别内容','当前地址：'+r.url);
      add(d,{title:'打开原站分类',col_type:'text_center_1',url:r.url});
    }
    setResult(d);
  };

  R.detail=function(){
    var u=C.param('post_url',''),d=[],x,i,ptext,playUrl,firstCat,favUrl;
    if(!u){richSection(d,'缺少文章地址','请从列表重新进入');setResult(d);return;}
    x=C.detail(u);pageTitle(x.title);
    if(!x.ok){richSection(d,'详情读取失败','当前域名或详情页暂不可用');add(d,{title:'打开原站',col_type:'text_center_1',url:u});setResult(d);return;}
    C.addHistory({url:x.url,title:x.title,img:C.image(x.cover,x.url),rawImg:x.cover,desc:[x.categories.length?x.categories[0].name:'',x.date].filter(function(v){return!!v;}).join(' · ')});
    add(d,{title:x.title,desc:[x.categories.length?x.categories[0].name:'',x.date,x.commentCount?x.commentCount+' 评论':''].filter(function(v){return!!v;}).join(' · '),pic_url:C.image(x.cover,x.url),url:'hiker://empty',col_type:'movie_1_left_pic',extra:{lineVisible:false}});
    playUrl=C.playerContract(x.media,x.url);
    add(d,{title:'▶ 播放视频',desc:x.media.length?(x.media.length+' 个真实视频 · 播放器内切换'):'网页媒体提取',col_type:'text_center_1',url:playUrl,extra:{id:'cg51_primary_play_'+C.hash(x.url),lineVisible:false}});
    divider(d);
    favUrl=$(x.url).lazyRule(function(boot,target,tt,cv,ds){require(boot,{headers:{'Cache-Control':'no-cache'}},10103);Cg51Boot.loadOnly();var on=Cg51Core.toggleFavorite({url:target,title:tt,rawImg:cv,img:Cg51Core.image(cv,target),desc:ds});refreshPage(false);return'toast://'+(on?'已加入收藏':'已取消收藏');},C.bootstrap,x.url,x.title,x.cover,[x.categories.length?x.categories[0].name:'',x.date].filter(function(v){return!!v;}).join(' · '));
    icon(d,C.isFavorite(x.url)?'已收藏':'收藏','favorite.svg',favUrl);
    icon(d,'评论'+(x.commentCount?(' '+x.commentCount):''),'comment.svg',C.page('cg51Comments',{post_url:x.url,post_title:x.title}));
    firstCat=x.categories.length?x.categories[0]:null;
    icon(d,firstCat?firstCat.name:'分类','categories.svg',firstCat?C.page('cg51Feed',{cat_url:firstCat.url,cat_name:firstCat.name}):C.page('cg51Hub'));
    icon(d,'原站','web.svg',x.url);
    divider(d);

    if(x.paragraphs.length){
      richSection(d,'正文','');
      for(i=0;i<x.paragraphs.length&&i<60;i++){ptext=x.paragraphs[i];add(d,{title:ptext,col_type:'rich_text',url:'hiker://empty',extra:{lineVisible:false}});}
    }
    if(x.images.length){
      richSection(d,'图片','共 '+x.images.length+' 张');
      for(i=0;i<x.images.length&&i<80;i++)add(d,{title:'',pic_url:C.image(x.images[i],x.url),col_type:'pic_1_full',url:C.image(x.images[i],x.url),extra:{lineVisible:false}});
    }
    if(x.tags.length){
      divider(d);richSection(d,'相关标签','');
      for(i=0;i<x.tags.length&&i<24;i++)add(d,{title:x.tags[i].name,col_type:'flex_button',url:C.page('cg51Search',{q:x.tags[i].name})});
    }
    if(x.related.length){
      divider(d);richSection(d,'相关推荐','');renderPosts(d,x.related,12);
    }
    setResult(d);
  };

  R.comments=function(){
    var u=C.param('post_url',''),n=C.param('post_title','评论'),d=[],r,i,c,prefix;
    pageTitle('评论 · '+n);
    if(!u){richSection(d,'缺少文章地址','请重新进入');setResult(d);return;}
    r=C.comments(u);
    add(d,{title:'评论',desc:r.comments.length?('已读取 '+r.comments.length+' 条 · '+(r.source==='json'?'源站评论接口':'页面兼容解析')):'暂未读取到评论',pic_url:AS+'comment.svg',url:'hiker://empty',col_type:'movie_1_left_pic',extra:{lineVisible:false}});
    for(i=0;i<r.comments.length;i++){
      c=r.comments[i];prefix=c.depth>0?'↳ ':'';
      add(d,{title:prefix+(c.author||'瓜友'),desc:(c.content||'')+(c.time?('\n'+c.time):''),pic_url:c.img||'',col_type:'avatar',url:'hiker://empty',extra:{lineVisible:false}});
    }
    if(!r.comments.length){
      richSection(d,'评论接口暂未返回可识别内容','源站使用 /comments/<文章ID>.json；如果该文章接口结构有变化，下一版继续按实机诊断收敛。');
      add(d,{title:'在原站查看评论',col_type:'text_center_1',url:u,extra:{lineVisible:false}});
    }
    setResult(d);
  };

  R.searchPage=function(){
    var q=C.param('q',''),p=C.pageNo(),d=[],r;
    pageTitle(q?'搜索 · '+q:'搜索');
    if(p===1)add(d,{title:'搜索关键词',desc:q||'输入关键词',col_type:'input',url:"(function(){var q=String(input||'').trim();return 'hiker://page/cg51Search?rule=51吃瓜&simple=true&q='+encodeURIComponent(q);})()",extra:{defaultValue:q}});
    if(!q){richSection(d,'开始搜索','输入关键词后搜索官网文章');setResult(d);return;}
    r=C.search(q,p);renderPosts(d,r.posts);
    if(!r.posts.length&&p===1){richSection(d,'没有匹配结果','可更换关键词');add(d,{title:'打开原站搜索',col_type:'text_center_1',url:r.url});}
    setResult(d);
  };

  R.module=function(){return R;};
})();

/* module: corePatch4 (apps/video/51chigua/releases/0.1.0-test.4/core_patch.js) */
/* 51吃瓜 Core Patch 0.1.0-test.4 */
(function(){
  if(typeof Cg51Core==='undefined') throw new Error('Cg51Core missing');
  var C=Cg51Core;
  C.version='0.1.0-test.4';
  C.build=10104;
  C.bootstrap='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/51chigua/bootstrap_test_v4_b10104.js?v=10104';
  C.schema='4';

  C.commentMeta=function(raw){
    var o;
    try{o=JSON.parse(raw);}catch(e){return{total:0};}
    function pick(n,ks){var i,v;if(!n||typeof n!=='object')return'';for(i=0;i<ks.length;i++){v=n[ks[i]];if(v!==undefined&&v!==null&&typeof v!=='object'&&C.s(v)!=='')return v;}return'';}
    var total=pick(o,['total','count','totalCount','total_count','commentsCount','comments_count']);
    total=parseInt(total,10)||0;
    return{total:total};
  };

  C.parseCommentJson=function(raw){
    var root,out=[],seen={},limit=160;
    try{root=JSON.parse(raw);}catch(e){return[];}
    function scalar(o,keys){
      var i,v;
      if(!o||typeof o!=='object')return'';
      for(i=0;i<keys.length;i++){
        v=o[keys[i]];
        if(v!==undefined&&v!==null&&typeof v!=='object'&&C.clean(v)!=='')return v;
      }
      return'';
    }
    function nested(node){
      var a=[node&&node.user,node&&node.author,node&&node.member,node&&node.profile,node&&node.account],i;
      for(i=0;i<a.length;i++)if(a[i]&&typeof a[i]==='object')return a[i];
      return{};
    }
    function bodyOf(node){
      var v=scalar(node,['content','text','comment','body','message','comment_text','commentText','html','contentText']);
      return v?C.strip(C.s(v)):'';
    }
    function visit(node,depth){
      var i,k,body,who,id,time,img,parent,key,user,replyTo,likes,childKeys;
      if(out.length>=limit||node===undefined||node===null)return;
      if(Object.prototype.toString.call(node)==='[object Array]'){
        for(i=0;i<node.length&&out.length<limit;i++)visit(node[i],depth);
        return;
      }
      if(typeof node!=='object')return;
      user=nested(node);
      body=bodyOf(node);
      who=scalar(node,['authorName','author_name','nickname','nick','user_name','username','screenName','screen_name','name']);
      if(!who&&typeof node.author!=='object')who=scalar(node,['author']);
      if(!who)who=scalar(user,['nickname','nick','user_name','username','screenName','screen_name','name','displayName','display_name']);
      id=scalar(node,['cid','coid','comment_id','commentId','id']);
      time=C.commentTime(scalar(node,['created','created_at','createTime','create_time','time','date','datetime','timestamp']));
      img=scalar(node,['avatar','avatar_url','avatarUrl','head','headimg','headImg','face','photo','image']);
      if(!img)img=scalar(user,['avatar','avatar_url','avatarUrl','head','headimg','headImg','face','photo','image']);
      parent=scalar(node,['parent','parent_id','parentId','pid']);
      replyTo=scalar(node,['reply_to','replyTo','reply_name','replyName','toUser','to_user']);
      likes=parseInt(scalar(node,['likes','likeCount','like_count','agree','support','up']),10)||0;
      if(body&&(who||id||time)){
        key=id||((who||'瓜友')+'|'+time+'|'+body.slice(0,100));
        if(!seen[key]){
          seen[key]=1;
          out.push({id:id,author:C.clean(who)||'瓜友',content:body,time:time,img:C.clean(img),parent:C.clean(parent),replyTo:C.clean(replyTo),likes:likes,depth:depth||0});
        }
      }
      childKeys=['children','child','replies','reply','sons','subComments','sub_comments','replyList','reply_list'];
      for(i=0;i<childKeys.length;i++){k=childKeys[i];if(node[k]&&typeof node[k]==='object')visit(node[k],(depth||0)+1);}
      if(!body){
        childKeys=['data','items','list','comments','rows','result','records'];
        for(i=0;i<childKeys.length;i++){k=childKeys[i];if(node[k]&&typeof node[k]==='object')visit(node[k],depth||0);}
      }
    }
    visit(root,0);
    return out;
  };

  var oldComments4=C.comments;
  C.comments=function(url){
    var api=C.commentApi(url),raw='',a=[],meta={total:0},r;
    if(api){
      raw=C.rawFetch(api,{timeout:12000,ref:url,accept:'application/json,text/plain,*/*'});
      if(raw){a=C.parseCommentJson(raw);meta=C.commentMeta(raw);}
      if(a.length)return{ok:true,url:api,comments:a,source:'json',rawLength:raw.length,total:meta.total||a.length};
    }
    r=oldComments4(url);
    if(r&&r.comments)return{ok:r.ok,url:r.url,comments:r.comments,source:r.source,rawLength:r.rawLength||0,total:r.total||r.comments.length};
    return{ok:false,url:url,comments:[],source:'none',rawLength:raw.length,total:0};
  };
})();


/* module: runtimePatch4 (apps/video/51chigua/releases/0.1.0-test.4/runtime_patch.js) */
/* 51吃瓜 Runtime Patch 0.1.0-test.4 */
(function(){
  if(typeof Cg51RemoteRuntime==='undefined') throw new Error('Cg51RemoteRuntime missing');
  var R=Cg51RemoteRuntime,C=Cg51Core;
  R.version='0.1.0-test.4';R.build=10104;
  var AS='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/51chigua/assets/';
  function add(d,x){d.push(x);}
  function pageTitle(t){try{setPageTitle(t);}catch(e){}}
  function esc(s){return String(s===undefined||s===null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function richSection(d,t,desc){add(d,{title:'‘‘’’<strong>'+esc(t)+'</strong>'+(desc?'<small><font color=#8A8A8A>　'+esc(desc)+'</font></small>':''),col_type:'rich_text',url:'hiker://empty',extra:{lineVisible:false}});}
  function divider(d){add(d,{col_type:'line'});}
  function postCard(p){return{title:p.title||'51吃瓜',desc:p.desc||'',pic_url:p.img||'',url:C.page('cg51Detail',{post_url:p.url}),col_type:'movie_2',extra:{id:'cg51_post_'+C.hash(p.url),lineVisible:false}};}
  function renderPosts(d,a,limit){var i,n=limit||a.length;for(i=0;i<a.length&&i<n;i++)add(d,postCard(a[i]));}
  function icon(d,title,pic,url){add(d,{title:title,pic_url:AS+pic,col_type:'icon_4',url:url,extra:{lineVisible:false}});}
  function catFeed(c){return C.page('cg51Feed',{cat_url:c.url||C.categoryUrl(c.slug),cat_name:c.name});}
  function commentAvatar(c,ref){var u=C.s(c&&c.img);if(!u)return AS+'comment.svg';return /^https?:\/\//i.test(u)?u:C.abs(u,ref||C.base());}
  function searchUrlExpr(){return"(function(){var q=String(input||'').trim();if(!q)return 'toast://请输入关键词';return 'hiker://page/cg51Search?rule=51吃瓜&simple=true&q='+encodeURIComponent(q);})()";}

  R.home=function(){
    var page=C.pageNo(),d=[],r,cats,i;
    if(page===1){
      pageTitle('51吃瓜');
      add(d,{title:'51吃瓜',desc:'吃瓜爆料 · 图文视频 · 自动切换可用域名',pic_url:'https://51cg1.com/favicon.ico',url:C.page('cg51Settings'),col_type:'movie_1_left_pic',extra:{lineVisible:false}});
      icon(d,'搜索','search.svg',C.page('cg51Search'));
      icon(d,'分类','categories.svg',C.page('cg51Hub'));
      icon(d,'收藏','favorite.svg',C.page('cg51Favorites'));
      icon(d,'历史','history.svg',C.page('cg51History'));
      cats=[
        {name:'今日吃瓜',slug:'wpcz'},{name:'学生校园',slug:'xsxy'},{name:'网红黑料',slug:'whhl'},
        {name:'热门大瓜',slug:'rdsj'},{name:'吃瓜榜单',slug:'mrdg'},{name:'必看大瓜',slug:'bkdg'},{name:'51剧场',slug:'51djc'}
      ];
      for(i=0;i<cats.length;i++)add(d,{title:cats[i].name,col_type:'scroll_button',url:catFeed(cats[i])});
      richSection(d,'最新内容','官网文章流 · 加密封面已解密');
    }
    r=C.home(page);renderPosts(d,r.posts);
    if(!r.posts.length&&page===1){richSection(d,'暂未解析到内容','可能是当前域名不可达或页面结构变化');add(d,{title:'打开当前官网',col_type:'text_center_1',url:C.base()+'/'});}
    setResult(d);
  };

  R.searchPage=function(){
    var q=C.param('q',''),p=C.pageNo(),d=[],r;
    pageTitle(q?('搜索 · '+q):'搜索');
    if(p===1){
      add(d,{title:'站内搜索',desc:q?('当前关键词：'+q):'搜索标题、人物、事件和标签',pic_url:AS+'search.svg',url:'hiker://empty',col_type:'movie_1_left_pic',extra:{lineVisible:false}});
      add(d,{title:'输入关键词',desc:q||'例如：网红、校园、短剧',col_type:'input',url:searchUrlExpr(),extra:{defaultValue:q,lineVisible:false}});
      if(q){
        add(d,{title:'清空搜索',col_type:'scroll_button',url:C.page('cg51Search')});
        add(d,{title:'全部分类',col_type:'scroll_button',url:C.page('cg51Hub')});
        richSection(d,'搜索结果','“'+q+'”');
      }else{
        richSection(d,'搜索提示','输入关键词后直接在本页展示官网结果');
        add(d,{title:'今日吃瓜',col_type:'scroll_button',url:catFeed({name:'今日吃瓜',slug:'wpcz'})});
        add(d,{title:'网红黑料',col_type:'scroll_button',url:catFeed({name:'网红黑料',slug:'whhl'})});
        add(d,{title:'学生校园',col_type:'scroll_button',url:catFeed({name:'学生校园',slug:'xsxy'})});
        add(d,{title:'51剧场',col_type:'scroll_button',url:catFeed({name:'51剧场',slug:'51djc'})});
      }
    }
    if(!q){setResult(d);return;}
    r=C.search(q,p);renderPosts(d,r.posts);
    if(!r.posts.length&&p===1){richSection(d,'没有匹配结果','换一个关键词试试');add(d,{title:'打开原站搜索',col_type:'text_center_1',url:r.url,extra:{lineVisible:false}});}
    setResult(d);
  };

  R.comments=function(){
    var u=C.param('post_url',''),n=C.param('post_title','评论'),d=[],r,i,c,total,replyLabel,meta;
    pageTitle('评论 · '+n);
    if(!u){richSection(d,'缺少文章地址','请重新进入');setResult(d);return;}
    r=C.comments(u);total=r.total||r.comments.length;
    add(d,{title:'评论',desc:r.comments.length?('已加载 '+r.comments.length+(total>r.comments.length?(' / '+total):'')+' 条 · 源站实时评论'):'暂无可显示评论',pic_url:AS+'comment.svg',url:u,col_type:'movie_1_left_pic',extra:{lineVisible:false}});
    if(r.comments.length)richSection(d,'全部评论',total?('共 '+total+' 条'):'按源站顺序展示');
    for(i=0;i<r.comments.length;i++){
      c=r.comments[i];
      replyLabel=c.depth>0?'↳ 回复':'评论';
      meta=[replyLabel,c.time||'',c.likes?('♡ '+c.likes):''].filter(function(v){return!!v;}).join(' · ');
      add(d,{title:c.author||'瓜友',desc:meta,pic_url:commentAvatar(c,u),col_type:'avatar',url:'hiker://empty',extra:{lineVisible:false}});
      add(d,{title:(c.depth>0?'　↳ ':'')+esc(c.content||''),col_type:'rich_text',url:'hiker://empty',extra:{lineVisible:false}});
      if(i<r.comments.length-1)divider(d);
    }
    if(!r.comments.length){
      richSection(d,'暂未读取到评论','当前文章评论接口没有返回可识别内容');
      add(d,{title:'在原站查看评论',col_type:'text_center_1',url:u,extra:{lineVisible:false}});
    }
    setResult(d);
  };

  R.module=function(){return R;};
})();


/* module: runtimePatch5 (apps/video/51chigua/releases/0.1.0-test.5/runtime_patch.js) */
/* 51吃瓜 Runtime Patch 0.1.0-test.5 */
(function(){
  if(typeof Cg51RemoteRuntime==='undefined') throw new Error('Cg51RemoteRuntime missing');
  var R=Cg51RemoteRuntime,C=Cg51Core;
  R.version='0.1.0-test.5';R.build=10105;
  var AS='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/51chigua/assets/';
  var OFFICIAL_AVATAR='https://51cg1.com/favicon.ico';
  function add(d,x){d.push(x);}
  function esc(s){return String(s===undefined||s===null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function richSection(d,t,desc){add(d,{title:'‘‘’’<strong>'+esc(t)+'</strong>'+(desc?'<small><font color=#8A8A8A>　'+esc(desc)+'</font></small>':''),col_type:'rich_text',url:'hiker://empty',extra:{lineVisible:false}});}
  function divider(d){add(d,{col_type:'line'});}

  R.comments=function(){
    var u=C.param('post_url',''),n=C.param('post_title','评论'),d=[],r,i,c,total,replyLabel,meta;
    try{setPageTitle('评论 · '+n);}catch(e){}
    if(!u){richSection(d,'缺少文章地址','请重新进入');setResult(d);return;}
    r=C.comments(u);total=r.total||r.comments.length;
    add(d,{title:'评论',desc:r.comments.length?('已加载 '+r.comments.length+(total>r.comments.length?(' / '+total):'')+' 条 · 源站实时评论'):'暂无可显示评论',pic_url:OFFICIAL_AVATAR,url:u,col_type:'movie_1_left_pic',extra:{lineVisible:false}});
    if(r.comments.length)richSection(d,'全部评论',total?('共 '+total+' 条'):'按源站顺序展示');
    for(i=0;i<r.comments.length;i++){
      c=r.comments[i];
      replyLabel=c.depth>0?'↳ 回复':'评论';
      meta=[replyLabel,c.time||'',c.likes?('♡ '+c.likes):''].filter(function(v){return!!v;}).join(' · ');
      add(d,{title:c.author||'瓜友',desc:meta,pic_url:OFFICIAL_AVATAR,col_type:'avatar',url:'hiker://empty',extra:{lineVisible:false}});
      add(d,{title:(c.depth>0?'　↳ ':'')+esc(c.content||''),col_type:'rich_text',url:'hiker://empty',extra:{lineVisible:false}});
      if(i<r.comments.length-1)divider(d);
    }
    if(!r.comments.length){
      richSection(d,'暂未读取到评论','当前文章评论接口没有返回可识别内容');
      add(d,{title:'在原站查看评论',col_type:'text_center_1',url:u,extra:{lineVisible:false}});
    }
    setResult(d);
  };

  R.module=function(){return R;};
})();


/* module: stablePatch (apps/video/51chigua/releases/0.1.0/stable_patch.js) */
/* 51吃瓜 0.1.0 Stable - promoted from Test5 */
(function(){
  if(typeof Cg51Core!=='object'||typeof Cg51RemoteRuntime!=='object')throw new Error('51chigua stable base runtime missing');
  var C=Cg51Core,R=Cg51RemoteRuntime;
  C.version='0.1.0';C.build=10106;C.channel='stable';
  C.bootstrap='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/51chigua/bootstrap_stable_v1_b10106.js?v=10106';
  R.version='0.1.0';R.build=10106;R.channel='stable';
  R.module=function(){return R;};
})();


if(typeof Cg51RemoteRuntime==="undefined")throw new Error("本地模块未导出: Cg51RemoteRuntime");return (typeof Cg51RemoteRuntime.module==="function")?Cg51RemoteRuntime.module():Cg51RemoteRuntime;

})()
