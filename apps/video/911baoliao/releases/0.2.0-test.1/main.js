/* Tiankong 911爆料 Local-First Test 0.2.0-test.1 (Build 10202) — 100% local, zero GitHub runtime dependency. */

(function(){

/* module: apps/video/911baoliao/releases/0.1.0-test.1/core.js */
/* 911爆料 Remote Core 0.1.0-test.1 */
var Bl911Core=(function(){
  var C={};
  C.version='0.1.0-test.1';
  C.build=10101;
  C.defaultBase='https://begin.mrbyudbq.com';
  C.bootstrap='';
  C.ua='Mozilla/5.0 (Linux; Android 16) AppleWebKit/537.36 Chrome/139.0 Mobile Safari/537.36';
  C.baseKey='bl911_base_v1';
  C.favoriteKey='bl911_favorites_v1';
  C.historyKey='bl911_history_v1';
  C.diagKey='bl911_diag_v1';
  C.maxHistory=80;
  C.maxFavorites=120;
  C.schema='1';
  C.brand='#E53935';

  C.s=function(v){return v===undefined||v===null?'':String(v);};
  C.trim=function(v){return C.s(v).replace(/^\s+|\s+$/g,'');};
  C.clean=function(v){var s=C.trim(v);return s==='null'||s==='undefined'?'':s;};
  C.decode=function(v){return C.s(v).replace(/\\u0026/ig,'&').replace(/\\\//g,'/').replace(/&amp;/ig,'&').replace(/&#38;/ig,'&').replace(/&quot;/ig,'"').replace(/&#39;|&apos;|&#x27;/ig,"'").replace(/&nbsp;/ig,' ').replace(/&lt;/ig,'<').replace(/&gt;/ig,'>');};
  C.strip=function(v){return C.trim(C.decode(C.s(v).replace(/<br\s*\/?\s*>/ig,'\n').replace(/<script\b[\s\S]*?<\/script>/ig,' ').replace(/<style\b[\s\S]*?<\/style>/ig,' ').replace(/<[^>]+>/g,' ')).replace(/[\t\r ]+/g,' ').replace(/\n\s+/g,'\n'));};
  C.hash=function(s){s=C.s(s);var h=0,i;for(i=0;i<s.length;i++)h=((h<<5)-h+s.charCodeAt(i))|0;return Math.abs(h);};
  C.q=function(v){return encodeURIComponent(C.s(v));};
  C.origin=function(u){var m=C.s(u).match(/^(https?:\/\/[^\/]+)/i);return m?m[1]:'';};
  C.pathOf=function(u){var m=C.s(u).match(/^https?:\/\/[^\/]+(\/[^?#]*)?(\?[^#]*)?/i);return m?(m[1]||'/')+(m[2]||''):C.s(u);};
  C.abs=function(u,base){u=C.decode(C.trim(u));base=base||C.base();if(!u||/^data:|^javascript:|^#/.test(u))return'';if(/^https?:\/\//i.test(u))return u;if(/^\/\//.test(u))return'https:'+u;var o=C.origin(base)||C.base();if(u.charAt(0)==='/')return o+u;if(u.charAt(0)==='?')return C.s(base).replace(/[?#].*$/,'')+u;return C.s(base).replace(/[?#].*$/,'').replace(/[^\/]*$/,'')+u;};
  C.canonical=function(u,ref){return C.abs(u,ref||C.base());};
  C.ruleTitle=function(){try{return MY_RULE&&MY_RULE.title?MY_RULE.title:'911爆料';}catch(e){return'911爆料';}};
  C.param=function(name,def){var u='';try{u=C.s(MY_URL);}catch(e){}var re=new RegExp('[?&]'+name+'=([^&#]*)'),m=u.match(re);if(!m)return def===undefined?'':def;try{return decodeURIComponent(m[1]);}catch(e2){return m[1];}};
  C.pageNo=function(){var p=1;try{p=parseInt(MY_PAGE||1,10)||1;}catch(e){p=parseInt(C.param('page','1'),10)||1;}return p<1?1:p;};
  C.page=function(path,params){var a=['rule='+encodeURIComponent(C.ruleTitle()),'simple=true'],k;params=params||{};for(k in params)if(params.hasOwnProperty(k)&&params[k]!==undefined&&params[k]!==null&&C.s(params[k])!=='')a.push(encodeURIComponent(k)+'='+encodeURIComponent(C.s(params[k])));return'hiker://page/'+path+'?'+a.join('&');};
  C.headers=function(ref,accept){return{'User-Agent':C.ua,'Referer':ref||C.base()+'/','Accept':accept||'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8','Accept-Language':'zh-CN,zh;q=0.9,en;q=0.6'};};
  C.image=function(u,ref){u=C.abs(u,ref||C.base());if(!u)return'';return u+'@headers='+JSON.stringify({'User-Agent':C.ua,'Referer':ref||C.base()+'/'});};
  C.video=function(u,ref){u=C.clean(u);if(!u)return'';return u+';{Referer@'+(ref||C.base()+'/')+'&&User-Agent@'+C.ua+'}#isVideo=true#';};
  C.attr=function(tag,name){var m=C.s(tag).match(new RegExp('(?:^|\\s)'+name+'\\s*=\\s*["\\\']([^"\\\']*)["\\\']','i'));return m?C.decode(m[1]):'';};
  C.meta=function(html,key){var k=C.s(key).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),m=C.s(html).match(new RegExp('<meta[^>]+(?:property|name)=["\\\']'+k+'["\\\'][^>]+content=["\\\']([^"\\\']+)["\\\']','i'));if(!m)m=C.s(html).match(new RegExp('<meta[^>]+content=["\\\']([^"\\\']+)["\\\'][^>]+(?:property|name)=["\\\']'+k+'["\\\']','i'));return m?C.decode(m[1]):'';};
  C.context=function(html,index,before,after){html=C.s(html);return html.substring(Math.max(0,index-(before||900)),Math.min(html.length,index+(after||2100)));};
  C.unique=function(arr,keyFn){var out=[],seen={},i,k;for(i=0;i<(arr||[]).length;i++){k=keyFn?keyFn(arr[i]):C.s(arr[i]);if(!k||seen[k])continue;seen[k]=1;out.push(arr[i]);}return out;};
  C.readList=function(key){var raw=getItem(key,'[]'),a=[];try{a=JSON.parse(raw);}catch(e){a=[];}return Object.prototype.toString.call(a)==='[object Array]'?a:[];};
  C.writeList=function(key,a){try{setItem(key,JSON.stringify(a||[]));}catch(e){}return a||[];};
  C.diag=function(stage,route,url,error,extra){var x={time:new Date().getTime(),stage:C.clean(stage),route:C.clean(route),url:C.clean(url),error:C.clean(error),base:C.base(),version:C.version,build:C.build,extra:extra||{}};try{setItem(C.diagKey,JSON.stringify(x));}catch(e){}return x;};
  C.lastDiag=function(){try{return JSON.parse(getItem(C.diagKey,'{}'))||{};}catch(e){return{};}};

  C.restrictedText=function(v){var s=C.strip(v).toLowerCase();if(!s)return false;var patterns=[/未成年|未滿18|未满18|幼女|幼童|小学生|小學生|初中生|國中生|国中生|高中生|萝莉|蘿莉|兒童色情|儿童色情|童顏|童颜/,/偷拍|迷奸|迷姦|強姦|强奸|私密(?:照|视频|影片|影像).*?(?:泄露|外流|流出)|(?:泄露|外流|流出).*?私密|報復性色情|报复性色情|裸照(?:泄露|外流)|開盒|开盒/];for(var i=0;i<patterns.length;i++)if(patterns[i].test(s))return true;return false;};
  C.safeItem=function(x){return x&&!C.restrictedText([x.title||'',x.category||'',x.desc||''].join(' '));};
  C.safeList=function(a){var out=[],i;for(i=0;i<(a||[]).length;i++)if(C.safeItem(a[i]))out.push(a[i]);return out;};

  C.base=function(){var b=C.trim(getItem(C.baseKey,C.defaultBase));if(!/^https?:\/\//i.test(b))b=C.defaultBase;return b.replace(/\/+$/,'');};
  C.setBase=function(b){b=C.trim(b).replace(/\/+$/,'');if(/^https?:\/\//i.test(b)&&!/^https?:\/\/(?:127\.|10\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.)/i.test(b))setItem(C.baseKey,b);return b;};
  C.seedBases=function(){return C.unique([C.base(),C.defaultBase]);};
  C.isValidSiteHtml=function(body){var s=C.s(body),l=s.toLowerCase();if(s.length<500)return false;if(l.indexOf('just a moment')>=0||l.indexOf('cf-chl-')>=0||l.indexOf('captcha')>=0&&s.length<7000)return false;if(/911\s*(?:爆料|bl|曝光)/i.test(s))return true;if(/<article\b/i.test(s)&&/<(?:video|source|img)\b/i.test(s))return true;if(/(?:category|article|post|video)[\/-][a-z0-9_-]+/i.test(s)&&/<a\b/i.test(s))return true;return false;};
  C.rawFetch=function(url,opt){opt=opt||{};try{return C.s(fetch(url,{timeout:opt.timeout||9000,headers:C.headers(opt.ref||url,opt.accept),redirect:true}));}catch(e){C.diag('request','fetch',url,C.s(e));return'';}};
  C.probe=function(b){var h=C.rawFetch(b+'/',{timeout:5500,ref:b+'/'});if(C.isValidSiteHtml(h)){C.setBase(C.origin(b)||b);return{ok:true,base:C.origin(b)||b,html:h};}return{ok:false,base:b,html:h};};
  C.extractCandidateBases=function(html){var s=C.decode(html),re=/https?:\/\/[a-z0-9.-]+/ig,m,out=[];while((m=re.exec(s))&&out.length<20){var o=C.origin(m[0]);if(o&&!/google|facebook|twitter|telegram|t\.me|youtube|github|cloudflare|doubleclick|googlesyndication/i.test(o))out.push(o);}return C.unique(out);};
  C.discoverBase=function(force){var seeds=C.seedBases(),i,p,cands,j,q;if(!force){p=C.probe(C.base());if(p.ok)return p;}for(i=0;i<seeds.length;i++){p=C.probe(seeds[i]);if(!p.ok)continue;cands=C.extractCandidateBases(p.html);for(j=0;j<cands.length&&j<8;j++){if(cands[j]===p.base)continue;q=C.probe(cands[j]);if(q.ok)return q;}return p;}return{ok:false,base:C.base(),html:''};};
  C.request=function(pathOrUrl,opt){opt=opt||{};var b=C.base(),u=/^https?:\/\//i.test(pathOrUrl)?C.abs(pathOrUrl,b):b+(pathOrUrl.charAt(0)==='/'?pathOrUrl:'/'+pathOrUrl),h=C.rawFetch(u,{timeout:opt.timeout||10000,ref:opt.ref||u,accept:opt.accept});if(C.isValidSiteHtml(h)||opt.allowAny&&h.length>40){C.setBase(C.origin(u)||b);C.diag('ok',opt.route||'html',u,'',{len:h.length});return{ok:true,url:u,html:h,base:C.base()};}if(opt.noRetry){C.diag('request',opt.route||'html',u,'invalid html',{len:h.length});return{ok:false,url:u,html:h,base:b};}var d=C.discoverBase(true);if(d.ok){var u2=d.base+C.pathOf(u),h2=C.rawFetch(u2,{timeout:opt.timeout||10000,ref:opt.ref||u2,accept:opt.accept});if(C.isValidSiteHtml(h2)||opt.allowAny&&h2.length>40){C.diag('ok',(opt.route||'html')+'-failover',u2,'',{len:h2.length});return{ok:true,url:u2,html:h2,base:d.base};}}C.diag('request','domain-failover',u,'site html invalid',{len:h.length});return{ok:false,url:u,html:h,base:C.base()};};

  C.firstImage=function(raw,base){var re=/<img\b([^>]*)>/ig,m,u='';while((m=re.exec(C.s(raw)))){u=C.attr(m[1],'data-original')||C.attr(m[1],'data-src')||C.attr(m[1],'data-lazy-src')||C.attr(m[1],'data-echo')||C.attr(m[1],'src');u=C.abs(u,base);if(u&&!/logo|avatar|favicon|icon[-_.]|emoji|loading|placeholder/i.test(u))return u;}return'';};
  C.dateFrom=function(raw){var s=C.strip(raw),m=s.match(/20\d{2}[年\-\/.]\d{1,2}[月\-\/.]\d{1,2}(?:日)?(?:\s+\d{1,2}:\d{2})?/);if(!m)m=s.match(/\d{1,2}[月\-\/.]\d{1,2}(?:日)?\s+\d{1,2}:\d{2}/);return m?m[0]:'';};
  C.urlLooksContent=function(u){var p=C.pathOf(u).toLowerCase();if(!p||p==='/'||/[?&](?:s|q|keyword)=/.test(p))return false;if(/\/(?:category|categories|cate|tag|search|login|register|about|contact|submit|upload|download)(?:\/|\?|$)/i.test(p))return false;if(/\/(?:archives|archive|article|articles|post|posts|detail|video|videos|news|content)\//i.test(p))return true;if(/\/(?:p|v)\/\d+/i.test(p)||/\/\d{4,}(?:\/|\.html|$)/.test(p)||/\.html?(?:\?|$)/i.test(p))return true;return false;};
  C.categoryFrom=function(raw){var m=C.s(raw).match(/<a\b[^>]*href=["'][^"']*\/(?:category|categories|cate|class|type|channel)\/[^"']+["'][^>]*>([\s\S]*?)<\/a>/i);return m?C.strip(m[1]):'';};
  C.parsePosts=function(html,base){var s=C.s(html),re=/<a\b([^>]*)href\s*=\s*["']([^"']+)["']([^>]*)>([\s\S]*?)<\/a>/ig,m,out=[],seen={},ctx,title,img,date,cat,u,inner,tm;while((m=re.exec(s))&&out.length<80){u=C.abs(m[2],base);if(!u||seen[u]||!C.urlLooksContent(u))continue;inner=m[4];ctx=C.context(s,m.index,1100,2300);title=C.clean(C.attr(m[1]+' '+m[3],'title')||C.attr(m[1]+' '+m[3],'aria-label')||C.strip(inner));if(!title||title.length<3||title.length>220){tm=ctx.match(/<(?:h1|h2|h3|h4)[^>]*>[\s\S]{0,420}?<a\b[^>]*href=["'][^"']+["'][^>]*>([\s\S]*?)<\/a>[\s\S]{0,160}?<\/(?:h1|h2|h3|h4)>/i);if(tm)title=C.strip(tm[1]);}if(!title||title.length<3){tm=ctx.match(/(?:title|alt)\s*=\s*["']([^"']{3,220})["']/i);if(tm)title=C.clean(tm[1]);}if(!title||/^(?:首页|返回|更多|阅读全文|详情|播放|上一页|下一页)$/i.test(title))continue;img=C.firstImage(inner,u)||C.firstImage(ctx,u);if(!img&&title.length<8)continue;date=C.dateFrom(ctx);cat=C.categoryFrom(ctx);var x={url:u,title:title,img:C.image(img,u),rawImg:img,date:date,category:cat,desc:[cat,date].filter(function(v){return!!v;}).join(' · ')};if(!C.safeItem(x))continue;seen[u]=1;out.push(x);}return C.unique(out,function(x){return C.pathOf(x.url).replace(/[?#].*$/,'');});};
  C.extractNavLinks=function(html,base){var s=C.s(html),blocks=[],bm,re,m,out=[],seen={},u,n,p;re=/<(?:nav|header)\b[\s\S]*?<\/(?:nav|header)>/ig;while((bm=re.exec(s))&&blocks.length<6)blocks.push(bm[0]);if(!blocks.length)blocks=[s.substring(0,Math.min(s.length,45000))];for(var b=0;b<blocks.length;b++){re=/<a\b([^>]*)href\s*=\s*["']([^"']+)["']([^>]*)>([\s\S]*?)<\/a>/ig;while((m=re.exec(blocks[b]))&&out.length<60){u=C.abs(m[2],base);n=C.strip(m[4]);p=C.pathOf(u);if(!u||!n||n.length<2||n.length>24||seen[p])continue;if(!/\/(?:category|categories|cate|class|type|channel)\//i.test(p)&&!/cat(?:egory)?[_-]?id=/i.test(p))continue;var x={name:n,url:u};if(C.restrictedText(n))continue;seen[p]=1;out.push(x);}}return out;};
  C.categories=function(){var r=C.request('/',{route:'categories'}),a=r.ok?C.extractNavLinks(r.html,r.url):[];C.diag(r.ok?'ok':'parse','categories',r.url,r.ok?'':'home unavailable',{count:a.length});return a;};

  C.homePaths=function(page){page=parseInt(page,10)||1;return page<=1?['/']:['/page/'+page+'/','/?page='+page,'/?paged='+page];};
  C.categoryPaths=function(categoryUrl,page){var p=C.pathOf(categoryUrl),a=[],q=parseInt(page,10)||1;if(q<=1)return[p];if(p.indexOf('?')>=0){a.push(p+'&page='+q);a.push(p+'&paged='+q);}else{var clean=p.replace(/\/+$/,'');a.push(clean+'/page/'+q+'/');a.push(clean+'?page='+q);a.push(clean+'?paged='+q);}return a;};
  C.searchPaths=function(q,page){page=parseInt(page,10)||1;var e=C.q(q),a=[];if(page<=1){a.push('/?s='+e);a.push('/search/'+e+'/');a.push('/search?q='+e);a.push('/?q='+e);}else{a.push('/page/'+page+'/?s='+e);a.push('/?s='+e+'&paged='+page);a.push('/search/'+e+'/page/'+page+'/');a.push('/search?q='+e+'&page='+page);}return a;};
  C.tryList=function(paths,route){var last={ok:false,url:C.base(),html:'',posts:[]},i,r,p;for(i=0;i<paths.length;i++){r=C.request(paths[i],{route:route,noRetry:i<paths.length-1});p=r.ok?C.parsePosts(r.html,r.url):[];last={ok:r.ok,url:r.url,html:r.html,posts:p};if(p.length)return last;}return last;};
  C.home=function(page){return C.tryList(C.homePaths(page),'home');};
  C.category=function(categoryUrl,page){return C.tryList(C.categoryPaths(categoryUrl,page),'category');};
  C.search=function(q,page){return C.tryList(C.searchPaths(q,page),'search');};

  C.articleBlock=function(html){var s=C.s(html),m=s.match(/<article\b[\s\S]*?<\/article>/i);if(m)return m[0];m=s.match(/<div\b[^>]*class=["'][^"']*(?:entry-content|post-content|article-content|single-content|detail-content|content-main)[^"']*["'][^>]*>([\s\S]*?)(?:<div\b[^>]*class=["'][^"']*(?:post-navigation|comments|related|recommend)|<\/article>)/i);return m?m[1]:s;};
  C.extractImages=function(raw,base){var s=C.s(raw),re=/<img\b([^>]*)>/ig,m,out=[],seen={},u;while((m=re.exec(s))&&out.length<80){u=C.attr(m[1],'data-original')||C.attr(m[1],'data-src')||C.attr(m[1],'data-lazy-src')||C.attr(m[1],'data-echo')||C.attr(m[1],'src');u=C.abs(u,base);if(!u||seen[u]||/logo|avatar|favicon|icon[-_.]|emoji|loading|placeholder|qrcode|qr-code/i.test(u))continue;if(/^data:/i.test(u))continue;seen[u]=1;out.push(u);}return out;};
  C.extractParagraphs=function(raw){var s=C.s(raw),re=/<(?:p|h2|h3|h4|blockquote|figcaption)\b[^>]*>([\s\S]*?)<\/(?:p|h2|h3|h4|blockquote|figcaption)>/ig,m,out=[],seen={},t;while((m=re.exec(s))&&out.length<80){t=C.strip(m[1]);if(!t||t.length<2||t.length>1800||/^https?:\/\//i.test(t)||/下载APP|备用网址|广告合作|商务合作|官方.*群|投稿|上传/i.test(t))continue;if(C.restrictedText(t)||seen[t])continue;seen[t]=1;out.push(t);}return out;};
  C.extractMedia=function(html,base){var s=C.decode(html),out=[],seen={},i,re,m,u;var patterns=[/<(?:source|video)\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/ig,/["'](?:file|src|url|video_url|videoUrl|play_url|playUrl|hls|m3u8)["']\s*[:=]\s*["']([^"']*(?:\.m3u8|\.mp4)(?:\?[^"']*)?)["']/ig,/data-(?:url|video|src|play)\s*=\s*["']([^"']*(?:\.m3u8|\.mp4)(?:\?[^"']*)?)["']/ig,/(https?:\\?\/\\?\/[^\s"'<>]+?(?:\.m3u8|\.mp4)(?:\?[^\s"'<>]*)?)/ig];for(i=0;i<patterns.length;i++){re=patterns[i];while((m=re.exec(s))&&out.length<12){u=C.decode(m[1]||m[0]).replace(/\\\//g,'/');u=C.abs(u,base);if(!u||seen[u]||/\.jpg|\.jpeg|\.png|\.gif|\.webp|logo|avatar/i.test(u))continue;seen[u]=1;out.push({url:u,ref:base,route:'direct'});}}var cfg=/data-config\s*=\s*["']([^"']+)["']/ig;while((m=cfg.exec(s))&&out.length<12){var decoded=C.decode(m[1]);try{decoded=decodeURIComponent(decoded);}catch(e){}var mm=decoded.match(/https?:\\?\/\\?\/[^\s"']+?(?:\.m3u8|\.mp4)(?:\?[^\s"']*)?/ig)||[];for(i=0;i<mm.length&&out.length<12;i++){u=C.decode(mm[i]).replace(/\\\//g,'/');if(!seen[u]){seen[u]=1;out.push({url:u,ref:base,route:'config'});}}}return out;};
  C.extractIframes=function(html,base){var re=/<iframe\b([^>]*)>/ig,m,out=[],seen={},u;while((m=re.exec(C.s(html)))&&out.length<5){u=C.attr(m[1],'src')||C.attr(m[1],'data-src');u=C.abs(u,base);if(!u||seen[u])continue;seen[u]=1;out.push(u);}return out;};
  C.extractCategories=function(h,base){var a=C.extractNavLinks(h,base),re=/<a\b[^>]*href\s*=\s*["']([^"']*\/(?:category|categories|cate|class|type|channel)\/[^"']+)["'][^>]*>([\s\S]*?)<\/a>/ig,m;while((m=re.exec(C.s(h)))&&a.length<30){var n=C.strip(m[2]);if(n&&!C.restrictedText(n))a.push({name:n,url:C.abs(m[1],base)});}return C.unique(a,function(x){return C.pathOf(x.url);});};
  C.detail=function(url){var r=C.request(url,{route:'detail',timeout:12000}),h=r.html||'',block=C.articleBlock(h),title=C.meta(h,'og:title'),m,x;if(!title){m=h.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);title=m?C.strip(m[1]):'';}title=C.clean(title)||'911爆料';if(C.restrictedText(title))return{ok:false,blocked:true,url:r.url,title:title,cover:'',date:'',categories:[],images:[],paragraphs:[],media:[],iframes:[],related:[]};var cover=C.meta(h,'og:image')||C.firstImage(block,r.url),date=C.dateFrom(h),cats=C.extractCategories(h,r.url),imgs=C.extractImages(block,r.url),paras=C.extractParagraphs(block),media=C.extractMedia(h,r.url),ifr=C.extractIframes(h,r.url),related=C.parsePosts(h,r.url),i;related=related.filter(function(v){return C.pathOf(v.url)!==C.pathOf(r.url);});for(i=0;i<ifr.length&&media.length<10;i++){var ih=C.rawFetch(ifr[i],{timeout:7000,ref:r.url}),im=C.extractMedia(ih,ifr[i]),j;for(j=0;j<im.length;j++){im[j].route='iframe';media.push(im[j]);}}media=C.unique(media,function(v){return v.url;});x={ok:r.ok,url:r.url,title:title,cover:cover,date:date,categories:cats,images:imgs,paragraphs:paras,media:media,iframes:ifr,related:C.safeList(related).slice(0,16)};C.diag(r.ok?'ok':'parse','detail',r.url,r.ok?'':'detail invalid',{images:imgs.length,media:media.length,paragraphs:paras.length,categories:cats.length});return x;};
  C.resolvePlay=function(url){var x=C.detail(url),m=x.media||[],names=[],urls=[],headers=[],i;if(x.blocked){C.diag('blocked','content-filter',url,'restricted item');return'toast://该条目未在本程序中开放';}if(m.length===1){C.diag('play','direct-'+m[0].route,m[0].url,'');return C.video(m[0].url,m[0].ref||x.url);}if(m.length>1){for(i=0;i<m.length&&i<8;i++){urls.push(m[i].url);names.push((m[i].route==='iframe'?'内嵌':'线路')+' '+(i+1));headers.push({'Referer':m[i].ref||x.url,'User-Agent':C.ua});}C.diag('play','multi-direct',x.url,'',{count:urls.length});return JSON.stringify({urls:urls,names:names,headers:headers});}C.diag('play','video-sniff',x.url,'no structured media');return'video://'+x.url;};
  C.playMedia=function(media,ref){var m=media||[],names=[],urls=[],headers=[],i;if(m.length===1){C.diag('play','seed-'+(m[0].route||'direct'),m[0].url,'');return C.video(m[0].url,m[0].ref||ref);}if(m.length>1){for(i=0;i<m.length&&i<8;i++){urls.push(m[i].url);names.push((m[i].route==='iframe'?'内嵌':'线路')+' '+(i+1));headers.push({'Referer':m[i].ref||ref||C.base()+'/','User-Agent':C.ua});}C.diag('play','seed-multi',ref||C.base(),'',{count:urls.length});return JSON.stringify({urls:urls,names:names,headers:headers});}return'';};

  C.addHistory=function(p){if(!C.safeItem(p))return;var a=C.readList(C.historyKey),out=[p],i;for(i=0;i<a.length&&out.length<C.maxHistory;i++)if(C.pathOf(a[i].url)!==C.pathOf(p.url))out.push(a[i]);C.writeList(C.historyKey,out);};
  C.isFavorite=function(url){var a=C.readList(C.favoriteKey),i;for(i=0;i<a.length;i++)if(C.pathOf(a[i].url)===C.pathOf(url))return true;return false;};
  C.toggleFavorite=function(p){if(!C.safeItem(p))return false;var a=C.readList(C.favoriteKey),out=[],found=false,i;for(i=0;i<a.length;i++){if(C.pathOf(a[i].url)===C.pathOf(p.url)){found=true;continue;}out.push(a[i]);}if(!found)out.unshift(p);if(out.length>C.maxFavorites)out=out.slice(0,C.maxFavorites);C.writeList(C.favoriteKey,out);return!found;};
  C.clearHistory=function(){C.writeList(C.historyKey,[]);};
  C.clearFavorites=function(){C.writeList(C.favoriteKey,[]);};
  return C;
})();


/* module: apps/video/911baoliao/releases/0.1.0-test.1/runtime.js */
/* 911爆料 Remote Runtime 0.1.0-test.1 */
var Bl911RemoteRuntime=(function(){
  var R={version:'0.1.0-test.1',build:10101};
  var AS='';
  function add(d,x){d.push(x);}
  function title(t){try{setPageTitle(t);}catch(e){}}
  function line(d){add(d,{col_type:'line'});}
  function heading(d,t,desc){add(d,{title:'‘‘’’<b>'+t+'</b>',desc:desc||'',col_type:'rich_text',url:'hiker://empty',extra:{lineVisible:false}});}
  function postCard(p){return{title:p.title||'911爆料',desc:p.desc||'热点事件',pic_url:p.img||"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Crect%20width%3D%22256%22%20height%3D%22256%22%20rx%3D%2256%22%20fill%3D%22%2317191f%22%2F%3E%3Cpath%20d%3D%22M55%2070h146v116H55z%22%20fill%3D%22%23242832%22%2F%3E%3Cpath%20d%3D%22M76%2092h104v18H76zm0%2034h80v18H76zm0%2034h94v18H76z%22%20fill%3D%22%23f5f6f8%22%2F%3E%3Ccircle%20cx%3D%22193%22%20cy%3D%2264%22%20r%3D%2231%22%20fill%3D%22%23e53935%22%2F%3E%3Cpath%20d%3D%22M187%2045h12v25h-12zm0%2032h12v12h-12z%22%20fill%3D%22%23fff%22%2F%3E%3C%2Fsvg%3E",url:Bl911Core.page('bl911Detail',{post_url:p.url}),col_type:'movie_2',extra:{id:'bl911_post_'+Bl911Core.hash(p.url),lineVisible:false}};}
  function renderPosts(d,a,limit){var i,n=limit||a.length;for(i=0;i<a.length&&i<n;i++)add(d,postCard(a[i]));}
  function empty(d,t,desc){add(d,{title:t,desc:desc||'',pic_url:"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Crect%20width%3D%22256%22%20height%3D%22256%22%20rx%3D%2256%22%20fill%3D%22%2317191f%22%2F%3E%3Cpath%20d%3D%22M55%2070h146v116H55z%22%20fill%3D%22%23242832%22%2F%3E%3Cpath%20d%3D%22M76%2092h104v18H76zm0%2034h80v18H76zm0%2034h94v18H76z%22%20fill%3D%22%23f5f6f8%22%2F%3E%3Ccircle%20cx%3D%22193%22%20cy%3D%2264%22%20r%3D%2231%22%20fill%3D%22%23e53935%22%2F%3E%3Cpath%20d%3D%22M187%2045h12v25h-12zm0%2032h12v12h-12z%22%20fill%3D%22%23fff%22%2F%3E%3C%2Fsvg%3E",col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});}
  function searchInputUrl(q){return"(function(){var q=String(input||'').trim();return 'hiker://page/bl911Search?rule='+encodeURIComponent('"+Bl911Core.ruleTitle()+"')+'&simple=true&q='+encodeURIComponent(q);})()";}
  function safeSearch(q){return q&&!Bl911Core.restrictedText(q);}

  R.home=function(){var p=Bl911Core.pageNo(),d=[],r,cats=[],i;if(p===1){title('911爆料');add(d,{title:'911爆料',desc:'热点爆料 · 图文视频 · 本地收藏',pic_url:"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Crect%20width%3D%22256%22%20height%3D%22256%22%20rx%3D%2256%22%20fill%3D%22%2317191f%22%2F%3E%3Cpath%20d%3D%22M55%2070h146v116H55z%22%20fill%3D%22%23242832%22%2F%3E%3Cpath%20d%3D%22M76%2092h104v18H76zm0%2034h80v18H76zm0%2034h94v18H76z%22%20fill%3D%22%23f5f6f8%22%2F%3E%3Ccircle%20cx%3D%22193%22%20cy%3D%2264%22%20r%3D%2231%22%20fill%3D%22%23e53935%22%2F%3E%3Cpath%20d%3D%22M187%2045h12v25h-12zm0%2032h12v12h-12z%22%20fill%3D%22%23fff%22%2F%3E%3C%2Fsvg%3E",url:Bl911Core.page('bl911Settings'),col_type:'movie_1_left_pic',extra:{lineVisible:false}});add(d,{title:'🔎\n搜索',col_type:'text_4',url:Bl911Core.page('bl911Search')});add(d,{title:'🧭\n分类',col_type:'text_4',url:Bl911Core.page('bl911Hub')});add(d,{title:'⭐\n收藏',col_type:'text_4',url:Bl911Core.page('bl911Favorites')});add(d,{title:'🕘\n历史',col_type:'text_4',url:Bl911Core.page('bl911History')});}
    r=Bl911Core.home(p);if(p===1){cats=r.ok?Bl911Core.extractNavLinks(r.html,r.url):[];if(cats.length){heading(d,'快速分类','来自当前官网导航');for(i=0;i<cats.length&&i<8;i++)add(d,{title:cats[i].name,col_type:'scroll_button',url:Bl911Core.page('bl911Feed',{cat_url:cats[i].url,cat_name:cats[i].name})});}heading(d,'最新爆料',r.posts.length?'已识别 '+r.posts.length+' 条':'正在等待可识别内容');}
    renderPosts(d,r.posts);if(!r.posts.length&&p===1)empty(d,'暂未识别到内容','请进入“设置与诊断”查看当前域名、HTML 与 Parser 状态。');setResult(d);};

  R.categoryHub=function(){title('分类中心');var d=[],r=Bl911Core.request('/',{route:'hub'}),a=r.ok?Bl911Core.extractNavLinks(r.html,r.url):[],i;if(a.length){add(d,{title:'分类中心',desc:'从当前官网导航动态生成 · 不写死栏目',pic_url:"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Crect%20width%3D%22256%22%20height%3D%22256%22%20rx%3D%2256%22%20fill%3D%22%2317191f%22%2F%3E%3Cpath%20d%3D%22M55%2070h146v116H55z%22%20fill%3D%22%23242832%22%2F%3E%3Cpath%20d%3D%22M76%2092h104v18H76zm0%2034h80v18H76zm0%2034h94v18H76z%22%20fill%3D%22%23f5f6f8%22%2F%3E%3Ccircle%20cx%3D%22193%22%20cy%3D%2264%22%20r%3D%2231%22%20fill%3D%22%23e53935%22%2F%3E%3Cpath%20d%3D%22M187%2045h12v25h-12zm0%2032h12v12h-12z%22%20fill%3D%22%23fff%22%2F%3E%3C%2Fsvg%3E",col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});for(i=0;i<a.length;i++)add(d,{title:a[i].name,desc:'进入 '+a[i].name,col_type:'text_2',url:Bl911Core.page('bl911Feed',{cat_url:a[i].url,cat_name:a[i].name}),extra:{lineVisible:false}});}else empty(d,'暂未解析到分类','首版不猜测站点栏目路径；实机确认 DOM 后再锁定专用分类 Adapter。');setResult(d);};
  R.categoryFeed=function(){var u=Bl911Core.param('cat_url',Bl911Core.base()+'/'),n=Bl911Core.param('cat_name','分类'),p=Bl911Core.pageNo(),d=[],r;if(Bl911Core.restrictedText(n)){title('内容不可用');empty(d,'该分类未在本程序开放','返回分类中心选择其它栏目。');setResult(d);return;}title(n);if(p===1){add(d,{title:'‹ 分类中心',col_type:'scroll_button',url:Bl911Core.page('bl911Hub')});heading(d,n,'按官网分页加载');}r=Bl911Core.category(u,p);renderPosts(d,r.posts);if(!r.posts.length&&p===1)empty(d,'该分类暂无可识别内容','可能是页面路径或卡片结构与通用 Parser 不同。');setResult(d);};

  R.searchPage=function(){var q=Bl911Core.param('q',''),p=Bl911Core.pageNo(),d=[],r;title(q?'搜索 · '+q:'搜索');if(p===1){add(d,{title:'搜索爆料',desc:q||'输入标题、人物或事件关键词',col_type:'input',url:searchInputUrl(q),extra:{defaultValue:q}});if(!q){heading(d,'站内搜索','搜索结果仍经过本程序内容过滤；不提供评论、投稿或下载入口。');setResult(d);return;}}if(!safeSearch(q)){empty(d,'该关键词未开放搜索','请换一个普通事件或人物关键词。');setResult(d);return;}r=Bl911Core.search(q,p);renderPosts(d,r.posts);if(!r.posts.length&&p===1)empty(d,'没有匹配结果','当前站点搜索路径可能需要针对性适配，可从诊断页确认。');setResult(d);};
  R.search=function(){var q='';try{q=String(MY_KEYWORD||'');}catch(e){q=Bl911Core.param('q','');}var d=[];if(!safeSearch(q)){empty(d,'该关键词未开放搜索','');setResult(d);return;}var r=Bl911Core.search(q,Bl911Core.pageNo());renderPosts(d,r.posts);if(!r.posts.length&&Bl911Core.pageNo()===1)empty(d,'没有匹配结果','');setResult(d);};

  R.detail=function(){var u=Bl911Core.param('post_url',''),d=[],x,i,ds,media;if(!u){empty(d,'缺少文章地址','请从列表重新进入。');setResult(d);return;}x=Bl911Core.detail(u);title(x.title||'911爆料');if(x.blocked){empty(d,'该条目未在本程序开放','返回列表继续浏览其它内容。');setResult(d);return;}if(!x.ok){empty(d,'详情读取失败','当前域名、页面验证或详情 Parser 暂未通过。');setResult(d);return;}ds=[x.categories.length?x.categories[0].name:'',x.date].filter(function(v){return!!v;}).join(' · ');Bl911Core.addHistory({url:x.url,title:x.title,img:Bl911Core.image(x.cover,x.url),rawImg:x.cover,desc:ds,category:x.categories.length?x.categories[0].name:''});add(d,{title:x.title,desc:ds||'911爆料',pic_url:Bl911Core.image(x.cover,x.url)||"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Crect%20width%3D%22256%22%20height%3D%22256%22%20rx%3D%2256%22%20fill%3D%22%2317191f%22%2F%3E%3Cpath%20d%3D%22M55%2070h146v116H55z%22%20fill%3D%22%23242832%22%2F%3E%3Cpath%20d%3D%22M76%2092h104v18H76zm0%2034h80v18H76zm0%2034h94v18H76z%22%20fill%3D%22%23f5f6f8%22%2F%3E%3Ccircle%20cx%3D%22193%22%20cy%3D%2264%22%20r%3D%2231%22%20fill%3D%22%23e53935%22%2F%3E%3Cpath%20d%3D%22M187%2045h12v25h-12zm0%2032h12v12h-12z%22%20fill%3D%22%23fff%22%2F%3E%3C%2Fsvg%3E",url:'hiker://empty',col_type:'movie_1_left_pic',extra:{lineVisible:false}});
    if(x.media.length){media=JSON.stringify(x.media);add(d,{title:'▶ 立即播放',desc:x.media.length===1?'已提取结构化媒体':'已提取 '+x.media.length+' 条媒体线路',col_type:'text_center_1',url:$(media,x.url).lazyRule(function(boot,m,ref){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/911爆料/main.js"));var Bl911Core=__m.core();var a=[];try{a=JSON.parse(m)||[];}catch(e){}var r=Bl911Core.playMedia(a,ref);return r||Bl911Core.resolvePlay(ref);},Bl911Core.bootstrap,media,x.url),extra:{id:'bl911_play_'+Bl911Core.hash(x.url),lineVisible:false}});}else if(x.iframes.length){add(d,{title:'▶ 尝试播放',desc:'检测到网页播放器，点击后使用结构化解析 → 嗅探兜底',col_type:'text_center_1',url:$(x.url).lazyRule(function(boot,target){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/911爆料/main.js"));var Bl911Core=__m.core();return Bl911Core.resolvePlay(target);},Bl911Core.bootstrap,x.url),extra:{lineVisible:false}});}line(d);
    add(d,{title:Bl911Core.isFavorite(x.url)?'★ 已收藏':'☆ 收藏',col_type:'text_3',url:$(x.url,x.title,x.cover,ds,x.categories.length?x.categories[0].name:'').lazyRule(function(boot,target,tt,cv,desc,cat){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/911爆料/main.js"));var Bl911Core=__m.core();var on=Bl911Core.toggleFavorite({url:target,title:tt,rawImg:cv,img:Bl911Core.image(cv,target),desc:desc,category:cat});refreshPage(false);return'toast://'+(on?'已加入收藏':'已取消收藏');},Bl911Core.bootstrap,x.url,x.title,x.cover,ds,x.categories.length?x.categories[0].name:''),extra:{lineVisible:false}});add(d,{title:'🌐 原文',col_type:'text_3',url:x.url,extra:{lineVisible:false}});add(d,{title:'⚙ 设置',col_type:'text_3',url:Bl911Core.page('bl911Settings'),extra:{lineVisible:false}});
    if(x.paragraphs.length){heading(d,'事件正文','');for(i=0;i<x.paragraphs.length&&i<50;i++)add(d,{title:x.paragraphs[i],col_type:'rich_text',url:'hiker://empty',extra:{lineVisible:false}});}
    if(x.images.length){heading(d,'现场图片','共 '+x.images.length+' 张');for(i=0;i<x.images.length&&i<60;i++)add(d,{title:'',pic_url:Bl911Core.image(x.images[i],x.url),col_type:'pic_1_full',url:x.images[i],extra:{lineVisible:false}});}
    if(x.categories.length){heading(d,'相关分类','');for(i=0;i<x.categories.length&&i<12;i++)if(!Bl911Core.restrictedText(x.categories[i].name))add(d,{title:x.categories[i].name,col_type:'scroll_button',url:Bl911Core.page('bl911Feed',{cat_url:x.categories[i].url,cat_name:x.categories[i].name})});}
    if(x.related.length){heading(d,'继续浏览','');renderPosts(d,x.related,12);}setResult(d);};

  R.favorites=function(){title('本地收藏');var d=[],a=Bl911Core.safeList(Bl911Core.readList(Bl911Core.favoriteKey));add(d,{title:'我的收藏',desc:a.length+' 项 · 仅保存在本机',pic_url:"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Crect%20width%3D%22256%22%20height%3D%22256%22%20rx%3D%2256%22%20fill%3D%22%2317191f%22%2F%3E%3Cpath%20d%3D%22M55%2070h146v116H55z%22%20fill%3D%22%23242832%22%2F%3E%3Cpath%20d%3D%22M76%2092h104v18H76zm0%2034h80v18H76zm0%2034h94v18H76z%22%20fill%3D%22%23f5f6f8%22%2F%3E%3Ccircle%20cx%3D%22193%22%20cy%3D%2264%22%20r%3D%2231%22%20fill%3D%22%23e53935%22%2F%3E%3Cpath%20d%3D%22M187%2045h12v25h-12zm0%2032h12v12h-12z%22%20fill%3D%22%23fff%22%2F%3E%3C%2Fsvg%3E",col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});renderPosts(d,a);if(!a.length)empty(d,'还没有收藏','从详情页点击“收藏”。');setResult(d);};
  R.history=function(){title('浏览历史');var d=[],a=Bl911Core.safeList(Bl911Core.readList(Bl911Core.historyKey));add(d,{title:'最近浏览',desc:a.length+' 项 · 自动记录详情页',pic_url:"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Crect%20width%3D%22256%22%20height%3D%22256%22%20rx%3D%2256%22%20fill%3D%22%2317191f%22%2F%3E%3Cpath%20d%3D%22M55%2070h146v116H55z%22%20fill%3D%22%23242832%22%2F%3E%3Cpath%20d%3D%22M76%2092h104v18H76zm0%2034h80v18H76zm0%2034h94v18H76z%22%20fill%3D%22%23f5f6f8%22%2F%3E%3Ccircle%20cx%3D%22193%22%20cy%3D%2264%22%20r%3D%2231%22%20fill%3D%22%23e53935%22%2F%3E%3Cpath%20d%3D%22M187%2045h12v25h-12zm0%2032h12v12h-12z%22%20fill%3D%22%23fff%22%2F%3E%3C%2Fsvg%3E",col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});renderPosts(d,a);if(!a.length)empty(d,'暂无历史','进入详情页后会自动记录。');setResult(d);};

  R.settings=function(){title('设置与诊断');var d=[],b=Bl911Core.base(),probe=Bl911Core.request('/',{route:'settings-probe',noRetry:true}),posts=probe.ok?Bl911Core.parsePosts(probe.html,probe.url):[],cats=probe.ok?Bl911Core.extractNavLinks(probe.html,probe.url):[],diag=Bl911Core.lastDiag();add(d,{title:'911爆料 · Test',desc:R.version+' · Build '+R.build,pic_url:"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Crect%20width%3D%22256%22%20height%3D%22256%22%20rx%3D%2256%22%20fill%3D%22%2317191f%22%2F%3E%3Cpath%20d%3D%22M55%2070h146v116H55z%22%20fill%3D%22%23242832%22%2F%3E%3Cpath%20d%3D%22M76%2092h104v18H76zm0%2034h80v18H76zm0%2034h94v18H76z%22%20fill%3D%22%23f5f6f8%22%2F%3E%3Ccircle%20cx%3D%22193%22%20cy%3D%2264%22%20r%3D%2231%22%20fill%3D%22%23e53935%22%2F%3E%3Cpath%20d%3D%22M187%2045h12v25h-12zm0%2032h12v12h-12z%22%20fill%3D%22%23fff%22%2F%3E%3C%2Fsvg%3E",col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});heading(d,'站点状态','');add(d,{title:'当前域名',desc:b,col_type:'text_1',url:'hiker://empty'});add(d,{title:'首页探测',desc:(probe.ok?'可访问':'不可访问')+' · HTML '+(probe.html?probe.html.length:0)+' · 内容卡 '+posts.length+' · 分类 '+cats.length,col_type:'text_1',url:'hiker://empty'});add(d,{title:'重新探测站点',desc:'检查当前域名并验证可识别页面',col_type:'text_1',url:$(b).lazyRule(function(boot){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/911爆料/main.js"));var Bl911Core=__m.core();var x=Bl911Core.discoverBase(true);refreshPage(false);return'toast://'+(x.ok?'当前可用：'+x.base:'暂未找到可用域名');},Bl911Core.bootstrap)});heading(d,'功能边界','');add(d,{title:'评论 / 匿名投稿 / 下载',desc:'本程序不提供这些入口',col_type:'text_1',url:'hiker://empty'});add(d,{title:'内容过滤',desc:'已启用 · 首页、分类、搜索、详情统一执行',col_type:'text_1',url:'hiker://empty'});heading(d,'本地数据','');add(d,{title:'清空浏览历史',desc:Bl911Core.readList(Bl911Core.historyKey).length+' 项',col_type:'text_1',url:$(b).lazyRule(function(boot){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/911爆料/main.js"));var Bl911Core=__m.core();Bl911Core.clearHistory();refreshPage(false);return'toast://历史已清空';},Bl911Core.bootstrap)});add(d,{title:'清空本地收藏',desc:Bl911Core.readList(Bl911Core.favoriteKey).length+' 项',col_type:'text_1',url:$(b).lazyRule(function(boot){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/911爆料/main.js"));var Bl911Core=__m.core();Bl911Core.clearFavorites();refreshPage(false);return'toast://收藏已清空';},Bl911Core.bootstrap)});heading(d,'最近诊断','');add(d,{title:diag.stage||'暂无诊断',desc:[diag.route||'',diag.error||'',diag.extra?JSON.stringify(diag.extra):''].filter(function(v){return!!v;}).join(' · '),col_type:'long_text',url:'hiker://empty'});heading(d,'远程版本','');add(d,{title:'检查 Test 更新',desc:'只检查版本，不自动切换',col_type:'text_1',url:$(Bl911Core.bootstrap).lazyRule(function(boot){return 'toast://请在「我的规则仓库」统一检查并更新 911爆料';},Bl911Core.bootstrap)});setResult(d);};

  R.module=function(){return R;};
  return R;
})();


/* module: apps/video/911baoliao/releases/0.1.0-test.2/route_patch.js */
/* 911爆料 0.1.0-test.2 - Hiker Chinese rule-name route fix */
(function(C,R){
  var RULE_NAME=String(C.ruleTitle?C.ruleTitle():'911爆料').replace(/[?&#]/g,'');
  C.version='0.1.0-test.2';
  C.build=10102;
  C.page=function(path,params){
    var a=['rule='+RULE_NAME,'simple=true'],k;
    params=params||{};
    for(k in params)if(params.hasOwnProperty(k)&&params[k]!==undefined&&params[k]!==null&&C.s(params[k])!=='')a.push(encodeURIComponent(k)+'='+encodeURIComponent(C.s(params[k])));
    return'hiker://page/'+path+'?'+a.join('&');
  };
  function card(p){return{title:p.title||'911爆料',desc:p.desc||'热点事件',pic_url:p.img||'',url:C.page('bl911Detail',{post_url:p.url}),col_type:'movie_2',extra:{id:'bl911_post_'+C.hash(p.url),lineVisible:false}};}
  function empty(d,t,desc){d.push({title:t,desc:desc||'',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});}
  R.version='0.1.0-test.2';
  R.build=10102;
  R.routeContract='raw-rule-name-v2';
  R.searchPage=function(){
    var q=C.param('q',''),p=C.pageNo(),d=[],r,a,i,inputRule=RULE_NAME.replace(/'/g,'%27');
    try{setPageTitle(q?'搜索 · '+q:'搜索');}catch(e){}
    if(p===1){
      d.push({title:'搜索爆料',desc:q||'输入标题、人物或事件关键词',col_type:'input',url:"(function(){var q=String(input||'').trim();return 'hiker://page/bl911Search?rule="+inputRule+"&simple=true&q='+encodeURIComponent(q);})()",extra:{defaultValue:q}});
      if(!q){d.push({title:'‘‘’’<b>站内搜索</b>',desc:'输入关键词后进入独立结果页',col_type:'rich_text',url:'hiker://empty',extra:{lineVisible:false}});setResult(d);return;}
    }
    if(!q||C.restrictedText(q)){empty(d,'该关键词未开放搜索','请换一个普通事件或人物关键词。');setResult(d);return;}
    r=C.search(q,p);a=r&&r.posts?r.posts:[];
    for(i=0;i<a.length;i++)d.push(card(a[i]));
    if(!a.length&&p===1)empty(d,'没有匹配结果','当前站点搜索结构可能需要继续适配。');
    setResult(d);
  };
})(Bl911Core,Bl911RemoteRuntime.module());


/* module: apps/video/911baoliao/releases/0.1.0-test.3/transport_patch.js */
/* 911爆料 0.1.0-test.3 - CDN/multi-mirror transport hotfix */
(function(C,R){
  C.version='0.1.0-test.3';
  C.build=10103;
  C.bootstrap='';
  R.version='0.1.0-test.3';
  R.build=10103;
  R.transportContract='jsdelivr-bootstrap-multimirror-v1';
})(Bl911Core,Bl911RemoteRuntime.module());


/* module: apps/video/911baoliao/releases/0.1.0-test.4/content_adapter_patch.js */
/* 911爆料 0.1.0-test.4 - feed/poster/media adapter hardening */
(function(C,R){
  C.version='0.1.0-test.4';
  C.build=10104;
  R.version='0.1.0-test.4';
  R.build=10104;
  R.contentAdapterContract='feed-poster-media-v2';

  C.promoText=function(v){
    var s=C.strip(v).replace(/\s+/g,' ').toLowerCase();
    if(!s)return false;
    if(/^(?:911爆料网|911爆料app|章鱼导航|看图找番|ai换脸脱衣|app|telegram|twitter|官方app|app下载|备用地址|备用网址|永久地址|回家地址)$/i.test(s))return true;
    if(s.length<56&&/(?:优先投放区|每日大赛|广告投放|广告合作|商务合作|导航站|导航页|官方app下载|app下载|备用网址|备用网址|永久网址|永久网站|回家地址)/i.test(s))return true;
    return false;
  };

  var _restricted=C.restrictedText;
  C.restrictedText=function(v){return _restricted.call(C,v)||C.promoText(v);};

  C.badImage=function(u){
    var s=C.clean(u).toLowerCase();
    if(!s)return true;
    if(/^data:|^blob:|^javascript:/i.test(s))return true;
    return /(?:^|\/)(?:logo|brand|favicon|icon|loading|loader|placeholder|default|error|404|qrcode|qr-code)(?:[._\/-]|$)/i.test(s)||/(?:telegram|twitter|app[-_]?download|download[-_]?app|navigation|nav[-_]?banner)/i.test(s);
  };

  C.imageFromAttrs=function(attrs,base){
    var keys=['data-original','data-original-src','data-src','data-lazy-src','data-lazy','data-url','data-image','data-img','data-echo','src'],i,u='';
    for(i=0;i<keys.length;i++){
      u=C.attr(attrs,keys[i]);
      if(u){u=C.abs(u,base);if(u&&!C.badImage(u))return u;}
    }
    var ss=C.attr(attrs,'data-srcset')||C.attr(attrs,'srcset');
    if(ss){
      var parts=ss.split(','),j,cand;
      for(j=parts.length-1;j>=0;j--){cand=C.trim(parts[j]).split(/\s+/)[0];cand=C.abs(cand,base);if(cand&&!C.badImage(cand))return cand;}
    }
    var style=C.attr(attrs,'style'),m=style.match(/background(?:-image)?\s*:\s*url\((?:["']?)([^)"']+)(?:["']?)\)/i);
    if(m){u=C.abs(m[1],base);if(u&&!C.badImage(u))return u;}
    return'';
  };

  C.cardImage=function(raw,base){
    var s=C.s(raw),re=/<img\b([^>]*)>/ig,m,u='';
    while((m=re.exec(s))){u=C.imageFromAttrs(m[1],base);if(u)return u;}
    re=/<source\b([^>]*)>/ig;
    while((m=re.exec(s))){u=C.imageFromAttrs(m[1],base);if(u)return u;}
    return'';
  };
  C.firstImage=function(raw,base){return C.cardImage(raw,base);};

  C.cardBlock=function(html,index){
    var s=C.s(html),from=Math.max(0,index-3200),before=s.substring(from,index),re=/<(?:article|li|div)\b[^>]*class=["'][^"']*(?:post|item|card|video|news|entry|content|list)[^"']*["'][^>]*>/ig,m,last=-1;
    while((m=re.exec(before)))last=m.index;
    if(last<0)return C.context(s,index,700,1900);
    var start=from+last,tail=s.substring(start,Math.min(s.length,index+4200)),close=tail.search(/<\/(?:article|li|div)>/i);
    return close>0?tail.substring(0,close+12):tail;
  };

  C.parsePosts=function(html,base){
    var s=C.s(html),re=/<a\b([^>]*)href\s*=\s*["']([^"']+)["']([^>]*)>([\s\S]*?)<\/a>/ig,m,out=[],seen={},ctx,block,title,img,date,cat,u,inner,tm,x;
    while((m=re.exec(s))&&out.length<80){
      u=C.abs(m[2],base);
      if(!u||seen[u]||!C.urlLooksContent(u))continue;
      inner=m[4];
      ctx=C.context(s,m.index,1000,2200);
      block=C.cardBlock(s,m.index);
      title=C.clean(C.attr(m[1]+' '+m[3],'title')||C.attr(m[1]+' '+m[3],'aria-label')||C.strip(inner));
      if(!title||title.length<3||title.length>220){tm=block.match(/<(?:h1|h2|h3|h4)[^>]*>([\s\S]*?)<\/(?:h1|h2|h3|h4)>/i);if(tm)title=C.strip(tm[1]);}
      if(!title||title.length<3){tm=block.match(/(?:title|alt)\s*=\s*["']([^"']{3,220})["']/i);if(tm)title=C.clean(tm[1]);}
      if(!title||/^(?:首页|返回|更多|阅读全文|详情|播放|上一页|下一页)$/i.test(title)||C.promoText(title))continue;
      img=C.cardImage(inner,u)||C.cardImage(block,u);
      date=C.dateFrom(block||ctx);
      cat=C.categoryFrom(block||ctx);
      x={url:u,title:title,img:img?C.image(img,u):'',rawImg:img,date:date,category:cat,desc:[cat,date].filter(function(v){return!!v;}).join(' · ')};
      if(!C.safeItem(x))continue;
      seen[u]=1;out.push(x);
    }
    return C.unique(out,function(v){return C.pathOf(v.url).replace(/[?#].*$/,'');});
  };

  var _extractNav=C.extractNavLinks;
  C.extractNavLinks=function(html,base){
    var a=_extractNav.call(C,html,base),out=[],i;
    for(i=0;i<a.length;i++)if(!C.promoText(a[i].name))out.push(a[i]);
    return out;
  };

  C.extractParagraphs=function(raw){
    var s=C.s(raw),re=/<(?:p|h2|h3|h4|blockquote|figcaption)\b[^>]*>([\s\S]*?)<\/(?:p|h2|h3|h4|blockquote|figcaption)>/ig,m,out=[],seen={},t;
    while((m=re.exec(s))&&out.length<80){
      t=C.strip(m[1]);
      if(!t||t.length<2||t.length>1800||/^https?:\/\//i.test(t))continue;
      if(/911(?:bg|bla|bl)[a-z0-9.-]*\.com|回家邮箱|永久.*地址|最新.*地址|官方\s*app|app\s*点击下载|谷歌\/edge\/safari|广告合作|商务合作|投稿|上传/i.test(t))continue;
      if(C.restrictedText(t)||seen[t])continue;
      seen[t]=1;out.push(t);
    }
    return out;
  };

  C.normalizeMediaUrl=function(u,ref){
    u=C.clean(C.decode(u)).replace(/^\s*["']|["']\s*$/g,'').replace(/\\\//g,'/').replace(/&amp;/ig,'&');
    if(!u)return'';
    if(/%3a%2f%2f/i.test(u)){try{u=decodeURIComponent(u);}catch(e){}}
    u=u.replace(/^(https?)\/\//i,'$1://');
    if(/^\/\//.test(u))u='https:'+u;
    if(/^blob:|^data:|^javascript:/i.test(u))return'';
    if(!/^https?:\/\//i.test(u))u=C.abs(u,ref||C.base());
    u=C.clean(u).replace(/\\\//g,'/');
    if(!/^https?:\/\/[^\s/]+/i.test(u))return'';
    if(/[\s<>"']/g.test(u))return'';
    return u;
  };

  C.mediaLike=function(u){
    var s=C.clean(u).toLowerCase();
    return /\.(?:m3u8|mp4)(?:[?#]|$)/i.test(s)||/[?&](?:format|type|ext)=(?:m3u8|mp4)(?:&|$)/i.test(s)||/(?:\/stream\/|\/playlist\/)/i.test(s);
  };

  C.extractMedia=function(html,base){
    var s=C.decode(html),out=[],seen={},i,re,m,u,raw,patterns=[
      /<(?:source|video)\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/ig,
      /["'](?:file|src|url|video_url|videoUrl|play_url|playUrl|hls|m3u8)["']\s*[:=]\s*["']([^"']+)["']/ig,
      /data-(?:url|video|src|play)\s*=\s*["']([^"']+)["']/ig,
      /((?:https?:)?\\?\/\\?\/[^\s"'<>]+?(?:\.m3u8|\.mp4)(?:\?[^\s"'<>]*)?)/ig
    ];
    for(i=0;i<patterns.length;i++){
      re=patterns[i];
      while((m=re.exec(s))&&out.length<12){
        raw=m[1]||m[0];u=C.normalizeMediaUrl(raw,base);
        if(!u||seen[u]||!C.mediaLike(u))continue;
        seen[u]=1;out.push({url:u,ref:base,route:'direct'});
      }
    }
    var cfg=/data-config\s*=\s*["']([^"']+)["']/ig;
    while((m=cfg.exec(s))&&out.length<12){
      var decoded=C.decode(m[1]);try{decoded=decodeURIComponent(decoded);}catch(e2){}
      var mm=decoded.match(/(?:https?:)?\\?\/\\?\/[^\s"']+?(?:\.m3u8|\.mp4)(?:\?[^\s"']*)?/ig)||[];
      for(i=0;i<mm.length&&out.length<12;i++){
        u=C.normalizeMediaUrl(mm[i],base);if(!u||seen[u]||!C.mediaLike(u))continue;
        seen[u]=1;out.push({url:u,ref:base,route:'config'});
      }
    }
    return out;
  };

  C.normalizeMediaList=function(media,ref){
    var a=media||[],out=[],seen={},i,x,u,r;
    for(i=0;i<a.length&&out.length<8;i++){
      x=a[i]||{};u=C.normalizeMediaUrl(x.url,ref);if(!u||seen[u]||!C.mediaLike(u))continue;
      r=C.normalizeMediaUrl(x.ref,ref)||C.normalizeMediaUrl(ref,C.base())||C.base()+'/';
      seen[u]=1;out.push({url:u,ref:r,route:x.route||'direct'});
    }
    return out;
  };

  C.video=function(u,ref){
    u=C.normalizeMediaUrl(u,ref);if(!u)return'';
    ref=C.normalizeMediaUrl(ref,C.base())||C.base()+'/';
    return u+';{Referer@'+ref+'&&User-Agent@'+C.ua+'}#isVideo=true#';
  };

  C.playMedia=function(media,ref){
    var m=C.normalizeMediaList(media,ref),names=[],urls=[],headers=[],i;
    if(m.length===1){C.diag('play','seed-'+(m[0].route||'direct'),m[0].url,'');return C.video(m[0].url,m[0].ref||ref);}
    if(m.length>1){
      for(i=0;i<m.length;i++){urls.push(m[i].url);names.push((m[i].route==='iframe'?'内嵌':'线路')+' '+(i+1));headers.push({'Referer':m[i].ref||ref||C.base()+'/','User-Agent':C.ua});}
      C.diag('play','seed-multi',ref||C.base(),'',{count:urls.length});return JSON.stringify({urls:urls,names:names,headers:headers});
    }
    C.diag('play','seed-invalid',ref||C.base(),'no valid http media');return'';
  };

  C.resolvePlay=function(url){
    var x=C.detail(url),m=C.normalizeMediaList(x.media||[],x.url),names=[],urls=[],headers=[],i;
    if(x.blocked){C.diag('blocked','content-filter',url,'restricted item');return'toast://该条目未在本程序中开放';}
    if(m.length===1){C.diag('play','direct-'+m[0].route,m[0].url,'');return C.video(m[0].url,m[0].ref||x.url);}
    if(m.length>1){
      for(i=0;i<m.length;i++){urls.push(m[i].url);names.push((m[i].route==='iframe'?'内嵌':'线路')+' '+(i+1));headers.push({'Referer':m[i].ref||x.url,'User-Agent':C.ua});}
      C.diag('play','multi-direct',x.url,'',{count:urls.length});return JSON.stringify({urls:urls,names:names,headers:headers});
    }
    C.diag('play','video-sniff',x.url,'no valid structured media');return'video://'+x.url;
  };
})(Bl911Core,Bl911RemoteRuntime.module());


/* module: apps/video/911baoliao/releases/0.1.0-test.4/test4_bootstrap_patch.js */
/* 911爆料 0.1.0-test.4 - runtime callback bootstrap pin */
(function(C,R){
  C.bootstrap='';
  R.test4BootstrapPinned=true;
})(Bl911Core,Bl911RemoteRuntime.module());


/* module: apps/video/911baoliao/releases/0.1.0-test.5/site_adapter_patch.js */
/* 911爆料 0.1.0-test.5 - strict archive/article adapter */
(function(C,R){
  C.version='0.1.0-test.5';C.build=10105;R.version='0.1.0-test.5';R.build=10105;R.siteAdapterContract='911-archives-strict-v1';
  var _restricted=C.restrictedText;
  C.restrictedText=function(v){var s=C.strip(v).replace(/\s+/g,' ');if(_restricted.call(C,s))return true;if(/(?:不雅|私密|裸照|裸聊|性爱|性交|约炮|开房|酒店).{0,28}(?:泄漏|泄露|流出|外流|曝光|偷拍视频|偷拍)/i.test(s))return true;if(/(?:泄漏|泄露|流出|外流|偷拍视频|偷拍).{0,28}(?:不雅|私密|裸照|性爱|性交|酒店)/i.test(s))return true;return false;};
  C.isArticleUrl=function(u){var p=C.pathOf(u).replace(/[?#].*$/,'');return /^\/archives\/\d+\/?$/i.test(p);};
  C.urlLooksContent=function(u){return C.isArticleUrl(u);};
  C.promoText=function(v){var s=C.strip(v).replace(/\s+/g,' ').toLowerCase();if(!s)return false;if(/^(?:回家的路|投稿方式|常见问题|所有标签|关于我们|加入911|加入我们|官方tg群|官方推特|广告商务|商务合作|官方推荐|往期吃瓜|往期内容|qq|fa-solid.*|911暑期活动|911爆料网|911爆料app|章鱼导航|看图找番|ai换脸脱衣|app|telegram|twitter)$/i.test(s))return true;return s.length<80&&/(?:回家的路|投稿方式|常见问题|所有标签|关于我们|加入911|官方tg群|官方推特|广告商务|商务合作|官方推荐|备用网址|永久地址|回家地址|app下载|广告投放)/i.test(s);};
  C.badImage=function(u){var s=C.clean(u).toLowerCase();if(!s||/^data:|^blob:|^javascript:/i.test(s))return true;if(/(?:^|\/)(?:logo|brand|favicon|icon|loading|loader|placeholder|default|error|404|qrcode|qr-code)(?:[._\/-]|$)/i.test(s))return true;return /(?:telegram|twitter|app[-_]?download|download[-_]?app|navigation|nav[-_]?banner|911[-_]?logo)/i.test(s);};
  C.imageCandidate=function(u,base){u=C.decode(C.clean(u)).replace(/\\\//g,'/').replace(/&amp;/ig,'&');if(!u)return'';if(/^\/\//.test(u))u='https:'+u;u=C.abs(u,base);if(!u||C.badImage(u))return'';if(!/\.(?:jpe?g|png|webp|gif|avif)(?:[?#]|$)/i.test(u)&&!/\/(?:image|images|img|upload|uploads|media)\//i.test(u))return'';return u;};
  C.imageFromAnyAttrs=function(attrs,base){var keys=['data-original','data-original-src','data-src','data-lazy-src','data-lazy','data-lazyload','data-url','data-image','data-img','data-echo','data-bg','data-background','data-background-image','data-thumb','poster','src'],i,u='';for(i=0;i<keys.length;i++){u=C.imageCandidate(C.attr(attrs,keys[i]),base);if(u)return u;}var ss=C.attr(attrs,'data-srcset')||C.attr(attrs,'data-lazy-srcset')||C.attr(attrs,'srcset');if(ss){var parts=ss.split(','),j,cand;for(j=parts.length-1;j>=0;j--){cand=C.imageCandidate(C.trim(parts[j]).split(/\s+/)[0],base);if(cand)return cand;}}var style=C.attr(attrs,'style'),m=style.match(/(?:background(?:-image)?|content)\s*:\s*url\((?:["']?)([^)"']+)(?:["']?)\)/i);return m?C.imageCandidate(m[1],base):'';};
  C.cardImage=function(raw,base){var s=C.s(raw),re=/<(?:img|source|video|div|a|figure|span)\b([^>]*)>/ig,m,u='';while((m=re.exec(s))){u=C.imageFromAnyAttrs(m[1],base);if(u)return u;}re=/(?:background(?:-image)?\s*:\s*url\(|["'])([^"'()\s<>]+\.(?:jpe?g|png|webp|gif|avif)(?:\?[^"'()\s<>]*)?)/ig;while((m=re.exec(s))){u=C.imageCandidate(m[1],base);if(u)return u;}re=/((?:https?:)?\\?\/\\?\/[^\s"'<>]+?\.(?:jpe?g|png|webp|gif|avif)(?:\?[^\s"'<>]*)?)/ig;while((m=re.exec(s))){u=C.imageCandidate(m[1],base);if(u)return u;}return'';};
  C.firstImage=function(raw,base){return C.cardImage(raw,base);};
  C.archiveCardBlock=function(html,index){var s=C.s(html),start=-1,end=-1,from=Math.max(0,index-7000),before=s.substring(from,index),tags=['article','li','div'],i,re,m,last=-1,tag='';for(i=0;i<tags.length;i++){re=new RegExp("<"+tags[i]+"\\b[^>]*class=[\"'][^\"']*(?:post|item|card|entry|archive|news|video|list|grid)[^\"']*[\"'][^>]*>","ig");last=-1;while((m=re.exec(before)))last=m.index;if(last>=0&&from+last>start){start=from+last;tag=tags[i];}}if(start<0)return C.context(s,index,900,2600);var tail=s.substring(start,Math.min(s.length,index+7000));re=new RegExp('<\\/'+tag+'>','i');m=re.exec(tail);end=m?m.index+m[0].length:Math.min(tail.length,5200);return tail.substring(0,end);};
  C.parsePosts=function(html,base){var s=C.s(html),re=/<a\b([^>]*)href\s*=\s*["']([^"']+)["']([^>]*)>([\s\S]*?)<\/a>/ig,m,out=[],seen={},u,inner,block,title,img,date,cat,tm,key,x;while((m=re.exec(s))&&out.length<60){u=C.abs(m[2],base);if(!u||!C.isArticleUrl(u))continue;key=C.pathOf(u).replace(/[?#].*$/,'');if(seen[key])continue;inner=m[4];block=C.archiveCardBlock(s,m.index);title=C.clean(C.attr(m[1]+' '+m[3],'title')||C.attr(m[1]+' '+m[3],'aria-label')||C.strip(inner));if(!title||title.length<4||title.length>260){tm=block.match(/<(?:h1|h2|h3|h4)[^>]*>[\s\S]{0,700}?<a\b[^>]*href=["'][^"']*\/archives\/\d+\/?["'][^>]*>([\s\S]*?)<\/a>/i);if(tm)title=C.strip(tm[1]);}if(!title||title.length<4){tm=block.match(/(?:title|alt)\s*=\s*["']([^"']{4,260})["']/i);if(tm)title=C.clean(tm[1]);}if(!title||C.promoText(title)||C.restrictedText(title))continue;img=C.cardImage(inner,u)||C.cardImage(block,u);date=C.dateFrom(block);cat=C.categoryFrom(block);x={url:u,title:title,img:img?C.image(img,u):'',rawImg:img,date:date,category:cat,desc:[cat,date].filter(function(v){return!!v;}).join(' · ')};if(!C.safeItem(x))continue;seen[key]=1;out.push(x);}return out;};
  var _extractNav=C.extractNavLinks;
  C.extractNavLinks=function(html,base){var a=_extractNav.call(C,html,base),out=[],seen={},i,n,p;for(i=0;i<a.length;i++){n=C.strip(a[i].name);p=C.pathOf(a[i].url);if(!n||C.promoText(n)||C.restrictedText(n)||seen[p])continue;if(/\/(?:about|faq|contact|submit|contribute|join|tag|tags)(?:\/|$)/i.test(p))continue;seen[p]=1;out.push(a[i]);}return out;};
  C.extractParagraphs=function(raw){var s=C.s(raw),re=/<(?:p|h2|h3|h4|blockquote|figcaption)\b[^>]*>([\s\S]*?)<\/(?:p|h2|h3|h4|blockquote|figcaption)>/ig,m,out=[],seen={},t;while((m=re.exec(s))&&out.length<80){t=C.strip(m[1]);if(!t||t.length<2||t.length>1800||/^https?:\/\//i.test(t))continue;if(/911(?:bg|bla|bl)[a-z0-9.-]*\.com|回家邮箱|永久.*地址|最新.*地址|官方\s*app|app\s*点击下载|谷歌\/edge\/safari|广告合作|商务合作|投稿|上传|官方tg|官方推特/i.test(t))continue;if(C.restrictedText(t)||seen[t])continue;seen[t]=1;out.push(t);}return out;};
  C.seedBases=function(){return C.unique([C.base(),'https://911bl.com','https://911bla.com','https://911bg7.com','https://d10cq29fdobmmg.cloudfront.net',C.defaultBase]);};
  C.bootstrap='';
})(Bl911Core,Bl911RemoteRuntime.module());


/* module: apps/video/911baoliao/releases/0.1.0-test.5/runtime_patch.js */
/* 911爆料 0.1.0-test.5 - native playback handoff + strict cards */
(function(C,R){
  R.version='0.1.0-test.5';R.build=10105;
  var AS='';
  function add(d,x){d.push(x);}function title(t){try{setPageTitle(t);}catch(e){}}function heading(d,t,desc){add(d,{title:'‘‘’’<b>'+t+'</b>',desc:desc||'',col_type:'rich_text',url:'hiker://empty',extra:{lineVisible:false}});}function line(d){add(d,{col_type:'line'});}function empty(d,t,desc){add(d,{title:t,desc:desc||'',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});}
  function postCard(p){var has=!!p.img;return{title:p.title||'911爆料',desc:p.desc||'热点事件',pic_url:p.img||'',url:C.page('bl911Detail',{post_url:p.url}),col_type:has?'movie_2':'text_2',extra:{id:'bl911_post_'+C.hash(p.url),lineVisible:false}};}
  function renderPosts(d,a,limit){var i,n=limit||a.length;for(i=0;i<a.length&&i<n;i++)add(d,postCard(a[i]));}
  R.home=function(){var p=C.pageNo(),d=[],r,cats=[],i;if(p===1){title('911爆料');add(d,{title:'911爆料',desc:'热点资讯 · 图文视频 · 本地收藏',pic_url:"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Crect%20width%3D%22256%22%20height%3D%22256%22%20rx%3D%2256%22%20fill%3D%22%2317191f%22%2F%3E%3Cpath%20d%3D%22M55%2070h146v116H55z%22%20fill%3D%22%23242832%22%2F%3E%3Cpath%20d%3D%22M76%2092h104v18H76zm0%2034h80v18H76zm0%2034h94v18H76z%22%20fill%3D%22%23f5f6f8%22%2F%3E%3Ccircle%20cx%3D%22193%22%20cy%3D%2264%22%20r%3D%2231%22%20fill%3D%22%23e53935%22%2F%3E%3Cpath%20d%3D%22M187%2045h12v25h-12zm0%2032h12v12h-12z%22%20fill%3D%22%23fff%22%2F%3E%3C%2Fsvg%3E",url:C.page('bl911Settings'),col_type:'movie_1_left_pic',extra:{lineVisible:false}});add(d,{title:'🔎\n搜索',col_type:'text_4',url:C.page('bl911Search')});add(d,{title:'🧭\n分类',col_type:'text_4',url:C.page('bl911Hub')});add(d,{title:'⭐\n收藏',col_type:'text_4',url:C.page('bl911Favorites')});add(d,{title:'🕘\n历史',col_type:'text_4',url:C.page('bl911History')});}r=C.home(p);if(p===1){cats=r.ok?C.extractNavLinks(r.html,r.url):[];if(cats.length){heading(d,'快速分类','官网内容栏目');for(i=0;i<cats.length&&i<8;i++)add(d,{title:cats[i].name,col_type:'scroll_button',url:C.page('bl911Feed',{cat_url:cats[i].url,cat_name:cats[i].name})});}heading(d,'最新爆料',r.posts.length?('真实文章 '+r.posts.length+' 条'):'暂无可识别文章');}renderPosts(d,r.posts);if(!r.posts.length&&p===1)empty(d,'暂未识别到真实文章','Test5 只接受 /archives/<数字>/ 正文页，不再把帮助、投稿、活动和广告页面当内容。');setResult(d);};
  R.categoryFeed=function(){var u=C.param('cat_url',C.base()+'/'),n=C.param('cat_name','分类'),p=C.pageNo(),d=[],r;title(n);if(C.restrictedText(n)){empty(d,'该分类未开放','请选择其它栏目。');setResult(d);return;}if(p===1){add(d,{title:'‹ 分类中心',col_type:'scroll_button',url:C.page('bl911Hub')});heading(d,n,'仅展示真实 /archives/ 文章');}r=C.category(u,p);renderPosts(d,r.posts);if(!r.posts.length&&p===1)empty(d,'该分类暂无可识别文章','已自动排除站点功能页、广告页和受限条目。');setResult(d);};
  R.searchPage=function(){var q=C.param('q',''),p=C.pageNo(),d=[],r,inputRule=String(C.ruleTitle()).replace(/[?&#]/g,'');title(q?'搜索 · '+q:'搜索');if(p===1){add(d,{title:'搜索爆料',desc:q||'输入事件关键词',col_type:'input',url:"(function(){var q=String(input||'').trim();return 'hiker://page/bl911Search?rule="+inputRule+"&simple=true&q='+encodeURIComponent(q);})()",extra:{defaultValue:q}});if(!q){heading(d,'站内搜索','仅展示真实文章页');setResult(d);return;}}if(!q||C.restrictedText(q)){empty(d,'该关键词未开放搜索','请换一个普通事件关键词。');setResult(d);return;}r=C.search(q,p);renderPosts(d,r.posts);if(!r.posts.length&&p===1)empty(d,'没有匹配结果','');setResult(d);};
  R.search=function(){var q='';try{q=String(MY_KEYWORD||'');}catch(e){q=C.param('q','');}var d=[];if(!q||C.restrictedText(q)){empty(d,'该关键词未开放搜索','');setResult(d);return;}var r=C.search(q,C.pageNo());renderPosts(d,r.posts);if(!r.posts.length&&C.pageNo()===1)empty(d,'没有匹配结果','');setResult(d);};
  R.detail=function(){var u=C.param('post_url',''),d=[],x,i,ds,playUrl,handoff;if(!u||!C.isArticleUrl(u)){empty(d,'文章地址无效','请从最新爆料或分类重新进入。');setResult(d);return;}x=C.detail(u);title(x.title||'911爆料');if(x.blocked){empty(d,'该条目未在本程序开放','返回列表继续浏览其它内容。');setResult(d);return;}if(!x.ok){empty(d,'详情读取失败','当前域名或详情结构暂未通过。');setResult(d);return;}ds=[x.categories.length?x.categories[0].name:'',x.date].filter(function(v){return!!v;}).join(' · ');C.addHistory({url:x.url,title:x.title,img:C.image(x.cover,x.url),rawImg:x.cover,desc:ds,category:x.categories.length?x.categories[0].name:''});add(d,{title:x.title,desc:ds||'911爆料',pic_url:C.image(x.cover,x.url)||'',url:'hiker://empty',col_type:x.cover?'movie_1_left_pic':'text_1',extra:{lineVisible:false}});playUrl=C.playMedia(x.media||[],x.url);if(playUrl){handoff=/^\s*\{/.test(playUrl)?$(x.url).lazyRule(function(play){return play;},playUrl):playUrl;add(d,{title:'▶ 立即播放',desc:x.media.length>1?('已提取 '+x.media.length+' 条媒体线路'):'已提取直连媒体',col_type:'text_center_1',url:handoff,extra:{id:'bl911_play_'+C.hash(x.url),lineVisible:false}});}else if(x.iframes&&x.iframes.length){add(d,{title:'▶ 尝试播放',desc:'未取得可验证直链 · 使用网页媒体嗅探',col_type:'text_center_1',url:'video://'+x.url,extra:{id:'bl911_play_'+C.hash(x.url),lineVisible:false}});}line(d);add(d,{title:C.isFavorite(x.url)?'★ 已收藏':'☆ 收藏',col_type:'text_3',url:$(x.url).lazyRule(function(boot,target,tt,cv,desc,cat){var __m=eval((function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/911爆料/main.js"));var Bl911Core=__m.core();var on=Bl911Core.toggleFavorite({url:target,title:tt,rawImg:cv,img:Bl911Core.image(cv,target),desc:desc,category:cat});refreshPage(false);return'toast://'+(on?'已加入收藏':'已取消收藏');},C.bootstrap,x.url,x.title,x.cover,ds,x.categories.length?x.categories[0].name:''),extra:{lineVisible:false}});add(d,{title:'🌐 原文',col_type:'text_3',url:x.url,extra:{lineVisible:false}});add(d,{title:'⚙ 设置',col_type:'text_3',url:C.page('bl911Settings'),extra:{lineVisible:false}});if(x.paragraphs.length){heading(d,'事件正文','');for(i=0;i<x.paragraphs.length&&i<50;i++)add(d,{title:x.paragraphs[i],col_type:'rich_text',url:'hiker://empty',extra:{lineVisible:false}});}if(x.images.length){heading(d,'现场图片','共 '+x.images.length+' 张');for(i=0;i<x.images.length&&i<60;i++)add(d,{title:'',pic_url:C.image(x.images[i],x.url),col_type:'pic_1_full',url:x.images[i],extra:{lineVisible:false}});}if(x.categories.length){heading(d,'相关分类','');for(i=0;i<x.categories.length&&i<12;i++)if(!C.restrictedText(x.categories[i].name))add(d,{title:x.categories[i].name,col_type:'scroll_button',url:C.page('bl911Feed',{cat_url:x.categories[i].url,cat_name:x.categories[i].name})});}if(x.related.length){heading(d,'继续浏览','');renderPosts(d,x.related,12);}setResult(d);};
  R.favorites=function(){title('本地收藏');var d=[],a=C.safeList(C.readList(C.favoriteKey));heading(d,'我的收藏',a.length+' 项 · 仅保存在本机');renderPosts(d,a);if(!a.length)empty(d,'还没有收藏','从详情页点击“收藏”。');setResult(d);};
  R.history=function(){title('浏览历史');var d=[],a=C.safeList(C.readList(C.historyKey));heading(d,'最近浏览',a.length+' 项');renderPosts(d,a);if(!a.length)empty(d,'暂无历史','进入详情页后会自动记录。');setResult(d);};
  R.settings=function(){title('设置与诊断');var d=[],b=C.base(),probe=C.request('/',{route:'settings-probe',noRetry:true}),posts=probe.ok?C.parsePosts(probe.html,probe.url):[],cats=probe.ok?C.extractNavLinks(probe.html,probe.url):[],diag=C.lastDiag();add(d,{title:'911爆料 · Test5',desc:R.version+' · Build '+R.build,pic_url:"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20256%20256%22%3E%3Crect%20width%3D%22256%22%20height%3D%22256%22%20rx%3D%2256%22%20fill%3D%22%2317191f%22%2F%3E%3Cpath%20d%3D%22M55%2070h146v116H55z%22%20fill%3D%22%23242832%22%2F%3E%3Cpath%20d%3D%22M76%2092h104v18H76zm0%2034h80v18H76zm0%2034h94v18H76z%22%20fill%3D%22%23f5f6f8%22%2F%3E%3Ccircle%20cx%3D%22193%22%20cy%3D%2264%22%20r%3D%2231%22%20fill%3D%22%23e53935%22%2F%3E%3Cpath%20d%3D%22M187%2045h12v25h-12zm0%2032h12v12h-12z%22%20fill%3D%22%23fff%22%2F%3E%3C%2Fsvg%3E",col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});heading(d,'站点状态','');add(d,{title:'当前域名',desc:b,col_type:'text_1',url:'hiker://empty'});add(d,{title:'首页探测',desc:(probe.ok?'可访问':'不可访问')+' · HTML '+(probe.html?probe.html.length:0)+' · 真实文章 '+posts.length+' · 分类 '+cats.length,col_type:'text_1',url:'hiker://empty'});heading(d,'Parser 合同','');add(d,{title:'文章路由',desc:'只接受 /archives/<数字>/',col_type:'text_1',url:'hiker://empty'});add(d,{title:'播放交付',desc:'详情已有媒体直接交付；多线路只在合法 article URL 上执行 lazyRule',col_type:'text_1',url:'hiker://empty'});heading(d,'最近诊断','');add(d,{title:diag.stage||'暂无诊断',desc:[diag.route||'',diag.error||'',diag.extra?JSON.stringify(diag.extra):''].filter(function(v){return!!v;}).join(' · '),col_type:'long_text',url:'hiker://empty'});setResult(d);};
  R.module=function(){return R;};
})(Bl911Core,Bl911RemoteRuntime.module());



(function(){
  if(typeof Bl911Core!=='object'||typeof Bl911RemoteRuntime!=='object')throw new Error('911爆料本地核心未就绪');
  Bl911Core.version="0.2.0-test.1";
  Bl911Core.build=10202;
  Bl911Core.localCorePath="hiker://files/tiankong/911爆料/main.js";
  Bl911RemoteRuntime.version="0.2.0-test.1";
  Bl911RemoteRuntime.build=10202;
  Bl911RemoteRuntime.statusPage=function(){
    setPageTitle('911爆料 · Tiankong 本地化诊断');
    setResult([
      {title:'911爆料 '+"0.2.0-test.1",desc:'Build '+10202+' · Tiankong 完整本地闭包（零 GitHub 运行期依赖）\n目录：'+"hiker://files/tiankong/911爆料/main.js",col_type:'long_text',url:'hiker://empty'},
      {title:'本地程序安装 / 修复',desc:'重新安装或修复本地 main.js，完整保留收藏与浏览历史',col_type:'text_1',url:'hiker://page/ruleRepoUpdate?rule=&simple=true'}
    ]);
  };
})();


var __rt=Bl911RemoteRuntime.module();

return{version:"0.2.0-test.1",build:10202,corePath:"hiker://files/tiankong/911爆料/main.js",core:function(){return Bl911Core;},runtime:function(){return Bl911RemoteRuntime;},module:function(){return __rt;},home:function(){return __rt.home();},hub:function(){return __rt.hub();},feed:function(){return __rt.feed();},search:function(){return __rt.search();},detail:function(){return __rt.detail();},favorites:function(){return __rt.favorites();},history:function(){return __rt.history();},settings:function(){return __rt.settings();},statusPage:function(){return Bl911RemoteRuntime.statusPage();}};

})()
