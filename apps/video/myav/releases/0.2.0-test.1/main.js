/* Tiankong MyAv Local-First Test 0.2.0-test.1 (Build 10201) */

(function(){

/* module: core (apps/video/myav/releases/0.1.0-test.1/core.js) */
/* MyAv Remote Core 0.1.0-test.1 - javlist.me provider/parser layer */
var MyAvCore=(function(){
  var C={};
  C.version='0.1.0-test.1';
  C.build=10101;
  C.base='https://javlist.me';
  C.ua='Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36';
  C.favoritePath='hiker://files/rules/MyAv/favorites.json';
  C.historyPath='hiker://files/rules/MyAv/history.json';
  C.homeCacheKey='myav_home_html_v1';
  C.homeCacheTsKey='myav_home_html_ts_v1';

  C.s=function(v){return v===undefined||v===null?'':String(v);};
  C.trim=function(v){return C.s(v).replace(/^\s+|\s+$/g,'');};
  C.decode=function(v){return C.s(v).replace(/&amp;/ig,'&').replace(/&#38;/ig,'&').replace(/&quot;/ig,'"').replace(/&#39;|&apos;/ig,"'").replace(/&nbsp;/ig,' ').replace(/&#x2F;/ig,'/');};
  C.strip=function(v){return C.trim(C.decode(C.s(v).replace(/<br\s*\/?\s*>/ig,'\n').replace(/<script\b[\s\S]*?<\/script>/ig,' ').replace(/<style\b[\s\S]*?<\/style>/ig,' ').replace(/<[^>]+>/g,' ')).replace(/\s+/g,' '));};
  C.origin=function(u){var m=C.s(u).match(/^(https?:\/\/[^\/]+)/i);return m?m[1]:C.base;};
  C.abs=function(u,base){u=C.decode(C.trim(u));base=base||C.base;if(!u)return'';if(/^https?:\/\//i.test(u))return u;if(/^\/\//.test(u))return'https:'+u;if(u.charAt(0)==='?')return String(base).replace(/[?#].*$/,'')+u;var o=C.origin(base);if(u.charAt(0)==='/')return o+u;if(/^javascript:/i.test(u)||u==='#'||u.charAt(0)==='#')return'';return String(base).replace(/[?#].*$/,'').replace(/[^\/]*$/,'')+u;};
  C.image=function(u,ref){u=C.abs(u,ref||C.base);if(!u)return'';return u+'@headers='+JSON.stringify({'User-Agent':C.ua,'Referer':ref||C.base+'/'});};
  C.headers=function(ref){return{'User-Agent':C.ua,'Referer':ref||C.base+'/','Accept-Language':'zh-CN,zh;q=0.9,en;q=0.6'};};
  C.isBadHtml=function(h){var s=C.s(h),l=s.toLowerCase();return s.length<200||l.indexOf('just a moment')>=0||l.indexOf('cf-chl-')>=0||l.indexOf('attention required')>=0;};
  C.fetchHtml=function(url,timeout){var h='';try{h=C.s(fetch(url,{timeout:timeout||9000,headers:C.headers(url)}));}catch(e){h='';}if(C.isBadHtml(h)){try{h=C.s(fetchCodeByWebView(url,{timeout:14000,headers:C.headers(url)}));}catch(e2){}}return h;};
  C.fetchRendered=function(url){try{return C.s(fetchCodeByWebView(url,{timeout:15000,headers:C.headers(url)}));}catch(e){return'';}};
  C.page=function(path,params){var title='MyAv';try{if(MY_RULE&&MY_RULE.title)title=MY_RULE.title;}catch(e){}var a=['rule='+encodeURIComponent(title),'simple=true'];params=params||{};for(var k in params)if(params.hasOwnProperty(k)&&params[k]!==undefined&&params[k]!==null&&C.s(params[k])!=='')a.push(encodeURIComponent(k)+'='+encodeURIComponent(C.s(params[k])));return'hiker://page/'+path+'?'+a.join('&');};

  C.allAnchors=function(html,base){var s=C.s(html),out=[],re=/<a\b([^>]*)href=["']([^"']+)["']([^>]*)>([\s\S]*?)<\/a>/ig,m;while((m=re.exec(s))){var text=C.strip(m[4]),href=C.abs(m[2],base||C.base);if(!href||!text)continue;out.push({text:text,href:href,raw:m[0],index:m.index});}return out;};
  C.findLink=function(html,label,base){var a=C.allAnchors(html,base),i,exact='',fuzzy='';for(i=0;i<a.length;i++){if(a[i].text===label){exact=a[i].href;break;}if(!fuzzy&&a[i].text.indexOf(label)>=0)fuzzy=a[i].href;}return exact||fuzzy||'';};
  C.segment=function(html,start,end){var s=C.s(html),i=s.indexOf(start);if(i<0)return'';var j=end?s.indexOf(end,i+start.length):-1;if(j<0)j=Math.min(s.length,i+16000);return s.substring(i,j);};
  C.homeHtml=function(force){var now=new Date().getTime(),old=getItem(C.homeCacheKey,''),ts=parseInt(getItem(C.homeCacheTsKey,'0'),10)||0;if(!force&&old&&now-ts<20*60*1000)return old;var h=C.fetchHtml(C.base+'/');if(h&&h.length>500){setItem(C.homeCacheKey,h);setItem(C.homeCacheTsKey,String(now));return h;}return old||h;};

  C.sectionName=function(id){return id==='western'?'欧美':id==='domestic'?'国产':id==='uncensored'?'无码':'有码';};
  C.sectionUrl=function(id){if(id==='western')return C.base+'/western.java';if(id==='domestic')return C.base+'/domestic_index.js';if(id==='uncensored'){var h=C.homeHtml(false),u=C.findLink(C.segment(h,'其它:','首页'),'無碼流出',C.base)||C.findLink(h,'无码破解',C.base);return u||C.base+'/default.cpp';}return C.base+'/default.cpp';};

  C.page2Template=function(html,base){var a=C.allAnchors(html,base),i,u;for(i=0;i<a.length;i++){u=a[i].href;if(a[i].text==='2'&&/[?&]page=2(?:&|$)/.test(u))return u;}for(i=0;i<a.length;i++){u=a[i].href;if(/[?&]page=2(?:&|$)/.test(u))return u;}return'';};
  C.paginatedUrl=function(base,page,baseHtml){page=parseInt(page,10)||1;if(page<=1)return base;var u=C.page2Template(baseHtml||'',base);if(!u&&/[?&]page=\d+/.test(base))u=base;if(u)return u.replace(/([?&]page=)\d+/,'$1'+page);return base+(base.indexOf('?')>=0?'&':'?')+'page='+page;};
  C.hasNext=function(html){var a=C.allAnchors(html,C.base),i;for(i=0;i<a.length;i++)if(a[i].text==='下一页'||a[i].text==='下一頁')return true;return false;};

  C.attrImage=function(raw,base){var m=C.s(raw).match(/(?:data-original|data-src|data-lazy-src|src)=["']([^"']+)["']/i);return m?C.abs(m[1],base):'';};
  C.codeFromText=function(text){var s=C.s(text),m=s.match(/\b(?:fc2[-_ ]?(?:ppv[-_ ]?)?\d{4,}|[a-z]{2,12}[-_. ]?\d{2,6}(?:[-_.][a-z0-9]+)*)\b/i);return m?C.trim(m[0]).replace(/[ _]+/g,'-'):'';};
  C.parseMovies=function(html,section){var s=C.s(html),out=[],seen={},re=/<a\b([^>]*)href=["']([^"']*\/c\/[^"']+)["']([^>]*)>([\s\S]*?)<\/a>/ig,m;while((m=re.exec(s))){var href=C.abs(m[2],C.base);if(!href||seen[href])continue;var inner=m[4],title=C.strip(inner),attrTitle=(m[1]+' '+m[3]).match(/title=["']([^"']+)["']/i);if(!title&&attrTitle)title=C.decode(attrTitle[1]);var from=Math.max(0,m.index-1300),to=Math.min(s.length,re.lastIndex+1800),ctx=s.substring(from,to),img='',ims=ctx.match(/<img\b[^>]*(?:data-original|data-src|data-lazy-src|src)=["'][^"']+["'][^>]*>/ig)||[],ii;for(ii=ims.length-1;ii>=0;ii--){img=C.attrImage(ims[ii],href);if(img&&!/(logo|favicon|avatar|loading|blank)/i.test(img))break;}var dm=ctx.match(/20\d{2}[-\/.]\d{1,2}[-\/.]\d{1,2}/),date=dm?dm[0].replace(/[\/.]/g,'-'):'',code=C.codeFromText(ctx),flags=[];if(/磁力下载|磁力下載|磁力资源/.test(ctx))flags.push('磁力');if(/无码破解|無碼流出/.test(ctx))flags.push('无码');if(/高清资源|高清資源|\bHD\b/.test(ctx))flags.push('高清');if(/中文字幕|字幕/.test(ctx))flags.push('字幕');if(!title||title.length<2)title=code||'影片';seen[href]=1;out.push({href:href,key:href,title:title,code:code,date:date,section:section||'',sectionName:C.sectionName(section||'normal'),flags:flags,img:C.image(img,href),rawImg:img});}return out;};

  C.filterGroups=function(html,base){var groups={category:[],years:[],tags:[],other:[]},segs=[['category','分类:','年份:'],['years','年份:','标签:'],['tags','标签:','其它:'],['other','其它:','首页']],i,a,j,seen,k;for(i=0;i<segs.length;i++){a=C.allAnchors(C.segment(html,segs[i][1],segs[i][2]),base);seen={};for(j=0;j<a.length;j++){k=a[j].text+'|'+a[j].href;if(seen[k])continue;seen[k]=1;if(a[j].text==='更多选项'||a[j].text==='更多'||a[j].text==='更多選項')continue;groups[segs[i][0]].push(a[j]);}}return groups;};

  C.titleFromHtml=function(html){var m=C.s(html).match(/<title[^>]*>([\s\S]*?)<\/title>/i),t=m?C.strip(m[1]):'';return t.replace(/^MyAv番号查询--/i,'').replace(/^MyAv番号查詢--/i,'');};
  C.fieldText=function(html,label,nextLabel){var seg=C.segment(html,label,nextLabel),t=C.strip(seg);if(!t)return'';t=t.replace(new RegExp('^.*?'+label.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')),'');return C.trim(t.replace(/^[:：|\s]+/,''));};
  C.linksBetween=function(html,start,end){var seg=C.segment(html,start,end),a=C.allAnchors(seg,C.base),out=[],seen={},i;for(i=0;i<a.length;i++){if(seen[a[i].href])continue;seen[a[i].href]=1;out.push({name:a[i].text,href:a[i].href});}return out;};
  C.previewImages=function(html,url){var s=C.s(html),p=s.search(/预览图片|預覽圖片|sample/i);if(p>=0)s=s.substring(p);var out=[],seen={},re=/(?:https?:)?\/\/[^"'<>\s]+?\.(?:jpg|jpeg|png|webp)(?:\?[^"'<>\s]*)?|(?:data-original|data-src|src)=["']([^"']+\.(?:jpg|jpeg|png|webp)(?:\?[^"']*)?)["']/ig,m,u;while((m=re.exec(s))){u=m[1]||m[0];u=u.replace(/^(?:data-original|data-src|src)=["']/i,'').replace(/["']$/,'');u=C.abs(u,url);if(!u||seen[u]||/(logo|favicon|avatar|loading|blank|icon)/i.test(u))continue;seen[u]=1;out.push(u);if(out.length>=80)break;}return out;};
  C.previewVideos=function(html,url){var s=C.decode(C.s(html)).replace(/\\\//g,'/'),out=[],seen={},re=/(https?:\/\/[^\s"'<>]+?\.(?:m3u8|mp4)(?:\?[^\s"'<>]*)?)/ig,m,u;while((m=re.exec(s))){u=C.abs(m[1],url);if(!seen[u]){seen[u]=1;out.push(u);}}return out;};
  C.parseMagnets=function(html){var s=C.decode(C.s(html)),out=[],seen={},re=/(magnet:\?xt=urn:btih:[^\s"'<>]+)/ig,m,link,from,to,ctx,size,date,title,dm;while((m=re.exec(s))){link=C.decode(m[1]).replace(/&amp;/ig,'&');if(seen[link])continue;seen[link]=1;from=Math.max(0,m.index-800);to=Math.min(s.length,re.lastIndex+800);ctx=s.substring(from,to);size=(ctx.match(/\b\d+(?:\.\d+)?\s*(?:TB|GB|MB|KB)\b/i)||[''])[0];date=(ctx.match(/20\d{2}[-\/.]\d{1,2}[-\/.]\d{1,2}/)||[''])[0].replace(/[\/.]/g,'-');dm=link.match(/[?&]dn=([^&]+)/i);title='';if(dm){try{title=decodeURIComponent(dm[1].replace(/\+/g,' '));}catch(e){title=dm[1];}}if(!title){var tm=ctx.match(/\[([^\]\n]{2,100})\]\s*\[?\d+(?:\.\d+)?\s*(?:TB|GB|MB|KB)/i);if(tm)title=C.strip(tm[1]);}out.push({link:link,title:title||'磁力资源',size:size,date:date,hd:/高清|FHD|\bHD\b/i.test(ctx),sub:/中文字幕|字幕|\bCH\b/i.test(ctx)});}return out;};
  C.coverImage=function(html,url){var s=C.s(html),matches=[],re=/<img\b[^>]*(?:data-original|data-src|src)=["'][^"']+["'][^>]*>/ig,m,u;while((m=re.exec(s))){u=C.attrImage(m[0],url);if(!u||/(logo|favicon|avatar|loading|blank|icon)/i.test(u))continue;matches.push(u);}var i;for(i=0;i<matches.length;i++)if(/cover|poster|movie|jav|pics/i.test(matches[i]))return matches[i];return matches.length?matches[0]:'';};
  C.parseDetail=function(html,url){var title=C.titleFromHtml(html),d={href:url,key:url,title:title,code:'',date:'',duration:'',director:[],maker:[],series:[],category:[],actors:[],maleActors:[],tags:[],story:'',cover:'',img:'',samples:[],videos:[],magnets:[],html:html};var cm=title.match(/^\[([^\]]+)\]/);d.code=cm?C.trim(cm[1]):'';if(!d.code){var fs=C.fieldText(html,'番號:','发布时间:');d.code=C.codeFromText(fs)||C.codeFromText(title);}var dm=C.s(html).match(/发布时间:\s*(20\d{2}[-\/.]\d{1,2}[-\/.]\d{1,2})/i);d.date=dm?dm[1].replace(/[\/.]/g,'-'):'';var tm=C.s(html).match(/時長:\s*([^<|\n]{1,40})/i);d.duration=tm?C.strip(tm[1]):'';d.director=C.linksBetween(html,'导演:','片商:');d.maker=C.linksBetween(html,'片商:','系列:');d.series=C.linksBetween(html,'系列:','類別:');d.category=C.linksBetween(html,'類別:','演員:');d.actors=C.linksBetween(html,'演員:','男优:');d.maleActors=C.linksBetween(html,'男优:','TAG:');d.tags=C.linksBetween(html,'TAG:','故事簡介');var storySeg=C.segment(html,'故事簡介','预览视频');d.story=C.strip(storySeg.replace(/^.*?故事簡介[:：]?/i,''));d.cover=C.coverImage(html,url);d.img=C.image(d.cover,url);d.samples=C.previewImages(html,url);d.videos=C.previewVideos(html,url);d.magnets=C.parseMagnets(html);return d;};
  C.detail=function(url){var h=C.fetchHtml(url),d=C.parseDetail(h,url);if((!d.samples.length||!d.magnets.length)&&h){var wh=C.fetchRendered(url);if(wh&&wh.length>h.length/2){var w=C.parseDetail(wh,url);if(!d.samples.length&&w.samples.length)d.samples=w.samples;if(!d.magnets.length&&w.magnets.length)d.magnets=w.magnets;if(!d.videos.length&&w.videos.length)d.videos=w.videos;if(!d.cover&&w.cover){d.cover=w.cover;d.img=w.img;}d.renderedHtml=wh;}}return d;};

  C.indexDefs=function(){return[
    {name:'有码片商',label:'有码片商'},{name:'有码女优',label:'有码女优'},{name:'男优',label:'男优'},{name:'有码TAG',label:'有码TAG'},
    {name:'欧美片商',label:'欧美片商'},{name:'欧美女优',label:'欧美女优'},{name:'欧美TAG',label:'欧美TAG'},
    {name:'国产女优',label:'国产女优'},{name:'国产TAG',label:'国产TAG'}
  ];};
  C.indexUrl=function(label){return C.findLink(C.homeHtml(false),label,C.base);};
  C.parseIndex=function(html,url){var a=C.allAnchors(html,url),out=[],seen={},i,x,skip=/^(首页|上一页|下一页|最大页\d*|\d+|MyAv番号查询|分类▼|标签分类▼|有码热门▼|片商新番▼|搜索▼)$/;for(i=0;i<a.length;i++){x=a[i];if(skip.test(x.text)||x.text.length>80||seen[x.href])continue;if(x.href.indexOf('/c/')>=0)continue;if(x.href.indexOf('/cat.py')<0&&x.href.indexOf('default.cpp')<0&&x.href.indexOf('western')<0&&x.href.indexOf('domestic')<0)continue;seen[x.href]=1;out.push(x);}return out;};

  C.rankRoot=function(){return C.base+'/top100.php';};
  C.rankModes=function(html){var a=C.allAnchors(C.segment(html,'筛选:','首页'),C.rankRoot()),out=[],seen={},i;for(i=0;i<a.length;i++){if(!/(TOP20|周作品排名|月作品排名)/.test(a[i].text))continue;if(seen[a[i].href])continue;seen[a[i].href]=1;out.push(a[i]);}if(!out.length)out=[{text:'热门TOP20',href:C.rankRoot()}];return out;};
  C.rankNumber=function(ctx){var m=C.s(ctx).match(/top:\s*(\d+)/i);return m?parseInt(m[1],10):0;};

  C.searchRoot=function(kind){if(kind==='western')return C.base+'/western_search.java';if(kind==='domestic')return C.base+'/domestic_search.php';return C.base+'/search.php';};
  C.formEncode=function(obj){var a=[],k;for(k in obj)if(obj.hasOwnProperty(k))a.push(encodeURIComponent(k)+'='+encodeURIComponent(C.s(obj[k])));return a.join('&');};
  C.parseSearchForm=function(html,base){var s=C.s(html),fm=s.match(/<form\b([^>]*)>([\s\S]*?)<\/form>/i);if(!fm)return null;var attrs=fm[1],body=fm[2],am=attrs.match(/action=["']([^"']*)["']/i),mm=attrs.match(/method=["']([^"']*)["']/i),action=C.abs(am?am[1]:'',base)||base,method=(mm?mm[1]:'GET').toUpperCase(),inputs={},qName='',re=/<input\b([^>]*)>/ig,m,nm,vm,tm,name,val,type;while((m=re.exec(body))){nm=m[1].match(/name=["']([^"']+)["']/i);if(!nm)continue;name=nm[1];vm=m[1].match(/value=["']([^"']*)["']/i);tm=m[1].match(/type=["']([^"']*)["']/i);val=vm?C.decode(vm[1]):'';type=(tm?tm[1]:'text').toLowerCase();inputs[name]=val;if(!qName&&(type==='text'||type==='search'||/key|word|search|query|q/i.test(name)))qName=name;}if(!qName){for(name in inputs)if(inputs.hasOwnProperty(name)&&!/token|csrf|submit|type/i.test(name)){qName=name;break;}}return{action:action,method:method,inputs:inputs,qName:qName};};
  C.search=function(kind,keyword,page){var root=C.searchRoot(kind),landing=C.fetchHtml(root),form=C.parseSearchForm(landing,root),html='',target=root,kw=C.trim(keyword);if(!kw)return{html:'',url:root,items:[],error:'EMPTY_KEYWORD'};if(form&&form.qName){form.inputs[form.qName]=kw;var body=C.formEncode(form.inputs);target=form.action;if(form.method==='POST'){try{html=C.s(fetch(target,{method:'POST',body:body,headers:{'User-Agent':C.ua,'Referer':root,'Content-Type':'application/x-www-form-urlencoded'},timeout:10000}));}catch(e){html='';}}else{target+=(target.indexOf('?')>=0?'&':'?')+body;html=C.fetchHtml(target);} }else{var guesses=['keyword','key','search','q'],gi;for(gi=0;gi<guesses.length&&!html;gi++){target=root+'?'+guesses[gi]+'='+encodeURIComponent(kw);html=C.fetchHtml(target,6500);if(C.parseMovies(html,kind).length)break;}}
    if(page&&parseInt(page,10)>1&&html){var pu=C.paginatedUrl(target,page,html);if(pu!==target){target=pu;html=C.fetchHtml(target);}}
    var items=C.parseMovies(html,kind);return{html:html,url:target,items:items,error:items.length?'':'NO_RESULTS_OR_FORM_MISMATCH',form:form};};

  C.readJson=function(path,def){try{var s=fetchPC(path);if(!s)return def;var j=JSON.parse(s);return j===undefined||j===null?def:j;}catch(e){return def;}};
  C.writeJson=function(path,obj){try{writeFile(path,JSON.stringify(obj));return true;}catch(e){return false;}};
  C.favoriteList=function(){var a=C.readJson(C.favoritePath,[]);return Object.prototype.toString.call(a)==='[object Array]'?a:[];};
  C.historyList=function(){var a=C.readJson(C.historyPath,[]);return Object.prototype.toString.call(a)==='[object Array]'?a:[];};
  C.isFavorite=function(key){var a=C.favoriteList(),i;for(i=0;i<a.length;i++)if(a[i]&&a[i].key===key)return true;return false;};
  C.toggleFavorite=function(item){var a=C.favoriteList(),out=[],found=false,i;for(i=0;i<a.length;i++){if(a[i]&&a[i].key===item.key){found=true;continue;}out.push(a[i]);}if(!found){item.savedAt=new Date().getTime();out.unshift(item);}if(out.length>500)out=out.slice(0,500);C.writeJson(C.favoritePath,out);return!found;};
  C.touchHistory=function(item){var a=C.historyList(),out=[],i;for(i=0;i<a.length;i++)if(!a[i]||a[i].key!==item.key)out.push(a[i]);item.visitedAt=new Date().getTime();out.unshift(item);if(out.length>300)out=out.slice(0,300);C.writeJson(C.historyPath,out);};

  C.magnetLongClicks=function(link){return[
    {title:'迅雷',js:$.toString(function(m){if(fetch('hiker://home@迅雷')==='null')return'toast://未安装 迅雷';return'hiker://page/diaoyong?rule=迅雷&page=fypage#'+m;},link)},
    {title:'PikPak',js:$.toString(function(m){if(fetch('hiker://home@PikPak')==='null')return'toast://未安装 PikPak';return'hiker://page/fxlj?rule=PikPak&realurl='+encodeURIComponent(m);},link)},
    {title:'123云盘',js:$.toString(function(m){if(fetch('hiker://home@123云盘')==='null')return'toast://未安装 123云盘';return'hiker://page/diaoyong?rule=123云盘&page=fypage&realurl='+encodeURIComponent(m);},link)},
    {title:'光鸭云盘',js:$.toString(function(m){if(fetch('hiker://home@光鸭云盘')==='null')return'toast://未安装 光鸭云盘';return'hiker://page/magnet?rule=光鸭云盘&realurl='+encodeURIComponent(m);},link)},
    {title:'复制磁力',js:$.toString(function(m){return'copy://'+m;},link)}
  ];};

  C.externalSites=function(){return[
    {name:'FC2磁力查询',url:'https://fc2-bt.top/'},
    {name:'18H次元漫画',url:'https://18manga.top/'},
    {name:'欧美独立站',url:'https://au8.top/'},
    {name:'小说区',url:'https://y7y.top/'},
    {name:'MyAv原站',url:C.base+'/'}
  ];};

  return C;
})();


/* module: imagePatch (apps/video/myav/releases/0.1.0-test.2/image_patch.js) */
/* MyAv 0.1.0-test.2 - real cover/lazy image parser patch */
(function(C){
  if(!C)throw new Error('MyAvCore missing for image patch');
  C.version='0.1.0-test.2';
  C.build=10102;
  C.appIcon='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/myav/assets/icon.svg';

  C.isPlaceholderImage=function(u){
    var x=C.decode(C.s(u)).toLowerCase();
    if(!x)return true;
    if(/^data:image\/(?:gif|svg\+xml)/i.test(x))return true;
    x=x.replace(/[?#].*$/,'');
    return /(?:^|[\/_\-.])(loading|loader|lazy|placeholder|blank|spacer|transparent|noimage|no-image|no_image|nopic|no-pic|no_pic|default|favicon|logo|avatar)(?:[\/_\-.]|$)/i.test(x);
  };

  C.attrValue=function(raw,name){
    var re=new RegExp('(?:^|\\s)'+name.replace(/[-/\\^$*+?.()|[\]{}]/g,'\\$&')+'\\s*=\\s*["\\\']([^"\\\']+)["\\\']','i');
    var m=C.s(raw).match(re);return m?C.decode(m[1]):'';
  };

  C.imageCandidates=function(raw,base){
    raw=C.s(raw);base=base||C.base;var out=[],seen={},attrs=['data-original','data-src','data-lazy-src','data-lazy','data-url','data-echo','data-cover','data-ks-lazyload','data-thumb','src'],i,v;
    function add(x){x=C.abs(C.trim(x),base);if(!x||seen[x])return;seen[x]=1;out.push(x);}
    for(i=0;i<attrs.length;i++){v=C.attrValue(raw,attrs[i]);if(v)add(v);}
    v=C.attrValue(raw,'srcset');
    if(v){var ss=v.split(','),j,part;for(j=ss.length-1;j>=0;j--){part=C.trim(ss[j]).split(/\s+/)[0];if(part)add(part);}}
    var sm=raw.match(/(?:background-image\s*:\s*url|url)\(\s*["']?([^"')]+)["']?\s*\)/i);if(sm)add(sm[1]);
    return out;
  };

  C.attrImage=function(raw,base){
    var a=C.imageCandidates(raw,base),i;for(i=0;i<a.length;i++)if(!C.isPlaceholderImage(a[i]))return a[i];return a.length?a[0]:'';
  };

  C.imagesIn=function(html,base){
    var out=[],seen={},re=/<img\b[^>]*>/ig,m,a,i,u;
    while((m=re.exec(C.s(html)))){
      a=C.imageCandidates(m[0],base);
      for(i=0;i<a.length;i++){u=a[i];if(!u||seen[u]||C.isPlaceholderImage(u))continue;seen[u]=1;out.push({url:u,tag:m[0],index:m.index});}
    }
    return out;
  };

  C.bestImageFromHtml=function(html,base,code){
    var a=C.imagesIn(html,base),best='',score=-9999,i,x,t,u,norm=C.s(code).toLowerCase().replace(/[^a-z0-9]/g,'');
    for(i=0;i<a.length;i++){
      x=a[i];t=C.s(x.tag).toLowerCase();u=C.s(x.url).toLowerCase();score=0;
      if(/data-original|data-src|data-lazy-src|data-cover/.test(t))score+=60;
      if(/cover|poster|thumb|movie|detail|pic|image/.test(t))score+=30;
      if(/cover|poster|thumb|movie|detail|pic/.test(u))score+=20;
      if(norm&&u.replace(/[^a-z0-9]/g,'').indexOf(norm)>=0)score+=80;
      if(/sample|preview/.test(t+u))score-=25;
      if(score>best.score||best===''){best={url:x.url,score:score};}
    }
    return best&&best.url?best.url:'';
  };

  C.codeFromVisible=function(html){return C.codeFromText(C.strip(html));};

  C.parseMovies=function(html,section){
    var s=C.s(html),groups={},order=[],re=/<a\b([^>]*)href=["']([^"']*\/c\/[^"']+)["']([^>]*)>([\s\S]*?)<\/a>/ig,m,g,href,inner,txt,at,im,ims,i,j;
    while((m=re.exec(s))){
      href=C.abs(m[2],C.base);if(!href)continue;
      g=groups[href];if(!g){g=groups[href]={href:href,start:m.index,end:re.lastIndex,titles:[],images:[]};order.push(g);}else{if(m.index<g.start)g.start=m.index;if(re.lastIndex>g.end)g.end=re.lastIndex;}
      inner=m[4];txt=C.strip(inner);if(txt)g.titles.push(txt);
      at=(m[1]+' '+m[3]).match(/title=["']([^"']+)["']/i);if(at&&C.trim(C.decode(at[1])))g.titles.push(C.trim(C.decode(at[1])));
      im=inner.match(/<img\b[^>]*>/ig)||[];
      for(i=0;i<im.length;i++){
        at=im[i].match(/(?:alt|title)=["']([^"']+)["']/i);if(at&&C.trim(C.decode(at[1])))g.titles.push(C.trim(C.decode(at[1])));
        ims=C.imageCandidates(im[i],href);for(j=0;j<ims.length;j++)if(!C.isPlaceholderImage(ims[j]))g.images.push(ims[j]);
      }
    }
    var out=[],seenImg,before,after,plain,code,date,dm,flags,title,cand,k,bestScore,score,img,ctx;
    for(i=0;i<order.length;i++){
      g=order[i];before=s.substring(i>0?order[i-1].end:Math.max(0,g.start-420),g.start);after=s.substring(g.end,i+1<order.length?order[i+1].start:Math.min(s.length,g.end+900));
      plain=C.strip(after);code=C.codeFromText(plain);dm=plain.match(/20\d{2}[-\/.]\d{1,2}[-\/.]\d{1,2}/);date=dm?dm[0].replace(/[\/.]/g,'-'):'';
      if(!code){plain=C.strip(before);code=C.codeFromText(plain);}if(!date){dm=C.strip(before).match(/20\d{2}[-\/.]\d{1,2}[-\/.]\d{1,2}/);date=dm?dm[0].replace(/[\/.]/g,'-'):'';}
      ctx=s.substring(Math.max(0,g.start-260),Math.min(s.length,g.end+420));plain=C.strip(ctx+' '+after);
      flags=[];if(/磁力下载|磁力下載|磁力资源/.test(plain))flags.push('磁力');if(/无码破解|無碼流出/.test(plain))flags.push('无码');if(/高清资源|高清資源|\bHD\b/.test(plain))flags.push('高清');if(/中文字幕|字幕/.test(plain))flags.push('字幕');
      title='';bestScore=-9999;
      for(j=0;j<g.titles.length;j++){
        cand=C.trim(g.titles[j]);if(!cand||/^(有码|无码|歐美|欧美|国产|國產|详情|詳情)$/i.test(cand))continue;
        score=cand.length;if(code&&cand.toLowerCase()===code.toLowerCase())score-=100;if(/[\u3040-\u30ff\u3400-\u9fff]/.test(cand))score+=50;if(cand.length>12)score+=20;
        if(score>bestScore){bestScore=score;title=cand;}
      }
      if(!code){for(j=0;j<g.titles.length&&!code;j++)code=C.codeFromText(g.titles[j]);}
      if(!title||title.length<2)title=code||'影片';
      img='';seenImg={};
      for(j=0;j<g.images.length;j++){if(!seenImg[g.images[j]]){seenImg[g.images[j]]=1;img=g.images[j];break;}}
      if(!img)img=C.bestImageFromHtml(ctx,g.href,code);
      out.push({href:g.href,key:g.href,title:title,code:code,date:date,section:section||'',sectionName:C.sectionName(section||'normal'),flags:flags,img:C.image(img,g.href),rawImg:img});
    }
    return out;
  };

  C.metaImage=function(html,url){
    var s=C.s(html),re=/<meta\b[^>]*>/ig,m,t,p,cm,u;
    while((m=re.exec(s))){t=m[0];if(!/(?:og:image|twitter:image)/i.test(t))continue;cm=t.match(/content=["']([^"']+)["']/i);if(!cm)continue;u=C.abs(cm[1],url);if(u&&!C.isPlaceholderImage(u))return u;}
    re=/<link\b[^>]*>/ig;while((m=re.exec(s))){t=m[0];if(!/rel=["'][^"']*image_src/i.test(t))continue;cm=t.match(/href=["']([^"']+)["']/i);u=cm?C.abs(cm[1],url):'';if(u&&!C.isPlaceholderImage(u))return u;}
    cm=s.match(/["']image["']\s*:\s*(?:["']([^"']+)["']|\[\s*["']([^"']+)["'])/i);u=cm?C.abs(cm[1]||cm[2],url):'';return u&&!C.isPlaceholderImage(u)?u:'';
  };

  C.coverImage=function(html,url){
    var s=C.s(html),u=C.metaImage(s,url),cut,prefix,code;
    if(u)return u;
    code=C.codeFromVisible(s);
    cut=s.search(/预览视频|預覽視頻|预览图片|預覽圖片|sample/i);prefix=cut>0?s.substring(0,cut):s.substring(0,Math.min(s.length,30000));
    u=C.bestImageFromHtml(prefix,url,code);if(u&&!C.isPlaceholderImage(u))return u;
    u=C.bestImageFromHtml(s,url,code);return u&&!C.isPlaceholderImage(u)?u:'';
  };

  C._test2BaseDetail=C.detail;
  C.detail=function(url){
    var d=C._test2BaseDetail(url);
    if(d&&(!d.cover||C.isPlaceholderImage(d.cover))){var h=d.renderedHtml||d.html||'';d.cover=C.coverImage(h,url);d.img=C.image(d.cover,url);}
    return d;
  };
})(MyAvCore);


/* module: sectionPatch (apps/video/myav/releases/0.1.0-test.3/core_patch.js) */
/* MyAv 0.1.0-test.3 - section route/detail-family parser patch */
(function(C){
  if(!C)throw new Error('MyAvCore missing for Test3 core patch');
  C.version='0.1.0-test.3';
  C.build=10103;

  C.detailPathRe=/\/c(?:3|4)?\//i;
  C.sectionLabel=function(id){return id==='western'?'欧美':id==='domestic'?'国产':id==='uncensored'?'无码':'有码';};
  C.sectionFallback=function(id){if(id==='western')return C.base+'/western.java';if(id==='domestic')return C.base+'/domestic_index.js';return C.base+'/default.cpp';};
  C.sectionUrl=function(id){
    id=id||'normal';var h=C.homeHtml(false),u='';
    if(id==='uncensored'){
      u=C.findLink(C.segment(h,'其它:','首页'),'無碼流出',C.base)||C.findLink(C.segment(h,'其它:','首页'),'无码流出',C.base)||C.findLink(h,'无码破解',C.base);
      return u||C.sectionFallback(id);
    }
    u=C.findLink(C.segment(h,'分类:','年份:'),C.sectionLabel(id),C.base)||C.findLink(h,C.sectionLabel(id),C.base);
    return u||C.sectionFallback(id);
  };

  C.detailFamily=function(href){href=C.s(href);if(/\/c4\//i.test(href))return'western';if(/\/c3\//i.test(href))return'domestic';return'normal';};
  C.sectionCode=function(text,section){
    var s=C.strip(text),m;
    if(section==='western'){
      m=s.match(/\b\d{2}\.\d{2}\.\d{2}\.[A-Za-z0-9][A-Za-z0-9._-]{1,100}\b/);if(m)return m[0];
    }
    if(section==='domestic'){
      m=s.match(/\b(?:EP\d{1,4}|(?:MD|MDSR|MFK|MGL|MCY|MAD|TZ|MDS|MDC|MDX|SWAG)[-_][A-Za-z0-9-]{2,30})\b/i);if(m)return m[0];
    }
    return C.codeFromText(s);
  };

  C.parseMovies=function(html,section){
    var s=C.s(html),groups={},order=[],re=/<a\b([^>]*)href=["']([^"']*\/c(?:3|4)?\/[^"']+)["']([^>]*)>([\s\S]*?)<\/a>/ig,m,g,href,inner,txt,at,im,ims,i,j;
    section=section||'normal';
    while((m=re.exec(s))){
      href=C.abs(m[2],C.base);if(!href)continue;
      g=groups[href];if(!g){g=groups[href]={href:href,start:m.index,end:re.lastIndex,titles:[],images:[]};order.push(g);}else{if(m.index<g.start)g.start=m.index;if(re.lastIndex>g.end)g.end=re.lastIndex;}
      inner=m[4];txt=C.strip(inner);if(txt)g.titles.push(txt);
      at=(m[1]+' '+m[3]).match(/title=["']([^"']+)["']/i);if(at&&C.trim(C.decode(at[1])))g.titles.push(C.trim(C.decode(at[1])));
      im=inner.match(/<img\b[^>]*>/ig)||[];
      for(i=0;i<im.length;i++){
        at=im[i].match(/(?:alt|title)=["']([^"']+)["']/i);if(at&&C.trim(C.decode(at[1])))g.titles.push(C.trim(C.decode(at[1])));
        ims=C.imageCandidates(im[i],href);for(j=0;j<ims.length;j++)if(!C.isPlaceholderImage(ims[j]))g.images.push(ims[j]);
      }
    }
    var out=[],seenImg,ctxStart,ctxEnd,ctx,plain,code,date,dm,flags,title,cand,bestScore,score,img,family;
    for(i=0;i<order.length;i++){
      g=order[i];family=C.detailFamily(g.href);if(section==='normal'&&family!=='normal')section=family;
      ctxStart=Math.max(0,i>0?order[i-1].end:g.start-650);ctxEnd=Math.min(s.length,i+1<order.length?order[i+1].start:g.end+850);if(ctxStart>=g.start)ctxStart=Math.max(0,g.start-260);if(ctxEnd<=g.end)ctxEnd=Math.min(s.length,g.end+420);
      ctx=s.substring(ctxStart,ctxEnd);plain=C.strip(ctx);code=C.sectionCode(plain,section);
      dm=plain.match(/20\d{2}[-\/.]\d{1,2}[-\/.]\d{1,2}/);date=dm?dm[0].replace(/[\/.]/g,'-'):'';
      flags=[];if(/磁力下载|磁力下載|磁力资源/.test(plain))flags.push('磁力');if(/无码破解|無碼流出/.test(plain))flags.push('无码');if(/高清资源|高清資源|\bHD\b/.test(plain))flags.push('高清');if(/中文字幕|字幕/.test(plain))flags.push('字幕');
      title='';bestScore=-9999;
      for(j=0;j<g.titles.length;j++){
        cand=C.trim(g.titles[j]);if(!cand||/^(有码|无码|歐美|欧美|国产|國產|详情|詳情)$/i.test(cand))continue;
        score=cand.length;if(code&&cand.toLowerCase()===code.toLowerCase())score-=100;if(/[\u3040-\u30ff\u3400-\u9fff]/.test(cand))score+=35;if(cand.length>12)score+=20;
        if(score>bestScore){bestScore=score;title=cand;}
      }
      if(!code){for(j=0;j<g.titles.length&&!code;j++)code=C.sectionCode(g.titles[j],section);}
      if(!title||title.length<2)title=code||'影片';
      img='';seenImg={};for(j=0;j<g.images.length;j++){if(!seenImg[g.images[j]]){seenImg[g.images[j]]=1;img=g.images[j];break;}}
      if(!img)img=C.bestImageFromHtml(ctx,g.href,code);
      out.push({href:g.href,key:g.href,title:title,code:code,date:date,section:section,sectionName:C.sectionName(section),flags:flags,img:C.image(img,g.href),rawImg:img});
    }
    return out;
  };

  C._test3BaseDetail=C.detail;
  C.detail=function(url){var d=C._test3BaseDetail(url);if(d){d.section=C.detailFamily(url);if(!d.code)d.code=C.sectionCode((d.title||'')+' '+C.strip(d.html||''),d.section);}return d;};
})(MyAvCore);


/* module: catalogMagnetPatch (apps/video/myav/releases/0.1.0-test.4/core_patch.js) */
/* MyAv 0.1.0-test.4 - complete menu/index + magnet parser patch */
(function(C){
  if(!C)throw new Error('MyAvCore missing for Test4 core patch');
  C.version='0.1.0-test.4';
  C.build=10104;

  C.menuText=function(t){return C.trim(C.s(t).replace(/[▼▾▽]/g,'').replace(/[:：]+$/,''));};
  C.navGroup=function(start,end){
    var a=C.allAnchors(C.homeHtml(false),C.base),out=[],seen={},on=false,i,n,k;
    for(i=0;i<a.length;i++){
      n=C.menuText(a[i].text);
      if(!on){if(n===start){on=true;}continue;}
      if(end&&n===end)break;
      if(/^(分类|标签分类|有码热门|片商新番|排行榜|搜索)$/.test(n))break;
      if(!n||n==='点击获取')continue;
      k=n+'|'+a[i].href;if(seen[k])continue;seen[k]=1;
      out.push({text:n,href:a[i].href});
    }
    return out;
  };
  C.menuGroups=function(){
    return{
      categories:C.navGroup('分类','标签分类'),
      tags:C.navGroup('标签分类','有码热门'),
      hot:C.navGroup('有码热门','片商新番'),
      studios:C.navGroup('片商新番','排行榜'),
      search:C.navGroup('搜索','')
    };
  };

  C.sectionForIndex=function(url,name){
    url=C.s(url);name=C.s(name);
    if(/western_cat|western/i.test(url)||/^欧美/.test(name))return'western';
    if(/domestic_cat|domestic/i.test(url)||/^国产/.test(name))return'domestic';
    return'normal';
  };

  C.parseIndexEntries=function(html,url,name){
    var s=C.s(html),a=C.allAnchors(s,url),out=[],seen={},start=-1,end=1e15,homeCount=0,i,x,t,h,img,ctxFrom,ctxTo,ctx,sec=C.sectionForIndex(url,name);
    for(i=0;i<a.length;i++){
      if(C.menuText(a[i].text)==='首页'){
        homeCount++;
        if(homeCount===1)start=a[i].index;
        else if(homeCount===2){end=a[i].index;break;}
      }
    }
    if(start<0)start=0;
    for(i=0;i<a.length;i++){
      x=a[i];if(x.index<=start||x.index>=end)continue;
      t=C.menuText(x.text);
      if(!t||/^(首页|上一页|下一页|最大页\d*|\d+)$/.test(t))continue;
      h=C.abs(x.href,url);if(!h||seen[h])continue;
      if(C.detailPathRe&&C.detailPathRe.test(h))continue;
      if(!/\/t(?:\d+)?\//i.test(h)&&!/\/(?:default\.cpp|western\.java|domestic_index\.js)(?:\?|$)/i.test(h))continue;
      seen[h]=1;img='';
      if(/<img\b/i.test(x.raw||''))img=C.attrImage(x.raw,h);
      out.push({text:t,href:h,img:img?C.image(img,h):'',rawImg:img||'',section:sec});
    }
    return out;
  };

  C.magnetBlock=function(s,start,end){
    var specs=[['<tr','</tr>'],['<li','</li>'],['<p','</p>'],['<div','</div>']],i,b,e;
    for(i=0;i<specs.length;i++){
      b=s.lastIndexOf(specs[i][0],start);e=s.indexOf(specs[i][1],end);
      if(b>=0&&e>0&&e-b<5000)return s.substring(b,e+specs[i][1].length);
    }
    return s.substring(Math.max(0,start-900),Math.min(s.length,end+900));
  };
  C.cleanMagnetTitle=function(v){
    var t=C.strip(v).replace(/^\s*[\[【]?javlist\.me[\]】]?\s*/i,'').replace(/^\s*[\[【]?javlist[\]】]?\s*/i,'');
    t=t.replace(/^(?:磁力(?:资源|下載|下载)?|下載|下载|复制)\s*[:：-]?\s*/i,'');
    t=C.trim(t);
    if(/^(?:(?:中文字幕|中字|字幕|高清|FHD|HD|2160p|1080p)(?:\s+|·|\/|\|)*)+$/i.test(t))return'';
    return t;
  };
  C.parseMagnets=function(html){
    var s=C.decode(C.s(html)),out=[],seen={},re=/<a\b([^>]*)href=["'](magnet:\?xt=urn:btih:[^"']+)["']([^>]*)>([\s\S]*?)<\/a>/ig,m,link,block,plain,size,date,title,dm,anchorText,tm;
    function push(link,start,end,inner){
      link=C.decode(link).replace(/&amp;/ig,'&');if(seen[link])return;seen[link]=1;
      block=C.magnetBlock(s,start,end);plain=C.strip(block);
      size=(plain.match(/\b\d+(?:\.\d+)?\s*(?:TB|GB|MB|KB)\b/i)||[''])[0];
      date=(plain.match(/20\d{2}[-\/.]\d{1,2}[-\/.]\d{1,2}/)||[''])[0].replace(/[\/.]/g,'-');
      title='';dm=link.match(/[?&]dn=([^&]+)/i);
      if(dm){try{title=decodeURIComponent(dm[1].replace(/\+/g,' '));}catch(e){title=dm[1];}}
      anchorText=C.cleanMagnetTitle(inner||'');if(!title&&anchorText&&!/^\[?javlist\.me\]?$/i.test(anchorText))title=anchorText;
      if(!title){
        tm=plain.replace(/\[?javlist\.me\]?/ig,' ').replace(/magnet:\?xt=urn:btih:[^\s]+/ig,' ').replace(size,' ').replace(date,' ').replace(/点击复制|長按|长按|发送到云盘小程序|磁力资源|复制/ig,' ');
        tm=C.trim(tm.replace(/\s+/g,' '));if(tm.length>=3&&tm.length<=160)title=tm;
      }
      out.push({link:link,title:C.cleanMagnetTitle(title),size:size,date:date,hd:/高清|FHD|(?:^|\s)HD(?:\s|$)|2160p|1080p/i.test(plain),sub:/中文字幕|中字|字幕|CHS|CHT|SUB/i.test(plain)});
    }
    while((m=re.exec(s)))push(m[2],m.index,re.lastIndex,m[4]);
    re=/(magnet:\?xt=urn:btih:[^\s"'<>]+)/ig;
    while((m=re.exec(s)))push(m[1],m.index,re.lastIndex,'');
    return out;
  };
  C.magnetBytes=function(size){var m=C.s(size).match(/([\d.]+)\s*(TB|GB|MB|KB)/i);if(!m)return 0;var n=parseFloat(m[1])||0,u=m[2].toUpperCase();return n*(u==='TB'?1099511627776:u==='GB'?1073741824:u==='MB'?1048576:1024);};

  C._test4BaseDetail=C.detail;
  C.detail=function(url){
    var d=C._test4BaseDetail(url),i,m,code;
    if(!d)return d;code=C.s(d.code).toUpperCase();
    for(i=0;i<(d.magnets||[]).length;i++){
      m=d.magnets[i];
      if(!m.title||/^\[?javlist(?:\.me)?\]?$/i.test(C.trim(m.title))||m.title==='磁力资源')m.title=(code||'资源')+' · 资源 '+('0'+(i+1)).slice(-2);
    }
    return d;
  };
})(MyAvCore);


/* module: entityPatch (apps/video/myav/releases/0.1.0-test.5/core_patch.js) */
/* MyAv 0.1.0-test.5 - entity page metadata/filter parser */
(function(C){
  if(!C)throw new Error('MyAvCore missing for Test5 core patch');
  C.version='0.1.0-test.5';
  C.build=10105;

  C.simpleHash=function(v){
    var s=C.s(v),h=0,i;for(i=0;i<s.length;i++){h=((h<<5)-h)+s.charCodeAt(i);h|=0;}if(h<0)h=-h;return h.toString(36);
  };
  C.entityType=function(name){
    name=C.s(name);
    if(/女优|女優/.test(name))return'actress';
    if(/男优|男優/.test(name))return'actor';
    if(/片商/.test(name))return'studio';
    if(/TAG|标签|標籤/i.test(name))return'tag';
    return'entity';
  };
  C.entityTypeLabel=function(type){return type==='actress'?'女优':type==='actor'?'男优':type==='studio'?'片商':type==='tag'?'TAG':'分类';};
  C.entityMeta=function(html,url,name,fallbackImg,typeOverride){
    var s=C.s(html),plain=C.strip(s),count=0,m,filters=[],seen={},seg,a,i,t,h,raw='',img='',cut,region,ims,j,cands,k,type=typeOverride||C.entityType(name);
    m=plain.match(/(?:\[|【)?\s*(\d{1,6})\s*(?:个|個)?\s*作品\s*(?:\]|】)?/i);if(m)count=parseInt(m[1],10)||0;
    cut=s.search(/筛选|篩選/);if(cut<0)cut=Math.min(s.length,30000);
    region=s.substring(Math.max(0,cut-8000),cut);
    if(fallbackImg)raw=C.abs(fallbackImg,url);
    ims=region.match(/<img\b[^>]*>/ig)||[];
    for(i=ims.length-1;i>=0&&!raw;i--){
      cands=C.imageCandidates?C.imageCandidates(ims[i],url):[];
      for(j=0;j<cands.length;j++){
        k=cands[j];if(!k)continue;if(C.isPlaceholderImage&&C.isPlaceholderImage(k))continue;if(/logo|favicon|icon|banner|qr/i.test(k))continue;raw=k;break;
      }
    }
    if(raw)img=C.image(raw,url);
    seg=C.segment(s,'筛选','首页');if(!seg)seg=C.segment(s,'篩選','首页');
    a=C.allAnchors(seg||s,url);
    for(i=0;i<a.length;i++){
      t=C.menuText?C.menuText(a[i].text):C.trim(a[i].text);
      if(!/^(全部|磁力|字幕|单体|單體|单体作品|單體作品|无码破解|無碼破解)$/.test(t))continue;
      h=C.abs(a[i].href,url);if(!h)continue;
      if(seg||h.indexOf(String(url).replace(/[?#].*$/,''))===0){if(!seen[t+'|'+h]){seen[t+'|'+h]=1;filters.push({text:t,href:h});}}
    }
    return{name:name||C.titleFromHtml(s)||'分类',type:type,typeLabel:C.entityTypeLabel(type),count:count,img:img,rawImg:raw,filters:filters};
  };
})(MyAvCore);


/* module: favoriteLayoutPatch (apps/video/myav/releases/0.1.0-test.6/core_patch.js) */
/* MyAv 0.1.0-test.6 - actor favorites + layout preferences + search history */
(function(C){
  if(!C)throw new Error('MyAvCore missing for Test6 core patch');
  C.version='0.1.0-test.6';
  C.build=10106;
  C.actorFavoritePath='hiker://files/rules/MyAv/actor_favorites.json';
  C.searchHistoryKey='myav_search_history_v1';

  C.readLocalJson=function(path,def){
    var raw='';try{raw=fetchPC(path)||'';}catch(e){}
    if(!raw)return def;
    try{return JSON.parse(raw);}catch(e2){return def;}
  };
  C.writeLocalJson=function(path,obj){try{writeFile(path,JSON.stringify(obj));return true;}catch(e){return false;}};
  C.actorFavoriteList=function(){var a=C.readLocalJson(C.actorFavoritePath,[]);return a instanceof Array?a:[];};
  C.isActorFavorite=function(key){var a=C.actorFavoriteList(),i;for(i=0;i<a.length;i++)if(C.s(a[i].key||a[i].href)===C.s(key))return true;return false;};
  C.toggleActorFavorite=function(item){
    item=item||{};var key=C.s(item.key||item.href),a=C.actorFavoriteList(),out=[],found=false,i;
    if(!key)return false;
    for(i=0;i<a.length;i++){if(C.s(a[i].key||a[i].href)===key){found=true;continue;}out.push(a[i]);}
    if(!found){item.key=key;item.savedAt=new Date().getTime();out.unshift(item);}
    if(out.length>300)out=out.slice(0,300);
    C.writeLocalJson(C.actorFavoritePath,out);return !found;
  };

  C.layoutKey=function(name){return'myav_layout_'+name;};
  C.layoutGet=function(name,def){var v='';try{v=getItem(C.layoutKey(name),def||'2');}catch(e){v=def||'2';}return v||def||'2';};
  C.layoutSet=function(name,value){try{setItem(C.layoutKey(name),String(value));return true;}catch(e){return false;}};
  C.layoutReset=function(){var xs=['home','search','actresses','entity','favorites'],i;for(i=0;i<xs.length;i++){try{clearItem(C.layoutKey(xs[i]));}catch(e){}}};

  C.searchHistory=function(){var raw='';try{raw=getItem(C.searchHistoryKey,'');}catch(e){}if(!raw)return[];try{var a=JSON.parse(raw);return a instanceof Array?a:[];}catch(e2){return[];}};
  C.pushSearchHistory=function(q){q=C.trim(q);if(!q)return;var a=C.searchHistory(),out=[q],i;for(i=0;i<a.length;i++)if(C.s(a[i])!==q)out.push(C.s(a[i]));if(out.length>10)out=out.slice(0,10);try{setItem(C.searchHistoryKey,JSON.stringify(out));}catch(e){}};
  C.clearSearchHistory=function(){try{clearItem(C.searchHistoryKey);}catch(e){}};

  C.indexUrlExact=function(label){
    var g=C.menuGroups?C.menuGroups():{tags:[]},a=g.tags||[],i,t;
    for(i=0;i<a.length;i++){t=C.menuText?C.menuText(a[i].text):C.trim(a[i].text);if(t===label)return a[i].href;}
    return'';
  };
  C.actorIndexDefs=function(){return[
    {id:'normalActress',label:'有码女优',etype:'actress',sec:'normal'},
    {id:'westernActress',label:'欧美女优',etype:'actress',sec:'western'},
    {id:'domesticActress',label:'国产女优',etype:'actress',sec:'domestic'},
    {id:'maleActor',label:'男优',etype:'actor',sec:'normal'}
  ];};
})(MyAvCore);


/* module: categoryFallbackPatch9 (apps/video/myav/releases/0.1.0-test.9/core_patch.js) */
/* MyAv 0.1.0-test.9 - complete tag/index fallback map */
(function(C){
if(!C)throw new Error('MyAvCore missing for Test9');
C.version='0.1.0-test.9';C.build=10109;
C.indexFallbacks={
  '有码片商':'https://javlist.me/cat.py?type=rpCNLOP1WDRnR2LjHsExtQ==',
  '有码女优':'https://javlist.me/cat.py?type=0TActtgu02YfLieZ7SleLw==',
  '男优':'https://javlist.me/cat.py?type=a3oteztILfkYtQWe89XV3w==',
  '有码TAG':'https://javlist.me/cat.py?type=6Wvt3eOMji5M_tHU6HuewA==',
  '欧美片商':'https://javlist.me/western_cat.java?type=WBvfQ1QROghlcRTERGmhww==',
  '欧美女优':'https://javlist.me/western_cat.java?type=0TActtgu02YfLieZ7SleLw==',
  '欧美TAG':'https://javlist.me/western_cat.java?type=6Wvt3eOMji5M_tHU6HuewA==',
  '国产女优':'https://javlist.me/domestic_cat.py?type=0TActtgu02YfLieZ7SleLw==',
  '国产TAG':'https://javlist.me/domestic_cat.py?type=6Wvt3eOMji5M_tHU6HuewA=='
};
C.indexFallbackUrl=function(label){return C.indexFallbacks[C.s(label)]||'';};
C._test9IndexUrlExact=C.indexUrlExact;
C.indexUrlExact=function(label){var u='';try{u=C._test9IndexUrlExact?C._test9IndexUrlExact(label):'';}catch(e){}return u||C.indexFallbackUrl(label);};
C.tagIndexDefs=function(){return[
  {label:'有码片商',sec:'normal',etype:'studio'},
  {label:'有码女优',sec:'normal',etype:'actress'},
  {label:'男优',sec:'normal',etype:'actor'},
  {label:'有码TAG',sec:'normal',etype:'tag'},
  {label:'欧美片商',sec:'western',etype:'studio'},
  {label:'欧美女优',sec:'western',etype:'actress'},
  {label:'欧美TAG',sec:'western',etype:'tag'},
  {label:'国产女优',sec:'domestic',etype:'actress'},
  {label:'国产TAG',sec:'domestic',etype:'tag'}
];};
})(MyAvCore);


/* module: detailFilterPatch10 (apps/video/myav/releases/0.1.0-test.10/core_patch.js) */
/* MyAv 0.1.0-test.10 - scoped detail metadata + complete filter groups */
(function(C){
if(!C)throw new Error('MyAvCore missing for Test10');
C.version='0.1.0-test.10';C.build=10110;
C.fullFilterRoot='https://javlist.me/default.cpp?Ttype=2';

C._test10LayoutReset=C.layoutReset;
C.layoutReset=function(){
  try{if(C._test10LayoutReset)C._test10LayoutReset();}catch(e){}
  var xs=['rankings','favorites_movies','favorites_actors'],i;
  for(i=0;i<xs.length;i++){try{clearItem(C.layoutKey(xs[i]));}catch(e2){}}
};

C.detailInfoScope=function(html){
  var s=C.s(html),starts=['番号:','番號:','番号：','番號：','发布时间:','發布時間:'],i,p=-1,q=-1,ends=['故事简介','故事簡介','预览视频','預覽視頻','磁力地址','磁力資源','预览图片','預覽圖片'];
  for(i=0;i<starts.length;i++){p=s.indexOf(starts[i]);if(p>=0)break;}
  if(p<0)return'';
  for(i=0;i<ends.length;i++){var x=s.indexOf(ends[i],p+1);if(x>=0&&(q<0||x<q))q=x;}
  if(q<0)q=Math.min(s.length,p+18000);
  return s.substring(p,q);
};
C.detailFieldLinks=function(scope,labels,nextLabels,url){
  var s=C.s(scope),p=-1,i,startLabel='',q=-1;
  labels=labels instanceof Array?labels:[labels];nextLabels=nextLabels||[];
  for(i=0;i<labels.length;i++){p=s.indexOf(labels[i]);if(p>=0){startLabel=labels[i];break;}}
  if(p<0)return[];
  for(i=0;i<nextLabels.length;i++){var x=s.indexOf(nextLabels[i],p+startLabel.length);if(x>=0&&(q<0||x<q))q=x;}
  if(q<0)q=Math.min(s.length,p+2200);
  var seg=s.substring(p+startLabel.length,q),a=C.allAnchors(seg,url||C.base),out=[],seen={},j,h;
  for(j=0;j<a.length;j++){
    h=C.s(a[j].href);
    if(!/^https?:\/\/javlist\.me\/t(?:\d+)?\//i.test(h))continue;
    if(seen[h]||!C.trim(a[j].text))continue;
    seen[h]=1;out.push({name:C.trim(a[j].text),href:h});
  }
  return out;
};
C._test10ParseDetail=C.parseDetail;
C.parseDetail=function(html,url){
  var d=C._test10ParseDetail(html,url),scope=C.detailInfoScope(html);
  if(!scope)return d;
  d.director=C.detailFieldLinks(scope,['导演:','導演:','导演：','導演：'],['片商:','片商：'],url);
  d.maker=C.detailFieldLinks(scope,['片商:','片商：'],['系列:','系列：','類別:','类别:'],url);
  d.series=C.detailFieldLinks(scope,['系列:','系列：'],['類別:','类别:','類別：','类别：','演員:','演员:'],url);
  d.category=C.detailFieldLinks(scope,['類別:','类别:','類別：','类别：'],['演員:','演员:','演員：','演员：','男优:','男優:'],url);
  d.actors=C.detailFieldLinks(scope,['演員:','演员:','演員：','演员：'],['男优:','男優:','男优：','男優：','TAG:','TAG：'],url);
  d.maleActors=C.detailFieldLinks(scope,['男优:','男優:','男优：','男優：'],['TAG:','TAG：','故事简介','故事簡介'],url);
  d.tags=C.detailFieldLinks(scope,['TAG:','TAG：'],['故事简介','故事簡介','预览视频','預覽視頻'],url);
  return d;
};

C.filterAnchorsBetween=function(html,base,starts,ends){
  var s=C.s(html),p=-1,sl='',i,q=-1;
  for(i=0;i<starts.length;i++){p=s.indexOf(starts[i]);if(p>=0){sl=starts[i];break;}}
  if(p<0)return[];
  for(i=0;i<ends.length;i++){var x=s.indexOf(ends[i],p+sl.length);if(x>=0&&(q<0||x<q))q=x;}
  if(q<0)q=Math.min(s.length,p+30000);
  var a=C.allAnchors(s.substring(p,q),base),out=[],seen={},j,k,t;
  for(j=0;j<a.length;j++){
    t=C.trim(a[j].text);if(!t||/^(更多选项|更多選項|收起选项|收起選項|更多)$/.test(t))continue;
    k=t+'|'+a[j].href;if(seen[k])continue;seen[k]=1;out.push(a[j]);
  }
  return out;
};
C.fullFilterGroups=function(html,base){
  return{
    category:C.filterAnchorsBetween(html,base,['分类:','分類:','分类：','分類：'],['年份:','年份：']),
    years:C.filterAnchorsBetween(html,base,['年份:','年份：'],['标签:','標籤:','标签：','標籤：']),
    tags:C.filterAnchorsBetween(html,base,['标签:','標籤:','标签：','標籤：'],['玩法:','玩法：','其它:','其他:','其它：','其他：']),
    play:C.filterAnchorsBetween(html,base,['玩法:','玩法：'],['其它:','其他:','其它：','其他：','首页','首頁']),
    other:C.filterAnchorsBetween(html,base,['其它:','其他:','其它：','其他：'],['首页','首頁','上一页','上一頁'])
  };
};
})(MyAvCore);


/* module: fullFilterControlPatch11 (apps/video/myav/releases/0.1.0-test.11/core_patch.js) */
/* MyAv 0.1.0-test.11 - persistent full filter control source */
(function(C){
if(!C)throw new Error('MyAvCore missing for Test11');
C.version='0.1.0-test.11';C.build=10111;
C.asFullFilterUrl=function(u){
  u=C.s(u||C.fullFilterRoot||C.base+'/default.cpp?Ttype=2');
  if(u.indexOf('/default.cpp')<0)return C.fullFilterRoot;
  if(/[?&]Ttype=\d+/i.test(u))return u.replace(/([?&]Ttype=)\d+/i,'$12');
  return u+(u.indexOf('?')>=0?'&':'?')+'Ttype=2';
};
C.filterCompleteness=function(g){
  g=g||{};var y=(g.years||[]).length,t=(g.tags||[]).length,p=(g.play||[]).length,o=(g.other||[]).length,c=(g.category||[]).length;
  return y*4+t*5+p*6+o*2+c;
};
C.fullFilterControl=function(resultUrl){
  var u=C.asFullFilterUrl(resultUrl),raw=C.fetchHtml(u),g=C.fullFilterGroups(raw,u),best={url:u,html:raw,groups:g,rendered:false},score=C.filterCompleteness(g);
  if((g.years||[]).length<30||(g.tags||[]).length<40||(g.play||[]).length<8){
    var wh=C.fetchRendered(u);
    if(wh&&wh.length>500){var wg=C.fullFilterGroups(wh,u),ws=C.filterCompleteness(wg);if(ws>score)best={url:u,html:wh,groups:wg,rendered:true};}
  }
  return best;
};
})(MyAvCore);


/* module: runtime (apps/video/myav/releases/0.1.0-test.1/runtime.js) */
/* MyAv Remote Runtime 0.1.0-test.1 - native Hiker product/UI layer */
var MyAvRemoteRuntime=(function(){
  if(typeof MyAvCore!=='object')throw new Error('MyAvCore missing');
  var C=MyAvCore,R={};
  R.version='0.1.0-test.1';
  R.build=10101;
  R.bootstrapUrl='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/myav/bootstrap_test_v1_b10101.js';

  function s(v){return v===undefined||v===null?'':String(v);}
  function page(path,params){return C.page(path,params||{});}
  function empty(title,desc){return{title:title||'暂无内容',desc:desc||'',url:'hiker://empty',col_type:'text_center_1',extra:{lineVisible:false}};}
  function section(title,desc){return{title:'▌ '+title,desc:desc||'',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}
  function textButton(title,url){return{title:title,url:url,col_type:'text_4',extra:{lineVisible:false}};}
  function movieUrl(m){return page('myavDetail',{u:m.href,code:m.code||''});}
  function movieCard(m){var ds=[],flags=m.flags||[];if(m.code)ds.push(m.code.toUpperCase());if(m.date)ds.push(m.date);if(flags.length)ds.push(flags.join(' · '));return{title:m.title||m.code||'影片',desc:ds.join(' · '),img:m.img||'',pic_url:m.img||'',url:movieUrl(m),col_type:'movie_3',extra:{lineVisible:false,pageTitle:(m.code||m.title||'影片')}};}
  function renderMovies(d,items){var i;for(i=0;i<items.length;i++)d.push(movieCard(items[i]));}
  function safeDecode(v){try{return decodeURIComponent(s(v));}catch(e){return s(v);}}
  function param(name,def){var v='';try{v=getParam(name,'');}catch(e){v='';}return v?v:(def||'');}
  function currentPage(){try{return parseInt(MY_PAGE,10)||1;}catch(e){return 1;}}
  function activeLabel(title,active){return active?'● '+title:title;}
  function setStateRefresh(key,value){return $('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);refreshPage(false);return'hiker://empty';},key,value);}
  function listForUrl(url,sec,p){var baseHtml=C.fetchHtml(url),target=C.paginatedUrl(url,p,baseHtml),html=p===1?baseHtml:C.fetchHtml(target),items=C.parseMovies(html,sec);return{html:html,url:target,items:items,hasNext:C.hasNext(html)};}
  function errorCard(stage,url,extra){return empty('暂时没有解析到内容',stage+' · '+(extra||'')+(url?'\n'+url:''));}

  function renderSectionTabs(d,key,current){var xs=[['有码','normal'],['欧美','western'],['国产','domestic'],['无码','uncensored']],i;for(i=0;i<xs.length;i++)d.push({title:activeLabel(xs[i][0],current===xs[i][1]),url:setStateRefresh(key,xs[i][1]),col_type:'scroll_button',extra:{lineVisible:false}});}

  function renderHomeTools(d){
    d.push(textButton('搜索',page('myavSearch',{})));
    d.push(textButton('高级筛选',page('myavFilters',{})));
    d.push(textButton('分类索引',page('myavIndices',{})));
    d.push(textButton('排行榜',page('myavRankings',{})));
    d.push(textButton('本地收藏',page('myavFavorites',{})));
    d.push(textButton('浏览历史',page('myavHistory',{})));
    d.push(textButton('更多站点',page('myavMore',{})));
    d.push(textButton('设置',page('myavSettings',{})));
  }

  R.home=function(){
    var d=[],p=currentPage(),sec=getMyVar('myav_home_section','normal'),url=C.sectionUrl(sec),res=listForUrl(url,sec,p);
    if(p===1){
      d.push({title:'MyAv',desc:'JAV 资料 · 磁力 · 第三方播放',img:'https://javlist.me/favicon.ico',pic_url:'https://javlist.me/favicon.ico',url:'hiker://empty',col_type:'avatar',extra:{lineVisible:false}});
      renderSectionTabs(d,'myav_home_section',sec);
      renderHomeTools(d);
      d.push(section('最新片源',C.sectionName(sec)+' · 原站实时列表'));
    }
    if(!res.items.length)d.push(errorCard('HOME_PARSE',res.url,'页面已取得但未识别影片卡片'));
    else renderMovies(d,res.items);
    setResult(d);
  };

  R.list=function(){
    var d=[],p=currentPage(),raw=param('u',''),url=safeDecode(raw),name=safeDecode(param('name','')),sec=param('sec','normal');
    if(!url){d.push(empty('缺少列表地址','请从分类、筛选、索引或详情进入'));setResult(d);return;}
    var res=listForUrl(url,sec,p);
    if(p===1){setPageTitle(name||'影片列表');d.push(section(name||'影片列表','MyAv 原站筛选结果'));}
    if(!res.items.length)d.push(errorCard('LIST_PARSE',res.url,'可能是索引页或站点结构发生变化'));else renderMovies(d,res.items);
    setResult(d);
  };

  function renderFilterGroup(d,title,list,currentUrl,stateKey){var i,x;if(!list||!list.length)return;d.push(section(title,'点击后在当前筛选页刷新，不叠加返回栈'));for(i=0;i<list.length;i++){x=list[i];d.push({title:activeLabel(x.text,x.href===currentUrl),url:$('#noLoading#').lazyRule(function(k,u){putMyVar(k,u);refreshPage(false);return'hiker://empty';},stateKey,x.href),col_type:(list.length>10?'flex_button':'scroll_button'),extra:{lineVisible:false}});}}

  R.filters=function(){
    var d=[],p=currentPage(),sec=getMyVar('myav_filter_section','normal'),stateKey='myav_filter_url_'+sec,root=C.sectionUrl(sec),url=getMyVar(stateKey,root),baseHtml=C.fetchHtml(url),target=C.paginatedUrl(url,p,baseHtml),html=p===1?baseHtml:C.fetchHtml(target),groups,items;
    if(p===1){setPageTitle('高级筛选');renderSectionTabs(d,'myav_filter_section',sec);groups=C.filterGroups(baseHtml,url);renderFilterGroup(d,'年份',groups.years,url,stateKey);renderFilterGroup(d,'标签',groups.tags,url,stateKey);renderFilterGroup(d,'资源状态',groups.other,url,stateKey);d.push(section('筛选结果',C.sectionName(sec)));}
    items=C.parseMovies(html,sec);if(!items.length)d.push(errorCard('FILTER_PARSE',target,'当前筛选暂无结果或解析失败'));else renderMovies(d,items);setResult(d);
  };

  R.indices=function(){
    var d=[],defs=C.indexDefs(),i,u;setPageTitle('分类索引');d.push(section('标签分类','片商 / 女优 / 男优 / TAG'));for(i=0;i<defs.length;i++){u=C.indexUrl(defs[i].label);d.push({title:defs[i].name,desc:u?'读取原站完整索引':'入口待站点返回',url:u?page('myavIndexList',{u:u,name:defs[i].name}):'toast://未找到 '+defs[i].name+' 入口',col_type:'text_3',extra:{lineVisible:false}});}setResult(d);
  };

  R.indexList=function(){
    var d=[],p=currentPage(),url=safeDecode(param('u','')),name=safeDecode(param('name','分类索引'));if(!url){d.push(empty('缺少索引地址',''));setResult(d);return;}var first=C.fetchHtml(url),target=C.paginatedUrl(url,p,first),html=p===1?first:C.fetchHtml(target),items=C.parseIndex(html,target),i,x;if(p===1){setPageTitle(name);d.push(section(name,'原站完整分页索引'));}if(!items.length)d.push(errorCard('INDEX_PARSE',target,'未识别索引项'));for(i=0;i<items.length;i++){x=items[i];d.push({title:x.text,url:page('myavList',{u:x.href,name:x.text}),col_type:'flex_button',extra:{lineVisible:false}});}setResult(d);
  };

  R.rankings=function(){
    var d=[],p=currentPage(),root=C.rankRoot(),rootHtml=C.fetchHtml(root),modes=C.rankModes(rootHtml),current=getMyVar('myav_rank_url',modes.length?modes[0].href:root),i,target,html,items;
    if(p===1){setPageTitle('排行榜');d.push(section('热门排名','TOP20 / 周榜 / 月榜'));for(i=0;i<modes.length;i++)d.push({title:activeLabel(modes[i].text,current===modes[i].href),url:setStateRefresh('myav_rank_url',modes[i].href),col_type:'scroll_button',extra:{lineVisible:false}});}
    var first=current===root?rootHtml:C.fetchHtml(current);target=C.paginatedUrl(current,p,first);html=p===1?first:C.fetchHtml(target);items=C.parseMovies(html,'normal');for(i=0;i<items.length;i++){items[i].title='#'+(((p-1)*20)+i+1)+'  '+items[i].title;}if(!items.length)d.push(errorCard('RANK_PARSE',target,''));else renderMovies(d,items);setResult(d);
  };

  function searchKindTabs(d,kind){var xs=[['有码','normal'],['欧美','western'],['国产','domestic']],i;for(i=0;i<xs.length;i++)d.push({title:activeLabel(xs[i][0],kind===xs[i][1]),url:setStateRefresh('myav_search_kind',xs[i][1]),col_type:'scroll_button',extra:{lineVisible:false}});}
  R.search=function(){
    var d=[],p=currentPage(),kind=getMyVar('myav_search_kind','normal'),kw=getMyVar('myav_search_kw','');try{if(MY_KEYWORD)kw=s(MY_KEYWORD);}catch(e){}kw=s(kw).trim();if(p===1){setPageTitle('搜索');searchKindTabs(d,kind);d.push({title:kw||'输入番号 / 标题 / 演员 / 片商 / TAG',desc:'提交后在当前页面刷新',url:"(function(){var q=String(input||'').trim();putMyVar('myav_search_kw',q);refreshPage(false);return 'hiker://empty';})()",col_type:'input',extra:{defaultValue:kw,hint:'番号 / 标题 / 演员 / 片商 / TAG',lineVisible:false}});if(kw)d.push(section('搜索结果',kw+' · '+C.sectionName(kind)));}
    if(!kw){d.push(empty('支持原站三类搜索','有码 / 欧美 / 国产，可搜索番号、标题以及站点支持的演员/片商/TAG'));setResult(d);return;}
    var res=C.search(kind,kw,p);if(!res.items.length)d.push(errorCard('SEARCH_'+res.error,res.url,'若原站搜索表单更新，会保留诊断而不伪造结果'));else renderMovies(d,res.items);setResult(d);
  };

  function linkButtons(d,title,list){var i,x;if(!list||!list.length)return;d.push(section(title,''));for(i=0;i<list.length;i++){x=list[i];d.push({title:x.name,url:page('myavList',{u:x.href,name:x.name}),col_type:'flex_button',extra:{lineVisible:false}});}}
  function renderPlayback(d,code){
    d.push(section('第三方在线播放','MissAV / 123AV / Jable · 共享播放 SDK'));
    if(!code){d.push(empty('缺少可用于匹配的番号','该条目无法调用第三方番号播放'));return;}
    try{if(typeof JAVPlaybackManager!=='object')throw new Error('manager missing');var sdk=JAVPlaybackManager.load('stable'),ps=sdk.providers(),i,p;for(i=0;i<ps.length;i++){p=ps[i];d.push({title:p.name,img:p.icon,pic_url:p.icon,url:sdk.providerUrl(p.id,code),col_type:'icon_small_3',extra:{lineVisible:false,pageTitle:p.name+' · '+code}});}}catch(e){d.push(empty('第三方播放 SDK 暂不可用',s(e.message||e)));}
  }
  function renderMagnetItems(d,mags,limit){var max=limit?Math.min(limit,mags.length):mags.length,i,m,tags;for(i=0;i<max;i++){m=mags[i];tags=[];if(m.hd)tags.push('高清');if(m.sub)tags.push('字幕');d.push({title:(tags.length?'['+tags.join(' · ')+'] ':'')+(m.title||'磁力资源'),desc:[m.size,m.date].filter(function(x){return!!x;}).join(' · ')+'\n点击复制 · 长按发送到云盘小程序',url:'copy://'+m.link,col_type:'text_1',extra:{lineVisible:false,longClick:C.magnetLongClicks(m.link)}});}return max;}

  R.detail=function(){
    var d=[],url=safeDecode(param('u',''));if(!url){d.push(empty('缺少影片地址',''));setResult(d);return;}var x=C.detail(url),saved=C.isFavorite(x.key),desc=[x.code?x.code.toUpperCase():'',x.date,x.duration].filter(function(v){return!!v;}).join(' · ');setPageTitle(x.code||'影片详情');C.touchHistory({key:x.key,href:x.href,title:x.title,code:x.code,date:x.date,img:x.img,rawImg:x.cover,section:'normal',flags:[]});
    d.push({title:x.title||x.code||'影片详情',desc:desc,img:x.img,pic_url:x.img,url:'hiker://empty',col_type:'movie_1_vertical_pic_blur',extra:{lineVisible:false}});
    renderPlayback(d,x.code);
    d.push(textButton(x.magnets.length?'磁力 '+x.magnets.length:'磁力',page('myavMagnets',{u:url})));
    d.push(textButton(x.samples.length?'预览 '+x.samples.length:'预览',page('myavPreview',{u:url})));
    d.push(textButton(saved?'已收藏':'收藏',$('#noLoading#').lazyRule(function(item){var M=$.require('myav'),ok=M.toggleFavorite(item);refreshPage(false);return'toast://'+(ok?'已加入本地收藏':'已取消本地收藏');},{key:x.key,href:x.href,title:x.title,code:x.code,date:x.date,img:x.img,rawImg:x.cover,section:'normal',flags:[]})));
    d.push(textButton('原站','web://'+url));
    if(x.videos&&x.videos.length){d.push(section('原站预览视频','检测到 '+x.videos.length+' 条媒体地址'));for(var vi=0;vi<Math.min(3,x.videos.length);vi++)d.push({title:'播放预览 '+(vi+1),url:x.videos[vi]+'#isVideo=true#',col_type:'text_1',extra:{lineVisible:false}});}
    d.push(section('档案',desc||'原站资料'));if(x.code)d.push({title:'番号 · '+x.code.toUpperCase(),url:'copy://'+x.code,col_type:'scroll_button',extra:{lineVisible:false}});if(x.date)d.push({title:'日期 · '+x.date,url:'hiker://empty',col_type:'scroll_button',extra:{lineVisible:false}});if(x.duration)d.push({title:'时长 · '+x.duration,url:'hiker://empty',col_type:'scroll_button',extra:{lineVisible:false}});
    linkButtons(d,'导演',x.director);linkButtons(d,'片商',x.maker);linkButtons(d,'系列',x.series);linkButtons(d,'类别',x.category);linkButtons(d,'演员',x.actors);linkButtons(d,'男优',x.maleActors);linkButtons(d,'TAG',x.tags);
    if(x.story)d.push({title:x.story,url:'hiker://empty',col_type:'long_text',extra:{lineVisible:false}});
    d.push(section('磁力快速预览',x.magnets.length?x.magnets.length+' 条资源':'当前详情未解析到磁力'));if(x.magnets.length){renderMagnetItems(d,x.magnets,3);if(x.magnets.length>3)d.push({title:'查看全部 '+x.magnets.length+' 条磁力',url:page('myavMagnets',{u:url}),col_type:'text_center_1',extra:{lineVisible:false}});}else d.push(empty('暂无磁力','新片可能尚未发布资源；不会把“无资源”伪装成解析成功'));
    if(x.samples&&x.samples.length){d.push(section('预览图片',x.samples.length+' 张'));for(var i=0;i<Math.min(6,x.samples.length);i++)d.push({title:'预览 '+(i+1),img:C.image(x.samples[i],url),pic_url:C.image(x.samples[i],url),url:'pics://'+x.samples[i],col_type:'pic_3',extra:{lineVisible:false}});if(x.samples.length>6)d.push({title:'查看全部 '+x.samples.length+' 张',url:page('myavPreview',{u:url}),col_type:'text_center_1',extra:{lineVisible:false}});}
    setResult(d);
  };

  R.magnets=function(){var d=[],url=safeDecode(param('u',''));if(!url){d.push(empty('缺少影片地址',''));setResult(d);return;}var x=C.detail(url);setPageTitle('磁力 · '+(x.code||''));d.push(section('磁力资源',x.magnets.length+' 条 · 点击复制，长按调用云盘'));if(!x.magnets.length)d.push(empty('暂无磁力资源','可打开原站确认是否尚未发布'));else renderMagnetItems(d,x.magnets,0);setResult(d);};

  R.preview=function(){var d=[],url=safeDecode(param('u',''));if(!url){d.push(empty('缺少影片地址',''));setResult(d);return;}var x=C.detail(url);setPageTitle('预览 · '+(x.code||''));d.push(section('预览图片',x.samples.length+' 张'));if(!x.samples.length)d.push(empty('暂无预览图片','原站可能需要脚本展开，当前已尝试渲染后页面'));for(var i=0;i<x.samples.length;i++){var iu=C.image(x.samples[i],url);d.push({title:(x.code||'预览')+' · '+(i+1)+'/'+x.samples.length,img:iu,pic_url:iu,url:'pics://'+x.samples[i],col_type:'pic_1_full',extra:{lineVisible:false}});}setResult(d);};

  R.favorites=function(){var d=[],a=C.favoriteList(),i;setPageTitle('本地收藏');d.push(section('本地收藏',a.length+' 条 · 保存在手机本地'));if(!a.length)d.push(empty('还没有收藏','在影片详情页点击“收藏”即可'));for(i=0;i<a.length;i++)d.push(movieCard(a[i]));setResult(d);};
  R.history=function(){var d=[],a=C.historyList(),i;setPageTitle('浏览历史');d.push(section('最近浏览',a.length+' 条 · 本地记录'));if(!a.length)d.push(empty('暂无浏览历史','打开影片详情后会自动记录'));for(i=0;i<a.length;i++)d.push(movieCard(a[i]));setResult(d);};

  R.more=function(){var d=[],xs=C.externalSites(),i;setPageTitle('更多站点');d.push(section('MyAv 相关入口','首版保留原站外围独立站入口；主站资料库已原生化'));for(i=0;i<xs.length;i++)d.push({title:xs[i].name,desc:xs[i].url,url:'web://'+xs[i].url,col_type:'text_1',extra:{lineVisible:false}});d.push(empty('视频在线 / 韩漫','原站导航目前没有稳定直链可由普通 HTML 解析，Test1 不伪造入口；后续按实机与站点链继续原生化'));setResult(d);};

  R.settings=function(){var d=[],boot=R.bootstrapUrl;setPageTitle('MyAv 设置');d.push(section('运行信息','Test 通道 · 自用远程版'));d.push({title:'版本',desc:R.version+' · Build '+R.build,url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}});d.push({title:'数据源',desc:C.base,url:'web://'+C.base+'/',col_type:'text_1',extra:{lineVisible:false}});d.push({title:'重新获取首页导航',desc:'清除 20 分钟导航缓存，下次请求重新发现站点入口',url:$('#noLoading#').lazyRule(function(k1,k2){clearItem(k1);clearItem(k2);return'toast://导航缓存已重置';},C.homeCacheKey,C.homeCacheTsKey),col_type:'text_1',extra:{lineVisible:false}});d.push({title:'检查 Test 更新',desc:'只检查当前 MyAv Test Remote Release',url:$('#noLoading#').lazyRule(function(b){try{require(b+'?v=10101',{headers:{'Cache-Control':'no-cache'}},10101);return MyAvBoot.check();}catch(e){return'toast://检查失败：'+String(e.message||e);}},boot),col_type:'text_1',extra:{lineVisible:false}});d.push({title:'回退 Remote Release',desc:'仅在后续存在 previous release 时生效',url:$('#noLoading#').lazyRule(function(b){try{require(b+'?v=10101',{headers:{'Cache-Control':'no-cache'}},10101);return MyAvBoot.rollback();}catch(e){return'toast://回退失败：'+String(e.message||e);}},boot),col_type:'text_1',extra:{lineVisible:false}});setResult(d);};

  R.toggleFavorite=function(item){return C.toggleFavorite(item);};
  R.core=function(){return C;};
  R.module=function(){return{home:R.home,list:R.list,detail:R.detail,magnets:R.magnets,preview:R.preview,filters:R.filters,indices:R.indices,indexList:R.indexList,rankings:R.rankings,search:R.search,favorites:R.favorites,history:R.history,more:R.more,settings:R.settings,toggleFavorite:R.toggleFavorite,core:R.core};};
  return R;
})();


/* module: runtimePatch2 (apps/video/myav/releases/0.1.0-test.2/runtime_patch.js) */
/* MyAv 0.1.0-test.2 - runtime/image UI patch */
(function(R,C){
  if(!R||!C)throw new Error('MyAv runtime/core missing for Test2 patch');
  R.version='0.1.0-test.2';
  R.build=10102;
  R.bootstrapUrl='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/myav/bootstrap_test_v2_b10102.js';
  R.appIcon=C.appIcon;

  R.home=function(){
    var d=[],p=1;try{p=parseInt(MY_PAGE,10)||1;}catch(e){p=1;}
    var sec=getMyVar('myav_home_section','normal'),url=C.sectionUrl(sec),baseHtml=C.fetchHtml(url),target=C.paginatedUrl(url,p,baseHtml),html=p===1?baseHtml:C.fetchHtml(target),items=C.parseMovies(html,sec),i,m,ds,flags;
    function stateButton(title,id){return{title:(sec===id?'● ':'')+title,url:$('#noLoading#').lazyRule(function(v){putMyVar('myav_home_section',v);refreshPage(false);return'hiker://empty';},id),col_type:'scroll_button',extra:{lineVisible:false}};}
    function tool(title,path){return{title:title,url:C.page(path,{}),col_type:'text_4',extra:{lineVisible:false}};}
    if(p===1){
      d.push({title:'MyAv',desc:'JAV 资料 · 磁力 · 第三方播放',img:C.appIcon,pic_url:C.appIcon,url:'hiker://empty',col_type:'avatar',extra:{lineVisible:false}});
      d.push(stateButton('有码','normal'));d.push(stateButton('欧美','western'));d.push(stateButton('国产','domestic'));d.push(stateButton('无码','uncensored'));
      d.push(tool('搜索','myavSearch'));d.push(tool('高级筛选','myavFilters'));d.push(tool('分类索引','myavIndices'));d.push(tool('排行榜','myavRankings'));
      d.push(tool('本地收藏','myavFavorites'));d.push(tool('浏览历史','myavHistory'));d.push(tool('更多站点','myavMore'));d.push(tool('设置','myavSettings'));
      d.push({title:'▌ 最新片源',desc:C.sectionName(sec)+' · 原站实时列表',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}});
    }
    if(!items.length)d.push({title:'暂时没有解析到内容',desc:'HOME_PARSE · 页面已取得但未识别影片卡片\n'+target,url:'hiker://empty',col_type:'text_center_1',extra:{lineVisible:false}});
    for(i=0;i<items.length;i++){
      m=items[i];ds=[];flags=m.flags||[];if(m.code)ds.push(String(m.code).toUpperCase());if(m.date)ds.push(m.date);if(flags.length)ds.push(flags.join(' · '));
      d.push({title:m.title||m.code||'影片',desc:ds.join(' · '),img:m.img||'',pic_url:m.img||'',url:C.page('myavDetail',{u:m.href,code:m.code||''}),col_type:'movie_3',extra:{lineVisible:false,pageTitle:(m.code||m.title||'影片')}});
    }
    setResult(d);
  };

  R.settings=function(){
    var d=[],boot=R.bootstrapUrl;setPageTitle('MyAv 设置');
    d.push({title:'▌ 运行信息',desc:'Test 通道 · 自用远程版',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}});
    d.push({title:'版本',desc:R.version+' · Build '+R.build,url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}});
    d.push({title:'数据源',desc:C.base,url:'web://'+C.base+'/',col_type:'text_1',extra:{lineVisible:false}});
    d.push({title:'图片链',desc:'Test2 · lazy-load 真图优先 / href 聚合 / og:image 详情封面',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}});
    d.push({title:'重新获取首页导航',desc:'同时清除站点导航缓存',url:$('#noLoading#').lazyRule(function(k1,k2){clearItem(k1);clearItem(k2);return'toast://导航缓存已重置';},C.homeCacheKey,C.homeCacheTsKey),col_type:'text_1',extra:{lineVisible:false}});
    d.push({title:'检查 Test 更新',desc:'只检查当前 MyAv Test Remote Release',url:$('#noLoading#').lazyRule(function(b){try{require(b+'?v=10102',{headers:{'Cache-Control':'no-cache'}},10102);return MyAvBoot.check();}catch(e){return'toast://检查失败：'+String(e.message||e);}},boot),col_type:'text_1',extra:{lineVisible:false}});
    d.push({title:'回退 Remote Release',desc:'可回退到上一 Test Release',url:$('#noLoading#').lazyRule(function(b){try{require(b+'?v=10102',{headers:{'Cache-Control':'no-cache'}},10102);return MyAvBoot.rollback();}catch(e){return'toast://回退失败：'+String(e.message||e);}},boot),col_type:'text_1',extra:{lineVisible:false}});
    setResult(d);
  };
})(MyAvRemoteRuntime,MyAvCore);


/* module: uiPatch3 (apps/video/myav/releases/0.1.0-test.3/ui_patch.js) */
/* MyAv 0.1.0-test.3 - product UI redesign */
(function(R,C){
  if(!R||!C)throw new Error('MyAv runtime/core missing for Test3 UI patch');
  R.version='0.1.0-test.3';
  R.build=10103;
  R.bootstrapUrl='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/myav/bootstrap_test_v3_b10103.js';

  var A='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/myav/assets/';
  function S(v){return v===undefined||v===null?'':String(v);}
  function dec(v){try{return decodeURIComponent(S(v));}catch(e){return S(v);}}
  function P(name,def){var v='';try{v=getParam(name,'');}catch(e){}return v?v:(def||'');}
  function curPage(){try{return parseInt(MY_PAGE,10)||1;}catch(e){return 1;}}
  function line(title,desc){return{title:title,desc:desc||'',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}
  function section(title,desc){return line('▌ '+title,desc||'');}
  function empty(title,desc){return{title:title,desc:desc||'',url:'hiker://empty',col_type:'text_center_1',extra:{lineVisible:false}};}
  function stateBtn(title,id,cur,key){return{title:(id===cur?'● ':'')+title,url:$('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);refreshPage(false);return'hiker://empty';},key,id),col_type:'scroll_button',extra:{lineVisible:false}};}
  function actionIcon(title,img,url){return{title:title,img:img,pic_url:img,url:url,col_type:'icon_small_4',extra:{lineVisible:false}};}
  function card(m,sec){var meta=[];if(m.code)meta.push(S(m.code).toUpperCase());if(m.date)meta.push(m.date);if(m.flags&&m.flags.length)meta.push(m.flags.join(' · '));return{title:m.title||m.code||'影片',desc:meta.join(' · '),img:m.img||'',pic_url:m.img||'',url:C.page('myavDetail',{u:m.href,code:m.code||'',sec:sec||m.section||'normal'}),col_type:'movie_2',extra:{lineVisible:false,pageTitle:(m.code||m.title||'影片')}};}
  function list(url,sec,p){var first=C.fetchHtml(url),target=C.paginatedUrl(url,p,first),html=p===1?first:C.fetchHtml(target);return{url:target,html:html,items:C.parseMovies(html,sec)};}

  R.home=function(){
    var d=[],p=curPage(),sec=getMyVar('myav_home_section','normal'),url=C.sectionUrl(sec),res=list(url,sec,p),i;
    if(p===1){
      d.push({title:'MyAv',desc:C.sectionName(sec)+'资料库 · 磁力 · 预览 · 第三方播放',img:C.appIcon,pic_url:C.appIcon,url:'hiker://empty',col_type:'icon_1_left_pic',extra:{lineVisible:false}});
      d.push(stateBtn('有码','normal',sec,'myav_home_section'));d.push(stateBtn('欧美','western',sec,'myav_home_section'));d.push(stateBtn('国产','domestic',sec,'myav_home_section'));d.push(stateBtn('无码','uncensored',sec,'myav_home_section'));
      d.push(actionIcon('搜索',A+'search.svg',C.page('myavSearch',{})));
      d.push(actionIcon('筛选',A+'filter.svg',C.page('myavFilters',{})));
      d.push(actionIcon('分类',A+'category.svg',C.page('myavIndices',{})));
      d.push(actionIcon('排行',A+'rank.svg',C.page('myavRankings',{})));
      d.push({title:'收藏',url:C.page('myavFavorites',{}),col_type:'text_4',extra:{lineVisible:false}});
      d.push({title:'历史',url:C.page('myavHistory',{}),col_type:'text_4',extra:{lineVisible:false}});
      d.push({title:'更多',url:C.page('myavMore',{}),col_type:'text_4',extra:{lineVisible:false}});
      d.push({title:'设置',url:C.page('myavSettings',{}),col_type:'text_4',extra:{lineVisible:false}});
      d.push(section(C.sectionName(sec)+' · 最新更新','原站实时数据 · '+(sec==='western'?'欧美库':sec==='domestic'?'国产库':sec==='uncensored'?'无码流出筛选':'有码主库')));
    }
    if(!res.items.length)d.push(empty('当前频道暂无可显示内容','页面地址：'+res.url+'\n若原站有内容则属于 Parser 差异，请继续反馈截图。'));
    for(i=0;i<res.items.length;i++)d.push(card(res.items[i],sec));
    setResult(d);
  };

  function providerArea(d,code,sec){
    d.push(section('在线播放',sec==='western'||sec==='domestic'?'当前频道优先保留原站资料与磁力':'MissAV / 123AV / Jable'));
    if(sec==='western'||sec==='domestic'){d.push(line('第三方 JAV 播放仅用于番号型条目','欧美/国产条目编号体系不同，避免提交无效番号造成假失败。'));return;}
    if(!code){d.push(empty('没有识别到番号','暂时不能调用共享 JAV Playback'));return;}
    try{var sdk=JAVPlaybackManager.load('stable'),ps=sdk.providers(),i,p;for(i=0;i<ps.length;i++){p=ps[i];d.push({title:p.name,img:p.icon,pic_url:p.icon,url:sdk.providerUrl(p.id,code),col_type:'icon_small_3',extra:{lineVisible:false,pageTitle:p.name+' · '+code}});}}catch(e){d.push(empty('播放 SDK 暂不可用',S(e.message||e)));}
  }
  function linkRow(d,label,list){var i,x;if(!list||!list.length)return;d.push(section(label,''));for(i=0;i<list.length;i++){x=list[i];d.push({title:x.name,url:C.page('myavList',{u:x.href,name:x.name}),col_type:'flex_button',extra:{lineVisible:false}});}}

  R.detail=function(){
    var d=[],url=dec(P('u','')),sec=P('sec','');if(!url){setResult([empty('缺少影片地址','')]);return;}
    var x=C.detail(url);if(!sec)sec=x.section||C.detailFamily(url);var saved=C.isFavorite(x.key),meta=[];if(x.code)meta.push(S(x.code).toUpperCase());if(x.date)meta.push(x.date);if(x.duration)meta.push(x.duration);
    setPageTitle(x.code||x.title||'影片详情');C.touchHistory({key:x.key,href:x.href,title:x.title,code:x.code,date:x.date,img:x.img,rawImg:x.cover,section:sec,flags:[]});
    d.push({title:x.title||x.code||'影片详情',desc:meta.join(' · '),img:x.img||C.appIcon,pic_url:x.img||C.appIcon,url:'hiker://empty',col_type:'movie_1_left_pic',extra:{lineVisible:false}});
    if(x.code)d.push({title:'番号  '+S(x.code).toUpperCase(),url:'copy://'+x.code,col_type:'scroll_button',extra:{lineVisible:false}});
    if(x.date)d.push({title:'日期  '+x.date,url:'hiker://empty',col_type:'scroll_button',extra:{lineVisible:false}});
    if(x.duration)d.push({title:'时长  '+x.duration,url:'hiker://empty',col_type:'scroll_button',extra:{lineVisible:false}});
    providerArea(d,x.code,sec);
    d.push(section('快捷操作','磁力、预览与收藏集中在这里'));
    d.push(actionIcon(x.magnets&&x.magnets.length?'磁力 '+x.magnets.length:'磁力',A+'magnet.svg',C.page('myavMagnets',{u:url})));
    d.push(actionIcon(x.samples&&x.samples.length?'预览 '+x.samples.length:'预览',A+'preview.svg',C.page('myavPreview',{u:url})));
    d.push(actionIcon(saved?'已收藏':'收藏',A+'favorite.svg',$('#noLoading#').lazyRule(function(item){var M=$.require('myav'),ok=M.toggleFavorite(item);refreshPage(false);return'toast://'+(ok?'已加入本地收藏':'已取消本地收藏');},{key:x.key,href:x.href,title:x.title,code:x.code,date:x.date,img:x.img,rawImg:x.cover,section:sec,flags:[]})));
    d.push(actionIcon('原站',C.appIcon,'web://'+url));
    if(x.story){d.push(section('简介',''));d.push(line(x.story,''));}
    if(x.videos&&x.videos.length){d.push(section('原站预览视频','识别到 '+x.videos.length+' 条媒体地址'));d.push({title:'▶ 播放原站预览',desc:'优先打开第一条；完整图片预览请使用上方“预览”',url:x.videos[0]+'#isVideo=true#',col_type:'text_1',extra:{lineVisible:false}});}
    d.push(section('影片资料',meta.join(' · ')||'原站资料'));
    if(x.code)d.push(line('番号',S(x.code).toUpperCase()));if(x.date)d.push(line('发行日期',x.date));if(x.duration)d.push(line('时长',x.duration));
    linkRow(d,'导演',x.director);linkRow(d,'片商',x.maker);linkRow(d,'系列',x.series);linkRow(d,'类别',x.category);linkRow(d,'演员',x.actors);linkRow(d,'男优',x.maleActors);linkRow(d,'标签',x.tags);
    setResult(d);
  };

  R.settings=function(){var d=[],boot=R.bootstrapUrl;setPageTitle('MyAv 设置');d.push(section('运行状态','Test 通道 · 自用远程版'));d.push(line('版本',R.version+' · Build '+R.build));d.push(line('数据源',C.base));d.push(line('频道协议','有码 /c · 欧美 /c4 · 国产 /c3 · 无码=有码动态筛选'));d.push({title:'重新发现站点导航',desc:'清除站点导航缓存并重新读取真实频道链接',url:$('#noLoading#').lazyRule(function(k1,k2){clearItem(k1);clearItem(k2);return'toast://导航缓存已清除';},C.homeCacheKey,C.homeCacheTsKey),col_type:'text_1',extra:{lineVisible:false}});d.push({title:'检查 Test 更新',url:$('#noLoading#').lazyRule(function(b){try{require(b+'?v=10103',{headers:{'Cache-Control':'no-cache'}},10103);return MyAvBoot.check();}catch(e){return'toast://检查失败：'+String(e.message||e);}},boot),col_type:'text_1',extra:{lineVisible:false}});d.push({title:'回退上一 Test',url:$('#noLoading#').lazyRule(function(b){try{require(b+'?v=10103',{headers:{'Cache-Control':'no-cache'}},10103);return MyAvBoot.rollback();}catch(e){return'toast://回退失败：'+String(e.message||e);}},boot),col_type:'text_1',extra:{lineVisible:false}});setResult(d);};
})(MyAvRemoteRuntime,MyAvCore);


/* module: uiPatch4 (apps/video/myav/releases/0.1.0-test.4/ui_patch.js) */
/* MyAv 0.1.0-test.4 - category center + magnet UI refinement */
(function(R,C){
  if(!R||!C)throw new Error('MyAv runtime/core missing for Test4 UI patch');
  R.version='0.1.0-test.4';
  R.build=10104;
  R.bootstrapUrl='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/myav/bootstrap_test_v4_b10104.js';
  var A='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/myav/assets/';
  function S(v){return v===undefined||v===null?'':String(v);}
  function dec(v){try{return decodeURIComponent(S(v));}catch(e){return S(v);}}
  function P(name,def){var v='';try{v=getParam(name,'');}catch(e){}return v?v:(def||'');}
  function curPage(){try{return parseInt(MY_PAGE,10)||1;}catch(e){return 1;}}
  function section(title,desc){return{title:'▌ '+title,desc:desc||'',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}
  function empty(title,desc){return{title:title,desc:desc||'',url:'hiker://empty',col_type:'text_center_1',extra:{lineVisible:false}};}
  function chip(title,url){return{title:title,url:url,col_type:'scroll_button',extra:{lineVisible:false}};}
  function block(title,url){return{title:title,url:url,col_type:'text_3',extra:{lineVisible:false}};}
  function routeList(label,href,sec){return C.page('myavList',{u:href,name:label,sec:sec||'normal'});}
  function menuSec(label,href){return C.sectionForIndex(href,label);}

  R.indices=function(){
    var d=[],g=C.menuGroups(),i,x,ext=C.externalSites();setPageTitle('分类中心');
    d.push(section('资源频道','主库与外围站点'));
    d.push(block('有码',routeList('有码',C.sectionUrl('normal'),'normal')));
    d.push(block('欧美',routeList('欧美',C.sectionUrl('western'),'western')));
    d.push(block('国产',routeList('国产',C.sectionUrl('domestic'),'domestic')));
    d.push(block('无码',routeList('无码',C.sectionUrl('uncensored'),'uncensored')));
    for(i=0;i<ext.length;i++){
      if(ext[i].name==='MyAv原站'||ext[i].name==='欧美独立站')continue;
      d.push(block(ext[i].name,'web://'+ext[i].url));
    }
    d.push(block('视频在线','toast://原站当前未暴露稳定直链，暂不伪造入口'));
    d.push(block('韩漫','toast://原站当前未暴露稳定直链，暂不伪造入口'));

    d.push(section('标签分类','完整读取原站片商 / 女优 / 男优 / TAG 索引'));
    if(!g.tags.length)d.push(empty('标签分类暂未发现','可在设置中“重新发现站点导航”后再试'));
    for(i=0;i<g.tags.length;i++){x=g.tags[i];d.push(block(x.text,C.page('myavIndexList',{u:x.href,name:x.text,sec:menuSec(x.text,x.href)})));}

    d.push(section('有码热门','原站热门专题'));
    for(i=0;i<g.hot.length;i++){x=g.hot[i];d.push(block(x.text,routeList(x.text,x.href,'normal')));}

    d.push(section('片商新番','原站当前重点片商'));
    for(i=0;i<g.studios.length;i++){x=g.studios[i];d.push(block(x.text,routeList(x.text,x.href,'normal')));}

    d.push(section('发现工具','排行与三类搜索'));
    d.push(block('排行榜',C.page('myavRankings',{})));
    var searchPage=C.page('myavSearch',{});
    d.push(block('有码查询',$('#noLoading#').lazyRule(function(kind,u){putMyVar('myav_search_kind',kind);return u;},'normal',searchPage)));
    d.push(block('欧美查询',$('#noLoading#').lazyRule(function(kind,u){putMyVar('myav_search_kind',kind);return u;},'western',searchPage)));
    d.push(block('国产查询',$('#noLoading#').lazyRule(function(kind,u){putMyVar('myav_search_kind',kind);return u;},'domestic',searchPage)));
    setResult(d);
  };

  R.indexList=function(){
    var d=[],p=curPage(),url=dec(P('u','')),name=dec(P('name','分类索引')),sec=P('sec','');if(!url){setResult([empty('缺少索引地址','')]);return;}
    if(!sec)sec=C.sectionForIndex(url,name);var first=C.fetchHtml(url),target=C.paginatedUrl(url,p,first),html=p===1?first:C.fetchHtml(target),items=C.parseIndexEntries(html,target,name),i,x;
    if(p===1){setPageTitle(name);d.push(section(name,'原站完整分页索引 · 点击条目进入对应影片列表'));}
    if(!items.length)d.push(empty('当前页未识别到索引条目','地址：'+target+'\n若原站页面正常，请继续反馈该分类名称。'));
    for(i=0;i<items.length;i++){
      x=items[i];
      if(x.img)d.push({title:x.text,desc:'查看相关影片',img:x.img,pic_url:x.img,url:routeList(x.text,x.href,x.section||sec),col_type:'movie_2',extra:{lineVisible:false,pageTitle:x.text}});
      else d.push({title:x.text,url:routeList(x.text,x.href,x.section||sec),col_type:'flex_button',extra:{lineVisible:false}});
    }
    setResult(d);
  };

  function magFilterUrl(k,v){return $('#noLoading#').lazyRule(function(key,val){putMyVar(key,val);refreshPage(false);return'hiker://empty';},k,v);}
  function magTitle(m,x,i){var tags=[];if(m.sub)tags.push('字幕');if(m.hd)tags.push('高清');return(tags.length?'['+tags.join(' · ')+'] ':'')+(m.title||((x.code||'资源')+' · 资源 '+('0'+(i+1)).slice(-2)));}
  R.magnets=function(){
    var d=[],url=dec(P('u',''));if(!url){setResult([empty('缺少影片地址','')]);return;}var x=C.detail(url),filter=getMyVar('myav_mag_filter','all'),sort=getMyVar('myav_mag_sort','default'),a=(x.magnets||[]).slice(),i,m,show=[];
    setPageTitle('磁力 · '+(x.code||'资源'));
    d.push({title:x.code?S(x.code).toUpperCase():'磁力资源',desc:a.length+' 条资源 · 点击复制 · 长按发送到云盘',img:x.img||A+'magnet.svg',pic_url:x.img||A+'magnet.svg',url:'hiker://empty',col_type:'icon_1_left_pic',extra:{lineVisible:false}});
    d.push(chip((filter==='all'?'● ':'')+'全部',magFilterUrl('myav_mag_filter','all')));
    d.push(chip((filter==='sub'?'● ':'')+'字幕',magFilterUrl('myav_mag_filter','sub')));
    d.push(chip((filter==='hd'?'● ':'')+'高清',magFilterUrl('myav_mag_filter','hd')));
    d.push(chip((sort==='default'?'● ':'')+'默认',magFilterUrl('myav_mag_sort','default')));
    d.push(chip((sort==='size'?'● ':'')+'按大小',magFilterUrl('myav_mag_sort','size')));
    d.push(chip((sort==='date'?'● ':'')+'按日期',magFilterUrl('myav_mag_sort','date')));
    for(i=0;i<a.length;i++){m=a[i];if(filter==='sub'&&!m.sub)continue;if(filter==='hd'&&!m.hd)continue;show.push(m);}
    if(sort==='size')show.sort(function(p,q){return C.magnetBytes(q.size)-C.magnetBytes(p.size);});
    if(sort==='date')show.sort(function(p,q){return S(q.date).localeCompare(S(p.date));});
    d.push(section('资源列表',show.length+' / '+a.length+' 条'));
    if(!show.length)d.push(empty('当前筛选没有资源','切换“全部”查看完整磁链'));
    for(i=0;i<show.length;i++){
      m=show[i];var meta=[];if(m.size)meta.push(m.size);if(m.date)meta.push(m.date);if(!meta.length)meta.push('资源 '+('0'+(i+1)).slice(-2));
      d.push({title:magTitle(m,x,i),desc:meta.join(' · ')+'\n点击复制磁链 · 长按：迅雷 / PikPak / 123云盘 / 光鸭',url:'copy://'+m.link,col_type:'text_1',extra:{lineVisible:false,longClick:C.magnetLongClicks(m.link)}});
    }
    setResult(d);
  };

  R.settings=function(){var d=[],boot=R.bootstrapUrl;setPageTitle('MyAv 设置');d.push(section('运行状态','Test 通道 · 自用远程版'));d.push({title:'版本',desc:R.version+' · Build '+R.build,url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}});d.push({title:'分类协议',desc:'完整菜单树 + /t/ 索引条目 + /c /c3 /c4 影片族',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}});d.push({title:'磁链解析',desc:'资源块解析 / 标题清洗 / 大小日期 / 字幕高清筛选',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}});d.push({title:'重新发现站点导航',desc:'清除首页导航缓存，重新读取原站菜单与动态 hash',url:$('#noLoading#').lazyRule(function(k1,k2){clearItem(k1);clearItem(k2);return'toast://导航缓存已清除';},C.homeCacheKey,C.homeCacheTsKey),col_type:'text_1',extra:{lineVisible:false}});d.push({title:'检查 Test 更新',url:$('#noLoading#').lazyRule(function(b){try{require(b+'?v=10104',{headers:{'Cache-Control':'no-cache'}},10104);return MyAvBoot.check();}catch(e){return'toast://检查失败：'+String(e.message||e);}},boot),col_type:'text_1',extra:{lineVisible:false}});d.push({title:'回退上一 Test',url:$('#noLoading#').lazyRule(function(b){try{require(b+'?v=10104',{headers:{'Cache-Control':'no-cache'}},10104);return MyAvBoot.rollback();}catch(e){return'toast://回退失败：'+String(e.message||e);}},boot),col_type:'text_1',extra:{lineVisible:false}});setResult(d);};
})(MyAvRemoteRuntime,MyAvCore);


/* module: uiPatch5 (apps/video/myav/releases/0.1.0-test.5/ui_patch.js) */
/* MyAv 0.1.0-test.5 - search/home icons + native entity pages */
(function(R,C){
  if(!R||!C)throw new Error('MyAv runtime/core missing for Test5 UI patch');
  R.version='0.1.0-test.5';
  R.build=10105;
  R.bootstrapUrl='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/myav/bootstrap_test_v5_b10105.js';
  var A='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/myav/assets/';
  function S(v){return v===undefined||v===null?'':String(v);}
  function dec(v){try{return decodeURIComponent(S(v));}catch(e){return S(v);}}
  function P(name,def){var v='';try{v=getParam(name,'');}catch(e){}return v?v:(def||'');}
  function curPage(){try{return parseInt(MY_PAGE,10)||1;}catch(e){return 1;}}
  function section(title,desc){return{title:'▌ '+title,desc:desc||'',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}
  function empty(title,desc){return{title:title,desc:desc||'',url:'hiker://empty',col_type:'text_center_1',extra:{lineVisible:false}};}
  function chip(title,url){return{title:title,url:url,col_type:'scroll_button',extra:{lineVisible:false}};}
  function stateBtn(title,id,cur,key){return chip((id===cur?'● ':'')+title,$('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);refreshPage(false);return'hiker://empty';},key,id));}
  function actionIcon(title,img,url){return{title:title,img:img,pic_url:img,url:url,col_type:'icon_small_4',extra:{lineVisible:false}};}
  function card(m,sec){var meta=[];if(m.code)meta.push(S(m.code).toUpperCase());if(m.date)meta.push(m.date);if(m.flags&&m.flags.length)meta.push(m.flags.join(' · '));return{title:m.title||m.code||'影片',desc:meta.join(' · '),img:m.img||'',pic_url:m.img||'',url:C.page('myavDetail',{u:m.href,code:m.code||'',sec:sec||m.section||'normal'}),col_type:'movie_2',extra:{lineVisible:false,pageTitle:(m.code||m.title||'影片')}};}
  function list(url,sec,p){var first=C.fetchHtml(url),target=C.paginatedUrl(url,p,first),html=p===1?first:C.fetchHtml(target);return{url:target,html:html,items:C.parseMovies(html,sec)};}

  R.home=function(){
    var d=[],p=curPage(),sec=getMyVar('myav_home_section','normal'),url=C.sectionUrl(sec),res=list(url,sec,p),i;
    if(p===1){
      d.push({title:'MyAv',desc:C.sectionName(sec)+'资料库 · 磁力 · 预览 · 第三方播放',img:C.appIcon,pic_url:C.appIcon,url:'hiker://empty',col_type:'icon_1_left_pic',extra:{lineVisible:false}});
      d.push(stateBtn('有码','normal',sec,'myav_home_section'));d.push(stateBtn('欧美','western',sec,'myav_home_section'));d.push(stateBtn('国产','domestic',sec,'myav_home_section'));d.push(stateBtn('无码','uncensored',sec,'myav_home_section'));
      d.push(actionIcon('搜索',A+'search.svg',C.page('myavSearch',{})));
      d.push(actionIcon('筛选',A+'filter.svg',C.page('myavFilters',{})));
      d.push(actionIcon('分类',A+'category.svg',C.page('myavIndices',{})));
      d.push(actionIcon('排行',A+'rank.svg',C.page('myavRankings',{})));
      d.push(actionIcon('收藏',A+'favorite.svg',C.page('myavFavorites',{})));
      d.push(actionIcon('历史',A+'history.svg',C.page('myavHistory',{})));
      d.push(actionIcon('更多',A+'more.svg',C.page('myavMore',{})));
      d.push(actionIcon('设置',A+'settings.svg',C.page('myavSettings',{})));
      d.push(section(C.sectionName(sec)+' · 最新更新','原站实时数据'));
    }
    if(!res.items.length)d.push(empty('当前频道暂无可显示内容','页面地址：'+res.url));
    for(i=0;i<res.items.length;i++)d.push(card(res.items[i],sec));
    setResult(d);
  };

  R.search=function(){
    var d=[],p=curPage(),kind=getMyVar('myav_search_kind','normal'),kw=getMyVar('myav_search_kw',''),xs=[['有码','normal'],['欧美','western'],['国产','domestic']],i,res;
    try{if(MY_KEYWORD)kw=S(MY_KEYWORD);}catch(e){}kw=S(kw).trim();
    if(p===1){
      setPageTitle('搜索');
      for(i=0;i<xs.length;i++)d.push(stateBtn(xs[i][0],xs[i][1],kind,'myav_search_kind'));
      d.push({title:kw||'',desc:'',url:"(function(){var q=String(input||'').trim();putMyVar('myav_search_kw',q);refreshPage(false);return 'hiker://empty';})()",col_type:'input',extra:{defaultValue:kw,hint:'输入关键词',lineVisible:false}});
      d.push({title:'番号 / 标题 / 演员 / 片商 / TAG',desc:kw?'正在搜索：'+kw:'输入后直接提交，结果在当前页刷新',url:'hiker://empty',col_type:'text_center_1',extra:{lineVisible:false}});
    }
    if(!kw){setResult(d);return;}
    res=C.search(kind,kw,p);
    if(!res.items.length)d.push(empty('没有搜索结果','若原站有结果请继续反馈关键词'));
    for(i=0;i<res.items.length;i++)d.push(card(res.items[i],kind));
    setResult(d);
  };

  R.indexList=function(){
    var d=[],p=curPage(),url=dec(P('u','')),name=dec(P('name','分类索引')),sec=P('sec','');if(!url){setResult([empty('缺少索引地址','')]);return;}
    if(!sec)sec=C.sectionForIndex(url,name);var first=C.fetchHtml(url),target=C.paginatedUrl(url,p,first),html=p===1?first:C.fetchHtml(target),items=C.parseIndexEntries(html,target,name),i,x,params;
    if(p===1){setPageTitle(name);d.push(section(name,'原站完整分页索引 · 点击进入实体页'));}
    if(!items.length)d.push(empty('当前页未识别到索引条目','地址：'+target));
    for(i=0;i<items.length;i++){
      x=items[i];params={u:x.href,name:x.text,sec:x.section||sec,etype:C.entityType(name)};if(x.rawImg)params.img=x.rawImg;
      if(x.img)d.push({title:x.text,desc:'查看资料与相关作品',img:x.img,pic_url:x.img,url:C.page('myavList',params),col_type:'movie_2',extra:{lineVisible:false,pageTitle:x.text}});
      else d.push({title:x.text,url:C.page('myavList',params),col_type:'flex_button',extra:{lineVisible:false}});
    }
    setResult(d);
  };

  R._test5BaseList=R.list;
  R.list=function(){
    var url=dec(P('u',''));if(!/\/t(?:\d+)?\//i.test(url)){return R._test5BaseList();}
    var d=[],p=curPage(),name=dec(P('name','分类')),sec=P('sec','normal'),fallbackImg=dec(P('img','')),etype=P('etype',''),metaHtml=C.fetchHtml(url),meta=C.entityMeta(metaHtml,url,name,fallbackImg,etype),key='myav_entity_'+C.simpleHash(url),current=getMyVar(key,url),first=current===url?metaHtml:C.fetchHtml(current),target=C.paginatedUrl(current,p,first),html=p===1?first:C.fetchHtml(target),items=C.parseMovies(html,sec),i,f;
    if(p===1){
      setPageTitle(name);
      d.push({title:name,desc:(meta.count?meta.count+' 部作品 · ':'')+meta.typeLabel+' · MyAv 原站实体页',img:meta.img||C.appIcon,pic_url:meta.img||C.appIcon,url:'hiker://empty',col_type:'icon_1_left_pic',extra:{lineVisible:false}});
      if(meta.filters&&meta.filters.length){
        d.push(section('资源筛选','原站实时筛选'));
        for(i=0;i<meta.filters.length;i++){f=meta.filters[i];d.push(chip(((current===f.href||(current===url&&f.text==='全部'))?'● ':'')+f.text,$('#noLoading#').lazyRule(function(k,u){putMyVar(k,u);refreshPage(false);return'hiker://empty';},key,f.href)));}
      }
      d.push(section('作品列表',meta.count?meta.count+' 部作品':'原站相关作品'));
    }
    if(!items.length)d.push(empty('当前筛选暂无作品','地址：'+target));
    for(i=0;i<items.length;i++)d.push(card(items[i],sec));
    setResult(d);
  };

  R.settings=function(){var d=[],boot=R.bootstrapUrl;setPageTitle('MyAv 设置');d.push(section('运行状态','Test 通道 · 自用远程版'));d.push({title:'版本',desc:R.version+' · Build '+R.build,url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}});d.push({title:'实体页',desc:'/t/ 女优 / 男优 / 片商 / TAG：头像、作品数、原站筛选、分页作品流',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}});d.push({title:'搜索输入',desc:'短提示输入框，释放实际输入空间',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}});d.push({title:'重新发现站点导航',desc:'清除首页导航缓存并重新读取原站菜单',url:$('#noLoading#').lazyRule(function(k1,k2){clearItem(k1);clearItem(k2);return'toast://导航缓存已清除';},C.homeCacheKey,C.homeCacheTsKey),col_type:'text_1',extra:{lineVisible:false}});d.push({title:'检查 Test 更新',url:$('#noLoading#').lazyRule(function(b){try{require(b+'?v=10105',{headers:{'Cache-Control':'no-cache'}},10105);return MyAvBoot.check();}catch(e){return'toast://检查失败：'+String(e.message||e);}},boot),col_type:'text_1',extra:{lineVisible:false}});d.push({title:'回退上一 Test',url:$('#noLoading#').lazyRule(function(b){try{require(b+'?v=10105',{headers:{'Cache-Control':'no-cache'}},10105);return MyAvBoot.rollback();}catch(e){return'toast://回退失败：'+String(e.message||e);}},boot),col_type:'text_1',extra:{lineVisible:false}});setResult(d);};
})(MyAvRemoteRuntime,MyAvCore);


/* module: uiPatch6A (apps/video/myav/releases/0.1.0-test.6/ui_a.js) */
/* MyAv 0.1.0-test.6 UI-A - home/search/actress hub */
(function(R,C){
if(!R||!C)throw new Error('MyAv runtime/core missing for Test6 UI-A');
R.version='0.1.0-test.6';R.build=10106;R.bootstrapUrl='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/myav/bootstrap_test_v6_b10106.js';
var A='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/myav/assets/';
function S(v){return v===undefined||v===null?'':String(v);}function P(n,d){var v='';try{v=getParam(n,'');}catch(e){}return v?v:(d||'');}function dec(v){try{return decodeURIComponent(S(v));}catch(e){return S(v);}}function pg(){try{return parseInt(MY_PAGE,10)||1;}catch(e){return 1;}}
function sec(t,d){return{title:'▌ '+t,desc:d||'',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}function emp(t,d){return{title:t,desc:d||'',url:'hiker://empty',col_type:'text_center_1',extra:{lineVisible:false}};}function chip(t,u){return{title:t,url:u,col_type:'scroll_button',extra:{lineVisible:false}};}function state(t,id,cur,k){return chip((id===cur?'● ':'')+t,$('#noLoading#').lazyRule(function(a,b){putMyVar(a,b);refreshPage(false);return'hiker://empty';},k,id));}function icon(t,img,u){return{title:t,img:img,pic_url:img,url:u,col_type:'icon_small_4',extra:{lineVisible:false}};}function col(k){return C.layoutGet(k,'2')==='3'?'movie_3':'movie_2';}
function card(m,s,k){var a=[];if(m.code)a.push(S(m.code).toUpperCase());if(m.date)a.push(m.date);if(m.flags&&m.flags.length)a.push(m.flags.join(' · '));return{title:m.title||m.code||'影片',desc:a.join(' · '),img:m.img||'',pic_url:m.img||'',url:C.page('myavDetail',{u:m.href,code:m.code||'',sec:s||m.section||'normal'}),col_type:col(k||'home'),extra:{lineVisible:false,pageTitle:m.code||m.title||'影片'}};}
function list(u,s,p){var f=C.fetchHtml(u),t=C.paginatedUrl(u,p,f),h=p===1?f:C.fetchHtml(t);return{url:t,items:C.parseMovies(h,s)};}function eroute(x,s,e){var p={u:x.href||x.key,name:x.name||x.text||'资料',sec:s||x.sec||x.section||'normal',etype:e||x.etype||'entity'};if(x.rawImg)p.img=x.rawImg;else if(x.img)p.img=x.img;return C.page('myavList',p);}
R.home=function(){var d=[],p=pg(),s=getMyVar('myav_home_section','normal'),u=C.sectionUrl(s),r=list(u,s,p),i;if(p===1){d.push({title:'MyAv',desc:C.sectionName(s)+'资料库 · 磁力 · 预览 · 第三方播放',img:C.appIcon,pic_url:C.appIcon,url:'hiker://empty',col_type:'icon_1_left_pic',extra:{lineVisible:false}});d.push(state('有码','normal',s,'myav_home_section'));d.push(state('欧美','western',s,'myav_home_section'));d.push(state('国产','domestic',s,'myav_home_section'));d.push(state('无码','uncensored',s,'myav_home_section'));d.push(icon('搜索',A+'search.svg',C.page('myavSearch',{})));d.push(icon('筛选',A+'filter.svg',C.page('myavFilters',{})));d.push(icon('女优',A+'actress.svg',C.page('myavActresses',{})));d.push(icon('分类',A+'category.svg',C.page('myavIndices',{})));d.push(icon('排行',A+'rank.svg',C.page('myavRankings',{})));d.push(icon('收藏',A+'favorite.svg',C.page('myavFavorites',{})));d.push(icon('历史',A+'history.svg',C.page('myavHistory',{})));d.push(icon('设置',A+'settings.svg',C.page('myavSettings',{})));d.push(sec(C.sectionName(s)+' · 最新更新','原站实时数据 · '+C.layoutGet('home','2')+' 列'));}if(!r.items.length)d.push(emp('当前频道暂无可显示内容',r.url));for(i=0;i<r.items.length;i++)d.push(card(r.items[i],s,'home'));setResult(d);};
R.search=function(){var d=[],p=pg(),k=getMyVar('myav_search_kind','normal'),q=getMyVar('myav_search_kw',''),xs=[['有码','normal'],['欧美','western'],['国产','domestic']],i,r,h;try{if(MY_KEYWORD)q=S(MY_KEYWORD);}catch(e){}q=S(q).trim();if(p===1){setPageTitle('搜索');for(i=0;i<xs.length;i++)d.push(state(xs[i][0],xs[i][1],k,'myav_search_kind'));d.push({title:q||'',desc:'',url:"(function(){var q=String(input||'').trim();putMyVar('myav_search_kw',q);try{$.require('myav').core().pushSearchHistory(q);}catch(e){}refreshPage(false);return 'hiker://empty';})()",col_type:'input',extra:{defaultValue:q,hint:'输入番号 / 名称',lineVisible:false}});d.push(chip('女优库',C.page('myavActresses',{})));if(q)d.push(chip('清空',$('#noLoading#').lazyRule(function(){putMyVar('myav_search_kw','');refreshPage(false);return'hiker://empty';})));h=C.searchHistory();if(h.length){d.push(sec('最近搜索','点击直接搜索'));for(i=0;i<Math.min(h.length,6);i++)d.push(chip(h[i],$('#noLoading#').lazyRule(function(v){putMyVar('myav_search_kw',v);refreshPage(false);return'hiker://empty';},h[i])));d.push(chip('清除记录',$('#noLoading#').lazyRule(function(){try{$.require('myav').core().clearSearchHistory();}catch(e){}refreshPage(false);return'hiker://empty';})));}d.push(sec('搜索范围','番号 / 标题 / 演员 / 片商 / TAG · '+C.layoutGet('search','2')+' 列'));}if(!q){d.push(emp('输入关键词开始搜索','女优资料请进入“女优库”'));setResult(d);return;}r=C.search(k,q,p);if(p===1)d.push(sec('搜索结果',q+' · 当前页 '+r.items.length+' 条'));if(!r.items.length)d.push(emp('没有搜索结果','可切换频道或进入女优库'));for(i=0;i<r.items.length;i++)d.push(card(r.items[i],k,'search'));setResult(d);};
R.actresses=function(){var d=[],p=pg(),ds=C.actorIndexDefs(),kid=getMyVar('myav_actor_index','normalActress'),q=getMyVar('myav_actor_filter',''),df=ds[0],i,u,f,t,h,it,x;for(i=0;i<ds.length;i++)if(ds[i].id===kid){df=ds[i];break;}u=C.indexUrlExact(df.label);if(!u){setPageTitle('女优');setResult([emp('未找到 '+df.label+' 入口','设置中重新发现导航后重试')]);return;}f=C.fetchHtml(u);t=C.paginatedUrl(u,p,f);h=p===1?f:C.fetchHtml(t);it=C.parseIndexEntries(h,t,df.label);q=S(q).trim();if(q){var z=[];for(i=0;i<it.length;i++)if(S(it[i].text).toLowerCase().indexOf(q.toLowerCase())>=0)z.push(it[i]);it=z;}if(p===1){setPageTitle('女优');d.push({title:'女优资料库',desc:'有码 / 欧美 / 国产女优与男优 · 原站分页索引',img:A+'actress.svg',pic_url:A+'actress.svg',url:'hiker://empty',col_type:'icon_1_left_pic',extra:{lineVisible:false}});for(i=0;i<ds.length;i++)d.push(state(ds[i].label,ds[i].id,kid,'myav_actor_index'));d.push({title:q||'',desc:'',url:"(function(){var q=String(input||'').trim();putMyVar('myav_actor_filter',q);refreshPage(false);return 'hiker://empty';})()",col_type:'input',extra:{defaultValue:q,hint:'筛选当前页姓名',lineVisible:false}});d.push(chip('演员收藏',$('#noLoading#').lazyRule(function(v){putMyVar('myav_fav_tab','actors');return v;},C.page('myavFavorites',{}))));d.push(sec(df.label,(q?'本页筛选：'+q+' · ':'')+C.layoutGet('actresses','2')+' 列'));}if(!it.length)d.push(emp(q?'当前页没有匹配姓名':'当前页未识别到演员','姓名筛选仅作用当前已加载页面'));for(i=0;i<it.length;i++){x=it[i];d.push({title:x.text,desc:df.etype==='actor'?'男优资料':'女优资料',img:x.img||A+'actress.svg',pic_url:x.img||A+'actress.svg',url:eroute({href:x.href,text:x.text,rawImg:x.rawImg},df.sec,df.etype),col_type:col('actresses'),extra:{lineVisible:false,pageTitle:x.text}});}setResult(d);};
R.indexList=function(){var d=[],p=pg(),u=dec(P('u','')),n=dec(P('name','分类索引')),s=P('sec','');if(!u){setResult([emp('缺少索引地址','')]);return;}if(!s)s=C.sectionForIndex(u,n);var f=C.fetchHtml(u),t=C.paginatedUrl(u,p,f),h=p===1?f:C.fetchHtml(t),it=C.parseIndexEntries(h,t,n),i,x,e=C.entityType(n);if(p===1){setPageTitle(n);d.push(sec(n,'原站分页索引 · 点击进入资料页'));}if(!it.length)d.push(emp('当前页未识别到索引条目',t));for(i=0;i<it.length;i++){x=it[i];d.push({title:x.text,desc:e==='actress'?'女优资料':e==='actor'?'男优资料':'查看资料与相关作品',img:x.img||'',pic_url:x.img||'',url:eroute({href:x.href,text:x.text,rawImg:x.rawImg},x.section||s,e),col_type:x.img?col('actresses'):'flex_button',extra:{lineVisible:false,pageTitle:x.text}});}setResult(d);};
})(MyAvRemoteRuntime,MyAvCore);


/* module: uiPatch6B (apps/video/myav/releases/0.1.0-test.6/ui_b.js) */
/* MyAv 0.1.0-test.6 UI-B - entity/detail/split favorites */
(function(R,C){
if(!R||!C)throw new Error('MyAv runtime/core missing for Test6 UI-B');var A='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/myav/assets/';
function S(v){return v===undefined||v===null?'':String(v);}function dec(v){try{return decodeURIComponent(S(v));}catch(e){return S(v);}}function P(n,d){var v='';try{v=getParam(n,'');}catch(e){}return v?v:(d||'');}function pg(){try{return parseInt(MY_PAGE,10)||1;}catch(e){return 1;}}function sec(t,d){return{title:'▌ '+t,desc:d||'',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}function line(t,d,u){return{title:t,desc:d||'',url:u||'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}function emp(t,d){return{title:t,desc:d||'',url:'hiker://empty',col_type:'text_center_1',extra:{lineVisible:false}};}function chip(t,u){return{title:t,url:u,col_type:'scroll_button',extra:{lineVisible:false}};}function state(t,id,cur,k){return chip((id===cur?'● ':'')+t,$('#noLoading#').lazyRule(function(a,b){putMyVar(a,b);refreshPage(false);return'hiker://empty';},k,id));}function icon(t,img,u){return{title:t,img:img,pic_url:img,url:u,col_type:'icon_small_4',extra:{lineVisible:false}};}function col(k){return C.layoutGet(k,'2')==='3'?'movie_3':'movie_2';}
function card(m,s,k){var a=[];if(m.code)a.push(S(m.code).toUpperCase());if(m.date)a.push(m.date);if(m.flags&&m.flags.length)a.push(m.flags.join(' · '));return{title:m.title||m.code||'影片',desc:a.join(' · '),img:m.img||'',pic_url:m.img||'',url:C.page('myavDetail',{u:m.href,code:m.code||'',sec:s||m.section||'normal'}),col_type:col(k),extra:{lineVisible:false,pageTitle:m.code||m.title||'影片'}};}function eroute(x,s,e){var p={u:x.href||x.key,name:x.name||x.text||'资料',sec:s||x.sec||x.section||'normal',etype:e||x.etype||'entity'};if(x.rawImg)p.img=x.rawImg;else if(x.img)p.img=x.img;return C.page('myavList',p);}
R._test6ListBase=R.list;R.list=function(){var u=dec(P('u',''));if(!/\/t(?:\d+)?\//i.test(u))return R._test6ListBase();var d=[],p=pg(),n=dec(P('name','分类')),s=P('sec','normal'),fb=dec(P('img','')),et=P('etype',''),mh=C.fetchHtml(u),m=C.entityMeta(mh,u,n,fb,et),key='myav_entity_'+C.simpleHash(u),cur=getMyVar(key,u),f=cur===u?mh:C.fetchHtml(cur),t=C.paginatedUrl(cur,p,f),h=p===1?f:C.fetchHtml(t),it=C.parseMovies(h,s),i,z,saved=(m.type==='actress'||m.type==='actor')?C.isActorFavorite(u):false;if(p===1){setPageTitle(n);d.push({title:n,desc:(m.count?m.count+' 部作品 · ':'')+m.typeLabel+' · MyAv 原站实体页',img:m.img||C.appIcon,pic_url:m.img||C.appIcon,url:'hiker://empty',col_type:'icon_1_left_pic',extra:{lineVisible:false}});if(m.type==='actress'||m.type==='actor')d.push(chip(saved?'♥ 已收藏':'♡ 收藏演员',$('#noLoading#').lazyRule(function(item){var M=$.require('myav'),ok=M.core().toggleActorFavorite(item);refreshPage(false);return'toast://'+(ok?'已加入演员收藏':'已取消演员收藏');},{key:u,href:u,name:n,img:m.img,rawImg:m.rawImg,etype:m.type,sec:s,count:m.count})));d.push(chip('原站','web://'+u));if(m.filters&&m.filters.length){d.push(sec('资源筛选','原站实时筛选'));for(i=0;i<m.filters.length;i++){z=m.filters[i];d.push(chip(((cur===z.href||(cur===u&&z.text==='全部'))?'● ':'')+z.text,$('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);refreshPage(false);return'hiker://empty';},key,z.href)));}}d.push(sec('作品列表',(m.count?m.count+' 部作品 · ':'')+C.layoutGet('entity','2')+' 列'));}if(!it.length)d.push(emp('当前筛选暂无作品',t));for(i=0;i<it.length;i++)d.push(card(it[i],s,'entity'));setResult(d);};
function providers(d,c,s){d.push(sec('在线播放',s==='western'||s==='domestic'?'当前频道优先保留原站资料与磁力':'MissAV / 123AV / Jable'));if(s==='western'||s==='domestic'){d.push(line('第三方 JAV 播放仅用于番号型条目','欧美/国产编号体系不同'));return;}if(!c){d.push(emp('没有识别到番号','暂不能调用共享播放'));return;}try{var sdk=JAVPlaybackManager.load('stable'),ps=sdk.providers(),i,x;for(i=0;i<ps.length;i++){x=ps[i];d.push({title:x.name,img:x.icon,pic_url:x.icon,url:sdk.providerUrl(x.id,c),col_type:'icon_small_3',extra:{lineVisible:false,pageTitle:x.name+' · '+c}});}}catch(e){d.push(emp('播放 SDK 暂不可用',S(e.message||e)));}}
function links(d,l,a,e,s){var i,x;if(!a||!a.length)return;d.push(sec(l,''));for(i=0;i<a.length;i++){x=a[i];d.push({title:x.name,url:C.page('myavList',{u:x.href,name:x.name,sec:s||'normal',etype:e||'entity'}),col_type:'flex_button',extra:{lineVisible:false}});}}
R.detail=function(){var d=[],u=dec(P('u','')),s=P('sec','');if(!u){setResult([emp('缺少影片地址','')]);return;}var x=C.detail(u);if(!s)s=x.section||C.detailFamily(u);var saved=C.isFavorite(x.key),m=[];if(x.code)m.push(S(x.code).toUpperCase());if(x.date)m.push(x.date);if(x.duration)m.push(x.duration);setPageTitle(x.code||x.title||'影片详情');C.touchHistory({key:x.key,href:x.href,title:x.title,code:x.code,date:x.date,img:x.img,rawImg:x.cover,section:s,flags:[]});d.push({title:x.title||x.code||'影片详情',desc:m.join(' · '),img:x.img||C.appIcon,pic_url:x.img||C.appIcon,url:'hiker://empty',col_type:'movie_1_left_pic',extra:{lineVisible:false}});if(x.code)d.push(chip('番号  '+S(x.code).toUpperCase(),'copy://'+x.code));if(x.date)d.push(chip('日期  '+x.date,'hiker://empty'));if(x.duration)d.push(chip('时长  '+x.duration,'hiker://empty'));providers(d,x.code,s);d.push(sec('快捷操作','磁力、预览与收藏'));d.push(icon(x.magnets&&x.magnets.length?'磁力 '+x.magnets.length:'磁力',A+'magnet.svg',C.page('myavMagnets',{u:u})));d.push(icon(x.samples&&x.samples.length?'预览 '+x.samples.length:'预览',A+'preview.svg',C.page('myavPreview',{u:u})));d.push(icon(saved?'已收藏':'收藏',A+'favorite.svg',$('#noLoading#').lazyRule(function(item){var M=$.require('myav'),ok=M.toggleFavorite(item);refreshPage(false);return'toast://'+(ok?'已加入影片收藏':'已取消影片收藏');},{key:x.key,href:x.href,title:x.title,code:x.code,date:x.date,img:x.img,rawImg:x.cover,section:s,flags:[]})));d.push(icon('原站',C.appIcon,'web://'+u));if(x.story){d.push(sec('简介',''));d.push(line(x.story,''));}if(x.videos&&x.videos.length){d.push(sec('原站预览视频','识别到 '+x.videos.length+' 条'));d.push(line('▶ 播放原站预览','第一条媒体地址',x.videos[0]+'#isVideo=true#'));}d.push(sec('影片资料',m.join(' · ')||'原站资料'));links(d,'导演',x.director,'entity',s);links(d,'片商',x.maker,'studio',s);links(d,'系列',x.series,'entity',s);links(d,'类别',x.category,'tag',s);links(d,'演员',x.actors,'actress',s);links(d,'男优',x.maleActors,'actor',s);links(d,'标签',x.tags,'tag',s);setResult(d);};
R.favorites=function(){var d=[],tab=getMyVar('myav_fav_tab','movies'),a,i,x;setPageTitle('本地收藏');d.push(state('影片收藏','movies',tab,'myav_fav_tab'));d.push(state('演员收藏','actors',tab,'myav_fav_tab'));if(tab==='actors'){a=C.actorFavoriteList();d.push(sec('演员收藏',a.length+' 位 · 仅保存在本机'));if(!a.length)d.push(emp('还没有演员收藏','进入女优/男优资料页点击收藏演员'));for(i=0;i<a.length;i++){x=a[i];d.push({title:x.name||'演员',desc:[x.etype==='actor'?'男优':'女优',x.count?x.count+' 部作品':''].filter(function(v){return!!v;}).join(' · '),img:x.img||A+'actress.svg',pic_url:x.img||A+'actress.svg',url:eroute(x,x.sec||'normal',x.etype||'actress'),col_type:col('favorites'),extra:{lineVisible:false,pageTitle:x.name||'演员'}});}}else{a=C.favoriteList();d.push(sec('影片收藏',a.length+' 部 · 仅保存在本机'));if(!a.length)d.push(emp('还没有影片收藏','在影片详情页点击收藏'));for(i=0;i<a.length;i++)d.push(card(a[i],a[i].section||'normal','favorites'));}setResult(d);};
})(MyAvRemoteRuntime,MyAvCore);


/* module: uiPatch6C (apps/video/myav/releases/0.1.0-test.6/ui_c.js) */
/* MyAv 0.1.0-test.6 UI-C - settings + module export */
(function(R,C){if(!R||!C)throw new Error('MyAv runtime/core missing for Test6 UI-C');function sec(t,d){return{title:'▌ '+t,desc:d||'',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}function line(t,d,u){return{title:t,desc:d||'',url:u||'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}function chip(t,u){return{title:t,url:u,col_type:'scroll_button',extra:{lineVisible:false}};}function choice(d,l,k){var c=C.layoutGet(k,'2');d.push(line(l,'当前 '+c+' 列'));d.push(chip((c==='2'?'● ':'')+'2列',$('#noLoading#').lazyRule(function(x){setItem('myav_layout_'+x,'2');refreshPage(false);return'hiker://empty';},k)));d.push(chip((c==='3'?'● ':'')+'3列',$('#noLoading#').lazyRule(function(x){setItem('myav_layout_'+x,'3');refreshPage(false);return'hiker://empty';},k)));}
R.settings=function(){var d=[],b=R.bootstrapUrl;setPageTitle('MyAv 设置');d.push(sec('页面排版','各页面独立设置海报密度'));choice(d,'首页影片','home');choice(d,'搜索结果','search');choice(d,'女优索引','actresses');choice(d,'演员 / 片商 / TAG作品','entity');choice(d,'本地收藏','favorites');d.push(line('恢复默认排版','全部恢复双列',$('#noLoading#').lazyRule(function(){try{$.require('myav').core().layoutReset();}catch(e){}refreshPage(false);return'toast://已恢复默认排版';})));d.push(sec('本地数据','影片收藏与演员收藏独立保存'));d.push(line('影片收藏',C.favoriteList().length+' 部',C.page('myavFavorites',{})));d.push(line('演员收藏',C.actorFavoriteList().length+' 位',$('#noLoading#').lazyRule(function(u){putMyVar('myav_fav_tab','actors');return u;},C.page('myavFavorites',{}))));d.push(line('清除搜索记录',C.searchHistory().length+' 条',$('#noLoading#').lazyRule(function(){try{$.require('myav').core().clearSearchHistory();}catch(e){}return'toast://搜索记录已清除';})));d.push(sec('运行状态','Test 通道 · 自用远程版'));d.push(line('版本',R.version+' · Build '+R.build));d.push(line('女优中心','有码 / 欧美 / 国产女优 + 男优',C.page('myavActresses',{})));d.push(line('更多站点','FC2 / 漫画 / 小说等',C.page('myavMore',{})));d.push(line('重新发现站点导航','清除导航缓存并重新读取原站菜单',$('#noLoading#').lazyRule(function(k1,k2){clearItem(k1);clearItem(k2);return'toast://导航缓存已清除';},C.homeCacheKey,C.homeCacheTsKey)));d.push(line('检查 Test 更新','',$('#noLoading#').lazyRule(function(u){try{require(u+'?v=10106',{headers:{'Cache-Control':'no-cache'}},10106);return MyAvBoot.check();}catch(e){return'toast://检查失败：'+String(e.message||e);}},b)));d.push(line('回退上一 Test','',$('#noLoading#').lazyRule(function(u){try{require(u+'?v=10106',{headers:{'Cache-Control':'no-cache'}},10106);return MyAvBoot.rollback();}catch(e){return'toast://回退失败：'+String(e.message||e);}},b)));setResult(d);};
R._test6BaseModule=R.module;R.module=function(){var m=R._test6BaseModule();m.actresses=R.actresses;return m;};
})(MyAvRemoteRuntime,MyAvCore);


/* module: versionPatch7 (apps/video/myav/releases/0.1.0-test.7/version_patch.js) */
/* MyAv 0.1.0-test.7 - neutral import shell/version patch */
(function(R){
  if(!R)throw new Error('MyAvRemoteRuntime missing for Test7');
  R.version='0.1.0-test.7';
  R.build=10107;
  R.bootstrapUrl='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/myav/bootstrap_test_v7_b10107.js';
})(MyAvRemoteRuntime);


/* module: uiPatch8 (apps/video/myav/releases/0.1.0-test.8/ui_patch.js) */
/* MyAv 0.1.0-test.8 - actress entry fallback + ranking layout */
(function(R,C){
if(!R||!C)throw new Error('MyAv runtime/core missing for Test8');
R.version='0.1.0-test.8';R.build=10108;R.bootstrapUrl='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/myav/bootstrap_test_v8_b10108.js';
var A='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/myav/assets/';
var NORMAL_ACTRESS_FALLBACK='https://javlist.me/cat.py?type=0TActtgu02YfLieZ7SleLw==';
function S(v){return v===undefined||v===null?'':String(v);}function pg(){try{return parseInt(MY_PAGE,10)||1;}catch(e){return 1;}}
function sec(t,d){return{title:'▌ '+t,desc:d||'',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}
function emp(t,d){return{title:t,desc:d||'',url:'hiker://empty',col_type:'text_center_1',extra:{lineVisible:false}};}
function chip(t,u){return{title:t,url:u,col_type:'scroll_button',extra:{lineVisible:false}};}
function state(t,id,cur,k){return chip((id===cur?'● ':'')+t,$('#noLoading#').lazyRule(function(a,b){putMyVar(a,b);refreshPage(false);return'hiker://empty';},k,id));}
function col(k){return C.layoutGet(k,'2')==='3'?'movie_3':'movie_2';}
function card(m,s,k){var a=[];if(m.code)a.push(S(m.code).toUpperCase());if(m.date)a.push(m.date);if(m.flags&&m.flags.length)a.push(m.flags.join(' · '));return{title:m.title||m.code||'影片',desc:a.join(' · '),img:m.img||'',pic_url:m.img||'',url:C.page('myavDetail',{u:m.href,code:m.code||'',sec:s||m.section||'normal'}),col_type:col(k),extra:{lineVisible:false,pageTitle:m.code||m.title||'影片'}};}
function eroute(x,s,e){var p={u:x.href||x.key,name:x.name||x.text||'资料',sec:s||x.sec||x.section||'normal',etype:e||x.etype||'entity'};if(x.rawImg)p.img=x.rawImg;else if(x.img)p.img=x.img;return C.page('myavList',p);}
function actressUrl(def){var u='';try{u=C.indexUrlExact(def.label)||'';}catch(e){}if(!u&&def.id==='normalActress')u=NORMAL_ACTRESS_FALLBACK;return u;}

R.actresses=function(){
 var d=[],p=pg(),ds=C.actorIndexDefs(),kid=getMyVar('myav_actor_index','normalActress'),q=getMyVar('myav_actor_filter',''),df=ds[0],i,u,f,t,h,it,x;
 for(i=0;i<ds.length;i++)if(ds[i].id===kid){df=ds[i];break;}
 u=actressUrl(df);
 if(!u){setPageTitle('女优');setResult([emp('未找到 '+df.label+' 入口','可在设置中重新发现导航；有码女优另有当前站点兜底入口')]);return;}
 f=C.fetchHtml(u);t=C.paginatedUrl(u,p,f);h=p===1?f:C.fetchHtml(t);it=C.parseIndexEntries(h,t,df.label);q=S(q).trim();
 if(q){var z=[];for(i=0;i<it.length;i++)if(S(it[i].text).toLowerCase().indexOf(q.toLowerCase())>=0)z.push(it[i]);it=z;}
 if(p===1){
   setPageTitle('女优');
   d.push({title:'女优资料库',desc:'有码 / 欧美 / 国产女优与男优 · 原站真实分页',img:A+'actress.svg',pic_url:A+'actress.svg',url:'hiker://empty',col_type:'icon_1_left_pic',extra:{lineVisible:false}});
   for(i=0;i<ds.length;i++)d.push(state(ds[i].label,ds[i].id,kid,'myav_actor_index'));
   d.push({title:q||'',desc:'',url:"(function(){var q=String(input||'').trim();putMyVar('myav_actor_filter',q);refreshPage(false);return 'hiker://empty';})()",col_type:'input',extra:{defaultValue:q,hint:'筛选当前页姓名',lineVisible:false}});
   d.push(chip('演员收藏',$('#noLoading#').lazyRule(function(v){putMyVar('myav_fav_tab','actors');return v;},C.page('myavFavorites',{}))));
   d.push(sec(df.label,(df.id==='normalActress'&&u===NORMAL_ACTRESS_FALLBACK?'当前站点兜底入口 · ':'')+(q?'本页筛选：'+q+' · ':'')+C.layoutGet('actresses','2')+' 列'));
 }
 if(!it.length)d.push(emp(q?'当前页没有匹配姓名':'当前页未识别到演员','当前地址：'+t));
 for(i=0;i<it.length;i++){x=it[i];d.push({title:x.text,desc:df.etype==='actor'?'男优资料':'女优资料',img:x.img||A+'actress.svg',pic_url:x.img||A+'actress.svg',url:eroute({href:x.href,text:x.text,rawImg:x.rawImg},df.sec,df.etype),col_type:col('actresses'),extra:{lineVisible:false,pageTitle:x.text}});}
 setResult(d);
};

R.rankings=function(){
 var d=[],p=pg(),root=C.rankRoot(),rootHtml=C.fetchHtml(root),modes=C.rankModes(rootHtml),current=getMyVar('myav_rank_url',modes.length?modes[0].href:root),i,target,html,items,first,m;
 if(p===1){setPageTitle('排行榜');d.push(sec('热门排名','TOP20 / 周榜 / 月榜 · '+C.layoutGet('rankings','2')+' 列'));for(i=0;i<modes.length;i++)d.push({title:(current===modes[i].href?'● ':'')+modes[i].text,url:$('#noLoading#').lazyRule(function(v){putMyVar('myav_rank_url',v);refreshPage(false);return'hiker://empty';},modes[i].href),col_type:'scroll_button',extra:{lineVisible:false}});}
 first=current===root?rootHtml:C.fetchHtml(current);target=C.paginatedUrl(current,p,first);html=p===1?first:C.fetchHtml(target);items=C.parseMovies(html,'normal');
 if(!items.length){d.push(emp('当前榜单暂无内容',target));setResult(d);return;}
 for(i=0;i<items.length;i++){m=items[i];m.title='#'+(((p-1)*20)+i+1)+'  '+(m.title||m.code||'影片');d.push(card(m,'normal','rankings'));}
 setResult(d);
};

function line(t,d,u){return{title:t,desc:d||'',url:u||'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}
function choice(d,l,k){var c=C.layoutGet(k,'2');d.push(line(l,'当前 '+c+' 列'));d.push(chip((c==='2'?'● ':'')+'2列',$('#noLoading#').lazyRule(function(x){setItem('myav_layout_'+x,'2');refreshPage(false);return'hiker://empty';},k)));d.push(chip((c==='3'?'● ':'')+'3列',$('#noLoading#').lazyRule(function(x){setItem('myav_layout_'+x,'3');refreshPage(false);return'hiker://empty';},k)));}
R.settings=function(){
 var d=[],b=R.bootstrapUrl;setPageTitle('MyAv 设置');
 d.push(sec('页面排版','各页面独立设置海报密度'));
 choice(d,'首页影片','home');choice(d,'搜索结果','search');choice(d,'女优索引','actresses');choice(d,'排行榜','rankings');choice(d,'演员 / 片商 / TAG作品','entity');choice(d,'本地收藏','favorites');
 d.push(line('恢复默认排版','全部恢复双列',$('#noLoading#').lazyRule(function(){try{$.require('myav').core().layoutReset();deleteItem('myav_layout_rankings');}catch(e){}refreshPage(false);return'toast://已恢复默认排版';})));
 d.push(sec('本地数据','影片收藏与演员收藏独立保存'));
 d.push(line('影片收藏',C.favoriteList().length+' 部',C.page('myavFavorites',{})));
 d.push(line('演员收藏',C.actorFavoriteList().length+' 位',$('#noLoading#').lazyRule(function(u){putMyVar('myav_fav_tab','actors');return u;},C.page('myavFavorites',{}))));
 d.push(line('清除搜索记录',C.searchHistory().length+' 条',$('#noLoading#').lazyRule(function(){try{$.require('myav').core().clearSearchHistory();}catch(e){}return'toast://搜索记录已清除';})));
 d.push(sec('运行状态','Test 通道 · 自用远程版'));
 d.push(line('版本',R.version+' · Build '+R.build));
 d.push(line('女优入口','动态发现优先；有码入口失败时使用当前站点兜底',C.page('myavActresses',{})));
 d.push(line('更多站点','FC2 / 漫画 / 小说等',C.page('myavMore',{})));
 d.push(line('重新发现站点导航','清除导航缓存并重新读取原站菜单',$('#noLoading#').lazyRule(function(k1,k2){clearItem(k1);clearItem(k2);return'toast://导航缓存已清除';},C.homeCacheKey,C.homeCacheTsKey)));
 d.push(line('检查 Test 更新','',$('#noLoading#').lazyRule(function(u){try{require(u+'?v=10108',{headers:{'Cache-Control':'no-cache'}},10108);return MyAvBoot.check();}catch(e){return'toast://检查失败：'+String(e.message||e);}},b)));
 d.push(line('回退上一 Test','',$('#noLoading#').lazyRule(function(u){try{require(u+'?v=10108',{headers:{'Cache-Control':'no-cache'}},10108);return MyAvBoot.rollback();}catch(e){return'toast://回退失败：'+String(e.message||e);}},b)));
 setResult(d);
};
})(MyAvRemoteRuntime,MyAvCore);


/* module: uiPatch9 (apps/video/myav/releases/0.1.0-test.9/ui_patch.js) */
/* MyAv 0.1.0-test.9 - complete category center + version wiring */
(function(R,C){
if(!R||!C)throw new Error('MyAv runtime/core missing for Test9');
R.version='0.1.0-test.9';R.build=10109;R.bootstrapUrl='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/myav/bootstrap_test_v9_b10109.js';
function sec(t,d){return{title:'▌ '+t,desc:d||'',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}
function emp(t,d){return{title:t,desc:d||'',url:'hiker://empty',col_type:'text_center_1',extra:{lineVisible:false}};}
function block(t,u){return{title:t,url:u,col_type:'text_3',extra:{lineVisible:false}};}
function chip(t,u){return{title:t,url:u,col_type:'scroll_button',extra:{lineVisible:false}};}
function line(t,d,u){return{title:t,desc:d||'',url:u||'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}
function routeList(label,href,s){return C.page('myavList',{u:href,name:label,sec:s||'normal'});}
function choice(d,l,k){var c=C.layoutGet(k,'2');d.push(line(l,'当前 '+c+' 列'));d.push(chip((c==='2'?'● ':'')+'2列',$('#noLoading#').lazyRule(function(x){setItem('myav_layout_'+x,'2');refreshPage(false);return'hiker://empty';},k)));d.push(chip((c==='3'?'● ':'')+'3列',$('#noLoading#').lazyRule(function(x){setItem('myav_layout_'+x,'3');refreshPage(false);return'hiker://empty';},k)));}

R.indices=function(){
 var d=[],g=C.menuGroups(),defs=C.tagIndexDefs(),i,x,u,ext=C.externalSites();setPageTitle('分类中心');
 d.push(sec('资源频道','主库与外围站点'));
 d.push(block('有码',routeList('有码',C.sectionUrl('normal'),'normal')));
 d.push(block('欧美',routeList('欧美',C.sectionUrl('western'),'western')));
 d.push(block('国产',routeList('国产',C.sectionUrl('domestic'),'domestic')));
 d.push(block('无码',routeList('无码',C.sectionUrl('uncensored'),'uncensored')));
 for(i=0;i<ext.length;i++){if(ext[i].name==='MyAv原站'||ext[i].name==='欧美独立站')continue;d.push(block(ext[i].name,'web://'+ext[i].url));}
 d.push(block('视频在线','toast://原站当前未暴露稳定直链，暂不伪造入口'));
 d.push(block('韩漫','toast://原站当前未暴露稳定直链，暂不伪造入口'));
 d.push(sec('标签分类','九类入口 · 动态导航优先，当前站点地址兜底'));
 for(i=0;i<defs.length;i++){x=defs[i];u=C.indexUrlExact(x.label);if(u)d.push(block(x.label,C.page('myavIndexList',{u:u,name:x.label,sec:x.sec,etype:x.etype})));else d.push(block(x.label,'toast://当前入口暂不可用'));}
 d.push(sec('有码热门','原站热门专题'));
 for(i=0;i<(g.hot||[]).length;i++){x=g.hot[i];d.push(block(x.text,routeList(x.text,x.href,'normal')));}
 d.push(sec('片商新番','原站当前重点片商'));
 for(i=0;i<(g.studios||[]).length;i++){x=g.studios[i];d.push(block(x.text,routeList(x.text,x.href,'normal')));}
 d.push(sec('发现工具','排行与三类搜索'));
 d.push(block('排行榜',C.page('myavRankings',{})));
 var sp=C.page('myavSearch',{});
 d.push(block('有码查询',$('#noLoading#').lazyRule(function(k,u2){putMyVar('myav_search_kind',k);return u2;},'normal',sp)));
 d.push(block('欧美查询',$('#noLoading#').lazyRule(function(k,u2){putMyVar('myav_search_kind',k);return u2;},'western',sp)));
 d.push(block('国产查询',$('#noLoading#').lazyRule(function(k,u2){putMyVar('myav_search_kind',k);return u2;},'domestic',sp)));
 setResult(d);
};

R.settings=function(){
 var d=[],b=R.bootstrapUrl;setPageTitle('MyAv 设置');
 d.push(sec('页面排版','各页面独立设置海报密度'));
 choice(d,'首页影片','home');choice(d,'搜索结果','search');choice(d,'演员索引','actresses');choice(d,'排行榜','rankings');choice(d,'演员 / 片商 / TAG作品','entity');choice(d,'本地收藏','favorites');
 d.push(line('恢复默认排版','全部恢复双列',$('#noLoading#').lazyRule(function(){try{$.require('myav').core().layoutReset();deleteItem('myav_layout_rankings');}catch(e){}refreshPage(false);return'toast://已恢复默认排版';})));
 d.push(sec('本地数据','影片收藏与演员收藏独立保存'));
 d.push(line('影片收藏',C.favoriteList().length+' 部',C.page('myavFavorites',{})));
 d.push(line('演员收藏',C.actorFavoriteList().length+' 位',$('#noLoading#').lazyRule(function(u){putMyVar('myav_fav_tab','actors');return u;},C.page('myavFavorites',{}))));
 d.push(line('清除搜索记录',C.searchHistory().length+' 条',$('#noLoading#').lazyRule(function(){try{$.require('myav').core().clearSearchHistory();}catch(e){}return'toast://搜索记录已清除';})));
 d.push(sec('运行状态','Test 通道 · 自用远程版'));
 d.push(line('版本',R.version+' · Build '+R.build));
 d.push(line('九类标签入口','动态发现优先；失败使用当前站点兜底',C.page('myavIndices',{})));
 d.push(line('演员中心','有码 / 欧美 / 国产女演员 + 男演员',C.page('myavActresses',{})));
 d.push(line('更多站点','FC2 / 漫画 / 小说等',C.page('myavMore',{})));
 d.push(line('重新发现站点导航','清除导航缓存并重新读取原站菜单',$('#noLoading#').lazyRule(function(k1,k2){clearItem(k1);clearItem(k2);return'toast://导航缓存已清除';},C.homeCacheKey,C.homeCacheTsKey)));
 d.push(line('检查 Test 更新','',$('#noLoading#').lazyRule(function(u){try{require(u+'?v=10109',{headers:{'Cache-Control':'no-cache'}},10109);return MyAvBoot.check();}catch(e){return'toast://检查失败：'+String(e.message||e);}},b)));
 d.push(line('回退上一 Test','',$('#noLoading#').lazyRule(function(u){try{require(u+'?v=10109',{headers:{'Cache-Control':'no-cache'}},10109);return MyAvBoot.rollback();}catch(e){return'toast://回退失败：'+String(e.message||e);}},b)));
 setResult(d);
};
})(MyAvRemoteRuntime,MyAvCore);


/* module: uiPatch10 (apps/video/myav/releases/0.1.0-test.10/ui_patch.js) */
/* MyAv 0.1.0-test.10 - full filters + split favorite layouts */
(function(R,C){
if(!R||!C)throw new Error('MyAv runtime/core missing for Test10');
R.version='0.1.0-test.10';R.build=10110;R.bootstrapUrl='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/myav/bootstrap_test_v10_b10110.js';
var A='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/myav/assets/';
function S(v){return v===undefined||v===null?'':String(v);}function sec(t,d){return{title:'▌ '+t,desc:d||'',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}function emp(t,d){return{title:t,desc:d||'',url:'hiker://empty',col_type:'text_center_1',extra:{lineVisible:false}};}function chip(t,u){return{title:t,url:u,col_type:'scroll_button',extra:{lineVisible:false}};}function line(t,d,u){return{title:t,desc:d||'',url:u||'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}function pg(){try{return parseInt(MY_PAGE,10)||1;}catch(e){return 1;}}function col(k){return C.layoutGet(k,'2')==='3'?'movie_3':'movie_2';}
function state(t,id,cur,k){return chip((id===cur?'● ':'')+t,$('#noLoading#').lazyRule(function(a,b){putMyVar(a,b);refreshPage(false);return'hiker://empty';},k,id));}
function card(m,s,k){var a=[];if(m.code)a.push(S(m.code).toUpperCase());if(m.date)a.push(m.date);if(m.flags&&m.flags.length)a.push(m.flags.join(' · '));return{title:m.title||m.code||'影片',desc:a.join(' · '),img:m.img||'',pic_url:m.img||'',url:C.page('myavDetail',{u:m.href,code:m.code||'',sec:s||m.section||'normal'}),col_type:col(k),extra:{lineVisible:false,pageTitle:m.code||m.title||'影片'}};}
function eroute(x,s,e){var p={u:x.href||x.key,name:x.name||x.text||'资料',sec:s||x.sec||x.section||'normal',etype:e||x.etype||'entity'};if(x.rawImg)p.img=x.rawImg;else if(x.img)p.img=x.img;return C.page('myavList',p);}
function tabs(d,key,current){var xs=[['有码','normal'],['欧美','western'],['国产','domestic'],['无码','uncensored']],i;for(i=0;i<xs.length;i++)d.push(state(xs[i][0],xs[i][1],current,key));}
function group(d,title,list,url,key){var i,x;if(!list||!list.length)return;d.push(sec(title,list.length+' 项 · 原站完整筛选'));for(i=0;i<list.length;i++){x=list[i];d.push({title:(x.href===url?'● ':'')+x.text,url:$('#noLoading#').lazyRule(function(k,u){putMyVar(k,u);refreshPage(false);return'hiker://empty';},key,x.href),col_type:'flex_button',extra:{lineVisible:false}});}}
R.filters=function(){
 var d=[],p=pg(),s=getMyVar('myav_filter_section','normal'),key='myav_filter_url_'+s,root=s==='normal'?C.fullFilterRoot:C.sectionUrl(s),u=getMyVar(key,root),base,target,h,g,it,i;
 if(s==='normal'&&(u===C.base+'/default.cpp'||u===C.base+'/default.cpp?Ttype=1'))u=root;
 base=C.fetchHtml(u);target=C.paginatedUrl(u,p,base);h=p===1?base:C.fetchHtml(target);
 if(p===1){setPageTitle('高级筛选');tabs(d,'myav_filter_section',s);g=C.fullFilterGroups(base,u);group(d,'分类',g.category,u,key);group(d,'年份',g.years,u,key);group(d,'标签',g.tags,u,key);group(d,'玩法',g.play,u,key);group(d,'资源状态',g.other,u,key);d.push(sec('筛选结果',C.sectionName(s)+' · '+(s==='normal'?'完整筛选模式':'原站筛选')));}
 it=C.parseMovies(h,s);if(!it.length)d.push(emp('当前筛选暂无结果','地址：'+target));for(i=0;i<it.length;i++)d.push(card(it[i],s,'home'));setResult(d);
};

R.favorites=function(){var d=[],tab=getMyVar('myav_fav_tab','movies'),a,i,x,k;setPageTitle('本地收藏');d.push(state('影片收藏','movies',tab,'myav_fav_tab'));d.push(state('演员收藏','actors',tab,'myav_fav_tab'));if(tab==='actors'){k='favorites_actors';a=C.actorFavoriteList();d.push(sec('演员收藏',a.length+' 位 · '+C.layoutGet(k,'2')+' 列 · 仅保存在本机'));if(!a.length)d.push(emp('还没有演员收藏','进入演员资料页点击收藏演员'));for(i=0;i<a.length;i++){x=a[i];d.push({title:x.name||'演员',desc:[x.etype==='actor'?'男演员':'女演员',x.count?x.count+' 部作品':''].filter(function(v){return!!v;}).join(' · '),img:x.img||A+'actress.svg',pic_url:x.img||A+'actress.svg',url:eroute(x,x.sec||'normal',x.etype||'actress'),col_type:col(k),extra:{lineVisible:false,pageTitle:x.name||'演员'}});}}else{k='favorites_movies';a=C.favoriteList();d.push(sec('影片收藏',a.length+' 部 · '+C.layoutGet(k,'2')+' 列 · 仅保存在本机'));if(!a.length)d.push(emp('还没有影片收藏','在影片详情页点击收藏'));for(i=0;i<a.length;i++)d.push(card(a[i],a[i].section||'normal',k));}setResult(d);};

function choice(d,l,k){var c=C.layoutGet(k,'2');d.push(line(l,'当前 '+c+' 列'));d.push(chip((c==='2'?'● ':'')+'2列',$('#noLoading#').lazyRule(function(x){setItem('myav_layout_'+x,'2');refreshPage(false);return'hiker://empty';},k)));d.push(chip((c==='3'?'● ':'')+'3列',$('#noLoading#').lazyRule(function(x){setItem('myav_layout_'+x,'3');refreshPage(false);return'hiker://empty';},k)));}
R.settings=function(){
 var d=[],b=R.bootstrapUrl;setPageTitle('MyAv 设置');d.push(sec('页面排版','各页面独立设置海报密度'));
 choice(d,'首页影片','home');choice(d,'搜索结果','search');choice(d,'演员索引','actresses');choice(d,'排行榜','rankings');choice(d,'演员 / 片商 / TAG作品','entity');choice(d,'影片收藏','favorites_movies');choice(d,'演员收藏','favorites_actors');
 d.push(line('恢复默认排版','全部恢复双列',$('#noLoading#').lazyRule(function(){try{$.require('myav').core().layoutReset();}catch(e){}refreshPage(false);return'toast://已恢复默认排版';})));
 d.push(sec('本地数据','影片收藏与演员收藏独立保存'));d.push(line('影片收藏',C.favoriteList().length+' 部',C.page('myavFavorites',{})));d.push(line('演员收藏',C.actorFavoriteList().length+' 位',$('#noLoading#').lazyRule(function(u){putMyVar('myav_fav_tab','actors');return u;},C.page('myavFavorites',{}))));d.push(line('清除搜索记录',C.searchHistory().length+' 条',$('#noLoading#').lazyRule(function(){try{$.require('myav').core().clearSearchHistory();}catch(e){}return'toast://搜索记录已清除';})));
 d.push(sec('运行状态','Test 通道 · 自用远程版'));d.push(line('版本',R.version+' · Build '+R.build));d.push(line('完整高级筛选','有码使用 default.cpp?Ttype=2，完整读取分类 / 年份 / 标签 / 玩法 / 资源状态',C.page('myavFilters',{})));d.push(line('九类标签入口','动态发现优先；失败使用当前站点兜底',C.page('myavIndices',{})));d.push(line('演员中心','有码 / 欧美 / 国产女演员 + 男演员',C.page('myavActresses',{})));d.push(line('重新发现站点导航','清除导航缓存并重新读取原站菜单',$('#noLoading#').lazyRule(function(k1,k2){clearItem(k1);clearItem(k2);return'toast://导航缓存已清除';},C.homeCacheKey,C.homeCacheTsKey)));
 d.push(line('检查 Test 更新','',$('#noLoading#').lazyRule(function(u){try{require(u+'?v=10110',{headers:{'Cache-Control':'no-cache'}},10110);return MyAvBoot.check();}catch(e){return'toast://检查失败：'+String(e.message||e);}},b)));d.push(line('回退上一 Test','',$('#noLoading#').lazyRule(function(u){try{require(u+'?v=10110',{headers:{'Cache-Control':'no-cache'}},10110);return MyAvBoot.rollback();}catch(e){return'toast://回退失败：'+String(e.message||e);}},b)));setResult(d);
};
})(MyAvRemoteRuntime,MyAvCore);


/* module: uiPatch11 (apps/video/myav/releases/0.1.0-test.11/ui_patch.js) */
/* MyAv 0.1.0-test.11 - full filter control/result split */
(function(R,C){
if(!R||!C)throw new Error('MyAv runtime/core missing for Test11');
R.version='0.1.0-test.11';R.build=10111;R.bootstrapUrl='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/myav/bootstrap_test_v11_b10111.js';
function S(v){return v===undefined||v===null?'':String(v);}function sec(t,d){return{title:'▌ '+t,desc:d||'',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}function emp(t,d){return{title:t,desc:d||'',url:'hiker://empty',col_type:'text_center_1',extra:{lineVisible:false}};}function chip(t,u){return{title:t,url:u,col_type:'scroll_button',extra:{lineVisible:false}};}function pg(){try{return parseInt(MY_PAGE,10)||1;}catch(e){return 1;}}function col(k){return C.layoutGet(k,'2')==='3'?'movie_3':'movie_2';}
function state(t,id,cur,k){return chip((id===cur?'● ':'')+t,$('#noLoading#').lazyRule(function(a,b){putMyVar(a,b);refreshPage(false);return'hiker://empty';},k,id));}
function tabs(d,key,current){var xs=[['有码','normal'],['欧美','western'],['国产','domestic'],['无码','uncensored']],i;for(i=0;i<xs.length;i++)d.push(state(xs[i][0],xs[i][1],current,key));}
function group(d,title,list,url,key){var i,x,active;if(!list||!list.length)return;d.push(sec(title,list.length+' 项 · 完整控制区'));for(i=0;i<list.length;i++){x=list[i];active=(C.asFullFilterUrl?C.asFullFilterUrl(x.href):x.href)===(C.asFullFilterUrl?C.asFullFilterUrl(url):url);d.push({title:(active?'● ':'')+x.text,url:$('#noLoading#').lazyRule(function(k,u){putMyVar(k,u);refreshPage(false);return'hiker://empty';},key,x.href),col_type:'flex_button',extra:{lineVisible:false}});}}
function card(m,s){var a=[];if(m.code)a.push(S(m.code).toUpperCase());if(m.date)a.push(m.date);if(m.flags&&m.flags.length)a.push(m.flags.join(' · '));return{title:m.title||m.code||'影片',desc:a.join(' · '),img:m.img||'',pic_url:m.img||'',url:C.page('myavDetail',{u:m.href,code:m.code||'',sec:s||m.section||'normal'}),col_type:col('home'),extra:{lineVisible:false,pageTitle:m.code||m.title||'影片'}};}
R.filters=function(){
 var d=[],p=pg(),s=getMyVar('myav_filter_section','normal'),key='myav_filter_url_'+s,root=s==='normal'?C.fullFilterRoot:C.sectionUrl(s),u=getMyVar(key,root),base,target,h,g,it,i,ctrl;
 if(!u)u=root;
 base=C.fetchHtml(u);target=C.paginatedUrl(u,p,base);h=p===1?base:C.fetchHtml(target);
 if(p===1){setPageTitle('高级筛选');tabs(d,'myav_filter_section',s);
   if(s==='normal'){ctrl=C.fullFilterControl(u);g=ctrl.groups;group(d,'分类',g.category,u,key);group(d,'年份',g.years,u,key);group(d,'标签',g.tags,u,key);group(d,'玩法',g.play,u,key);group(d,'资源状态',g.other,u,key);}
   else{g=C.filterGroups(base,u);group(d,'年份',g.years,u,key);group(d,'标签',g.tags,u,key);group(d,'资源状态',g.other,u,key);}
   d.push(sec('筛选结果',C.sectionName(s)+' · '+(s==='normal'?'完整控制区与结果链分离':'原站筛选')));
 }
 it=C.parseMovies(h,s);if(!it.length)d.push(emp('当前筛选暂无结果','地址：'+target));for(i=0;i<it.length;i++)d.push(card(it[i],s));setResult(d);
};
})(MyAvRemoteRuntime,MyAvCore);


/* module: stablePatch (apps/video/myav/releases/0.1.0/stable_patch.js) */
/* MyAv 0.1.0 Stable - promoted from Test11 */
(function(C,R){
if(!C||!R)throw new Error('MyAv stable base runtime missing');
C.version='0.1.0';C.build=10112;R.version='0.1.0';R.build=10112;
R.bootstrapUrl='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/myav/bootstrap_stable_v1_b10112.js';
function sec(t,d){return{title:'▌ '+t,desc:d||'',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}
function line(t,d,u){return{title:t,desc:d||'',url:u||'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}
function chip(t,u){return{title:t,url:u,col_type:'scroll_button',extra:{lineVisible:false}};}
function choice(d,label,key){var c=C.layoutGet(key,'2');d.push(line(label,'当前 '+c+' 列'));d.push(chip((c==='2'?'● ':'')+'2列',$('#noLoading#').lazyRule(function(k){setItem('myav_layout_'+k,'2');refreshPage(false);return'hiker://empty';},key)));d.push(chip((c==='3'?'● ':'')+'3列',$('#noLoading#').lazyRule(function(k){setItem('myav_layout_'+k,'3');refreshPage(false);return'hiker://empty';},key)));}
function stableAction(action){return $('#noLoading#').lazyRule(function(action,b){try{require(b+'?v=10112',{headers:{'Cache-Control':'no-cache'}},10112);var r=MyAvBoot[action]();if(action==='check')return'toast://'+(r&&r.hasUpdate?('发现新版本 '+r.latest.version):('当前已是最新 '+(r&&r.current?r.current.version:'0.1.0')));if(r&&r.ok){refreshPage(false);return'toast://操作完成';}return'toast://'+String(r&&r.error||'操作失败');}catch(e){return'toast://'+String(e.message||e);}},action,R.bootstrapUrl);}
R.settings=function(){
 var d=[];setPageTitle('MyAv 设置');
 d.push(sec('页面排版','各页面独立设置海报密度'));
 choice(d,'首页影片','home');choice(d,'搜索结果','search');choice(d,'演员索引','actresses');choice(d,'排行榜','rankings');choice(d,'演员 / 片商 / TAG作品','entity');choice(d,'影片收藏','favorites_movies');choice(d,'演员收藏','favorites_actors');
 d.push(line('恢复默认排版','全部恢复双列',$('#noLoading#').lazyRule(function(){try{$.require('myav').core().layoutReset();}catch(e){}refreshPage(false);return'toast://已恢复默认排版';})));
 d.push(sec('本地数据','影片收藏、演员收藏与浏览历史仅保存在本机'));
 d.push(line('影片收藏',C.favoriteList().length+' 部',C.page('myavFavorites',{})));
 d.push(line('演员收藏',C.actorFavoriteList().length+' 位',$('#noLoading#').lazyRule(function(u){putMyVar('myav_fav_tab','actors');return u;},C.page('myavFavorites',{}))));
 d.push(line('浏览历史',C.historyList().length+' 条',C.page('myavHistory',{})));
 d.push(line('清除搜索记录',C.searchHistory().length+' 条',$('#noLoading#').lazyRule(function(){try{$.require('myav').core().clearSearchHistory();}catch(e){}return'toast://搜索记录已清除';})));
 d.push(sec('正式版维护','Stable 0.1.0 · Build 10112'));
 d.push(line('数据源',C.base,'web://'+C.base+'/'));
 d.push(line('重新发现站点导航','清除导航缓存，下次请求重新读取原站菜单',$('#noLoading#').lazyRule(function(k1,k2){clearItem(k1);clearItem(k2);return'toast://导航缓存已清除';},C.homeCacheKey,C.homeCacheTsKey)));
 d.push(line('检查 Stable 更新','',stableAction('check')));d.push(line('更新到最新 Stable','',stableAction('update')));d.push(line('回退上一 Stable','',stableAction('rollback')));d.push(line('重新加载当前 Stable','',stableAction('reinstall')));
 d.push(sec('版本说明','由 0.1.0-test.11 按用户明确要求晋级。保留完整筛选双链、九类索引、演员/影片双收藏、磁链与共享 JAV Playback。'));
 setResult(d);
};
})(MyAvCore,MyAvRemoteRuntime);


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


if(typeof MyAvRemoteRuntime==="undefined")throw new Error("本地模块未导出: MyAvRemoteRuntime");return (typeof MyAvRemoteRuntime.module==="function")?MyAvRemoteRuntime.module():MyAvRemoteRuntime;

})()
