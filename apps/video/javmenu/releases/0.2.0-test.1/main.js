/* Tiankong JavMenu Local-First Test 0.2.0-test.1 (Build 10201) */

(function(){

/* module: coreBase (apps/video/javmenu/releases/0.1.0-test.2/core.js) */
/* JavMenu Core 0.1.0-test.2 - current DOM contracts + semantic adapters */
var JavMenuCore=(function(){
  var C={version:'0.1.0-test.2',build:10102};
  C.base='https://javmenu.com';
  C.fallbackBase='https://javmenu.org';
  C.homePath='/zh';
  C.ua='Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36';
  C.videoFavPath='hiker://files/rules/JavMenu/favorites_videos.json';
  C.peopleFavPath='hiker://files/rules/JavMenu/favorites_people.json';
  C.diagKey='javmenu_diag_last';

  C.s=function(v){return v===undefined||v===null?'':String(v);};
  C.trim=function(v){return C.s(v).replace(/^\s+|\s+$/g,'');};
  C.decodeHtml=function(v){return C.s(v).replace(/&nbsp;/ig,' ').replace(/&amp;/ig,'&').replace(/&quot;/ig,'"').replace(/&#39;|&apos;/ig,"'").replace(/&lt;/ig,'<').replace(/&gt;/ig,'>').replace(/&#x2F;|&#47;/ig,'/');};
  C.strip=function(v){return C.trim(C.decodeHtml(C.s(v).replace(/<br\s*\/?\s*>/ig,'\n').replace(/<[^>]+>/g,' ')).replace(/\s+/g,' '));};
  C.safeDecode=function(v){try{return decodeURIComponent(C.s(v));}catch(e){return C.s(v);}};
  C.origin=function(u){var m=C.s(u).match(/^(https?:\/\/[^/]+)/i);return m?m[1]:C.base;};
  C.isSiteOrigin=function(o){return o===C.base||o===C.fallbackBase;};
  C.abs=function(u,base){u=C.decodeHtml(C.trim(u)).replace(/\\u002[fF]/g,'/').replace(/\\\//g,'/');base=base||C.base;if(!u||/^(javascript:|data:|#)/i.test(u))return'';if(/^https?:\/\//i.test(u))return u;if(/^\/\//.test(u))return'https:'+u;var o=C.origin(base);if(u.charAt(0)==='/')return o+u;return String(base).replace(/[?#].*$/,'').replace(/[^/]*$/,'')+u;};
  C.attr=function(tag,name){var re=new RegExp('\\b'+name+'\\s*=\\s*["\\\']([^"\\\']+)["\\\']','i'),m=C.s(tag).match(re);if(m)return C.decodeHtml(m[1]);re=new RegExp('\\b'+name+'\\s*=\\s*([^\\s>]+)','i');m=C.s(tag).match(re);return m?C.decodeHtml(m[1]):'';};
  C.meta=function(html,key,val){var re=/<meta\b[^>]*>/ig,m,t,a,b;while((m=re.exec(C.s(html)))){t=m[0];a=C.attr(t,key);if(C.s(a).toLowerCase()===C.s(val).toLowerCase()){b=C.attr(t,'content');if(b)return C.trim(b);}}return'';};
  C.canonical=function(html){var re=/<link\b[^>]*>/ig,m,t;while((m=re.exec(C.s(html)))){t=m[0];if(/\brel\s*=\s*["']canonical["']/i.test(t)){var h=C.attr(t,'href');if(h)return C.abs(h,C.base);}}return'';};
  C.badImage=function(u){var x=C.s(u).toLowerCase();return !x||/(button_logo|no_preview|loading\.gif|loading\.png|watermark|placeholder|favicon|logo(?:\.|_|\/)|spinner|blank\.|transparent\.|avatar-default|default-avatar)/i.test(x);};
  C.image=function(u,ref){u=C.abs(u,ref||C.base);if(!u||C.badImage(u))return'';if(u.indexOf('@headers=')>=0)return u;return u+'@headers='+JSON.stringify({'User-Agent':C.ua,'Referer':ref||C.base+'/'});};
  C.page=function(view,params){var a=['rule='+encodeURIComponent(MY_RULE.title),'simple=true','jm_view='+encodeURIComponent(view||'home')],k;params=params||{};for(k in params){if(params.hasOwnProperty(k)&&params[k]!==undefined&&params[k]!==null&&String(params[k])!=='')a.push('jm_'+encodeURIComponent(k)+'='+encodeURIComponent(String(params[k])));}return'hiker://page/javmenuPage?'+a.join('&');};
  C.get=function(name,def){var v='';try{v=getParam('jm_'+name,'');}catch(e){v='';}if(!v&&typeof MY_PARAMS==='object'&&MY_PARAMS)v=MY_PARAMS['jm_'+name]||'';return v===undefined||v===null||String(v)===''?(def||''):C.safeDecode(v);};

  C.normalizeCode=function(v){var s=C.s(v).toUpperCase().replace(/[＿_\s]+/g,'-'),m=s.match(/FC2[^0-9]*(?:PPV[^0-9]*)?(\d{4,})/i);if(m)return'FC2-PPV-'+m[1];m=s.match(/([A-Z0-9]{2,14})[-](\d{2,8})/);if(m)return m[1]+'-'+m[2];m=s.match(/([A-Z]{2,10})(\d{3,7})/);if(m)return m[1]+'-'+m[2];return'';};
  C.codeFromHref=function(href){var u=C.safeDecode(C.s(href).replace(/[?#].*$/,'')),seg=u.split('/'),last='';while(seg.length&&!last)last=seg.pop();return C.normalizeCode(last);};
  C.extractCode=function(v){return C.normalizeCode(v)||C.codeFromHref(v);};
  C.isDetailHref=function(href){var u=C.abs(href,C.base),code=C.codeFromHref(u);if(!u||!C.isSiteOrigin(C.origin(u))||!code)return false;return !/(\/search|\/assets|\/static|\/login|\/register|\/rank|\/actor|\/genre|\/series|\/studio|\/maker|\/label|\/tag)/i.test(u);};

  C.diag=function(stage,url,ok,extra){var x={time:new Date().getTime(),version:C.version,build:C.build,stage:stage||'',url:C.s(url).replace(/([?&](?:token|auth|key|cookie)=)[^&]+/ig,'$1***'),ok:!!ok,extra:C.s(extra||'').slice(0,700)};try{setItem(C.diagKey,JSON.stringify(x));}catch(e){}return x;};
  C.isBadHtml=function(h){var s=C.s(h),l=s.toLowerCase();if(s.length<180)return true;return l.indexOf('just a moment')>=0||l.indexOf('cf-chl-')>=0||l.indexOf('attention required')>=0||l.indexOf('cloudflare ray id')>=0;};
  C.headers=function(ref){return{'User-Agent':C.ua,'Referer':ref||C.base+'/','Accept':'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8','Accept-Language':'zh-CN,zh;q=0.9,en;q=0.6'};};
  C.fetchOne=function(url,timeout){try{return C.s(fetch(url,{timeout:timeout||9000,headers:C.headers(C.origin(url)+'/')}));}catch(e){C.diag('network',url,false,e.message||e);return'';}};
  C.altUrl=function(url){var u=C.s(url);if(u.indexOf(C.base)===0)return C.fallbackBase+u.slice(C.base.length);if(u.indexOf(C.fallbackBase)===0)return C.base+u.slice(C.fallbackBase.length);return'';};
  C.fetchNetwork=function(url,timeout){var h=C.fetchOne(url,timeout);if(!C.isBadHtml(h)){C.diag('network',url,true,'primary len='+h.length);return h;}var alt=C.altUrl(url);if(alt){var h2=C.fetchOne(alt,timeout);if(!C.isBadHtml(h2)){C.diag('network-fallback',alt,true,'fallback len='+h2.length);return h2;}}return h;};
  C.fetchWeb=function(url){try{return C.s(fetchCodeByWebView(url,{timeout:13000,headers:C.headers(C.origin(url)+'/')}));}catch(e){C.diag('webview',url,false,e.message||e);return'';}};
  C.fetchHtml=function(url,opt){opt=opt||{};var mode=getItem('javmenu_request_mode','auto'),h='';if(mode!=='webview'&&!opt.webOnly){h=C.fetchNetwork(url,opt.timeout||9000);if(!C.isBadHtml(h))return h;if(mode==='network')return h;}h=C.fetchWeb(url);if(!C.isBadHtml(h)){C.diag('webview',url,true,'len='+h.length);return h;}var alt=C.altUrl(url);if(alt){h=C.fetchWeb(alt);if(!C.isBadHtml(h)){C.diag('webview-fallback',alt,true,'len='+h.length);return h;}}C.diag('fetch',url,false,'bad html len='+C.s(h).length);return h;};

  C.homeUrl=function(page){var u=C.base+C.homePath,p=Number(page||1);if(p>1)u+=(u.indexOf('?')>=0?'&':'?')+'page='+p;return u;};
  C.searchUrl=function(kw,page){var u=C.base+'/search?wd='+encodeURIComponent(C.trim(kw)),p=Number(page||1);if(p>1)u+='&page='+p;return u;};
  C.detailUrl=function(code){return C.base+'/'+encodeURIComponent(C.normalizeCode(code)||C.trim(code));};
  C.listUrl=function(raw,page){var u=C.abs(raw,C.base),p=Number(page||1);if(p<=1)return u;if(/[?&]page=\d+/i.test(u))return u.replace(/([?&]page=)\d+/i,'$1'+p);return u+(u.indexOf('?')>=0?'&':'?')+'page='+p;};
  C.categories=function(){return[
    {group:'在线分类',name:'有码在线',path:'/zh/censored/online?order=publish',kind:'movies'},
    {group:'在线分类',name:'无码在线',path:'/zh/uncensored/online',kind:'movies'},
    {group:'在线分类',name:'FC2在线',path:'/zh/fc2/online',kind:'movies'},
    {group:'在线分类',name:'国产在线',path:'/zh/chinese/online',kind:'movies'},
    {group:'在线分类',name:'欧美在线',path:'/zh/western/online',kind:'movies'},
    {group:'在线分类',name:'成人动画',path:'/zh/hanime/online',kind:'movies'},
    {group:'排行榜',name:'日榜',path:'/zh/rank/censored/day',kind:'movies'},
    {group:'排行榜',name:'周榜',path:'/zh/rank/censored/week',kind:'movies'},
    {group:'排行榜',name:'月榜',path:'/zh/rank/censored/month',kind:'movies'},
    {group:'排行榜',name:'女优榜',path:'/zh/rank/censored/actress',kind:'people-index'},
    {group:'资源分类',name:'有码磁力',path:'/zh/censored?order=publish',kind:'movies'},
    {group:'资源分类',name:'无码磁力',path:'/zh/uncensored?order=publish',kind:'movies'}
  ];};

  C.pdfh=function(html,sel){try{return C.s(pdfh(html,sel));}catch(e){return'';}};
  C.pdfa=function(html,sel){try{var a=pdfa(html,sel);return Object.prototype.toString.call(a)==='[object Array]'?a:[];}catch(e){return[];}};
  C.firstAttr=function(html,selector,attrs){for(var i=0;i<attrs.length;i++){var v=C.pdfh(html,selector+'&&'+attrs[i]);if(v)return v;}return'';};
  C.itemHref=function(item,ref){var h=C.pdfh(item,'a&&href');if(!h){var m=C.s(item).match(/<a\b[^>]*href=["']([^"']+)["']/i);h=m?m[1]:'';}return C.abs(h,ref||C.base);};
  C.itemImage=function(item,ref){var img=C.firstAttr(item,'img',['data-src','data-lazy-src','data-original','src']);if(!img){var t=(C.s(item).match(/<img\b[^>]*>/i)||[])[0]||'';img=C.attr(t,'data-src')||C.attr(t,'data-lazy-src')||C.attr(t,'data-original')||C.attr(t,'src');}img=C.abs(img,ref||C.base);return C.badImage(img)?'':img;};
  C.itemTitle=function(item){var t=C.pdfh(item,'.card-title&&Text')||C.pdfh(item,'img&&alt')||C.pdfh(item,'a&&title');if(!t){var im=(C.s(item).match(/<img\b[^>]*>/i)||[])[0]||'',a=(C.s(item).match(/<a\b[^>]*>/i)||[])[0]||'';t=C.attr(im,'alt')||C.attr(a,'title');}t=C.strip(t);if(t.indexOf(' - ')>0)t=t.split(' - ')[0];return t;};
  C.itemRemark=function(item){var t=C.pdfh(item,'.label&&Text')||C.pdfh(item,'.text-muted&&Text')||C.pdfh(item,'.badge&&Text');return C.strip(t);};
  C.fallbackVideoItems=function(html){var out=[],s=C.s(html),re=/<[^>]+class=["'][^"']*video-list-item[^"']*["'][^>]*>[\s\S]*?<\/[^>]+>/ig,m;while((m=re.exec(s)))out.push(m[0]);return out;};
  C.parseMovies=function(html,ref){var items=C.pdfa(html,'.video-list-item'),out=[],seen={},i,item,href,title,code,img,remark;if(!items.length)items=C.fallbackVideoItems(html);for(i=0;i<items.length;i++){item=items[i];href=C.itemHref(item,ref);if(!href||seen[href]||!C.isDetailHref(href))continue;code=C.codeFromHref(href)||C.extractCode(C.itemTitle(item));if(!code)continue;title=C.itemTitle(item)||code;img=C.itemImage(item,href);remark=C.itemRemark(item);seen[href]=1;out.push({id:code,code:code,title:title,href:href,rawImg:img,img:C.image(img,href),remark:remark,date:'',badge:'',source:'javmenu'});if(out.length>=90)break;}return out;};

  C.parseAnchors=function(html,matcher,kind){var out=[],seen={},re=/<a\b([^>]*)>([\s\S]*?)<\/a>/ig,m,href,name,imgTag,img;while((m=re.exec(C.s(html)))){href=C.abs(C.attr(m[1],'href'),C.base);if(!href||seen[href]||!C.isSiteOrigin(C.origin(href))||!matcher(href,m[2]))continue;name=C.strip(m[2]);if(!name||name.length>60)continue;imgTag=(m[2].match(/<img\b[^>]*>/i)||[])[0]||'';img=C.attr(imgTag,'data-src')||C.attr(imgTag,'data-original')||C.attr(imgTag,'src')||'';seen[href]=1;out.push({name:name,href:href,img:C.image(img,href),rawImg:C.abs(img,href),kind:kind});}return out;};
  C.parseActors=function(html){return C.parseAnchors(html,function(h){return /\/actor\//i.test(h);},'people').filter(function(x){return !/(女优榜|女優榜|演员榜|演員榜)/i.test(x.name);}).slice(0,30);};
  C.parseMetaLinks=function(html){return C.parseAnchors(html,function(h){return /\/(?:genre|series|studio|maker|label|director|tag)\//i.test(h);},'tag').slice(0,50);};
  C.parseActressIndex=function(html,ref){var sels=['.actor-item','.actress-item','.actor-card','.col-6.col-md-3','.col-4.col-md-2'],items=[],seen={},out=[],i,j,it,href,name,img;for(i=0;i<sels.length&&!items.length;i++)items=C.pdfa(html,sels[i]);if(items.length){for(j=0;j<items.length;j++){it=items[j];href=C.pdfh(it,'a[href*="/actor/"]&&href')||C.pdfh(it,'a&&href');href=C.abs(href,ref||C.base);if(!href||!/\/actor\//i.test(href)||seen[href])continue;name=C.pdfh(it,'.actor-name&&Text')||C.pdfh(it,'.card-title&&Text')||C.pdfh(it,'h5&&Text')||C.pdfh(it,'a&&Text')||C.pdfh(it,'a&&alt');name=C.strip(name);if(!name||/(女优榜|女優榜)/i.test(name))continue;img=C.itemImage(it,href);seen[href]=1;out.push({name:name,href:href,img:C.image(img,href),rawImg:img,kind:'people'});}}
    if(!out.length)out=C.parseActors(html);return out.slice(0,100);};
  C.personName=function(html,fallback){var h=C.pdfh(html,'h1&&Text');if(!h){var m=C.s(html).match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);h=m?C.strip(m[1]):'';}return C.strip(h)||fallback||'女优';};

  C.parseJsonLd=function(html){var out=[],re=/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/ig,m,j;while((m=re.exec(C.s(html)))){try{j=JSON.parse(C.decodeHtml(C.trim(m[1])));if(j)out.push(j);}catch(e){}}return out;};
  C.findVideoLd=function(list){var a=[];function walk(v){if(!v)return;if(Object.prototype.toString.call(v)==='[object Array]'){for(var z=0;z<v.length;z++)walk(v[z]);return;}if(typeof v==='object'){if(C.s(v['@type']).toLowerCase()==='videoobject')a.push(v);if(v['@graph'])walk(v['@graph']);}}for(var i=0;i<list.length;i++)walk(list[i]);return a.length?a[0]:null;};
  C.isPreviewMedia=function(u,n,attrs){var x=(C.s(u)+' '+C.s(n)+' '+C.s(attrs)).toLowerCase();return /(freepv|cc3001\.dmm\.co\.jp|litevideo|preview|pills-preview|player-preview)/i.test(x);};
  C.parsePlayer=function(html,ref){var out=[],seen={},s=C.s(html),re,m,tag,url,name,attrs;function add(u,n,a){u=C.abs(C.decodeHtml(C.s(u).replace(/\\u002[fF]/g,'/').replace(/\\\//g,'/')),ref);if(!u||!/\.(?:m3u8|mp4|flv|mpd)(?:[?#]|$)/i.test(u)||seen[u]||C.isPreviewMedia(u,n,a))return;seen[u]=1;out.push({url:u,name:C.strip(n)||('线路 '+(out.length+1))});}
    re=/<(?:a|button)\b([^>]*)data-m3u8=["']([^"']+)["']([^>]*)>([\s\S]*?)<\/(?:a|button)>/ig;while((m=re.exec(s))){attrs=m[1]+' '+m[3];if(/data-(?:source|key)=["']preview["']|data-target=["'][^"']*preview/i.test(attrs))continue;add(m[2],C.strip(m[4])||C.attr(attrs,'title'),attrs);}
    re=/<(?:video|source)\b([^>]*)>/ig;while((m=re.exec(s))){tag=m[1];url=C.attr(tag,'src')||C.attr(tag,'data-src');name=C.attr(tag,'label')||C.attr(tag,'title')||C.attr(tag,'data-quality');add(url,name,tag);}
    var lds=C.findVideoLd(C.parseJsonLd(s));if(lds&&lds.contentUrl)add(lds.contentUrl,'线路 '+(out.length+1),'jsonld');
    re=/https?:\\?\/\\?\/[^\s"'<>]+?\.(?:m3u8|mp4|flv|mpd)(?:\?[^\s"'<>]*)?/ig;while((m=re.exec(s)))add(m[0],'','raw');return out.slice(0,12);};
  C.parseImages=function(html,ref,poster){var out=[],seen={},re=/<a\b([^>]*)>([\s\S]*?)<\/a>/ig,m,href,imgTag,thumb,title;poster=C.abs(poster,ref);function add(src,th,t){src=C.abs(src,ref);th=C.abs(th||src,ref);if(!src||seen[src]||src===poster||!/(?:\.jpe?g|\.png|\.webp)(?:[?#]|$)/i.test(src)||C.badImage(src))return;seen[src]=1;out.push({src:src,thumb:C.image(th,ref),title:t||('预览 '+(out.length+1))});}while((m=re.exec(C.s(html)))){href=C.attr(m[1],'href');imgTag=(m[2].match(/<img\b[^>]*>/i)||[])[0]||'';thumb=C.attr(imgTag,'data-src')||C.attr(imgTag,'data-original')||C.attr(imgTag,'src');title=C.attr(imgTag,'alt')||C.attr(m[1],'title');if(href&&imgTag)add(href,thumb,title);if(out.length>=18)break;}return out;};
  C.parseMagnets=function(html){var out=[],seen={},re=/<a\b([^>]*)>([\s\S]*?)<\/a>/ig,m,href,title;while((m=re.exec(C.s(html)))){href=C.decodeHtml(C.attr(m[1],'href'));if(!/^magnet:\?xt=urn:btih:/i.test(href)||seen[href])continue;seen[href]=1;title=C.strip(m[2])||('磁力 '+(out.length+1));out.push({url:href,title:title});}return out;};
  C.formatDate=function(v){var s=C.s(v),m=s.match(/(20\d{2})-(\d{2})-(\d{2})/);return m?m[1]+'-'+m[2]+'-'+m[3]:s;};
  C.parseDetail=function(html,code,url){var ld=C.findVideoLd(C.parseJsonLd(html)),d={code:C.normalizeCode(code),url:url,title:'',desc:'',rawImg:'',img:'',date:'',duration:'',people:[],tags:[],samples:[],players:[],magnets:[],related:[]},og=C.meta(html,'property','og:title');var h1=C.pdfh(html,'h1&&Text');d.code=C.normalizeCode(C.pdfh(html,'.code&&Text')||C.pdfh(html,'.display-5&&strong&&Text')||h1)||d.code||C.codeFromHref(C.canonical(html))||C.normalizeCode(og);d.title=(ld&&ld.name)?C.trim(ld.name):C.strip(h1)||og||C.strip((C.s(html).match(/<title[^>]*>([\s\S]*?)<\/title>/i)||[])[1]||'')||d.code;if(d.title.indexOf(' - ')>0)d.title=d.title.split(' - ')[0];d.desc=C.pdfh(html,'.card-text&&Text')||((ld&&ld.description)?C.strip(ld.description):C.meta(html,'name','description')||C.meta(html,'property','og:description'));var raw=(ld&&ld.thumbnailUrl)?(Object.prototype.toString.call(ld.thumbnailUrl)==='[object Array]'?ld.thumbnailUrl[0]:ld.thumbnailUrl):C.meta(html,'property','og:image');d.rawImg=C.abs(raw,url);d.img=C.image(d.rawImg,url);d.date=C.formatDate(C.s(ld&&ld.uploadDate||''));if(!d.date){var tm=C.pdfh(html,'.text-muted&&Text').match(/20\d{2}-\d{2}-\d{2}/);d.date=tm?tm[0]:'';}d.duration=C.s(ld&&ld.duration||'');d.people=C.parseActors(html);d.tags=C.parseMetaLinks(html);d.samples=C.parseImages(html,url,d.rawImg);d.players=C.parsePlayer(html,url);d.magnets=C.parseMagnets(html);d.related=C.parseMovies(html,url).filter(function(x){return x.code!==d.code;}).slice(0,18);return d;};

  C.readJson=function(path){try{var raw=readFile(path);if(!raw)raw=fetch(path);var x=JSON.parse(raw||'[]');return Object.prototype.toString.call(x)==='[object Array]'?x:[];}catch(e){return[];}};
  C.saveJson=function(path,list){try{saveFile(path,JSON.stringify(list||[]));return true;}catch(e){try{writeFile(path,JSON.stringify(list||[]));return true;}catch(e2){return false;}}};
  C.favPath=function(kind){return kind==='people'?C.peopleFavPath:C.videoFavPath;};
  C.loadFav=function(kind){return C.readJson(C.favPath(kind));};
  C.isFav=function(kind,key){var a=C.loadFav(kind),k=C.s(key).toLowerCase(),i;for(i=0;i<a.length;i++)if(C.s(a[i].key||a[i].code||a[i].href).toLowerCase()===k)return true;return false;};
  C.toggleFav=function(kind,item){item=item||{};var a=C.loadFav(kind),key=C.s(kind==='people'?(item.key||item.href||item.name):(item.code||item.key)).toLowerCase(),i,found=-1;if(!key)return false;for(i=0;i<a.length;i++)if(C.s(a[i].key||a[i].code||a[i].href).toLowerCase()===key){found=i;break;}if(found>=0){a.splice(found,1);C.saveJson(C.favPath(kind),a);return false;}item.key=key;item.savedAt=new Date().getTime();a.unshift(item);if(a.length>500)a=a.slice(0,500);C.saveJson(C.favPath(kind),a);return true;};
  C.clearFav=function(kind){return C.saveJson(C.favPath(kind),[]);};
  C.lastDiag=function(){try{return JSON.parse(getItem(C.diagKey,'{}')||'{}');}catch(e){return{};}};
  return C;
})();
if(typeof $!=='undefined')$.exports=JavMenuCore;


/* module: parserPatch (apps/video/javmenu/releases/0.1.0-test.3/parser_patch.js) */
/* JavMenu Test3 parser recovery patch - applies to Test2 immutable Core */
(function(){
  if(typeof JavMenuCore!=='object')throw new Error('JavMenu Test3 parser patch: Core 未加载');
  var C=JavMenuCore;
  C.srcsetFirst=function(v){var s=C.trim(v),p=s.split(',')[0]||'';return C.trim(p.split(/\s+/)[0]||'');};
  C.imageCandidateScore=function(u,attr,tag,code){u=C.abs(u,C.base);if(!u||C.badImage(u))return-999;var x=C.s(u).toLowerCase(),t=C.s(tag).toLowerCase(),score=0;if(attr==='data-src'||attr==='data-original'||attr==='data-lazy-src'||attr==='data-poster')score+=36;else if(attr==='srcset'||attr==='data-srcset')score+=30;else if(attr==='src'||attr==='poster')score+=18;if(/\.(?:jpe?g|png|webp)(?:[?#]|$)/i.test(u))score+=20;if(/cover|poster|thumb|image|photo|video/i.test(x))score+=12;if(code&&new RegExp(code.replace(/[-]/g,'[-_]?'),'i').test(t+' '+u))score+=8;if(/width=["']?(?:[3-9]\d\d|\d{4,})/i.test(t)||/height=["']?(?:[2-9]\d\d|\d{4,})/i.test(t))score+=5;if(/icon|avatar|brand|sprite|badge|flag|qr|qrcode|ads?|banner/i.test(x+' '+t))score-=35;return score;};
  C.bestImageIn=function(fragment,ref,code){var best='',bestScore=-999,re=/<img\b[^>]*>/ig,m,tag,attrs=['data-src','data-original','data-lazy-src','data-poster','data-srcset','srcset','src','poster'],i,u,score;while((m=re.exec(C.s(fragment)))){tag=m[0];for(i=0;i<attrs.length;i++){u=C.attr(tag,attrs[i]);if(!u)continue;if(attrs[i].indexOf('srcset')>=0)u=C.srcsetFirst(u);u=C.abs(u,ref||C.base);score=C.imageCandidateScore(u,attrs[i],tag,code);if(score>bestScore){bestScore=score;best=u;}}}re=/background(?:-image)?\s*:\s*url\((?:['"])?([^)'";]+)(?:['"])?\)/ig;while((m=re.exec(C.s(fragment)))){u=C.abs(m[1],ref||C.base);score=C.imageCandidateScore(u,'style',m[0],code)+8;if(score>bestScore){bestScore=score;best=u;}}return bestScore>0?best:'';};
  C.itemImage=function(item,ref,code){return C.bestImageIn(item,ref,code||'');};
  C.cleanMovieTitle=function(v,code){var t=C.strip(v);if(!t)return'';t=t.replace(/^(?:NEW|HD|FHD|4K)\s+/i,'');if(t.length>180)return'';if(/^(?:JAV|JAVMENU|首页|首頁|有码|有码在线|无码|无码视频|FC2|国产|欧美|成人动画|女优榜|女優榜|详情|詳情|播放)$/i.test(t))return'';if(code&&t.toUpperCase()===code.toUpperCase())return code;return t;};
  C.bestTitleIn=function(open,body,code){var cands=[],i,t,re,m,tag;function add(v,w){v=C.cleanMovieTitle(v,code);if(!v)return;cands.push({v:v,s:w+(code&&v.toUpperCase().indexOf(code.toUpperCase())>=0?24:0)+(v.length>=8&&v.length<=120?8:0)});}add(C.attr(open,'title'),34);re=/<img\b[^>]*>/ig;while((m=re.exec(C.s(body)))){tag=m[0];add(C.attr(tag,'alt'),32);add(C.attr(tag,'title'),25);}re=/<(?:h[1-6]|div|span|p)\b[^>]*class=["'][^"']*(?:title|name)[^"']*["'][^>]*>([\s\S]*?)<\/(?:h[1-6]|div|span|p)>/ig;while((m=re.exec(C.s(body))))add(m[1],38);t=C.strip(body);if(t&&t.length<=180)add(t,12);cands.sort(function(a,b){return b.s-a.s;});return cands.length?cands[0].v:(code||'');};
  C.itemTitle=function(item,code){var a=(C.s(item).match(/<a\b([^>]*)>([\s\S]*?)<\/a>/i)||[]);if(a.length)return C.bestTitleIn(a[1],a[2],code||'');var t=C.pdfh(item,'.card-title&&Text')||C.pdfh(item,'img&&alt')||C.pdfh(item,'a&&title');return C.cleanMovieTitle(t,code)||code||'';};
  C.itemRemark=function(item){var t=C.pdfh(item,'.label&&Text')||C.pdfh(item,'.text-muted&&Text')||C.pdfh(item,'.badge&&Text');if(!t){var m=C.s(item).match(/<(?:span|div)\b[^>]*class=["'][^"']*(?:label|text-muted|badge)[^"']*["'][^>]*>([\s\S]*?)<\/(?:span|div)>/i);t=m?m[1]:'';}return C.strip(t);};
  C.nearbyFragment=function(html,href){var s=C.s(html),raw=C.s(href),path=raw.replace(/^https?:\/\/[^/]+/i,''),idx=s.indexOf(raw);if(idx<0&&path)idx=s.indexOf(path);if(idx<0)return'';return s.slice(Math.max(0,idx-900),Math.min(s.length,idx+1800));};
  C.parseMovies=function(html,ref){var out=[],map={},order=[],s=C.s(html),re=/<a\b([^>]*)>([\s\S]*?)<\/a>/ig,m,href,code,rec,img,title,remark,frag,anchors=0,i;while((m=re.exec(s))){href=C.abs(C.attr(m[1],'href'),ref||C.base);if(!href||!C.isDetailHref(href))continue;anchors++;code=C.codeFromHref(href)||C.extractCode(m[2]);if(!code)continue;rec=map[href];if(!rec){rec=map[href]={id:code,code:code,title:code,href:href,rawImg:'',img:'',remark:'',date:'',badge:'',source:'javmenu'};order.push(href);}frag=m[0];img=C.bestImageIn(frag,href,code);if(img&&!rec.rawImg)rec.rawImg=img;else if(img&&C.imageCandidateScore(img,'merge',frag,code)>C.imageCandidateScore(rec.rawImg,'merge',frag,code))rec.rawImg=img;title=C.bestTitleIn(m[1],m[2],code);if(title&&title!==code&&(rec.title===code||title.length>rec.title.length))rec.title=title;remark=C.itemRemark(frag);if(remark&&!rec.remark)rec.remark=remark;}
    for(i=0;i<order.length;i++){rec=map[order[i]];if(!rec.rawImg){frag=C.nearbyFragment(s,rec.href);img=C.bestImageIn(frag,rec.href,rec.code);if(img)rec.rawImg=img;if(rec.title===rec.code){title=C.bestTitleIn('',frag,rec.code);if(title)rec.title=title;}}rec.img=C.image(rec.rawImg,rec.href);out.push(rec);if(out.length>=90)break;}
    C.diag('parse-movies',ref,out.length>0,'movies='+out.length+' detailAnchors='+anchors+' videoListClass='+(s.match(/video-list-item/ig)||[]).length+' images='+(s.match(/<img\b/ig)||[]).length);return out;};
  C.version='0.1.0-test.3'; C.build=10103; C.test3ParserPatch=true;
})();
if(typeof $!=='undefined')$.exports=JavMenuCore;


/* module: playbackBase (apps/video/javmenu/releases/0.1.0-test.2/playback_adapter.js) */
/* JavMenu Playback Adapter 0.1.0-test.2 */
var JavMenuPlayback=(function(){
  var P={version:'0.1.0-test.2',build:10102};
  function C(){if(typeof JavMenuCore!=='object')throw new Error('JavMenuCore 未加载');return JavMenuCore;}
  P.media=function(url,ref){url=C().abs(url,ref);if(!url)return'';var hs=['Referer@'+C().s(ref||C().base+'/').replace(/;/g,'；；'),'User-Agent@'+C().ua.replace(/;/g,'；；')];return url+'#isVideo=true#;{'+hs.join('&&')+'}';};
  P.model=function(players,ref){var urls=[],names=[],headers=[],seen={},i,p,u;for(i=0;i<(players||[]).length;i++){p=players[i]||{};u=C().abs(p.url,ref);if(!u||seen[u])continue;seen[u]=1;urls.push(u+'#isVideo=true#');names.push(p.name||('线路 '+urls.length));headers.push({'Referer':ref,'User-Agent':C().ua});}if(!urls.length)return'';if(urls.length===1)return P.media(urls[0].replace('#isVideo=true#',''),ref);return JSON.stringify({urls:urls,names:names,headers:headers});};
  P.site=function(code,detailUrl,selected){var c=C(),url=detailUrl||c.detailUrl(code),u=c.abs(selected,url);if(u&&!c.isPreviewMedia(u,'','selected'))return P.media(u,url);var h=c.fetchNetwork(url,9000),list=c.parsePlayer(h,url);if(!list.length){var wh=c.fetchWeb(url);list=c.parsePlayer(wh,url);}var out=P.model(list,url);if(out){c.diag('play-direct',url,true,'sources='+list.length);return out;}c.diag('play-fallback',url,false,'no structured full source');return'video://'+url;};
  P.shared=function(provider,code){try{var manager='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/shared/jav-playback/manager.js?v=10004';require(manager,{headers:{'Cache-Control':'no-cache'}},10004);if(typeof JAVPlaybackManager==='undefined')return'toast://备用播放管理器未加载';var sdk=JAVPlaybackManager.load('stable');return sdk.resolve(provider,code);}catch(e){return'toast://'+provider+' 解析失败：'+String(e.message||e);}};
  return P;
})();
if(typeof $!=='undefined')$.exports=JavMenuPlayback;


/* module: runtimeBase (apps/video/javmenu/releases/0.1.0-test.2/runtime.js) */
/* JavMenu Runtime 0.1.0-test.2 - semantic native Hiker UI */
var JavMenuRuntime=(function(){
  var R={version:'0.1.0-test.2',build:10102};
  var ROOT='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/';
  var BOOT=ROOT+'apps/video/javmenu/bootstrap_test_v2_b10102.js?v=10102';
  var BRAND=ROOT+'apps/video/javmenu/assets/icon.svg?v=10102';
  var MISS=ROOT+'apps/video/javmenu/assets/missav.svg?v=10102';
  var JABLE=ROOT+'apps/video/javmenu/assets/jable.svg?v=10102';
  function C(){if(typeof JavMenuCore!=='object')throw new Error('JavMenuCore 未加载');return JavMenuCore;}
  function P(){if(typeof JavMenuPlayback!=='object')throw new Error('JavMenuPlayback 未加载');return JavMenuPlayback;}
  function section(title,desc){return{title:'““””<b><font color=#7057D9>▌ '+title+'</font></b>',desc:desc||'',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}
  function empty(title,desc,url){return{title:title||'暂无内容',desc:desc||'',url:url||'hiker://empty',col_type:'text_center_1',extra:{lineVisible:false}};}
  function bootLazy(method,args){args=args||[];return $('#noLoading#').lazyRule(function(boot,build,method,args){try{require(boot,{headers:{'Cache-Control':'no-cache'}},build);var m=JavMenuBoot.module();return m.invoke(method,args||[]);}catch(e){return'toast://JavMenu '+method+' 执行失败：'+String(e.message||e);}},BOOT,10102,method,args);}
  function titleLine(name,on){return on?'““””<b><font color=#7057D9>'+name+'</font></b>':name;}
  function movieCard(m){var code=m.code||'',sub=[],title=C().strip(m.title||'');if(title&&title!==code)sub.push(title);if(m.remark)sub.push(m.remark);return{title:code||title,desc:sub.join(' · '),img:m.img||'',pic_url:m.img||'',url:C().page('detail',{code:code}),col_type:'movie_3',extra:{pageTitle:code,lineVisible:false,longClick:[{title:'收藏 / 取消收藏',js:$.toString(function(boot,m){require(boot,{headers:{'Cache-Control':'no-cache'}},10102);return JavMenuBoot.module().invoke('toggleVideo',[m]);},BOOT,m)},{title:'复制番号',js:$.toString(function(code){return'copy://'+code;},code)},{title:'原站详情',js:$.toString(function(href){return href;},m.href||C().detailUrl(code))}]}};}
  function renderMovies(d,html,ref,emptyText){var a=C().parseMovies(html,ref),i;for(i=0;i<a.length;i++)d.push(movieCard(a[i]));if(!a.length)d.push(empty(emptyText||'没有解析到影片','当前页面没有识别到 .video-list-item；可从“设置 → 诊断”查看最近请求。','web://'+ref));return a.length;}
  function searchInput(d,kw){d.push({title:kw||'搜索番号 / 标题 / 演员',url:"(function(){var q=String(input||'').trim();if(!q)return 'toast://请输入关键词';return '"+C().page('search',{kw:'__KW__'}).replace('__KW__','')+"'+encodeURIComponent(q);})()",col_type:'input',extra:{titleVisible:false,lineVisible:false,hint:'输入番号、标题、演员关键词…'}});}
  function quick(d){d.push({title:'发现',img:'hiker://images/icon_menu5',url:C().page('discover',{}),col_type:'icon_small_4',extra:{lineVisible:false}});d.push({title:'收藏',img:'hiker://images/icon_star',url:C().page('favorites',{}),col_type:'icon_small_4',extra:{lineVisible:false}});d.push({title:'历史',img:'hiker://images/icon_history',url:'hiker://history?rule='+MY_RULE.title,col_type:'icon_small_4',extra:{lineVisible:false}});d.push({title:'设置',img:'hiker://images/icon_setting',url:C().page('settings',{}),col_type:'icon_small_4',extra:{lineVisible:false}});}
  function categoryUrl(x){return x.kind==='people-index'?C().page('peopleIndex',{path:x.path,name:x.name}):C().page('list',{path:x.path,name:x.name});}

  R.home=function(){var d=[],pg=Number(MY_PAGE||1),url=C().homeUrl(pg),html;if(pg===1){setPageTitle('JavMenu');d.push({title:'JavMenu',desc:'原站影片 · 本地收藏 · 多源播放',img:BRAND,pic_url:BRAND,url:'web://'+C().base+C().homePath,col_type:'avatar',extra:{lineVisible:false}});searchInput(d,'');quick(d);d.push(section('最近更新','当前官网影片列表 · Test 0.1.0-test.2'));}html=C().fetchHtml(url);if(C().isBadHtml(html)){if(pg===1)d.push(empty('JavMenu 暂时无法读取','已尝试 javmenu.com / javmenu.org 与当前请求策略。','web://'+url));setResult(d);return;}renderMovies(d,html,url,'本页没有解析到影片');setResult(d);};

  R.search=function(){var d=[],kw=C().get('kw','');if(!kw&&typeof MY_KEYWORD!=='undefined')kw=String(MY_KEYWORD||'');kw=C().trim(kw);var pg=Number(MY_PAGE||1),url=C().searchUrl(kw,pg),html;if(pg===1){setPageTitle('搜索 · '+kw);searchInput(d,kw);d.push(section('搜索结果',kw||'请输入关键词'));}if(!kw){d.push(empty('请输入关键词','支持番号、标题、演员等官网可搜索字段'));setResult(d);return;}html=C().fetchHtml(url);if(C().isBadHtml(html)){if(pg===1)d.push(empty('搜索请求失败','可打开原站搜索页核对当前站点状态。','web://'+url));setResult(d);return;}renderMovies(d,html,url,'没有找到匹配影片');setResult(d);};

  R.discover=function(){var d=[],a=C().categories(),groups=['在线分类','排行榜','资源分类'],g,i,x;setPageTitle('发现');d.push(section('JavMenu 分类','Test2 按当前官网已确认路由分组，不再扫描整页导航制造重复入口'));for(g=0;g<groups.length;g++){d.push(section(groups[g],g===0?'有码 / 无码 / FC2 / 国产 / 欧美 / 动画':g===1?'日榜 / 周榜 / 月榜 / 女优榜':'有码 / 无码磁力'));for(i=0;i<a.length;i++){x=a[i];if(x.group!==groups[g])continue;d.push({title:x.name,url:categoryUrl(x),col_type:'flex_button',extra:{lineVisible:false}});}}setResult(d);};

  R.list=function(){var d=[],raw=C().get('path',''),name=C().get('name','列表'),pg=Number(MY_PAGE||1),url=C().listUrl(raw,pg),html;if(pg===1){setPageTitle(name);d.push(section(name,'JavMenu 影片列表'));}if(!raw){d.push(empty('缺少分类地址','返回发现页重新选择。'));setResult(d);return;}html=C().fetchHtml(url);if(C().isBadHtml(html)){if(pg===1)d.push(empty('页面读取失败','当前分类地址暂不可用。','web://'+url));setResult(d);return;}renderMovies(d,html,url,'当前分类没有解析到影片');setResult(d);};

  function personCard(x){var pic=x.img||BRAND;return{title:x.name||'人物',desc:'JavMenu 女优 / 演员',img:pic,pic_url:pic,url:C().page('person',{path:x.href,name:x.name}),col_type:'avatar',extra:{lineVisible:false,longClick:[{title:'收藏 / 取消收藏人物',js:$.toString(function(boot,x){require(boot,{headers:{'Cache-Control':'no-cache'}},10102);return JavMenuBoot.module().invoke('togglePeople',[x]);},BOOT,x)}]}};}
  R.peopleIndex=function(){var d=[],raw=C().get('path','/zh/rank/censored/actress'),name=C().get('name','女优榜'),pg=Number(MY_PAGE||1),url=C().listUrl(raw,pg),html,a,i;if(pg===1){setPageTitle(name);d.push(section(name,'JavMenu 当前女优 / 演员索引'));}html=C().fetchHtml(url);if(C().isBadHtml(html)){if(pg===1)d.push(empty('女优榜读取失败','可打开原站核对当前页面。','web://'+url));setResult(d);return;}a=C().parseActressIndex(html,url);if(!a.length){d.push(empty('当前页没有解析到人物','Test2 已切换为独立人物索引 Adapter；若仍为空请继续截图。','web://'+url));setResult(d);return;}for(i=0;i<a.length;i++)d.push(personCard(a[i]));setResult(d);};
  R.person=function(){var d=[],raw=C().get('path',''),fallback=C().get('name','女优'),pg=Number(MY_PAGE||1),url=C().listUrl(raw,pg),html,name;if(!raw){d.push(empty('缺少人物地址','请从女优榜或详情演员重新进入。'));setResult(d);return;}html=C().fetchHtml(url);if(C().isBadHtml(html)){setPageTitle(fallback);d.push(empty('人物页面读取失败','可打开原站核对。','web://'+url));setResult(d);return;}name=C().personName(html,fallback);if(pg===1){setPageTitle(name);d.push(section(name+' · 作品','来自 JavMenu 当前人物页面'));}renderMovies(d,html,url,'该人物当前没有解析到作品');setResult(d);};

  function detailActions(d,x){d.push({title:'““””<b><font color=#7057D9>▶ 立即播放</font></b>',url:bootLazy('playSite',[x.code,x.url,'']),col_type:'text_center_1',extra:{lineVisible:false}});}
  function sharedPlay(d,code){if(getItem('javmenu_alt_play','1')==='0')return;var ps=[{id:'missav',name:'MissAV',img:MISS},{id:'123av',name:'123AV',img:ROOT+'shared/jav-playback/assets/123av.svg?v=10004'},{id:'jable',name:'Jable',img:JABLE}],i;d.push(section('备用播放','按番号调用 Shared JAV Playback；不影响 JavMenu 原站链'));for(i=0;i<ps.length;i++)d.push({title:ps[i].name,img:ps[i].img,pic_url:ps[i].img,url:bootLazy('playShared',[ps[i].id,code]),col_type:'icon_small_3',extra:{lineVisible:false}});}
  function magnetLong(url){return[{title:'复制磁力',js:$.toString(function(u){return'copy://'+u;},url)},{title:'PikPak',js:$.toString(function(u){if(fetch('hiker://home@PikPak')==='null')return'toast://未安装 PikPak';return'hiker://page/fxlj?rule=PikPak&realurl='+encodeURIComponent(u);},url)},{title:'123云盘',js:$.toString(function(u){if(fetch('hiker://home@123云盘')==='null')return'toast://未安装 123云盘';return'hiker://page/diaoyong?rule=123云盘&page=fypage&realurl='+encodeURIComponent(u);},url)},{title:'迅雷',js:$.toString(function(u){if(fetch('hiker://home@迅雷')==='null')return'toast://未安装 迅雷';return'hiker://page/diaoyong?rule=迅雷&page=fypage#'+u;},url)}];}

  R.detail=function(){var d=[],code=C().normalizeCode(C().get('code',''));if(!code){d.push(empty('缺少影片番号','请从影片卡片重新进入详情'));setResult(d);return;}var url=C().detailUrl(code),html=C().fetchHtml(url);if(C().isBadHtml(html)){setPageTitle(code);d.push(empty('详情读取失败','原站详情暂不可用；仍可尝试备用番号播放。','web://'+url));sharedPlay(d,code);setResult(d);return;}var x=C().parseDetail(html,code,url),i,p,desc=[x.code,x.date,x.duration].filter(function(v){return!!v;}).join(' · ');setPageTitle(x.code||code);d.push({title:x.title||x.code,desc:desc,img:x.img||BRAND,pic_url:x.img||BRAND,url:'hiker://empty',col_type:'movie_1_vertical_pic_blur',extra:{lineVisible:false}});detailActions(d,x);
    if(x.players.length){d.push(section('站内线路','只保留 JavMenu 正式播放字段；预览/试看媒体已排除'));for(i=0;i<x.players.length;i++){p=x.players[i];d.push({title:p.name||('线路 '+(i+1)),url:bootLazy('playSite',[x.code,x.url,p.url]),col_type:'scroll_button',extra:{lineVisible:false}});}}
    d.push(section('影片信息','JavMenu 当前详情页'));d.push({title:'番号 · '+x.code,url:'copy://'+x.code,col_type:'text_1',extra:{lineVisible:false}});if(x.desc)d.push({title:x.desc,url:'hiker://empty',col_type:'long_text',extra:{lineVisible:false}});
    if(x.people.length){d.push(section('演员 / 人物','仅识别详情页真实 /actor/ 链接'));for(i=0;i<x.people.length;i++)d.push(personCard(x.people[i]));}
    if(x.tags.length){d.push(section('标签 / 系列 / 制作信息','仅保留 genre / series / studio / maker / label / director / tag 元数据'));for(i=0;i<x.tags.length;i++){p=x.tags[i];d.push({title:p.name,url:C().page('list',{path:p.href,name:p.name}),col_type:'flex_button',extra:{lineVisible:false}});}}
    if(x.samples.length){d.push(section('预览图',x.samples.length+' 张'));for(i=0;i<x.samples.length;i++){p=x.samples[i];d.push({title:p.title||'',img:p.thumb,pic_url:p.thumb,url:'pics://'+p.src,col_type:'pic_3',extra:{lineVisible:false}});}}
    if(x.magnets.length){d.push(section('磁力资源','点击复制；长按调用已安装云盘小程序'));for(i=0;i<x.magnets.length;i++){p=x.magnets[i];d.push({title:p.title,desc:x.code,url:'copy://'+p.url,col_type:'text_1',extra:{lineVisible:false,longClick:magnetLong(p.url)}});}}
    sharedPlay(d,x.code);
    if(x.related.length){d.push(section('相关推荐','来自当前 JavMenu 详情页影片卡'));for(i=0;i<x.related.length;i++)d.push(movieCard(x.related[i]));}
    d.push(section('更多','低频详情动作'));d.push({title:C().isFav('video',x.code)?'已收藏':'收藏',url:bootLazy('toggleVideo',[{code:x.code,title:x.title,img:x.img,href:x.url}]),col_type:'text_3',extra:{lineVisible:false}});d.push({title:'复制番号',url:'copy://'+x.code,col_type:'text_3',extra:{lineVisible:false}});d.push({title:'原站',url:'web://'+x.url,col_type:'text_3',extra:{lineVisible:false}});setResult(d);};

  R.favorites=function(){var d=[],kind=getMyVar('javmenu_fav_kind','video'),a=C().loadFav(kind),i,x;setPageTitle('我的收藏');d.push({title:titleLine('影片',kind==='video'),url:$('#noLoading#').lazyRule(function(){putMyVar('javmenu_fav_kind','video');refreshPage(false);return'hiker://empty';}),col_type:'scroll_button'});d.push({title:titleLine('人物',kind==='people'),url:$('#noLoading#').lazyRule(function(){putMyVar('javmenu_fav_kind','people');refreshPage(false);return'hiker://empty';}),col_type:'scroll_button'});d.push(section(kind==='video'?'影片收藏':'人物收藏',a.length+' 项 · 仅保存在本机'));if(!a.length){d.push(empty('还没有收藏','在影片卡片/详情或人物卡片长按即可加入'));setResult(d);return;}for(i=0;i<a.length;i++){x=a[i];if(kind==='video')d.push(movieCard({code:x.code,title:x.title||x.code,img:x.img||'',href:x.href||C().detailUrl(x.code)}));else d.push(personCard(x));}setResult(d);};

  R.settings=function(){var d=[],mode=getItem('javmenu_request_mode','auto'),alt=getItem('javmenu_alt_play','1'),diag=C().lastDiag();setPageTitle('JavMenu 设置');d.push(section('体验','只保留直接影响运行的设置'));d.push({title:'网页请求 · '+(mode==='auto'?'自动':mode==='network'?'普通请求':'WebView'),desc:'自动：普通请求失败后再用 WebView；并尝试 .com / .org 备用域',url:'select://'+JSON.stringify({title:'网页请求方式',options:['自动','普通请求','WebView'],col:3,js:$.toString(function(){var m=input==='普通请求'?'network':input==='WebView'?'webview':'auto';setItem('javmenu_request_mode',m);refreshPage(false);return'toast://已切换 '+input;})}),col_type:'text_1',extra:{lineVisible:false}});d.push({title:'备用番号播放 · '+(alt==='1'?'开启':'关闭'),desc:'MissAV / 123AV / Jable；JavMenu 原站播放始终优先',url:$('#noLoading#').lazyRule(function(){var v=getItem('javmenu_alt_play','1')==='1'?'0':'1';setItem('javmenu_alt_play',v);refreshPage(false);return'toast://备用播放已'+(v==='1'?'开启':'关闭');}),col_type:'text_1',extra:{lineVisible:false}});d.push(section('诊断','不展示 Cookie / Token 等敏感信息'));d.push({title:'版本 · '+R.version+' / Build '+R.build,desc:'Core '+C().version+' · Playback '+P().version,url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}});d.push({title:'最近请求 · '+(diag.stage||'暂无'),desc:(diag.url||'尚无诊断记录')+'\n'+(diag.extra||''),url:'hiker://empty',col_type:'long_text',extra:{lineVisible:false}});d.push({title:'原站首页',url:'web://'+C().base+C().homePath,col_type:'text_1',extra:{lineVisible:false}});setResult(d);};

  R.route=function(){var v=C().get('view','home');if(v==='detail')return R.detail();if(v==='search')return R.search();if(v==='discover')return R.discover();if(v==='list')return R.list();if(v==='peopleIndex')return R.peopleIndex();if(v==='person')return R.person();if(v==='favorites')return R.favorites();if(v==='settings')return R.settings();return R.home();};
  R.invoke=function(method,args){args=args||[];if(method==='playSite')return P().site(args[0],args[1],args[2]);if(method==='playShared')return P().shared(args[0],args[1]);if(method==='toggleVideo'){var on=C().toggleFav('video',args[0]||{});try{refreshPage(false);}catch(e){}return'toast://'+(on?'已收藏影片':'已取消影片收藏');}if(method==='togglePeople'){var on2=C().toggleFav('people',args[0]||{});try{refreshPage(false);}catch(e2){}return'toast://'+(on2?'已收藏人物':'已取消人物收藏');}return'toast://未知动作 '+method;};
  return R;
})();
if(typeof $!=='undefined')$.exports=JavMenuRuntime;


/* module: runtimeListPatch (apps/video/javmenu/releases/0.1.0-test.3/runtime_list_patch.js) */
/* JavMenu Test3 list runtime recovery patch - keeps Test2 detail/playback UI */
(function(){
  if(typeof JavMenuRuntime!=='object'||typeof JavMenuCore!=='object')throw new Error('JavMenu Test3 runtime patch: base runtime/core 未加载');
  var R=JavMenuRuntime,C=JavMenuCore;
  var ROOT='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/';
  var BOOT=ROOT+'apps/video/javmenu/bootstrap_test_v3_b10103.js?v=10103';
  var BRAND=ROOT+'apps/video/javmenu/assets/icon.svg?v=10103';
  function section(title,desc){return{title:'““””<b><font color=#7057D9>▌ '+title+'</font></b>',desc:desc||'',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}
  function empty(title,desc,url){return{title:title||'暂无内容',desc:desc||'',url:url||'hiker://empty',col_type:'text_center_1',extra:{lineVisible:false}};}
  function movieCard(m){var code=m.code||'',sub=[],title=C.strip(m.title||'');if(title&&title!==code)sub.push(title);if(m.remark)sub.push(m.remark);return{title:code||title,desc:sub.join(' · '),img:m.img||'',pic_url:m.img||'',url:C.page('detail',{code:code}),col_type:'movie_3',extra:{pageTitle:code,lineVisible:false,longClick:[{title:'收藏 / 取消收藏',js:$.toString(function(boot,m){require(boot,{headers:{'Cache-Control':'no-cache'}},10103);return JavMenuBoot.module().invoke('toggleVideo',[m]);},BOOT,m)},{title:'复制番号',js:$.toString(function(code){return'copy://'+code;},code)},{title:'原站详情',js:$.toString(function(href){return href;},m.href||C.detailUrl(code))}]}};}
  function renderMovies(d,html,ref,emptyText){var a=C.parseMovies(html,ref),i;for(i=0;i<a.length;i++)d.push(movieCard(a[i]));if(!a.length)d.push(empty(emptyText||'没有解析到影片','Test3 已执行详情链接多结构扫描；可从“设置 → 诊断”查看 movies / detailAnchors / images。','web://'+ref));return a.length;}
  function searchInput(d,kw){d.push({title:kw||'搜索番号 / 标题 / 演员',url:"(function(){var q=String(input||'').trim();if(!q)return 'toast://请输入关键词';return '"+C.page('search',{kw:'__KW__'}).replace('__KW__','')+"'+encodeURIComponent(q);})()",col_type:'input',extra:{titleVisible:false,lineVisible:false,hint:'输入番号、标题、演员关键词…'}});}
  function quick(d){d.push({title:'发现',img:'hiker://images/icon_menu5',url:C.page('discover',{}),col_type:'icon_small_4',extra:{lineVisible:false}});d.push({title:'收藏',img:'hiker://images/icon_star',url:C.page('favorites',{}),col_type:'icon_small_4',extra:{lineVisible:false}});d.push({title:'历史',img:'hiker://images/icon_history',url:'hiker://history?rule='+MY_RULE.title,col_type:'icon_small_4',extra:{lineVisible:false}});d.push({title:'设置',img:'hiker://images/icon_setting',url:C.page('settings',{}),col_type:'icon_small_4',extra:{lineVisible:false}});}
  function categoryUrl(x){return x.kind==='people-index'?C.page('peopleIndex',{path:x.path,name:x.name}):C.page('list',{path:x.path,name:x.name});}
  function personCard(x){var pic=x.img||BRAND;return{title:x.name||'人物',desc:'JavMenu 女优 / 演员',img:pic,pic_url:pic,url:C.page('person',{path:x.href,name:x.name}),col_type:'avatar',extra:{lineVisible:false,longClick:[{title:'收藏 / 取消收藏人物',js:$.toString(function(boot,x){require(boot,{headers:{'Cache-Control':'no-cache'}},10103);return JavMenuBoot.module().invoke('togglePeople',[x]);},BOOT,x)}]}};}
  R.home=function(){var d=[],pg=Number(MY_PAGE||1),url=C.homeUrl(pg),html;if(pg===1){setPageTitle('JavMenu');d.push({title:'JavMenu',desc:'原站影片 · 本地收藏 · 多源播放',img:BRAND,pic_url:BRAND,url:'web://'+C.base+C.homePath,col_type:'avatar',extra:{lineVisible:false}});searchInput(d,'');quick(d);d.push(section('最近更新','详情链接多结构恢复解析 · Test 0.1.0-test.3'));}html=C.fetchHtml(url);if(C.isBadHtml(html)){if(pg===1)d.push(empty('JavMenu 暂时无法读取','已尝试 javmenu.com / javmenu.org 与当前请求策略。','web://'+url));setResult(d);return;}renderMovies(d,html,url,'本页没有解析到影片');setResult(d);};
  R.search=function(){var d=[],kw=C.get('kw','');if(!kw&&typeof MY_KEYWORD!=='undefined')kw=String(MY_KEYWORD||'');kw=C.trim(kw);var pg=Number(MY_PAGE||1),url=C.searchUrl(kw,pg),html;if(pg===1){setPageTitle('搜索 · '+kw);searchInput(d,kw);d.push(section('搜索结果',kw||'请输入关键词'));}if(!kw){d.push(empty('请输入关键词','支持番号、标题、演员等官网可搜索字段'));setResult(d);return;}html=C.fetchHtml(url);if(C.isBadHtml(html)){if(pg===1)d.push(empty('搜索请求失败','可打开原站搜索页核对当前站点状态。','web://'+url));setResult(d);return;}renderMovies(d,html,url,'没有找到匹配影片');setResult(d);};
  R.discover=function(){var d=[],a=C.categories(),groups=['在线分类','排行榜','资源分类'],g,i,x;setPageTitle('发现');d.push(section('JavMenu 分类','Test3 保留已确认分类路由；影片列表改为详情链接多结构解析'));for(g=0;g<groups.length;g++){d.push(section(groups[g],g===0?'有码 / 无码 / FC2 / 国产 / 欧美 / 动画':g===1?'日榜 / 周榜 / 月榜 / 女优榜':'有码 / 无码磁力'));for(i=0;i<a.length;i++){x=a[i];if(x.group!==groups[g])continue;d.push({title:x.name,url:categoryUrl(x),col_type:'flex_button',extra:{lineVisible:false}});}}setResult(d);};
  R.list=function(){var d=[],raw=C.get('path',''),name=C.get('name','列表'),pg=Number(MY_PAGE||1),url=C.listUrl(raw,pg),html;if(pg===1){setPageTitle(name);d.push(section(name,'JavMenu 影片列表 · Test3 多结构解析'));}if(!raw){d.push(empty('缺少分类地址','返回发现页重新选择。'));setResult(d);return;}html=C.fetchHtml(url);if(C.isBadHtml(html)){if(pg===1)d.push(empty('页面读取失败','当前分类地址暂不可用。','web://'+url));setResult(d);return;}renderMovies(d,html,url,'当前分类没有解析到影片');setResult(d);};
  R.peopleIndex=function(){var d=[],raw=C.get('path','/zh/rank/censored/actress'),name=C.get('name','女优榜'),pg=Number(MY_PAGE||1),url=C.listUrl(raw,pg),html,a,i;if(pg===1){setPageTitle(name);d.push(section(name,'JavMenu 当前女优 / 演员索引'));}html=C.fetchHtml(url);if(C.isBadHtml(html)){if(pg===1)d.push(empty('女优榜读取失败','可打开原站核对当前页面。','web://'+url));setResult(d);return;}a=C.parseActressIndex(html,url);if(!a.length){d.push(empty('当前页没有解析到人物','人物索引使用独立 /actor/ Adapter；若仍为空请继续截图。','web://'+url));setResult(d);return;}for(i=0;i<a.length;i++)d.push(personCard(a[i]));setResult(d);};
  R.person=function(){var d=[],raw=C.get('path',''),fallback=C.get('name','女优'),pg=Number(MY_PAGE||1),url=C.listUrl(raw,pg),html,name;if(!raw){d.push(empty('缺少人物地址','请从女优榜或详情演员重新进入。'));setResult(d);return;}html=C.fetchHtml(url);if(C.isBadHtml(html)){setPageTitle(fallback);d.push(empty('人物页面读取失败','可打开原站核对。','web://'+url));setResult(d);return;}name=C.personName(html,fallback);if(pg===1){setPageTitle(name);d.push(section(name+' · 作品','Test3 多结构影片解析'));}renderMovies(d,html,url,'该人物当前没有解析到作品');setResult(d);};
  R.version='0.1.0-test.3'; R.build=10103; R.test3ListPatch=true;
})();
if(typeof $!=='undefined')$.exports=JavMenuRuntime;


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


if(typeof JavMenuRuntime==="undefined")throw new Error("本地模块未导出: JavMenuRuntime");return (typeof JavMenuRuntime.module==="function")?JavMenuRuntime.module():JavMenuRuntime;

})()
