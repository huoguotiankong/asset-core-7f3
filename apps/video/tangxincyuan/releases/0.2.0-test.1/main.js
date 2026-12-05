/* Tiankong 溏心次元 Local-First Test 0.2.0-test.1 (Build 10201) */

(function(){

/* module: coreBase (apps/video/tangxincyuan/releases/0.1.0-test.1/core.js) */
/* 溏心次元 Remote Core 0.1.0-test.1 */
var TxcyCore=(function(){
  var C={};
  C.version='0.1.0-test.1';
  C.build=10101;
  C.defaultRoot='https://txcy-online.buzz/banshu/';
  C.bootstrap='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/tangxincyuan/bootstrap_test_v1_b10101.js?v=10101';
  C.ua='Mozilla/5.0 (Linux; Android 16) AppleWebKit/537.36 Chrome/139.0 Mobile Safari/537.36';
  C.rootKey='txcy_root_v1';
  C.favoriteKey='txcy_favorites_v1';
  C.historyKey='txcy_history_v1';
  C.diagKey='txcy_diag_v1';
  C.maxHistory=100;
  C.maxFavorites=160;
  C.brand='#E6D23C';
  C.knownNames=['麻豆原创','麻豆原創','代理节目','代理節目','节目企划','節目企劃','国产片商','國產片商','国产精选','國產精選','MD系列','导演系列','導演系列','MDS系列','MDX系列','MDXS系列','MDL系列','MMZ系列','MAD系列','MDWP系列','麻豆','爱豆','愛豆','杏吧','兔子先生','蜜桃影像传媒','蜜桃影像傳媒','大番号','果冻传媒','果凍傳媒','皇家华人','皇家華人','台湾SWAG','台灣SWAG','吴梦梦','吳夢夢','天美传媒','天美傳媒','乌鸦传媒','烏鴉傳媒','精东影业','精東影業','微啪','星空无限传媒','星空無限傳媒','乐播传媒','樂播傳媒','大鸟十八','大鳥十八','情趣K歌房'];

  C.s=function(v){return v===undefined||v===null?'':String(v);};
  C.trim=function(v){return C.s(v).replace(/^\s+|\s+$/g,'');};
  C.clean=function(v){var s=C.trim(v);return s==='null'||s==='undefined'?'':s;};
  C.decode=function(v){return C.s(v).replace(/\\u0026/ig,'&').replace(/\\\//g,'/').replace(/&amp;/ig,'&').replace(/&#38;/ig,'&').replace(/&quot;/ig,'"').replace(/&#39;|&apos;|&#x27;/ig,"'").replace(/&nbsp;/ig,' ').replace(/&lt;/ig,'<').replace(/&gt;/ig,'>');};
  C.strip=function(v){return C.trim(C.decode(C.s(v).replace(/<br\s*\/?\s*>/ig,'\n').replace(/<script\b[\s\S]*?<\/script>/ig,' ').replace(/<style\b[\s\S]*?<\/style>/ig,' ').replace(/<[^>]+>/g,' ')).replace(/[\t\r ]+/g,' ').replace(/\n\s+/g,'\n'));};
  C.hash=function(s){s=C.s(s);var h=0,i;for(i=0;i<s.length;i++)h=((h<<5)-h+s.charCodeAt(i))|0;return Math.abs(h);};
  C.q=function(v){return encodeURIComponent(C.s(v));};
  C.origin=function(u){var m=C.s(u).match(/^(https?:\/\/[^\/]+)/i);return m?m[1]:'';};
  C.pathOf=function(u){var m=C.s(u).match(/^https?:\/\/[^\/]+(\/[^#]*)?/i);return m?(m[1]||'/'):C.s(u);};
  C.ensureSlash=function(u){u=C.trim(u);return u&&u.charAt(u.length-1)!=='/'?u+'/':u;};
  C.abs=function(u,base){u=C.decode(C.trim(u));base=base||C.root();if(!u||/^data:|^javascript:|^#/.test(u))return'';if(/^https?:\/\//i.test(u))return u;if(/^\/\//.test(u))return'https:'+u;var o=C.origin(base);if(u.charAt(0)==='/')return o+u;if(u.charAt(0)==='?')return C.s(base).replace(/[?#].*$/,'')+u;return C.s(base).replace(/[?#].*$/,'').replace(/[^\/]*$/,'')+u;};
  C.ruleTitle=function(){try{return MY_RULE&&MY_RULE.title?MY_RULE.title:'溏心次元';}catch(e){return'溏心次元';}};
  C.param=function(name,def){var u='';try{u=C.s(MY_URL);}catch(e){}var re=new RegExp('[?&]'+name+'=([^&#]*)'),m=u.match(re);if(!m)return def===undefined?'':def;try{return decodeURIComponent(m[1]);}catch(e2){return m[1];}};
  C.pageNo=function(){var p=1;try{p=parseInt(MY_PAGE||1,10)||1;}catch(e){p=parseInt(C.param('page','1'),10)||1;}return p<1?1:p;};
  C.page=function(path,params){var a=['rule='+encodeURIComponent(C.ruleTitle()),'simple=true'],k;params=params||{};for(k in params)if(params.hasOwnProperty(k)&&params[k]!==undefined&&params[k]!==null&&C.s(params[k])!=='')a.push(encodeURIComponent(k)+'='+encodeURIComponent(C.s(params[k])));return'hiker://page/'+path+'?'+a.join('&');};
  C.headers=function(ref,accept){return{'User-Agent':C.ua,'Referer':ref||C.root(),'Accept':accept||'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8','Accept-Language':'zh-CN,zh;q=0.9,en;q=0.6'};};
  C.image=function(u,ref){u=C.abs(u,ref||C.root());if(!u)return'';return u+'@headers='+JSON.stringify({'User-Agent':C.ua,'Referer':ref||C.root()});};
  C.video=function(u,ref){u=C.clean(u);if(!u)return'';return u+';{Referer@'+(ref||C.root())+'&&User-Agent@'+C.ua+'}#isVideo=true#';};
  C.attr=function(tag,name){var m=C.s(tag).match(new RegExp('(?:^|\\s)'+name+'\\s*=\\s*["\\\']([^"\\\']*)["\\\']','i'));return m?C.decode(m[1]):'';};
  C.meta=function(html,key){var k=C.s(key).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),m=C.s(html).match(new RegExp('<meta[^>]+(?:property|name)=["\\\']'+k+'["\\\'][^>]+content=["\\\']([^"\\\']+)["\\\']','i'));if(!m)m=C.s(html).match(new RegExp('<meta[^>]+content=["\\\']([^"\\\']+)["\\\'][^>]+(?:property|name)=["\\\']'+k+'["\\\']','i'));return m?C.decode(m[1]):'';};
  C.context=function(html,index,before,after){html=C.s(html);return html.substring(Math.max(0,index-(before||900)),Math.min(html.length,index+(after||2200)));};
  C.unique=function(arr,keyFn){var out=[],seen={},i,k;for(i=0;i<(arr||[]).length;i++){k=keyFn?keyFn(arr[i]):C.s(arr[i]);if(!k||seen[k])continue;seen[k]=1;out.push(arr[i]);}return out;};
  C.readList=function(key){var raw=getItem(key,'[]'),a=[];try{a=JSON.parse(raw);}catch(e){a=[];}return Object.prototype.toString.call(a)==='[object Array]'?a:[];};
  C.writeList=function(key,a){try{setItem(key,JSON.stringify(a||[]));}catch(e){}return a||[];};
  C.diag=function(stage,route,url,error,extra){var x={time:new Date().getTime(),stage:C.clean(stage),route:C.clean(route),url:C.clean(url),error:C.clean(error),root:C.root(),version:C.version,build:C.build,extra:extra||{}};try{setItem(C.diagKey,JSON.stringify(x));}catch(e){}return x;};
  C.lastDiag=function(){try{return JSON.parse(getItem(C.diagKey,'{}'))||{};}catch(e){return{};}};

  C.restrictedText=function(v){var s=C.strip(v).toLowerCase();if(!s)return false;var patterns=[/未成年|未滿18|未满18|幼女|幼童|小学生|小學生|初中生|國中生|国中生|高中生|萝莉|蘿莉|兒童色情|儿童色情|童顏|童颜/,/偷拍|迷奸|迷姦|強姦|强奸|私密(?:照|视频|影片|影像).*?(?:泄露|外流|流出)|(?:泄露|外流|流出).*?私密|報復性色情|报复性色情|裸照(?:泄露|外流)|開盒|开盒/];for(var i=0;i<patterns.length;i++)if(patterns[i].test(s))return true;return false;};
  C.safeItem=function(x){return x&&!C.restrictedText([x.title||'',x.category||'',x.desc||''].join(' '));};
  C.safeList=function(a){var out=[],i;for(i=0;i<(a||[]).length;i++)if(C.safeItem(a[i]))out.push(a[i]);return out;};

  C.root=function(){var b=C.trim(getItem(C.rootKey,C.defaultRoot));if(!/^https?:\/\//i.test(b))b=C.defaultRoot;return C.ensureSlash(b.replace(/[?#].*$/,''));};
  C.setRoot=function(b){b=C.ensureSlash(C.trim(b).replace(/[?#].*$/,''));if(/^https?:\/\//i.test(b)&&!/^https?:\/\/(?:127\.|10\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.)/i.test(b))setItem(C.rootKey,b);return b;};
  C.isValidSiteHtml=function(body){var s=C.s(body),l=s.toLowerCase();if(s.length<600)return false;if(l.indexOf('just a moment')>=0||l.indexOf('cf-chl-')>=0||l.indexOf('captcha')>=0&&s.length<8000)return false;if(/溏心次元|糖心次元|txcy[-_.]|麻豆原创|麻豆原創|mdx系列|mds系列/i.test(s))return true;if(/麻豆|果冻传媒|果凍傳媒|皇家华人|皇家華人/i.test(s)&&/<(?:video|img|a)\b/i.test(s))return true;return false;};
  C.rawFetch=function(url,opt){opt=opt||{};try{return C.s(fetch(url,{timeout:opt.timeout||9500,headers:C.headers(opt.ref||url,opt.accept),redirect:true}));}catch(e){C.diag('request','fetch',url,C.s(e));return'';}};
  C.probe=function(root){root=C.ensureSlash(root);var h=C.rawFetch(root,{timeout:6000,ref:root});if(C.isValidSiteHtml(h)){C.setRoot(root);return{ok:true,root:root,html:h};}return{ok:false,root:root,html:h};};
  C.extractCandidateRoots=function(html){var s=C.decode(html),re=/https?:\/\/[a-z0-9.-]+(?:\/[a-z0-9_\-./%]*)?/ig,m,out=[],u,p;while((m=re.exec(s))&&out.length<30){u=m[0].replace(/["'<>)]*$/,'');if(/txcy|tangxin|糖心|溏心/i.test(u)){p=u.match(/^(https?:\/\/[^\/]+)(\/(?:banshu|tx|goto)\/)?/i);if(p)out.push(C.ensureSlash(p[1]+(p[2]||'/')));}}return C.unique(out);};
  C.discoverRoot=function(force){var current=C.root(),p,i,a,q;if(!force){p=C.probe(current);if(p.ok)return p;}p=C.probe(C.defaultRoot);if(p.ok)return p;var h=p.html||C.rawFetch(current,{timeout:6000,ref:current});a=C.extractCandidateRoots(h);for(i=0;i<a.length&&i<10;i++){q=C.probe(a[i]);if(q.ok)return q;}return{ok:false,root:current,html:h||''};};
  C.retarget=function(url,oldRoot,newRoot){var u=C.s(url);if(u.indexOf(oldRoot)===0)return newRoot+u.substring(oldRoot.length);var oldO=C.origin(oldRoot),newO=C.origin(newRoot);if(oldO&&newO&&u.indexOf(oldO)===0)return newO+u.substring(oldO.length);return u;};
  C.request=function(pathOrUrl,opt){opt=opt||{};var root=C.root(),u=/^https?:\/\//i.test(pathOrUrl)?pathOrUrl:C.abs(pathOrUrl,root),h=C.rawFetch(u,{timeout:opt.timeout||10500,ref:opt.ref||u,accept:opt.accept});if(C.isValidSiteHtml(h)||opt.allowAny&&h.length>40){C.diag('ok',opt.route||'html',u,'',{len:h.length});return{ok:true,url:u,html:h,root:root};}if(opt.noRetry){C.diag('request',opt.route||'html',u,'invalid html',{len:h.length});return{ok:false,url:u,html:h,root:root};}var d=C.discoverRoot(true);if(d.ok){var u2=C.retarget(u,root,d.root),h2=C.rawFetch(u2,{timeout:opt.timeout||10500,ref:opt.ref||u2,accept:opt.accept});if(C.isValidSiteHtml(h2)||opt.allowAny&&h2.length>40){C.diag('ok',(opt.route||'html')+'-failover',u2,'',{len:h2.length});return{ok:true,url:u2,html:h2,root:d.root};}}C.diag('request','root-failover',u,'site html invalid',{len:h.length});return{ok:false,url:u,html:h,root:C.root()};};

  C.firstImage=function(raw,base){var re=/<img\b([^>]*)>/ig,m,u='';while((m=re.exec(C.s(raw)))){u=C.attr(m[1],'data-original')||C.attr(m[1],'data-src')||C.attr(m[1],'data-lazy-src')||C.attr(m[1],'data-echo')||C.attr(m[1],'src');u=C.abs(u,base);if(u&&!/logo|favicon|icon[-_.]|emoji|loading|placeholder|qrcode|qr-code/i.test(u))return u;}return'';};
  C.dateFrom=function(raw){var s=C.strip(raw),m=s.match(/20\d{2}[年\-\/.]\d{1,2}[月\-\/.]\d{1,2}(?:日)?(?:\s+\d{1,2}:\d{2})?/);if(!m)m=s.match(/\d{1,2}[月\-\/.]\d{1,2}(?:日)?\s+\d{1,2}:\d{2}/);return m?m[0]:'';};
  C.looksCategoryName=function(n){n=C.strip(n);if(!n||n.length<2||n.length>20)return false;var i;for(i=0;i<C.knownNames.length;i++)if(n.indexOf(C.knownNames[i])>=0||C.knownNames[i].indexOf(n)>=0)return true;return /系列|传媒|傳媒|影业|影業|企划|企劃|节目|節目|片商|精选|精選|原创|原創|番号|SWAG|K歌房/i.test(n);};
  C.categoryGroup=function(n){n=C.s(n);if(/女优|女優|演员|演員|模特|model/i.test(n))return'女优';if(/MD系列|MDS系列|MDX系列|MDXS系列|MDL系列|MMZ系列|MAD系列|MDWP系列|导演系列|導演系列/i.test(n))return'系列';if(/节目|節目|企划|企劃|原创|原創|精选|精選/i.test(n))return'栏目';return'片商';};
  C.urlLooksUtility=function(u,n){var p=C.pathOf(u).toLowerCase(),t=C.strip(n);if(!p)return true;if(/(?:login|register|signup|about|contact|download|app|report|feedback|notice|privacy|terms)(?:\/|\?|$)/i.test(p))return true;if(/^(?:首页|首頁|返回|更多|搜索|登入|登录|注册|註冊|下载|下載)$/i.test(t))return true;return false;};
  C.urlLooksContent=function(u,n,ctx){var p=C.pathOf(u).toLowerCase(),t=C.strip(n);if(C.urlLooksUtility(u,t)||C.looksCategoryName(t))return false;if(/[?&](?:wd|keyword|q|s)=/i.test(p))return false;if(/\/(?:category|categories|cate|class|type|channel|tag|actor|star|model|performer)(?:\/|\?|$)/i.test(p))return false;if(/\/(?:play|video|vod|detail|movie|show|watch|archives|article|post)\//i.test(p))return true;if(/(?:play|vod|video|detail|movie|id)=\d+/i.test(p)||/\/\d{3,}(?:\.html?)?(?:\?|$)/i.test(p)||/\.html?(?:\?|$)/i.test(p))return true;if(t.length>=8&&/<img\b/i.test(C.s(ctx)))return true;return false;};
  C.extractAnchors=function(html,base,limit){var s=C.s(html),re=/<a\b([^>]*)href\s*=\s*["']([^"']+)["']([^>]*)>([\s\S]*?)<\/a>/ig,m,out=[];while((m=re.exec(s))&&out.length<(limit||500)){out.push({url:C.abs(m[2],base),inner:m[4],attrs:m[1]+' '+m[3],text:C.strip(m[4]),index:m.index});}return out;};
  C.extractNav=function(html,base){var a=C.extractAnchors(C.s(html).substring(0,Math.min(C.s(html).length,80000)),base,300),out=[],seen={},i,x,n,p,img;for(i=0;i<a.length;i++){x=a[i];n=C.clean(C.attr(x.attrs,'title')||x.text);p=C.pathOf(x.url);if(!x.url||!n||n.length>20||seen[p]||C.urlLooksUtility(x.url,n))continue;if(C.looksCategoryName(n)||/首页|首頁|分类|分類|女优|女優/i.test(n)){img=C.firstImage(x.inner,x.url);out.push({name:n,url:x.url,img:img?C.image(img,x.url):'',rawImg:img,group:C.categoryGroup(n)});seen[p]=1;}}return out;};
  C.extractCategories=function(html,base){var a=C.extractAnchors(html,base,700),out=[],seen={},i,x,n,p,img;for(i=0;i<a.length;i++){x=a[i];n=C.clean(C.attr(x.attrs,'title')||C.attr(x.attrs,'aria-label')||x.text);if(!C.looksCategoryName(n)||C.restrictedText(n))continue;p=C.pathOf(x.url);if(!x.url||seen[p+'|'+n]||C.urlLooksUtility(x.url,n))continue;img=C.firstImage(x.inner,x.url)||C.firstImage(C.context(html,x.index,500,900),x.url);out.push({name:n,url:x.url,img:img?C.image(img,x.url):'',rawImg:img,group:C.categoryGroup(n)});seen[p+'|'+n]=1;}return C.unique(out,function(v){return v.name+'|'+C.pathOf(v.url);});};
  C.extractStars=function(html,base){var a=C.extractAnchors(html,base,700),out=[],seen={},i,x,n,p,img,ctx;for(i=0;i<a.length;i++){x=a[i];img=C.firstImage(x.inner,x.url);if(!img)continue;n=C.clean(C.attr(x.attrs,'title')||C.attr(x.attrs,'aria-label')||x.text);if(!n||n.length<2||n.length>12||C.looksCategoryName(n)||C.restrictedText(n))continue;p=C.pathOf(x.url).toLowerCase();ctx=C.context(html,x.index,650,1000).toLowerCase();if(!/(?:actor|star|model|performer|nvyou|女优|女優)/i.test(p)&&!/(?:avatar|actor|star|model|performer|女优|女優|艺人|藝人)/i.test(ctx))continue;if(seen[C.pathOf(x.url)])continue;seen[C.pathOf(x.url)]=1;out.push({name:n,url:x.url,img:C.image(img,x.url),rawImg:img});}return out;};
  C.parseCards=function(html,base){var s=C.s(html),a=C.extractAnchors(s,base,1100),out=[],seen={},i,x,n,ctx,img,date,cat;for(i=0;i<a.length&&out.length<100;i++){x=a[i];ctx=C.context(s,x.index,800,1900);n=C.clean(C.attr(x.attrs,'title')||C.attr(x.attrs,'aria-label')||x.text);if(!n||n.length<4||n.length>220){var tm=ctx.match(/(?:title|alt)\s*=\s*["']([^"']{4,220})["']/i);if(tm)n=C.clean(tm[1]);}if(!C.urlLooksContent(x.url,n,ctx)||seen[C.pathOf(x.url)])continue;img=C.firstImage(x.inner,x.url)||C.firstImage(ctx,x.url);if(!img)continue;date=C.dateFrom(ctx);cat='';var cm=ctx.match(/<(?:span|a)\b[^>]*class=["'][^"']*(?:category|cate|tag|type)[^"']*["'][^>]*>([\s\S]*?)<\/(?:span|a)>/i);if(cm)cat=C.strip(cm[1]);var item={url:x.url,title:n,img:C.image(img,x.url),rawImg:img,date:date,category:cat,desc:[cat,date].filter(function(v){return!!v;}).join(' · ')};if(!C.safeItem(item))continue;seen[C.pathOf(x.url)]=1;out.push(item);}return out;};
  C.home=function(page){page=parseInt(page,10)||1;var paths=page<=1?[C.root()]:[C.root()+'?page='+page,C.root()+'page/'+page+'/',C.root()+'index_'+page+'.html'],last={ok:false,url:C.root(),html:'',posts:[]},i,r,p;for(i=0;i<paths.length;i++){r=C.request(paths[i],{route:'home',noRetry:i<paths.length-1});p=r.ok?C.parseCards(r.html,r.url):[];last={ok:r.ok,url:r.url,html:r.html,posts:p};if(p.length||page===1&&r.ok)return last;}return last;};
  C.categoryPaths=function(url,page){page=parseInt(page,10)||1;if(page<=1)return[url];var a=[],clean=C.s(url).replace(/[?#].*$/,'').replace(/\/+$/,''),q=C.s(url).indexOf('?')>=0?'&':'?';a.push(url+q+'page='+page);a.push(url+q+'p='+page);a.push(clean+'/page/'+page+'/');a.push(clean+'_'+page+'.html');return a;};
  C.category=function(url,page){var paths=C.categoryPaths(url,page),last={ok:false,url:url,html:'',posts:[]},i,r,p;for(i=0;i<paths.length;i++){r=C.request(paths[i],{route:'category',noRetry:i<paths.length-1});p=r.ok?C.parseCards(r.html,r.url):[];last={ok:r.ok,url:r.url,html:r.html,posts:p};if(p.length)return last;}return last;};
  C.searchForm=function(html,base){var re=/<form\b([^>]*)>([\s\S]*?)<\/form>/ig,m,attrs,inner,action,method,im,name;while((m=re.exec(C.s(html)))){attrs=m[1];inner=m[2];if(!/search|搜索|搜尋/i.test(attrs+' '+inner))continue;action=C.abs(C.attr(attrs,'action')||base,base);method=(C.attr(attrs,'method')||'get').toLowerCase();im=inner.match(/<input\b([^>]*)>/ig)||[];for(var i=0;i<im.length;i++){name=C.attr(im[i],'name');if(name&&/^(?:wd|keyword|keywords|q|s|search|key)$/i.test(name))return{action:action,method:method,name:name};}return{action:action,method:method,name:'wd'};}return null;};
  C.search=function(q,page){page=parseInt(page,10)||1;var home=C.request(C.root(),{route:'search-form',noRetry:true}),f=home.ok?C.searchForm(home.html,home.url):null,e=C.q(q),paths=[],sep,base,i,r,p,last={ok:false,url:C.root(),html:'',posts:[]};if(f&&f.method==='get'){sep=f.action.indexOf('?')>=0?'&':'?';paths.push(f.action+sep+encodeURIComponent(f.name)+'='+e+(page>1?'&page='+page:''));}base=C.root();paths.push(base+'?s='+e+(page>1?'&page='+page:''));paths.push(base+'?wd='+e+(page>1?'&page='+page:''));paths.push(base+'search?keyword='+e+(page>1?'&page='+page:''));paths.push(base+'search/'+e+'/'+(page>1?'page/'+page+'/':''));paths=C.unique(paths);for(i=0;i<paths.length;i++){r=C.request(paths[i],{route:'search',noRetry:i<paths.length-1});p=r.ok?C.parseCards(r.html,r.url):[];last={ok:r.ok,url:r.url,html:r.html,posts:p};if(p.length)return last;}return last;};

  C.articleBlock=function(html){var s=C.s(html),m=s.match(/<(?:article|main)\b[\s\S]*?<\/(?:article|main)>/i);if(m)return m[0];m=s.match(/<div\b[^>]*class=["'][^"']*(?:detail|video-info|vod|content|play|article|main)[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);return m?m[1]:s;};
  C.extractImages=function(raw,base){var s=C.s(raw),re=/<img\b([^>]*)>/ig,m,out=[],seen={},u;while((m=re.exec(s))&&out.length<60){u=C.attr(m[1],'data-original')||C.attr(m[1],'data-src')||C.attr(m[1],'data-lazy-src')||C.attr(m[1],'src');u=C.abs(u,base);if(!u||seen[u]||/logo|avatar|favicon|icon[-_.]|emoji|loading|placeholder|qrcode|qr-code/i.test(u))continue;seen[u]=1;out.push(u);}return out;};
  C.extractParagraphs=function(raw){var s=C.s(raw),re=/<(?:p|h2|h3|h4|blockquote|figcaption)\b[^>]*>([\s\S]*?)<\/(?:p|h2|h3|h4|blockquote|figcaption)>/ig,m,out=[],seen={},t;while((m=re.exec(s))&&out.length<50){t=C.strip(m[1]);if(!t||t.length<2||t.length>1400||/^https?:\/\//i.test(t)||/下载APP|备用网址|广告合作|商务合作|官方群|客服/i.test(t))continue;if(C.restrictedText(t)||seen[t])continue;seen[t]=1;out.push(t);}return out;};
  C.tryDecodeUrl=function(v){v=C.decode(v).replace(/\\\//g,'/');try{v=decodeURIComponent(v);}catch(e){}if(/^https?:\/\//i.test(v))return v;try{if(typeof base64Decode==='function'){var d=C.s(base64Decode(v));if(/^https?:\/\//i.test(d))return d;}}catch(e2){}return v;};
  C.extractMedia=function(html,base){var s=C.decode(html),out=[],seen={},i,re,m,u,raw,patterns=[/<(?:source|video)\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/ig,/["'](?:file|src|url|video_url|videoUrl|play_url|playUrl|hls|m3u8)["']\s*[:=]\s*["']([^"']+)["']/ig,/data-(?:url|video|src|play)\s*=\s*["']([^"']+)["']/ig,/(https?:\\?\/\\?\/[^\s"'<>]+?(?:\.m3u8|\.mp4)(?:\?[^\s"'<>]*)?)/ig];for(i=0;i<patterns.length;i++){re=patterns[i];while((m=re.exec(s))&&out.length<14){raw=m[1]||m[0];u=C.tryDecodeUrl(raw);if(!/\.m3u8|\.mp4|\.m4v|\.webm/i.test(u))continue;u=C.abs(u,base);if(!u||seen[u]||/\.jpg|\.jpeg|\.png|\.gif|\.webp/i.test(u))continue;seen[u]=1;out.push({url:u,ref:base,route:'direct'});}}var pm=s.match(/(?:var\s+)?player_[a-z0-9_]+\s*=\s*(\{[\s\S]{0,16000}?\})\s*;/i);if(pm){var mm=pm[1].match(/(?:https?:\\?\/\\?\/|[A-Za-z0-9+/]{40,}={0,2})[^"'\s<]*/g)||[];for(i=0;i<mm.length&&out.length<14;i++){u=C.tryDecodeUrl(mm[i]);if(/\.m3u8|\.mp4/i.test(u)){u=C.abs(u,base);if(!seen[u]){seen[u]=1;out.push({url:u,ref:base,route:'player-config'});}}}}return out;};
  C.extractIframes=function(html,base){var re=/<iframe\b([^>]*)>/ig,m,out=[],seen={},u;while((m=re.exec(C.s(html)))&&out.length<6){u=C.attr(m[1],'src')||C.attr(m[1],'data-src');u=C.abs(u,base);if(!u||seen[u])continue;seen[u]=1;out.push(u);}return out;};
  C.detail=function(url){var r=C.request(url,{route:'detail',timeout:12500}),h=r.html||'',block=C.articleBlock(h),title=C.meta(h,'og:title'),m;if(!title){m=h.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);title=m?C.strip(m[1]):'';}title=C.clean(title)||'溏心次元';if(C.restrictedText(title))return{ok:false,blocked:true,url:r.url,title:title,cover:'',date:'',categories:[],images:[],paragraphs:[],media:[],iframes:[],related:[]};var cover=C.meta(h,'og:image')||C.firstImage(block,r.url),date=C.dateFrom(h),cats=C.extractCategories(h,r.url).slice(0,18),imgs=C.extractImages(block,r.url),paras=C.extractParagraphs(block),media=C.extractMedia(h,r.url),ifr=C.extractIframes(h,r.url),related=C.parseCards(h,r.url),i;related=related.filter(function(v){return C.pathOf(v.url)!==C.pathOf(r.url);});for(i=0;i<ifr.length&&media.length<14;i++){var ih=C.rawFetch(ifr[i],{timeout:7500,ref:r.url}),im=C.extractMedia(ih,ifr[i]),j;for(j=0;j<im.length;j++){im[j].route='iframe';media.push(im[j]);}}media=C.unique(media,function(v){return v.url;});var x={ok:r.ok,url:r.url,title:title,cover:cover,date:date,categories:cats,images:imgs,paragraphs:paras,media:media,iframes:ifr,related:C.safeList(related).slice(0,18)};C.diag(r.ok?'ok':'parse','detail',r.url,r.ok?'':'detail invalid',{images:imgs.length,media:media.length,paragraphs:paras.length,categories:cats.length,iframes:ifr.length});return x;};
  C.resolvePlay=function(url){var x=C.detail(url),m=x.media||[],names=[],urls=[],headers=[],i;if(x.blocked)return'toast://该条目未在本程序中开放';if(m.length===1){C.diag('play','direct-'+m[0].route,m[0].url,'');return C.video(m[0].url,m[0].ref||x.url);}if(m.length>1){for(i=0;i<m.length&&i<10;i++){urls.push(m[i].url);names.push((m[i].route==='iframe'?'内嵌':'线路')+' '+(i+1));headers.push({'Referer':m[i].ref||x.url,'User-Agent':C.ua});}C.diag('play','multi-direct',x.url,'',{count:urls.length});return JSON.stringify({urls:urls,names:names,headers:headers});}C.diag('play','video-sniff',x.url,'no structured media');return'video://'+x.url;};
  C.playMedia=function(media,ref){var m=media||[],names=[],urls=[],headers=[],i;if(m.length===1)return C.video(m[0].url,m[0].ref||ref);if(m.length>1){for(i=0;i<m.length&&i<10;i++){urls.push(m[i].url);names.push((m[i].route==='iframe'?'内嵌':'线路')+' '+(i+1));headers.push({'Referer':m[i].ref||ref||C.root(),'User-Agent':C.ua});}return JSON.stringify({urls:urls,names:names,headers:headers});}return'';};

  C.addHistory=function(p){if(!C.safeItem(p))return;var a=C.readList(C.historyKey),out=[p],i;for(i=0;i<a.length&&out.length<C.maxHistory;i++)if(C.pathOf(a[i].url)!==C.pathOf(p.url))out.push(a[i]);C.writeList(C.historyKey,out);};
  C.isFavorite=function(url){var a=C.readList(C.favoriteKey),i;for(i=0;i<a.length;i++)if(C.pathOf(a[i].url)===C.pathOf(url))return true;return false;};
  C.toggleFavorite=function(p){if(!C.safeItem(p))return false;var a=C.readList(C.favoriteKey),out=[],found=false,i;for(i=0;i<a.length;i++){if(C.pathOf(a[i].url)===C.pathOf(p.url)){found=true;continue;}out.push(a[i]);}if(!found)out.unshift(p);if(out.length>C.maxFavorites)out=out.slice(0,C.maxFavorites);C.writeList(C.favoriteKey,out);return!found;};
  C.clearHistory=function(){C.writeList(C.historyKey,[]);};
  C.clearFavorites=function(){C.writeList(C.favoriteKey,[]);};
  return C;
})();


/* module: runtimeBase (apps/video/tangxincyuan/releases/0.1.0-test.1/runtime.js) */
/* 溏心次元 Remote Runtime 0.1.0-test.1 */
var TxcyRemoteRuntime=(function(){
  var R={version:'0.1.0-test.1',build:10101};
  var AS='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/tangxincyuan/assets/';
  function add(d,x){d.push(x);}
  function title(t){try{setPageTitle(t);}catch(e){}}
  function line(d){add(d,{col_type:'line'});}
  function heading(d,t,desc){add(d,{title:'‘‘’’<b>'+t+'</b>',desc:desc||'',col_type:'rich_text',url:'hiker://empty',extra:{lineVisible:false}});}
  function empty(d,t,desc){add(d,{title:t,desc:desc||'',pic_url:AS+'icon.svg',col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});}
  function postCard(p){return{title:p.title||'溏心次元',desc:p.desc||p.category||'视频内容',pic_url:p.img||AS+'icon.svg',url:TxcyCore.page('txcyDetail',{post_url:p.url}),col_type:'movie_2',extra:{id:'txcy_post_'+TxcyCore.hash(p.url),lineVisible:false}};}
  function renderPosts(d,a,limit){var i,n=limit||a.length;for(i=0;i<a.length&&i<n;i++)add(d,postCard(a[i]));}
  function searchInputUrl(){return"(function(){var q=String(input||'').trim();return 'hiker://page/txcySearch?rule='+encodeURIComponent('"+TxcyCore.ruleTitle()+"')+'&simple=true&q='+encodeURIComponent(q);})()";}
  function safeSearch(q){return q&&!TxcyCore.restrictedText(q);}
  function categoryItem(x){if(x.img)return{title:x.name,pic_url:x.img,col_type:'pic_3_square',url:TxcyCore.page('txcyFeed',{cat_url:x.url,cat_name:x.name}),extra:{lineVisible:false}};return{title:x.name,col_type:'text_3',url:TxcyCore.page('txcyFeed',{cat_url:x.url,cat_name:x.name}),extra:{lineVisible:false}};}
  function starItem(x){return{title:x.name,pic_url:x.img||AS+'icon.svg',col_type:'icon_4',url:TxcyCore.page('txcyFeed',{cat_url:x.url,cat_name:x.name}),extra:{lineVisible:false}};}
  function classify(a){var g={栏目:[],系列:[],片商:[],女优:[]},i,k;for(i=0;i<a.length;i++){k=a[i].group||TxcyCore.categoryGroup(a[i].name);if(!g[k])g[k]=[];g[k].push(a[i]);}return g;}

  R.home=function(){var p=TxcyCore.pageNo(),d=[],r,cats=[],stars=[],nav=[],i;if(p===1){title('溏心次元');add(d,{title:'溏心次元',desc:'分类全览 · 女优专题 · 视频播放 · 本地收藏',pic_url:AS+'icon.svg',url:TxcyCore.page('txcySettings'),col_type:'movie_1_left_pic',extra:{lineVisible:false}});add(d,{title:'搜索内容',desc:'输入关键词搜索当前站点',col_type:'input',url:searchInputUrl(),extra:{defaultValue:''}});add(d,{title:'▦\n分类',col_type:'text_4',url:TxcyCore.page('txcyHub')});add(d,{title:'◎\n女优',col_type:'text_4',url:TxcyCore.page('txcyStars')});add(d,{title:'★\n收藏',col_type:'text_4',url:TxcyCore.page('txcyFavorites')});add(d,{title:'◷\n历史',col_type:'text_4',url:TxcyCore.page('txcyHistory')});}
    r=TxcyCore.home(p);if(p===1&&r.ok){nav=TxcyCore.extractNav(r.html,r.url);cats=TxcyCore.extractCategories(r.html,r.url);stars=TxcyCore.extractStars(r.html,r.url);if(nav.length){heading(d,'主导航','来自当前官网页面');for(i=0;i<nav.length&&i<10;i++)add(d,{title:nav[i].name,col_type:'scroll_button',url:/女优|女優/.test(nav[i].name)?TxcyCore.page('txcyStars'):TxcyCore.page('txcyFeed',{cat_url:nav[i].url,cat_name:nav[i].name})});}if(stars.length){heading(d,'热门女优','优先还原官网头像入口');for(i=0;i<stars.length&&i<12;i++)add(d,starItem(stars[i]));}if(cats.length){heading(d,'分类频道','系列、栏目与片商统一收进分类中心');for(i=0;i<cats.length&&i<12;i++)add(d,categoryItem(cats[i]));add(d,{title:'查看全部分类',desc:'展开完整分类与片商',col_type:'text_center_1',url:TxcyCore.page('txcyHub'),extra:{lineVisible:false}});}heading(d,'最新内容',r.posts.length?'已识别 '+r.posts.length+' 条':'等待站点 Parser 识别');}
    renderPosts(d,r.posts);if(!r.posts.length&&p===1)empty(d,'暂未识别到视频卡片','请进入“设置与诊断”查看首页 HTML、分类、女优与媒体解析计数。');setResult(d);};

  R.categoryHub=function(){title('分类中心');var d=[],r=TxcyCore.request(TxcyCore.root(),{route:'hub'}),a=r.ok?TxcyCore.extractCategories(r.html,r.url):[],g=classify(a),order=['栏目','系列','片商'],i,j,k;add(d,{title:'分类中心',desc:a.length?'已识别 '+a.length+' 个官网分类':'等待官网分类结构',pic_url:AS+'icon.svg',col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});if(!a.length){empty(d,'暂未解析到分类','当前环境无法直接访问源站；首版采用动态分类 Parser，实机后再锁定专用 DOM Adapter。');setResult(d);return;}for(i=0;i<order.length;i++){k=order[i];if(!g[k]||!g[k].length)continue;heading(d,k,k==='栏目'?'麻豆原创、代理节目、节目企划等':k==='系列'?'MD / MDS / MDX / MDXS / MDL 等系列':'麻豆、果冻、皇家华人、SWAG 等片商专题');for(j=0;j<g[k].length;j++)add(d,categoryItem(g[k][j]));line(d);}setResult(d);};
  R.stars=function(){title('女优广场');var d=[],r=TxcyCore.request(TxcyCore.root(),{route:'stars'}),a=r.ok?TxcyCore.extractStars(r.html,r.url):[],i;add(d,{title:'女优广场',desc:a.length?'已识别 '+a.length+' 位':'等待官网人物结构',pic_url:AS+'icon.svg',col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});for(i=0;i<a.length;i++)add(d,starItem(a[i]));if(!a.length)empty(d,'暂未识别到女优入口','实机首轮重点确认头像链接和人物列表 URL 结构。');setResult(d);};
  R.categoryFeed=function(){var u=TxcyCore.param('cat_url',TxcyCore.root()),n=TxcyCore.param('cat_name','分类'),p=TxcyCore.pageNo(),d=[],r;if(TxcyCore.restrictedText(n)){empty(d,'该分类未在本程序开放','');setResult(d);return;}title(n);if(p===1){add(d,{title:'‹ 分类中心',col_type:'scroll_button',url:TxcyCore.page('txcyHub')});add(d,{title:n,desc:'按官网分类页加载 · 支持自动分页',pic_url:AS+'icon.svg',col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});}r=TxcyCore.category(u,p);renderPosts(d,r.posts);if(!r.posts.length&&p===1)empty(d,'该分类暂无可识别内容','可能需要根据实机页面确认分页或卡片 DOM。');setResult(d);};

  R.searchPage=function(){var q=TxcyCore.param('q',''),p=TxcyCore.pageNo(),d=[],r;title(q?'搜索 · '+q:'搜索');if(p===1){add(d,{title:'搜索溏心次元',desc:q||'输入片名、系列、片商或女优关键词',col_type:'input',url:searchInputUrl(),extra:{defaultValue:q}});if(!q){heading(d,'搜索说明','优先读取官网搜索表单，再有限尝试常见搜索路由。');setResult(d);return;}}if(!safeSearch(q)){empty(d,'该关键词未开放搜索','请换一个普通关键词。');setResult(d);return;}r=TxcyCore.search(q,p);renderPosts(d,r.posts);if(!r.posts.length&&p===1)empty(d,'没有匹配结果','若官网搜索实际使用 POST/AJAX，下一版根据实机诊断补专用 SearchAdapter。');setResult(d);};
  R.search=function(){var q='';try{q=String(MY_KEYWORD||'');}catch(e){q=TxcyCore.param('q','');}var d=[];if(!safeSearch(q)){empty(d,'该关键词未开放搜索','');setResult(d);return;}var r=TxcyCore.search(q,TxcyCore.pageNo());renderPosts(d,r.posts);if(!r.posts.length&&TxcyCore.pageNo()===1)empty(d,'没有匹配结果','');setResult(d);};

  R.detail=function(){var u=TxcyCore.param('post_url',''),d=[],x,i,ds,media;if(!u){empty(d,'缺少详情地址','请从列表重新进入。');setResult(d);return;}x=TxcyCore.detail(u);title(x.title||'溏心次元');if(x.blocked){empty(d,'该条目未在本程序开放','返回列表继续浏览其它内容。');setResult(d);return;}if(!x.ok){empty(d,'详情读取失败','当前域名、页面验证或详情 Parser 暂未通过。');setResult(d);return;}ds=[x.categories.length?x.categories[0].name:'',x.date].filter(function(v){return!!v;}).join(' · ');TxcyCore.addHistory({url:x.url,title:x.title,img:TxcyCore.image(x.cover,x.url),rawImg:x.cover,desc:ds,category:x.categories.length?x.categories[0].name:''});add(d,{title:x.title,desc:ds||'溏心次元',pic_url:TxcyCore.image(x.cover,x.url)||AS+'icon.svg',url:'hiker://empty',col_type:'movie_1_left_pic',extra:{lineVisible:false}});
    if(x.media.length){media=JSON.stringify(x.media);add(d,{title:'▶ 立即播放',desc:x.media.length===1?'已提取结构化播放地址':'可选 '+x.media.length+' 条播放线路',col_type:'text_center_1',url:$(media,x.url).lazyRule(function(boot,m,ref){require(boot,{headers:{'Cache-Control':'no-cache'}},10101);TxcyBoot.loadOnly();var a=[];try{a=JSON.parse(m)||[];}catch(e){}var r=TxcyCore.playMedia(a,ref);return r||TxcyCore.resolvePlay(ref);},TxcyCore.bootstrap,media,x.url),extra:{id:'txcy_play_'+TxcyCore.hash(x.url),lineVisible:false}});}else{add(d,{title:'▶ 尝试播放',desc:x.iframes.length?'检测到网页播放器：结构化解析失败后使用视频嗅探':'暂未识别直链：点击进入嗅探兜底',col_type:'text_center_1',url:$(x.url).lazyRule(function(boot,target){require(boot,{headers:{'Cache-Control':'no-cache'}},10101);TxcyBoot.loadOnly();return TxcyCore.resolvePlay(target);},TxcyCore.bootstrap,x.url),extra:{lineVisible:false}});}line(d);
    add(d,{title:TxcyCore.isFavorite(x.url)?'★ 已收藏':'☆ 收藏',col_type:'text_3',url:$(x.url,x.title,x.cover,ds,x.categories.length?x.categories[0].name:'').lazyRule(function(boot,target,tt,cv,desc,cat){require(boot,{headers:{'Cache-Control':'no-cache'}},10101);TxcyBoot.loadOnly();var on=TxcyCore.toggleFavorite({url:target,title:tt,rawImg:cv,img:TxcyCore.image(cv,target),desc:desc,category:cat});refreshPage(false);return'toast://'+(on?'已加入收藏':'已取消收藏');},TxcyCore.bootstrap,x.url,x.title,x.cover,ds,x.categories.length?x.categories[0].name:''),extra:{lineVisible:false}});add(d,{title:'🌐 原网页',col_type:'text_3',url:x.url,extra:{lineVisible:false}});add(d,{title:'⚙ 设置',col_type:'text_3',url:TxcyCore.page('txcySettings'),extra:{lineVisible:false}});
    if(x.categories.length){heading(d,'分类标签','');for(i=0;i<x.categories.length&&i<12;i++)add(d,{title:x.categories[i].name,col_type:'scroll_button',url:TxcyCore.page('txcyFeed',{cat_url:x.categories[i].url,cat_name:x.categories[i].name})});}
    if(x.paragraphs.length){heading(d,'简介与信息','');for(i=0;i<x.paragraphs.length&&i<30;i++)add(d,{title:x.paragraphs[i],col_type:'rich_text',url:'hiker://empty',extra:{lineVisible:false}});}
    if(x.images.length>1){heading(d,'相关图片','共 '+x.images.length+' 张');for(i=0;i<x.images.length&&i<30;i++)add(d,{title:'',pic_url:TxcyCore.image(x.images[i],x.url),col_type:'pic_1_full',url:x.images[i],extra:{lineVisible:false}});}
    if(x.related.length){heading(d,'相关推荐','');renderPosts(d,x.related,14);}setResult(d);};

  R.favorites=function(){title('本地收藏');var d=[],a=TxcyCore.safeList(TxcyCore.readList(TxcyCore.favoriteKey));add(d,{title:'我的收藏',desc:a.length+' 项 · 仅保存在本机',pic_url:AS+'icon.svg',col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});renderPosts(d,a);if(!a.length)empty(d,'还没有收藏','从详情页点击“收藏”。');setResult(d);};
  R.history=function(){title('浏览历史');var d=[],a=TxcyCore.safeList(TxcyCore.readList(TxcyCore.historyKey));add(d,{title:'最近浏览',desc:a.length+' 项 · 进入详情页自动记录',pic_url:AS+'icon.svg',col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});renderPosts(d,a);if(!a.length)empty(d,'暂无历史','浏览详情后会自动记录。');setResult(d);};

  R.settings=function(){title('设置与诊断');var d=[],root=TxcyCore.root(),probe=TxcyCore.request(root,{route:'settings-probe',noRetry:true}),posts=probe.ok?TxcyCore.parseCards(probe.html,probe.url):[],cats=probe.ok?TxcyCore.extractCategories(probe.html,probe.url):[],stars=probe.ok?TxcyCore.extractStars(probe.html,probe.url):[],nav=probe.ok?TxcyCore.extractNav(probe.html,probe.url):[],diag=TxcyCore.lastDiag();add(d,{title:'溏心次元 · Test',desc:R.version+' · Build '+R.build,pic_url:AS+'icon.svg',col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});heading(d,'站点状态','');add(d,{title:'当前入口',desc:root,col_type:'text_1',url:'hiker://empty'});add(d,{title:'首页探测',desc:(probe.ok?'可访问':'不可访问')+' · HTML '+(probe.html?probe.html.length:0)+' · 视频 '+posts.length+' · 分类 '+cats.length+' · 女优 '+stars.length+' · 导航 '+nav.length,col_type:'text_1',url:'hiker://empty'});add(d,{title:'重新探测站点',desc:'验证当前入口，并尝试从页面发现备用溏心域名',col_type:'text_1',url:$(root).lazyRule(function(boot){require(boot,{headers:{'Cache-Control':'no-cache'}},10101);TxcyBoot.loadOnly();var x=TxcyCore.discoverRoot(true);refreshPage(false);return'toast://'+(x.ok?'当前可用：'+x.root:'暂未找到可用入口');},TxcyCore.bootstrap)});heading(d,'本地数据','');add(d,{title:'清空浏览历史',desc:TxcyCore.readList(TxcyCore.historyKey).length+' 项',col_type:'text_1',url:$(root).lazyRule(function(boot){require(boot,{headers:{'Cache-Control':'no-cache'}},10101);TxcyBoot.loadOnly();TxcyCore.clearHistory();refreshPage(false);return'toast://历史已清空';},TxcyCore.bootstrap)});add(d,{title:'清空本地收藏',desc:TxcyCore.readList(TxcyCore.favoriteKey).length+' 项',col_type:'text_1',url:$(root).lazyRule(function(boot){require(boot,{headers:{'Cache-Control':'no-cache'}},10101);TxcyBoot.loadOnly();TxcyCore.clearFavorites();refreshPage(false);return'toast://收藏已清空';},TxcyCore.bootstrap)});heading(d,'最近诊断','');add(d,{title:diag.stage||'暂无诊断',desc:[diag.route||'',diag.error||'',diag.extra?JSON.stringify(diag.extra):''].filter(function(v){return!!v;}).join(' · '),col_type:'long_text',url:'hiker://empty'});heading(d,'版本','');add(d,{title:'检查 Test 更新',desc:'只检查，不自动切换',col_type:'text_1',url:$(TxcyCore.bootstrap).lazyRule(function(boot){require(boot,{headers:{'Cache-Control':'no-cache'}},10101);var r=TxcyBoot.check();return'toast://'+(r&&r.message?r.message:'检查完成');},TxcyCore.bootstrap)});setResult(d);};

  R.module=function(){return R;};
  return R;
})();


/* module: corePatch3 (apps/video/tangxincyuan/releases/0.1.0-test.3/core_patch.js) */
/* 溏心次元 0.1.0-test.3 Core patch: same-rule routing + loose HTML diagnostics */
(function(){
  if(typeof TxcyCore==='undefined')throw new Error('Txcy Test3 core preflight failed');
  var C=TxcyCore;
  C.version='0.1.0-test.3';
  C.build=10103;
  C.bootstrap='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/tangxincyuan/bootstrap_test_v3_b10103.js?v=10103';
  C.fetchDiagKey='txcy_fetch_diag_v3';

  /* Inside the current mini-app, rule=&simple=true is the proven Hiker same-rule route.
     Encoding a Chinese rule title into rule= made Hiker look for the literal %E6... name. */
  C.ruleTitle=function(){return'';};
  C.page=function(path,params){
    var a=['rule=','simple=true'],k;params=params||{};
    for(k in params)if(params.hasOwnProperty(k)&&params[k]!==undefined&&params[k]!==null&&C.s(params[k])!=='')a.push(encodeURIComponent(k)+'='+encodeURIComponent(C.s(params[k])));
    return'hiker://page/'+path+'?'+a.join('&');
  };

  C.fetchDiag=function(){try{return JSON.parse(getItem(C.fetchDiagKey,'{}'))||{};}catch(e){return{};}};
  C.saveFetchDiag=function(url,body,error){
    var s=C.s(body),title='',plain='',m;
    try{m=s.match(/<title[^>]*>([\s\S]*?)<\/title>/i);title=m?C.strip(m[1]):'';}catch(e0){}
    try{plain=C.strip(s.substring(0,Math.min(s.length,12000))).substring(0,220);}catch(e1){}
    var x={time:new Date().getTime(),url:C.s(url),len:s.length,title:title,head:plain,error:C.s(error),html:/<(?:html|body|div|a|script|img)\b/i.test(s),challenge:/just a moment|cf-chl-|captcha|cloudflare/i.test(s)};
    try{setItem(C.fetchDiagKey,JSON.stringify(x));}catch(e2){}
    return x;
  };
  C.looksUsableHtml=function(body){
    var s=C.s(body),l=s.toLowerCase();
    if(s.length<300)return false;
    if(l.indexOf('just a moment')>=0||l.indexOf('cf-chl-')>=0||l.indexOf('captcha')>=0&&s.length<12000)return false;
    return /<(?:html|body|main|section|div|a|script|img)\b/i.test(s);
  };

  C.rawFetch=function(url,opt){
    opt=opt||{};var s='';
    try{
      s=C.s(fetch(url,{timeout:opt.timeout||10000,headers:C.headers(opt.ref||url,opt.accept),redirect:true}));
      C.saveFetchDiag(url,s,'');
      return s;
    }catch(e){
      C.saveFetchDiag(url,'',C.s(e));
      C.diag('request','fetch',url,C.s(e));
      return'';
    }
  };

  var oldRequest=C.request;
  C.request=function(pathOrUrl,opt){
    opt=opt||{};var r=oldRequest(pathOrUrl,opt);
    if(r&&!r.ok&&C.looksUsableHtml(r.html)){
      r.ok=true;r.loose=true;
      C.diag('ok-loose',opt.route||'html',r.url,'',{len:C.s(r.html).length});
    }
    return r;
  };

  var strictParse=C.parseCards;
  C.parseCards=function(html,base){
    var a=strictParse(html,base);if(a&&a.length)return a;
    var s=C.s(html),links=C.extractAnchors(s,base,1500),out=[],seen={},i,x,ctx,img,title,p,im,am,item;
    for(i=0;i<links.length&&out.length<100;i++){
      x=links[i];p=C.pathOf(x.url).toLowerCase();
      if(!x.url||seen[p]||C.urlLooksUtility(x.url,x.text)||C.looksCategoryName(x.text))continue;
      if(/\/(?:category|categories|cate|class|type|channel|tag|actor|star|model|performer|author)(?:\/|\?|$)/i.test(p))continue;
      ctx=C.context(s,x.index,650,1500);img=C.firstImage(x.inner,x.url)||C.firstImage(ctx,x.url);if(!img)continue;
      title=C.clean(C.attr(x.attrs,'title')||C.attr(x.attrs,'aria-label')||x.text);
      if(!title||title.length<4){im=x.inner.match(/<img\b([^>]*)>/i);if(im)title=C.clean(C.attr(im[1],'alt')||C.attr(im[1],'title'));}
      if(!title||title.length<4){am=ctx.match(/<(?:h2|h3|h4|p|span)[^>]*>([^<>]{4,180})<\/(?:h2|h3|h4|p|span)>/i);if(am)title=C.clean(am[1]);}
      if(!title||title.length<4||title.length>220||C.restrictedText(title))continue;
      if(C.origin(x.url)===C.origin(base)&&C.pathOf(x.url).replace(/[?#].*$/,'')===C.pathOf(base).replace(/[?#].*$/,''))continue;
      item={url:x.url,title:title,img:C.image(img,x.url),rawImg:img,date:C.dateFrom(ctx),category:'',desc:C.dateFrom(ctx)};
      if(!C.safeItem(item))continue;seen[p]=1;out.push(item);
    }
    return out;
  };

  C.module=function(){return C;};
})();

/* module: runtimePatch3 (apps/video/tangxincyuan/releases/0.1.0-test.3/runtime_patch.js) */
/* 溏心次元 0.1.0-test.3 Runtime patch: usable navigation + visible diagnostics */
(function(){
  if(typeof TxcyRemoteRuntime==='undefined'||typeof TxcyCore==='undefined')throw new Error('Txcy Test3 runtime preflight failed');
  var R=TxcyRemoteRuntime,C=TxcyCore,ICON='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/tangxincyuan/assets/icon.svg?v=202608233';
  R.version='0.1.0-test.3';R.build=10103;
  function add(d,x){d.push(x);}function pageTitle(t){try{setPageTitle(t);}catch(e){}}
  function heading(d,t,desc){add(d,{title:'‘‘’’<b>'+t+'</b>',desc:desc||'',col_type:'rich_text',url:'hiker://empty',extra:{lineVisible:false}});}
  function searchUrl(){return"(function(){var q=String(input||'').trim();return 'hiker://page/txcySearch?rule=&simple=true&q='+encodeURIComponent(q);})()";}
  function postCard(p){return{title:p.title||'内容',desc:p.desc||p.category||'',pic_url:p.img||ICON,url:C.page('txcyDetail',{post_url:p.url}),col_type:'movie_2',extra:{id:'txcy_post_'+C.hash(p.url),lineVisible:false}};}
  function catCard(x){return{title:x.name,pic_url:x.img||'',col_type:x.img?'pic_3_square':'flex_button',url:C.page('txcyFeed',{cat_url:x.url,cat_name:x.name}),extra:{lineVisible:false}};}
  function personCard(x){return{title:x.name,pic_url:x.img||ICON,col_type:'icon_4',url:C.page('txcyFeed',{cat_url:x.url,cat_name:x.name}),extra:{lineVisible:false}};}
  function renderPosts(d,a,n){n=n||a.length;for(var i=0;i<a.length&&i<n;i++)add(d,postCard(a[i]));}
  function diagText(r,cats,stars,nav){var fd=C.fetchDiag?C.fetchDiag():{},a=[];a.push('请求：'+(r&&r.ok?'已取得页面':'失败'));a.push('HTML：'+(r&&r.html?r.html.length:0));a.push('内容卡：'+(r&&r.posts?r.posts.length:0));a.push('分类：'+(cats?cats.length:0));a.push('人物：'+(stars?stars.length:0));a.push('导航：'+(nav?nav.length:0));if(fd.title)a.push('网页标题：'+fd.title);if(fd.error)a.push('请求错误：'+fd.error);if(fd.head)a.push('页面摘要：'+fd.head);return a.join('\n');}

  R.home=function(){
    var p=C.pageNo(),d=[],r,cats=[],stars=[],nav=[],i;
    if(p===1){
      pageTitle('溏心次元');
      add(d,{title:'溏心次元',desc:'分类 · 人物 · 搜索 · 收藏',pic_url:ICON,url:C.page('txcySettings'),col_type:'movie_1_left_pic',extra:{lineVisible:false}});
      add(d,{title:'搜索内容',desc:'输入关键词搜索当前站点',col_type:'input',url:searchUrl(),extra:{defaultValue:''}});
      add(d,{title:'▦ 分类',col_type:'text_4',url:C.page('txcyHub')});
      add(d,{title:'◎ 人物',col_type:'text_4',url:C.page('txcyStars')});
      add(d,{title:'★ 收藏',col_type:'text_4',url:C.page('txcyFavorites')});
      add(d,{title:'◷ 历史',col_type:'text_4',url:C.page('txcyHistory')});
    }
    r=C.home(p);
    if(p===1&&r&&r.html){nav=C.extractNav(r.html,r.url);cats=C.extractCategories(r.html,r.url);stars=C.extractStars(r.html,r.url);}
    if(p===1&&nav.length){heading(d,'主导航','从当前网页实时识别');for(i=0;i<nav.length&&i<12;i++)add(d,{title:nav[i].name,col_type:'scroll_button',url:/女优|女優|人物|演员|演員/.test(nav[i].name)?C.page('txcyStars'):C.page('txcyFeed',{cat_url:nav[i].url,cat_name:nav[i].name})});}
    if(p===1&&stars.length){heading(d,'热门人物','头像入口');for(i=0;i<stars.length&&i<12;i++)add(d,personCard(stars[i]));}
    if(p===1&&cats.length){heading(d,'分类频道','栏目、系列与片商');for(i=0;i<cats.length&&i<12;i++)add(d,catCard(cats[i]));add(d,{title:'查看全部分类',col_type:'text_center_1',url:C.page('txcyHub'),extra:{lineVisible:false}});}
    if(p===1)heading(d,'最新内容',r&&r.posts&&r.posts.length?'已识别 '+r.posts.length+' 条':'正在锁定真实页面结构');
    renderPosts(d,(r&&r.posts)||[]);
    if(p===1&&(!r||!r.posts||!r.posts.length)){
      add(d,{title:'当前首页解析诊断',desc:diagText(r,cats,stars,nav),col_type:'long_text',url:'hiker://empty',extra:{lineVisible:false}});
      add(d,{title:'设置与诊断',col_type:'text_2',url:C.page('txcySettings'),extra:{lineVisible:false}});
      add(d,{title:'打开当前网页',col_type:'text_2',url:'x5://'+C.root(),extra:{lineVisible:false}});
    }
    setResult(d);
  };

  R.stars=function(){
    pageTitle('人物中心');var d=[],r=C.request(C.root(),{route:'people3',noRetry:true}),a=r.ok?C.extractStars(r.html,r.url):[],i;
    add(d,{title:'人物中心',desc:a.length?'已识别 '+a.length+' 位':'等待锁定人物节点',pic_url:ICON,col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});
    for(i=0;i<a.length;i++)add(d,personCard(a[i]));
    if(!a.length)add(d,{title:'人物结构暂未识别',desc:diagText({ok:r.ok,html:r.html,posts:[]},[],a,[]),col_type:'long_text',url:'hiker://empty'});
    setResult(d);
  };

  R.categoryFeed=function(){
    var u=C.param('cat_url',C.root()),n=C.param('cat_name','分类'),p=C.pageNo(),d=[],r;
    if(C.restrictedText(n)){add(d,{title:'该分类未开放',col_type:'text_center_1',url:'hiker://empty'});setResult(d);return;}
    pageTitle(n);if(p===1){add(d,{title:'‹ 分类中心',col_type:'scroll_button',url:C.page('txcyHub')});add(d,{title:n,desc:'按当前网页分类加载',pic_url:ICON,col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});}
    r=C.category(u,p);renderPosts(d,r.posts||[]);
    if(p===1&&(!r.posts||!r.posts.length))add(d,{title:'该分类暂未识别到内容',desc:diagText(r,[],[],[]),col_type:'long_text',url:'hiker://empty'});
    setResult(d);
  };

  R.searchPage=function(){
    var q=C.param('q',''),p=C.pageNo(),d=[],r;pageTitle(q?'搜索 · '+q:'搜索');
    if(p===1){add(d,{title:'搜索溏心次元',desc:q||'输入关键词',col_type:'input',url:searchUrl(),extra:{defaultValue:q}});if(!q){add(d,{title:'搜索提示',desc:'输入关键词后开始搜索；若官网使用动态接口，诊断会显示返回页面信息。',col_type:'long_text',url:'hiker://empty'});setResult(d);return;}}
    if(C.restrictedText(q)){add(d,{title:'该关键词未开放搜索',col_type:'text_center_1',url:'hiker://empty'});setResult(d);return;}
    r=C.search(q,p);renderPosts(d,r.posts||[]);if(p===1&&(!r.posts||!r.posts.length))add(d,{title:'暂无匹配结果',desc:diagText(r,[],[],[]),col_type:'long_text',url:'hiker://empty'});setResult(d);
  };

  R.settings=function(){
    pageTitle('设置与诊断');var d=[],root=C.root(),probe=C.request(root,{route:'settings3',noRetry:true}),posts=probe.ok?C.parseCards(probe.html,probe.url):[],cats=probe.ok?C.extractCategories(probe.html,probe.url):[],stars=probe.ok?C.extractStars(probe.html,probe.url):[],nav=probe.ok?C.extractNav(probe.html,probe.url):[],fd=C.fetchDiag?C.fetchDiag():{},last=C.lastDiag();
    add(d,{title:'溏心次元 · Test3',desc:R.version+' · Build '+R.build+' · CDN Direct',pic_url:ICON,col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});
    heading(d,'站点状态','下一轮精确适配所需的实机事实');
    add(d,{title:'当前入口',desc:root,col_type:'long_text',url:'hiker://empty'});
    add(d,{title:'首页探测',desc:diagText({ok:probe.ok,html:probe.html,posts:posts},cats,stars,nav),col_type:'long_text',url:'hiker://empty'});
    if(fd.url)add(d,{title:'最近请求',desc:fd.url+'\n长度 '+(fd.len||0)+(fd.title?'\n标题 '+fd.title:'')+(fd.head?'\n摘要 '+fd.head:'')+(fd.error?'\n错误 '+fd.error:''),col_type:'long_text',url:'hiker://empty'});
    if(last&&last.stage)add(d,{title:'最近 Core 诊断',desc:[last.stage,last.route,last.error,last.extra?JSON.stringify(last.extra):''].filter(function(v){return!!v;}).join(' · '),col_type:'long_text',url:'hiker://empty'});
    add(d,{title:'打开当前网页',col_type:'text_center_1',url:'x5://'+root,extra:{lineVisible:false}});
    setResult(d);
  };

  R.module=function(){return R;};
})();

/* module: coreSessionPatch4 (apps/video/tangxincyuan/releases/0.1.0-test.4/core_session_patch.js) */
/* 溏心次元 0.1.0-test.4 Core patch: Cloudflare/X5 session bridge */
(function(){
  if(typeof TxcyCore==='undefined')throw new Error('Txcy Test4 core preflight failed');
  var C=TxcyCore;
  C.version='0.1.0-test.4';
  C.build=10104;
  C.bootstrap='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/tangxincyuan/bootstrap_test_v4_b10104.js?v=10104';
  C.cfSessionKey='txcy_cf_session_v4';
  C.fetchDiagKey='txcy_fetch_diag_v4';
  try{if(typeof MOBILE_UA!=='undefined'&&MOBILE_UA)C.ua=String(MOBILE_UA);}catch(e0){}

  C.liveCookie=function(){
    var root=C.root(),cookie='';
    try{cookie=C.clean(getCookie(root));}catch(e1){}
    if(!cookie){try{cookie=C.clean(getCookie(C.origin(root)+'/'));}catch(e2){}}
    return cookie;
  };
  C.cookieFingerprint=function(cookie){
    cookie=C.clean(cookie===undefined?C.liveCookie():cookie);
    if(!cookie)return'none';
    return 'c'+C.hash(cookie+'|'+cookie.length)+'l'+cookie.length;
  };
  C.cookieSummary=function(cookie){
    cookie=C.clean(cookie===undefined?C.liveCookie():cookie);
    var names=[],seen={},parts=cookie?cookie.split(';'):[],i,n;
    for(i=0;i<parts.length;i++){
      n=C.trim(parts[i]).split('=')[0];
      if(n&&!seen[n]){seen[n]=1;names.push(n);}
    }
    return {hasCookie:!!cookie,hasClearance:/(?:^|;\s*)cf_clearance=/i.test(cookie),count:names.length,names:names.slice(0,12),fingerprint:C.cookieFingerprint(cookie)};
  };
  C.readCfState=function(){try{return JSON.parse(getItem(C.cfSessionKey,'{}'))||{};}catch(e){return{};}};
  C.writeCfState=function(x){try{setItem(C.cfSessionKey,JSON.stringify(x||{}));}catch(e){}return x||{};};

  C.isChallengePage=function(body){
    var s=C.s(body),l=s.toLowerCase();
    if(!s)return false;
    return /正在进行安全验证|安全服务防护恶意自动程序|验证您不是自动程序|完成以下操作以确认您是真人|ray id/i.test(s)
      || l.indexOf('just a moment')>=0
      || l.indexOf('cf-chl-')>=0
      || l.indexOf('challenge-platform')>=0
      || l.indexOf('turnstile')>=0
      || (l.indexOf('cloudflare')>=0&&/验证|verification|challenge|security/i.test(s));
  };

  C.fetchDiag=function(){try{return JSON.parse(getItem(C.fetchDiagKey,'{}'))||{};}catch(e){return{};}};
  C.saveFetchDiag=function(url,body,error){
    var s=C.s(body),title='',plain='',m,cookie=C.cookieSummary();
    try{m=s.match(/<title[^>]*>([\s\S]*?)<\/title>/i);title=m?C.strip(m[1]):'';}catch(e0){}
    try{plain=C.strip(s.substring(0,Math.min(s.length,14000))).substring(0,260);}catch(e1){}
    var x={time:new Date().getTime(),url:C.s(url),len:s.length,title:title,head:plain,error:C.s(error),html:/<(?:html|body|div|a|script|img)\b/i.test(s),challenge:C.isChallengePage(s),cookie:cookie};
    try{setItem(C.fetchDiagKey,JSON.stringify(x));}catch(e2){}
    return x;
  };

  var baseHeaders=C.headers;
  C.headers=function(ref,accept){
    var h=baseHeaders(ref,accept)||{},cookie=C.liveCookie();
    h['User-Agent']=C.ua;
    if(cookie)h.Cookie=cookie;
    return h;
  };
  C.image=function(u,ref){
    u=C.abs(u,ref||C.root());if(!u)return'';
    var h={'User-Agent':C.ua,'Referer':ref||C.root()},cookie=C.liveCookie();
    if(cookie&&C.origin(u)===C.origin(C.root()))h.Cookie=cookie;
    return u+'@headers='+JSON.stringify(h);
  };
  C.video=function(u,ref){
    u=C.clean(u);if(!u)return'';
    var x=';{Referer@'+(ref||C.root())+'&&User-Agent@'+C.ua,cookie=C.liveCookie();
    if(cookie&&C.origin(u)===C.origin(C.root()))x+='&&Cookie@'+cookie;
    return u+x+'}#isVideo=true#';
  };

  C.looksUsableHtml=function(body){
    var s=C.s(body);
    if(s.length<300||C.isChallengePage(s))return false;
    return /<(?:html|body|main|section|div|a|script|img)\b/i.test(s);
  };
  C.rawFetch=function(url,opt){
    opt=opt||{};var s='',err='';
    try{s=C.s(fetch(url,{timeout:opt.timeout||11000,headers:C.headers(opt.ref||url,opt.accept),redirect:true}));}
    catch(e){err=C.s(e);C.diag('request','fetch',url,err);}
    C.saveFetchDiag(url,s,err);
    return s;
  };

  C.request=function(pathOrUrl,opt){
    opt=opt||{};
    var root=C.root(),u=/^https?:\/\//i.test(pathOrUrl)?pathOrUrl:C.abs(pathOrUrl,root),h=C.rawFetch(u,{timeout:opt.timeout||11500,ref:opt.ref||u,accept:opt.accept});
    if(C.isChallengePage(h)){
      C.diag('challenge',opt.route||'html',u,'Cloudflare security verification',{len:h.length,cookie:C.cookieSummary()});
      return{ok:false,challenge:true,url:u,html:h,root:root};
    }
    if(C.isValidSiteHtml(h)||C.looksUsableHtml(h)||(opt.allowAny&&h.length>40)){
      C.diag('ok',opt.route||'html',u,'',{len:h.length,cookie:C.cookieSummary()});
      return{ok:true,challenge:false,url:u,html:h,root:root};
    }
    if(opt.noRetry){
      C.diag('request',opt.route||'html',u,'invalid html',{len:h.length,cookie:C.cookieSummary()});
      return{ok:false,challenge:false,url:u,html:h,root:root};
    }
    var d=C.discoverRoot(true);
    if(d&&d.ok){
      var u2=C.retarget(u,root,d.root),h2=C.rawFetch(u2,{timeout:opt.timeout||11500,ref:opt.ref||u2,accept:opt.accept});
      if(C.isChallengePage(h2))return{ok:false,challenge:true,url:u2,html:h2,root:d.root};
      if(C.isValidSiteHtml(h2)||C.looksUsableHtml(h2)||(opt.allowAny&&h2.length>40)){
        C.diag('ok',(opt.route||'html')+'-failover',u2,'',{len:h2.length,cookie:C.cookieSummary()});
        return{ok:true,challenge:false,url:u2,html:h2,root:d.root};
      }
    }
    C.diag('request','root-failover',u,'site html invalid',{len:h.length,cookie:C.cookieSummary()});
    return{ok:false,challenge:false,url:u,html:h,root:C.root()};
  };

  C.syncWebSession=function(){
    var cookie=C.liveCookie(),summary=C.cookieSummary(cookie),root=C.root(),h='',state=C.readCfState();
    if(!cookie){
      state.lastCheck=new Date().getTime();state.ok=false;state.error='未读取到 X5 Cookie';state.fingerprint='none';C.writeCfState(state);
      return{ok:false,message:'还没有读取到浏览器会话。请先打开安全验证页并完成验证，再返回检查。',summary:summary};
    }
    h=C.rawFetch(root,{timeout:14000,ref:root});
    summary=C.cookieSummary(cookie);
    if(C.isChallengePage(h)||!C.looksUsableHtml(h)){
      state.lastCheck=new Date().getTime();state.ok=false;state.error=C.isChallengePage(h)?'安全验证仍未通过':'返回页面仍不可用';state.fingerprint=summary.fingerprint;C.writeCfState(state);
      return{ok:false,message:C.isChallengePage(h)?'当前会话仍停留在安全验证页，请继续在 X5 中完成验证。':'已读取 Cookie，但首页还没有恢复，请再验证一次。',summary:summary,len:h.length};
    }
    state={ok:true,verifiedAt:new Date().getTime(),lastCheck:new Date().getTime(),fingerprint:summary.fingerprint,hasClearance:summary.hasClearance,cookieNames:summary.names,htmlLen:h.length,error:''};
    C.writeCfState(state);
    return{ok:true,message:'站点会话已生效，返回首页后会自动复用当前 X5 Cookie。',summary:summary,len:h.length};
  };
  C.cfStatus=function(){
    var live=C.cookieSummary(),state=C.readCfState(),diag=C.fetchDiag();
    return{live:live,state:state,challenge:!!diag.challenge,lastUrl:diag.url||'',lastTitle:diag.title||'',lastLen:diag.len||0};
  };
  C.clearCfState=function(){C.writeCfState({});return true;};

  function markChallenge(result){
    result=result||{};result.challenge=C.isChallengePage(result.html||'');return result;
  }
  var oldHome=C.home,oldCategory=C.category,oldSearch=C.search,oldDetail=C.detail;
  C.home=function(page){return markChallenge(oldHome(page));};
  C.category=function(url,page){return markChallenge(oldCategory(url,page));};
  C.search=function(q,page){return markChallenge(oldSearch(q,page));};
  C.detail=function(url){var x=oldDetail(url),fd=C.fetchDiag();if(fd.challenge){x.challenge=true;x.ok=false;}return x;};
  C.mediaHeaders=function(ref,url){var h={'Referer':ref||C.root(),'User-Agent':C.ua},cookie=C.liveCookie();if(cookie&&C.origin(url||'')===C.origin(C.root()))h.Cookie=cookie;return h;};
  C.resolvePlay=function(url){
    var x=C.detail(url),m=x.media||[],names=[],urls=[],headers=[],i;
    if(x.blocked)return'toast://该条目未在本程序中开放';
    if(x.challenge)return'toast://请先完成站点安全验证';
    if(m.length===1){C.diag('play','direct-'+m[0].route,m[0].url,'');return C.video(m[0].url,m[0].ref||x.url);}
    if(m.length>1){for(i=0;i<m.length&&i<10;i++){urls.push(m[i].url);names.push((m[i].route==='iframe'?'内嵌':'线路')+' '+(i+1));headers.push(C.mediaHeaders(m[i].ref||x.url,m[i].url));}C.diag('play','multi-direct',x.url,'',{count:urls.length});return JSON.stringify({urls:urls,names:names,headers:headers});}
    C.diag('play','video-sniff',x.url,'no structured media');return'video://'+x.url;
  };
  C.playMedia=function(media,ref){var m=media||[],names=[],urls=[],headers=[],i;if(m.length===1)return C.video(m[0].url,m[0].ref||ref);if(m.length>1){for(i=0;i<m.length&&i<10;i++){urls.push(m[i].url);names.push((m[i].route==='iframe'?'内嵌':'线路')+' '+(i+1));headers.push(C.mediaHeaders(m[i].ref||ref||C.root(),m[i].url));}return JSON.stringify({urls:urls,names:names,headers:headers});}return'';};

  C.module=function(){return C;};
})();


/* module: runtimeSessionPatch4 (apps/video/tangxincyuan/releases/0.1.0-test.4/runtime_session_patch.js) */
/* 溏心次元 0.1.0-test.4 Runtime patch: Cloudflare verification UX */
(function(){
  if(typeof TxcyRemoteRuntime==='undefined'||typeof TxcyCore==='undefined')throw new Error('Txcy Test4 runtime preflight failed');
  var R=TxcyRemoteRuntime,C=TxcyCore,ICON='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/tangxincyuan/assets/icon.svg?v=202608234';
  R.version='0.1.0-test.4';R.build=10104;
  function add(d,x){d.push(x);}function title(t){try{setPageTitle(t);}catch(e){}}
  function heading(d,t,desc){add(d,{title:'‘‘’’<b>'+t+'</b>',desc:desc||'',col_type:'rich_text',url:'hiker://empty',extra:{lineVisible:false}});}
  function line(d){add(d,{col_type:'line'});}
  function searchUrl(){return"(function(){var q=String(input||'').trim();return 'hiker://page/txcySearch?rule=&simple=true&q='+encodeURIComponent(q);})()";}
  function postCard(p){return{title:p.title||'内容',desc:p.desc||p.category||'',pic_url:p.img||ICON,url:C.page('txcyDetail',{post_url:p.url}),col_type:'movie_2',extra:{id:'txcy4_post_'+C.hash(p.url),lineVisible:false}};}
  function renderPosts(d,a,n){n=n||a.length;for(var i=0;i<a.length&&i<n;i++)add(d,postCard(a[i]));}
  function catCard(x){return{title:x.name,pic_url:x.img||'',col_type:x.img?'pic_3_square':'flex_button',url:C.page('txcyFeed',{cat_url:x.url,cat_name:x.name}),extra:{lineVisible:false}};}
  function personCard(x){return{title:x.name,pic_url:x.img||ICON,col_type:'icon_4',url:C.page('txcyFeed',{cat_url:x.url,cat_name:x.name}),extra:{lineVisible:false}};}
  function syncAction(backOnSuccess){
    return $(C.root()).lazyRule(function(boot,closeOnOk){
      require(boot,{headers:{'Cache-Control':'no-cache'}},10104);TxcyBoot.loadOnly();
      var r=TxcyCore.syncWebSession();
      if(r.ok){if(closeOnOk){try{back(true);}catch(e){try{refreshPage(false);}catch(e2){}}}else{try{refreshPage(false);}catch(e3){}}}
      return'toast://'+r.message;
    },C.bootstrap,!!backOnSuccess);
  }
  function verifyPanel(d,compact){
    var st=C.cfStatus(),live=st.live||{},state=st.state||{};
    if(!compact){add(d,{title:'站点安全验证',desc:'当前站点启用了 Cloudflare 安全验证。首次或会话过期时，在真实 X5 页面完成验证；之后小程序会自动复用同一 Cookie 与 UA。',pic_url:ICON,col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});}
    add(d,{title:'① 打开安全验证',desc:'在 X5 中等待自动验证；如出现人机确认请手动完成，然后返回',col_type:'text_center_1',url:'x5://'+C.root(),extra:{lineVisible:false,ua:C.ua,referer:C.root()}});
    add(d,{title:'② 验证完成，检查会话',desc:live.hasCookie?('已检测到 '+live.count+' 个 Cookie · '+live.fingerprint):'当前还没有检测到浏览器 Cookie',col_type:'text_center_1',url:syncAction(true),extra:{lineVisible:false}});
    add(d,{title:'会话状态',desc:(state.ok?'上次检查已通过':'尚未确认通过')+' · '+(live.hasClearance?'已检测到 clearance':'未检测到 clearance')+(state.verifiedAt?' · 验证时间 '+new Date(state.verifiedAt).toLocaleString():''),col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});
  }
  function challengePage(){title('站点安全验证');var d=[];verifyPanel(d,false);line(d);add(d,{title:'说明',desc:'这里不破解验证码，也不伪造验证令牌。验证由站点自己的 Cloudflare 页面完成，小程序只复用验证后产生的浏览器会话。通常首次验证或 Cookie 过期时需要重新执行。',col_type:'long_text',url:'hiker://empty',extra:{lineVisible:false}});setResult(d);}
  R.verify=challengePage;

  R.home=function(){
    var p=C.pageNo(),d=[],r,cats=[],stars=[],nav=[],i;
    if(p===1){
      title('溏心次元');
      add(d,{title:'溏心次元',desc:'分类 · 人物 · 搜索 · 收藏',pic_url:ICON,url:C.page('txcySettings'),col_type:'movie_1_left_pic',extra:{lineVisible:false}});
      add(d,{title:'搜索内容',desc:'输入关键词搜索当前站点',col_type:'input',url:searchUrl(),extra:{defaultValue:''}});
      add(d,{title:'▦ 分类',col_type:'text_4',url:C.page('txcyHub')});
      add(d,{title:'◎ 人物',col_type:'text_4',url:C.page('txcyStars')});
      add(d,{title:'★ 收藏',col_type:'text_4',url:C.page('txcyFavorites')});
      add(d,{title:'◷ 历史',col_type:'text_4',url:C.page('txcyHistory')});
    }
    r=C.home(p);
    if(p===1&&(r.challenge||C.isChallengePage(r.html))){
      heading(d,'需要完成站点安全验证','当前普通请求只拿到了 Cloudflare 验证页');
      add(d,{title:'进入验证向导',desc:'验证一次后，首页 / 分类 / 搜索 / 详情都会自动复用当前会话',col_type:'text_center_1',url:C.page('txcyVerify'),extra:{lineVisible:false}});
      var st=C.cfStatus();add(d,{title:'当前检测',desc:'HTML '+(r.html?r.html.length:0)+' · Cookie '+(st.live.hasCookie?st.live.count:0)+' · '+(st.live.hasClearance?'clearance 已存在':'clearance 未检测到'),col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});
      setResult(d);return;
    }
    if(p===1&&r&&r.html){nav=C.extractNav(r.html,r.url);cats=C.extractCategories(r.html,r.url);stars=C.extractStars(r.html,r.url);}
    if(p===1&&nav.length){heading(d,'主导航','从当前网页实时识别');for(i=0;i<nav.length&&i<12;i++)add(d,{title:nav[i].name,col_type:'scroll_button',url:/女优|女優|人物|演员|演員/.test(nav[i].name)?C.page('txcyStars'):C.page('txcyFeed',{cat_url:nav[i].url,cat_name:nav[i].name})});}
    if(p===1&&stars.length){heading(d,'热门人物','头像入口');for(i=0;i<stars.length&&i<12;i++)add(d,personCard(stars[i]));}
    if(p===1&&cats.length){heading(d,'分类频道','栏目、系列与片商');for(i=0;i<cats.length&&i<12;i++)add(d,catCard(cats[i]));add(d,{title:'查看全部分类',col_type:'text_center_1',url:C.page('txcyHub'),extra:{lineVisible:false}});}
    if(p===1)heading(d,'最新内容',r&&r.posts&&r.posts.length?'已识别 '+r.posts.length+' 条':'等待真实首页数据');
    renderPosts(d,(r&&r.posts)||[]);
    if(p===1&&(!r||!r.posts||!r.posts.length)){
      var fd=C.fetchDiag();add(d,{title:'当前首页诊断',desc:'请求 '+(r&&r.ok?'成功':'失败')+' · HTML '+(r&&r.html?r.html.length:0)+(fd.title?' · '+fd.title:'')+(fd.head?'\n'+fd.head:''),col_type:'long_text',url:'hiker://empty',extra:{lineVisible:false}});
      add(d,{title:'设置与诊断',col_type:'text_2',url:C.page('txcySettings'),extra:{lineVisible:false}});add(d,{title:'打开当前网页',col_type:'text_2',url:'x5://'+C.root(),extra:{lineVisible:false,ua:C.ua,referer:C.root()}});
    }
    setResult(d);
  };

  R.categoryHub=function(){
    title('分类中心');var d=[],r=C.request(C.root(),{route:'hub4',noRetry:true}),a,g,order=['栏目','系列','片商'],i,j,k;
    if(r.challenge||C.isChallengePage(r.html)){verifyPanel(d,false);setResult(d);return;}
    a=r.ok?C.extractCategories(r.html,r.url):[];g={栏目:[],系列:[],片商:[],女优:[]};for(i=0;i<a.length;i++){k=a[i].group||C.categoryGroup(a[i].name);if(!g[k])g[k]=[];g[k].push(a[i]);}
    add(d,{title:'分类中心',desc:a.length?'已识别 '+a.length+' 个官网分类':'等待真实分类结构',pic_url:ICON,col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});
    for(i=0;i<order.length;i++){k=order[i];if(!g[k]||!g[k].length)continue;heading(d,k,'');for(j=0;j<g[k].length;j++)add(d,catCard(g[k][j]));line(d);}if(!a.length)add(d,{title:'当前未解析到分类',desc:'请先确认站点验证已经通过；验证通过后仍为空再继续做专用 DOM 适配。',col_type:'long_text',url:C.page('txcyVerify')});setResult(d);
  };
  R.stars=function(){title('人物中心');var d=[],r=C.request(C.root(),{route:'people4',noRetry:true}),a,i;if(r.challenge||C.isChallengePage(r.html)){verifyPanel(d,false);setResult(d);return;}a=r.ok?C.extractStars(r.html,r.url):[];add(d,{title:'人物中心',desc:a.length?'已识别 '+a.length+' 位':'等待真实人物结构',pic_url:ICON,col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});for(i=0;i<a.length;i++)add(d,personCard(a[i]));if(!a.length)add(d,{title:'人物结构暂未识别',desc:'验证已经不是首要障碍后，再根据真实页面继续适配头像与人物链接。',col_type:'long_text',url:'hiker://empty'});setResult(d);};
  R.categoryFeed=function(){var u=C.param('cat_url',C.root()),n=C.param('cat_name','分类'),p=C.pageNo(),d=[],r;if(C.restrictedText(n)){add(d,{title:'该分类未开放',col_type:'text_center_1',url:'hiker://empty'});setResult(d);return;}title(n);r=C.category(u,p);if(r.challenge||C.isChallengePage(r.html)){verifyPanel(d,false);setResult(d);return;}if(p===1){add(d,{title:'‹ 分类中心',col_type:'scroll_button',url:C.page('txcyHub')});add(d,{title:n,desc:'按当前网页分类加载',pic_url:ICON,col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});}renderPosts(d,r.posts||[]);if(p===1&&(!r.posts||!r.posts.length))add(d,{title:'该分类暂未识别到内容',desc:'站点已不再返回安全验证页；下一步按真实分类 DOM / API 继续适配。',col_type:'long_text',url:'hiker://empty'});setResult(d);};
  R.searchPage=function(){var q=C.param('q',''),p=C.pageNo(),d=[],r;title(q?'搜索 · '+q:'搜索');if(p===1){add(d,{title:'搜索溏心次元',desc:q||'输入关键词',col_type:'input',url:searchUrl(),extra:{defaultValue:q}});if(!q){add(d,{title:'搜索提示',desc:'先完成站点验证，再按官网实际搜索协议取结果。',col_type:'long_text',url:'hiker://empty'});setResult(d);return;}}if(C.restrictedText(q)){add(d,{title:'该关键词未开放搜索',col_type:'text_center_1',url:'hiker://empty'});setResult(d);return;}r=C.search(q,p);if(r.challenge||C.isChallengePage(r.html)){verifyPanel(d,false);setResult(d);return;}renderPosts(d,r.posts||[]);if(p===1&&(!r.posts||!r.posts.length))add(d,{title:'暂无匹配结果',desc:'如果验证已通过，则下一版按真实搜索表单/AJAX 精确适配。',col_type:'long_text',url:'hiker://empty'});setResult(d);};

  R.search=function(){var q='';try{q=String(MY_KEYWORD||'');}catch(e){q=C.param('q','');}var d=[],r;if(!q||C.restrictedText(q)){setResult(d);return;}r=C.search(q,C.pageNo());if(r.challenge||C.isChallengePage(r.html)){add(d,{title:'需要先完成站点安全验证',desc:'进入小程序首页或设置中的验证向导完成官网验证。',pic_url:ICON,col_type:'movie_1_left_pic',url:C.page('txcyVerify'),extra:{lineVisible:false}});setResult(d);return;}renderPosts(d,r.posts||[]);if(!r.posts||!r.posts.length)add(d,{title:'没有匹配结果',desc:'验证已通过后仍为空，再继续适配官网搜索协议。',col_type:'text_1',url:'hiker://empty'});setResult(d);};

  R.detail=function(){
    var u=C.param('post_url',''),d=[],x,i,ds,media;if(!u){add(d,{title:'缺少详情地址',col_type:'text_center_1',url:'hiker://empty'});setResult(d);return;}
    x=C.detail(u);title(x.title||'内容详情');if(x&&x.challenge){verifyPanel(d,false);setResult(d);return;}if(x.blocked){add(d,{title:'该条目未开放',col_type:'text_center_1',url:'hiker://empty'});setResult(d);return;}if(!x.ok){add(d,{title:'详情读取失败',desc:'站点会话已通过但详情结构暂未识别。',col_type:'text_1',url:'hiker://empty'});setResult(d);return;}
    ds=[x.categories.length?x.categories[0].name:'',x.date].filter(function(v){return!!v;}).join(' · ');C.addHistory({url:x.url,title:x.title,img:C.image(x.cover,x.url),rawImg:x.cover,desc:ds,category:x.categories.length?x.categories[0].name:''});
    add(d,{title:x.title,desc:ds||'溏心次元',pic_url:C.image(x.cover,x.url)||ICON,url:'hiker://empty',col_type:'movie_1_left_pic',extra:{lineVisible:false}});
    if(x.media.length){media=JSON.stringify(x.media);add(d,{title:'▶ 立即播放',desc:x.media.length===1?'已提取播放地址':'可选 '+x.media.length+' 条线路',col_type:'text_center_1',url:$(media,x.url).lazyRule(function(boot,m,ref){require(boot,{headers:{'Cache-Control':'no-cache'}},10104);TxcyBoot.loadOnly();var a=[];try{a=JSON.parse(m)||[];}catch(e){}var r=TxcyCore.playMedia(a,ref);return r||TxcyCore.resolvePlay(ref);},C.bootstrap,media,x.url),extra:{lineVisible:false}});}else{add(d,{title:'▶ 尝试播放',desc:x.iframes.length?'检测到网页播放器，使用媒体嗅探兜底':'暂未识别直链，使用网页媒体嗅探',col_type:'text_center_1',url:$(x.url).lazyRule(function(boot,target){require(boot,{headers:{'Cache-Control':'no-cache'}},10104);TxcyBoot.loadOnly();return TxcyCore.resolvePlay(target);},C.bootstrap,x.url),extra:{lineVisible:false}});}
    line(d);
    add(d,{title:C.isFavorite(x.url)?'★ 已收藏':'☆ 收藏',col_type:'text_3',url:$(x.url,x.title,x.cover,ds,x.categories.length?x.categories[0].name:'').lazyRule(function(boot,target,tt,cv,desc,cat){require(boot,{headers:{'Cache-Control':'no-cache'}},10104);TxcyBoot.loadOnly();var on=TxcyCore.toggleFavorite({url:target,title:tt,rawImg:cv,img:TxcyCore.image(cv,target),desc:desc,category:cat});refreshPage(false);return'toast://'+(on?'已加入收藏':'已取消收藏');},C.bootstrap,x.url,x.title,x.cover,ds,x.categories.length?x.categories[0].name:''),extra:{lineVisible:false}});
    add(d,{title:'原网页',col_type:'text_3',url:'x5://'+x.url,extra:{lineVisible:false,ua:C.ua,referer:x.url}});add(d,{title:'设置',col_type:'text_3',url:C.page('txcySettings'),extra:{lineVisible:false}});
    if(x.categories.length){heading(d,'分类标签','');for(i=0;i<x.categories.length&&i<12;i++)add(d,{title:x.categories[i].name,col_type:'scroll_button',url:C.page('txcyFeed',{cat_url:x.categories[i].url,cat_name:x.categories[i].name})});}
    if(x.paragraphs.length){heading(d,'简介与信息','');for(i=0;i<x.paragraphs.length&&i<30;i++)add(d,{title:x.paragraphs[i],col_type:'rich_text',url:'hiker://empty',extra:{lineVisible:false}});}
    if(x.images.length>1){heading(d,'相关图片','共 '+x.images.length+' 张');for(i=0;i<x.images.length&&i<30;i++)add(d,{title:'',pic_url:C.image(x.images[i],x.url),col_type:'pic_1_full',url:x.images[i],extra:{lineVisible:false}});}
    if(x.related.length){heading(d,'相关推荐','');renderPosts(d,x.related,14);}setResult(d);
  };

  R.favorites=function(){title('本地收藏');var d=[],a=C.safeList(C.readList(C.favoriteKey));add(d,{title:'我的收藏',desc:a.length+' 项 · 仅保存在本机',pic_url:ICON,col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});renderPosts(d,a);if(!a.length)add(d,{title:'还没有收藏',desc:'从详情页点击收藏。',col_type:'text_1',url:'hiker://empty'});setResult(d);};
  R.history=function(){title('浏览历史');var d=[],a=C.safeList(C.readList(C.historyKey));add(d,{title:'最近浏览',desc:a.length+' 项 · 进入详情页自动记录',pic_url:ICON,col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});renderPosts(d,a);if(!a.length)add(d,{title:'暂无历史',desc:'浏览详情后会自动记录。',col_type:'text_1',url:'hiker://empty'});setResult(d);};

  R.settings=function(){
    title('设置与诊断');var d=[],st=C.cfStatus(),fd=C.fetchDiag(),root=C.root();
    add(d,{title:'溏心次元 · Test4',desc:R.version+' · Build '+R.build+' · Cloudflare Session Bridge',pic_url:ICON,col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});
    heading(d,'站点会话','验证由官网 Cloudflare 页面完成，小程序只复用会话');
    add(d,{title:'当前状态',desc:(st.state.ok?'已验证':'未确认')+' · Cookie '+st.live.count+' · '+(st.live.hasClearance?'检测到 clearance':'未检测到 clearance')+' · '+st.live.fingerprint,col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});
    add(d,{title:'打开安全验证',desc:root,col_type:'text_1',url:C.page('txcyVerify'),extra:{lineVisible:false}});
    add(d,{title:'立即检查当前 X5 会话',desc:'读取浏览器 Cookie 并重新请求首页',col_type:'text_1',url:syncAction(false),extra:{lineVisible:false}});
    heading(d,'最近请求','');
    add(d,{title:fd.challenge?'最近一次命中安全验证':'最近一次未判定为安全验证',desc:(fd.url||root)+'\nHTML '+(fd.len||0)+(fd.title?' · '+fd.title:'')+(fd.head?'\n'+fd.head:'')+(fd.error?'\n错误 '+fd.error:''),col_type:'long_text',url:'hiker://empty',extra:{lineVisible:false}});
    add(d,{title:'打开当前网页',col_type:'text_center_1',url:'x5://'+root,extra:{lineVisible:false,ua:C.ua,referer:root}});
    setResult(d);
  };

  R.module=function(){return R;};
})();


/* module: coreTransportPatch5 (apps/video/tangxincyuan/releases/0.1.0-test.5/core_transport_patch.js) */
/* 溏心次元 0.1.0-test.5 Core patch: browser-source transport fallback */
(function(){
  if(typeof TxcyCore==='undefined')throw new Error('Txcy Test5 core preflight failed');
  var C=TxcyCore;
  C.version='0.1.0-test.5';
  C.build=10105;
  C.bootstrap='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/tangxincyuan/bootstrap_test_v5_b10105.js?v=10105';
  C.transportKey='txcy_transport_v5';
  C.webDiagKey='txcy_web_diag_v5';
  C.cfSessionKey='txcy_cf_session_v5';
  C.fetchDiagKey='txcy_fetch_diag_v5';

  C.transportMode=function(){
    var v='auto';
    try{v=C.clean(getItem(C.transportKey,'auto'))||'auto';}catch(e){}
    return /^(?:auto|native-cookie|webview)$/.test(v)?v:'auto';
  };
  C.setTransportMode=function(v){
    v=/^(?:auto|native-cookie|webview)$/.test(C.s(v))?C.s(v):'auto';
    try{setItem(C.transportKey,v);}catch(e){}
    return v;
  };
  C.readWebDiag=function(){try{return JSON.parse(getItem(C.webDiagKey,'{}'))||{};}catch(e){return{};}};
  C.saveWebDiag=function(x){try{setItem(C.webDiagKey,JSON.stringify(x||{}));}catch(e){}return x||{};};

  C.webCheckJs=function(){
    return function(){
      try{
        var t=((document.body&&document.body.innerText)||'').toLowerCase();
        var h=(location&&location.hostname)||'';
        if(!document.documentElement||!document.body)return null;
        if(t.indexOf('正在进行安全验证')>=0||t.indexOf('安全服务防护恶意自动程序')>=0||t.indexOf('just a moment')>=0||t.indexOf('verify you are human')>=0||t.indexOf('checking your browser')>=0)return null;
        if(document.querySelector('[id*="challenge"], [class*="challenge"], iframe[src*="challenge"], iframe[src*="turnstile"]'))return null;
        if(!h)return null;
        if(document.querySelector('a[href]')||document.querySelector('img')||document.querySelector('video')||document.querySelector('main,section,article'))return document.documentElement;
      }catch(e){}
      return null;
    };
  };

  C.browserFetch=function(url,opt){
    opt=opt||{};var start=new Date().getTime(),body='',err='',check,options={timeout:opt.timeout||30000,headers:{'User-Agent':C.ua,'Referer':opt.ref||url}};
    try{
      if(typeof fetchCodeByWebView!=='function')throw new Error('当前海阔环境不支持 fetchCodeByWebView');
      try{if(typeof $!=='undefined'&&$.toString)check=$.toString(C.webCheckJs());}catch(e0){check='';}
      if(check)options.checkJs=check;
      body=C.s(fetchCodeByWebView(url,options));
    }catch(e){err=C.s(e);body='';}
    var usable=C.looksUsableHtml?C.looksUsableHtml(body):(body.length>300&&!C.isChallengePage(body));
    var x={time:new Date().getTime(),url:C.s(url),len:body.length,elapsed:new Date().getTime()-start,ok:!!usable,challenge:C.isChallengePage(body),error:err,mode:'webview'};
    C.saveWebDiag(x);
    if(usable){C.setTransportMode('webview');C.saveFetchDiag(url,body,'');}
    else C.saveFetchDiag(url,body,err||'browser source unavailable');
    return{ok:!!usable,url:url,html:body,challenge:C.isChallengePage(body),error:err,diag:x,transport:'webview'};
  };

  C.nativeFetch=function(url,opt){
    opt=opt||{};var body='',err='';
    try{body=C.s(fetch(url,{timeout:opt.timeout||11500,headers:C.headers(opt.ref||url,opt.accept),redirect:true}));}
    catch(e){err=C.s(e);}
    C.saveFetchDiag(url,body,err);
    return{ok:!!(C.looksUsableHtml(body)||(opt.allowAny&&body.length>40)),url:url,html:body,challenge:C.isChallengePage(body),error:err,transport:'native'};
  };

  C.rawFetch=function(url,opt){
    opt=opt||{};var mode=C.transportMode(),n,w;
    if(mode==='webview'){
      w=C.browserFetch(url,{timeout:opt.webTimeout||opt.timeout||30000,ref:opt.ref||url});
      if(w.ok)return w.html;
      n=C.nativeFetch(url,opt);
      return n.html;
    }
    n=C.nativeFetch(url,opt);
    if(n.ok&&!n.challenge){
      if(C.liveCookie&&C.liveCookie())C.setTransportMode('native-cookie');
      return n.html;
    }
    if(n.challenge||!n.html||!C.looksUsableHtml(n.html)){
      w=C.browserFetch(url,{timeout:opt.webTimeout||30000,ref:opt.ref||url});
      if(w.ok)return w.html;
    }
    return n.html;
  };

  C.request=function(pathOrUrl,opt){
    opt=opt||{};
    var root=C.root(),u=/^https?:\/\//i.test(pathOrUrl)?pathOrUrl:C.abs(pathOrUrl,root),h=C.rawFetch(u,{timeout:opt.timeout||11500,webTimeout:opt.webTimeout||30000,ref:opt.ref||u,accept:opt.accept,allowAny:opt.allowAny});
    if(C.isChallengePage(h)){
      C.diag('challenge',opt.route||'html',u,'Cloudflare security verification',{len:h.length,transport:C.transportMode()});
      return{ok:false,challenge:true,url:u,html:h,root:root,transport:C.transportMode()};
    }
    if(C.isValidSiteHtml(h)||C.looksUsableHtml(h)||(opt.allowAny&&h.length>40)){
      C.diag('ok',opt.route||'html',u,'',{len:h.length,transport:C.transportMode()});
      return{ok:true,challenge:false,url:u,html:h,root:root,transport:C.transportMode()};
    }
    if(opt.noRetry){
      C.diag('request',opt.route||'html',u,'invalid html',{len:h.length,transport:C.transportMode()});
      return{ok:false,challenge:false,url:u,html:h,root:root,transport:C.transportMode()};
    }
    var d=C.discoverRoot(true);
    if(d&&d.ok){
      var u2=C.retarget(u,root,d.root),h2=C.rawFetch(u2,{timeout:opt.timeout||11500,webTimeout:opt.webTimeout||30000,ref:opt.ref||u2,accept:opt.accept,allowAny:opt.allowAny});
      if(C.isChallengePage(h2))return{ok:false,challenge:true,url:u2,html:h2,root:d.root,transport:C.transportMode()};
      if(C.isValidSiteHtml(h2)||C.looksUsableHtml(h2)||(opt.allowAny&&h2.length>40))return{ok:true,challenge:false,url:u2,html:h2,root:d.root,transport:C.transportMode()};
    }
    return{ok:false,challenge:false,url:u,html:h,root:C.root(),transport:C.transportMode()};
  };

  C.syncWebSession=function(){
    var root=C.root(),cookie=C.liveCookie?C.liveCookie():'',summary=C.cookieSummary?C.cookieSummary(cookie):{hasCookie:!!cookie,hasClearance:false,count:0,names:[],fingerprint:'none'},state={},nativeResult,webResult;
    if(cookie){
      nativeResult=C.nativeFetch(root,{timeout:14000,ref:root});
      if(nativeResult.ok&&!nativeResult.challenge){
        C.setTransportMode('native-cookie');
        state={ok:true,verifiedAt:new Date().getTime(),lastCheck:new Date().getTime(),transport:'native-cookie',fingerprint:summary.fingerprint||'cookie',hasClearance:!!summary.hasClearance,cookieNames:summary.names||[],htmlLen:nativeResult.html.length,error:''};
        C.writeCfState(state);
        return{ok:true,message:'站点会话已生效，当前使用原生 Cookie 请求。',summary:summary,len:nativeResult.html.length,transport:'native-cookie'};
      }
    }
    webResult=C.browserFetch(root,{timeout:32000,ref:root});
    if(webResult.ok){
      C.setTransportMode('webview');
      state={ok:true,verifiedAt:new Date().getTime(),lastCheck:new Date().getTime(),transport:'webview',fingerprint:summary.fingerprint||'none',hasClearance:!!summary.hasClearance,cookieNames:summary.names||[],htmlLen:webResult.html.length,error:''};
      C.writeCfState(state);
      return{ok:true,message:'验证后的真实页面已读取成功。当前改用浏览器会话取源码，不再依赖 getCookie。',summary:summary,len:webResult.html.length,transport:'webview'};
    }
    state={ok:false,lastCheck:new Date().getTime(),transport:'none',fingerprint:summary.fingerprint||'none',hasClearance:!!summary.hasClearance,cookieNames:summary.names||[],htmlLen:webResult.html?webResult.html.length:0,error:webResult.error||'浏览器源码仍未取得'};
    C.writeCfState(state);
    return{ok:false,message:'浏览器会话仍没有取到真实页面。请在验证页确认已经进入正常站点首页，再返回重试。',summary:summary,len:webResult.html?webResult.html.length:0,transport:'none',error:webResult.error||''};
  };

  C.cfStatus=function(){
    var live=C.cookieSummary?C.cookieSummary():{hasCookie:false,hasClearance:false,count:0,names:[],fingerprint:'none'},state=C.readCfState(),diag=C.fetchDiag(),web=C.readWebDiag();
    return{live:live,state:state,challenge:!!diag.challenge,lastUrl:diag.url||'',lastTitle:diag.title||'',lastLen:diag.len||0,transport:C.transportMode(),web:web};
  };
  C.clearCfState=function(){C.writeCfState({});C.setTransportMode('auto');C.saveWebDiag({});return true;};

  C.resolvePlay=(function(oldResolve){
    return function(url){
      var x=C.detail(url);
      if(x&&x.challenge)return'toast://请先完成站点安全验证';
      if(C.transportMode()==='webview'&&x&&(!x.media||!x.media.length))return'video://'+url;
      return oldResolve.call(C,url);
    };
  })(C.resolvePlay);

  C.module=function(){return C;};
})();


/* module: runtimeTransportPatch5 (apps/video/tangxincyuan/releases/0.1.0-test.5/runtime_transport_patch.js) */
/* 溏心次元 0.1.0-test.5 Runtime patch: browser-source verification recovery */
(function(){
  if(typeof TxcyRemoteRuntime==='undefined'||typeof TxcyCore==='undefined')throw new Error('Txcy Test5 runtime preflight failed');
  var R=TxcyRemoteRuntime,C=TxcyCore,ICON='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/tangxincyuan/assets/icon.svg?v=202608235';
  R.version='0.1.0-test.5';R.build=10105;
  function add(d,x){d.push(x);}function title(t){try{setPageTitle(t);}catch(e){}}
  function line(d){add(d,{col_type:'line'});}
  function syncAction(closeOnOk){
    return $(C.root()).lazyRule(function(boot,closeIt){
      require(boot,{headers:{'Cache-Control':'no-cache'}},10105);TxcyBoot.loadOnly();
      var r=TxcyCore.syncWebSession();
      if(r.ok){if(closeIt){try{back(true);}catch(e){try{refreshPage(false);}catch(e2){}}}else{try{refreshPage(false);}catch(e3){}}}
      return'toast://'+r.message;
    },C.bootstrap,!!closeOnOk);
  }
  function resetAction(){
    return $(C.root()).lazyRule(function(boot){
      require(boot,{headers:{'Cache-Control':'no-cache'}},10105);TxcyBoot.loadOnly();TxcyCore.clearCfState();refreshPage(false);return'toast://已重置验证与传输状态';
    },C.bootstrap);
  }
  function statusText(){
    var st=C.cfStatus(),live=st.live||{},state=st.state||{},web=st.web||{},a=[];
    a.push('当前传输：'+(st.transport==='webview'?'浏览器会话源码':st.transport==='native-cookie'?'原生 Cookie':'自动检测'));
    a.push('浏览器 Cookie：'+(live.hasCookie?(live.count+' 个 · '+live.fingerprint):'未读取到（不再作为唯一成功条件）'));
    a.push('clearance：'+(live.hasClearance?'已检测到':'未检测到'));
    if(state.ok)a.push('上次验证：已通过 · '+(state.transport||st.transport));else a.push('上次验证：未确认');
    if(web.time)a.push('浏览器取源码：'+(web.ok?'成功':'失败')+' · HTML '+(web.len||0)+' · '+(web.elapsed||0)+'ms');
    if(web.error)a.push('浏览器错误：'+web.error);
    return a.join('\n');
  }

  R.verify=function(){
    title('站点安全验证');var d=[];
    add(d,{title:'站点安全验证',desc:'Test5 不再把 getCookie 当作唯一通行条件。先由官网完成验证，再直接尝试从浏览器会话读取真实页面源码。',pic_url:ICON,col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});
    add(d,{title:'① 打开官网验证',desc:'进入 X5，等待 Cloudflare 自动验证；若有人机确认请正常完成，直到看到真正的网站首页',col_type:'text_center_1',url:'x5://'+C.root(),extra:{lineVisible:false,ua:C.ua,referer:C.root()}});
    add(d,{title:'② 已进入网站，读取真实页面',desc:'返回后点击这里。即使 getCookie 仍为空，也会改用浏览器源码通道尝试读取',col_type:'text_center_1',url:syncAction(true),extra:{lineVisible:false}});
    add(d,{title:'当前状态',desc:statusText(),col_type:'long_text',url:'hiker://empty',extra:{lineVisible:false}});
    line(d);
    add(d,{title:'重新检测',desc:'不关闭页面，重新检查当前浏览器会话',col_type:'text_2',url:syncAction(false),extra:{lineVisible:false}});
    add(d,{title:'重置验证状态',desc:'清除本程序记录的验证/传输状态，不删除官网浏览器数据',col_type:'text_2',url:resetAction(),extra:{lineVisible:false}});
    add(d,{title:'说明',desc:'当前实机已经证明：X5 网页能够通过验证，但 getCookie() 读不到该浏览器会话。因此 Test5 增加 WebView 源码传输兜底，成功后首页/分类/搜索/详情会优先通过浏览器环境取得真实 HTML。不会伪造 cf_clearance，也不会破解 Cloudflare。',col_type:'long_text',url:'hiker://empty',extra:{lineVisible:false}});
    setResult(d);
  };

  R.settings=function(){
    title('设置与诊断');var d=[],st=C.cfStatus(),web=st.web||{};
    add(d,{title:'溏心次元 · Test5',desc:R.version+' · Build '+R.build+' · '+(st.transport==='webview'?'Browser Source':st.transport==='native-cookie'?'Cookie Native':'Auto Transport'),pic_url:ICON,col_type:'movie_1_left_pic',url:'hiker://empty',extra:{lineVisible:false}});
    add(d,{title:'验证与传输状态',desc:statusText(),col_type:'long_text',url:C.page('txcyVerify'),extra:{lineVisible:false}});
    add(d,{title:'打开验证向导',desc:'验证完成后可直接检查浏览器源码，不再要求必须读到 Cookie',col_type:'text_center_1',url:C.page('txcyVerify'),extra:{lineVisible:false}});
    if(web.url)add(d,{title:'最近浏览器请求',desc:web.url+'\nHTML '+(web.len||0)+' · '+(web.elapsed||0)+'ms'+(web.error?'\n'+web.error:''),col_type:'long_text',url:'hiker://empty',extra:{lineVisible:false}});
    line(d);
    add(d,{title:'兼容诊断',desc:'如果 Test5 仍然无法拿到真实 HTML，请截图本页“验证与传输状态”和“最近浏览器请求”。下一步将改为持续 X5 页面桥接，而不是再猜 Cookie。',col_type:'long_text',url:'hiker://empty',extra:{lineVisible:false}});
    setResult(d);
  };

  R.module=function(){return R;};
})();


if(typeof TxcyRemoteRuntime==="undefined")throw new Error("本地模块未导出: TxcyRemoteRuntime");return (typeof TxcyRemoteRuntime.module==="function")?TxcyRemoteRuntime.module():TxcyRemoteRuntime;

})()
