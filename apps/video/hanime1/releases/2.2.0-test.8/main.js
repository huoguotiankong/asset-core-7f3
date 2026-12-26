/* Tiankong Hanime1 Local-First Test 2.2.0-test.8 (Build 22008, Han1mePlus Edition) — 90 modules + Han1mePlus overlay, zero GitHub runtime dependency. */

(function(){

/* module: apps/video/hanime1/releases/2.0.0-test.1/core.js */
/* Hanime1 Remote Test 2.0.0-test.1 - Core / Protocol / Challenge */
var HanimeCore=(function(){
  var BUILD='2.0.0-test.1';
  var UA='Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Mobile Safari/537.36';
  var VIDEO_HOSTS=['https://hanime1.com','https://hanime1.me','https://www.hanime2.sbs'];
  var COMIC_HOST='https://hanimeone.me';
  var KEY_HOST='hanime2_active_host';
  var KEY_HOST_TS='hanime2_host_ts';
  var KEY_ACCOUNTS='hanime2_accounts';
  var KEY_ACTIVE_ACCOUNT='hanime2_active_account';
  var KEY_ACCOUNT_MODE='hanime2_account_mode';

  function trim(v){return String(v==null?'':v).replace(/^\s+|\s+$/g,'');}
  function clean(v){return trim(String(v==null?'':v).replace(/<script[\s\S]*?<\/script>/gi,' ').replace(/<style[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;/gi,' ').replace(/&amp;/gi,'&').replace(/&quot;/gi,'"').replace(/&#39;|&apos;/gi,"'").replace(/&lt;/gi,'<').replace(/&gt;/gi,'>').replace(/\s+/g,' '));}
  function abs(base,u){u=trim(u).replace(/&amp;/g,'&');if(!u)return '';if(/^https?:\/\//i.test(u))return u;if(u.indexOf('//')===0)return 'https:'+u;base=String(base||'').replace(/\/+$/,'');return base+(u.charAt(0)==='/'?'':'/')+u;}
  function parseFetch(raw){
    try{var x=JSON.parse(String(raw||''));if(x&&typeof x==='object'&&x.body!==undefined)return {body:String(x.body||''),headers:x.headers||{},statusCode:Number(x.statusCode||200)};}catch(e){}
    return {body:String(raw||''),headers:{},statusCode:200};
  }
  function challenge(resp){
    resp=resp||{};var b=String(resp.body||''),h=resp.headers||{},mit=(h['cf-mitigated']||h['CF-Mitigated']||[]);if(typeof mit==='string')mit=[mit];
    return Number(resp.statusCode||0)===403&&(mit.join(' ').toLowerCase().indexOf('challenge')>=0||/cf-chl-|challenge-form|Just a moment|Attention Required|請稍等|请稍等/i.test(b));
  }
  function validHtml(resp){var b=String((resp&&resp.body)||'');return !!b&&b.length>500&&!challenge(resp)&&!/<title>\s*(?:403|Access denied|Error)\b/i.test(b);}
  function form(data){var a=[];Object.keys(data||{}).forEach(function(k){var v=data[k];if(v===undefined||v===null)return;if(Array.isArray(v)){v.forEach(function(x){a.push(encodeURIComponent(k)+'='+encodeURIComponent(String(x)));});}else a.push(encodeURIComponent(k)+'='+encodeURIComponent(String(v)));});return a.join('&');}
  function query(url,params){var a=[];Object.keys(params||{}).forEach(function(k){var v=params[k];if(v===undefined||v===null||v==='')return;if(Array.isArray(v)){v.forEach(function(x){a.push(encodeURIComponent(k)+'='+encodeURIComponent(String(x)));});}else a.push(encodeURIComponent(k)+'='+encodeURIComponent(String(v)));});return url+(a.length?(url.indexOf('?')>=0?'&':'?')+a.join('&'):'');}
  function cookieMap(s){var out={};String(s||'').split(';').forEach(function(p){var i=p.indexOf('=');if(i<=0)return;var k=trim(p.substring(0,i)),v=trim(p.substring(i+1));if(!k)return;var low=k.toLowerCase();if(['path','domain','expires','max-age','secure','httponly','samesite','priority','partitioned'].indexOf(low)>=0)return;out[k]=v;});return out;}
  function mergeCookies(){var out={};for(var i=0;i<arguments.length;i++){var m=cookieMap(arguments[i]);Object.keys(m).forEach(function(k){out[k]=m[k];});}return Object.keys(out).map(function(k){return k+'='+out[k];}).join('; ');}
  function onlyClearance(s){var m=cookieMap(s),out=[];Object.keys(m).forEach(function(k){if(k.toLowerCase()==='cf_clearance')out.push(k+'='+m[k]);});return out.join('; ');}
  function withoutClearance(s){var m=cookieMap(s),out=[];Object.keys(m).forEach(function(k){if(k.toLowerCase()!=='cf_clearance')out.push(k+'='+m[k]);});return out.join('; ');}
  function accounts(){try{var a=JSON.parse(getItem(KEY_ACCOUNTS,'[]'));return Array.isArray(a)?a:[];}catch(e){return [];}}
  function activeAccount(){var id=getItem(KEY_ACTIVE_ACCOUNT,'');if(!id||id==='__anonymous__')return null;var a=accounts();for(var i=0;i<a.length;i++)if(String(a[i].id)===String(id))return a[i];return null;}
  function accountCookie(base){
    var mode=getItem(KEY_ACCOUNT_MODE,'browser');
    if(mode==='managed'){var a=activeAccount();return a?String(a.cookie||''):'';}
    try{return String(getCookie(base)||'');}catch(e){return '';}
  }
  function browserCookie(base){try{return String(getCookie(base)||'');}catch(e){return '';}}
  function headers(base,referer,extra){var h={'User-Agent':UA,'Referer':referer||base+'/'};var c=mergeCookies(accountCookie(base),onlyClearance(browserCookie(base)));if(c)h.Cookie=c;Object.keys(extra||{}).forEach(function(k){h[k]=extra[k];});return h;}
  function rawRequest(url,opt){opt=opt||{};var base=opt.base||origin(url),o={headers:headers(base,opt.referer||base+'/',opt.headers||{}),timeout:Number(opt.timeout||15000),withStatusCode:true};if(opt.method)o.method=opt.method;if(opt.body!==undefined)o.body=opt.body;try{return parseFetch(fetch(url,o));}catch(e){return {body:'',headers:{},statusCode:0,error:String(e.message||e)};}}
  function origin(url){var m=String(url||'').match(/^(https?:\/\/[^/]+)/i);return m?m[1]:'';}
  function autoVerify(url){
    try{
      var base=origin(url),before=onlyClearance(browserCookie(base));
      var html=fetchCodeByWebView(url,{headers:{'User-Agent':UA,'Referer':base+'/'},timeout:30000,blockRules:['doubleclick.net','googlesyndication.com'],checkJs:$.toString(function(){var t=(document.title||'')+' '+(document.body?document.body.innerText:'');if(/Just a moment|Attention Required|請稍等|请稍等/i.test(t))return null;if(document.querySelector('#challenge-form,[id*=challenge-stage]'))return null;return document.documentElement?document.documentElement.outerHTML.length:null;})});
      var after=onlyClearance(browserCookie(base));
      return {ok:!!(html&&String(html).length>500)||!!(after&&after!==before),cookie:after};
    }catch(e){return {ok:false,error:String(e.message||e)};}
  }
  function request(url,opt){
    opt=opt||{};var r=rawRequest(url,opt);if(challenge(r)&&opt.verify!==false){var v=autoVerify(url);if(v.ok)r=rawRequest(url,opt);}
    r.challenge=challenge(r);r.url=url;return r;
  }
  function get(url,opt){opt=opt||{};opt.method='GET';return request(url,opt);}
  function post(url,data,opt){opt=opt||{};opt.method='POST';opt.body=typeof data==='string'?data:form(data||{});opt.headers=opt.headers||{};if(!opt.headers['Content-Type'])opt.headers['Content-Type']='application/x-www-form-urlencoded; charset=UTF-8';return request(url,opt);}
  function hostOrder(){var a=[],saved=getItem(KEY_HOST,''),manual=getItem('hanime2_manual_host','auto');if(manual&&manual!=='auto')a.push(manual);if(saved)a.push(saved);VIDEO_HOSTS.forEach(function(x){a.push(x);});var out=[];a.forEach(function(x){x=String(x||'').replace(/\/+$/,'');if(x&&out.indexOf(x)<0)out.push(x);});return out;}
  function resolveHost(force){
    var ts=Number(getItem(KEY_HOST_TS,'0')||0),saved=getItem(KEY_HOST,'');if(!force&&saved&&new Date().getTime()-ts<6*60*60*1000)return saved;
    var list=hostOrder();for(var i=0;i<list.length;i++){var b=list[i],r=get(b+'/',{base:b,timeout:10000});if(validHtml(r)&&/Hanime|home-rows|horizontal-card|watch\?v=/i.test(r.body)){setItem(KEY_HOST,b);setItem(KEY_HOST_TS,String(new Date().getTime()));return b;}}
    return saved||VIDEO_HOSTS[0];
  }
  function video(path,opt){var b=resolveHost(false);path=String(path||'');var url=/^https?:\/\//i.test(path)?path:b+(path.charAt(0)==='/'?'':'/')+path;var r=get(url,{base:b,referer:b+'/',timeout:(opt&&opt.timeout)||15000});if(r.statusCode===0||(!r.challenge&&!validHtml(r))){var list=hostOrder();for(var i=0;i<list.length;i++){if(list[i]===b)continue;var u=list[i]+(path.charAt(0)==='/'?'':'/')+path,rr=get(u,{base:list[i],referer:list[i]+'/',timeout:12000});if(validHtml(rr)){setItem(KEY_HOST,list[i]);setItem(KEY_HOST_TS,String(new Date().getTime()));rr.base=list[i];return rr;}}}r.base=b;return r;}
  function comic(path){path=String(path||'');var url=/^https?:\/\//i.test(path)?path:COMIC_HOST+(path.charAt(0)==='/'?'':'/')+path;var r=get(url,{base:COMIC_HOST,referer:COMIC_HOST+'/',timeout:15000});r.base=COMIC_HOST;return r;}
  function state(){return {build:BUILD,base:resolveHost(false),cookie:browserCookie(resolveHost(false)),managed:getItem(KEY_ACCOUNT_MODE,'browser')==='managed',active:getItem(KEY_ACTIVE_ACCOUNT,'')};}
  function saveAccount(acc,cookie){var a=accounts(),id=String(acc.id||acc.name||new Date().getTime()),item={id:id,name:acc.name||('账号 '+id),email:acc.email||'',avatar:acc.avatar||'',cookie:withoutClearance(cookie||''),savedAt:new Date().getTime()};a=a.filter(function(x){return String(x.id)!==id;});a.unshift(item);if(a.length>8)a=a.slice(0,8);setItem(KEY_ACCOUNTS,JSON.stringify(a));setItem(KEY_ACTIVE_ACCOUNT,id);setItem(KEY_ACCOUNT_MODE,'managed');return item;}
  function activateAccount(id){setItem(KEY_ACCOUNT_MODE,'managed');setItem(KEY_ACTIVE_ACCOUNT,String(id||'__anonymous__'));}
  function removeAccount(id){var a=accounts().filter(function(x){return String(x.id)!==String(id);});setItem(KEY_ACCOUNTS,JSON.stringify(a));if(getItem(KEY_ACTIVE_ACCOUNT,'')===String(id))setItem(KEY_ACTIVE_ACCOUNT,'__anonymous__');}
  function useBrowserSession(){setItem(KEY_ACCOUNT_MODE,'browser');clearItem(KEY_ACTIVE_ACCOUNT);}
  return {build:BUILD,ua:UA,videoHosts:VIDEO_HOSTS,comicHost:COMIC_HOST,trim:trim,clean:clean,abs:abs,form:form,query:query,origin:origin,challenge:challenge,validHtml:validHtml,request:request,get:get,post:post,video:video,comic:comic,resolveHost:resolveHost,autoVerify:autoVerify,headers:headers,browserCookie:browserCookie,accountCookie:accountCookie,onlyClearance:onlyClearance,withoutClearance:withoutClearance,mergeCookies:mergeCookies,accounts:accounts,activeAccount:activeAccount,saveAccount:saveAccount,activateAccount:activateAccount,removeAccount:removeAccount,useBrowserSession:useBrowserSession,state:state};
})();


/* module: apps/video/hanime1/releases/2.0.0-test.1/provider.js */
/* Hanime1 Remote Test 2.0.0-test.1 - Provider / Parser / Account */
var HanimeProvider=(function(){
  var C=HanimeCore;
  function nodes(html,sel){try{return pdfa(String(html||''),sel)||[];}catch(e){return [];}}
  function text(node,sel){try{return C.clean(pdfh(node,sel)||'');}catch(e){return '';}}
  function attr(node,sel){try{return String(pdfh(node,sel)||'').replace(/&amp;/g,'&').trim();}catch(e){return '';}}
  function firstText(node,sels){for(var i=0;i<sels.length;i++){var v=text(node,sels[i]);if(v)return v;}return '';}
  function firstAttr(node,sels){for(var i=0;i<sels.length;i++){var v=attr(node,sels[i]);if(v)return v;}return '';}
  function unique(list,key){var out=[],seen={};for(var i=0;i<list.length;i++){var x=list[i],k=String((key?key(x):x)||'');if(!k||seen[k])continue;seen[k]=1;out.push(x);}return out;}
  function assertResp(r,label){if(r&&r.challenge){var e=new Error('NEED_VERIFY|'+String(r.url||'')+'|'+(label||'站点'));e.code='NEED_VERIFY';e.url=r.url;throw e;}if(!r||Number(r.statusCode||0)>=400||!String(r.body||'')){throw new Error((label||'请求')+'失败：HTTP '+Number((r&&r.statusCode)||0));}return r;}
  function idFrom(u){var m=String(u||'').match(/[?&]v=(\d+)/);if(m)return m[1];m=String(u||'').match(/thumbnail\/(\d+)/);return m?m[1]:'';}
  function card(node,base){
    var href=firstAttr(node,['a.video-link&&href','a[href*=watch]&&href','a.overlay&&href','a&&href']);
    var img=firstAttr(node,['img.main-thumb&&src','img&&data-src','img&&src']);
    var title=firstText(node,['.title&&Text','.video-title&&Text','.home-rows-videos-title&&Text','.owl-home-rows-title&&Text','img&&alt']);
    var stats=nodes(node,'.stats-container .stat-item');
    return {id:idFrom(href)||idFrom(img),title:title||'未命名',url:C.abs(base,href),img:C.abs(base,img),rating:stats.length?text(stats[0],'Text'):'',views:stats.length>1?text(stats[1],'Text'):'',duration:firstText(node,['.duration&&Text','.card-mobile-duration&&Text']),artist:firstText(node,['.subtitle a&&Text','.meta-author a&&Text','.subtitle&&Text']),upload:firstText(node,['.meta-stats span&&Text','.card-mobile-meta&&Text'])};
  }
  function cards(html,base){
    var sels=['div.horizontal-card','div[class^=video-item-container]','.related-video-margin-bottom','.home-rows-videos-wrapper > *'],all=[];
    for(var s=0;s<sels.length;s++){var a=nodes(html,sels[s]);for(var i=0;i<a.length;i++){var c=card(a[i],base);if(c.id&&c.title)all.push(c);}}
    return unique(all,function(x){return x.id;});
  }
  function home(){
    var r=assertResp(C.video('/'),'首页');var base=r.base||C.resolveHost(false),html=r.body,sections=[],featured=null;
    var banner=nodes(html,'#home-banner-wrapper');if(banner.length){var b=banner[0],bi=firstAttr(b,['img&&src']),bt=firstText(b,['h1&&Text','.title&&Text']),meta=firstText(b,['h4&&Text']);if(bt)featured={id:idFrom(bi),title:bt,img:C.abs(base,bi),meta:meta};}
    var titles=nodes(html,'#home-rows-wrapper > a.horizontal-row-title');
    for(var i=0;i<titles.length;i++){
      var t=firstText(titles[i],['h3&&Text','Text']),href=firstAttr(titles[i],['a&&href','href']);
      var row='';try{row=pdfh(titles[i],'next&&Html')||'';}catch(e){}
      var list=cards(row,base);if(list.length)sections.push({title:t||'推荐',more:C.abs(base,href),items:list});
    }
    if(!sections.length){var all=cards(html,base);if(all.length)sections.push({title:'推荐',more:'',items:all});}
    return {base:base,featured:featured,sections:sections};
  }
  function search(opt){
    opt=opt||{};var base=C.resolveHost(false),params={page:opt.page||1,query:opt.query||'',genre:opt.genre||'',sort:opt.sort||'',date:opt.date||'',duration:opt.duration||'',type:opt.type||''};if(opt.broad)params.broad='on';if(opt.tags&&opt.tags.length)params['tags[]']=opt.tags;
    var url=C.query(base+'/search',params),r=assertResp(C.get(url,{base:base,referer:base+'/'}),'搜索'),list=cards(r.body,base),artist=[];
    if(String(opt.type||'')==='artist'){
      var aa=nodes(r.body,'.search-artist-card');for(var i=0;i<aa.length;i++){var name=firstText(aa[i],['.search-artist-title&&Text','.title&&Text']),img=firstAttr(aa[i],['img&&src']),href=firstAttr(aa[i],['a.overlay&&href','a&&href']),q='';try{q=decodeURIComponent((href.match(/[?&]query=([^&]+)/)||[])[1]||'');}catch(e){}if(name)artist.push({title:name,img:C.abs(base,img),query:q||name,meta:firstText(aa[i],['.search-artist-count&&Text'])});}
    }
    var total=Number(opt.page||1),pg=nodes(r.body,'ul.pagination li.page-item a.page-link');for(var j=0;j<pg.length;j++){var n=parseInt(text(pg[j],'Text'),10);if(n>total)total=n;}
    return {url:url,items:list,artists:artist,page:Number(opt.page||1),totalPages:total};
  }
  function previews(month){var base=C.resolveHost(false),m=month||'',r=assertResp(C.get(base+'/previews/'+m,{base:base,referer:base+'/'}),'预告'),rows=nodes(r.body,'.content-padding > div.row[id]'),out=[];for(var i=0;i<rows.length;i++){out.push({id:firstAttr(rows[i],['id']),title:firstText(rows[i],['h4&&Text','h3&&Text']),img:C.abs(base,firstAttr(rows[i],['.preview-info-cover img&&src','img&&src'])),brand:firstText(rows[i],['.preview-info-content-padding h5 a&&Text']),desc:firstText(rows[i],['.preview-info-content-padding .caption&&Text'])});}return out;}
  function video(id){
    var base=C.resolveHost(false),r=assertResp(C.video('/watch?v='+encodeURIComponent(id)),'视频详情'),h=r.body,player=nodes(h,'video#player'),p=player.length?player[0]:'',sources=[],ss=nodes(p||h,'source');
    for(var i=0;i<ss.length;i++){var u=attr(ss[i],'src'),q=attr(ss[i],'size')||attr(ss[i],'label')||'默认';if(u)sources.push({quality:q,url:C.abs(base,u),type:attr(ss[i],'type')});}
    var title=firstAttr(h,['meta[property="og:title"]&&content'])||firstText(h,['title&&Text']),cover=C.abs(base,firstAttr(p||h,['poster','meta[property="og:image"]&&content']));title=String(title||'').replace(/\s*-\s*Hanime1[\s\S]*$/i,'').trim();
    var descPanel=nodes(h,'.video-description-panel'),dp=descPanel.length?descPanel[0]:h,artist=firstText(h,['#video-artist-name&&Text','.video-description-panel a[href*=genre]&&parent&&Text','.subtitle a&&Text']),artistId=firstAttr(h,['#video-subscribe-form input[name=subscribe-artist-id]&&value']),userId=firstAttr(h,['input[name=like-user-id]&&value']),subUserId=firstAttr(h,['#video-subscribe-form input[name=subscribe-user-id]&&value']),csrf=firstAttr(h,['meta[name=csrf-token]&&content','input[name=_token]&&value']);
    var tagNodes=nodes(h,'.video-tags-wrapper .single-video-tag a'),tags=[];for(var j=0;j<tagNodes.length;j++){var tn=text(tagNodes[j],'Text').replace(/\s*\(\d+\)\s*$/,'').trim(),th=attr(tagNodes[j],'href');if(tn&&th)tags.push({name:tn,href:C.abs(base,th)});}
    var related=[],relNodes=nodes(h,'#related-tabcontent .horizontal-card');for(var k=0;k<relNodes.length;k++){var rc=card(relNodes[k],base);if(rc.id)related.push(rc);}related=unique(related,function(x){return x.id;});
    return {id:String(id),base:base,title:title||'未命名',cover:cover,duration:firstAttr(h,['meta[property="og:video:duration"]&&content'])||firstText(h,['.duration&&Text']),views:firstText(dp,['div.hidden-xs&&Text','.video-views&&Text']),artist:artist,artistId:artistId,artistAvatar:C.abs(base,firstAttr(h,['#video-user-avatar&&src','.video-description-panel a[href*=user] img&&src'])),genre:firstText(h,['.video-description-panel a[href*=genre]&&Text']),upload:firstText(dp,['.meta-stats&&Text']),caption:firstText(dp,['.video-caption-text&&Text','.caption&&Text']),download:C.abs(base,firstAttr(h,['#downloadBtn&&href'])),csrf:csrf,currentUserId:userId,subscriptionUserId:subUserId,commentCount:firstText(h,['#tab-comments-count&&Text']),tags:unique(tags,function(x){return x.name;}),sources:sources,related:related,raw:h};
  }
  function playModel(detail){var urls=[],names=[],headers=[];for(var i=0;i<(detail.sources||[]).length;i++){var s=detail.sources[i];if(!s.url)continue;urls.push(s.url);names.push(String(s.quality||'默认')+(s.type?' · '+s.type.replace('video/','') :''));headers.push({'User-Agent':C.ua,'Referer':detail.base+'/'});}if(!urls.length)throw new Error('未解析到可播放地址');return JSON.stringify({urls:urls,names:names,headers:headers});}
  function comicHome(){var r=assertResp(C.comic('/comics'),'漫画首页'),h=r.body,out={hot:[],latest:[]},sec=nodes(h,'.comic-rows-wrapper');for(var i=0;i<sec.length;i++){var title=firstText(sec[i],['h3&&Text']),list=comicCards(sec[i]);if(title.indexOf('發燒')>=0||title.indexOf('发烧')>=0)out.hot=out.hot.concat(list);else if(title.indexOf('最新')>=0)out.latest=out.latest.concat(list);else out.latest=out.latest.concat(list);}out.hot=unique(out.hot,function(x){return x.id;});out.latest=unique(out.latest,function(x){return x.id;});return out;}
  function comicCards(html){var a=nodes(html,'a[href*="/comic/"]'),out=[];for(var i=0;i<a.length;i++){var href=attr(a[i],'href'),m=href.match(/\/comic\/(\d+)/),title=firstText(a[i],['.comic-rows-videos-title&&Text','img&&alt']),img=firstAttr(a[i],['img&&data-srcset','img&&data-src','img&&src']);if(m&&title)out.push({id:m[1],title:title,img:C.abs(C.comicHost,img)});}return unique(out,function(x){return x.id;});}
  function comicBrowse(path,page){var url=C.query(/^https?:/.test(path||'')?path:C.comicHost+(String(path||'/comics').charAt(0)==='/'?'':'/')+String(path||'/comics'),{page:page||1}),r=assertResp(C.get(url,{base:C.comicHost,referer:C.comicHost+'/'}),'漫画列表'),list=comicCards(r.body),total=Number(page||1),pg=nodes(r.body,'.pagination .page-link');for(var i=0;i<pg.length;i++){var n=parseInt(text(pg[i],'Text'),10);if(n>total)total=n;}return {items:list,page:Number(page||1),totalPages:total};}
  function comicDetail(id){var a=assertResp(C.comic('/comic/'+id),'漫画详情'),b=assertResp(C.comic('/comic/'+id+'/1'),'漫画阅读'),h=a.body,hh=b.body,img=nodes(hh,'#current-page-image'),im=img.length?img[0]:'',nav=nodes(hh,'.comic-show-content-nav'),count=parseInt(nav.length?attr(nav[0],'data-pages'):'1',10)||1,prefix=attr(im,'data-prefix'),fallback=attr(im,'data-extension')||'jpg',exts=[],scripts=nodes(hh,'script');for(var s=0;s<scripts.length;s++){var st=text(scripts[s],'Html')||text(scripts[s],'Text'),m=st.match(/extensions\.innerHTML\s*=\s*'([^']+)'/);if(m){try{exts=JSON.parse(m[1].replace(/&quot;/g,'"'));}catch(e){}break;}}
    var images=[];for(var i=0;i<count;i++){var e=String(exts[i]||fallback);if(e==='w')e='webp';if(e==='j')e='jpg';images.push(C.abs(C.comicHost,prefix+(i+1)+'.'+e));}
    var tags=[],links=nodes(h,'.comics-metadata-margin-top h5 a[href]');for(var j=0;j<links.length;j++){var name=text(links[j],'Text'),href=attr(links[j],'href');if(name&&href)tags.push({name:name,href:C.abs(C.comicHost,href)});}
    return {id:String(id),title:firstText(h,['h3.title&&Text'])||firstAttr(hh,['meta[property="og:title"]&&content'])||'漫画',cover:C.abs(C.comicHost,firstAttr(h,['.col-md-4 img&&data-srcset','.col-md-4 img&&src','#current-page-image&&src'])),tags:tags,images:images,count:count,desc:firstAttr(h,['meta[name=description]&&content'])};
  }
  function csrf(base){var r=assertResp(C.get(base+'/',{base:base,referer:base+'/',timeout:12000}),'账号校验'),t=firstAttr(r.body,['meta[name=csrf-token]&&content','input[name=_token]&&value']);return {token:t,html:r.body};}
  function profile(){var base=C.resolveHost(false),s=csrf(base),home=s.html,href=firstAttr(home,['#user-modal-trigger&&href']),id=(href.match(/\/user\/(\d+)/)||[])[1]||((firstText(home,['.profile-sub-stats-id&&Text']).match(/\d+/)||[])[0]||'');if(!id)throw new Error('未检测到已登录账号，请先登录并同步');var r=assertResp(C.get(base+'/user/'+id+'/edit',{base:base,referer:base+'/'}),'账号资料'),h=r.body;return {id:id,name:firstAttr(h,['input[name=name]&&value'])||firstText(home,['#user-modal-name&&Text','.profile-display-name&&Text'])||('用户 '+id),email:firstAttr(h,['input[name=email]&&value']),avatar:C.abs(base,firstAttr(h,['img#playlist-avatar&&src','#user-modal-dp-wrapper img&&src','.profile-avatar-wrapper img&&src'])),csrf:firstAttr(h,['meta[name=csrf-token]&&content','input[name=_token]&&value'])||s.token,joined:firstText(home,['#user-modal-created&&Text']),cookie:C.accountCookie(base),base:base};}
  function syncBrowserAccount(){C.useBrowserSession();var p=profile(),raw=C.browserCookie(p.base);if(!C.withoutClearance(raw))throw new Error('浏览器登录 Cookie 为空，请先完成网页登录');return C.saveAccount(p,raw);}
  function formPost(path,data,label){var base=C.resolveHost(false),s=csrf(base),token=s.token;if(token)data._token=token;var r=assertResp(C.post(base+path,data,{base:base,referer:base+'/',headers:token?{'X-CSRF-TOKEN':token}:{}}),label||'账号操作');if(/\/login["'?<\s]/i.test(r.body)&&!/logout/i.test(path))throw new Error('账号登录状态已失效，请重新登录');return r;}
  function updateProfile(name,email){var p=profile();formPost('/user/'+p.id,{_method:'patch',type:'profile',name:name,email:email},'修改资料');return profile();}
  function updatePassword(oldPwd,newPwd,confirmPwd){var p=profile();formPost('/user/'+p.id,{_method:'patch',type:'password',password_old:oldPwd,password_new:newPwd,password_new_confirm:confirmPwd},'修改密码');return true;}
  function library(){var p=profile(),base=p.base,urls=[['watchLater','/user/'+p.id+'/saves'],['favorites','/user/'+p.id+'/likes'],['playlists','/user/'+p.id+'/playlists'],['history','/user/'+p.id+'/histories?sort=latest&page=1'],['subscriptions','/subscriptions?page=1']],out={profile:p,watchLater:[],favorites:[],playlists:[],history:[],subscriptions:[],artists:[],csrf:p.csrf};for(var i=0;i<urls.length;i++){var key=urls[i][0],r=assertResp(C.get(base+urls[i][1],{base:base,referer:base+'/'}),'片库 '+key);if(key==='playlists'){var ps=nodes(r.body,'.user-tab-item-wrapper,.playlist-item-wrapper,.playlist-card');for(var j=0;j<ps.length;j++){var href=firstAttr(ps[j],['a[href*=playlist]&&href','a&&href']),m=href.match(/[?&]list=([^&]+)/),title=firstText(ps[j],['.title&&Text','.playlist-title&&Text']);if(m&&title)out.playlists.push({id:m[1],title:title,count:firstText(ps[j],['.stat-item&&Text','.playlist-count&&Text']),img:C.abs(base,firstAttr(ps[j],['img&&src']))});}}else if(key==='subscriptions'){var vv=cards(r.body,base);out.subscriptions=vv;var aa=nodes(r.body,'.subscriptions-artist-card');for(var k=0;k<aa.length;k++){var nm=firstText(aa[k],['.card-mobile-title&&Text','.title&&Text']),imgs=nodes(aa[k],'img');var ai=imgs.length?firstAttr(imgs[imgs.length-1],['src']):'';if(nm)out.artists.push({name:nm,img:C.abs(base,ai)});}}else out[key]=cards(r.body,base);}return out;}
  function saveToPlaylist(videoId,listId,enabled){formPost('/save',{input_id:listId,video_id:videoId,is_checked:String(enabled!==false),user_id:''},'保存到片单');return true;}
  function createPlaylist(videoId,title,desc){formPost('/createPlaylist',{'create-playlist-video-id':videoId,'playlist-title':title,'playlist-description':desc||''},'创建片单');return true;}
  function setFavorite(videoId,enabled){var p=profile();formPost('/like',{'like-foreign-id':videoId,'like-status':enabled?'':'1','like-user-id':p.id,'like-is-positive':'1'},'收藏');return true;}
  function setSubscription(detail,enabled){var p=profile(),uid=detail.subscriptionUserId||p.id,aid=detail.artistId;if(!aid)throw new Error('当前视频未提供作者订阅 ID');formPost('/subscribe',{'subscribe-user-id':uid,'subscribe-artist-id':aid,'subscribe-status':enabled?'':'1'},'订阅作者');return true;}
  function deleteHistory(videoId){var base=C.resolveHost(false),s=csrf(base),r=C.request(base+'/user/tab-item/'+videoId,{base:base,referer:base+'/',method:'DELETE',body:C.form({tab:'histories'}),headers:{'Content-Type':'application/x-www-form-urlencoded; charset=UTF-8','X-CSRF-TOKEN':s.token}});assertResp(r,'删除历史');return true;}
  function playlist(id,sort){var base=C.resolveHost(false),url=base+'/playlist?list='+encodeURIComponent(id)+'&sort='+encodeURIComponent(sort||'latest')+'&page=1',r=assertResp(C.get(url,{base:base,referer:base+'/'}),'片单详情'),items=cards(r.body,base);return {id:id,title:firstText(r.body,['.playlist-title&&Text'])||'片单',desc:firstText(r.body,['.playlist-description&&Text']),items:items,csrf:firstAttr(r.body,['meta[name=csrf-token]&&content','input[name=_token]&&value'])};}
  function updatePlaylist(id,title,desc,remove){var data={_method:'PUT','playlist-title':title||'','playlist-description':desc||''};if(remove)data['playlist-delete']='on';formPost('/playlist/'+id,data,remove?'删除片单':'修改片单');return true;}
  function comments(videoId){var base=C.resolveHost(false),url=C.query(base+'/loadComment',{type:'video',id:videoId}),r=assertResp(C.get(url,{base:base,referer:base+'/watch?v='+videoId}),'评论'),body=r.body;try{var j=JSON.parse(body);if(j&&typeof j.comments==='string')body=j.comments;}catch(e){}var root=nodes(body,'#comment-start'),rows=root.length?nodes(root[0],'.comment-index-text'):nodes(body,'.comment-index-text'),replyWrap=nodes(body,'div[id^=reply-section-wrapper]'),out=[];for(var i=0;i+1<rows.length;i+=2){var user=firstText(rows[i],['a&&Text','Text']),content=text(rows[i+1],'Text'),ri=Math.floor(i/2),rid=ri<replyWrap.length?String(attr(replyWrap[ri],'id')).split('-').pop():'';if(user&&content)out.push({id:rid||'',user:user,content:content,time:firstText(rows[i],['span&&Text']),avatar:C.abs(base,firstAttr(rows[i],['img&&src']))});}return {items:out,csrf:firstAttr(body,['input[name=_token]&&value']),userId:firstAttr(body,['input[name=comment-user-id]&&value'])};}
  function replies(commentId){var base=C.resolveHost(false),r=assertResp(C.get(C.query(base+'/loadReplies',{id:commentId}),{base:base,referer:base+'/'}),'回复'),body=r.body;try{var j=JSON.parse(body);if(j&&typeof j.replies==='string')body=j.replies;}catch(e){}var rows=nodes(body,'.comment-index-text'),out=[];for(var i=0;i+1<rows.length;i+=2){var u=firstText(rows[i],['a&&Text','Text']),c=text(rows[i+1],'Text');if(u&&c)out.push({user:u,content:c,time:firstText(rows[i],['span&&Text'])});}return out;}
  function postComment(videoId,content){var p=profile();formPost('/createComment',{'comment-user-id':p.id,'comment-type':'video','comment-foreign-id':videoId,'comment-text':content,'comment-count':'1','comment-is-political':'0'},'发表评论');return true;}
  function replyComment(commentId,content){formPost('/replyComment',{'reply-comment-id':commentId,'reply-comment-text':content},'回复评论');return true;}
  var filters={genres:[['全部',''],['里番','裏番'],['泡面番','泡麵番'],['Motion Anime','Motion Anime'],['3D动画','3D動畫']],sorts:[['默认',''],['最新上市','release_date'],['最新上传','upload_date'],['本日排行','today'],['本周排行','week'],['本月排行','month'],['总排行','views']],dates:[['不限',''],['24小时','1d'],['2天','2d'],['1周','1w'],['1月','1m'],['3月','3m']],durations:[['不限',''],['1分钟+','1'],['5分钟+','5'],['10分钟+','10'],['20分钟+','20']],types:[['视频',''],['作者','artist']]};
  return {build:C.build,home:home,search:search,previews:previews,video:video,playModel:playModel,comicHome:comicHome,comicBrowse:comicBrowse,comicDetail:comicDetail,profile:profile,syncBrowserAccount:syncBrowserAccount,updateProfile:updateProfile,updatePassword:updatePassword,library:library,saveToPlaylist:saveToPlaylist,createPlaylist:createPlaylist,setFavorite:setFavorite,setSubscription:setSubscription,deleteHistory:deleteHistory,playlist:playlist,updatePlaylist:updatePlaylist,comments:comments,replies:replies,postComment:postComment,replyComment:replyComment,filters:filters,card:card,cards:cards};
})();


/* module: apps/video/hanime1/releases/2.0.0-test.6/patch_session.js */
/* Hanime1 2.0.0-test.6 - WebView only for challenge/login, native fetch afterwards */
var HanimeSession6=(function(C){
  var BUILD='2.0.0-test.6';
  var oldGet=C.get,oldPost=C.post,oldVideo=C.video,oldComic=C.comic;
  function ht(h){try{return JSON.stringify(h||{});}catch(e){return String(h||'');}}
  function challenge(r){r=r||{};var b=String(r.body||''),h=ht(r.headers),code=Number(r.statusCode||0),a=b+'\n'+h;
    var strong=/cf-chl-|challenge-form|Just a moment|Attention Required|Checking your browser|Verify you are human|challenges\.cloudflare\.com|cf-turnstile|turnstile/i.test(a);
    var header=/cf-mitigated[\s\S]{0,200}challenge/i.test(h);
    return header||strong||((code===403||code===429||code===503)&&/cloudflare|challenge/i.test(a));
  }
  function browserVerify(url){
    var base=C.origin(url),before='';try{before=C.browserCookie(base);}catch(e){}
    try{
      var html=fetchCodeByWebView(url,{headers:{'User-Agent':C.ua,'Referer':base+'/'},timeout:45000,blockRules:['doubleclick.net','googlesyndication.com'],checkJs:$.toString(function(){var t=(document.title||'')+' '+(document.body?document.body.innerText:'');if(/Just a moment|Attention Required|Checking your browser|Verify you are human|請稍等|请稍等/i.test(t))return null;if(document.querySelector('#challenge-form,[id*=challenge-stage],.cf-turnstile'))return null;return document.documentElement&&document.documentElement.outerHTML.length>500?document.documentElement.outerHTML.length:null;})});
      var after='';try{after=C.browserCookie(base);}catch(e){}
      return {ok:!!(html&&String(html).length>500)||!!(after&&after!==before),cookie:after};
    }catch(e){return {ok:false,error:String(e.message||e)};}
  }
  function retry(getter,url,verify){var r=getter();if(challenge(r)&&verify!==false){browserVerify(url);r=getter();}if(r){r.challenge=challenge(r);r.url=r.url||url;}return r;}
  C.get=function(url,opt){opt=opt||{};return retry(function(){return oldGet(url,opt);},url,opt.verify);};
  C.post=function(url,data,opt){opt=opt||{};return retry(function(){return oldPost(url,data,opt);},url,opt.verify);};
  C.video=function(path,opt){var target=/^https?:\/\//i.test(String(path||''))?String(path):C.resolveHost(false)+(String(path||'').charAt(0)==='/'?'':'/')+String(path||'');return retry(function(){return oldVideo(path,opt);},target,opt&&opt.verify);};
  C.comic=function(path){var target=/^https?:\/\//i.test(String(path||''))?String(path):C.comicHost+(String(path||'').charAt(0)==='/'?'':'/')+String(path||'');return retry(function(){return oldComic(path);},target,true);};
  C.challenge=challenge;
  C.browserVerify=browserVerify;
  C.ensureSession=function(url){var base=C.origin(url),r=C.get(url,{base:base,referer:base+'/',verify:false,timeout:12000});if(!challenge(r)&&Number(r.statusCode||0)>0&&Number(r.statusCode||0)<400)return {ok:true,verified:false,status:r.statusCode};var v=browserVerify(url);r=C.get(url,{base:base,referer:base+'/',verify:false,timeout:12000});return {ok:!challenge(r)&&Number(r.statusCode||0)>0&&Number(r.statusCode||0)<400,verified:!!v.ok,status:r.statusCode,error:v.error||''};};
  C.build=BUILD;
  return {build:BUILD,challenge:challenge,browserVerify:browserVerify};
})(HanimeCore);


/* module: apps/video/hanime1/releases/2.0.0-test.6/patch_web_base.js */
/* Hanime1 2.0.0-test.6 - direct official HTML provider */
var HanimeWeb6=(function(C,P,S){
var BUILD=S.build;
function dh(s){return String(s==null?'':s).replace(/&amp;/gi,'&').replace(/&quot;/gi,'"').replace(/&#39;|&apos;/gi,"'").replace(/&lt;/gi,'<').replace(/&gt;/gi,'>').replace(/&nbsp;/gi,' ').replace(/&#x([0-9a-f]+);/gi,function(_,x){try{return (function(n){if(n>1114111)return _;if(n<65536)return String.fromCharCode(n);n-=65536;return String.fromCharCode(55296+(n>>10),56320+(n&1023));})(parseInt(x,16));}catch(e){return _;}}).replace(/&#(\d+);/g,function(_,x){try{return (function(n){if(n>1114111)return _;if(n<65536)return String.fromCharCode(n);n-=65536;return String.fromCharCode(55296+(n>>10),56320+(n&1023));})(parseInt(x,10));}catch(e){return _;}});}
function strip(s){return dh(String(s||'').replace(/<script\b[\s\S]*?<\/script>/gi,' ').replace(/<style\b[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ')).replace(/\s+/g,' ').trim();}
function esc(s){return String(s||'').replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
function attr(tag,n){var m=String(tag||'').match(new RegExp('\\b'+esc(n)+'\\s*=\\s*(["\\\'])([\\s\\S]*?)\\1','i'));return m?dh(m[2]).trim():'';}
function tag(html,name){var m=String(html||'').match(new RegExp('<'+name+'\\b[^>]*>','i'));return m?m[0]:'';}
function block(html,cls){var re=new RegExp('<([a-z0-9]+)\\b[^>]*class\\s*=\\s*(["\\\'])[^"\\\']*'+esc(cls)+'[^"\\\']*\\2[^>]*>([\\s\\S]*?)<\\/\\1>','i'),m=String(html||'').match(re);return m?m[3]:'';}
function textClass(html,cls){return strip(block(html,cls));}
function inputVal(html,n){var m=String(html||'').match(new RegExp('<input\\b[^>]*name\\s*=\\s*(["\\\'])'+esc(n)+'\\1[^>]*>','i'));return m?attr(m[0],'value'):'';}
function meta(html,n){var ts=String(html||'').match(/<meta\b[^>]*>/gi)||[];for(var i=0;i<ts.length;i++){if(String(attr(ts[i],'name')||attr(ts[i],'property')).toLowerCase()===String(n).toLowerCase())return attr(ts[i],'content');}return '';}
function abs(base,u){return C.abs(base,dh(u));}
function ok(r,l){if(r&&r.challenge){var e=new Error('NEED_VERIFY|'+String(r.url||'')+'|'+(l||'站点'));e.code='NEED_VERIFY';throw e;}if(!r||Number(r.statusCode||0)>=400||!String(r.body||''))throw new Error((l||'请求')+'失败：HTTP '+Number((r&&r.statusCode)||0));return r;}
function unique(a,key){var o=[],s={};for(var i=0;i<a.length;i++){var x=a[i],k=String(key?key(x):(x&&x.id)||'');if(!k||s[k])continue;s[k]=1;o.push(x);}return o;}
function idFrom(u){var m=String(u||'').match(/[?&]v=(\d+)/i);return m?m[1]:'';}
function mainImage(f){var m=String(f||'').match(/<img\b[^>]*class\s*=\s*(["'])[^"']*\bmain-thumb\b[^"']*\1[^>]*>/i);if(m){var u=attr(m[0],'src');if(u)return u;}var ts=String(f||'').match(/<img\b[^>]*>/gi)||[];for(var i=0;i<ts.length;i++){var u2=attr(ts[i],'src')||attr(ts[i],'data-srcset')||attr(ts[i],'data-src');if(u2&&!/home_poster_background|placeholder|loading|spinner|data:/i.test(u2))return u2.split(',')[0].replace(/\s+\d+[wx]$/i,'').trim();}return '';}
function titleIn(f){var a=['title','video-title','home-rows-videos-title','owl-home-rows-title'];for(var i=0;i<a.length;i++){var t=textClass(f,a[i]);if(t)return t;}var im=String(f||'').match(/<img\b[^>]*>/i);return im?attr(im[0],'alt'):'';}
function stats(f){var out=[],re=/<[^>]+class\s*=\s*(["'])[^"']*stat-item[^"']*\1[^>]*>([\s\S]*?)<\/[^>]+>/gi,m;while((m=re.exec(String(f||'')))!==null){var t=strip(m[2]);if(t)out.push(t);if(m.index===re.lastIndex)re.lastIndex++;}return out;}
function card(f,base){var m=String(f||'').match(/href\s*=\s*(["'])([^"']*watch\?[^"']*\bv=\d+[^"']*)\1/i),href=m?dh(m[2]):'',id=idFrom(href);if(!id)return null;var st=stats(f),im=mainImage(f);return {id:id,title:titleIn(f)||('影片 '+id),url:abs(base,href),img:abs(base,im),duration:textClass(f,'duration')||textClass(f,'card-mobile-duration'),rating:st[0]||'',views:st[1]||'',artist:textClass(f,'subtitle')||textClass(f,'meta-author'),upload:textClass(f,'meta-stats')||textClass(f,'card-mobile-meta')};}
function cards(html,base){html=String(html||'');var out=[],starts=[],re=/<div\b[^>]*class\s*=\s*(["'])[^"']*(?:horizontal-card|video-item-container|user-tab-item-wrapper)[^"']*\1[^>]*>/gi,m;while((m=re.exec(html))!==null){starts.push(m.index);if(m.index===re.lastIndex)re.lastIndex++;}for(var i=0;i<starts.length;i++){var c=card(html.slice(starts[i],i+1<starts.length?starts[i+1]:Math.min(html.length,starts[i]+18000)),base);if(c)out.push(c);}if(!out.length){var ar=[],rr=/href\s*=\s*(["'])[^"']*watch\?[^"']*\bv=\d+[^"']*\1/gi,mm;while((mm=rr.exec(html))!==null){ar.push(mm.index);if(mm.index===rr.lastIndex)rr.lastIndex++;}for(var j=0;j<ar.length;j++){var cc=card(html.slice(Math.max(0,ar[j]-3500),j+1<ar.length?ar[j+1]:Math.min(html.length,ar[j]+14000)),base);if(cc)out.push(cc);}}return unique(out);}
function rows(html){var out=[],re=/<a\b[^>]*class\s*=\s*(["'])[^"']*horizontal-row-title[^"']*\1[^>]*>([\s\S]*?)<\/a>/gi,m;while((m=re.exec(String(html||'')))!==null){var h=m[2].match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i),t=strip(h?h[1]:m[2]).replace(/更多[\s\S]*$/,'').replace(/arrow_forward_ios[\s\S]*$/i,'').trim();out.push({start:m.index,end:re.lastIndex,title:t||'推荐',href:attr(m[0],'href')});if(m.index===re.lastIndex)re.lastIndex++;}return out;}
function featured(html,base){var p=String(html||'').indexOf('home-banner-wrapper');if(p<0)return null;var f=String(html).slice(Math.max(0,p-1000),p+30000),h=f.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i),t=h?strip(h[1]):'';if(!t)return null;var imgs=f.match(/<img\b[^>]*>/gi)||[],im='';for(var i=0;i<imgs.length;i++){var u=attr(imgs[i],'src');if(u&&!/home_poster_background|placeholder|loading/i.test(u)){im=u;break;}}var href=(f.match(/href\s*=\s*(["'])([^"']*watch\?[^"']*\bv=\d+[^"']*)\1/i)||[])[2]||'',id=idFrom(href)||((im.match(/thumbnail\/(\d+)/)||[])[1]||'');var h4=f.match(/<h4\b[^>]*>([\s\S]*?)<\/h4>/i);return {id:id,title:t,img:abs(base,im),meta:h4?strip(h4[1]):''};}
P.home=function(){var r=ok(C.video('/'),'首页'),base=r.base||C.resolveHost(false),h=String(r.body||''),ms=rows(h),secs=[];for(var i=0;i<ms.length;i++){var e=i+1<ms.length?ms[i+1].start:h.length,list=cards(h.slice(ms[i].end,e),base);if(list.length)secs.push({title:ms[i].title,more:abs(base,ms[i].href),items:list});}if(!secs.length){var all=cards(h,base);if(all.length)secs.push({title:'全部视频',more:'',items:all});}return {base:base,featured:featured(h,base),sections:secs};};
function sources(h,base){var o=[],ts=String(h||'').match(/<source\b[^>]*>/gi)||[];for(var i=0;i<ts.length;i++){var u=attr(ts[i],'src')||attr(ts[i],'data-src'),q=attr(ts[i],'size')||attr(ts[i],'label')||attr(ts[i],'res')||'0';if(u)o.push({quality:q,url:abs(base,u),type:attr(ts[i],'type')});}if(!o.length){var v=String(h||'').match(/<video\b[^>]*id\s*=\s*(["'])player\1[^>]*>/i)||String(h||'').match(/<video\b[^>]*>/i);if(v){var u2=attr(v[0],'src');if(u2)o.push({quality:'0',url:abs(base,u2),type:attr(v[0],'type')});}}return unique(o,function(x){return x.url;}).sort(function(a,b){var aa=parseInt(String(a.quality).match(/\d+/)||[0],10),bb=parseInt(String(b.quality).match(/\d+/)||[0],10);return bb-aa;});}
P.video=function(id){var base=C.resolveHost(false),r=ok(C.video('/watch?v='+encodeURIComponent(id)),'视频详情'),h=String(r.body||''),src=sources(h,base),title=meta(h,'og:title')||strip((h.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)||[])[1]||'');title=title.replace(/\s*-\s*Hanime1[\s\S]*$/i,'').trim();var vt=h.match(/<video\b[^>]*id\s*=\s*(["'])player\1[^>]*>/i),cover=vt?attr(vt[0],'poster'):'';if(!cover)cover=meta(h,'og:image');var an=h.match(/<[^>]+id\s*=\s*(["'])video-artist-name\1[^>]*>([\s\S]*?)<\/[^>]+>/i),artist=an?strip(an[2]):'';var desc=textClass(h,'video-caption-text'),views=(strip(h).match(/(?:觀看次數|观看次数)\s*[:：]?\s*([^\s]+)/)||[])[1]||'',date=(strip(h).match(/\d{4}-\d{2}-\d{2}/)||[])[0]||'';var artistId=inputVal(h,'subscribe-artist-id'),subUser=inputVal(h,'subscribe-user-id'),uid=inputVal(h,'like-user-id'),tags=[],tr=/<a\b([^>]*href\s*=\s*(["'])([^"']*(?:tags%5B%5D|tags\[\]|tag=)[^"']*)\2[^>]*)>([\s\S]*?)<\/a>/gi,tm;while((tm=tr.exec(h))!==null){var nt=strip(tm[4]).replace(/\s*\(\d+\)\s*$/,'').trim();if(nt)tags.push({name:nt,href:abs(base,dh(tm[3]))});if(tm.index===tr.lastIndex)tr.lastIndex++;}var rel='';var ri=h.indexOf('related-tabcontent');if(ri>=0)rel=h.slice(ri,Math.min(h.length,ri+180000));return {id:String(id),base:base,title:title||('影片 '+id),cover:abs(base,cover),duration:meta(h,'og:video:duration'),views:views,artist:artist,artistId:artistId,genre:'',upload:date,caption:desc,download:abs(base,((h.match(/<a\b[^>]*id\s*=\s*(["'])downloadBtn\1[^>]*>/i)||[])[0]?attr((h.match(/<a\b[^>]*id\s*=\s*(["'])downloadBtn\1[^>]*>/i)||[])[0],'href'):'')),csrf:meta(h,'csrf-token')||inputVal(h,'_token'),currentUserId:uid,subscriptionUserId:subUser,tags:unique(tags,function(x){return x.name;}),sources:src,related:cards(rel,base),raw:h};};
P.playModel=function(v){var a=(v.sources||[]).slice().sort(function(x,y){return (parseInt(String(y.quality).match(/\d+/)||[0],10)||0)-(parseInt(String(x.quality).match(/\d+/)||[0],10)||0);}),urls=[],names=[],headers=[];for(var i=0;i<a.length;i++){if(!a[i].url)continue;urls.push(a[i].url);names.push((a[i].quality||'默认')+(a[i].type?' · '+String(a[i].type).replace('video/',''):''));headers.push({'User-Agent':C.ua,'Referer':v.base+'/watch?v='+v.id});}if(!urls.length)throw new Error('未解析到可播放地址');return JSON.stringify({urls:urls,names:names,headers:headers});};
P.search=function(o){o=o||{};var base=C.resolveHost(false),url=C.query(base+'/search',{page:o.page||1,query:o.query||'',genre:o.genre||'',sort:o.sort||'',date:o.date||'',duration:o.duration||'',type:o.type||''}),r=ok(C.get(url,{base:base,referer:base+'/'}),'搜索'),list=cards(r.body,base),total=Number(o.page||1),pm=String(r.body).match(/page=(\d+)/g)||[];for(var i=0;i<pm.length;i++){var n=parseInt((pm[i].match(/\d+/)||[0])[0],10);if(n>total)total=n;}return {url:url,items:list,artists:[],page:Number(o.page||1),totalPages:total};};
P.previews=function(month){var base=C.resolveHost(false),r=ok(C.get(base+'/previews/'+encodeURIComponent(month),{base:base,referer:base+'/'}),'预告'),h=String(r.body||''),starts=[],re=/<div\b[^>]*\bid\s*=\s*(["'])[^"']+\1[^>]*>/gi,m;while((m=re.exec(h))!==null){starts.push(m.index);if(m.index===re.lastIndex)re.lastIndex++;}var out=[];for(var i=0;i<starts.length;i++){var f=h.slice(starts[i],i+1<starts.length?starts[i+1]:Math.min(h.length,starts[i]+30000));if(f.indexOf('preview-info-cover')<0)continue;var op=tag(f,'div'),id=attr(op,'id'),imBlock=block(f,'preview-info-cover'),im=mainImage(imBlock||f),hm=f.match(/<h4\b[^>]*>([\s\S]*?)<\/h4>/i)||f.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i),t=hm?strip(hm[1]):'',brand='';var bi=f.match(/preview-info-content-padding[\s\S]{0,5000}?<a\b[^>]*>([\s\S]*?)<\/a>/i);if(bi)brand=strip(bi[1]);var cap=textClass(f,'caption');if(t&&im)out.push({id:id||String(i),title:t,img:abs(base,im),brand:brand,desc:cap});}return unique(out,function(x){return x.id+'|'+x.title;});};
return {build:BUILD,dh:dh,strip:strip,esc:esc,attr:attr,tag:tag,block:block,textClass:textClass,inputVal:inputVal,meta:meta,abs:abs,ok:ok,unique:unique,idFrom:idFrom,mainImage:mainImage,titleIn:titleIn,stats:stats,card:card,cards:cards};
})(HanimeCore,HanimeProvider,HanimeSession6);


/* module: apps/video/hanime1/releases/2.0.0-test.6/patch_web_more.js */
/* Hanime1 2.0.0-test.6 - comics/account/comments direct web */
(function(C,P,S,W){
var BUILD=S.build,dh=W.dh,strip=W.strip,attr=W.attr,textClass=W.textClass,inputVal=W.inputVal,meta=W.meta,abs=W.abs,ok=W.ok,unique=W.unique,mainImage=W.mainImage,cards=W.cards;
function comicImg(f){var ts=String(f||'').match(/<img\b[^>]*>/gi)||[];for(var i=0;i<ts.length;i++){var u=attr(ts[i],'data-srcset')||attr(ts[i],'data-src')||attr(ts[i],'src');if(u)return u.split(',')[0].replace(/\s+\d+[wx]$/i,'').trim();}return '';}
function comicCards(h){var out=[],re=/<a\b[^>]*href\s*=\s*(["'])([^"']*\/comic\/(\d+)[^"']*)\1[^>]*>([\s\S]*?)<\/a>/gi,m;while((m=re.exec(String(h||'')))!==null){var f=m[4],t=textClass(f,'comic-rows-videos-title')||strip(f),im=comicImg(f);if(t)out.push({id:m[3],title:t,img:abs(C.comicHost,im)});if(m.index===re.lastIndex)re.lastIndex++;}return unique(out);}
P.comicHome=function(){var r=ok(C.comic('/comics'),'漫画首页'),h=String(r.body||''),all=comicCards(h),out={hot:[],latest:all};var sec=[],rr=/<[^>]+class\s*=\s*(["'])[^"']*comic-rows-wrapper[^"']*\1[^>]*>/gi,mm;while((mm=rr.exec(h))!==null){sec.push(mm.index);if(mm.index===rr.lastIndex)rr.lastIndex++;}for(var i=0;i<sec.length;i++){var f=h.slice(sec[i],i+1<sec.length?sec[i+1]:h.length),tt=(f.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i)||[])[1]||'',list=comicCards(f);if(/發燒|发烧|熱門|热门/.test(strip(tt)))out.hot=out.hot.concat(list);else if(/最新/.test(strip(tt)))out.latest=list;}out.hot=unique(out.hot);out.latest=unique(out.latest);return out;};
P.comicBrowse=function(path,page){var u=/^https?:/i.test(String(path||''))?String(path):C.comicHost+(String(path||'/comics').charAt(0)==='/'?'':'/')+String(path||'/comics'),r=ok(C.get(C.query(u,{page:page||1}),{base:C.comicHost,referer:C.comicHost+'/'}),'漫画列表'),items=comicCards(r.body),total=Number(page||1),ms=String(r.body).match(/page=(\d+)/g)||[];for(var i=0;i<ms.length;i++){var n=parseInt((ms[i].match(/\d+/)||[0])[0],10);if(n>total)total=n;}return {items:items,page:Number(page||1),totalPages:total};};
P.comicDetail=function(id){var a=ok(C.comic('/comic/'+id),'漫画详情'),b=ok(C.comic('/comic/'+id+'/1'),'漫画阅读'),h=String(a.body||''),hh=String(b.body||''),im=(hh.match(/<img\b[^>]*id\s*=\s*(["'])current-page-image\1[^>]*>/i)||[])[0]||'',nav=(hh.match(/<[^>]+class\s*=\s*(["'])[^"']*comic-show-content-nav[^"']*\1[^>]*>/i)||[])[0]||'',count=parseInt(attr(nav,'data-pages')||'1',10)||1,prefix=attr(im,'data-prefix'),fallback=attr(im,'data-extension')||'jpg',ext=[],em=hh.match(/extensions\.innerHTML\s*=\s*'([^']+)'/);if(em){try{ext=JSON.parse(em[1].replace(/&quot;/g,'"'));}catch(e){}}if(!prefix)throw Error('漫画阅读页未返回图片地址');var imgs=[];for(var i=0;i<count;i++){var ex=String(ext[i]||fallback);if(ex==='w')ex='webp';if(ex==='j')ex='jpg';imgs.push(abs(C.comicHost,prefix+(i+1)+'.'+ex));}var tm=h.match(/<h3\b[^>]*class\s*=\s*(["'])[^"']*title[^"']*\1[^>]*>([\s\S]*?)<\/h3>/i),cover='',ci=h.match(/<div\b[^>]*class\s*=\s*(["'])[^"']*col-md-4[^"']*\1[^>]*>([\s\S]{0,12000})/i);if(ci)cover=comicImg(ci[2]);if(!cover)cover=attr(im,'src');return {id:String(id),title:tm?strip(tm[2]):(meta(hh,'og:title')||'漫画'),cover:abs(C.comicHost,cover),tags:[],images:imgs,count:count,desc:meta(h,'description')};};
P.profile=function(){var base=C.resolveHost(false),home=ok(C.get(base+'/',{base:base,referer:base+'/',timeout:12000}),'账号校验').body,ut=String(home).match(/<[^>]+id\s*=\s*(["'])user-modal-trigger\1[^>]*>/i),href=ut?attr(ut[0],'href'):'',id=(href.match(/\/user\/(\d+)/)||[])[1]||'';if(!id)throw new Error('未检测到官网登录会话');var edit=ok(C.get(base+'/user/'+id+'/edit',{base:base,referer:base+'/'}),'账号资料').body;return {id:id,name:inputVal(edit,'name')||('用户 '+id),email:inputVal(edit,'email'),avatar:'',csrf:meta(edit,'csrf-token')||inputVal(edit,'_token'),joined:'',cookie:C.accountCookie(base),base:base};};
P.syncBrowserAccount=function(){C.useBrowserSession();var p=P.profile(),raw=C.browserCookie(p.base);return C.saveAccount(p,raw);};
function fpost(path,data,label){var p=P.profile(),base=p.base;if(p.csrf)data._token=p.csrf;var r=ok(C.post(base+path,data,{base:base,referer:base+'/',headers:p.csrf?{'X-CSRF-TOKEN':p.csrf}:{}}),label);if(/\/login["'?<\s]/i.test(r.body))throw new Error('登录状态已失效');return r;}
P.updateProfile=function(name,email){var p=P.profile();fpost('/user/'+p.id,{_method:'patch',type:'profile',name:name,email:email},'修改资料');return P.profile();};
P.updatePassword=function(o,n,c){var p=P.profile();fpost('/user/'+p.id,{_method:'patch',type:'password',password_old:o,password_new:n,password_new_confirm:c},'修改密码');return true;};
function playlistCards(h,base){var out=[],re=/<a\b[^>]*href\s*=\s*(["'])([^"']*playlist\?list=([^&"']+)[^"']*)\1[^>]*>([\s\S]*?)<\/a>/gi,m;while((m=re.exec(String(h||'')))!==null){var f=m[4],t=textClass(f,'playlist-title')||textClass(f,'title')||strip(f),im=mainImage(f);if(t)out.push({id:dh(m[3]),title:t,count:'',img:abs(base,im)});if(m.index===re.lastIndex)re.lastIndex++;}return unique(out,function(x){return x.id;});}
P.librarySection=function(key){var p=P.profile(),base=p.base,map={watchLater:'/user/'+p.id+'/saves',favorites:'/user/'+p.id+'/likes',playlists:'/user/'+p.id+'/playlists',history:'/user/'+p.id+'/histories?sort=latest&page=1',subscriptions:'/subscriptions?page=1'},path=map[key]||map.watchLater,body=ok(C.get(base+path,{base:base,referer:base+'/',timeout:15000}),'片库').body;return {profile:p,key:key,items:key==='playlists'?playlistCards(body,base):cards(body,base)};};
P.library=function(){var keys=['watchLater','favorites','playlists','history','subscriptions'],o={profile:P.profile(),watchLater:[],favorites:[],playlists:[],history:[],subscriptions:[]};for(var i=0;i<keys.length;i++)o[keys[i]]=P.librarySection(keys[i]).items;return o;};
P.saveToPlaylist=function(v,l,en){fpost('/save',{input_id:l,video_id:v,is_checked:String(en!==false),user_id:''},'保存到片单');return true;};
P.createPlaylist=function(v,t,d){fpost('/createPlaylist',{'create-playlist-video-id':v,'playlist-title':t,'playlist-description':d||''},'创建片单');return true;};
P.setFavorite=function(v,en){var p=P.profile();fpost('/like',{'like-foreign-id':v,'like-status':en?'':'1','like-user-id':p.id,'like-is-positive':'1'},'收藏');return true;};
P.setSubscription=function(v,en){var p=P.profile();if(!v.artistId)throw new Error('当前视频没有作者订阅 ID');fpost('/subscribe',{'subscribe-user-id':v.subscriptionUserId||p.id,'subscribe-artist-id':v.artistId,'subscribe-status':en?'':'1'},'订阅');return true;};
P.deleteHistory=function(v){var p=P.profile(),r=ok(C.request(p.base+'/user/tab-item/'+v,{base:p.base,referer:p.base+'/',method:'DELETE',body:C.form({tab:'histories'}),headers:{'Content-Type':'application/x-www-form-urlencoded; charset=UTF-8','X-CSRF-TOKEN':p.csrf}}),'删除历史');return !!r;};
P.playlist=function(id,sort){var p=P.profile(),u=p.base+'/playlist?list='+encodeURIComponent(id)+'&sort='+encodeURIComponent(sort||'latest')+'&page=1',body=ok(C.get(u,{base:p.base,referer:p.base+'/'}),'片单').body;return {id:id,title:textClass(body,'playlist-title')||'片单',desc:textClass(body,'playlist-description'),items:cards(body,p.base),csrf:meta(body,'csrf-token')||inputVal(body,'_token')};};
P.updatePlaylist=function(id,t,d,del){var x={_method:'PUT','playlist-title':t||'','playlist-description':d||''};if(del)x['playlist-delete']='on';fpost('/playlist/'+id,x,del?'删除片单':'修改片单');return true;};
function commentHtml(id){var base=C.resolveHost(false),r=ok(C.get(C.query(base+'/loadComment',{type:'video',id:id}),{base:base,referer:base+'/watch?v='+id}),'评论'),b=String(r.body||'');try{var j=JSON.parse(b);if(j&&typeof j.comments==='string')b=j.comments;}catch(e){}return {base:base,body:b};}
function commentFields(h){var o=[],re=/<([a-z0-9]+)\b[^>]*class\s*=\s*(["'])[^"']*comment-index-text[^"']*\2[^>]*>([\s\S]*?)<\/\1>/gi,m;while((m=re.exec(String(h||'')))!==null){o.push({index:m.index,inner:m[3]});if(m.index===re.lastIndex)re.lastIndex++;}return o;}
P.comments=function(id){var z=commentHtml(id),f=commentFields(z.body),ids=[],rm=/reply-section-wrapper-(\d+)/gi,m;while((m=rm.exec(z.body))!==null){ids.push(m[1]);if(m.index===rm.lastIndex)rm.lastIndex++;}var out=[];for(var i=0;i+1<f.length;i+=2){var am=f[i].inner.match(/<a\b[^>]*>([\s\S]*?)<\/a>/i),sm=f[i].inner.match(/<span\b[^>]*>([\s\S]*?)<\/span>/i),u=am?strip(am[1]):strip(f[i].inner),c=strip(f[i+1].inner);if(!u||!c)continue;var end=i+2<f.length?f[i+2].index:Math.min(z.body.length,f[i+1].index+6000),frag=z.body.slice(Math.max(0,f[i].index-1800),end),rc=(textClass(z.body.slice(f[i+1].index,end),'load-replies-btn').match(/\d+/)||[])[0]||'';out.push({id:ids[Math.floor(i/2)]||inputVal(frag,'foreign_id')||'',user:u,content:c,time:sm?strip(sm[1]):'',avatar:abs(z.base,mainImage(frag)),replyCount:rc});}return {items:out,csrf:inputVal(z.body,'_token'),userId:inputVal(z.body,'comment-user-id')};};
P.replies=function(cid){var base=C.resolveHost(false),r=ok(C.get(C.query(base+'/loadReplies',{id:cid}),{base:base,referer:base+'/'}),'回复'),b=String(r.body||'');try{var j=JSON.parse(b);if(j&&typeof j.replies==='string')b=j.replies;}catch(e){}var f=commentFields(b),o=[];for(var i=0;i+1<f.length;i+=2){var am=f[i].inner.match(/<a\b[^>]*>([\s\S]*?)<\/a>/i),sm=f[i].inner.match(/<span\b[^>]*>([\s\S]*?)<\/span>/i),u=am?strip(am[1]):strip(f[i].inner),c=strip(f[i+1].inner);if(u&&c)o.push({user:u,content:c,time:sm?strip(sm[1]):''});}return o;};
P.postComment=function(id,t){var p=P.profile();fpost('/createComment',{'comment-user-id':p.id,'comment-type':'video','comment-foreign-id':id,'comment-text':t,'comment-count':'1','comment-is-political':'0'},'发表评论');return true;};
P.replyComment=function(id,t){fpost('/replyComment',{'reply-comment-id':id,'reply-comment-text':t},'回复评论');return true;};
P.filters={genres:[['全部',''],['裏番','裏番'],['泡面番','泡麵番'],['Motion Anime','Motion Anime'],['3DCG','3DCG'],['2.5D','2.5D'],['2D动画','2D動畫'],['AI生成','AI生成'],['MMD','MMD'],['Cosplay','Cosplay']],sorts:[['默认',''],['最新上市','release_date'],['最新上传','upload_date'],['本日排行','today'],['本周排行','week'],['本月排行','month'],['总排行','views']],dates:[['不限',''],['24小时','1d'],['2天','2d'],['1周','1w'],['1月','1m'],['3月','3m']],durations:[['不限',''],['1分钟+','1'],['5分钟+','5'],['10分钟+','10'],['20分钟+','20']],types:[['视频',''],['作者','artist']]};
P.build=BUILD;
})(HanimeCore,HanimeProvider,HanimeSession6,HanimeWeb6);


/* module: apps/video/hanime1/releases/2.0.0-test.1/pages_explore.js */
/* Hanime1 2.0.0-test.1 UI: Explore/Search/Video/Comic */
var HanimePages={build:HanimeCore.build};
(function(E,C,P){
function e(v){return encodeURIComponent(String(v==null?'':v));}
function route(p,o){var q=[];Object.keys(o||{}).forEach(function(k){if(o[k]!==undefined&&o[k]!==null&&String(o[k])!=='')q.push(e(k)+'='+e(o[k]));});return 'hiker://page/'+p+'?rule=&simple=true'+(q.length?'&'+q.join('&'):'');}
function param(k,d){try{var v=getParam(k);if(v!==undefined&&v!==null&&String(v)!=='')return String(v);}catch(x){}try{if(MY_PARAMS&&MY_PARAMS[k]!==undefined)return String(MY_PARAMS[k]);}catch(y){}return d||'';}
function section(t,s){return {title:t,desc:s||'',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}
function button(t,u,c){return {title:t,url:u,col_type:c||'text_3',extra:{lineVisible:false}};}
function input(v,h,js){return 'input://'+JSON.stringify({value:v||'',hint:h||'',js:js});}
function nav(d,t,id){var cur=getMyVar('hanime2_tab','explore');d.push({title:(cur===id?'● ':'')+t,url:$('#noLoading#').lazyRule(function(x){putMyVar('hanime2_tab',x);refreshPage(false);return 'hiker://empty';},id),col_type:'scroll_button'});}
function videoItem(v,c){return {title:v.title||'未命名',desc:[v.duration,v.views,v.rating,v.artist,v.upload].filter(Boolean).join(' · '),pic_url:v.img||v.cover||'',url:route('hanimeDetail',{id:v.id,title:v.title}),col_type:c||'movie_2',extra:{lineVisible:false}};}
function comicItem(v){return {title:v.title||'漫画',pic_url:v.img||v.cover||'',url:route('hanimeComicDetail',{id:v.id,title:v.title}),col_type:'movie_3',extra:{lineVisible:false}};}
function fail(x,t){var m=String(x&&x.message||x||'未知错误'),d=[];setPageTitle(t||'加载失败');if(m.indexOf('NEED_VERIFY|')===0){var a=m.split('|');d.push(section('需要浏览器验证','自动校验未完成，请完成一次站点验证后返回。'));d.push(button('打开验证页',route('hanimeVerify',{url:a[1]||C.resolveHost(false)}),'text_center_1'));}else d.push({title:t||'加载失败',desc:m,url:'hiker://empty',col_type:'text_center_1'});setResult(d);}
function safe(fn,t){try{fn();}catch(x){fail(x,t);}}
E.home=function(){safe(function(){setPageTitle('Hanime1 · Test');var d=[],page=Number(MY_PAGE||1);if(page===1){d.push({title:'搜索视频 / 作者',url:route('hanimeSearch',{}),col_type:'input',extra:{titleVisible:false,lineVisible:false}});nav(d,'探索','explore');nav(d,'片库','library');nav(d,'缓存','cache');nav(d,'设置','settings');d.push({col_type:'line_blank'});}var tab=getMyVar('hanime2_tab','explore');if(tab==='explore')E.renderExplore(d);else if(tab==='library')E.renderLibrary(d);else if(tab==='cache')E.renderCache(d);else E.renderSettings(d);setResult(d);},'Hanime1');};
E.renderExplore=function(d){var mode=getMyVar('hanime2_content','video');d.push({title:(mode==='video'?'● ':'')+'视频',url:$('#noLoading#').lazyRule(function(){putMyVar('hanime2_content','video');refreshPage(false);return 'hiker://empty';}),col_type:'scroll_button'});d.push({title:(mode==='comic'?'● ':'')+'漫画',url:$('#noLoading#').lazyRule(function(){putMyVar('hanime2_content','comic');refreshPage(false);return 'hiker://empty';}),col_type:'scroll_button'});d.push({title:'预告',url:route('hanimePreviews',{}),col_type:'scroll_button'});if(mode==='comic'){var ch=P.comicHome();d.push(section('热门漫画'));ch.hot.slice(0,12).forEach(function(x){d.push(comicItem(x));});d.push(section('最新漫画'));ch.latest.forEach(function(x){d.push(comicItem(x));});return;}var h=P.home();if(h.featured&&h.featured.id)d.push({title:h.featured.title,desc:h.featured.meta||'推荐',pic_url:h.featured.img,url:route('hanimeDetail',{id:h.featured.id}),col_type:'movie_1_vertical_pic_blur',extra:{gradient:true,lineVisible:false}});h.sections.forEach(function(s){d.push(section(s.title||'推荐'));s.items.slice(0,12).forEach(function(x){d.push(videoItem(x,'movie_3'));});});};
function filter(d,label,opts,key,cur){d.push(section(label));opts.forEach(function(o){d.push({title:(String(o[1])===String(cur)?'● ':'')+o[0],url:$('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);refreshPage(false);return 'hiker://empty';},key,o[1]),col_type:'scroll_button'});});}
E.searchPage=function(){safe(function(){setPageTitle('搜索');var d=[],q=param('q',getMyVar('hanime2_search_q','')),page=Number(param('page',String(MY_PAGE||1))||1),genre=getMyVar('hanime2_search_genre',''),sort=getMyVar('hanime2_search_sort',''),date=getMyVar('hanime2_search_date',''),duration=getMyVar('hanime2_search_duration',''),type=getMyVar('hanime2_search_type','');d.push({title:'关键词：'+(q||'未输入'),url:input(q,'输入搜索关键词',"putMyVar('hanime2_search_q',input);refreshPage(false);return 'hiker://empty';"),col_type:'text_1'});filter(d,'类型',P.filters.types,'hanime2_search_type',type);filter(d,'分类',P.filters.genres,'hanime2_search_genre',genre);filter(d,'排序',P.filters.sorts,'hanime2_search_sort',sort);filter(d,'日期',P.filters.dates,'hanime2_search_date',date);filter(d,'时长',P.filters.durations,'hanime2_search_duration',duration);if(!q&&type!=='artist'){d.push(section('搜索提示','输入关键词后开始搜索。'));setResult(d);return;}var r=P.search({query:q,genre:genre,sort:sort,date:date,duration:duration,type:type,page:page});if(type==='artist'&&r.artists.length)r.artists.forEach(function(a){d.push({title:a.title,desc:a.meta||'作者',pic_url:a.img,url:$('#noLoading#').lazyRule(function(x){putMyVar('hanime2_search_q',x);putMyVar('hanime2_search_type','');refreshPage(false);return 'hiker://empty';},a.query),col_type:'avatar'});});else r.items.forEach(function(x){d.push(videoItem(x));});if(page<r.totalPages)d.push({title:'下一页 · '+(page+1)+' / '+r.totalPages,url:route('hanimeSearch',{page:page+1,q:q}),col_type:'text_center_1'});setResult(d);},'搜索失败');};
E.shellSearch=function(){var q='';try{q=getParam('kw')||(typeof KEY!=='undefined'?KEY:'')||'';}catch(x){}putMyVar('hanime2_search_q',String(q||''));E.searchPage();};
E.detail=function(){safe(function(){var id=param('id','');if(!id)throw new Error('缺少视频 ID');var v=P.video(id),d=[];setPageTitle(v.title);d.push({title:v.title,desc:[v.artist,v.genre,v.views,v.upload,v.duration].filter(Boolean).join('\n'),pic_url:v.cover,url:$('#noLoading#').lazyRule(function(x){return $.require('hanime').play(x);},id),col_type:'movie_1_vertical_pic_blur',extra:{gradient:true,lineVisible:false}});d.push(button('播放',$('#noLoading#').lazyRule(function(x){return $.require('hanime').play(x);},id)));d.push(button('稍后看',$('#noLoading#').lazyRule(function(x){try{$.require('hanime').provider().saveToPlaylist(x,'save',true);return 'toast://已加入稍后看';}catch(e){return 'toast://'+String(e.message||e);}},id)));d.push(button('收藏',$('#noLoading#').lazyRule(function(x){try{$.require('hanime').provider().setFavorite(x,true);return 'toast://已收藏';}catch(e){return 'toast://'+String(e.message||e);}},id)));d.push(button('加入片单',route('hanimePlaylistPicker',{id:id})));if(v.artistId)d.push(button('订阅作者',$('#noLoading#').lazyRule(function(x){try{var p=$.require('hanime').provider(),v=p.video(x);p.setSubscription(v,true);return 'toast://已订阅';}catch(e){return 'toast://'+String(e.message||e);}},id)));d.push(button('评论',route('hanimeComments',{id:id,title:v.title})));if(v.download)d.push(button('下载原片','download://'+v.download));if(v.caption)d.push(section('简介',v.caption));if(v.tags.length){d.push(section('标签'));v.tags.forEach(function(t){d.push({title:t.name,url:$('#noLoading#').lazyRule(function(q){putMyVar('hanime2_search_q',q);return 'hiker://page/hanimeSearch?rule=&simple=true';},t.name),col_type:'scroll_button'});});}if(v.related.length){d.push(section('相关推荐'));v.related.forEach(function(x){d.push(videoItem(x,'movie_3'));});}setResult(d);},'详情加载失败');};
E.play=function(id){try{return P.playModel(P.video(id));}catch(x){var m=String(x.message||x);if(m.indexOf('NEED_VERIFY|')===0)return route('hanimeVerify',{url:m.split('|')[1]||C.resolveHost(false)});return 'toast://播放解析失败：'+m;}};
E.previews=function(){safe(function(){setPageTitle('预告');var d=[],m=param('month','');if(!m){var n=new Date(),mo=String(n.getMonth()+1);if(mo.length<2)mo='0'+mo;m=n.getFullYear()+'-'+mo;}d.push({title:'月份：'+m,url:input(m,'YYYY-MM',"return '"+route('hanimePreviews',{})+"&month='+encodeURIComponent(input);"),col_type:'text_1'});P.previews(m).forEach(function(x){d.push({title:x.title,desc:[x.brand,x.desc].filter(Boolean).join('\n'),pic_url:x.img,url:'hiker://empty',col_type:'movie_2'});});setResult(d);},'预告加载失败');};
E.comicDetail=function(){safe(function(){var id=param('id',''),c=P.comicDetail(id),d=[];setPageTitle(c.title);d.push({title:c.title,desc:(c.desc||'')+'\n共 '+c.count+' 页',pic_url:c.cover,url:'pics://'+c.images.join('&&'),col_type:'movie_1_vertical_pic_blur'});d.push({title:'开始阅读',url:'pics://'+c.images.join('&&'),col_type:'text_center_1'});if(c.tags.length){d.push(section('作品信息'));c.tags.forEach(function(t){d.push({title:t.name,url:route('hanimeComicBrowse',{path:t.href}),col_type:'scroll_button'});});}setResult(d);},'漫画详情失败');};
E.comicBrowse=function(){safe(function(){var path=param('path','/comics'),page=Number(param('page',String(MY_PAGE||1))||1),r=P.comicBrowse(path,page),d=[];setPageTitle('漫画列表');r.items.forEach(function(x){d.push(comicItem(x));});if(page<r.totalPages)d.push({title:'下一页',url:route('hanimeComicBrowse',{path:path,page:page+1}),col_type:'text_center_1'});setResult(d);},'漫画列表失败');};
E._route=route;E._param=param;E._section=section;E._button=button;E._input=input;E._videoItem=videoItem;E._safe=safe;
})(HanimePages,HanimeCore,HanimeProvider);


/* module: apps/video/hanime1/releases/2.0.0-test.1/pages_library.js */
/* Hanime1 2.0.0-test.1 UI: Library/Playlist/Cache/Settings */
(function(E,C,P){
var route=E._route,param=E._param,section=E._section,button=E._button,input=E._input,item=E._videoItem,safe=E._safe;
E.renderLibrary=function(d){var active=C.activeAccount();if(!active){d.push(section('片库','登录并同步账号后，可读取官网稍后看、收藏、片单、订阅与历史。'));d.push(button('登录账号',route('hanimeLogin',{}),'text_center_1'));return;}var lib=P.library(),tabs=[['稍后看','watchLater'],['收藏','favorites'],['片单','playlists'],['订阅','subscriptions'],['历史','history']],cur=getMyVar('hanime2_libtab','watchLater');tabs.forEach(function(x){d.push({title:(cur===x[1]?'● ':'')+x[0],url:$('#noLoading#').lazyRule(function(v){putMyVar('hanime2_libtab',v);refreshPage(false);return 'hiker://empty';},x[1]),col_type:'scroll_button'});});if(cur==='playlists'){lib.playlists.forEach(function(p){d.push({title:p.title,desc:p.count||'',pic_url:p.img,url:route('hanimePlaylist',{id:p.id}),col_type:'movie_1_left_pic'});});return;}var list=lib[cur]||[];list.forEach(function(x){d.push(item(x));});if(!list.length)d.push(section('暂无内容','当前账号此栏目为空。'));};
E.playlistPage=function(){safe(function(){var id=param('id',''),p=P.playlist(id,'latest'),d=[];setPageTitle(p.title);d.push(section(p.title,p.desc||''));d.push(button('修改名称',input(p.title,'片单名称',"try{var m=$.require('hanime'),p=m.provider().playlist('"+id+"','latest');m.provider().updatePlaylist('"+id+"',input,p.desc||'',false);refreshPage(false);return 'toast://已修改';}catch(e){return 'toast://'+String(e.message||e);}")));d.push(button('删除片单','confirm://确认删除该片单？.js:'+$.toString(function(id){try{$.require('hanime').provider().updatePlaylist(id,'','',true);back(true);return 'toast://已删除';}catch(e){return 'toast://'+String(e.message||e);}},id)));p.items.forEach(function(x){d.push(item(x));});setResult(d);},'片单加载失败');};
E.playlistPicker=function(){safe(function(){var vid=param('id',''),lib=P.library(),d=[];setPageTitle('加入片单');d.push({title:'稍后看',url:$('#noLoading#').lazyRule(function(x){try{$.require('hanime').provider().saveToPlaylist(x,'save',true);back(false);return 'toast://已加入稍后看';}catch(e){return 'toast://'+String(e.message||e);}},vid),col_type:'text_1'});lib.playlists.forEach(function(pl){d.push({title:pl.title,desc:pl.count||'',url:$('#noLoading#').lazyRule(function(x,l){try{$.require('hanime').provider().saveToPlaylist(x,l,true);back(false);return 'toast://已加入片单';}catch(e){return 'toast://'+String(e.message||e);}},vid,pl.id),col_type:'text_1'});});var next=input('','片单说明（可留空)',"try{var n=getMyVar('hanime2_new_playlist_name','');if(!n)return 'toast://名称不能为空';$.require('hanime').provider().createPlaylist('"+vid+"',n,input);clearMyVar('hanime2_new_playlist_name');back(false);return 'toast://已创建';}catch(e){return 'toast://'+String(e.message||e);}");d.push({title:'新建片单',url:input('','新片单名称',"if(!input)return 'toast://名称不能为空';putMyVar('hanime2_new_playlist_name',input);return "+JSON.stringify(next)+";"),col_type:'text_1'});setResult(d);},'片单加载失败');};
E.renderCache=function(d){d.push(section('缓存','实际视频文件由海阔播放器与下载中心管理。'));d.push(button('打开下载中心','hiker://download','text_center_1'));d.push(button('观看历史','hiker://history?rule=Hanime1','text_center_1'));};
E.renderSettings=function(d){var st=C.state(),acc=C.activeAccount();d.push(section('账号',acc?(acc.name+(acc.email?' · '+acc.email:'')):'未使用已保存账号'));d.push(button(acc?'账号中心':'登录账号',route('hanimeAccount',{})));d.push(button('网页登录',route('hanimeLogin',{})));d.push(button('浏览器验证',route('hanimeVerify',{url:st.base})));d.push(section('网络','当前线路：'+st.base));d.push(button('重新检测线路',$('#noLoading#').lazyRule(function(){clearItem('hanime2_active_host');clearItem('hanime2_host_ts');try{var h=$.require('hanime').core().resolveHost(true);refreshPage(false);return 'toast://当前线路 '+h;}catch(e){return 'toast://'+String(e.message||e);}})));d.push(button('使用浏览器会话',$('#noLoading#').lazyRule(function(){$.require('hanime').core().useBrowserSession();refreshPage(false);return 'toast://已切换浏览器会话';})));d.push(section('测试版本','2.0.0-test.1 · Remote Test'));d.push(button('检查远程更新',$('#noLoading#').lazyRule(function(){try{var r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});return 'toast://'+(r.hasUpdate?'发现新测试版 '+r.latest.version:'当前已是最新测试版');}catch(e){return 'toast://'+String(e.message||e);}})));d.push(button('更新测试版',$('#noLoading#').lazyRule(function(){try{var r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok&&r.changed){refreshPage(false);return 'toast://已更新到 '+r.current.version;}return 'toast://'+(r.error||'暂无更新');}catch(e){return 'toast://'+String(e.message||e);}})));d.push(button('回退上一测试版',$('#noLoading#').lazyRule(function(){try{var r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://已回退 '+r.current.version;}return 'toast://'+r.error;}catch(e){return 'toast://'+String(e.message||e);}})));};
})(HanimePages,HanimeCore,HanimeProvider);


/* module: apps/video/hanime1/releases/2.0.0-test.1/pages_account.js */
/* Hanime1 2.0.0-test.1 UI: Auth/Account/Comments */
(function(E,C,P){
var route=E._route,param=E._param,section=E._section,button=E._button,input=E._input,safe=E._safe;
E.loginPage=function(){safe(function(){var base=C.resolveHost(false),d=[];setPageTitle('登录 Hanime1');d.push(section('网页登录','在下方官方页面完成登录；成功后点击“同步当前登录”。'));d.push(button('同步当前登录',$('#noLoading#').lazyRule(function(){try{var a=$.require('hanime').provider().syncBrowserAccount();back(true);return 'toast://已同步 '+a.name;}catch(e){return 'toast://'+String(e.message||e);}}),'text_center_1'));d.push({title:'',url:base+'/login',col_type:'x5_webview_single',desc:'list&&screen-150',extra:{ua:C.ua,canBack:true,showProgress:true}});setResult(d);},'登录页失败');};
E.verifyPage=function(){safe(function(){var url=param('url',C.resolveHost(false)),d=[];setPageTitle('浏览器验证');d.push(section('站点验证','测试版会先自动尝试 WebView 校验；若仍进入此页，请在下方完成站点要求的验证。'));d.push(button('检测验证状态',$('#noLoading#').lazyRule(function(u){try{var c=$.require('hanime').core(),r=c.get(u,{base:c.origin(u),verify:false});if(!c.challenge(r)){back(true);return 'toast://验证已通过';}return 'toast://仍需完成验证';}catch(e){return 'toast://'+String(e.message||e);}},url),'text_center_1'));d.push({title:'',url:url,col_type:'x5_webview_single',desc:'list&&screen-150',extra:{ua:C.ua,canBack:true,showProgress:true}});setResult(d);},'验证页失败');};
E.accountPage=function(){safe(function(){setPageTitle('账号中心');var d=[],active=C.activeAccount(),accounts=C.accounts();if(!active){d.push(section('未登录','先网页登录并同步 Cookie。'));d.push(button('登录',route('hanimeLogin',{}),'text_center_1'));}else{var p=P.profile();d.push({title:p.name,desc:[p.email,p.joined,'ID '+p.id].filter(Boolean).join('\n'),pic_url:p.avatar,url:'hiker://empty',col_type:'avatar',extra:{lineVisible:false}});d.push(button('修改昵称',input(p.name,'新昵称',"try{var p=$.require('hanime').provider(),x=p.profile();p.updateProfile(input,x.email||'');refreshPage(false);return 'toast://资料已更新';}catch(e){return 'toast://'+String(e.message||e);}")));d.push(button('修改邮箱',input(p.email||'','新邮箱',"try{var p=$.require('hanime').provider(),x=p.profile();p.updateProfile(x.name||'',input);refreshPage(false);return 'toast://邮箱已更新';}catch(e){return 'toast://'+String(e.message||e);}")));d.push(button('修改密码',route('hanimePassword',{})));d.push(button('官网账号页面','x5://'+p.base+'/user/'+p.id+'/edit'));d.push(button('退出当前账号',$('#noLoading#').lazyRule(function(id){$.require('hanime').core().removeAccount(id);refreshPage(false);return 'toast://已退出当前账号';},active.id)));}d.push(section('已保存账号','多账号 Cookie 相互隔离；Cloudflare 验证 Cookie 单独复用。'));accounts.forEach(function(a){d.push({title:(active&&String(active.id)===String(a.id)?'● ':'')+a.name,desc:a.email||('ID '+a.id),pic_url:a.avatar||'',url:$('#noLoading#').lazyRule(function(id){$.require('hanime').core().activateAccount(id);refreshPage(false);return 'toast://已切换账号';},a.id),col_type:'avatar'});d.push({title:'移除 '+a.name,url:'confirm://确认移除此账号？.js:'+$.toString(function(id){$.require('hanime').core().removeAccount(id);refreshPage(false);return 'toast://已移除';},a.id),col_type:'text_1'});});d.push(button('添加其他账号',route('hanimeLogin',{}),'text_center_1'));setResult(d);},'账号中心失败');};
E.passwordPage=function(){safe(function(){setPageTitle('修改密码');var d=[],o=getMyVar('hanime2_pwd_old',''),n=getMyVar('hanime2_pwd_new',''),c=getMyVar('hanime2_pwd_confirm','');d.push(section('修改账号密码','密码只暂存在当前页面变量，提交后立即清除。'));d.push({title:'旧密码：'+(o?'已填写':'未填写'),url:input('','输入旧密码',"putMyVar('hanime2_pwd_old',input);refreshPage(false);return 'hiker://empty';"),col_type:'text_1'});d.push({title:'新密码：'+(n?'已填写':'未填写'),url:input('','输入新密码',"putMyVar('hanime2_pwd_new',input);refreshPage(false);return 'hiker://empty';"),col_type:'text_1'});d.push({title:'确认密码：'+(c?'已填写':'未填写'),url:input('','再次输入新密码',"putMyVar('hanime2_pwd_confirm',input);refreshPage(false);return 'hiker://empty';"),col_type:'text_1'});d.push({title:'提交修改',url:$('#noLoading#').lazyRule(function(){var o=getMyVar('hanime2_pwd_old',''),n=getMyVar('hanime2_pwd_new',''),c=getMyVar('hanime2_pwd_confirm','');if(!o||!n||!c)return 'toast://请完整填写三个密码项';if(n!==c)return 'toast://两次新密码不一致';try{$.require('hanime').provider().updatePassword(o,n,c);clearMyVar('hanime2_pwd_old');clearMyVar('hanime2_pwd_new');clearMyVar('hanime2_pwd_confirm');back(false);return 'toast://密码已修改';}catch(e){return 'toast://'+String(e.message||e);}}),col_type:'text_center_1'});setResult(d);},'修改密码失败');};
E.commentsPage=function(){safe(function(){var id=param('id',''),title=param('title','评论'),d=[],r=P.comments(id);setPageTitle(title+' · 评论');d.push({title:'发表评论',url:input('','输入评论内容',"if(!input)return 'toast://评论不能为空';try{$.require('hanime').provider().postComment('"+id+"',input);refreshPage(false);return 'toast://评论已发布';}catch(e){return 'toast://'+String(e.message||e);}"),col_type:'text_center_1'});r.items.forEach(function(c){d.push({title:c.user,desc:[c.content,c.time].filter(Boolean).join('\n'),pic_url:c.avatar||'',url:c.id?route('hanimeReplies',{id:c.id,user:c.user}):'hiker://empty',col_type:'avatar'});});if(!r.items.length)d.push(section('暂无评论'));setResult(d);},'评论加载失败');};
E.repliesPage=function(){safe(function(){var id=param('id',''),user=param('user','回复'),d=[],list=P.replies(id);setPageTitle(user+' · 回复');d.push({title:'回复此评论',url:input('','输入回复内容',"if(!input)return 'toast://回复不能为空';try{$.require('hanime').provider().replyComment('"+id+"',input);refreshPage(false);return 'toast://回复已发布';}catch(e){return 'toast://'+String(e.message||e);}"),col_type:'text_center_1'});list.forEach(function(x){d.push({title:x.user,desc:[x.content,x.time].filter(Boolean).join('\n'),url:'hiker://empty',col_type:'text_1'});});setResult(d);},'回复加载失败');};
E.provider=function(){return P;};E.core=function(){return C;};
})(HanimePages,HanimeCore,HanimeProvider);


/* module: apps/video/hanime1/releases/2.0.0-test.6/patch_ui.js */
/* Hanime1 2.0.0-test.6 - simplified Hiker-native UI */
(function(C,P,E){
var BUILD='2.0.0-test.6';
function dec(v){v=String(v==null?'':v);for(var i=0;i<2;i++){try{var n=decodeURIComponent(v);if(n===v)break;v=n;}catch(e){break;}}return v;}
function pv(k,d){try{var x=getParam(k);if(x!==undefined&&x!==null&&String(x)!=='')return dec(x);}catch(e){}try{if(MY_PARAMS&&MY_PARAMS[k]!==undefined)return dec(MY_PARAMS[k]);}catch(y){}return d||'';}
function route(p,o){var q=[];Object.keys(o||{}).forEach(function(k){if(o[k]!==undefined&&o[k]!==null&&String(o[k])!=='')q.push(encodeURIComponent(k)+'='+encodeURIComponent(String(o[k])));});return 'hiker://page/'+p+'?rule=&simple=true'+(q.length?'&'+q.join('&'):'');}
function sec(t,d){return {title:t,desc:d||'',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}
function btn(t,u,c){return {title:t,url:u,col_type:c||'text_3',extra:{lineVisible:false}};}
function vin(x,c){return {title:x.title||'未命名',desc:[x.duration,x.views,x.rating,x.artist,x.upload].filter(Boolean).join(' · '),pic_url:x.img||x.cover||'',url:route('hanimeDetail',{id:x.id,title:x.title}),col_type:c||'movie_3',extra:{lineVisible:false}};}
function input(v,h,js){return 'input://'+JSON.stringify({value:v||'',hint:h||'',js:js});}
E.renderExplore=function(d){var mode=getMyVar('hanime2_content','video');d.push({title:(mode==='video'?'● ':'')+'视频',url:$('#noLoading#').lazyRule(function(){putMyVar('hanime2_content','video');refreshPage(false);return 'hiker://empty';}),col_type:'scroll_button'});d.push({title:(mode==='comic'?'● ':'')+'漫画',url:$('#noLoading#').lazyRule(function(){putMyVar('hanime2_content','comic');refreshPage(false);return 'hiker://empty';}),col_type:'scroll_button'});d.push({title:'预告',url:route('hanimePreviews',{}),col_type:'scroll_button'});if(mode==='comic'){var ch=P.comicHome();if(ch.hot.length){d.push(sec('热门漫画'));ch.hot.slice(0,12).forEach(function(x){d.push({title:x.title,pic_url:x.img,url:route('hanimeComicDetail',{id:x.id,title:x.title}),col_type:'movie_3'});});}if(ch.latest.length){d.push(sec('最新漫画'));ch.latest.slice(0,30).forEach(function(x){d.push({title:x.title,pic_url:x.img,url:route('hanimeComicDetail',{id:x.id,title:x.title}),col_type:'movie_3'});});}if(!ch.hot.length&&!ch.latest.length)d.push(sec('漫画站已访问，但暂未解析到列表'));return;}var h=P.home();if(h.featured&&h.featured.id)d.push({title:h.featured.title,desc:h.featured.meta||'推荐',pic_url:h.featured.img,url:route('hanimeDetail',{id:h.featured.id,title:h.featured.title}),col_type:'movie_1_vertical_pic_blur',extra:{gradient:true,lineVisible:false}});h.sections.forEach(function(s){d.push(sec(s.title,s.items.length+' 部'));s.items.slice(0,12).forEach(function(x){d.push(vin(x,'movie_3'));});});};
E.detail=function(){try{var id=pv('id','');if(!id)throw new Error('缺少视频 ID');var v=P.video(id),d=[],top=(v.sources&&v.sources.length)?String(v.sources[0].quality||'最高'):'待解析';setPageTitle(v.title);d.push({title:v.title,desc:[v.artist,v.views?('观看 '+v.views):'',v.upload,v.duration].filter(Boolean).join('\n'),pic_url:v.cover||'',url:$('#noLoading#').lazyRule(function(x){return $.require('hanime').play(x);},id),col_type:'movie_1_vertical_pic_blur',extra:{gradient:true,lineVisible:false}});d.push(btn('播放 · '+top,$('#noLoading#').lazyRule(function(x){return $.require('hanime').play(x);},id)));d.push(btn('稍后看',$('#noLoading#').lazyRule(function(x){try{$.require('hanime').provider().saveToPlaylist(x,'save',true);return 'toast://已加入稍后看';}catch(e){return 'toast://'+String(e.message||e);}},id)));d.push(btn('收藏',$('#noLoading#').lazyRule(function(x){try{$.require('hanime').provider().setFavorite(x,true);return 'toast://已收藏';}catch(e){return 'toast://'+String(e.message||e);}},id)));d.push(btn('加入片单',route('hanimePlaylistPicker',{id:id})));d.push(btn('评论',route('hanimeComments',{id:id,title:v.title})));if(v.download)d.push(btn('下载原片','download://'+v.download));if(v.sources&&v.sources.length)d.push(sec('画质','默认优先最高画质 · '+v.sources.map(function(s){return s.quality||'默认';}).join(' / ')));if(v.caption)d.push(sec('简介',v.caption));if(v.related&&v.related.length){d.push(sec('相关推荐'));v.related.slice(0,12).forEach(function(x){d.push(vin(x,'movie_3'));});}setResult(d);}catch(x){setResult([{title:'详情加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
E.play=function(id){try{return P.playModel(P.video(id));}catch(x){var m=String(x.message||x);if(m.indexOf('NEED_VERIFY|')===0)return route('hanimeVerify',{url:m.split('|')[1]||C.resolveHost(false)});return 'toast://播放解析失败：'+m;}};
E.previews=function(){try{setPageTitle('新番预告');var d=[],m=pv('month','');if(!m){var n=new Date(),mo=String(n.getMonth()+1);if(mo.length<2)mo='0'+mo;m=n.getFullYear()+'-'+mo;}d.push({title:'月份 · '+m,url:input(m,'YYYY-MM',"return '"+route('hanimePreviews',{})+"&month='+encodeURIComponent(input);"),col_type:'text_1'});var a=P.previews(m);for(var i=0;i<a.length;i++)d.push({title:a[i].title,desc:[a[i].brand,a[i].desc].filter(Boolean).join('\n'),pic_url:a[i].img,url:'hiker://empty',col_type:'movie_1_left_pic'});if(!a.length){d.push(sec('本月暂未解析到预告','可切换其它月份。'));d.push(btn('打开官网预告','x5://'+C.resolveHost(false)+'/previews/'+m,'text_center_1'));}setResult(d);}catch(x){setResult([{title:'预告加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
E.comicDetail=function(){try{var id=pv('id',''),c=P.comicDetail(id),d=[];setPageTitle(c.title);var u='pics://'+c.images.join('&&');d.push({title:c.title,desc:(c.desc||'')+'\n共 '+c.count+' 页',pic_url:c.cover,url:u,col_type:'movie_1_vertical_pic_blur'});d.push(btn('开始阅读',u,'text_center_1'));setResult(d);}catch(x){var m=String(x.message||x);if(m.indexOf('NEED_VERIFY|')===0)setResult([sec('漫画站需要验证'),btn('打开漫画站验证',route('hanimeVerify',{url:m.split('|')[1]||C.comicHost}),'text_center_1')]);else setResult([{title:'漫画详情失败',desc:m,url:'hiker://empty',col_type:'text_center_1'}]);}};
E.comicBrowse=function(){try{var path=pv('path','/comics'),page=Number(pv('page',String(MY_PAGE||1))||1),r=P.comicBrowse(path,page),d=[];setPageTitle('漫画列表');r.items.forEach(function(x){d.push({title:x.title,pic_url:x.img,url:route('hanimeComicDetail',{id:x.id,title:x.title}),col_type:'movie_3'});});if(page<r.totalPages)d.push({title:'下一页',url:route('hanimeComicBrowse',{path:path,page:page+1}),col_type:'text_center_1'});setResult(d);}catch(x){setResult([{title:'漫画列表失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
E.commentsPage=function(){try{var id=pv('id',''),t=pv('title','视频'),r=P.comments(id),d=[];setPageTitle('评论');d.push(sec(t,'共 '+r.items.length+' 条'));d.push({title:'发表评论',url:input('','输入评论内容',"if(!input)return 'toast://评论不能为空';try{$.require('hanime').provider().postComment('"+id+"',input);refreshPage(false);return 'toast://评论已发布';}catch(e){return 'toast://'+String(e.message||e);}"),col_type:'text_center_1'});for(var i=0;i<r.items.length;i++){var c=r.items[i],tail=[c.time,c.replyCount?c.replyCount+' 回复':''].filter(Boolean).join(' · ');d.push({title:c.user,desc:c.content+(tail?'\n'+tail:''),pic_url:c.avatar||'',url:c.id?route('hanimeReplies',{id:c.id,user:c.user}):'hiker://empty',col_type:'avatar',extra:{lineVisible:false}});}if(!r.items.length)d.push(sec('暂无评论'));setResult(d);}catch(x){setResult([{title:'评论加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
E.repliesPage=function(){try{var id=pv('id',''),u=pv('user','回复'),a=P.replies(id),d=[];setPageTitle('回复 · '+u);d.push({title:'回复此评论',url:input('','输入回复内容',"if(!input)return 'toast://回复不能为空';try{$.require('hanime').provider().replyComment('"+id+"',input);refreshPage(false);return 'toast://回复已发布';}catch(e){return 'toast://'+String(e.message||e);}"),col_type:'text_center_1'});for(var i=0;i<a.length;i++)d.push({title:a[i].user,desc:a[i].content+(a[i].time?'\n'+a[i].time:''),url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}});if(!a.length)d.push(sec('暂无回复'));setResult(d);}catch(x){setResult([{title:'回复加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
E.renderLibrary=function(d){var p=null;try{p=P.profile();}catch(e){}if(!p){d.push(sec('片库','只需在官网 WebView 登录一次；之后直接用同一浏览器 Cookie 请求网页。'));d.push(btn('网页登录',route('hanimeLogin',{}),'text_center_1'));return;}d.push(sec('片库 · '+p.name,p.email||('账号 ID '+p.id)));var tabs=[['稍后看','watchLater'],['收藏','favorites'],['片单','playlists'],['订阅','subscriptions'],['历史','history']],cur=getMyVar('hanime2_libtab','watchLater');for(var i=0;i<tabs.length;i++)d.push({title:(cur===tabs[i][1]?'● ':'')+tabs[i][0],url:$('#noLoading#').lazyRule(function(v){putMyVar('hanime2_libtab',v);refreshPage(false);return 'hiker://empty';},tabs[i][1]),col_type:'scroll_button'});var r=P.librarySection(cur),list=r.items||[];if(cur==='playlists'){for(var j=0;j<list.length;j++)d.push({title:list[j].title,desc:list[j].count||'',pic_url:list[j].img||'',url:route('hanimePlaylist',{id:list[j].id}),col_type:'movie_1_left_pic'});}else for(var k=0;k<list.length;k++)d.push(vin(list[k],'movie_3'));if(!list.length)d.push(sec('暂无内容','官网当前栏目为空，或登录状态已过期。'));};
E.loginPage=function(){try{C.useBrowserSession();var base=C.resolveHost(false),d=[];setPageTitle('登录 Hanime1');d.push(sec('官网登录','WebView 仅用于登录/Cloudflare。登录完成后，首页、片库、评论等均直接请求官网。'));d.push(btn('检测登录状态',$('#noLoading#').lazyRule(function(){try{var p=$.require('hanime').provider().profile();return 'toast://已登录 '+p.name;}catch(e){return 'toast://未识别账号：'+String(e.message||e);}}),'text_center_1'));d.push(btn('保存为多账号',$('#noLoading#').lazyRule(function(){try{var a=$.require('hanime').provider().syncBrowserAccount();return 'toast://已保存 '+a.name;}catch(e){return 'toast://'+String(e.message||e);}}),'text_center_1'));d.push({title:'',url:base+'/login',col_type:'x5_webview_single',desc:'list&&screen-180',extra:{ua:C.ua,canBack:true,showProgress:true}});setResult(d);}catch(x){setResult([{title:'登录页失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
E.renderSettings=function(d){var base=C.resolveHost(false);d.push(sec('会话架构','WebView 只负责过验证/登录；通过后所有业务直接 fetch 官网 HTML/API。'));d.push(sec('视频站',base));d.push(btn('检查视频站会话',$('#noLoading#').lazyRule(function(u){try{var r=$.require('hanime').core().ensureSession(u);return 'toast://'+(r.ok?'视频站可直连':'仍需验证');}catch(e){return 'toast://'+String(e.message||e);}},base+'/')));d.push(btn('视频站浏览器验证',route('hanimeVerify',{url:base})));d.push(sec('漫画站',C.comicHost));d.push(btn('检查漫画站会话',$('#noLoading#').lazyRule(function(u){try{var r=$.require('hanime').core().ensureSession(u);return 'toast://'+(r.ok?'漫画站可直连':'仍需验证');}catch(e){return 'toast://'+String(e.message||e);}},C.comicHost+'/comics')));d.push(btn('漫画站浏览器验证',route('hanimeVerify',{url:C.comicHost+'/comics'})));d.push(btn('账号中心',route('hanimeAccount',{})));d.push(btn('网页登录',route('hanimeLogin',{})));d.push(sec('测试版本','2.0.0-test.6 · Build 20006'));d.push(btn('检查远程更新',$('#noLoading#').lazyRule(function(){try{var r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});return 'toast://'+(r.hasUpdate?'发现 '+r.latest.version:'当前已是最新测试版');}catch(e){return 'toast://'+String(e.message||e);}})));};
E.build=BUILD;P.build=BUILD;C.build=BUILD;
})(HanimeCore,HanimeProvider,HanimePages);


/* module: apps/video/hanime1/releases/2.0.0-test.7/patch_provider.js */
/* Hanime1 2.0.0-test.7 - public library + preview month fix */
(function(C,P){
var BUILD='2.0.0-test.7';
var oldPreviews=P.previews;
function previewMonth(v){v=String(v||'').replace(/[^0-9]/g,'');if(v.length>=6)return v.slice(0,6);var n=new Date(),m=String(n.getMonth()+1);if(m.length<2)m='0'+m;return String(n.getFullYear())+m;}
P.previews=function(month){return oldPreviews(previewMonth(month));};
P.previewMonth=previewMonth;
P.publicLibrary=function(opt){opt=opt||{};return P.search({query:'',genre:opt.genre||'',sort:opt.sort||'upload_date',date:opt.date||'',duration:opt.duration||'',type:'',page:Number(opt.page||1)});};
P.librarySorts=[['最新上传','upload_date'],['最新上市','release_date'],['今日排行','today'],['本周排行','week'],['本月排行','month'],['总排行','views']];
P.build=BUILD;C.build=BUILD;
})(HanimeCore,HanimeProvider);


/* module: apps/video/hanime1/releases/2.0.0-test.7/patch_ui.js */
/* Hanime1 2.0.0-test.7 - public library / my / login / previews / comments UI */
(function(C,P,E){
var BUILD='2.0.0-test.7';
function dec(v){v=String(v==null?'':v);for(var i=0;i<2;i++){try{var n=decodeURIComponent(v);if(n===v)break;v=n;}catch(e){break;}}return v;}
function pv(k,d){try{var x=getParam(k);if(x!==undefined&&x!==null&&String(x)!=='')return dec(x);}catch(e){}try{if(MY_PARAMS&&MY_PARAMS[k]!==undefined)return dec(MY_PARAMS[k]);}catch(y){}return d||'';}
function route(p,o){var q=[];Object.keys(o||{}).forEach(function(k){if(o[k]!==undefined&&o[k]!==null&&String(o[k])!=='')q.push(encodeURIComponent(k)+'='+encodeURIComponent(String(o[k])));});return 'hiker://page/'+p+'?rule=&simple=true'+(q.length?'&'+q.join('&'):'');}
function sec(t,d){return {title:t,desc:d||'',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}
function btn(t,u,c){return {title:t,url:u,col_type:c||'text_3',extra:{lineVisible:false}};}
function vin(x,c){return {title:x.title||'未命名',desc:[x.duration,x.views,x.rating,x.artist,x.upload].filter(Boolean).join(' · '),pic_url:x.img||x.cover||'',url:route('hanimeDetail',{id:x.id,title:x.title}),col_type:c||'movie_3',extra:{lineVisible:false}};}
function tab(d,t,id,cur){d.push({title:(cur===id?'● ':'')+t,url:$('#noLoading#').lazyRule(function(v){putMyVar('hanime2_tab',v);refreshPage(false);return 'hiker://empty';},id),col_type:'scroll_button'});}
function choice(d,t,key,val,cur){d.push({title:(String(cur)===String(val)?'● ':'')+t,url:$('#noLoading#').lazyRule(function(k,v){putMyVar(k,v);refreshPage(false);return 'hiker://empty';},key,val),col_type:'scroll_button'});}
function hasLogin(){try{return !!P.profile();}catch(e){return false;}}
E.home=function(){try{setPageTitle('Hanime1 · Test');var d=[],page=Number(MY_PAGE||1),cur=getMyVar('hanime2_tab','explore');if(page===1){d.push({title:'搜索视频 / 作者',url:route('hanimeSearch',{}),col_type:'input',extra:{titleVisible:false,lineVisible:false}});tab(d,'探索','explore',cur);tab(d,'片库','library',cur);tab(d,'我的','my',cur);tab(d,'设置','settings',cur);d.push({col_type:'line_blank'});}if(cur==='explore')E.renderExplore(d);else if(cur==='library')E.renderLibrary(d,page);else if(cur==='my')E.renderMy(d);else E.renderSettings(d);setResult(d);}catch(x){setResult([{title:'Hanime1 加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
E.renderLibrary=function(d,page){page=Number(page||1);var sort=getMyVar('hanime2_lib_sort','upload_date'),genre=getMyVar('hanime2_lib_genre','');if(page===1){d.push(sec('公开片库','无需登录，直接浏览 Hanime1 官网公开影片。个人稍后看/收藏/片单已移动到“我的”。'));for(var i=0;i<P.librarySorts.length;i++)choice(d,P.librarySorts[i][0],'hanime2_lib_sort',P.librarySorts[i][1],sort);d.push({col_type:'line_blank'});var gs=P.filters&&P.filters.genres?P.filters.genres:[];for(var g=0;g<gs.length;g++)choice(d,gs[g][0],'hanime2_lib_genre',gs[g][1],genre);d.push({col_type:'line_blank'});}var r=P.publicLibrary({sort:sort,genre:genre,page:page}),list=r.items||[];for(var k=0;k<list.length;k++)d.push(vin(list[k],'movie_3'));if(!list.length)d.push(sec('暂无结果','当前筛选没有解析到影片。'));};
E.renderMy=function(d){var p=null;try{p=P.profile();}catch(e){}if(!p){d.push(sec('我的','稍后看、收藏、片单、订阅和观看历史属于 Hanime1 账号数据，因此这些栏目本身必须登录；公开浏览请使用“片库”。'));d.push(btn('官网登录',route('hanimeLogin',{}),'text_center_1'));return;}d.push(sec('我的 · '+p.name,p.email||('账号 ID '+p.id)));var tabs=[['稍后看','watchLater'],['收藏','favorites'],['片单','playlists'],['订阅','subscriptions'],['历史','history']],cur=getMyVar('hanime2_libtab','watchLater');for(var i=0;i<tabs.length;i++)choice(d,tabs[i][0],'hanime2_libtab',tabs[i][1],cur);var r=P.librarySection(cur),list=r.items||[];if(cur==='playlists'){for(var j=0;j<list.length;j++)d.push({title:list[j].title,desc:list[j].count||'',pic_url:list[j].img||'',url:route('hanimePlaylist',{id:list[j].id}),col_type:'movie_1_left_pic',extra:{lineVisible:false}});}else for(var k=0;k<list.length;k++)d.push(vin(list[k],'movie_3'));if(!list.length)d.push(sec('暂无内容','官网当前栏目为空，或登录状态已经失效。'));};
E.loginPage=function(){try{C.useBrowserSession();var base=C.resolveHost(false),d=[],cookie='';try{cookie=C.withoutClearance(C.browserCookie(base));}catch(e){}setPageTitle('登录 Hanime1');d.push(sec('官网登录','登录使用独立全屏 X5，避免复杂表单塞在 x5_webview_single 中导致交互异常。登录成功返回本页后，再点“检测登录状态 / 保存账号”。'));d.push(btn('① 打开独立官网登录','x5://'+base+'/login','text_center_1'));d.push(btn('② 检测登录状态',$('#noLoading#').lazyRule(function(){try{$.require('hanime').core().useBrowserSession();var p=$.require('hanime').provider().profile();return 'toast://已登录 '+p.name;}catch(e){return 'toast://未识别账号：'+String(e.message||e);}}),'text_center_1'));d.push(btn('③ 保存为多账号',$('#noLoading#').lazyRule(function(){try{$.require('hanime').core().useBrowserSession();var a=$.require('hanime').provider().syncBrowserAccount();return 'toast://已保存 '+a.name;}catch(e){return 'toast://'+String(e.message||e);}}),'text_center_1'));d.push(sec('Cookie 状态',cookie?'已检测到账号 Cookie，可尝试第②步。':'当前只有匿名/验证 Cookie，尚未识别账号登录。'));d.push(btn('官网注册','x5://'+base+'/register'));setResult(d);}catch(x){setResult([{title:'登录页失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
function fmtMonth(v){v=String(v||'').replace(/[^0-9]/g,'');if(v.length<6){var n=new Date(),m=String(n.getMonth()+1);if(m.length<2)m='0'+m;v=String(n.getFullYear())+m;}return v.slice(0,4)+'-'+v.slice(4,6);}
function shiftMonth(v,step){v=String(v||'').replace(/[^0-9]/g,'');if(v.length<6)return fmtMonth(v);var y=parseInt(v.slice(0,4),10),m=parseInt(v.slice(4,6),10)-1+step,n=new Date(y,m,1),mm=String(n.getMonth()+1);if(mm.length<2)mm='0'+mm;return n.getFullYear()+'-'+mm;}
E.previews=function(){try{setPageTitle('新番预告');var raw=pv('month',''),m=fmtMonth(raw),d=[];d.push(btn('‹ '+shiftMonth(m,-1),route('hanimePreviews',{month:shiftMonth(m,-1)})));d.push(btn('月份 · '+m,'hiker://empty'));var now=new Date(),cm=now.getFullYear()+'-'+String(now.getMonth()+1).replace(/^(\d)$/,'0$1');if(m<cm)d.push(btn(shiftMonth(m,1)+' ›',route('hanimePreviews',{month:shiftMonth(m,1)})));else d.push(btn('当前月','hiker://empty'));var a=P.previews(m);for(var i=0;i<a.length;i++){var it=a[i],u=/^\d+$/.test(String(it.id||''))?route('hanimeDetail',{id:it.id,title:it.title}):'hiker://empty';d.push({title:it.title,desc:[it.brand,it.desc].filter(Boolean).join('\n'),pic_url:it.img,url:u,col_type:'movie_1_left_pic',extra:{lineVisible:false}});}if(!a.length){d.push(sec('本月暂无可解析预告','已使用官网要求的 YYYYMM 请求格式。'));d.push(btn('打开官网预告','x5://'+C.resolveHost(false)+'/previews/'+P.previewMonth(m),'text_center_1'));}setResult(d);}catch(x){setResult([{title:'预告加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
E.commentsPage=function(){try{var id=pv('id',''),t=pv('title','视频'),r=P.comments(id),d=[],logged=hasLogin();setPageTitle('评论');d.push(sec(t,'已加载 '+r.items.length+' 条评论'));d.push(btn(logged?'发表评论':'登录后发表评论',logged?('input://'+JSON.stringify({value:'',hint:'输入评论内容',js:"if(!input)return 'toast://评论不能为空';try{$.require('hanime').provider().postComment('"+id+"',input);refreshPage(false);return 'toast://评论已发布';}catch(e){return 'toast://'+String(e.message||e);}"})):route('hanimeLogin',{}),'text_center_1'));for(var i=0;i<r.items.length;i++){var c=r.items[i],tail=[c.time,c.replyCount?c.replyCount+' 回复':''].filter(Boolean).join(' · ');d.push({title:c.user+(c.replyCount?'  ·  '+c.replyCount+'回复':''),desc:c.content+(tail?'\n'+tail:''),pic_url:c.avatar||'',url:c.id?route('hanimeReplies',{id:c.id,user:c.user}):'hiker://empty',col_type:'movie_1_left_pic',extra:{lineVisible:false}});}if(!r.items.length)d.push(sec('暂无评论'));setResult(d);}catch(x){setResult([{title:'评论加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
E.repliesPage=function(){try{var id=pv('id',''),u=pv('user','回复'),a=P.replies(id),d=[],logged=hasLogin();setPageTitle(u+' · 回复');d.push(btn(logged?'回复此评论':'登录后回复',logged?('input://'+JSON.stringify({value:'',hint:'输入回复内容',js:"if(!input)return 'toast://回复不能为空';try{$.require('hanime').provider().replyComment('"+id+"',input);refreshPage(false);return 'toast://回复已发布';}catch(e){return 'toast://'+String(e.message||e);}"})):route('hanimeLogin',{}),'text_center_1'));for(var i=0;i<a.length;i++)d.push({title:a[i].user,desc:a[i].content+(a[i].time?'\n'+a[i].time:''),url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}});if(!a.length)d.push(sec('暂无回复'));setResult(d);}catch(x){setResult([{title:'回复加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
E.renderSettings=function(d){var base=C.resolveHost(false);d.push(sec('会话','Cloudflare/登录只交给 WebView；验证后业务继续直接请求官网。'));d.push(btn('检查视频站会话',$('#noLoading#').lazyRule(function(u){try{var r=$.require('hanime').core().ensureSession(u);return 'toast://'+(r.ok?'视频站可直连':'仍需验证');}catch(e){return 'toast://'+String(e.message||e);}},base+'/')));d.push(btn('视频站验证',route('hanimeVerify',{url:base})));d.push(btn('官网登录',route('hanimeLogin',{})));d.push(btn('账号中心',route('hanimeAccount',{})));d.push(sec('本地工具'));d.push(btn('下载中心','hiker://download'));d.push(btn('本规则历史','hiker://history'));d.push(sec('测试版本','2.0.0-test.7 · Build 20007'));d.push(btn('检查远程更新',$('#noLoading#').lazyRule(function(){try{var r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});return 'toast://'+(r.hasUpdate?'发现 '+r.latest.version:'当前已是最新测试版');}catch(e){return 'toast://'+String(e.message||e);}})));};
E.build=BUILD;P.build=BUILD;C.build=BUILD;
})(HanimeCore,HanimeProvider,HanimePages);


/* module: apps/video/hanime1/releases/2.0.0-test.8/patch_provider.js */
/* Hanime1 2.0.0-test.8 - exact official filters / cover repair / preview fallback */
(function(C,P,W){
var BUILD='2.0.0-test.8';
function dh(s){return W&&W.dh?W.dh(s):String(s==null?'':s).replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'");}
function strip(s){return W&&W.strip?W.strip(s):C.clean(s);}
function attr(tag,n){return W&&W.attr?W.attr(tag,n):((String(tag||'').match(new RegExp('\\b'+n+'\\s*=\\s*(["\\\'])([\\s\\S]*?)\\1','i'))||[])[2]||'');}
function abs(base,u){return C.abs(base,dh(u));}
function goodImg(u){u=String(u||'').trim();return !!u&&!/^(?:data:|about:blank)/i.test(u)&&!/placeholder|loading|spinner|home_poster_background|transparent|blank\.(?:gif|png)/i.test(u);}
function srcset(v){v=dh(v);if(!v)return '';var first=v.split(',')[0].trim();return first.replace(/\s+\d+(?:\.\d+)?[wx]$/i,'').trim();}
function tagImg(t){var names=['src','data-src','data-srcset','srcset'];for(var i=0;i<names.length;i++){var u=attr(t,names[i]);if(names[i].indexOf('srcset')>=0)u=srcset(u);if(goodImg(u))return u;}return '';}
function bestImage(f){f=String(f||'');var ts=f.match(/<img\b[^>]*>/gi)||[],i;for(i=0;i<ts.length;i++)if(/\bmain-thumb\b/i.test(attr(ts[i],'class'))){var m=tagImg(ts[i]);if(m)return m;}for(i=0;i<ts.length;i++){var u=tagImg(ts[i]);if(u)return u;}return '';}
function idFrom(u){var m=String(u||'').match(/[?&]v=(\d+)/i);return m?m[1]:'';}
function textClass(f,cls){if(W&&W.textClass)return W.textClass(f,cls);var m=String(f||'').match(new RegExp('<[^>]*class\\s*=\\s*(["\\\'])[^"\\\']*'+cls+'[^"\\\']*\\1[^>]*>([\\s\\S]*?)<\\/[^>]+>','i'));return m?strip(m[2]):'';}
function card(f,base){f=String(f||'');var hm=f.match(/href\s*=\s*(["'])([^"']*watch\?[^"']*\bv=\d+[^"']*)\1/i),href=hm?dh(hm[2]):'',id=idFrom(href);if(!id)return null;var title=textClass(f,'home-rows-videos-title')||textClass(f,'title')||textClass(f,'video-title'),im=bestImage(f),dur=textClass(f,'duration')||textClass(f,'card-mobile-duration'),artist=textClass(f,'subtitle')||textClass(f,'meta-author'),meta=textClass(f,'meta-stats')||textClass(f,'card-mobile-meta'),views='',rating='';var stats=[],re=/<[^>]+class\s*=\s*(["'])[^"']*stat-item[^"']*\1[^>]*>([\s\S]*?)<\/[^>]+>/gi,m;while((m=re.exec(f))!==null){var s=strip(m[2]);if(s)stats.push(s);if(m.index===re.lastIndex)re.lastIndex++;}if(stats.length){rating=stats[0]||'';views=stats[1]||stats[0]||'';}if(!title){var it=(f.match(/<img\b[^>]*>/i)||[])[0]||'';title=attr(it,'alt');}return {id:id,title:title||('影片 '+id),url:abs(base,href),img:abs(base,im),duration:dur,rating:rating,views:views,artist:artist,upload:meta};}
function cards(h,base){h=String(h||'');var out=[],pos=[],re=/<div\b[^>]*class\s*=\s*(["'])[^"']*(?:horizontal-card|video-item-container|user-tab-item-wrapper)[^"']*\1[^>]*>/gi,m;while((m=re.exec(h))!==null){pos.push(m.index);if(m.index===re.lastIndex)re.lastIndex++;}if(!pos.length){var rr=/href\s*=\s*(["'])[^"']*watch\?[^"']*\bv=\d+[^"']*\1/gi,mm;while((mm=rr.exec(h))!==null){pos.push(Math.max(0,mm.index-2500));if(mm.index===rr.lastIndex)rr.lastIndex++;}}var seen={};for(var i=0;i<pos.length;i++){var c=card(h.slice(pos[i],i+1<pos.length?pos[i+1]:Math.min(h.length,pos[i]+18000)),base);if(c&&!seen[c.id]){seen[c.id]=1;out.push(c);}}return out;}
var GENRES=[['全部',''],['里番','裏番'],['泡面番','泡麵番'],['Motion Anime','Motion Anime'],['3D动画','3DCG'],['2.5D','2.5D'],['2D动画','2D動畫'],['AI生成','AI生成'],['MMD','MMD'],['Cosplay','Cosplay']];
var SORTS=[['默认',''],['最新上市','最新上市'],['最新上传','最新上傳'],['本日排行','本日排行'],['本周排行','本週排行'],['本月排行','本月排行'],['观看次数','觀看次數'],['点赞比例','讚好比例'],['他们在看','他們在看'],['时长最长','時長最長']];
var DATES=[['全部',''],['过去24小时','過去 24 小時'],['过去2天','過去 2 天'],['过去1周','過去 1 週'],['过去1个月','過去 1 個月'],['过去3个月','過去 3 個月'],['过去1年','過去 1 年']];
var DURATIONS=[['全部',''],['1分钟以上','1 分鐘 +'],['5分钟以上','5 分鐘 +'],['10分钟以上','10 分鐘 +'],['20分钟以上','20 分鐘 +'],['30分钟以上','30 分鐘 +'],['60分钟以上','60 分鐘 +'],['0~10分钟','0 - 10 分鐘'],['0~20分钟','0 - 20 分鐘']];
var TAGS={
 '影片属性':['無碼','AI解碼','中文字幕','中文配音','同人作品','斷面圖','ASMR','1080p','60FPS'],
 '人物关系':['近親','姐','妹','母','女兒','師生','情侶','青梅竹馬','同事'],
 '角色设定':['JK','處女','御姐','熟女','人妻','女教師','男教師','女醫生','女病人','護士','OL','女警','大小姐','偶像','女僕','巫女','魔女','修女','風俗娘','公主','女忍者','女戰士','女騎士','魔法少女','異種族','天使','妖精','魔物娘','魅魔','吸血鬼','女鬼','獸娘','福瑞','乳牛','機械娘','碧池','痴女','雌小鬼','不良少女','傲嬌','病嬌','無口','無表情','眼神死','正太','偽娘','扶他'],
 '外貌身材':['短髮','馬尾','雙馬尾','丸子頭','巨乳','乳環','舌環','貧乳','黑皮膚','曬痕','眼鏡娘','獸耳','尖耳朵','異色瞳','美人痣','肌肉女','白虎','陰毛','腋毛','大屌','黑屌','著衣','水手服','體操服','泳裝','比基尼','死庫水','和服','兔女郎','圍裙','啦啦隊','絲襪','吊襪帶','熱褲','迷你裙','性感內衣','緊身衣','丁字褲','高跟鞋','睡衣','婚紗','旗袍','古裝','哥德','口罩','刺青','淫紋','身體寫字'],
 '情境场所':['校園','教室','圖書館','保健室','體育倉庫','游泳池','愛情賓館','醫院','辦公室','浴室','窗邊','公共廁所','公眾場合','戶外野戰','電車','車震','遊艇','露營帳篷','電影院','健身房','沙灘','溫泉','夜店','監獄','教堂'],
 '故事剧情':['純愛','戀愛喜劇','後宮','十指緊扣','開大車','NTR','精神控制','藥物','痴漢','阿嘿顏','哭泣','精神崩潰','獵奇','BDSM','綑綁','眼罩','項圈','調教','異物插入','尋歡洞','肉便器','性奴隸','胃凸','強制','輪姦','凌辱','性暴力','逆強制','女王樣','榨精','母女丼','姐妹丼','出軌','醉酒','攝影','睡眠姦','機械姦','蟲姦','性轉換','百合','耽美','時間停止','異世界','怪獸','哥布林','世界末日'],
 '性交体位':['手交','指交','玩乳頭','乳交','乳頭交','肛交','雙洞齊下','腳交','素股','拳交','3P','群交','口交','跪舔','深喉嚨','口爆','吞精','舔蛋蛋','舔穴','69','自慰','腋交','舔腋下','髮交','舔耳朵','舔腳','內射','外射','顏射','潮吹','懷孕','噴奶','放尿','排便','騎乘位','背後位','側面位','顏面騎乘','火車便當','一字馬','性玩具','飛機杯','跳蛋','毒龍鑽','觸手','獸交','頸手枷','扯頭髮','掐脖子','打屁股','肉棒打臉','陰道外翻','男乳首責','接吻','舌吻','POV']
};
P.filterCatalog={genres:GENRES,sorts:SORTS,dates:DATES,durations:DURATIONS,tags:TAGS};
P.filters={genres:GENRES,sorts:SORTS,dates:DATES,durations:DURATIONS,types:[['视频',''],['作者','artist']]};
P.search=function(o){o=o||{};var base=C.resolveHost(false),tags=Array.isArray(o.tags)?o.tags:[],url=C.query(base+'/search',{page:o.page||1,query:o.query||'',genre:o.genre||'',sort:o.sort||'',date:o.date||'',duration:o.duration||'','tags[]':tags,broad:o.broad?'on':'',type:o.type||''}),r=C.get(url,{base:base,referer:base+'/',timeout:18000});if(r.challenge)throw new Error('NEED_VERIFY|'+url+'|搜索');if(!r||Number(r.statusCode||0)>=400)throw new Error('搜索失败：HTTP '+Number((r&&r.statusCode)||0));var list=cards(r.body,base),total=Number(o.page||1),pm=String(r.body||'').match(/page=(\d+)/g)||[];for(var i=0;i<pm.length;i++){var n=parseInt((pm[i].match(/\d+/)||[0])[0],10);if(n>total)total=n;}return {url:url,items:list,artists:[],page:Number(o.page||1),totalPages:total};};
P.publicLibrary=function(opt){opt=opt||{};return P.search({query:'',genre:opt.genre||'',sort:opt.sort||'',date:opt.date||'',duration:opt.duration||'',tags:opt.tags||[],broad:!!opt.broad,type:'',page:Number(opt.page||1)});};
P.librarySorts=SORTS;
var oldVideo=P.video;
P.video=function(id){var v=oldVideo(id),h=String(v.raw||''),base=v.base||C.resolveHost(false),ri=h.indexOf('related-tabcontent');if(ri>=0)v.related=cards(h.slice(ri,Math.min(h.length,ri+220000)),base).filter(function(x){return String(x.id)!==String(id);});var cm=h.match(/id\s*=\s*(["'])tab-comments-count\1[^>]*>([\s\S]*?)<\/[^>]+>/i);if(cm)v.commentCount=parseInt(strip(cm[2]).replace(/\D/g,''),10)||0;var gm=h.match(/<a\b[^>]*href\s*=\s*(["'])[^"']*genre[^"']*\1[^>]*>([\s\S]*?)<\/a>/i);if(gm)v.genre=strip(gm[2]);return v;};
function previewItems(h,base){var out=[],re=/<div\b[^>]*class\s*=\s*(["'])[^"']*\brow\b[^"']*\1[^>]*\bid\s*=\s*(["'])([^"']+)\2[^>]*>/gi,m,starts=[];while((m=re.exec(String(h||'')))!==null){starts.push({i:m.index,id:m[3]});if(m.index===re.lastIndex)re.lastIndex++;}for(var i=0;i<starts.length;i++){var f=String(h).slice(starts[i].i,i+1<starts.length?starts[i+1].i:Math.min(String(h).length,starts[i].i+50000));if(f.indexOf('preview-info-cover')<0)continue;var im='',ims=f.match(/<img\b[^>]*>/gi)||[];for(var j=0;j<ims.length;j++){im=tagImg(ims[j]);if(im)break;}var tm=f.match(/<h4\b[^>]*>([\s\S]*?)<\/h4>/i)||f.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/i),title=tm?strip(tm[1]):'',bm=f.match(/preview-info-content-padding[\s\S]{0,8000}?<h5[^>]*>[\s\S]*?<a\b[^>]*>([\s\S]*?)<\/a>/i),brand=bm?strip(bm[1]):'',cap=textClass(f,'caption');if(title&&im)out.push({id:starts[i].id,title:title,img:abs(base,im),brand:brand,desc:cap,source:'Hanime1'});}return out;}
function getchu(month){var y=month.slice(0,4),mo=month.slice(4,6),base='https://www.getchu.com',url=C.query(base+'/all/month_title.html',{genre:'anime_dvd',gage:'adult',year:y,month:mo,gc:'gc'}),r=C.get(url,{base:base,referer:base+'/',timeout:20000,verify:false,headers:{'Cookie':'getchu_adalt_flag=getchu.com; gc=gc','content-type':'text/html; charset=EUC-JP'}});if(!r||Number(r.statusCode||0)<200||Number(r.statusCode||0)>=300)return [];var h=String(r.body||''),out=[],re=/<div\b[^>]*class\s*=\s*(["'])[^"']*div_product[^"']*\1[^>]*>([\s\S]*?)(?=<div\b[^>]*class\s*=\s*(["'])[^"']*div_product|$)/gi,m;while((m=re.exec(h))!==null){var f=m[2],lm=f.match(/<a\b[^>]*href\s*=\s*(["'])([^"']*(?:soft\.phtml|\/item\/)[^"']*)\1[^>]*>([\s\S]*?)<\/a>/i);if(!lm)continue;var href=dh(lm[2]),id=((href.match(/(?:id=|\/item\/)(\d+)/)||[])[1]||''),title=strip(lm[3]),ims=f.match(/<img\b[^>]*>/gi)||[],im='';for(var k=0;k<ims.length;k++){var u=tagImg(ims[k]);if(u&&/package/i.test(u)){im=u.replace('package_s.','package.');break;}}if(!title&&ims.length)title=attr(ims[0],'alt');if(id&&title)out.push({id:'getchu-'+id,title:title,img:abs(base,im),brand:'Getchu',desc:'新番发售预告',source:'Getchu',detailUrl:base+'/item/'+id+'/?gc=gc'});if(m.index===re.lastIndex)re.lastIndex++;}return out;}
P.previews=function(month){month=String(month||'').replace(/[^0-9]/g,'').slice(0,6);if(month.length<6){var d=new Date(),mm=String(d.getMonth()+1);if(mm.length<2)mm='0'+mm;month=String(d.getFullYear())+mm;}var hosts=C.videoHosts||[C.resolveHost(false)],errors=[];for(var i=0;i<hosts.length;i++){var b=String(hosts[i]).replace(/\/$/,''),u=b+'/previews/'+month,r=C.get(u,{base:b,referer:b+'/',timeout:15000});if(r&&Number(r.statusCode||0)>=200&&Number(r.statusCode||0)<300&&!r.challenge){var a=previewItems(r.body,b);if(a.length)return a;}errors.push(b+' HTTP '+Number((r&&r.statusCode)||0));}var g=getchu(month);if(g.length)return g;var e=new Error('预告线路均不可用：'+errors.join('；'));e.previewErrors=errors;throw e;};
P.previewMonth=function(v){v=String(v||'').replace(/[^0-9]/g,'');return v.length>=6?v.slice(0,6):'';};
P._test8={bestImage:bestImage,cards:cards,card:card};
P.build=BUILD;C.build=BUILD;
})(HanimeCore,HanimeProvider,HanimeWeb6);


/* module: apps/video/hanime1/releases/2.0.0-test.8/patch_comic.js */
/* Hanime1 2.0.0-test.8 - comic taxonomy and detail metadata */
(function(C,P,W){
var BUILD='2.0.0-test.8';
function dh(s){return W.dh(s);}
function strip(s){return W.strip(s);}
function attr(t,n){return W.attr(t,n);}
function abs(u){return C.abs(C.comicHost,dh(u));}
function img(f){var ts=String(f||'').match(/<img\b[^>]*>/gi)||[];for(var i=0;i<ts.length;i++){var ns=['data-srcset','data-src','src','srcset'];for(var j=0;j<ns.length;j++){var u=attr(ts[i],ns[j]);if(u){u=dh(u).split(',')[0].replace(/\s+\d+[wx]$/i,'').trim();if(u&&!/placeholder|loading|data:/i.test(u))return u;}}}return '';}
function comicCards(h){var out=[],seen={},re=/<a\b[^>]*href\s*=\s*(["'])([^"']*\/comic\/(\d+)[^"']*)\1[^>]*>([\s\S]*?)<\/a>/gi,m;while((m=re.exec(String(h||'')))!==null){var f=m[4],t=W.textClass(f,'comic-rows-videos-title')||strip(f),im=img(f);if(t&&!seen[m[3]]){seen[m[3]]=1;out.push({id:m[3],title:t,img:abs(im)});}if(m.index===re.lastIndex)re.lastIndex++;}return out;}
function typeOf(path){var p=String(path||'').replace(/^https?:\/\/[^/]+/i,'').split('?')[0].split('/').filter(Boolean)[0]||'';var map={artists:'作者',tags:'标签',languages:'语言',categories:'分类',groups:'社团',characters:'角色',parodies:'同人'};return map[p]||'';}
P.comicTaxonomy=[['标签','/comics/tags'],['作者','/comics/artists'],['角色','/comics/characters'],['同人','/comics/parodies'],['社团','/comics/groups'],['语言','/comics/languages'],['分类','/comics/categories']];
P.comicDirectory=function(path){path=path||'/comics/tags';var r=C.get(C.comicHost+path,{base:C.comicHost,referer:C.comicHost+'/comics',timeout:18000});if(r.challenge)throw new Error('NEED_VERIFY|'+C.comicHost+path+'|漫画分类');if(!r||Number(r.statusCode||0)>=400)throw new Error('漫画分类失败：HTTP '+Number((r&&r.statusCode)||0));var h=String(r.body||''),out=[],seen={},re=/<a\b[^>]*href\s*=\s*(["'])([^"']+)\1[^>]*>([\s\S]*?)<\/a>/gi,m;while((m=re.exec(h))!==null){var href=dh(m[2]),tp=typeOf(href),name=strip(m[3]);if(!tp||!name||name.length>80)continue;var key=href.replace(/^https?:\/\/[^/]+/i,'');if(seen[key])continue;seen[key]=1;var cm=name.match(/\((\d+)\)\s*$/),count=cm?cm[1]:'',clean=name.replace(/\s*\(\d+\)\s*$/,'').trim();if(clean)out.push({type:tp,name:clean,path:key,count:count});if(m.index===re.lastIndex)re.lastIndex++;}return out;};
var oldDetail=P.comicDetail;
P.comicDetail=function(id){var c=oldDetail(id),r=C.comic('/comic/'+id),h=String((r&&r.body)||''),tags=[],seen={},re=/<a\b[^>]*href\s*=\s*(["'])([^"']+)\1[^>]*>([\s\S]*?)<\/a>/gi,m;while((m=re.exec(h))!==null){var href=dh(m[2]),tp=typeOf(href),name=strip(m[3]);if(tp&&name){var k=tp+'|'+name;if(!seen[k]){seen[k]=1;tags.push({type:tp,name:name,path:href.replace(/^https?:\/\/[^/]+/i,'')});}}if(m.index===re.lastIndex)re.lastIndex++;}var hs=h.match(/<h5\b[^>]*>([\s\S]*?)<\/h5>/gi)||[],upload='';for(var i=0;i<hs.length;i++){var t=strip(hs[i]);if(/^上傳|^上传/.test(t)){upload=t.replace(/^上傳\s*[:：]?|^上传\s*[:：]?/,'').trim();break;}}c.tags=tags;c.artist=(tags.filter(function(x){return x.type==='作者';})[0]||{}).name||((String(c.title||'').match(/^\[([^\]]+)\]/)||[])[1]||'');c.upload=upload;c.related=comicCards(h);c.desc=c.desc||W.meta(h,'description');return c;};
P._comic8={cards:comicCards,typeOf:typeOf};
P.build=BUILD;C.build=BUILD;
})(HanimeCore,HanimeProvider,HanimeWeb6);


/* module: apps/video/hanime1/releases/2.0.0-test.9/account_common.js */
/* Hanime1 Test9 account helpers */
var HanimeAccount9=(function(C,W){
function attr(t,n){return W&&W.attr?W.attr(t,n):((String(t||'').match(new RegExp('\\b'+n+'\\s*=\\s*(["\\\'])([\\s\\S]*?)\\1','i'))||[])[2]||'');}
function inputVal(h,n){if(W&&W.inputVal)return W.inputVal(h,n);var re=new RegExp('<input\\b[^>]*name\\s*=\\s*(["\\\'])'+n.replace(/[.*+?^${}()|[\\]\\]/g,'\\$&')+'\\1[^>]*>','i'),m=String(h||'').match(re);return m?attr(m[0],'value'):'';}
function meta(h,n){if(W&&W.meta)return W.meta(h,n);var m=String(h||'').match(new RegExp('<meta\\b[^>]*(?:name|property)\\s*=\\s*(["\\\'])'+n+'\\1[^>]*>','i'));return m?attr(m[0],'content'):'';}
function token(h){return inputVal(h,'_token')||meta(h,'csrf-token')||((String(h||'').match(/name\s*=\s*(["'])_token\1[^>]*value\s*=\s*(["'])([^"']+)\2/i)||[])[3]||'');}
function failed(h){h=String(h||'');return /(?:invalid-feedback|credentials do not match|登入失敗|登录失败|帳號或密碼|账号或密码)/i.test(h)||(/name\s*=\s*(["'])password\1/i.test(h)&&/name\s*=\s*(["'])email\1/i.test(h));}
return {attr:attr,inputVal:inputVal,meta:meta,token:token,failed:failed};
})(HanimeCore,HanimeWeb6);


/* module: apps/video/hanime1/releases/2.0.0-test.9/account_login.js */
/* Hanime1 Test9 native login */
(function(C,P,A){
P.nativeLogin=function(email,password){email=String(email||'').trim();password=String(password||'');if(!email||!password)throw new Error('请输入邮箱和密码');C.useBrowserSession();var base=C.resolveHost(false),g=C.get(base+'/login',{base:base,referer:base+'/',timeout:18000});if(g.challenge)throw new Error('NEED_VERIFY|'+base+'/login|登录');if(!g||Number(g.statusCode||0)>=400)throw new Error('登录页请求失败：HTTP '+Number((g&&g.statusCode)||0));var token=A.token(g.body);if(!token)throw new Error('官网登录表单缺少 CSRF Token');var r=C.post(base+'/login',{_token:token,email:email,password:password,remember:'on'},{base:base,referer:base+'/login',timeout:20000,headers:{Accept:'text/html,application/xhtml+xml'}});if(r.challenge)throw new Error('NEED_VERIFY|'+base+'/login|登录');if(!r||Number(r.statusCode||0)>=400)throw new Error('登录提交失败：HTTP '+Number((r&&r.statusCode)||0));if(A.failed(r.body))throw new Error('登录失败：邮箱或密码错误，或官网拒绝了本次登录');C.useBrowserSession();var p;try{p=P.profile();}catch(e){throw new Error('登录提交完成，但官网未建立账号会话：'+String(e.message||e));}var raw=C.browserCookie(base);if(!raw)throw new Error('登录成功但未读取到账号 Cookie');return C.saveAccount(p,raw);};
})(HanimeCore,HanimeProvider,HanimeAccount9);


/* module: apps/video/hanime1/releases/2.0.0-test.9/account_cookie.js */
/* Hanime1 Test9 cookie import */
(function(C,P,A){
P.importCookie=function(raw){raw=String(raw||'').trim();if(!raw)throw new Error('Cookie 为空');var base=C.resolveHost(false),cookie=C.mergeCookies(raw,C.onlyClearance(C.browserCookie(base))),home=C.get(base+'/',{base:base,referer:base+'/',timeout:16000,headers:{Cookie:cookie}});if(home.challenge)throw new Error('NEED_VERIFY|'+base+'|账号验证');if(!home||Number(home.statusCode||0)>=400)throw new Error('Cookie 校验失败：HTTP '+Number((home&&home.statusCode)||0));var h=String(home.body||''),tag=(h.match(/<[^>]+id\s*=\s*(["'])user-modal-trigger\1[^>]*>/i)||[])[0]||'',href=A.attr(tag,'href'),id=(href.match(/\/user\/(\d+)/)||[])[1]||'';if(!id)throw new Error('Cookie 中未识别到登录账号');var e=C.get(base+'/user/'+id+'/edit',{base:base,referer:base+'/',timeout:16000,headers:{Cookie:cookie}}),eh=String((e&&e.body)||'');if(!e||Number(e.statusCode||0)>=400)throw new Error('读取账号资料失败：HTTP '+Number((e&&e.statusCode)||0));var p={id:id,name:A.inputVal(eh,'name')||('用户 '+id),email:A.inputVal(eh,'email')||'',avatar:'',csrf:A.meta(eh,'csrf-token')||A.inputVal(eh,'_token'),cookie:cookie,base:base};return C.saveAccount(p,raw);};
P.loginProtocolInfo=function(){return {mode:'native-form',path:'/login',fields:['email','password','_token','remember'],cookieAuto:true};};
})(HanimeCore,HanimeProvider,HanimeAccount9);


/* module: apps/video/hanime1/releases/2.0.0-test.9/ui_common.js */
/* Hanime1 Test9 UI helpers */
var HanimeUI9=(function(){
function dec(v){v=String(v==null?'':v);for(var i=0;i<2;i++){try{var n=decodeURIComponent(v);if(n===v)break;v=n;}catch(e){break;}}return v;}
function pv(k,d){try{var x=getParam(k);if(x!==undefined&&x!==null&&String(x)!=='')return dec(x);}catch(e){}try{if(MY_PARAMS&&MY_PARAMS[k]!==undefined)return dec(MY_PARAMS[k]);}catch(y){}return d||'';}
function route(p,o){var q=[];Object.keys(o||{}).forEach(function(k){if(o[k]!==undefined&&o[k]!==null&&String(o[k])!=='')q.push(encodeURIComponent(k)+'='+encodeURIComponent(String(o[k])));});return 'hiker://page/'+p+'?rule=&simple=true'+(q.length?'&'+q.join('&'):'');}
function sec(t,d){return {title:t,desc:d||'',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}};}
function btn(t,u,c){return {title:t,url:u,col_type:c||'text_3',extra:{lineVisible:false}};}
function chip(t,u,on){return {title:(on?'✓ ':'')+t,url:u||'hiker://empty',col_type:'flex_button',extra:{lineVisible:false}};}
function video(x,c){return {title:x.title||'未命名',desc:[x.duration,x.views,x.rating,x.artist,x.upload].filter(Boolean).join(' · '),pic_url:x.img||x.cover||'',url:route('hanimeDetail',{id:x.id,title:x.title}),col_type:c||'movie_3_marquee',extra:{lineVisible:false}};}
function comic(x){return {title:x.title||'漫画',pic_url:x.img||x.cover||'',url:route('hanimeComicDetail',{id:x.id,title:x.title}),col_type:'movie_3_marquee',extra:{lineVisible:false}};}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
function label(a,v){for(var i=0;i<(a||[]).length;i++)if(String(a[i][1])===String(v))return a[i][0];return v||'全部';}
return {dec:dec,pv:pv,route:route,sec:sec,btn:btn,chip:chip,video:video,comic:comic,esc:esc,label:label};
})();


/* module: apps/video/hanime1/releases/2.0.0-test.9/ui_state.js */
/* Hanime1 Test9 filter state */
(function(H,P){
function tags(){try{var a=JSON.parse(getMyVar('hanime8_tags','[]'));return Array.isArray(a)?a:[];}catch(e){return [];}}
H.state=function(){var c=P.filterCatalog||{};return {sort:getMyVar('hanime8_sort','最新上傳'),genre:getMyVar('hanime8_genre',''),date:getMyVar('hanime8_date',''),duration:getMyVar('hanime8_duration',''),tags:tags(),broad:getMyVar('hanime8_broad','0')==='1',cat:c};};
H.selectUrl=function(title,key,arr){var opts=(arr||[]).map(function(x){return x[0];}),js="var a="+JSON.stringify(arr||[])+";for(var i=0;i<a.length;i++){if(String(a[i][0])===String(input)){putMyVar('"+key+"',String(a[i][1]));break;}}refreshPage(false);return 'hiker://empty';";return 'select://'+JSON.stringify({title:title,options:opts,col:3,js:js});};
H.selectTagUrl=function(){var a=[['全部标签',''],['无码','無碼'],['中文字幕','中文字幕'],['1080P','1080p'],['60FPS','60FPS'],['AI解码','AI解碼'],['中文配音','中文配音'],['同人作品','同人作品'],['ASMR','ASMR']],o=a.map(function(x){return x[0];}),js="var a="+JSON.stringify(a)+";for(var i=0;i<a.length;i++){if(String(a[i][0])===String(input)){putMyVar('hanime8_tags',a[i][1]?JSON.stringify([a[i][1]]):'[]');break;}}refreshPage(false);return 'hiker://empty';";return 'select://'+JSON.stringify({title:'标签',options:o,col:3,js:js});};
H.toggleTag=function(t){return $('#noLoading#').lazyRule(function(x){var a=[];try{a=JSON.parse(getMyVar('hanime8_tags','[]'));if(!Array.isArray(a))a=[];}catch(e){}var i=a.indexOf(x);if(i>=0)a.splice(i,1);else a.push(x);putMyVar('hanime8_tags',JSON.stringify(a));refreshPage(false);return 'hiker://empty';},t);};
H.clearFilters=function(){return $('#noLoading#').lazyRule(function(){putMyVar('hanime8_sort','最新上傳');clearMyVar('hanime8_genre');clearMyVar('hanime8_date');clearMyVar('hanime8_duration');clearMyVar('hanime8_tags');clearMyVar('hanime8_broad');refreshPage(false);return 'hiker://empty';});};
H.summary=function(s){var a=[];if(s.genre)a.push(H.label(s.cat.genres,s.genre));if(s.sort)a.push(H.label(s.cat.sorts,s.sort));if(s.date)a.push(H.label(s.cat.dates,s.date));if(s.duration)a.push(H.label(s.cat.durations,s.duration));if(s.tags.length)a.push(s.tags.join(' / '));return a.join(' · ')||'全部影片';};
})(HanimeUI9,HanimeProvider);


/* module: apps/video/hanime1/releases/2.0.0-test.9/ui_library.js */
/* Hanime1 Test9 library */
(function(C,P,E,H){var BUILD='2.0.0-test.9',pv=H.pv,route=H.route,sec=H.sec,btn=H.btn,chip=H.chip,video=H.video,comic=H.comic,esc=H.esc,label=H.label,state=H.state,selectUrl=H.selectUrl,selectTagUrl=H.selectTagUrl,toggleTag=H.toggleTag,clearFilters=H.clearFilters,currentSummary=H.summary;
var oldExplore=E.renderExplore;
E.renderExplore=function(d){var mode=getMyVar('hanime2_content','video');if(mode==='comic'){d.push(chip('标签',route('hanimeComicFilter',{path:'/comics/tags'})));d.push(chip('作者',route('hanimeComicFilter',{path:'/comics/artists'})));d.push(chip('角色',route('hanimeComicFilter',{path:'/comics/characters'})));d.push(chip('同人',route('hanimeComicFilter',{path:'/comics/parodies'})));d.push(chip('社团',route('hanimeComicFilter',{path:'/comics/groups'})));}oldExplore(d);};
E.renderLibrary=function(d,page){page=Number(page||1);var s=state(),cat=s.cat;if(page===1){d.push(sec('公开片库','选择条件后立即刷新下方影片，不再进入筛选配置页。'));d.push({title:'类型 · '+label(cat.genres,s.genre),url:selectUrl('影片类型','hanime8_genre',cat.genres||[]),col_type:'scroll_button'});d.push({title:'排序 · '+label(cat.sorts,s.sort),url:selectUrl('排序方式','hanime8_sort',cat.sorts||[]),col_type:'scroll_button'});d.push({title:'日期 · '+label(cat.dates,s.date),url:selectUrl('发布日期','hanime8_date',cat.dates||[]),col_type:'scroll_button'});d.push({title:'时长 · '+label(cat.durations,s.duration),url:selectUrl('影片时长','hanime8_duration',cat.durations||[]),col_type:'scroll_button'});d.push({title:'标签 · '+(s.tags.length?s.tags.length:'全部'),url:selectTagUrl(),col_type:'scroll_button'});d.push({title:'全部分类',url:route('hanimeVideoFilter',{}),col_type:'scroll_button'});d.push({title:'清除',url:clearFilters(),col_type:'scroll_button'});var hot=['無碼','中文字幕','1080p','60FPS','AI解碼','中文配音','同人作品','ASMR'];for(var h=0;h<hot.length;h++)d.push(chip(hot[h],toggleTag(hot[h]),s.tags.indexOf(hot[h])>=0));d.push({col_type:'line_blank'});}var r=P.publicLibrary({sort:s.sort,genre:s.genre,date:s.date,duration:s.duration,tags:s.tags,broad:s.broad,page:page}),list=r.items||[];if(page===1)d.push(sec('筛选结果',currentSummary(s)+' · '+list.length+' 部'));for(var i=0;i<list.length;i++)d.push(video(list[i]));if(!list.length)d.push(sec('暂无结果','当前组合没有影片，点顶部条件即可立即调整。'));};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9);


/* module: apps/video/hanime1/releases/2.0.0-test.9/ui_results.js */
/* Hanime1 Test9 result pages */
(function(C,P,E,H){var BUILD='2.0.0-test.9',pv=H.pv,route=H.route,sec=H.sec,btn=H.btn,chip=H.chip,video=H.video,comic=H.comic,esc=H.esc,label=H.label;
E.videoFilterPage=function(){try{setPageTitle('影片分类');var d=[],cat=P.filterCatalog||{},i,g,arr;d.push(sec('影片分类','这里是分类目录，不需要“应用筛选”。点任意条件直接打开对应影片结果。'));function one(title,key,items){d.push(sec(title));for(var n=0;n<(items||[]).length;n++){var o=items[n],p={};p[key]=o[1];d.push(chip(o[0],route('hanimeVideoResults',p)));}}one('影片类型','genre',cat.genres);one('排序方式','sort',cat.sorts);one('发布日期','date',cat.dates);one('影片时长','duration',cat.durations);var groups=Object.keys(cat.tags||{});for(g=0;g<groups.length;g++){d.push(sec(groups[g],'点标签直接查看结果'));arr=cat.tags[groups[g]]||[];for(i=0;i<arr.length;i++)d.push(chip(arr[i],route('hanimeVideoResults',{tag:arr[i]})));}setResult(d);}catch(x){setResult([{title:'分类页加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
E.videoResultsPage=function(){try{var page=Number(pv('page','1')||1),o={genre:pv('genre',''),sort:pv('sort',''),date:pv('date',''),duration:pv('duration',''),tags:(pv('tags','')||pv('tag','')).split(',').filter(Boolean),broad:/^(1|on)$/.test(pv('broad','')),page:page},r=P.publicLibrary(o),d=[],list=r.items||[],parts=[];if(o.genre)parts.push(o.genre);if(o.sort)parts.push(o.sort);if(o.date)parts.push(o.date);if(o.duration)parts.push(o.duration);if(o.tags.length)parts.push(o.tags.join(' · '));var title=parts.join(' · ')||'影片结果';setPageTitle(title);d.push(sec(title,'第 '+page+' 页 · '+list.length+' 部'));d.push(btn('返回片库', $('#noLoading#').lazyRule(function(){putMyVar('hanime2_tab','library');back(true);return 'hiker://empty';}),'text_center_1'));for(var i=0;i<list.length;i++)d.push(video(list[i]));if(page>1)d.push(btn('‹ 上一页',route('hanimeVideoResults',{genre:o.genre,sort:o.sort,date:o.date,duration:o.duration,tags:o.tags.join(','),broad:o.broad?'1':'',page:page-1})));if(page<Number(r.totalPages||page))d.push(btn('下一页 ›',route('hanimeVideoResults',{genre:o.genre,sort:o.sort,date:o.date,duration:o.duration,tags:o.tags.join(','),broad:o.broad?'1':'',page:page+1})));setResult(d);}catch(x){setResult([{title:'影片结果加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9);


/* module: apps/video/hanime1/releases/2.0.0-test.9/ui_detail.js */
/* Hanime1 Test9 video detail */
(function(C,P,E,H){var BUILD='2.0.0-test.9',pv=H.pv,route=H.route,sec=H.sec,btn=H.btn,chip=H.chip,video=H.video,comic=H.comic,esc=H.esc,label=H.label;
E.detail=function(){try{var id=pv('id','');if(!id)throw new Error('缺少视频 ID');var v=P.video(id),d=[],top=(v.sources&&v.sources.length)?String(v.sources[0].quality||'最高'):'待解析';setPageTitle(v.title);d.push({title:v.title,desc:[v.artist,v.genre,v.views?('观看 '+v.views):'',v.upload].filter(Boolean).join('\n'),pic_url:v.cover||'',url:$('#noLoading#').lazyRule(function(x){return $.require('hanime').play(x);},id),col_type:'movie_1_vertical_pic_blur',extra:{gradient:true,lineVisible:false}});d.push(btn('播放 · '+top,$('#noLoading#').lazyRule(function(x){return $.require('hanime').play(x);},id)));d.push(btn('稍后看',$('#noLoading#').lazyRule(function(x){try{$.require('hanime').provider().saveToPlaylist(x,'save',true);return 'toast://已加入稍后看';}catch(e){return 'toast://'+String(e.message||e);}},id)));d.push(btn('收藏',$('#noLoading#').lazyRule(function(x){try{$.require('hanime').provider().setFavorite(x,true);return 'toast://已收藏';}catch(e){return 'toast://'+String(e.message||e);}},id)));d.push(btn('加入片单',route('hanimePlaylistPicker',{id:id})));d.push(btn('评论'+(v.commentCount!==undefined?' · '+v.commentCount:''),route('hanimeComments',{id:id,title:v.title})));if(v.download)d.push(btn('下载原片','download://'+v.download));d.push(sec('作品信息'));if(v.artist)d.push(chip('作者 · '+v.artist,'hiker://empty'));if(v.genre)d.push(chip('类型 · '+v.genre,route('hanimeVideoResults',{genre:v.genre})));if(v.views)d.push(chip('观看 · '+v.views,'hiker://empty'));if(v.upload)d.push(chip('上传 · '+v.upload,'hiker://empty'));if(v.duration)d.push(chip('时长 · '+v.duration,'hiker://empty'));if(v.commentCount!==undefined)d.push(chip('评论 · '+v.commentCount,route('hanimeComments',{id:id,title:v.title})));if(v.tags&&v.tags.length){d.push(sec('内容标签','点标签直接打开筛选结果'));for(var i=0;i<v.tags.length;i++){var tg=v.tags[i];d.push(chip(tg.name+(tg.count?' · '+tg.count:''),route('hanimeVideoResults',{tag:tg.name})));}}if(v.caption)d.push({title:'简介',desc:v.caption,url:'hiker://empty',col_type:'long_text',extra:{lineVisible:false,textSize:16}});if(v.sources&&v.sources.length)d.push(sec('可用画质','默认最高画质 · '+v.sources.map(function(s){return s.quality||'默认';}).join(' / ')));if(v.related&&v.related.length){d.push(sec('相关推荐',v.related.length+' 部'));for(var j=0;j<v.related.length;j++)d.push(video(v.related[j]));}setResult(d);}catch(x){setResult([{title:'详情加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9);


/* module: apps/video/hanime1/releases/2.0.0-test.9/ui_comments.js */
/* Hanime1 Test9 comments */
(function(C,P,E,H){var BUILD='2.0.0-test.9',pv=H.pv,route=H.route,sec=H.sec,btn=H.btn,chip=H.chip,video=H.video,comic=H.comic,esc=H.esc,label=H.label;
E.commentsPage=function(){try{var id=pv('id',''),t=pv('title','视频'),r=P.comments(id),d=[],logged=false,page=Number(pv('page','1')||1),size=25;try{logged=!!P.profile();}catch(e){}setPageTitle('评论');d.push(sec(t,'共 '+r.items.length+' 条 · 第 '+page+' 页'));d.push(btn(logged?'发表评论':'登录后发表评论',logged?('input://'+JSON.stringify({value:'',hint:'输入评论内容',js:"if(!input)return 'toast://评论不能为空';try{$.require('hanime').provider().postComment('"+id+"',input);refreshPage(false);return 'toast://评论已发布';}catch(e){return 'toast://'+String(e.message||e);}"})):route('hanimeLogin',{}),'text_center_1'));var start=(page-1)*size,end=Math.min(r.items.length,start+size);for(var i=start;i<end;i++){var c=r.items[i],meta=[c.time,c.replyCount?c.replyCount+' 回复':''].filter(Boolean).join(' · '),html='<b>'+esc(c.user)+'</b>'+(meta?' <font color="#888888">'+esc(meta)+'</font>':'')+'<br><br>'+esc(c.content).replace(/\n/g,'<br>');d.push({title:html,url:c.id?route('hanimeReplies',{id:c.id,user:c.user}):'hiker://empty',col_type:'rich_text',extra:{lineVisible:false,textSize:16,lineSpacing:6}});d.push({col_type:'line'});}if(page>1)d.push(btn('‹ 上一页',route('hanimeComments',{id:id,title:t,page:page-1})));if(end<r.items.length)d.push(btn('下一页 ›',route('hanimeComments',{id:id,title:t,page:page+1})));setResult(d);}catch(x){setResult([{title:'评论加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
E.repliesPage=function(){try{var id=pv('id',''),u=pv('user','回复'),a=P.replies(id),d=[],logged=false;try{logged=!!P.profile();}catch(e){}setPageTitle(u+' · 回复');d.push(btn(logged?'回复此评论':'登录后回复',logged?('input://'+JSON.stringify({value:'',hint:'输入回复内容',js:"if(!input)return 'toast://回复不能为空';try{$.require('hanime').provider().replyComment('"+id+"',input);refreshPage(false);return 'toast://回复已发布';}catch(e){return 'toast://'+String(e.message||e);}"})):route('hanimeLogin',{}),'text_center_1'));for(var i=0;i<a.length;i++){var x=a[i],html='<b>'+esc(x.user)+'</b>'+(x.time?' <font color="#888888">'+esc(x.time)+'</font>':'')+'<br><br>'+esc(x.content).replace(/\n/g,'<br>');d.push({title:html,url:'hiker://empty',col_type:'rich_text',extra:{lineVisible:false,textSize:16,lineSpacing:6}});d.push({col_type:'line'});}if(!a.length)d.push(sec('暂无回复'));setResult(d);}catch(x){setResult([{title:'回复加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9);


/* module: apps/video/hanime1/releases/2.0.0-test.9/ui_comic_list.js */
/* Hanime1 Test9 comic list */
(function(C,P,E,H){var BUILD='2.0.0-test.9',pv=H.pv,route=H.route,sec=H.sec,btn=H.btn,chip=H.chip,video=H.video,comic=H.comic,esc=H.esc,label=H.label;
E.comicFilterPage=function(){try{setPageTitle('漫画分类');var d=[],tax=P.comicTaxonomy||[],cur=pv('path','/comics/tags'),q=pv('q',''),i;d.push(sec('漫画分类','按 HanimeOne 官方目录直接浏览'));for(i=0;i<tax.length;i++)d.push(chip(tax[i][0],route('hanimeComicFilter',{path:tax[i][1]}),cur===tax[i][1]));d.push({title:'搜索当前目录',url:'input://'+JSON.stringify({value:q||'',hint:'输入名称',js:"return '"+route('hanimeComicFilter',{path:cur})+"&q='+encodeURIComponent(input);"}),col_type:'text_1',extra:{lineVisible:false}});var list=P.comicDirectory(cur),show=[];for(i=0;i<list.length;i++)if(!q||String(list[i].name).toLowerCase().indexOf(String(q).toLowerCase())>=0)show.push(list[i]);d.push(sec(label(tax,cur)||'目录','共 '+show.length+' 项'));for(i=0;i<show.length;i++)d.push({title:show[i].name,desc:show[i].count?show[i].count+' 部':'',url:route('hanimeComicBrowse',{path:show[i].path,page:1}),col_type:'text_2',extra:{textAlign:'left',lineVisible:false}});setResult(d);}catch(x){var m=String(x.message||x);if(m.indexOf('NEED_VERIFY|')===0)setResult([sec('漫画站需要验证'),btn('打开漫画站验证',route('hanimeVerify',{url:m.split('|')[1]||C.comicHost}),'text_center_1')]);else setResult([{title:'漫画分类加载失败',desc:m,url:'hiker://empty',col_type:'text_center_1'}]);}};
E.comicBrowse=function(){try{var path=pv('path','/comics'),page=Number(pv('page','1')||1),r=P.comicBrowse(path,page),d=[];setPageTitle('漫画列表');d.push(btn('漫画分类',route('hanimeComicFilter',{}),'text_center_1'));d.push(sec('漫画结果','第 '+page+' 页 · '+(r.items||[]).length+' 部'));for(var i=0;i<(r.items||[]).length;i++)d.push(comic(r.items[i]));if(page>1)d.push(btn('‹ 上一页',route('hanimeComicBrowse',{path:path,page:page-1})));if(page<Number(r.totalPages||page))d.push(btn('下一页 ›',route('hanimeComicBrowse',{path:path,page:page+1})));setResult(d);}catch(x){setResult([{title:'漫画列表失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9);


/* module: apps/video/hanime1/releases/2.0.0-test.9/ui_comic_detail.js */
/* Hanime1 Test9 comic detail */
(function(C,P,E,H){var BUILD='2.0.0-test.9',pv=H.pv,route=H.route,sec=H.sec,btn=H.btn,chip=H.chip,video=H.video,comic=H.comic,esc=H.esc,label=H.label;
E.comicDetail=function(){try{var id=pv('id',''),c=P.comicDetail(id),d=[],u='pics://'+c.images.join('&&');setPageTitle(c.title);d.push({title:c.title,desc:[c.artist,c.upload,c.count?('共 '+c.count+' 页'):''].filter(Boolean).join('\n'),pic_url:c.cover||'',url:u,col_type:'movie_1_vertical_pic_blur',extra:{gradient:true,lineVisible:false}});d.push(btn('开始阅读',u,'text_center_1'));d.push(btn('漫画分类',route('hanimeComicFilter',{}),'text_center_1'));d.push(sec('作品信息'));var at=null;for(i=0;i<(c.tags||[]).length;i++)if(c.tags[i].type==='作者'){at=c.tags[i];break;}if(c.artist)d.push(chip('作者 · '+c.artist,at?route('hanimeComicBrowse',{path:at.path,page:1}):'hiker://empty'));if(c.upload)d.push(chip('上传 · '+c.upload,'hiker://empty'));if(c.count)d.push(chip('页数 · '+c.count,'hiker://empty'));var groups={},i;for(i=0;i<(c.tags||[]).length;i++){var t=c.tags[i];if(!groups[t.type])groups[t.type]=[];groups[t.type].push(t);}Object.keys(groups).forEach(function(k){d.push(sec(k));for(var n=0;n<groups[k].length;n++){var t=groups[k][n];d.push(chip(t.name,route('hanimeComicBrowse',{path:t.path,page:1})));}});if(c.desc)d.push({title:'简介',desc:c.desc,url:'hiker://empty',col_type:'long_text',extra:{lineVisible:false,textSize:16}});if(c.related&&c.related.length){d.push(sec('相关漫画'));for(i=0;i<c.related.length;i++)if(String(c.related[i].id)!==String(id))d.push(comic(c.related[i]));}setResult(d);}catch(x){var m=String(x.message||x);if(m.indexOf('NEED_VERIFY|')===0)setResult([sec('漫画站需要验证'),btn('打开漫画站验证',route('hanimeVerify',{url:m.split('|')[1]||C.comicHost}),'text_center_1')]);else setResult([{title:'漫画详情失败',desc:m,url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9);


/* module: apps/video/hanime1/releases/2.0.0-test.9/ui_login.js */
/* Hanime1 Test9 login */
(function(C,P,E,H){var BUILD='2.0.0-test.9',pv=H.pv,route=H.route,sec=H.sec,btn=H.btn,chip=H.chip,video=H.video,comic=H.comic,esc=H.esc,label=H.label;
E.loginPage=function(){try{try{addListener('onClose',$.toString(function(){clearMyVar('hanime9_login_password');}));}catch(z){}var d=[],base=C.resolveHost(false),profile=null;try{profile=P.profile();}catch(e){}setPageTitle('登录 Hanime1');if(profile){d.push(sec('已登录 · '+profile.name,profile.email||('账号 ID '+profile.id)));d.push(btn('账号中心',route('hanimeAccount',{}),'text_center_1'));d.push(btn('返回“我的”',$('#noLoading#').lazyRule(function(){putMyVar('hanime2_tab','my');back(true);return 'hiker://empty';}),'text_center_1'));setResult(d);return;}d.push(sec('原生登录','不再依赖 X5 登录后的 Cookie 同步。海阔先 GET 官网 /login 获取 CSRF，再 POST 官方登录表单；密码仅保存在临时 MyVar，提交后立即清除。'));d.push({title:'邮箱',url:"putMyVar('hanime9_login_email',input);return 'hiker://empty';",col_type:'input',extra:{defaultValue:getMyVar('hanime9_login_email',''),onChange:"putMyVar('hanime9_login_email',input)",lineVisible:false}});d.push({title:'密码',url:"putMyVar('hanime9_login_password',input);return 'hiker://empty';",col_type:'input',extra:{type:'password',defaultValue:'',onChange:"putMyVar('hanime9_login_password',input)",lineVisible:false}});d.push(btn('登录',$('#noLoading#').lazyRule(function(){var e=getMyVar('hanime9_login_email',''),p=getMyVar('hanime9_login_password','');if(!e||!p)return 'toast://请先填写邮箱和密码';try{var a=$.require('hanime').provider().nativeLogin(e,p);clearMyVar('hanime9_login_password');refreshPage(false);return 'toast://登录成功 · '+a.name;}catch(x){clearMyVar('hanime9_login_password');var m=String(x.message||x);if(m.indexOf('NEED_VERIFY|')===0)return 'hiker://page/hanimeVerify?rule=&simple=true&url='+encodeURIComponent(m.split('|')[1]);return 'toast://'+m;}}),'text_center_1'));d.push(sec('备用方式','如果官网临时改变登录表单，可粘贴已登录浏览器 Cookie 直接导入账号。'));d.push(btn('粘贴 Cookie 登录','input://'+JSON.stringify({value:'',hint:'粘贴 Hanime1 已登录 Cookie',js:"if(!input)return 'toast://Cookie 为空';try{var a=$.require('hanime').provider().importCookie(input);refreshPage(false);return 'toast://已导入 '+a.name;}catch(e){return 'toast://'+String(e.message||e);}"}),'text_center_1'));d.push(btn('网页登录 · 备用','x5://'+base+'/login'));d.push(btn('官网注册','x5://'+base+'/register'));setResult(d);}catch(x){setResult([{title:'登录页失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9);


/* module: apps/video/hanime1/releases/2.0.0-test.9/ui_misc.js */
/* Hanime1 Test9 previews/settings */
(function(C,P,E,H){var BUILD='2.0.0-test.9',pv=H.pv,route=H.route,sec=H.sec,btn=H.btn,chip=H.chip,video=H.video,comic=H.comic,esc=H.esc,label=H.label;
E.previews=function(){var base=C.resolveHost(false),m='';try{m=P.previewMonth(pv('month',''));}catch(e){var n=new Date(),mo=String(n.getMonth()+1);if(mo.length<2)mo='0'+mo;m=String(n.getFullYear())+mo;}setPageTitle('新番预告');setResult([sec('上游暂不可用','已确认 Hanime1 官网当前预告页本身异常，因此这里不再反复重试或把 HTTP 500 当成本程序解析故障。官网恢复后再恢复原生预告数据。'),btn('打开官网预告','x5://'+base+'/previews/'+m,'text_center_1')]);};
var oldSettings=E.renderSettings;
E.renderSettings=function(d){oldSettings(d);d.push(sec('Test9','2.0.0-test.9 · Build 20009 · 筛选点即结果 / 原生账号登录 / UI 重排'));};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9);
HanimePages.build='2.0.0-test.9';HanimeProvider.build='2.0.0-test.9';HanimeCore.build='2.0.0-test.9';


/* module: apps/video/hanime1/releases/2.0.0-test.10/patch_provider.js */
/* Hanime1 2.0.0-test.10 - playlist + login cookie bridge */
(function(C,P,A){
var BUILD='2.0.0-test.10';
function clean(v){return C.clean(String(v==null?'':v));}
function idFrom(u){var m=String(u||'').match(/[?&]v=(\d+)/i);return m?m[1]:'';}
function oneCard(n,base){
  var href='',img='',title='',duration='',artist='';
  try{href=String(pdfh(n,'a[href*=watch]&&href')||pdfh(n,'a&&href')||'');}catch(e){}
  try{img=String(pdfh(n,'img.main-thumb&&src')||pdfh(n,'img&&data-src')||pdfh(n,'img&&src')||'');}catch(e){}
  try{title=clean(pdfh(n,'.home-rows-videos-title&&Text')||pdfh(n,'.title&&Text')||pdfh(n,'img&&alt')||'');}catch(e){}
  try{duration=clean(pdfh(n,'.duration&&Text')||pdfh(n,'.card-mobile-duration&&Text')||'');}catch(e){}
  try{artist=clean(pdfh(n,'.subtitle&&Text')||'');}catch(e){}
  var id=idFrom(href);if(!id)return null;
  return {id:id,title:title||('第 '+id+' 集'),url:C.abs(base,href),img:C.abs(base,img),duration:duration,artist:artist};
}
function rawPlaylist(h,base){
  h=String(h||'');var out=[],seen={},start=h.search(/id\s*=\s*(["'])playlist-scroll\1/i);if(start<0)return out;
  var tail=h.slice(start),end=tail.search(/id\s*=\s*(["'])(?:related-tabcontent|tab-comments|video-description)/i);if(end>0)tail=tail.slice(0,end);
  var re=/<a\b[^>]*href\s*=\s*(["'])([^"']*watch\?[^"']*\bv=(\d+)[^"']*)\1[^>]*>([\s\S]*?)<\/a>/gi,m;
  while((m=re.exec(tail))!==null){var id=m[3];if(seen[id])continue;seen[id]=1;var f=m[4],tm=f.match(/class\s*=\s*(["'])[^"']*(?:home-rows-videos-title|title)[^"']*\1[^>]*>([\s\S]*?)<\/[^>]+>/i),im=f.match(/<img\b[^>]*(?:src|data-src)\s*=\s*(["'])([^"']+)\1/i);out.push({id:id,title:tm?clean(tm[2]):('第 '+(out.length+1)+' 集'),url:C.abs(base,m[2]),img:C.abs(base,im?im[2]:''),duration:'',artist:''});if(m.index===re.lastIndex)re.lastIndex++;}
  return out;
}
function playlist(h,base,current){
  var out=[],seen={};
  try{var ns=pdfa(String(h||''),'#playlist-scroll .playlist-hover-wrap')||[];for(var i=0;i<ns.length;i++){var c=oneCard(ns[i],base);if(c&&!seen[c.id]){seen[c.id]=1;out.push(c);}}}catch(e){}
  if(!out.length)out=rawPlaylist(h,base);
  if(out.length&&current&&!out.some(function(x){return String(x.id)===String(current.id);})){out.unshift({id:String(current.id),title:current.title||'当前集',url:base+'/watch?v='+current.id,img:current.cover||'',duration:current.duration||'',artist:current.artist||''});}
  return out;
}
var oldVideo=P.video;
P.video=function(id){var v=oldVideo(id);v.playlist=playlist(v.raw,v.base||C.resolveHost(false),v);return v;};
function cookieNames(raw){var a=[];String(raw||'').split(';').forEach(function(p){var i=p.indexOf('=');if(i>0){var k=p.slice(0,i).trim();if(k&&a.indexOf(k)<0)a.push(k);}});return a;}
P.nativeLogin10=function(email,password){
  email=String(email||'').trim();password=String(password||'');if(!email||!password)throw new Error('请输入邮箱和密码');
  C.useBrowserSession();var base=C.resolveHost(false),g=C.get(base+'/login',{base:base,referer:base+'/',timeout:18000});
  if(g.challenge)throw new Error('NEED_VERIFY|'+base+'/login|登录');if(!g||Number(g.statusCode||0)>=400)throw new Error('登录页请求失败：HTTP '+Number((g&&g.statusCode)||0));
  var token=A.token(g.body);if(!token)throw new Error('官网登录页未解析到 CSRF Token');
  var before=C.browserCookie(base),arr=[],raw='';
  try{raw=fetchCookie(base+'/login',{method:'POST',headers:{'User-Agent':C.ua,'Referer':base+'/login','Origin':base,'Accept':'text/html,application/xhtml+xml','Content-Type':'application/x-www-form-urlencoded; charset=UTF-8','Cookie':before},body:C.form({_token:token,email:email,password:password,remember:'on'}),timeout:20000});arr=JSON.parse(String(raw||'[]'));if(!Array.isArray(arr))arr=[];}catch(e){arr=[];}
  var merged=C.mergeCookies(before,arr.join('; '),C.browserCookie(base));
  if(!arr.length){try{C.post(base+'/login',{_token:token,email:email,password:password,remember:'on'},{base:base,referer:base+'/login',timeout:20000,headers:{Origin:base}});merged=C.mergeCookies(merged,C.browserCookie(base));}catch(e2){}}
  try{return P.importCookie(merged);}catch(e3){var names=cookieNames(merged).join(', ');throw new Error('登录未建立账号会话'+(names?'；已拿到 Cookie: '+names:'；未拿到登录 Cookie')+'。可改用“Cookie 登录”并把此提示反馈回来。');}
};
P.loginDiagnostic10=function(){var base=C.resolveHost(false),r=C.get(base+'/login',{base:base,referer:base+'/',timeout:15000}),token='';try{token=A.token(r.body);}catch(e){}return {status:Number((r&&r.statusCode)||0),token:!!token,cookies:cookieNames(C.browserCookie(base))};};
P.build=BUILD;C.build=BUILD;
})(HanimeCore,HanimeProvider,HanimeAccount9);


/* module: apps/video/hanime1/releases/2.0.0-test.10/ui_common.js */
/* Hanime1 Test10 UI helpers */
var HanimeUI10=(function(H){
var GREEN='#35B779',GRAY='#888888';
function active(t,on){return on?'<b><font color="'+GREEN+'">'+t+'</font></b>':t;}
function rowLabel(t){return '<b><font color="'+GREEN+'">'+t+'</font></b>';}
function setVar(key,val){return $('#noLoading#').lazyRule(function(k,v){if(v==='')clearMyVar(k);else putMyVar(k,v);refreshPage(false);return 'hiker://empty';},key,String(val));}
function setSingleTag(t){return $('#noLoading#').lazyRule(function(x){putMyVar('hanime8_tags',x?JSON.stringify([x]):'[]');refreshPage(false);return 'hiker://empty';},String(t||''));}
function tab(title,id,cur){return {title:active(title,cur===id),url:$('#noLoading#').lazyRule(function(v){putMyVar('hanime10_tab',v);refreshPage(false);return 'hiker://empty';},id),col_type:'scroll_button',extra:{lineVisible:false}};}
function moreSelect(title,key,arr){return H.selectUrl(title,key,arr||[]);}
function epLabel(v,i){var t=String((v&&v.title)||''),m=t.match(/(?:第\s*)?(\d+)\s*(?:話|话|集)/i)||t.match(/\b(?:EP?|Part)\s*[-_. ]?(\d+)\b/i);return m?('第'+m[1]+'集'):('第'+(i+1)+'集');}
function tagsSelect(tags,route){var opts=(tags||[]).map(function(x){return x.name||String(x);}),vals=(tags||[]).map(function(x){return x.name||String(x);});var js="var o="+JSON.stringify(opts)+",v="+JSON.stringify(vals)+";for(var i=0;i<o.length;i++){if(String(o[i])===String(input))return '"+route+"&tag='+encodeURIComponent(v[i]);}return 'hiker://empty';";return 'select://'+JSON.stringify({title:'全部标签',options:opts,col:3,js:js});}
return {green:GREEN,gray:GRAY,active:active,rowLabel:rowLabel,setVar:setVar,setSingleTag:setSingleTag,tab:tab,moreSelect:moreSelect,epLabel:epLabel,tagsSelect:tagsSelect};
})(HanimeUI9);


/* module: apps/video/hanime1/releases/2.0.0-test.10/ui_home.js */
/* Hanime1 Test10 home/navigation */
(function(C,P,E,H,U){var BUILD='2.0.0-test.10',route=H.route,sec=H.sec,video=H.video,comic=H.comic;
function homeFeed(d){var h=P.home();if(h.featured&&h.featured.id)d.push({title:h.featured.title,desc:h.featured.meta||'推荐',pic_url:h.featured.img,url:route('hanimeDetail',{id:h.featured.id,title:h.featured.title}),col_type:'movie_1_vertical_pic_blur',extra:{gradient:true,lineVisible:false}});for(var i=0;i<h.sections.length;i++){var s=h.sections[i];d.push(sec(s.title||'推荐',(s.items||[]).length+' 部'));for(var j=0;j<Math.min(12,(s.items||[]).length);j++)d.push(video(s.items[j]));}}
function comicHome(d){d.push({title:U.active('标签',false),url:route('hanimeComicFilter',{path:'/comics/tags'}),col_type:'scroll_button'});d.push({title:'作者',url:route('hanimeComicFilter',{path:'/comics/artists'}),col_type:'scroll_button'});d.push({title:'角色',url:route('hanimeComicFilter',{path:'/comics/characters'}),col_type:'scroll_button'});d.push({title:'同人',url:route('hanimeComicFilter',{path:'/comics/parodies'}),col_type:'scroll_button'});d.push({title:'社团',url:route('hanimeComicFilter',{path:'/comics/groups'}),col_type:'scroll_button'});d.push({title:'›',url:route('hanimeComicFilter',{}),col_type:'scroll_button'});d.push({col_type:'line_blank'});var h=P.comicHome();d.push(sec('热门漫画',(h.hot||[]).length+' 部'));for(var i=0;i<Math.min(12,(h.hot||[]).length);i++)d.push(comic(h.hot[i]));d.push(sec('最新漫画',(h.latest||[]).length+' 部'));for(var j=0;j<(h.latest||[]).length;j++)d.push(comic(h.latest[j]));}
E.home=function(){try{setPageTitle('Hanime1');var d=[],page=Number(MY_PAGE||1),cur=getMyVar('hanime10_tab','home');if(page===1){d.push({title:'搜索',url:"if(!input)return 'hiker://empty';putMyVar('hanime2_search_q',input);return 'hiker://page/hanimeSearch?rule=&simple=true&q='+encodeURIComponent(input);",col_type:'input',extra:{hint:'搜索影片 / 作者',defaultValue:'',lineVisible:false}});d.push(U.tab('推荐','home',cur));d.push(U.tab('片库','library',cur));d.push(U.tab('漫画','comic',cur));d.push(U.tab('我的','my',cur));d.push(U.tab('设置','settings',cur));d.push({col_type:'line_blank'});}if(cur==='home')homeFeed(d);else if(cur==='library')E.renderLibrary(d,page);else if(cur==='comic')comicHome(d);else if(cur==='my')E.renderMy(d);else E.renderSettings(d);setResult(d);}catch(x){setResult([{title:'Hanime1 加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeUI10);


/* module: apps/video/hanime1/releases/2.0.0-test.10/ui_library.js */
/* Hanime1 Test10 Netflix-style direct filters */
(function(C,P,E,H,U){var BUILD='2.0.0-test.10',sec=H.sec,video=H.video,label=H.label,state=H.state;
function q(title,key,items,cur){var out=[];out.push({title:U.rowLabel(title),url:'hiker://empty',col_type:'scroll_button'});for(var i=0;i<items.length;i++){var x=items[i];out.push({title:U.active(x[0],String(cur)===String(x[1])),url:U.setVar(key,x[1]),col_type:'scroll_button'});}out.push({title:'›',url:U.moreSelect(title,key,(state().cat||{})[key==='hanime8_genre'?'genres':key==='hanime8_sort'?'sorts':key==='hanime8_date'?'dates':'durations']||[]),col_type:'scroll_button'});return out;}
function push(d,a){for(var i=0;i<a.length;i++)d.push(a[i]);d.push({col_type:'line_blank'});}
E.renderLibrary=function(d,page){page=Number(page||1);var s=state(),cat=s.cat||{};if(page===1){d.push(sec('公开片库','常用条件直接点，结果立即刷新；右侧 › 打开完整选项。'));push(d,q('类型','hanime8_genre',[['全部',''],['里番','裏番'],['泡面番','泡麵番'],['3DCG','3DCG']],s.genre));push(d,q('排序','hanime8_sort',[['最新','最新上傳'],['上市','最新上市'],['本日','本日排行'],['本周','本週排行']],s.sort));push(d,q('日期','hanime8_date',[['全部',''],['24小时','過去 24 小時'],['1周','過去 1 週'],['1个月','過去 1 個月']],s.date));push(d,q('时长','hanime8_duration',[['全部',''],['5+','5 分鐘 +'],['20+','20 分鐘 +'],['60+','60 分鐘 +']],s.duration));var tg=(s.tags&&s.tags[0])||'',ta=[['全部',''],['无码','無碼'],['中字','中文字幕'],['1080P','1080p']];d.push({title:U.rowLabel('标签'),url:'hiker://empty',col_type:'scroll_button'});for(var t=0;t<ta.length;t++)d.push({title:U.active(ta[t][0],tg===ta[t][1]),url:U.setSingleTag(ta[t][1]),col_type:'scroll_button'});d.push({title:'›',url:H.selectTagUrl(),col_type:'scroll_button'});d.push({col_type:'line_blank'});d.push({title:'全部分类',desc:H.summary(s),url:H.route('hanimeVideoFilter',{}),col_type:'text_icon',pic_url:'',extra:{lineVisible:false}});}var r=P.publicLibrary({sort:s.sort,genre:s.genre,date:s.date,duration:s.duration,tags:s.tags,broad:s.broad,page:page}),list=r.items||[];if(page===1)d.push(sec('影片',H.summary(s)+' · '+list.length+' 部'));for(var i=0;i<list.length;i++)d.push(video(list[i]));if(!list.length)d.push(sec('暂无结果','调整上面的筛选条件即可立即刷新。'));};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeUI10);


/* module: apps/video/hanime1/releases/2.0.0-test.10/ui_results.js */
/* Hanime1 Test10 result page */
(function(C,P,E,H,U){var pv=H.pv,route=H.route,sec=H.sec,btn=H.btn,video=H.video;
E.videoResultsPage=function(){try{var page=Number(pv('page','1')||1),o={genre:pv('genre',''),sort:pv('sort',''),date:pv('date',''),duration:pv('duration',''),tags:(pv('tags','')||pv('tag','')).split(',').filter(Boolean),broad:/^(1|on)$/.test(pv('broad','')),page:page},r=P.publicLibrary(o),d=[],list=r.items||[],parts=[];if(o.genre)parts.push(o.genre);if(o.sort)parts.push(o.sort);if(o.date)parts.push(o.date);if(o.duration)parts.push(o.duration);if(o.tags.length)parts.push(o.tags.join(' · '));var title=parts.join(' · ')||'影片结果';setPageTitle(title);d.push(sec(title,'第 '+page+' 页 · '+list.length+' 部'));d.push(btn('返回片库',$('#noLoading#').lazyRule(function(){putMyVar('hanime10_tab','library');back(true);return 'hiker://empty';}),'text_center_1'));for(var i=0;i<list.length;i++)d.push(video(list[i]));if(page>1)d.push(btn('‹ 上一页',route('hanimeVideoResults',{genre:o.genre,sort:o.sort,date:o.date,duration:o.duration,tags:o.tags.join(','),broad:o.broad?'1':'',page:page-1})));if(page<Number(r.totalPages||page))d.push(btn('下一页 ›',route('hanimeVideoResults',{genre:o.genre,sort:o.sort,date:o.date,duration:o.duration,tags:o.tags.join(','),broad:o.broad?'1':'',page:page+1})));setResult(d);}catch(x){setResult([{title:'影片结果加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeUI10);


/* module: apps/video/hanime1/releases/2.0.0-test.10/ui_detail.js */
/* Hanime1 Test10 video detail + series */
(function(C,P,E,H,U){var BUILD='2.0.0-test.10',pv=H.pv,route=H.route,sec=H.sec,btn=H.btn,chip=H.chip,video=H.video;
function playUrl(id){return $('#noLoading#').lazyRule(function(x){return $.require('hanime').play(x);},id);}
E.detail=function(){try{var id=pv('id','');if(!id)throw new Error('缺少视频 ID');var v=P.video(id),d=[],top=(v.sources&&v.sources.length)?String(v.sources[0].quality||'最高'):'待解析';setPageTitle(v.title);d.push({title:v.title,desc:[v.artist,v.genre,v.views?('观看 '+v.views):'',v.upload].filter(Boolean).join('\n'),pic_url:v.cover||'',url:playUrl(id),col_type:'movie_1_vertical_pic_blur',extra:{gradient:true,lineVisible:false}});d.push(btn('播放 · '+top,playUrl(id)));d.push(btn('评论'+(v.commentCount!==undefined?' · '+v.commentCount:''),route('hanimeComments',{id:id,title:v.title})));d.push(btn(v.download?'下载原片':'更多信息',v.download?('download://'+v.download):'hiker://empty'));
var pl=v.playlist||[];if(pl.length>1){d.push(sec('选集 · '+pl.length,'当前：'+v.title));for(var p=0;p<pl.length;p++){var x=pl[p],sel=String(x.id)===String(id);d.push({title:U.active(U.epLabel(x,p),sel),url:sel?'hiker://empty':route('hanimeDetail',{id:x.id,title:x.title}),col_type:'scroll_button'});}d.push({col_type:'line_blank'});}
d.push(sec('作品信息'));if(v.artist)d.push(chip('作者 · '+v.artist,'hiker://empty'));if(v.genre)d.push(chip('类型 · '+v.genre,route('hanimeVideoResults',{genre:v.genre})));if(v.views)d.push(chip('观看 · '+v.views,'hiker://empty'));if(v.upload)d.push(chip('上传 · '+v.upload,'hiker://empty'));if(v.duration)d.push(chip('时长 · '+v.duration,'hiker://empty'));
if(v.tags&&v.tags.length){d.push(sec('内容标签','常用标签直接查看结果'));for(var i=0;i<Math.min(12,v.tags.length);i++){var tg=v.tags[i];d.push(chip(tg.name+(tg.count?' · '+tg.count:''),route('hanimeVideoResults',{tag:tg.name})));}if(v.tags.length>12)d.push({title:'全部标签 · '+v.tags.length,url:U.tagsSelect(v.tags,route('hanimeVideoResults',{})),col_type:'scroll_button'});}
if(v.caption)d.push({title:'简介',desc:v.caption,url:'hiker://empty',col_type:'long_text',extra:{lineVisible:false,textSize:16}});if(v.sources&&v.sources.length)d.push(sec('画质','默认最高画质 · '+v.sources.map(function(s){return s.quality||'默认';}).join(' / ')));if(v.related&&v.related.length){d.push(sec('相关推荐',v.related.length+' 部'));for(var j=0;j<v.related.length;j++)d.push(video(v.related[j]));}setResult(d);}catch(x){setResult([{title:'详情加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeUI10);


/* module: apps/video/hanime1/releases/2.0.0-test.10/ui_comments.js */
/* Hanime1 Test10 comments - header/body cards */
(function(C,P,E,H,U){var BUILD='2.0.0-test.10',pv=H.pv,route=H.route,sec=H.sec,btn=H.btn,esc=H.esc;
function compose(id,logged){return logged?('input://'+JSON.stringify({value:'',hint:'写下你的评论',js:"if(!input)return 'toast://评论不能为空';try{$.require('hanime').provider().postComment('"+id+"',input);refreshPage(false);return 'toast://评论已发布';}catch(e){return 'toast://'+String(e.message||e);}"})):route('hanimeLogin',{});}
E.commentsPage=function(){try{var id=pv('id',''),t=pv('title','视频'),r=P.comments(id),d=[],logged=false,page=Number(pv('page','1')||1),size=15;try{logged=!!P.profile();}catch(e){}setPageTitle('评论');d.push(sec(t,'已加载 '+r.items.length+' 条主评论'));d.push(btn(logged?'发表评论':'登录后发表评论',compose(id,logged),'text_center_1'));var start=(page-1)*size,end=Math.min(r.items.length,start+size);for(var i=start;i<end;i++){var c=r.items[i],meta=[c.time,c.replyCount?c.replyCount+' 回复':''].filter(Boolean).join(' · ');d.push({title:c.user||'匿名用户',desc:meta,pic_url:c.avatar||'',url:c.id?route('hanimeReplies',{id:c.id,user:c.user}):'hiker://empty',col_type:'avatar',extra:{lineVisible:false}});d.push({title:esc(c.content).replace(/\n/g,'<br>'),url:c.id?route('hanimeReplies',{id:c.id,user:c.user}):'hiker://empty',col_type:'rich_text',extra:{lineVisible:false,textSize:16,lineSpacing:5}});d.push({col_type:'blank_block'});}if(page>1)d.push(btn('‹ 上一页',route('hanimeComments',{id:id,title:t,page:page-1})));if(end<r.items.length)d.push(btn('下一页 ›',route('hanimeComments',{id:id,title:t,page:page+1})));setResult(d);}catch(x){setResult([{title:'评论加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
E.repliesPage=function(){try{var id=pv('id',''),u=pv('user','回复'),a=P.replies(id),d=[],logged=false;try{logged=!!P.profile();}catch(e){}setPageTitle(u+' · 回复');d.push(btn(logged?'回复此评论':'登录后回复',logged?('input://'+JSON.stringify({value:'',hint:'输入回复内容',js:"if(!input)return 'toast://回复不能为空';try{$.require('hanime').provider().replyComment('"+id+"',input);refreshPage(false);return 'toast://回复已发布';}catch(e){return 'toast://'+String(e.message||e);}"})):route('hanimeLogin',{}),'text_center_1'));for(var i=0;i<a.length;i++){var x=a[i];d.push({title:x.user||'匿名用户',desc:x.time||'',pic_url:x.avatar||'',url:'hiker://empty',col_type:'avatar',extra:{lineVisible:false}});d.push({title:esc(x.content).replace(/\n/g,'<br>'),url:'hiker://empty',col_type:'rich_text',extra:{lineVisible:false,textSize:16,lineSpacing:5}});d.push({col_type:'blank_block'});}if(!a.length)d.push(sec('暂无回复'));setResult(d);}catch(x){setResult([{title:'回复加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeUI10);


/* module: apps/video/hanime1/releases/2.0.0-test.10/ui_login.js */
/* Hanime1 Test10 login - fetchCookie bridge */
(function(C,P,E,H,U){var BUILD='2.0.0-test.10',route=H.route,sec=H.sec,btn=H.btn;
E.loginPage=function(){try{try{addListener('onClose',$.toString(function(){clearMyVar('hanime10_login_password');}));}catch(z){}var d=[],base=C.resolveHost(false),profile=null;try{profile=P.profile();}catch(e){}setPageTitle('登录 Hanime1');if(profile){d.push(sec('已登录 · '+profile.name,profile.email||('账号 ID '+profile.id)));d.push(btn('进入账号中心',route('hanimeAccount',{}),'text_center_1'));setResult(d);return;}d.push(sec('账号登录','这版用 fetchCookie 捕获官网登录返回的会话 Cookie，再用该 Cookie 直接校验账号。'));d.push({title:'邮箱',url:"putMyVar('hanime10_login_email',input);return 'hiker://empty';",col_type:'input',extra:{defaultValue:getMyVar('hanime10_login_email',''),onChange:"putMyVar('hanime10_login_email',input)",lineVisible:false}});d.push({title:'密码',url:"putMyVar('hanime10_login_password',input);return 'hiker://empty';",col_type:'input',extra:{type:'password',defaultValue:'',onChange:"putMyVar('hanime10_login_password',input)",lineVisible:false}});d.push(btn('登录',$('#noLoading#').lazyRule(function(){var e=getMyVar('hanime10_login_email',''),p=getMyVar('hanime10_login_password','');if(!e||!p)return 'toast://请先填写邮箱和密码';showLoading('正在建立账号会话…');try{var a=$.require('hanime').provider().nativeLogin10(e,p);clearMyVar('hanime10_login_password');hideLoading();refreshPage(false);return 'toast://登录成功 · '+a.name;}catch(x){clearMyVar('hanime10_login_password');hideLoading();var m=String(x.message||x);if(m.indexOf('NEED_VERIFY|')===0)return 'hiker://page/hanimeVerify?rule=&simple=true&url='+encodeURIComponent(m.split('|')[1]);return 'toast://'+m;}}),'text_center_1'));d.push(btn('登录环境诊断',$('#noLoading#').lazyRule(function(){try{var x=$.require('hanime').provider().loginDiagnostic10();return 'toast://HTTP '+x.status+' · CSRF '+(x.token?'正常':'缺失')+' · Cookie '+(x.cookies.join(', ')||'无');}catch(e){return 'toast://'+String(e.message||e);}}),'text_center_1'));d.push(sec('Cookie 登录 · 可靠备用','Han1mePlus 官方也保留手动 Cookie 登录。若账号密码链仍被官网限制，可直接粘贴已登录 Cookie；这里只保存账号 Cookie，不保存密码。'));d.push(btn('粘贴 Cookie 登录','input://'+JSON.stringify({value:'',hint:'粘贴 Hanime1 已登录 Cookie',js:"if(!input)return 'toast://Cookie 为空';try{var a=$.require('hanime').provider().importCookie(input);refreshPage(false);return 'toast://已导入 '+a.name;}catch(e){return 'toast://'+String(e.message||e);}"}),'text_center_1'));d.push(btn('打开官网登录 · 仅备用','x5://'+base+'/login'));setResult(d);}catch(x){setResult([{title:'登录页失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeUI10);


/* module: apps/video/hanime1/releases/2.0.0-test.10/ui_misc.js */
/* Hanime1 Test10 build marker */
(function(C,P,E,H,U){var old=E.renderSettings;E.renderSettings=function(d){old(d);d.push(H.sec('Test10','2.0.0-test.10 · Build 20010 · 系列选集 / NetFlix-style 筛选 / fetchCookie 登录 / 评论卡片'));};})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeUI10);
HanimePages.build='2.0.0-test.10';HanimeProvider.build='2.0.0-test.10';HanimeCore.build='2.0.0-test.10';


/* module: apps/video/hanime1/releases/2.0.0-test.11/patch_provider.js */
/* Hanime1 2.0.0-test.11 - device feedback normalization + web login sync */
(function(C,P){
var BUILD='2.0.0-test.11';
function fmtDuration(v){
  v=String(v==null?'':v).trim();
  if(!/^\d+$/.test(v))return v;
  var s=parseInt(v,10)||0,h=Math.floor(s/3600),m=Math.floor((s%3600)/60),ss=s%60;
  function z(n){return n<10?'0'+n:String(n);}
  return h>0?(h+':'+z(m)+':'+z(ss)):(m+':'+z(ss));
}
function cleanComment(c){
  c=c||{};var raw=String(c.time||'').replace(/\s+/g,' ').trim(),rm=raw.match(/(\d+)\s*回(?:复|覆)/i);
  if(rm&&!c.replyCount)c.replyCount=parseInt(rm[1],10)||0;
  var time=raw.replace(/\s*[·•|]?\s*\d+\s*回(?:复|覆)[\s\S]*$/i,'').trim();
  var user=String(c.user||'').replace(/\s+/g,' ').trim();
  if(time&&user.slice(-time.length)===time)user=user.slice(0,-time.length).trim();
  user=user.replace(/\s*(?:\d+\s*(?:秒|分鐘|分钟|小時|小时|天|週|周|個月|个月|月|年)前|剛剛|刚刚)\s*$/i,'').trim();
  c.user=user||'匿名用户';c.time=time;return c;
}
var oldVideo=P.video,oldComments=P.comments,oldReplies=P.replies;
P.video=function(id){var v=oldVideo(id);v.duration=fmtDuration(v.duration);return v;};
P.comments=function(id){var r=oldComments(id),a=(r&&r.items)||[];for(var i=0;i<a.length;i++)cleanComment(a[i]);return r;};
P.replies=function(id){var a=oldReplies(id)||[];for(var i=0;i<a.length;i++)cleanComment(a[i]);return a;};
P.syncWebLogin11=function(){
  C.useBrowserSession();var base=C.resolveHost(false),raw=C.browserCookie(base);
  if(!raw)throw new Error('当前 WebView Cookie 为空，请先在上方官网登录');
  var p=P.profile();
  if(!p||!p.id)throw new Error('当前 Cookie 仍是未登录会话，请在上方完成官网登录后再同步');
  return C.saveAccount(p,raw);
};
P.webLoginDiagnostic11=function(){
  var base=C.resolveHost(false),raw=C.browserCookie(base),names=[];
  String(raw||'').split(';').forEach(function(x){var i=x.indexOf('=');if(i>0){var k=x.slice(0,i).trim();if(k&&names.indexOf(k)<0)names.push(k);}});
  var ok=false,name='';try{var p=P.profile();ok=!!(p&&p.id);name=p&&p.name||'';}catch(e){}
  return {cookieNames:names,logged:ok,name:name};
};
P.build=BUILD;C.build=BUILD;
})(HanimeCore,HanimeProvider);


/* module: apps/video/hanime1/releases/2.0.0-test.11/ui_common.js */
/* Hanime1 Test11 UI compatibility: no HTML in scroll buttons */
(function(U){
function active(t,on){return (on?'● ':'')+String(t||'');}
function rowLabel(t){return '▌'+String(t||'');}
function tab(title,id,cur){return {title:active(title,cur===id),url:$('#noLoading#').lazyRule(function(v){putMyVar('hanime10_tab',v);refreshPage(false);return 'hiker://empty';},id),col_type:'scroll_button',extra:{lineVisible:false}};}
function epLabel(v,i){var t=String((v&&v.title)||''),m=t.match(/(?:第\s*)?(\d+)\s*(?:話|话|集)/i)||t.match(/#\s*(\d+)/)||t.match(/\b(?:EP?|Part)\s*[-_. ]?(\d+)\b/i);return m?('第'+m[1]+'集'):('第'+(i+1)+'集');}
U.active=active;U.rowLabel=rowLabel;U.tab=tab;U.epLabel=epLabel;
})(HanimeUI10);


/* module: apps/video/hanime1/releases/2.0.0-test.11/ui_detail.js */
/* Hanime1 Test11 detail - direct episode playback */
(function(C,P,E,H,U){var BUILD='2.0.0-test.11',pv=H.pv,route=H.route,sec=H.sec,chip=H.chip,video=H.video;
function playUrl(id){return $('#noLoading#').lazyRule(function(x){return $.require('hanime').play(x);},id);}
function playBtn(title,id,pageTitle,col){return {title:title,url:playUrl(id),col_type:col||'text_3',extra:{lineVisible:false,inheritTitle:false,pageTitle:pageTitle||title}};}
E.detail=function(){try{var id=pv('id','');if(!id)throw new Error('缺少视频 ID');var v=P.video(id),d=[],top=(v.sources&&v.sources.length)?String(v.sources[0].quality||'最高'):'待解析';setPageTitle(v.title);d.push({title:v.title,desc:[v.artist,v.genre,v.views?('观看 '+v.views):'',v.upload].filter(Boolean).join('\n'),pic_url:v.cover||'',url:playUrl(id),col_type:'movie_1_vertical_pic_blur',extra:{gradient:true,lineVisible:false,inheritTitle:false,pageTitle:v.title}});d.push(playBtn('播放 · '+top,id,v.title));d.push({title:'评论'+(v.commentCount!==undefined?' · '+v.commentCount:''),url:route('hanimeComments',{id:id,title:v.title}),col_type:'text_3',extra:{lineVisible:false,pageTitle:'评论'}});d.push({title:v.download?'下载原片':'更多信息',url:v.download?('download://'+v.download):'hiker://empty',col_type:'text_3',extra:{lineVisible:false}});
var pl=v.playlist||[];if(pl.length>1){d.push(sec('选集 · '+pl.length,'点任意一集直接播放'));for(var p=0;p<pl.length;p++){var x=pl[p],sel=String(x.id)===String(id),lab=(sel?'▶ ':'')+U.epLabel(x,p);d.push(playBtn(lab,x.id,x.title||v.title,'scroll_button'));}d.push({col_type:'line_blank'});}
d.push(sec('作品信息'));if(v.artist)d.push(chip('作者 · '+v.artist,'hiker://empty'));if(v.genre)d.push(chip('类型 · '+v.genre,route('hanimeVideoResults',{genre:v.genre})));if(v.views)d.push(chip('观看 · '+v.views,'hiker://empty'));if(v.upload)d.push(chip('上传 · '+v.upload,'hiker://empty'));if(v.duration)d.push(chip('时长 · '+v.duration,'hiker://empty'));
if(v.tags&&v.tags.length){d.push(sec('内容标签','常用标签直接查看结果'));for(var i=0;i<Math.min(12,v.tags.length);i++){var tg=v.tags[i];d.push(chip(tg.name+(tg.count?' · '+tg.count:''),route('hanimeVideoResults',{tag:tg.name})));}if(v.tags.length>12)d.push({title:'全部标签 · '+v.tags.length,url:U.tagsSelect(v.tags,route('hanimeVideoResults',{})),col_type:'scroll_button'});}
if(v.caption)d.push({title:'简介',desc:v.caption,url:'hiker://empty',col_type:'long_text',extra:{lineVisible:false,textSize:16}});if(v.sources&&v.sources.length)d.push(sec('画质','默认最高画质 · '+v.sources.map(function(s){return s.quality||'默认';}).join(' / ')));if(v.related&&v.related.length){d.push(sec('相关推荐',v.related.length+' 部'));for(var j=0;j<v.related.length;j++)d.push(video(v.related[j]));}setResult(d);}catch(x){setResult([{title:'详情加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeUI10);


/* module: apps/video/hanime1/releases/2.0.0-test.11/ui_comments.js */
/* Hanime1 Test11 comments - compact plain text cards */
(function(C,P,E,H){var BUILD='2.0.0-test.11',pv=H.pv,route=H.route,sec=H.sec,btn=H.btn;
function compose(id,logged){return logged?('input://'+JSON.stringify({value:'',hint:'写下你的评论',js:"if(!input)return 'toast://评论不能为空';try{$.require('hanime').provider().postComment('"+id+"',input);refreshPage(false);return 'toast://评论已发布';}catch(e){return 'toast://'+String(e.message||e);}"})):route('hanimeLogin',{});}
function bodyItem(c,url){return {title:String(c.content||''),url:url,col_type:'long_text',extra:{lineVisible:false,textSize:16}};}
E.commentsPage=function(){try{var id=pv('id',''),t=pv('title','视频'),r=P.comments(id),d=[],logged=false,page=Number(pv('page','1')||1),size=15;try{logged=!!P.profile();}catch(e){}setPageTitle('评论');d.push(sec(t,'已加载 '+r.items.length+' 条主评论 · 第 '+page+' 页'));d.push(btn(logged?'发表评论':'登录后发表评论',compose(id,logged),'text_center_1'));var start=(page-1)*size,end=Math.min(r.items.length,start+size);for(var i=start;i<end;i++){var c=r.items[i],meta=[c.time,c.replyCount?c.replyCount+' 回复':''].filter(Boolean).join(' · '),url=c.id?route('hanimeReplies',{id:c.id,user:c.user}):'hiker://empty';d.push({title:c.user||'匿名用户',desc:meta,pic_url:c.avatar||'',url:url,col_type:'avatar',extra:{lineVisible:false,pageTitle:(c.user||'用户')+' · 回复'}});d.push(bodyItem(c,url));d.push({col_type:'line'});}if(page>1)d.push(btn('‹ 上一页',route('hanimeComments',{id:id,title:t,page:page-1})));if(end<r.items.length)d.push(btn('下一页 ›',route('hanimeComments',{id:id,title:t,page:page+1})));setResult(d);}catch(x){setResult([{title:'评论加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
E.repliesPage=function(){try{var id=pv('id',''),u=pv('user','回复'),a=P.replies(id),d=[],logged=false;try{logged=!!P.profile();}catch(e){}setPageTitle(u+' · 回复');d.push(btn(logged?'回复此评论':'登录后回复',logged?('input://'+JSON.stringify({value:'',hint:'输入回复内容',js:"if(!input)return 'toast://回复不能为空';try{$.require('hanime').provider().replyComment('"+id+"',input);refreshPage(false);return 'toast://回复已发布';}catch(e){return 'toast://'+String(e.message||e);}"})):route('hanimeLogin',{}),'text_center_1'));for(var i=0;i<a.length;i++){var x=a[i];d.push({title:x.user||'匿名用户',desc:x.time||'',pic_url:x.avatar||'',url:'hiker://empty',col_type:'avatar',extra:{lineVisible:false}});d.push(bodyItem(x,'hiker://empty'));d.push({col_type:'line'});}if(!a.length)d.push(sec('暂无回复'));setResult(d);}catch(x){setResult([{title:'回复加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9);


/* module: apps/video/hanime1/releases/2.0.0-test.11/ui_login.js */
/* Hanime1 Test11 login - upstream WebView flow */
(function(C,P,E,H){var BUILD='2.0.0-test.11',route=H.route,sec=H.sec,btn=H.btn;
E.loginPage=function(){try{var d=[],base=C.resolveHost(false),profile=null;try{profile=P.profile();}catch(e){}setPageTitle('登录 Hanime1');if(profile){d.push(sec('已登录 · '+profile.name,profile.email||('账号 ID '+profile.id)));d.push(btn('进入账号中心',route('hanimeAccount',{}),'text_center_1'));setResult(d);return;}
d.push(sec('网页登录','Han1mePlus 当前主登录也是 WebView：在下方完成官网登录，成功跳离 /login 后点“同步登录状态”。'));d.push({title:'Hanime1 官网登录',url:base+'/login',desc:'list&&screen-300',col_type:'x5_webview_single',extra:{canBack:true,ua:C.ua,showProgress:true,imgLongClick:false}});d.push(btn('同步登录状态',$('#noLoading#').lazyRule(function(){showLoading('正在同步 WebView Cookie…');try{var a=$.require('hanime').provider().syncWebLogin11();hideLoading();refreshPage(false);return 'toast://登录成功 · '+a.name;}catch(e){hideLoading();return 'toast://'+String(e.message||e);}}),'text_center_1'));d.push(btn('检查网页登录状态',$('#noLoading#').lazyRule(function(){try{var x=$.require('hanime').provider().webLoginDiagnostic11();return 'toast://'+(x.logged?('已识别账号 · '+x.name):'尚未识别账号')+' · Cookie '+(x.cookieNames.join(', ')||'无');}catch(e){return 'toast://'+String(e.message||e);}}),'text_center_1'));d.push(sec('Cookie 登录 · 备用','如果当前海阔版本的 X5 Cookie 与 getCookie 仍不能同步，可直接粘贴已登录 Cookie；程序不保存密码。'));d.push(btn('粘贴 Cookie 登录','input://'+JSON.stringify({value:'',hint:'粘贴 Hanime1 已登录 Cookie',js:"if(!input)return 'toast://Cookie 为空';try{var a=$.require('hanime').provider().importCookie(input);refreshPage(false);return 'toast://已导入 '+a.name;}catch(e){return 'toast://'+String(e.message||e);}"}),'text_center_1'));setResult(d);}catch(x){setResult([{title:'登录页失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9);


/* module: apps/video/hanime1/releases/2.0.0-test.11/ui_misc.js */
/* Hanime1 Test11 build marker */
(function(C,P,E){
var old=E.renderSettings;
E.renderSettings=function(d){old(d);d.push({title:'Test11',desc:'2.0.0-test.11 · Build 20011 · 选集直播 / 纯文本筛选 / WebView 登录 / 评论去重',url:'hiker://empty',col_type:'text_1',extra:{lineVisible:false}});};
E.build='2.0.0-test.11';P.build='2.0.0-test.11';C.build='2.0.0-test.11';
})(HanimeCore,HanimeProvider,HanimePages);


/* module: apps/video/hanime1/releases/2.0.0-test.12/ui_layout.js */
/* Hanime1 Test12 per-page cover layout */
var HanimeLayout12=(function(H){
var KEYS={home:'hanime12_layout_home',library:'hanime12_layout_library',search:'hanime12_layout_search',results:'hanime12_layout_results',related:'hanime12_layout_related',comicHome:'hanime12_layout_comic_home',comicList:'hanime12_layout_comic_list'};
var DEFAULTS={home:'movie_3_marquee',library:'movie_3_marquee',search:'movie_2',results:'movie_3_marquee',related:'movie_3_marquee',comicHome:'movie_3_marquee',comicList:'movie_3_marquee'};
var OPTIONS=[['三列海报','movie_3_marquee'],['两列大图','movie_2'],['单列图文','movie_1_vertical_pic']];
function key(area){return KEYS[area]||KEYS.home;}
function get(area){return getItem(key(area),DEFAULTS[area]||'movie_3_marquee');}
function name(area){var v=get(area);for(var i=0;i<OPTIONS.length;i++)if(OPTIONS[i][1]===v)return OPTIONS[i][0];return v;}
function setUrl(area,val){return $('#noLoading#').lazyRule(function(k,v){setItem(k,v);refreshPage(false);return 'hiker://empty';},key(area),String(val));}
function video(x,area){return {title:x.title||'未命名',desc:[x.duration,x.views,x.rating,x.artist,x.upload].filter(Boolean).join(' · '),pic_url:x.img||x.cover||'',url:H.route('hanimeDetail',{id:x.id,title:x.title}),col_type:get(area),extra:{lineVisible:false}};}
function comic(x,area){return {title:x.title||'漫画',desc:x.meta||'',pic_url:x.img||x.cover||'',url:H.route('hanimeComicDetail',{id:x.id,title:x.title}),col_type:get(area),extra:{lineVisible:false}};}
function resetUrl(){return $('#noLoading#').lazyRule(function(){var a=['home','library','search','results','related','comic_home','comic_list'];for(var i=0;i<a.length;i++)clearItem('hanime12_layout_'+a[i]);refreshPage(false);return 'toast://已恢复默认排版';});}
return {keys:KEYS,defaults:DEFAULTS,options:OPTIONS,get:get,name:name,setUrl:setUrl,video:video,comic:comic,resetUrl:resetUrl};
})(HanimeUI9);


/* module: apps/video/hanime1/releases/2.0.0-test.12/ui_home.js */
/* Hanime1 Test12 home/navigation + layout */
(function(C,P,E,H,L){var route=H.route,sec=H.sec;
function topTab(t,id,cur){return {title:(cur===id?'● ':'')+t,url:$('#noLoading#').lazyRule(function(v){putMyVar('hanime10_tab',v);refreshPage(false);return 'hiker://empty';},id),col_type:'text_5',extra:{lineVisible:false}};}
function homeFeed(d){var h=P.home();if(h.featured&&h.featured.id)d.push({title:h.featured.title,desc:h.featured.meta||'推荐',pic_url:h.featured.img,url:route('hanimeDetail',{id:h.featured.id,title:h.featured.title}),col_type:'movie_1_vertical_pic_blur',extra:{gradient:true,lineVisible:false}});for(var i=0;i<h.sections.length;i++){var s=h.sections[i];d.push(sec(s.title||'推荐',(s.items||[]).length+' 部'));for(var j=0;j<Math.min(12,(s.items||[]).length);j++)d.push(L.video(s.items[j],'home'));}}
function comicHome(d){d.push({title:'标签',url:route('hanimeComicFilter',{path:'/comics/tags'}),col_type:'scroll_button'});d.push({title:'作者',url:route('hanimeComicFilter',{path:'/comics/artists'}),col_type:'scroll_button'});d.push({title:'角色',url:route('hanimeComicFilter',{path:'/comics/characters'}),col_type:'scroll_button'});d.push({title:'同人',url:route('hanimeComicFilter',{path:'/comics/parodies'}),col_type:'scroll_button'});d.push({title:'社团',url:route('hanimeComicFilter',{path:'/comics/groups'}),col_type:'scroll_button'});d.push({col_type:'line_blank'});var h=P.comicHome();d.push(sec('热门漫画',(h.hot||[]).length+' 部'));for(var i=0;i<Math.min(12,(h.hot||[]).length);i++)d.push(L.comic(h.hot[i],'comicHome'));d.push(sec('最新漫画',(h.latest||[]).length+' 部'));for(var j=0;j<(h.latest||[]).length;j++)d.push(L.comic(h.latest[j],'comicHome'));}
E.home=function(){try{setPageTitle('Hanime1');var d=[],page=Number(MY_PAGE||1),cur=getMyVar('hanime10_tab','home');if(page===1){d.push({title:'搜索',url:"if(!input)return 'hiker://empty';putMyVar('hanime2_search_q',input);return 'hiker://page/hanimeSearch?rule=&simple=true&q='+encodeURIComponent(input);",col_type:'input',extra:{hint:'搜索影片 / 作者',defaultValue:'',lineVisible:false}});d.push(topTab('推荐','home',cur));d.push(topTab('片库','library',cur));d.push(topTab('漫画','comic',cur));d.push(topTab('我的','my',cur));d.push(topTab('设置','settings',cur));d.push({col_type:'line_blank'});}if(cur==='home')homeFeed(d);else if(cur==='library')E.renderLibrary(d,page);else if(cur==='comic')comicHome(d);else if(cur==='my')E.renderMy(d);else E.renderSettings(d);setResult(d);}catch(x){setResult([{title:'Hanime1 加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeLayout12);


/* module: apps/video/hanime1/releases/2.0.0-test.12/ui_library.js */
/* Hanime1 Test12 direct filter rows */
(function(C,P,E,H,U,L){var sec=H.sec,state=H.state;
function setVar(key,val){return $('#noLoading#').lazyRule(function(k,v){if(v===''&&k!=='hanime8_sort')clearMyVar(k);else putMyVar(k,v);refreshPage(false);return 'hiker://empty';},key,String(val));}
function row(d,title,key,items,cur){d.push({title:'▌ '+title,url:'hiker://empty',col_type:'scroll_button'});for(var i=0;i<(items||[]).length;i++){var x=items[i];d.push({title:(String(cur)===String(x[1])?'● ':'')+x[0],url:setVar(key,x[1]),col_type:'scroll_button'});}d.push({col_type:'line_blank'});}
function clear(){return $('#noLoading#').lazyRule(function(){putMyVar('hanime8_sort','最新上傳');clearMyVar('hanime8_genre');clearMyVar('hanime8_date');clearMyVar('hanime8_duration');clearMyVar('hanime8_tags');clearMyVar('hanime8_broad');refreshPage(false);return 'toast://筛选已清空';});}
E.renderLibrary=function(d,page){page=Number(page||1);var s=state(),cat=s.cat||{};if(page===1){d.push(sec('公开片库','直接点条件立即刷新。左右滑动可查看该维度全部选项，不再弹二次选择框。'));row(d,'类型','hanime8_genre',cat.genres||[],s.genre);row(d,'排序','hanime8_sort',cat.sorts||[],s.sort);row(d,'日期','hanime8_date',cat.dates||[],s.date);row(d,'时长','hanime8_duration',cat.durations||[],s.duration);var hot=[['全部',''],['无码','無碼'],['中字','中文字幕'],['1080P','1080p'],['60FPS','60FPS'],['AI解码','AI解碼'],['中文配音','中文配音'],['ASMR','ASMR']];d.push({title:'▌ 标签',url:'hiker://empty',col_type:'scroll_button'});var tg=(s.tags&&s.tags[0])||'';for(var t=0;t<hot.length;t++)d.push({title:(tg===hot[t][1]?'● ':'')+hot[t][0],url:U.setSingleTag(hot[t][1]),col_type:'scroll_button'});d.push({title:'全部标签',url:H.route('hanimeVideoFilter',{section:'tags'}),col_type:'scroll_button'});d.push({col_type:'line_blank'});d.push({title:'完整分类',url:H.route('hanimeVideoFilter',{}),col_type:'text_2',extra:{lineVisible:false}});d.push({title:'清空筛选',url:clear(),col_type:'text_2',extra:{lineVisible:false}});}var r=P.publicLibrary({sort:s.sort,genre:s.genre,date:s.date,duration:s.duration,tags:s.tags,broad:s.broad,page:page}),list=r.items||[];if(page===1)d.push(sec('影片',H.summary(s)+' · '+list.length+' 部'));for(var i=0;i<list.length;i++)d.push(L.video(list[i],'library'));if(!list.length)d.push(sec('暂无结果','调整上面的筛选条件即可立即刷新。'));};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeUI10,HanimeLayout12);


/* module: apps/video/hanime1/releases/2.0.0-test.12/ui_results.js */
/* Hanime1 Test12 professional filter/results/search */
(function(C,P,E,H,L){var pv=H.pv,route=H.route,sec=H.sec,btn=H.btn,chip=H.chip;
E.videoFilterPage=function(){try{setPageTitle('影片筛选');var d=[],cat=P.filterCatalog||{},section=pv('section',''),groups=Object.keys(cat.tags||{});d.push(sec('影片筛选','所有条件都可直接点击，立即进入结果；不再需要“> / 应用筛选”。'));function one(title,key,items){if(section==='tags')return;d.push(sec(title));for(var n=0;n<(items||[]).length;n++){var o=items[n],p={};p[key]=o[1];d.push(chip(o[0],route('hanimeVideoResults',p)));}}one('影片类型','genre',cat.genres);one('排序方式','sort',cat.sorts);one('发布日期','date',cat.dates);one('影片时长','duration',cat.durations);for(var g=0;g<groups.length;g++){d.push(sec(groups[g]));var arr=cat.tags[groups[g]]||[];for(var i=0;i<arr.length;i++)d.push(chip(arr[i],route('hanimeVideoResults',{tag:arr[i]})));}setResult(d);}catch(x){setResult([{title:'分类页加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
E.videoResultsPage=function(){try{var page=Number(pv('page','1')||1),query=pv('query',''),o={genre:pv('genre',''),sort:pv('sort',''),date:pv('date',''),duration:pv('duration',''),tags:(pv('tags','')||pv('tag','')).split(',').filter(Boolean),broad:/^(1|on)$/.test(pv('broad','')),page:page},r=query?P.search({query:query,genre:o.genre,sort:o.sort,date:o.date,duration:o.duration,tags:o.tags,broad:o.broad,type:'',page:page}):P.publicLibrary(o),d=[],list=r.items||[],parts=[];if(query)parts.push('作者/关键词 · '+query);if(o.genre)parts.push(o.genre);if(o.sort)parts.push(o.sort);if(o.date)parts.push(o.date);if(o.duration)parts.push(o.duration);if(o.tags.length)parts.push(o.tags.join(' · '));var title=parts.join(' · ')||'影片结果';setPageTitle(title);d.push(sec(title,'第 '+page+' 页 · '+list.length+' 部'));d.push({title:'筛选分类',url:route('hanimeVideoFilter',{}),col_type:'text_2',extra:{lineVisible:false}});d.push({title:'返回片库',url:$('#noLoading#').lazyRule(function(){putMyVar('hanime10_tab','library');back(true);return 'hiker://empty';}),col_type:'text_2',extra:{lineVisible:false}});for(var i=0;i<list.length;i++)d.push(L.video(list[i],'results'));var prm={query:query,genre:o.genre,sort:o.sort,date:o.date,duration:o.duration,tags:o.tags.join(','),broad:o.broad?'1':''};if(page>1){prm.page=page-1;d.push(btn('‹ 上一页',route('hanimeVideoResults',prm)));}if(page<Number(r.totalPages||page)){prm.page=page+1;d.push(btn('下一页 ›',route('hanimeVideoResults',prm)));}setResult(d);}catch(x){setResult([{title:'影片结果加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
E.searchPage=function(){try{setPageTitle('搜索');var q=pv('q',getMyVar('hanime2_search_q','')),page=Number(pv('page','1')||1),d=[];d.push({title:'搜索',url:"putMyVar('hanime2_search_q',input);refreshPage(false);return 'hiker://empty';",col_type:'input',extra:{hint:'输入影片 / 作者关键词',defaultValue:q,lineVisible:false}});d.push({title:'高级分类',url:route('hanimeVideoFilter',{}),col_type:'text_center_1',extra:{lineVisible:false}});if(!q){d.push(sec('输入关键词开始搜索'));setResult(d);return;}var r=P.search({query:q,page:page}),list=r.items||[];d.push(sec('搜索结果','“'+q+'” · '+list.length+' 部'));for(var i=0;i<list.length;i++)d.push(L.video(list[i],'search'));if(page>1)d.push(btn('‹ 上一页',route('hanimeSearch',{q:q,page:page-1})));if(page<Number(r.totalPages||page))d.push(btn('下一页 ›',route('hanimeSearch',{q:q,page:page+1})));setResult(d);}catch(x){setResult([{title:'搜索失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeLayout12);


/* module: apps/video/hanime1/releases/2.0.0-test.12/ui_detail.js */
/* Hanime1 Test12 detail author action + layout */
(function(C,P,E,H,U,L){var pv=H.pv,route=H.route,sec=H.sec,chip=H.chip;
function playUrl(id){return $('#noLoading#').lazyRule(function(x){return $.require('hanime').play(x);},id);}
function playBtn(title,id,pageTitle,col){return {title:title,url:playUrl(id),col_type:col||'text_3',extra:{lineVisible:false,inheritTitle:false,pageTitle:pageTitle||title}};}
E.detail=function(){try{var id=pv('id','');if(!id)throw new Error('缺少视频 ID');var v=P.video(id),d=[],top=(v.sources&&v.sources.length)?String(v.sources[0].quality||'最高'):'待解析';setPageTitle(v.title);d.push({title:v.title,desc:[v.genre,v.views?('观看 '+v.views):'',v.upload].filter(Boolean).join('\n'),pic_url:v.cover||'',url:playUrl(id),col_type:'movie_1_vertical_pic_blur',extra:{gradient:true,lineVisible:false,inheritTitle:false,pageTitle:v.title}});d.push(playBtn('播放 · '+top,id,v.title));d.push({title:'评论'+(v.commentCount!==undefined?' · '+v.commentCount:''),url:route('hanimeComments',{id:id,title:v.title}),col_type:'text_3',extra:{lineVisible:false,pageTitle:'评论'}});d.push({title:v.download?'下载原片':'更多信息',url:v.download?('download://'+v.download):'hiker://empty',col_type:'text_3',extra:{lineVisible:false}});
if(v.artist){d.push(sec('作者'));d.push({title:v.artist,desc:'点击查看该作者作品',pic_url:v.artistAvatar||'',url:route('hanimeVideoResults',{query:v.artist}),col_type:'avatar',extra:{lineVisible:false}});}
var pl=v.playlist||[];if(pl.length>1){d.push(sec('选集 · '+pl.length,'点任意一集直接播放'));for(var p=0;p<pl.length;p++){var x=pl[p],sel=String(x.id)===String(id),lab=(sel?'▶ ':'')+U.epLabel(x,p);d.push(playBtn(lab,x.id,x.title||v.title,'scroll_button'));}d.push({col_type:'line_blank'});}
d.push(sec('作品信息'));if(v.genre)d.push(chip('类型 · '+v.genre,route('hanimeVideoResults',{genre:v.genre})));if(v.views)d.push(chip('观看 · '+v.views,'hiker://empty'));if(v.upload)d.push(chip('上传 · '+v.upload,'hiker://empty'));if(v.duration)d.push(chip('时长 · '+v.duration,'hiker://empty'));
if(v.tags&&v.tags.length){d.push(sec('内容标签'));for(var i=0;i<Math.min(12,v.tags.length);i++){var tg=v.tags[i];d.push(chip(tg.name+(tg.count?' · '+tg.count:''),route('hanimeVideoResults',{tag:tg.name})));}if(v.tags.length>12)d.push(chip('全部标签 · '+v.tags.length,route('hanimeVideoFilter',{section:'tags'})));}
if(v.caption)d.push({title:'简介',desc:v.caption,url:'hiker://empty',col_type:'long_text',extra:{lineVisible:false,textSize:16}});if(v.sources&&v.sources.length)d.push(sec('画质','默认最高画质 · '+v.sources.map(function(s){return s.quality||'默认';}).join(' / ')));if(v.related&&v.related.length){d.push(sec('相关推荐',v.related.length+' 部'));for(var j=0;j<v.related.length;j++)d.push(L.video(v.related[j],'related'));}setResult(d);}catch(x){setResult([{title:'详情加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeUI10,HanimeLayout12);


/* module: apps/video/hanime1/releases/2.0.0-test.12/ui_comments.js */
/* Hanime1 Test12 comment cards */
(function(C,P,E,H){var pv=H.pv,route=H.route,sec=H.sec,btn=H.btn;
function compose(id,logged){return logged?('input://'+JSON.stringify({value:'',hint:'写下你的评论',js:"if(!input)return 'toast://评论不能为空';try{$.require('hanime').provider().postComment('"+id+"',input);refreshPage(false);return 'toast://评论已发布';}catch(e){return 'toast://'+String(e.message||e);}"})):route('hanimeLogin',{});}
function card(d,c){var meta=[c.time,c.replyCount?c.replyCount+' 回复':''].filter(Boolean).join(' · ');d.push({title:c.user||'匿名用户',desc:meta,pic_url:c.avatar||'',url:c.id?route('hanimeReplies',{id:c.id,user:c.user}):'hiker://empty',col_type:'avatar',extra:{lineVisible:false}});d.push({title:c.content||'',url:c.id?route('hanimeReplies',{id:c.id,user:c.user}):'hiker://empty',col_type:'long_text',extra:{lineVisible:false,textSize:16}});if(c.replyCount)d.push({title:'查看 '+c.replyCount+' 条回复 ›',url:route('hanimeReplies',{id:c.id,user:c.user}),col_type:'text_1',extra:{lineVisible:false}});d.push({col_type:'line'});}
E.commentsPage=function(){try{var id=pv('id',''),t=pv('title','视频'),r=P.comments(id),d=[],logged=false,page=Number(pv('page','1')||1),size=12;try{logged=!!P.profile();}catch(e){}setPageTitle('评论');d.push(sec(t,'已加载 '+r.items.length+' 条主评论 · 第 '+page+' 页'));d.push(btn(logged?'发表评论':'登录后发表评论',compose(id,logged),'text_center_1'));var start=(page-1)*size,end=Math.min(r.items.length,start+size);for(var i=start;i<end;i++)card(d,r.items[i]);if(page>1)d.push(btn('‹ 上一页',route('hanimeComments',{id:id,title:t,page:page-1})));if(end<r.items.length)d.push(btn('下一页 ›',route('hanimeComments',{id:id,title:t,page:page+1})));setResult(d);}catch(x){setResult([{title:'评论加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
E.repliesPage=function(){try{var id=pv('id',''),u=pv('user','回复'),a=P.replies(id),d=[],logged=false;try{logged=!!P.profile();}catch(e){}setPageTitle(u+' · 回复');d.push(sec(u,'共 '+a.length+' 条回复'));d.push(btn(logged?'回复此评论':'登录后回复',logged?('input://'+JSON.stringify({value:'',hint:'输入回复内容',js:"if(!input)return 'toast://回复不能为空';try{$.require('hanime').provider().replyComment('"+id+"',input);refreshPage(false);return 'toast://回复已发布';}catch(e){return 'toast://'+String(e.message||e);}"})):route('hanimeLogin',{}),'text_center_1'));for(var i=0;i<a.length;i++)card(d,a[i]);if(!a.length)d.push(sec('暂无回复'));setResult(d);}catch(x){setResult([{title:'回复加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9);


/* module: apps/video/hanime1/releases/2.0.0-test.12/ui_login.js */
/* Hanime1 Test12 X5 bridge login */
(function(C,P,E,H){var route=H.route,sec=H.sec,btn=H.btn;
function consume(){var raw='';try{raw=getVar('hanime12_web_cookie','');}catch(e){}if(!raw)return null;try{var a=P.importCookie(raw);clearVar('hanime12_web_cookie');clearVar('hanime12_web_ready');return a;}catch(e){return null;}}
E.loginPage=function(){try{var d=[],base=C.resolveHost(false),profile=null,captured=consume();if(captured)profile=captured;else try{profile=P.profile();}catch(e){}setPageTitle('登录 Hanime1');if(profile){d.push(sec('已登录 · '+profile.name,profile.email||('账号 ID '+profile.id)));d.push(btn('进入账号中心',route('hanimeAccount',{}),'text_center_1'));d.push(btn('重新登录',$('#noLoading#').lazyRule(function(){clearVar('hanime12_web_cookie');clearVar('hanime12_web_ready');$.require('hanime').core().useBrowserSession();refreshPage(false);return 'hiker://empty';}),'text_center_1'));setResult(d);return;}
try{clearVar('hanime12_web_ready');}catch(z){}d.push(sec('网页登录','直接使用 Hanime1 官网。登录成功后，网页桥接会读取当前真实 Cookie（包括 HttpOnly）并自动回传规则侧。'));var js="try{var c=fy_bridge_app.getCookie('')||'';fy_bridge_app.putVar('hanime12_web_cookie',c);fy_bridge_app.putVar('hanime12_web_url',location.href);if(location.pathname!='/login'&&c.indexOf('hanime1_session=')>=0&&fy_bridge_app.getVar('hanime12_web_ready')!=='1'){fy_bridge_app.putVar('hanime12_web_ready','1');fy_bridge_app.refreshPage(true);}}catch(e){}";d.push({title:'Hanime1 官网登录',url:base+'/login',desc:'list&&screen-260',col_type:'x5_webview_single',extra:{canBack:true,ua:C.ua,showProgress:true,imgLongClick:false,js:js,jsLoadingInject:true}});d.push(btn('手动同步一次',$('#noLoading#').lazyRule(function(){var raw=getVar('hanime12_web_cookie','');if(!raw)return 'toast://网页 Cookie 尚未回传，请先在上方完成登录';try{var a=$.require('hanime').provider().importCookie(raw);clearVar('hanime12_web_cookie');clearVar('hanime12_web_ready');refreshPage(false);return 'toast://登录成功 · '+a.name;}catch(e){return 'toast://'+String(e.message||e);}}),'text_center_1'));d.push(sec('Cookie 登录 · 备用','如果网页桥接仍被当前内核限制，可直接粘贴已登录 Cookie；程序不保存密码。'));d.push(btn('粘贴 Cookie 登录','input://'+JSON.stringify({value:'',hint:'粘贴 Hanime1 已登录 Cookie',js:"if(!input)return 'toast://Cookie 为空';try{var a=$.require('hanime').provider().importCookie(input);refreshPage(false);return 'toast://已导入 '+a.name;}catch(e){return 'toast://'+String(e.message||e);}"}),'text_center_1'));setResult(d);}catch(x){setResult([{title:'登录页失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9);


/* module: apps/video/hanime1/releases/2.0.0-test.12/ui_comic.js */
/* Hanime1 Test12 comic list layout */
(function(C,P,E,H,L){var pv=H.pv,route=H.route,sec=H.sec,btn=H.btn;
E.comicBrowse=function(){try{var path=pv('path','/comics'),page=Number(pv('page','1')||1),r=P.comicBrowse(path,page),d=[];setPageTitle('漫画列表');d.push({title:'漫画分类',url:route('hanimeComicFilter',{}),col_type:'text_center_1',extra:{lineVisible:false}});d.push(sec('漫画结果','第 '+page+' 页 · '+(r.items||[]).length+' 部'));for(var i=0;i<(r.items||[]).length;i++)d.push(L.comic(r.items[i],'comicList'));if(page>1)d.push(btn('‹ 上一页',route('hanimeComicBrowse',{path:path,page:page-1})));if(page<Number(r.totalPages||page))d.push(btn('下一页 ›',route('hanimeComicBrowse',{path:path,page:page+1})));setResult(d);}catch(x){setResult([{title:'漫画列表失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeLayout12);


/* module: apps/video/hanime1/releases/2.0.0-test.12/ui_settings.js */
/* Hanime1 Test12 settings + layout page + build marker */
(function(C,P,E,H,L){var route=H.route,sec=H.sec,btn=H.btn;
function layoutRow(d,title,area){d.push(sec(title,'当前 · '+L.name(area)));for(var i=0;i<L.options.length;i++){var x=L.options[i],on=L.get(area)===x[1];d.push({title:(on?'● ':'')+x[0],url:L.setUrl(area,x[1]),col_type:'scroll_button'});}d.push({col_type:'line_blank'});}
E.layoutSettingsPage=function(){try{setPageTitle('页面封面布局');var d=[];d.push(sec('页面封面布局','每个页面独立设置，修改后立即生效。'));layoutRow(d,'推荐首页','home');layoutRow(d,'公开片库','library');layoutRow(d,'搜索结果','search');layoutRow(d,'分类结果','results');layoutRow(d,'详情相关推荐','related');layoutRow(d,'漫画首页','comicHome');layoutRow(d,'漫画列表','comicList');d.push(btn('恢复默认排版',L.resetUrl(),'text_center_1'));setResult(d);}catch(x){setResult([{title:'布局设置失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
E.renderSettings=function(d){var st=C.state(),acc=C.activeAccount();d.push(sec('账号',acc?(acc.name+(acc.email?' · '+acc.email:'')):'未登录'));d.push(btn(acc?'账号中心':'登录 Hanime1',acc?route('hanimeAccount',{}):route('hanimeLogin',{})));d.push(sec('界面','每个主要页面可独立设置封面列数和图文排版。'));d.push(btn('页面封面布局',route('hanimeLayoutSettings',{}),'text_center_1'));d.push(sec('网络','当前线路 · '+st.base));d.push(btn('重新检测线路',$('#noLoading#').lazyRule(function(){clearItem('hanime2_active_host');clearItem('hanime2_host_ts');try{var h=$.require('hanime').core().resolveHost(true);refreshPage(false);return 'toast://当前线路 '+h;}catch(e){return 'toast://'+String(e.message||e);}})));d.push(btn('浏览器验证',route('hanimeVerify',{url:st.base})));d.push(sec('测试版本','2.0.0-test.12 · Build 20012'));d.push(btn('检查远程更新',$('#noLoading#').lazyRule(function(){try{var r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});return 'toast://'+(r.hasUpdate?'发现新测试版 '+r.latest.version:'当前已是最新测试版');}catch(e){return 'toast://'+String(e.message||e);}})));d.push(btn('更新测试版',$('#noLoading#').lazyRule(function(){try{var r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok&&r.changed){refreshPage(false);return 'toast://已更新到 '+r.current.version;}return 'toast://'+(r.error||'暂无更新');}catch(e){return 'toast://'+String(e.message||e);}})));d.push(btn('回退上一测试版',$('#noLoading#').lazyRule(function(){try{var r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://已回退 '+r.current.version;}return 'toast://'+r.error;}catch(e){return 'toast://'+String(e.message||e);}})));};
E.build='2.0.0-test.12';P.build='2.0.0-test.12';C.build='2.0.0-test.12';
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeLayout12);


/* module: apps/video/hanime1/releases/2.0.0-test.16/patch_creator.js */
/* Hanime1 Test16: safe creator/uploader detail enhancement */
(function(C,P,E,H,U,L){
var oldVideo=P.video;
function clean(v){return C.clean(String(v==null?'':v));}
function text(n,s){try{return clean(pdfh(n,s)||'');}catch(e){return '';}}
function attr(n,s){try{return String(pdfh(n,s)||'').trim();}catch(e){return '';}}
function abs(base,u){return u?C.abs(base,u):'';}
function userId(href){
  var s=String(href||''),k='/user/',i=s.indexOf(k),out='',c='';
  if(i<0)return '';
  s=s.slice(i+k.length);
  for(var n=0;n<s.length;n++){
    c=s.charAt(n);
    if(c>='0'&&c<='9')out+=c;else break;
  }
  return out;
}
function imageOk(u){
  var s=String(u||'').toLowerCase();
  if(!s)return false;
  if(s.indexOf('data:image')===0)return false;
  if(s.indexOf('placeholder')>=0)return false;
  if(s.indexOf('loading')>=0)return false;
  if(s.indexOf('spinner')>=0)return false;
  if(s.indexOf('transparent')>=0)return false;
  return true;
}
function firstImg(base,h,list){
  for(var i=0;i<list.length;i++){
    var u=attr(h,list[i]);
    if(imageOk(u))return abs(base,u);
  }
  return '';
}
P.video=function(id){
  var v=oldVideo(id),h=String(v.raw||''),base=v.base||C.resolveHost(false),dp='';
  try{dp=pdfh(h,'.video-description-panel&&Html')||h;}catch(e){dp=h;}
  var artistName=clean(v.artist||text(h,'#video-artist-name&&Text'));
  var artistAvatar=firstImg(base,h,['#video-user-avatar&&src','#video-user-avatar + img&&src','#video-artist-name&&parent&&img&&src']);
  if(!artistAvatar&&imageOk(v.artistAvatar))artistAvatar=v.artistAvatar;
  var uploaderHref=attr(dp,'a[href*=user]&&href');
  var uploaderName=text(dp,'a[href*=user] span&&Text')||text(dp,'a[href*=user]&&Text');
  var uploaderAvatar=firstImg(base,dp,['a[href*=user] img&&src','img&&src']);
  if(uploaderName===artistName&&uploaderHref==='')uploaderName='';
  v.artist=artistName;
  v.artistAvatar=artistAvatar;
  v.uploader={id:userId(uploaderHref),name:uploaderName,avatar:uploaderAvatar,href:abs(base,uploaderHref)};
  return v;
};
function playUrl(id){return $('#noLoading#').lazyRule(function(x){return $.require('hanime').play(x);},id);}
function playBtn(title,id,pageTitle,col){return {title:title,url:playUrl(id),col_type:col||'text_3',extra:{lineVisible:false,inheritTitle:false,pageTitle:pageTitle||title}};}
E.detail=function(){
  try{
    var id=H.pv('id','');
    if(!id)throw new Error('缺少视频 ID');
    var v=P.video(id),d=[],top=(v.sources&&v.sources.length)?String(v.sources[0].quality||'最高'):'待解析';
    setPageTitle(v.title);
    d.push({title:v.title,desc:[v.genre,v.views?('观看 '+v.views):'',v.upload].filter(Boolean).join(' · '),pic_url:v.cover||'',url:playUrl(id),col_type:'movie_1_vertical_pic_blur',extra:{gradient:true,lineVisible:false,inheritTitle:false,pageTitle:v.title}});
    d.push(playBtn('播放 · '+top,id,v.title));
    d.push({title:'评论'+(v.commentCount!==undefined?' · '+v.commentCount:''),url:H.route('hanimeComments',{id:id,title:v.title}),col_type:'text_3',extra:{lineVisible:false,pageTitle:'评论'}});
    d.push({title:v.download?'下载原片':'更多信息',url:v.download?('download://'+v.download):'hiker://empty',col_type:'text_3',extra:{lineVisible:false}});
    var pl=v.playlist||[];
    if(pl.length>1){
      d.push(H.sec('选集 · '+pl.length,'点任意一集直接播放'));
      for(var p=0;p<pl.length;p++){
        var x=pl[p],sel=String(x.id)===String(id),lab=(sel?'▶ ':'')+U.epLabel(x,p);
        d.push(playBtn(lab,x.id,x.title||v.title,'scroll_button'));
      }
      d.push({col_type:'line_blank'});
    }
    if(v.artist||(v.uploader&&v.uploader.name)){
      d.push(H.sec('作者与上传者','官网将作品作者与实际上传账号分开显示'));
      if(v.artist)d.push({title:v.artist,desc:'作者 · 点击查看该作者作品',pic_url:v.artistAvatar||'',url:H.route('hanimeVideoResults',{query:v.artist}),col_type:'avatar',extra:{lineVisible:false}});
      if(v.uploader&&v.uploader.name)d.push({title:v.uploader.name,desc:'上传者 · 点击查看该上传者作品',pic_url:v.uploader.avatar||'',url:H.route('hanimeVideoResults',{query:v.uploader.name}),col_type:'avatar',extra:{lineVisible:false}});
    }
    d.push(H.sec('作品信息'));
    if(v.genre)d.push(H.chip('类型 · '+v.genre,H.route('hanimeVideoResults',{genre:v.genre})));
    if(v.views)d.push(H.chip('观看 · '+v.views,'hiker://empty'));
    if(v.upload)d.push(H.chip('上传 · '+v.upload,'hiker://empty'));
    if(v.duration)d.push(H.chip('时长 · '+v.duration,'hiker://empty'));
    if(v.tags&&v.tags.length){
      d.push(H.sec('内容标签'));
      for(var i=0;i<Math.min(12,v.tags.length);i++){
        var tg=v.tags[i];
        d.push(H.chip(tg.name+(tg.count?' · '+tg.count:''),H.route('hanimeVideoResults',{tag:tg.name})));
      }
      if(v.tags.length>12)d.push(H.chip('全部标签 · '+v.tags.length,H.route('hanimeVideoFilter',{section:'tags'})));
    }
    if(v.caption)d.push({title:'简介',desc:v.caption,url:'hiker://empty',col_type:'long_text',extra:{lineVisible:false,textSize:16}});
    if(v.sources&&v.sources.length)d.push(H.sec('画质','默认最高画质 · '+v.sources.map(function(s){return s.quality||'默认';}).join(' / ')));
    if(v.related&&v.related.length){
      d.push(H.sec('相关推荐',v.related.length+' 部'));
      for(var j=0;j<v.related.length;j++)d.push(L.video(v.related[j],'related'));
    }
    setResult(d);
  }catch(x){setResult([{title:'详情加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}
};
HanimePages.build='2.0.0-test.16';
HanimeCore.build='2.0.0-test.16';
HanimeProvider.build='2.0.0-test.16';
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeUI10,HanimeLayout12);


/* module: apps/video/hanime1/releases/2.0.0-test.17/patch_creator.js */
/* Hanime1 Test17: creator avatar fallback + uploader public uploads */
(function(C,P,E,H,U,L){
var oldVideo=P.video;
var oldResults=E.videoResultsPage;
function clean(v){return C.clean(String(v==null?'':v));}
function nodes(h,s){try{return pdfa(String(h||''),s)||[];}catch(e){return [];}}
function text(h,s){try{return clean(pdfh(h,s)||'');}catch(e){return '';}}
function attr(h,s){try{return String(pdfh(h,s)||'').trim();}catch(e){return '';}}
function firstText(h,a){for(var i=0;i<a.length;i++){var v=text(h,a[i]);if(v)return v;}return '';}
function firstAttr(h,a){for(var i=0;i<a.length;i++){var v=attr(h,a[i]);if(v)return v;}return '';}
function goodImg(u){var s=String(u||'').toLowerCase();if(!s)return false;if(s.indexOf('data:image')===0)return false;if(s.indexOf('placeholder')>=0)return false;if(s.indexOf('loading')>=0)return false;if(s.indexOf('spinner')>=0)return false;if(s.indexOf('transparent')>=0)return false;if(s.indexOf('blank.')>=0)return false;return true;}
function abs(base,u){return u?C.abs(base,u):'';}
function img(h,base){var a=['img&&data-src','img&&src','img&&data-srcset','img&&srcset'];for(var i=0;i<a.length;i++){var v=attr(h,a[i]);if(v&&v.indexOf(',')>0)v=v.split(',')[0].split(' ')[0];if(goodImg(v))return abs(base,v);}return '';}
function videoId(u){var s=String(u||''),p=s.indexOf('v='),out='',c='';if(p<0)return '';s=s.slice(p+2);for(var i=0;i<s.length;i++){c=s.charAt(i);if(c>='0'&&c<='9')out+=c;else break;}return out;}
function card(n,base){var box=n,href=firstAttr(box,['a[href*=watch]&&href','a.video-link&&href','href']),title=firstText(box,['.title&&Text','.video-title&&Text','.home-rows-videos-title&&Text','img&&alt']),pic=firstAttr(box,['img.main-thumb&&data-src','img.main-thumb&&src','img&&data-src','img&&src']);if(!href){try{box=pdfh(n,'parent&&Html')||n;}catch(e){}href=firstAttr(box,['a[href*=watch]&&href','a.video-link&&href']);if(!title)title=firstText(box,['.title&&Text','.video-title&&Text','.home-rows-videos-title&&Text','img&&alt']);if(!pic)pic=firstAttr(box,['img.main-thumb&&data-src','img.main-thumb&&src','img&&data-src','img&&src']);}var id=videoId(href);if(!id)return null;return {id:id,title:title||('影片 '+id),url:abs(base,href),img:abs(base,pic),artist:firstText(box,['.subtitle a&&Text','.meta-author a&&Text','.subtitle&&Text']),views:firstText(box,['.stats-container .stat-item&&Text','.card-mobile-meta&&Text']),duration:firstText(box,['.duration&&Text','.card-mobile-duration&&Text'])};}
function cards(h,base){var out=[],seen={},sets=['div.horizontal-card','div[class^=video-item-container]','.home-rows-videos-wrapper > *','a[href*=watch]'];for(var s=0;s<sets.length;s++){var a=nodes(h,sets[s]);for(var i=0;i<a.length;i++){var x=card(a[i],base);if(x&&x.id&&!seen[x.id]){seen[x.id]=1;out.push(x);}}}return out;}
function pageCount(h,def){var total=Number(def||1),a=nodes(h,'ul.pagination li.page-item a.page-link');for(var i=0;i<a.length;i++){var n=parseInt(text(a[i],'Text'),10);if(n>total)total=n;}return total;}
function findVideoTab(h,id){var a=nodes(h,'a[href]');for(var i=0;i<a.length;i++){var t=clean(text(a[i],'Text')),u=attr(a[i],'href');if(!u||u.indexOf('/user/'+id)<0)continue;if(t.indexOf('影片')>=0||t.indexOf('视频')>=0||t.toLowerCase().indexOf('videos')>=0)return u;}return '';}

P.userUploads17=function(id,name,page){id=String(id||'');if(!id)throw new Error('缺少上传者 ID');var base=C.resolveHost(false),p=Number(page||1),home=base+'/user/'+id,r=C.get(C.query(home,{page:p}),{base:base,referer:base+'/',timeout:18000});if(r&&r.challenge)throw new Error('NEED_VERIFY|'+home+'|上传者主页');if(!r||Number(r.statusCode||0)>=400)throw new Error('上传者主页请求失败：HTTP '+Number((r&&r.statusCode)||0));var h=String(r.body||''),list=cards(h,base),tab=findVideoTab(h,id),avatar=firstAttr(h,['.profile-avatar-wrapper img&&src','#user-modal-dp-wrapper img&&src','img#playlist-avatar&&src']),display=firstText(h,['.profile-display-name&&Text','#user-modal-name&&Text','h1&&Text'])||name||('用户 '+id),total=pageCount(h,p);if(!list.length&&tab){var u=abs(base,tab),rr=C.get(C.query(u,{page:p}),{base:base,referer:home,timeout:18000});if(rr&&rr.body){h=String(rr.body);list=cards(h,base);total=pageCount(h,p);if(!avatar)avatar=firstAttr(h,['.profile-avatar-wrapper img&&src','#user-modal-dp-wrapper img&&src','img#playlist-avatar&&src']);}}return {id:id,name:display,avatar:abs(base,avatar),items:list,page:p,totalPages:total,url:home};};
E.videoResultsPage=function(){var uid=H.pv('userId','');if(!uid)return oldResults();try{var page=Number(H.pv('page','1')||1),name=H.pv('userName',''),r=P.userUploads17(uid,name,page),d=[],list=r.items||[];setPageTitle('上传者 · '+r.name);d.push(H.sec('上传者 · '+r.name,'第 '+page+' 页 · '+list.length+' 部'));if(r.avatar)d.push({title:r.name,desc:'上传者公开主页',pic_url:r.avatar,url:r.url,col_type:'avatar',extra:{lineVisible:false}});for(var i=0;i<list.length;i++)d.push(L.video(list[i],'results'));if(page>1)d.push(H.btn('‹ 上一页',H.route('hanimeVideoResults',{userId:uid,userName:r.name,page:page-1})));if(page<Number(r.totalPages||page))d.push(H.btn('下一页 ›',H.route('hanimeVideoResults',{userId:uid,userName:r.name,page:page+1})));setResult(d);}catch(x){setResult([{title:'上传者作品加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
E.detail=(function(oldDetail){return function(){try{var id=H.pv('id','');if(!id)throw new Error('缺少视频 ID');var v=P.video(id),d=[],top=(v.sources&&v.sources.length)?String(v.sources[0].quality||'最高'):'待解析';setPageTitle(v.title);d.push({title:v.title,desc:[v.genre,v.views?('观看 '+v.views):'',v.upload].filter(Boolean).join(' · '),pic_url:v.cover||'',url:$('#noLoading#').lazyRule(function(x){return $.require('hanime').play(x);},id),col_type:'movie_1_vertical_pic_blur',extra:{gradient:true,lineVisible:false,inheritTitle:false,pageTitle:v.title}});d.push({title:'播放 · '+top,url:$('#noLoading#').lazyRule(function(x){return $.require('hanime').play(x);},id),col_type:'text_3',extra:{lineVisible:false}});d.push({title:'评论'+(v.commentCount!==undefined?' · '+v.commentCount:''),url:H.route('hanimeComments',{id:id,title:v.title}),col_type:'text_3',extra:{lineVisible:false,pageTitle:'评论'}});d.push({title:v.download?'下载原片':'更多信息',url:v.download?('download://'+v.download):'hiker://empty',col_type:'text_3',extra:{lineVisible:false}});var pl=v.playlist||[];if(pl.length>1){d.push(H.sec('选集 · '+pl.length,'点任意一集直接播放'));for(var p=0;p<pl.length;p++){var x=pl[p],sel=String(x.id)===String(id),lab=(sel?'▶ ':'')+U.epLabel(x,p);d.push({title:lab,url:$('#noLoading#').lazyRule(function(xid){return $.require('hanime').play(xid);},x.id),col_type:'scroll_button',extra:{lineVisible:false,inheritTitle:false,pageTitle:x.title||v.title}});}d.push({col_type:'line_blank'});}if(v.artist||(v.uploader&&v.uploader.name)){d.push(H.sec('作者与上传者','作者用于作品搜索；上传者进入其公开上传主页'));if(v.artist)d.push({title:v.artist,desc:'作者 · 点击查看该作者作品',pic_url:v.artistAvatar||'',url:H.route('hanimeVideoResults',{query:v.artist}),col_type:'avatar',extra:{lineVisible:false}});if(v.uploader&&v.uploader.name)d.push({title:v.uploader.name,desc:'上传者 · 点击查看公开上传作品',pic_url:v.uploader.avatar||'',url:H.route('hanimeVideoResults',{userId:v.uploader.id||'',userName:v.uploader.name}),col_type:'avatar',extra:{lineVisible:false}});}d.push(H.sec('作品信息'));if(v.genre)d.push(H.chip('类型 · '+v.genre,H.route('hanimeVideoResults',{genre:v.genre})));if(v.views)d.push(H.chip('观看 · '+v.views,'hiker://empty'));if(v.upload)d.push(H.chip('上传 · '+v.upload,'hiker://empty'));if(v.duration)d.push(H.chip('时长 · '+v.duration,'hiker://empty'));if(v.tags&&v.tags.length){d.push(H.sec('内容标签'));for(var i=0;i<Math.min(12,v.tags.length);i++){var tg=v.tags[i];d.push(H.chip(tg.name+(tg.count?' · '+tg.count:''),H.route('hanimeVideoResults',{tag:tg.name})));}if(v.tags.length>12)d.push(H.chip('全部标签 · '+v.tags.length,H.route('hanimeVideoFilter',{section:'tags'})));}if(v.caption)d.push({title:'简介',desc:v.caption,url:'hiker://empty',col_type:'long_text',extra:{lineVisible:false,textSize:16}});if(v.sources&&v.sources.length)d.push(H.sec('画质','默认最高画质 · '+v.sources.map(function(s){return s.quality||'默认';}).join(' / ')));if(v.related&&v.related.length){d.push(H.sec('相关推荐',v.related.length+' 部'));for(var j=0;j<v.related.length;j++)d.push(L.video(v.related[j],'related'));}setResult(d);}catch(e){try{return oldDetail();}catch(z){setResult([{title:'详情加载失败',desc:String(e.message||e),url:'hiker://empty',col_type:'text_center_1'}]);}}};})(E.detail);
HanimePages.build='2.0.0-test.17';HanimeCore.build='2.0.0-test.17';HanimeProvider.build='2.0.0-test.17';
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeUI10,HanimeLayout12);


/* module: apps/video/hanime1/releases/2.0.0-test.23/patch_avatar_xpath.js */
/* Hanime1 Test23: built-in XPath avatar parser + visible runtime/diagnostic settings */
(function(C,P,E,H,L){
var BUILD='2.0.0-test.23';
var BUILDNO=20023;
var KEY_LAST_VIDEO='hanime_avatar_last_video23';
var KEY_LAST_REPLY='hanime_avatar_last_reply23';
var KEY_DIAG='hanime_avatar_diag23_result';
var oldVideo=P.video;
var oldComments=P.comments;
var oldReplies=P.replies;
var oldSearch=P.search;
function clean(v){return C.clean(String(v==null?'':v));}
function xa(html,path){
  try{
    if(typeof xpathArray==='function')return xpathArray(String(html||''),path)||[];
    if(typeof xpa==='function')return xpa(String(html||''),path)||[];
  }catch(e){}
  return [];
}
function first(a){return a&&a.length?String(a[0]||'').replace(/&amp;/g,'&').trim():'';}
function abs(base,u){u=String(u||'').replace(/&amp;/g,'&').trim();return u?C.abs(base,u):'';}
function jsonPart(body,key){try{var j=JSON.parse(String(body||''));if(j&&typeof j[key]==='string')return j[key];}catch(e){}return String(body||'');}
function mainAvatarUrls(body,base){
  var a=xa(body,'//*[@id="comment-start"]/*[position() mod 4 = 1]//img[1]/@src'),out=[];
  for(var i=0;i<a.length;i++){var u=abs(base,a[i]);if(u)out.push(u);}
  return out;
}
function replyAvatarUrls(body,base){
  var a=xa(body,'//div[starts-with(@id,"reply-start")]/*[position() mod 2 = 1]//img[1]/@src'),out=[];
  for(var i=0;i<a.length;i++){var u=abs(base,a[i]);if(u)out.push(u);}
  return out;
}
function artistXPath(raw,base){
  var paths=[
    '//*[@id="video-user-avatar"]/following-sibling::img[1]/@src',
    '//*[@id="video-user-avatar"]/@src',
    '//div[contains(@class,"video-description-panel")]//a[contains(@href,"/user/")]//img[1]/@src'
  ];
  for(var i=0;i<paths.length;i++){var u=abs(base,first(xa(raw,paths[i])));if(u)return u;}
  return '';
}
function artistSearch(name,base){
  name=clean(name);if(!name)return '';
  try{
    var r=oldSearch({query:name,type:'artist',page:1}),a=(r&&r.artists)||[];
    for(var i=0;i<a.length;i++)if(clean(a[i].title)===name&&a[i].img)return abs(base,a[i].img);
  }catch(e){}
  return '';
}
var DIAG={build:BUILD,videoId:'',artist:'',artistMethod:'none',artistUrl:'',commentItems:0,commentXPath:0,commentApplied:0,replyId:'',replyItems:0,replyXPath:0,replyApplied:0,xpathAvailable:false};
P.video=function(id){
  if(id){setItem(KEY_LAST_VIDEO,String(id));DIAG.videoId=String(id);}
  var v=oldVideo(id),base=(v&&v.base)||C.resolveHost(false),u='';
  DIAG.xpathAvailable=(typeof xpathArray==='function'||typeof xpa==='function');
  DIAG.artist=v&&v.artist||'';DIAG.artistMethod='none';DIAG.artistUrl='';
  if(v){
    u=artistXPath(String(v.raw||''),base);
    if(u)DIAG.artistMethod='xpath-detail';
    if(!u)u=v.artistAvatar||'';
    if(u){v.artistAvatar=u;DIAG.artistUrl=u;}else v.artistAvatar='';
  }
  return v;
};
P.comments=function(videoId){
  var r=oldComments(videoId),items=(r&&r.items)||[];
  DIAG.videoId=String(videoId||DIAG.videoId||'');DIAG.commentItems=items.length;DIAG.commentXPath=0;DIAG.commentApplied=0;
  if(!items.length)return r;
  var base=C.resolveHost(false);
  try{
    var x=C.get(C.query(base+'/loadComment',{type:'video',id:videoId}),{base:base,referer:base+'/watch?v='+videoId,timeout:16000});
    if(x&&!x.challenge&&Number(x.statusCode||0)<400){
      var body=jsonPart(x.body,'comments'),pics=mainAvatarUrls(body,base);
      DIAG.commentXPath=pics.length;
      if(pics.length===items.length){for(var i=0;i<items.length;i++){items[i].avatar=pics[i];DIAG.commentApplied++;}}
    }
  }catch(e){DIAG.commentError=String(e.message||e);}
  return r;
};
P.replies=function(commentId){
  if(commentId){setItem(KEY_LAST_REPLY,String(commentId));DIAG.replyId=String(commentId);}
  var a=oldReplies(commentId)||[];
  DIAG.replyItems=a.length;DIAG.replyXPath=0;DIAG.replyApplied=0;
  if(!a.length)return a;
  var base=C.resolveHost(false);
  try{
    var x=C.get(C.query(base+'/loadReplies',{id:commentId}),{base:base,referer:base+'/',timeout:16000});
    if(x&&!x.challenge&&Number(x.statusCode||0)<400){
      var body=jsonPart(x.body,'replies'),pics=replyAvatarUrls(body,base);
      DIAG.replyXPath=pics.length;
      if(pics.length===a.length){for(var i=0;i<a.length;i++){a[i].avatar=pics[i];DIAG.replyApplied++;}}
    }
  }catch(e){DIAG.replyError=String(e.message||e);}
  return a;
};
function diag(videoId){
  videoId=String(videoId||getItem(KEY_LAST_VIDEO,''));
  if(videoId){try{P.video(videoId);}catch(e){DIAG.videoError=String(e.message||e);}try{P.comments(videoId);}catch(e2){DIAG.commentError=String(e2.message||e2);}}
  var rid=getItem(KEY_LAST_REPLY,'');if(rid){try{P.replies(rid);}catch(e3){DIAG.replyError=String(e3.message||e3);}}
  var out=JSON.parse(JSON.stringify(DIAG));setItem(KEY_DIAG,JSON.stringify(out));return out;
}
function summary(x){
  var a=[];a.push('运行 '+String(x.build||BUILD));a.push('XPath '+(x.xpathAvailable?'可用':'不可用'));a.push('视频 '+String(x.videoId||'-'));
  a.push('作者 '+String(x.artist||'-')+' / '+String(x.artistMethod||'none')+' / '+(x.artistUrl?'已取URL':'无URL'));
  a.push('主评论 items '+Number(x.commentItems||0)+' / XPath头像 '+Number(x.commentXPath||0)+' / 已应用 '+Number(x.commentApplied||0));
  a.push('回复 items '+Number(x.replyItems||0)+' / XPath头像 '+Number(x.replyXPath||0)+' / 已应用 '+Number(x.replyApplied||0));
  if(x.commentError)a.push('评论错误 '+x.commentError);if(x.replyError)a.push('回复错误 '+x.replyError);if(x.videoError)a.push('作者错误 '+x.videoError);return a.join('\n');
}
P.avatarDiagnostic23=diag;P.avatarDiagnostic23Summary=summary;
E.renderSettings=function(d){
  var st=C.state(),acc=C.activeAccount();
  d.push(H.sec('运行版本',BUILD+' · Build '+BUILDNO));
  d.push(H.btn('重新加载当前测试版',$('#noLoading#').lazyRule(function(){try{var r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});refreshPage(false);return 'toast://'+(r.ok?'当前测试版已重新加载':(r.error||'重新加载失败'));}catch(e){return 'toast://'+String(e.message||e);}}),'text_center_1'));
  d.push(H.sec('账号',acc?(acc.name+(acc.email?' · '+acc.email:'')):'未登录'));
  d.push(H.btn(acc?'账号中心':'登录 Hanime1',acc?H.route('hanimeAccount',{}):H.route('hanimeLogin',{})));
  d.push(H.sec('界面','每个主要页面可独立设置封面列数和图文排版。'));
  d.push(H.btn('页面封面布局',H.route('hanimeLayoutSettings',{}),'text_center_1'));
  d.push(H.sec('网络','当前线路 · '+st.base));
  d.push(H.btn('重新检测线路',$('#noLoading#').lazyRule(function(){clearItem('hanime2_active_host');clearItem('hanime2_host_ts');try{var h=$.require('hanime').core().resolveHost(true);refreshPage(false);return 'toast://当前线路 '+h;}catch(e){return 'toast://'+String(e.message||e);}})));
  d.push(H.btn('浏览器验证',H.route('hanimeVerify',{url:st.base})));
  d.push(H.sec('测试版本',BUILD+' · Build '+BUILDNO));
  d.push(H.btn('检查远程更新',$('#noLoading#').lazyRule(function(){try{var r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});return 'toast://'+(r.hasUpdate?'发现新测试版 '+r.latest.version:'当前已是最新测试版');}catch(e){return 'toast://'+String(e.message||e);}})));
  d.push(H.btn('更新测试版',$('#noLoading#').lazyRule(function(){try{var r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok&&r.changed){refreshPage(false);return 'toast://已更新到 '+r.current.version;}return 'toast://'+(r.error||'暂无更新');}catch(e){return 'toast://'+String(e.message||e);}})));
  d.push(H.btn('回退上一测试版',$('#noLoading#').lazyRule(function(){try{var r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://已回退 '+r.current.version;}return 'toast://'+r.error;}catch(e){return 'toast://'+String(e.message||e);}})));
  d.push(H.sec('头像诊断','使用海阔内置 XPath 直接读取真实 DOM。先打开目标视频和一条回复，再回这里运行。'));
  d.push(H.btn('运行头像诊断',$('#noLoading#').lazyRule(function(){try{var p=$.require('hanime').provider(),r=p.avatarDiagnostic23();setItem('hanime_avatar_diag23_result',JSON.stringify(r));refreshPage(false);return 'toast://头像诊断完成';}catch(e){return 'toast://诊断失败：'+String(e.message||e);}}),'text_center_1'));
  var cached=getItem(KEY_DIAG,'');if(cached){try{var o=JSON.parse(cached),s=summary(o);d.push({title:s,url:$('#noLoading#').lazyRule(function(t){return 'copy://'+t;},s),col_type:'long_text',extra:{lineVisible:false,textSize:14}});}catch(e){}}
};
HanimePages.build=BUILD;HanimeCore.build=BUILD;HanimeProvider.build=BUILD;
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeLayout12);


/* module: apps/video/hanime1/releases/2.0.0-test.24/patch_runtime24.js */
/* Hanime1 Test24: Shell/Bootstrap recovery + serialized updater callbacks */
(function(C,P,E,H,L){
var BUILD='2.0.0-test.24';
var BUILDNO=20024;
var BOOT='';
var BOOTVER=20024;
var KEY_DIAG='hanime_avatar_diag24_result';
function bootAction(kind){
  return $('#noLoading#').lazyRule(function(boot,ver,action){
    try{
      /* local mode: no remote boot */
      var r;
      if(action==='check'){
        r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});
        return 'toast://'+(r.hasUpdate?'发现新测试版 '+r.latest.version:'当前已是最新测试版');
      }
      if(action==='update'){
        r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});
        if(r.ok&&r.changed){refreshPage(false);return 'toast://已更新到 '+r.current.version;}
        return 'toast://'+(r.error||'暂无更新');
      }
      if(action==='rollback'){
        r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});
        if(r.ok){refreshPage(false);return 'toast://已回退 '+r.current.version;}
        return 'toast://'+(r.error||'没有可回退版本');
      }
      if(action==='reinstall'){
        r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});
        if(r.ok){refreshPage(false);return 'toast://当前测试版已重新加载';}
        return 'toast://'+(r.error||'重新加载失败');
      }
      if(action==='reset'){
        r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});
        if(r.ok){refreshPage(false);return 'toast://已恢复 Test24 基线';}
        return 'toast://'+(r.error||'恢复失败');
      }
      return 'toast://未知操作';
    }catch(e){return 'toast://更新链异常：'+String(e.message||e);}
  },BOOT,BOOTVER,kind);
}
P.avatarDiagnostic24=function(){
  var r={};
  try{r=P.avatarDiagnostic23?P.avatarDiagnostic23():{};}catch(e){r={error:String(e.message||e)};}
  r.runtimeBuild=BUILD;
  r.runtimeBuildNo=BUILDNO;
  r.avatarEngine='xpath23';
  setItem(KEY_DIAG,JSON.stringify(r));
  return r;
};
function diagSummary(x){
  x=x||{};var a=[];
  a.push('运行 '+String(x.runtimeBuild||BUILD)+' · Build '+String(x.runtimeBuildNo||BUILDNO));
  a.push('头像引擎 '+String(x.avatarEngine||'xpath23')+' / XPath '+(x.xpathAvailable?'可用':'不可用'));
  a.push('视频 '+String(x.videoId||'-'));
  a.push('作者 '+String(x.artist||'-')+' / '+String(x.artistMethod||'none')+' / '+(x.artistUrl?'已取URL':'无URL'));
  a.push('主评论 items '+Number(x.commentItems||0)+' / XPath头像 '+Number(x.commentXPath||0)+' / 已应用 '+Number(x.commentApplied||0));
  a.push('回复 items '+Number(x.replyItems||0)+' / XPath头像 '+Number(x.replyXPath||0)+' / 已应用 '+Number(x.replyApplied||0));
  if(x.error)a.push('诊断错误 '+x.error);
  if(x.commentError)a.push('评论错误 '+x.commentError);
  if(x.replyError)a.push('回复错误 '+x.replyError);
  if(x.videoError)a.push('作者错误 '+x.videoError);
  return a.join('\n');
}
P.avatarDiagnostic24Summary=diagSummary;
E.renderSettings=function(d){
  var st=C.state(),acc=C.activeAccount();
  d.push(H.sec('运行版本',BUILD+' · Build '+BUILDNO+' · Shell v4'));
  d.push(H.btn('重新加载当前测试版',bootAction('reinstall'),'text_center_1'));
  d.push(H.btn('恢复 Test24 基线',bootAction('reset'),'text_center_1'));
  d.push(H.sec('账号',acc?(acc.name+(acc.email?' · '+acc.email:'')):'未登录'));
  d.push(H.btn(acc?'账号中心':'登录 Hanime1',acc?H.route('hanimeAccount',{}):H.route('hanimeLogin',{})));
  d.push(H.sec('界面','每个主要页面可独立设置封面列数和图文排版。'));
  d.push(H.btn('页面封面布局',H.route('hanimeLayoutSettings',{}),'text_center_1'));
  d.push(H.sec('网络','当前线路 · '+st.base));
  d.push(H.btn('重新检测线路',$('#noLoading#').lazyRule(function(){clearItem('hanime2_active_host');clearItem('hanime2_host_ts');try{var h=$.require('hanime').core().resolveHost(true);refreshPage(false);return 'toast://当前线路 '+h;}catch(e){return 'toast://'+String(e.message||e);}})));
  d.push(H.btn('浏览器验证',H.route('hanimeVerify',{url:st.base})));
  d.push(H.sec('测试版本',BUILD+' · Build '+BUILDNO));
  d.push(H.btn('检查远程更新',bootAction('check')));
  d.push(H.btn('更新测试版',bootAction('update')));
  d.push(H.btn('回退上一测试版',bootAction('rollback')));
  d.push(H.sec('头像诊断','先打开一个头像有问题的视频详情和一条楼中楼，再回这里运行。'));
  d.push(H.btn('运行头像诊断',$('#noLoading#').lazyRule(function(){try{var p=$.require('hanime').provider(),r=p.avatarDiagnostic24();setItem('hanime_avatar_diag24_result',JSON.stringify(r));refreshPage(false);return 'toast://头像诊断完成';}catch(e){return 'toast://诊断失败：'+String(e.message||e);}}),'text_center_1'));
  var cached=getItem(KEY_DIAG,'');
  if(cached){try{var o=JSON.parse(cached),s=diagSummary(o);d.push({title:s,url:$('#noLoading#').lazyRule(function(t){return 'copy://'+t;},s),col_type:'long_text',extra:{lineVisible:false,textSize:14}});}catch(e){}}
};
HanimePages.build=BUILD;HanimeCore.build=BUILD;HanimeProvider.build=BUILD;
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeLayout12);


/* module: apps/video/hanime1/releases/2.0.0-test.25/patch_comments_perf.js */
/* Hanime1 Test25: remove avatar diagnostics + fast single-request replies */
(function(C,P,E,H){
var BUILD='2.0.0-test.25';
var BUILDNO=20025;
var BOOT='';
var BOOTVER=20024;
var REPLY_CACHE_PREFIX='hanime_reply_cache25_';
var REPLY_CACHE_TTL=45000;
var oldReplyComment=P.replyComment;

function clean(v){return C.clean(String(v==null?'':v));}
function abs(base,u){u=String(u||'').replace(/&amp;/g,'&').trim();return u?C.abs(base,u):'';}
function nodes(html,sel){try{return pdfa(String(html||''),sel)||[];}catch(e){return [];}}
function text(node,sel){try{return clean(pdfh(node,sel)||'');}catch(e){return '';}}
function attr(node,sel){try{return String(pdfh(node,sel)||'').replace(/&amp;/g,'&').trim();}catch(e){return '';}}
function firstText(node,sels){for(var i=0;i<sels.length;i++){var v=text(node,sels[i]);if(v)return v;}return '';}
function firstAttr(node,sels){for(var i=0;i<sels.length;i++){var v=attr(node,sels[i]);if(v)return v;}return '';}
function xa(html,path){try{if(typeof xpathArray==='function')return xpathArray(String(html||''),path)||[];if(typeof xpa==='function')return xpa(String(html||''),path)||[];}catch(e){}return [];}
function jsonPart(body,key){try{var j=JSON.parse(String(body||''));if(j&&typeof j[key]==='string')return j[key];}catch(e){}return String(body||'');}
function cleanComment(c){
  c=c||{};var raw=String(c.time||'').replace(/\s+/g,' ').trim(),rm=raw.match(/(\d+)\s*回(?:复|覆)/i);
  if(rm&&!c.replyCount)c.replyCount=parseInt(rm[1],10)||0;
  var time=raw.replace(/\s*[·•|]?\s*\d+\s*回(?:复|覆)[\s\S]*$/i,'').trim();
  var user=String(c.user||'').replace(/\s+/g,' ').trim();
  if(time&&user.slice(-time.length)===time)user=user.slice(0,-time.length).trim();
  user=user.replace(/\s*(?:\d+\s*(?:秒|分鐘|分钟|小時|小时|天|週|周|個月|个月|月|年)前|剛剛|刚刚)\s*$/i,'').trim();
  c.user=user||'匿名用户';c.time=time;return c;
}
function replyAvatarUrls(body,base){
  var a=xa(body,'//div[starts-with(@id,"reply-start")]/*[position() mod 2 = 1]//img[1]/@src'),out=[];
  for(var i=0;i<a.length;i++){var u=abs(base,a[i]);if(u)out.push(u);}
  return out;
}
function cacheKey(id){return REPLY_CACHE_PREFIX+String(id||'');}
function readReplyCache(id){
  try{var raw=getItem(cacheKey(id),'');if(!raw)return null;var x=JSON.parse(raw);if(!x||!Array.isArray(x.items)||new Date().getTime()-Number(x.ts||0)>REPLY_CACHE_TTL){clearItem(cacheKey(id));return null;}return x.items;}catch(e){return null;}
}
function writeReplyCache(id,items){try{setItem(cacheKey(id),JSON.stringify({ts:new Date().getTime(),items:items||[]}));}catch(e){}}
function clearReplyCache(id){try{clearItem(cacheKey(id));}catch(e){}}

P.replies=function(commentId){
  commentId=String(commentId||'');
  var cached=readReplyCache(commentId);if(cached)return cached;
  var base=C.resolveHost(false),url=C.query(base+'/loadReplies',{id:commentId});
  var r=C.get(url,{base:base,referer:base+'/',timeout:12000});
  if(!r||r.challenge||Number(r.statusCode||0)>=400||!String(r.body||''))throw new Error('回复加载失败：HTTP '+Number((r&&r.statusCode)||0));
  var body=jsonPart(r.body,'replies'),rows=nodes(body,'.comment-index-text'),out=[],pics=replyAvatarUrls(body,base),expected=Math.floor(rows.length/2);
  for(var i=0;i+1<rows.length;i+=2){
    var u=firstText(rows[i],['a&&Text','Text']),c=text(rows[i+1],'Text');
    if(!u||!c)continue;
    var idx=out.length,av='';
    if(pics.length===expected&&idx<pics.length)av=pics[idx];
    if(!av)av=abs(base,firstAttr(rows[i],['img&&src','img&&data-src','img&&data-original']));
    out.push(cleanComment({user:u,content:c,time:firstText(rows[i],['span&&Text']),avatar:av}));
  }
  writeReplyCache(commentId,out);
  return out;
};
P.replyComment=function(commentId,content){var r=oldReplyComment(commentId,content);clearReplyCache(commentId);return r;};
P.clearReplyCache25=clearReplyCache;

function loggedLocal(){try{return !!C.activeAccount();}catch(e){return false;}}
function composeComment(id,logged){return logged?('input://'+JSON.stringify({value:'',hint:'写下你的评论',js:"if(!input)return 'toast://评论不能为空';try{$.require('hanime').provider().postComment('"+id+"',input);refreshPage(false);return 'toast://评论已发布';}catch(e){return 'toast://'+String(e.message||e);}"})):H.route('hanimeLogin',{});}
function composeReply(id,logged){return logged?('input://'+JSON.stringify({value:'',hint:'输入回复内容',js:"if(!input)return 'toast://回复不能为空';try{var p=$.require('hanime').provider();p.replyComment('"+id+"',input);if(p.clearReplyCache25)p.clearReplyCache25('"+id+"');refreshPage(false);return 'toast://回复已发布';}catch(e){return 'toast://'+String(e.message||e);}"})):H.route('hanimeLogin',{});}
function card(d,c){var meta=[c.time,c.replyCount?c.replyCount+' 回复':''].filter(Boolean).join(' · ');d.push({title:c.user||'匿名用户',desc:meta,pic_url:c.avatar||'',url:c.id?H.route('hanimeReplies',{id:c.id,user:c.user}):'hiker://empty',col_type:'avatar',extra:{lineVisible:false}});d.push({title:c.content||'',url:c.id?H.route('hanimeReplies',{id:c.id,user:c.user}):'hiker://empty',col_type:'long_text',extra:{lineVisible:false,textSize:16}});if(c.replyCount)d.push({title:'查看 '+c.replyCount+' 条回复 ›',url:H.route('hanimeReplies',{id:c.id,user:c.user}),col_type:'text_1',extra:{lineVisible:false}});d.push({col_type:'line'});}
E.commentsPage=function(){try{var id=H.pv('id',''),t=H.pv('title','视频'),r=P.comments(id),d=[],logged=loggedLocal(),page=Number(H.pv('page','1')||1),size=12;setPageTitle('评论');d.push(H.sec(t,'已加载 '+r.items.length+' 条主评论 · 第 '+page+' 页'));d.push(H.btn(logged?'发表评论':'登录后发表评论',composeComment(id,logged),'text_center_1'));var start=(page-1)*size,end=Math.min(r.items.length,start+size);for(var i=start;i<end;i++)card(d,r.items[i]);if(page>1)d.push(H.btn('‹ 上一页',H.route('hanimeComments',{id:id,title:t,page:page-1})));if(end<r.items.length)d.push(H.btn('下一页 ›',H.route('hanimeComments',{id:id,title:t,page:page+1})));setResult(d);}catch(x){setResult([{title:'评论加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
E.repliesPage=function(){try{var id=H.pv('id',''),u=H.pv('user','回复'),a=P.replies(id),d=[],logged=loggedLocal();setPageTitle(u+' · 回复');d.push(H.sec(u,'共 '+a.length+' 条回复'));d.push(H.btn(logged?'回复此评论':'登录后回复',composeReply(id,logged),'text_center_1'));for(var i=0;i<a.length;i++)card(d,a[i]);if(!a.length)d.push(H.sec('暂无回复'));setResult(d);}catch(x){setResult([{title:'回复加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};

function bootAction(kind){return $('#noLoading#').lazyRule(function(boot,ver,action){try{/* local mode: no remote boot */var r;if(action==='check'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});return 'toast://'+(r.hasUpdate?'发现新测试版 '+r.latest.version:'当前已是最新测试版');}if(action==='update'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok&&r.changed){refreshPage(false);return 'toast://已更新到 '+r.current.version;}return 'toast://'+(r.error||'暂无更新');}if(action==='rollback'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://已回退 '+r.current.version;}return 'toast://'+(r.error||'没有可回退版本');}if(action==='reinstall'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://当前测试版已重新加载';}return 'toast://'+(r.error||'重新加载失败');}if(action==='reset'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://已恢复 Test24 基线';}return 'toast://'+(r.error||'恢复失败');}return 'toast://未知操作';}catch(e){return 'toast://更新链异常：'+String(e.message||e);}},BOOT,BOOTVER,kind);}
E.renderSettings=function(d){
  var st=C.state(),acc=C.activeAccount();
  d.push(H.sec('运行版本',BUILD+' · Build '+BUILDNO+' · Shell v4'));
  d.push(H.btn('重新加载当前测试版',bootAction('reinstall'),'text_center_1'));
  d.push(H.btn('恢复 Test24 基线',bootAction('reset'),'text_center_1'));
  d.push(H.sec('账号',acc?(acc.name+(acc.email?' · '+acc.email:'')):'未登录'));
  d.push(H.btn(acc?'账号中心':'登录 Hanime1',acc?H.route('hanimeAccount',{}):H.route('hanimeLogin',{})));
  d.push(H.sec('界面','每个主要页面可独立设置封面列数和图文排版。'));
  d.push(H.btn('页面封面布局',H.route('hanimeLayoutSettings',{}),'text_center_1'));
  d.push(H.sec('网络','当前线路 · '+st.base));
  d.push(H.btn('重新检测线路',$('#noLoading#').lazyRule(function(){clearItem('hanime2_active_host');clearItem('hanime2_host_ts');try{var h=$.require('hanime').core().resolveHost(true);refreshPage(false);return 'toast://当前线路 '+h;}catch(e){return 'toast://'+String(e.message||e);}})));
  d.push(H.btn('浏览器验证',H.route('hanimeVerify',{url:st.base})));
  d.push(H.sec('测试版本',BUILD+' · Build '+BUILDNO));
  d.push(H.btn('检查远程更新',bootAction('check')));
  d.push(H.btn('更新测试版',bootAction('update')));
  d.push(H.btn('回退上一测试版',bootAction('rollback')));
};

HanimePages.build=BUILD;HanimeCore.build=BUILD;HanimeProvider.build=BUILD;
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9);


/* module: apps/video/hanime1/releases/2.0.0-test.26/patch_creator_experience26.js */
/* Hanime1 Test26: creator hub + detail/search/settings UX */
(function(C,P,E,H,U,L){
var BUILD='2.0.0-test.26';
var BUILDNO=20026;
var BOOT='';
var BOOTVER=20024;
var ARTIST_CACHE_PREFIX='hanime_artist_meta26_';
var ARTIST_CACHE_TTL=10*60*1000;
var oldResults=E.videoResultsPage;
var oldFilter=E.videoFilterPage;
var oldSearchPage=E.searchPage;
function clean(v){return C.clean(String(v==null?'':v));}
function nodes(html,sel){try{return pdfa(String(html||''),sel)||[];}catch(e){return [];}}
function text(node,sel){try{return clean(pdfh(node,sel)||'');}catch(e){return '';}}
function attr(node,sel){try{return String(pdfh(node,sel)||'').replace(/&amp;/g,'&').trim();}catch(e){return '';}}
function firstText(node,sels){for(var i=0;i<sels.length;i++){var v=text(node,sels[i]);if(v)return v;}return '';}
function firstAttr(node,sels){for(var i=0;i<sels.length;i++){var v=attr(node,sels[i]);if(v)return v;}return '';}
function abs(base,u){u=String(u||'').replace(/&amp;/g,'&').trim();return u?C.abs(base,u):'';}
function pageCount(h,def){var total=Number(def||1),a=nodes(h,'ul.pagination li.page-item a.page-link');for(var i=0;i<a.length;i++){var n=parseInt(text(a[i],'Text'),10);if(n>total)total=n;}return total;}
function artistCacheKey(name){var s='';try{s=encodeURIComponent(String(name||''));}catch(e){s=String(name||'');}return ARTIST_CACHE_PREFIX+s.slice(0,120);}
function artistRead(name){try{var raw=getItem(artistCacheKey(name),'');if(!raw)return null;var x=JSON.parse(raw);if(!x||new Date().getTime()-Number(x.ts||0)>ARTIST_CACHE_TTL){clearItem(artistCacheKey(name));return null;}return x.item||null;}catch(e){return null;}}
function artistWrite(name,item){try{setItem(artistCacheKey(name),JSON.stringify({ts:new Date().getTime(),item:item||{}}));}catch(e){}}
P.artistDirectory26=function(query,page){
  var base=C.resolveHost(false),p=Number(page||1),q=String(query||'').trim(),url=C.query(base+'/search',{page:p,query:q,type:'artist'}),r=C.get(url,{base:base,referer:base+'/',timeout:15000});
  if(r&&r.challenge)throw new Error('NEED_VERIFY|'+url+'|作者搜索');
  if(!r||Number(r.statusCode||0)>=400)throw new Error('作者搜索失败：HTTP '+Number((r&&r.statusCode)||0));
  var h=String(r.body||''),cards=nodes(h,'.search-artist-card'),out=[];
  for(var i=0;i<cards.length;i++){
    var n=cards[i],name=firstText(n,['.search-artist-title&&Text','.title&&Text']),img=firstAttr(n,['img[style*=object-fit]&&src','img&&data-src','img&&src']),href=firstAttr(n,['a.overlay&&href','a&&href']),aq='';
    try{aq=decodeURIComponent((String(href||'').match(/[?&]query=([^&]+)/)||[])[1]||'');}catch(e){}
    var count=firstText(n,['.search-artist-count&&Text','.meta&&Text']);
    if(!name)continue;
    var item={name:name,avatar:abs(base,img),query:aq||name,count:count};out.push(item);artistWrite(name,item);
  }
  return {items:out,page:p,totalPages:pageCount(h,p),query:q};
};
P.artistMeta26=function(name){
  name=clean(name);if(!name)return null;var cached=artistRead(name);if(cached)return cached;
  var r=P.artistDirectory26(name,1),a=r.items||[],pick=null;
  for(var i=0;i<a.length;i++){if(clean(a[i].name)===name){pick=a[i];break;}}
  if(!pick&&a.length)pick=a[0];if(pick)artistWrite(name,pick);return pick;
};
P.artistWorks26=function(query,page){return P.search({query:String(query||''),page:Number(page||1),type:''});};
function creatorRoute(type,o){o=o||{};o.creatorType=type;return H.route('hanimeVideoResults',o);}
function creatorHeader(d,name,role,avatar,meta){d.push({title:name||role,desc:[role,meta].filter(Boolean).join(' · '),pic_url:avatar||'',url:'hiker://empty',col_type:'avatar',extra:{lineVisible:false}});}
function renderArtistProfile(){
  var page=Number(H.pv('page','1')||1),name=H.pv('creatorName',''),query=H.pv('creatorQuery','')||name,avatar=H.pv('creatorAvatar',''),count=H.pv('creatorCount',''),meta=null;
  if(!name)throw new Error('缺少作者名称');
  if(!avatar||!query||query===name){try{meta=P.artistMeta26(name);}catch(e){}if(meta){if(!avatar)avatar=meta.avatar||'';if(!count)count=meta.count||'';query=meta.query||query;}}
  var r=P.artistWorks26(query,page),list=(r&&r.items)||[],d=[];
  setPageTitle(name);
  creatorHeader(d,name,'作者',avatar,count||('第 '+page+' 页'));
  d.push(H.btn('在全部影片中搜索',H.route('hanimeVideoResults',{query:query}),'text_2'));
  d.push(H.btn('作者目录',creatorRoute('directory',{query:name}),'text_2'));
  d.push(H.sec('作者作品',list.length?('第 '+page+' 页 · '+list.length+' 部'):'当前页暂无匹配作品'));
  for(var i=0;i<list.length;i++)d.push(L.video(list[i],'results'));
  if(page>1)d.push(H.btn('‹ 上一页',creatorRoute('artist',{creatorName:name,creatorQuery:query,creatorAvatar:avatar,creatorCount:count,page:page-1})));
  if(page<Number(r.totalPages||page))d.push(H.btn('下一页 ›',creatorRoute('artist',{creatorName:name,creatorQuery:query,creatorAvatar:avatar,creatorCount:count,page:page+1})));
  setResult(d);
}
function renderUploaderProfile(){
  var page=Number(H.pv('page','1')||1),uid=H.pv('userId',''),name=H.pv('creatorName','')||H.pv('userName',''),seedAvatar=H.pv('creatorAvatar','');
  if(!uid)return oldResults();
  var r=P.userUploads17(uid,name,page),list=r.items||[],d=[],avatar=r.avatar||seedAvatar;
  setPageTitle(r.name||name||'上传者');
  creatorHeader(d,r.name||name||('用户 '+uid),'上传者',avatar,'公开上传 · 第 '+page+' 页');
  d.push(H.btn('打开官网主页',r.url||'hiker://empty','text_2'));
  d.push(H.btn('搜索同名影片',H.route('hanimeVideoResults',{query:r.name||name}),'text_2'));
  d.push(H.sec('公开上传',list.length?('本页 '+list.length+' 部'):'当前页暂无公开作品'));
  for(var i=0;i<list.length;i++)d.push(L.video(list[i],'results'));
  if(page>1)d.push(H.btn('‹ 上一页',creatorRoute('uploader',{userId:uid,creatorName:r.name||name,creatorAvatar:avatar,page:page-1})));
  if(page<Number(r.totalPages||page))d.push(H.btn('下一页 ›',creatorRoute('uploader',{userId:uid,creatorName:r.name||name,creatorAvatar:avatar,page:page+1})));
  setResult(d);
}
function renderArtistDirectory(){
  var page=Number(H.pv('page','1')||1),q=H.pv('query',getMyVar('hanime26_artist_q','')),r=P.artistDirectory26(q,page),list=r.items||[],d=[];
  setPageTitle('作者目录');
  d.push({title:'搜索作者',url:"putMyVar('hanime26_artist_q',input);refreshPage(false);return 'hiker://empty';",col_type:'input',extra:{hint:'输入作者名；留空浏览当前作者结果',defaultValue:q,lineVisible:false}});
  d.push(H.btn('影片筛选',H.route('hanimeVideoFilter',{}),'text_2'));
  d.push(H.btn('综合搜索',H.route('hanimeSearch',{}),'text_2'));
  d.push(H.sec(q?('作者 · '+q):'作者目录',list.length?('第 '+page+' 页 · '+list.length+' 位'):'暂无作者结果，可输入作者名搜索'));
  for(var i=0;i<list.length;i++){var x=list[i];d.push({title:x.name,desc:x.count||'点击查看作者作品',pic_url:x.avatar||'',url:creatorRoute('artist',{creatorName:x.name,creatorQuery:x.query,creatorAvatar:x.avatar,creatorCount:x.count}),col_type:'avatar',extra:{lineVisible:false}});}
  if(page>1)d.push(H.btn('‹ 上一页',creatorRoute('directory',{query:q,page:page-1})));
  if(page<Number(r.totalPages||page))d.push(H.btn('下一页 ›',creatorRoute('directory',{query:q,page:page+1})));
  setResult(d);
}
E.videoResultsPage=function(){var type=H.pv('creatorType','');try{if(type==='artist')return renderArtistProfile();if(type==='uploader')return renderUploaderProfile();if(type==='directory')return renderArtistDirectory();return oldResults();}catch(x){setResult([{title:'创作者页面加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
E.videoFilterPage=function(){
  try{
    setPageTitle('影片筛选');var d=[],cat=P.filterCatalog||{},section=H.pv('section',''),groups=Object.keys(cat.tags||{});
    d.push(H.sec('发现内容','先按作者或影片条件进入，再逐步缩小范围。'));
    d.push(H.btn('作者目录',creatorRoute('directory',{}),'text_2'));
    d.push(H.btn('综合搜索',H.route('hanimeSearch',{}),'text_2'));
    function one(title,key,items){if(section==='tags')return;d.push(H.sec(title));for(var n=0;n<(items||[]).length;n++){var o=items[n],p={};p[key]=o[1];d.push(H.chip(o[0],H.route('hanimeVideoResults',p)));}}
    one('影片类型','genre',cat.genres);one('排序方式','sort',cat.sorts);one('发布日期','date',cat.dates);one('影片时长','duration',cat.durations);
    for(var g=0;g<groups.length;g++){d.push(H.sec(groups[g]));var arr=cat.tags[groups[g]]||[];for(var i=0;i<arr.length;i++)d.push(H.chip(arr[i],H.route('hanimeVideoResults',{tag:arr[i]})));}
    setResult(d);
  }catch(x){try{return oldFilter();}catch(e){setResult([{title:'分类页加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}}
};
E.searchPage=function(){
  try{
    setPageTitle('搜索');var q=H.pv('q',getMyVar('hanime2_search_q','')),page=Number(H.pv('page','1')||1),d=[];
    d.push({title:'搜索',url:"putMyVar('hanime2_search_q',input);refreshPage(false);return 'hiker://empty';",col_type:'input',extra:{hint:'输入影片 / 作者关键词',defaultValue:q,lineVisible:false}});
    d.push(H.btn('高级分类',H.route('hanimeVideoFilter',{}),'text_2'));
    d.push(H.btn(q?'查找同名作者':'作者目录',creatorRoute('directory',q?{query:q}:{}),'text_2'));
    if(!q){d.push(H.sec('输入关键词开始搜索','也可以直接进入作者目录或高级分类。'));setResult(d);return;}
    var r=P.search({query:q,page:page}),list=r.items||[];d.push(H.sec('影片结果','“'+q+'” · 第 '+page+' 页 · '+list.length+' 部'));
    for(var i=0;i<list.length;i++)d.push(L.video(list[i],'search'));
    if(page>1)d.push(H.btn('‹ 上一页',H.route('hanimeSearch',{q:q,page:page-1})));
    if(page<Number(r.totalPages||page))d.push(H.btn('下一页 ›',H.route('hanimeSearch',{q:q,page:page+1})));
    setResult(d);
  }catch(x){try{return oldSearchPage();}catch(e){setResult([{title:'搜索失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}}
};
function playUrl(id){return $('#noLoading#').lazyRule(function(x){return $.require('hanime').play(x);},id);}
function action(title,url){return {title:title,url:url,col_type:'text_4',extra:{lineVisible:false}};}
E.detail=function(){
  try{
    var id=H.pv('id','');if(!id)throw new Error('缺少视频 ID');var v=P.video(id),d=[],top=(v.sources&&v.sources.length)?String(v.sources[0].quality||'最高'):'最高',logged=false;
    try{logged=!!C.activeAccount();}catch(e){}
    setPageTitle(v.title);
    d.push({title:v.title,desc:[v.genre,v.views?('观看 '+v.views):'',v.upload].filter(Boolean).join(' · '),pic_url:v.cover||'',url:playUrl(id),col_type:'movie_1_vertical_pic_blur',extra:{gradient:true,lineVisible:false,inheritTitle:false,pageTitle:v.title}});
    d.push(action('▶ 播放',playUrl(id)));
    d.push(action('评论'+(v.commentCount!==undefined?' '+v.commentCount:''),H.route('hanimeComments',{id:id,title:v.title})));
    d.push(action('加入片单',logged?H.route('hanimePlaylistPicker',{id:id}):H.route('hanimeLogin',{})));
    d.push(action(v.download?'下载原片':'原片暂无',v.download?('download://'+v.download):'hiker://empty'));
    var pl=v.playlist||[];
    if(pl.length>1){d.push(H.sec('选集 · '+pl.length,'点任意一集直接播放'));for(var p=0;p<pl.length;p++){var ep=pl[p],sel=String(ep.id)===String(id),lab=(sel?'▶ ':'')+U.epLabel(ep,p);d.push({title:lab,url:playUrl(ep.id),col_type:'scroll_button',extra:{lineVisible:false,inheritTitle:false,pageTitle:ep.title||v.title}});}d.push({col_type:'line_blank'});}
    if(v.artist||(v.uploader&&v.uploader.name)){
      d.push(H.sec('创作者','作者与上传账号分开呈现，点击进入各自主页。'));
      if(v.artist)d.push({title:v.artist,desc:'作者 · 查看作者主页与作品',pic_url:v.artistAvatar||'',url:creatorRoute('artist',{creatorName:v.artist,creatorAvatar:v.artistAvatar||''}),col_type:'avatar',extra:{lineVisible:false}});
      if(v.uploader&&v.uploader.name)d.push({title:v.uploader.name,desc:'上传者 · 查看公开上传主页',pic_url:v.uploader.avatar||'',url:(v.uploader.id?creatorRoute('uploader',{userId:v.uploader.id,creatorName:v.uploader.name,creatorAvatar:v.uploader.avatar||''}):H.route('hanimeVideoResults',{query:v.uploader.name})),col_type:'avatar',extra:{lineVisible:false}});
    }
    d.push(H.sec('作品信息'));
    if(v.genre)d.push(H.chip('类型 · '+v.genre,H.route('hanimeVideoResults',{genre:v.genre})));
    if(v.views)d.push(H.chip('观看 · '+v.views,'hiker://empty'));
    if(v.upload)d.push(H.chip('上传 · '+v.upload,'hiker://empty'));
    if(v.duration)d.push(H.chip('时长 · '+v.duration,'hiker://empty'));
    if(v.tags&&v.tags.length){d.push(H.sec('内容标签'));for(var i=0;i<Math.min(12,v.tags.length);i++){var tg=v.tags[i];d.push(H.chip(tg.name+(tg.count?' · '+tg.count:''),H.route('hanimeVideoResults',{tag:tg.name})));}if(v.tags.length>12)d.push(H.chip('全部标签 · '+v.tags.length,H.route('hanimeVideoFilter',{section:'tags'})));}
    if(v.caption)d.push({title:'简介',desc:v.caption,url:'hiker://empty',col_type:'long_text',extra:{lineVisible:false,textSize:16}});
    if(v.sources&&v.sources.length)d.push(H.sec('画质','默认优先 '+top+' · '+v.sources.map(function(s){return s.quality||'默认';}).join(' / ')));
    if(v.related&&v.related.length){d.push(H.sec('相关推荐',v.related.length+' 部'));for(var j=0;j<v.related.length;j++)d.push(L.video(v.related[j],'related'));}
    setResult(d);
  }catch(x){setResult([{title:'详情加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}
};
function bootAction(kind){return $('#noLoading#').lazyRule(function(boot,ver,action){try{/* local mode: no remote boot */var r;if(action==='check'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});return 'toast://'+(r.hasUpdate?'发现新测试版 '+r.latest.version:'当前已是最新测试版');}if(action==='update'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok&&r.changed){refreshPage(false);return 'toast://已更新到 '+r.current.version;}return 'toast://'+(r.error||'暂无更新');}if(action==='rollback'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://已回退 '+r.current.version;}return 'toast://'+(r.error||'没有可回退版本');}if(action==='reinstall'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://当前测试版已重新加载';}return 'toast://'+(r.error||'重新加载失败');}if(action==='reset'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://已恢复兼容基线';}return 'toast://'+(r.error||'恢复失败');}return 'toast://未知操作';}catch(e){return 'toast://更新链异常：'+String(e.message||e);}},BOOT,BOOTVER,kind);}
E.renderSettings=function(d){
  var st=C.state(),acc=C.activeAccount();
  d.push(H.sec('账号',acc?(acc.name+(acc.email?' · '+acc.email:'')):'未登录'));
  d.push(H.btn(acc?'账号中心':'登录 Hanime1',acc?H.route('hanimeAccount',{}):H.route('hanimeLogin',{}),'text_center_1'));
  d.push(H.sec('界面','主要页面可独立设置封面列数与图文排版。'));
  d.push(H.btn('页面封面布局',H.route('hanimeLayoutSettings',{}),'text_center_1'));
  d.push(H.sec('网络','当前线路 · '+st.base));
  d.push(H.btn('重新检测线路',$('#noLoading#').lazyRule(function(){clearItem('hanime2_active_host');clearItem('hanime2_host_ts');try{var h=$.require('hanime').core().resolveHost(true);refreshPage(false);return 'toast://当前线路 '+h;}catch(e){return 'toast://'+String(e.message||e);}}),'text_2'));
  d.push(H.btn('浏览器验证',H.route('hanimeVerify',{url:st.base}),'text_2'));
  d.push(H.sec('测试版本',BUILD+' · Build '+BUILDNO+' · Shell v4'));
  d.push(H.btn('检查更新',bootAction('check'),'text_2'));
  d.push(H.btn('更新测试版',bootAction('update'),'text_2'));
  d.push(H.sec('维护','仅在更新异常或需要回退时使用。'));
  d.push(H.btn('重新加载当前版本',bootAction('reinstall'),'text_3'));
  d.push(H.btn('回退上一测试版',bootAction('rollback'),'text_3'));
  d.push(H.btn('恢复兼容基线',bootAction('reset'),'text_3'));
};
HanimePages.build=BUILD;HanimeCore.build=BUILD;HanimeProvider.build=BUILD;
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeUI10,HanimeLayout12);


/* module: apps/video/hanime1/releases/2.0.0-test.28/replies28.js */
/* Hanime1 Test28 replies recovery: one request, non-empty cache only */
(function(C,P,E,H){
var PREFIX='hanime_reply_cache28_';
var TTL=90000;
function clean(v){return C.clean(String(v==null?'':v));}
function abs(base,u){u=String(u||'').replace(/&amp;/g,'&').trim();return u?C.abs(base,u):'';}
function nodes(html,sel){try{return pdfa(String(html||''),sel)||[];}catch(e){return [];}}
function text(node,sel){try{return clean(pdfh(node,sel)||'');}catch(e){return '';}}
function attr(node,sel){try{return String(pdfh(node,sel)||'').replace(/&amp;/g,'&').trim();}catch(e){return '';}}
function firstText(node,sels){for(var i=0;i<sels.length;i++){var v=text(node,sels[i]);if(v)return v;}return '';}
function firstAttr(node,sels){for(var i=0;i<sels.length;i++){var v=attr(node,sels[i]);if(v)return v;}return '';}
function xa(html,path){try{if(typeof xpathArray==='function')return xpathArray(String(html||''),path)||[];if(typeof xpa==='function')return xpa(String(html||''),path)||[];}catch(e){}return [];}
function jsonPart(body,key){try{var j=JSON.parse(String(body||''));if(j&&typeof j[key]==='string')return j[key];}catch(e){}return String(body||'');}
function key(id){return PREFIX+String(id||'');}
function clear(id){try{clearItem(key(id));}catch(e){}}
function read(id){try{var raw=getItem(key(id),'');if(!raw)return null;var x=JSON.parse(raw),age=new Date().getTime()-Number(x&&x.ts||0);if(!x||!Array.isArray(x.items)||!x.items.length||age>TTL){clear(id);return null;}return x.items;}catch(e){return null;}}
function write(id,items){if(!items||!items.length)return;try{setItem(key(id),JSON.stringify({ts:new Date().getTime(),items:items}));}catch(e){}}
function norm(x){x=x||{};x.user=String(x.user||'').replace(/\s+/g,' ').trim()||'匿名用户';x.time=String(x.time||'').replace(/\s+/g,' ').replace(/\s*[·•|]?\s*\d+\s*回(?:复|覆)[\s\S]*$/i,'').trim();return x;}
function byBodies(body,base){var out=[],bodies=xa(body,'//div[starts-with(@id,"reply-start")]/*[position() mod 2 = 1]');for(var i=0;i<bodies.length;i++){var bh=String(bodies[i]||''),f=nodes(bh,'.comment-index-text');if(f.length<2)continue;var u=firstText(f[0],['a&&Text','Text']),c=text(f[1],'Text');if(!u||!c)continue;out.push(norm({user:u,content:c,time:firstText(f[0],['span&&Text']),avatar:abs(base,firstAttr(bh,['img&&src','img&&data-src','img&&data-original']))}));}return out;}
function byRows(body,base){var rows=nodes(body,'.comment-index-text'),pics=xa(body,'//div[starts-with(@id,"reply-start")]/*[position() mod 2 = 1]//img[1]/@src'),out=[];for(var i=0;i+1<rows.length;i+=2){var u=firstText(rows[i],['a&&Text','Text']),c=text(rows[i+1],'Text');if(!u||!c)continue;var av=out.length<pics.length?abs(base,pics[out.length]):abs(base,firstAttr(rows[i],['img&&src','img&&data-src','img&&data-original']));out.push(norm({user:u,content:c,time:firstText(rows[i],['span&&Text']),avatar:av}));}return out;}
P.replies=function(commentId){commentId=String(commentId||'');if(!commentId)throw new Error('缺少评论 ID');var cached=read(commentId);if(cached)return cached;var base=C.resolveHost(false),url=C.query(base+'/loadReplies',{id:commentId}),r=C.get(url,{base:base,referer:base+'/',timeout:12000});if(!r||r.challenge||Number(r.statusCode||0)>=400||!String(r.body||''))throw new Error('回复加载失败：HTTP '+Number((r&&r.statusCode)||0));var body=jsonPart(r.body,'replies'),out=byBodies(body,base);if(!out.length)out=byRows(body,base);write(commentId,out);return out;};
var baseReply=P.replyComment;P.replyComment=function(id,content){var r=baseReply(id,content);clear(id);return r;};P.clearReplyCache28=clear;
function logged(){try{return !!C.activeAccount();}catch(e){return false;}}
function compose(id,ok){return ok?('input://'+JSON.stringify({value:'',hint:'输入回复内容',js:"if(!input)return 'toast://回复不能为空';try{var p=$.require('hanime').provider();p.replyComment('"+id+"',input);if(p.clearReplyCache28)p.clearReplyCache28('"+id+"');refreshPage(false);return 'toast://回复已发布';}catch(e){return 'toast://'+String(e.message||e);}"})):H.route('hanimeLogin',{});}
E.repliesPage=function(){try{var id=H.pv('id',''),u=H.pv('user','回复'),a=P.replies(id),d=[],ok=logged();setPageTitle(u+' · 回复');d.push(H.sec(u,'共 '+a.length+' 条回复'));d.push(H.btn(ok?'回复此评论':'登录后回复',compose(id,ok),'text_center_1'));for(var i=0;i<a.length;i++){var x=a[i];d.push({title:x.user||'匿名用户',desc:x.time||'',pic_url:x.avatar||'',url:'hiker://empty',col_type:'avatar',extra:{lineVisible:false}});d.push({title:x.content||'',url:'hiker://empty',col_type:'long_text',extra:{lineVisible:false,textSize:16}});d.push({col_type:'line'});}if(!a.length)d.push(H.sec('回复暂未解析出来','本次空结果不会缓存，返回后可再次尝试。'));setResult(d);}catch(x){setResult([{title:'回复加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9);


/* module: apps/video/hanime1/releases/2.0.0-test.28/creator28.js */
/* Hanime1 Test28 creator directory recovery: reuse Provider.search(type=artist) */
(function(C,P,E,H,L){
var RECENT='hanime_recent_artists28';
var oldResults=E.videoResultsPage;
function clean(v){return C.clean(String(v==null?'':v));}
function route(type,o){o=o||{};o.creatorType=type;return H.route('hanimeVideoResults',o);}
function remember(name,avatar,query,count){name=clean(name);if(!name)return;try{var a=JSON.parse(getItem(RECENT,'[]'));if(!Array.isArray(a))a=[];var out=[{name:name,avatar:avatar||'',query:query||name,count:count||''}];for(var i=0;i<a.length&&out.length<16;i++)if(clean(a[i].name)!==name)out.push(a[i]);setItem(RECENT,JSON.stringify(out));}catch(e){}}
function recents(){try{var a=JSON.parse(getItem(RECENT,'[]'));return Array.isArray(a)?a:[];}catch(e){return [];}}
P.artistDirectory28=function(query,page){var q=clean(query),p=Number(page||1);if(!q)return {items:recents(),page:1,totalPages:1,query:''};var r=P.search({query:q,type:'artist',page:p}),a=(r&&r.artists)||[],out=[];for(var i=0;i<a.length;i++){var x=a[i],it={name:x.title||x.name||q,avatar:x.img||x.avatar||'',query:x.query||x.title||q,count:x.meta||x.count||''};if(it.name){out.push(it);remember(it.name,it.avatar,it.query,it.count);}}return {items:out,page:p,totalPages:Number((r&&r.totalPages)||p),query:q};};
P.artistMeta28=function(name){name=clean(name);if(!name)return null;var a=P.artistDirectory28(name,1).items||[],pick=null;for(var i=0;i<a.length;i++){if(clean(a[i].name)===name){pick=a[i];break;}}if(!pick&&a.length)pick=a[0];return pick;};
function header(d,name,avatar,meta){d.push({title:name,desc:['作者',meta].filter(Boolean).join(' · '),pic_url:avatar||'',url:'hiker://empty',col_type:'avatar',extra:{lineVisible:false}});}
function directory(){var page=Number(H.pv('page','1')||1),q=H.pv('query',getMyVar('hanime28_artist_q','')),r=P.artistDirectory28(q,page),list=r.items||[],d=[];setPageTitle('作者目录');d.push({title:'搜索作者',url:"putMyVar('hanime28_artist_q',input);refreshPage(false);return 'hiker://empty';",col_type:'input',extra:{hint:'输入作者名并搜索',defaultValue:q,lineVisible:false}});d.push(H.btn('影片筛选',H.route('hanimeVideoFilter',{}),'text_2'));d.push(H.btn('综合搜索',H.route('hanimeSearch',{}),'text_2'));d.push(H.sec(q?('作者搜索 · '+q):'最近查看的作者',list.length?(q?('第 '+page+' 页 · '+list.length+' 位'):'点击作者进入作品页'):(q?'没有匹配作者':'先从视频详情打开作者，或在上方搜索。')));for(var i=0;i<list.length;i++){var x=list[i];d.push({title:x.name,desc:x.count||'查看作者作品',pic_url:x.avatar||'',url:route('artist',{creatorName:x.name,creatorQuery:x.query,creatorAvatar:x.avatar,creatorCount:x.count}),col_type:'avatar',extra:{lineVisible:false}});}if(q&&page>1)d.push(H.btn('‹ 上一页',route('directory',{query:q,page:page-1})));if(q&&page<Number(r.totalPages||page))d.push(H.btn('下一页 ›',route('directory',{query:q,page:page+1})));setResult(d);}
function artist(){var page=Number(H.pv('page','1')||1),name=H.pv('creatorName',''),query=H.pv('creatorQuery','')||name,avatar=H.pv('creatorAvatar',''),count=H.pv('creatorCount','');if(!name)throw new Error('缺少作者名称');if(!avatar||query===name){try{var m=P.artistMeta28(name);if(m){avatar=avatar||m.avatar||'';count=count||m.count||'';query=m.query||query;}}catch(e){}}remember(name,avatar,query,count);var r=P.search({query:query,page:page,type:''}),list=(r&&r.items)||[],d=[];setPageTitle(name);header(d,name,avatar,count||('第 '+page+' 页'));d.push(H.btn('搜索同名影片',H.route('hanimeVideoResults',{query:query}),'text_2'));d.push(H.btn('返回作者目录',route('directory',{query:name}),'text_2'));d.push(H.sec('作者作品',list.length?('第 '+page+' 页 · '+list.length+' 部'):'当前页暂无匹配作品'));for(var i=0;i<list.length;i++)d.push(L.video(list[i],'results'));if(page>1)d.push(H.btn('‹ 上一页',route('artist',{creatorName:name,creatorQuery:query,creatorAvatar:avatar,creatorCount:count,page:page-1})));if(page<Number(r.totalPages||page))d.push(H.btn('下一页 ›',route('artist',{creatorName:name,creatorQuery:query,creatorAvatar:avatar,creatorCount:count,page:page+1})));setResult(d);}
E.videoResultsPage=function(){var type=H.pv('creatorType','');try{if(type==='directory')return directory();if(type==='artist')return artist();return oldResults();}catch(x){setResult([{title:'创作者页面加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
P.rememberArtist28=remember;
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeLayout12);


/* module: apps/video/hanime1/releases/2.0.0-test.29/ui29.js */
/* Hanime1 Test29 icon-first home/detail UI; no phantom HanimeUI11 dependency */
(function(C,P,E,H,L){
var ROOT='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/hanime1/assets/icons/';
function icon(n,on){return ROOT+n+(on?'_active':'')+'.svg?v=29';}
function route(type,o){o=o||{};o.creatorType=type;return H.route('hanimeVideoResults',o);}
function play(id){return $('#noLoading#').lazyRule(function(x){return $.require('hanime').play(x);},id);}
function epLabel(v,i){var t=String((v&&v.title)||''),m=t.match(/(?:第\s*)?(\d+)\s*(?:話|话|集)/i)||t.match(/#\s*(\d+)/)||t.match(/\b(?:EP?|Part)\s*[-_. ]?(\d+)\b/i);return m?('第'+m[1]+'集'):('第'+(i+1)+'集');}
function tab(title,id,cur,ico){return {title:title,pic_url:icon(ico,cur===id),url:$('#noLoading#').lazyRule(function(v){putMyVar('hanime10_tab',v);refreshPage(false);return 'hiker://empty';},id),col_type:'icon_5_no_crop',extra:{lineVisible:false}};}
function feed(d){var h=P.home();if(h.featured&&h.featured.id)d.push({title:h.featured.title,desc:h.featured.meta||'推荐',pic_url:h.featured.img,url:H.route('hanimeDetail',{id:h.featured.id,title:h.featured.title}),col_type:'movie_1_vertical_pic_blur',extra:{gradient:true,lineVisible:false}});for(var i=0;i<h.sections.length;i++){var s=h.sections[i];d.push(H.sec(s.title||'推荐',(s.items||[]).length+' 部'));for(var j=0;j<Math.min(12,(s.items||[]).length);j++)d.push(L.video(s.items[j],'home'));}}
function comics(d){d.push({title:'标签',url:H.route('hanimeComicFilter',{path:'/comics/tags'}),col_type:'scroll_button'});d.push({title:'作者',url:H.route('hanimeComicFilter',{path:'/comics/artists'}),col_type:'scroll_button'});d.push({title:'角色',url:H.route('hanimeComicFilter',{path:'/comics/characters'}),col_type:'scroll_button'});d.push({title:'同人',url:H.route('hanimeComicFilter',{path:'/comics/parodies'}),col_type:'scroll_button'});d.push({title:'社团',url:H.route('hanimeComicFilter',{path:'/comics/groups'}),col_type:'scroll_button'});d.push({col_type:'line_blank'});var h=P.comicHome();d.push(H.sec('热门漫画',(h.hot||[]).length+' 部'));for(var i=0;i<Math.min(12,(h.hot||[]).length);i++)d.push(L.comic(h.hot[i],'comicHome'));d.push(H.sec('最新漫画',(h.latest||[]).length+' 部'));for(var j=0;j<(h.latest||[]).length;j++)d.push(L.comic(h.latest[j],'comicHome'));}
E.home=function(){try{setPageTitle('Hanime1');var d=[],page=Number(MY_PAGE||1),cur=getMyVar('hanime10_tab','home');if(page===1){d.push({title:'搜索',url:"if(!input)return 'hiker://empty';putMyVar('hanime2_search_q',input);return 'hiker://page/hanimeSearch?rule=&simple=true&q='+encodeURIComponent(input);",col_type:'input',extra:{hint:'搜索影片 / 作者',defaultValue:'',lineVisible:false}});d.push(tab('推荐','home',cur,'recommend'));d.push(tab('片库','library',cur,'library'));d.push(tab('漫画','comic',cur,'comic'));d.push(tab('我的','my',cur,'account'));d.push(tab('设置','settings',cur,'settings'));d.push({col_type:'line_blank'});}if(cur==='home')feed(d);else if(cur==='library')E.renderLibrary(d,page);else if(cur==='comic')comics(d);else if(cur==='my')E.renderMy(d);else E.renderSettings(d);setResult(d);}catch(x){setResult([{title:'Hanime1 加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
function action(t,i,u){return {title:t,pic_url:icon(i,false),url:u,col_type:'icon_4',extra:{lineVisible:false}};}
E.detail=function(){try{var id=H.pv('id','');if(!id)throw new Error('缺少视频 ID');var v=P.video(id),d=[],top=(v.sources&&v.sources.length)?String(v.sources[0].quality||'最高'):'最高',logged=false;try{logged=!!C.activeAccount();}catch(e){}if(v.artist&&P.rememberArtist28)P.rememberArtist28(v.artist,v.artistAvatar||'',v.artist,v.artistCount||'');setPageTitle(v.title);d.push({title:v.title,desc:[v.genre,v.views?('观看 '+v.views):'',v.upload].filter(Boolean).join(' · '),pic_url:v.cover||'',url:play(id),col_type:'movie_1_vertical_pic_blur',extra:{gradient:true,lineVisible:false,inheritTitle:false,pageTitle:v.title}});d.push(action('播放','play',play(id)));d.push(action('评论','comment',H.route('hanimeComments',{id:id,title:v.title})));d.push(action('加入片单','playlist',logged?H.route('hanimePlaylistPicker',{id:id}):H.route('hanimeLogin',{})));d.push(action(v.download?'下载原片':'暂无原片','download',v.download?('download://'+v.download):'hiker://empty'));var pl=v.playlist||[];if(pl.length>1){d.push(H.sec('选集 · '+pl.length,'点任意一集直接播放'));for(var p=0;p<pl.length;p++){var ep=pl[p],sel=String(ep.id)===String(id),lab=(sel?'▶ ':'')+epLabel(ep,p);d.push({title:lab,url:play(ep.id),col_type:'scroll_button',extra:{lineVisible:false,inheritTitle:false,pageTitle:ep.title||v.title}});}d.push({col_type:'line_blank'});}if(v.artist||(v.uploader&&v.uploader.name)){d.push(H.sec('创作者','作者与上传账号分开呈现，点击进入各自主页。'));if(v.artist)d.push({title:v.artist,desc:'作者 · 查看作者主页与作品',pic_url:v.artistAvatar||'',url:route('artist',{creatorName:v.artist,creatorAvatar:v.artistAvatar||''}),col_type:'avatar',extra:{lineVisible:false}});if(v.uploader&&v.uploader.name)d.push({title:v.uploader.name,desc:'上传者 · 查看公开上传主页',pic_url:v.uploader.avatar||'',url:v.uploader.id?route('uploader',{userId:v.uploader.id,creatorName:v.uploader.name,creatorAvatar:v.uploader.avatar||''}):H.route('hanimeVideoResults',{query:v.uploader.name}),col_type:'avatar',extra:{lineVisible:false}});}d.push(H.sec('作品信息'));if(v.genre)d.push(H.chip('类型 · '+v.genre,H.route('hanimeVideoResults',{genre:v.genre})));if(v.views)d.push(H.chip('观看 · '+v.views,'hiker://empty'));if(v.upload)d.push(H.chip('上传 · '+v.upload,'hiker://empty'));if(v.duration)d.push(H.chip('时长 · '+v.duration,'hiker://empty'));if(v.tags&&v.tags.length){d.push(H.sec('内容标签'));for(var i=0;i<Math.min(12,v.tags.length);i++){var tg=v.tags[i];d.push(H.chip(tg.name+(tg.count?' · '+tg.count:''),H.route('hanimeVideoResults',{tag:tg.name})));}if(v.tags.length>12)d.push(H.chip('全部标签 · '+v.tags.length,H.route('hanimeVideoFilter',{section:'tags'})));}if(v.caption)d.push({title:'简介',desc:v.caption,url:'hiker://empty',col_type:'long_text',extra:{lineVisible:false,textSize:16}});if(v.sources&&v.sources.length)d.push(H.sec('画质','默认优先 '+top+' · '+v.sources.map(function(s){return s.quality||'默认';}).join(' / ')));if(v.related&&v.related.length){d.push(H.sec('相关推荐',v.related.length+' 部'));for(var j=0;j<v.related.length;j++)d.push(L.video(v.related[j],'related'));}setResult(d);}catch(x){setResult([{title:'详情加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeLayout12);


/* module: apps/video/hanime1/releases/2.0.0-test.29/settings29.js */
/* Hanime1 Test29 runtime version/settings */
(function(C,E,H){
var BUILD='2.0.0-test.29',BUILDNO=20029;
var BOOT='',VER=22008;
function act(kind){return $('#noLoading#').lazyRule(function(boot,ver,a){try{/* local mode: no remote boot */var r;if(a==='check'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});return 'toast://'+(r.hasUpdate?'发现新测试版 '+r.latest.version:'当前已是最新测试版');}if(a==='update'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok&&r.changed){refreshPage(false);return 'toast://已更新到 '+r.current.version;}return 'toast://'+(r.error||'暂无更新');}if(a==='rollback'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://已回退 '+r.current.version;}return 'toast://'+(r.error||'没有可回退版本');}if(a==='reinstall'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://当前测试版已重新加载';}return 'toast://'+(r.error||'重新加载失败');}if(a==='reset'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://已恢复 Test29 安装基线';}return 'toast://'+(r.error||'恢复失败');}return 'toast://未知操作';}catch(e){return 'toast://更新链异常：'+String(e.message||e);}},BOOT,VER,kind);}
E.renderSettings=function(d){var st=C.state(),acc=C.activeAccount();d.push(H.sec('账号',acc?(acc.name+(acc.email?' · '+acc.email:'')):'未登录'));d.push(H.btn(acc?'账号中心':'登录 Hanime1',acc?H.route('hanimeAccount',{}):H.route('hanimeLogin',{}),'text_center_1'));d.push(H.sec('界面','主要页面可独立设置封面列数与图文排版。'));d.push(H.btn('页面封面布局',H.route('hanimeLayoutSettings',{}),'text_center_1'));d.push(H.sec('网络','当前线路 · '+st.base));d.push(H.btn('重新检测线路',$('#noLoading#').lazyRule(function(){clearItem('hanime2_active_host');clearItem('hanime2_host_ts');try{var h=$.require('hanime').core().resolveHost(true);refreshPage(false);return 'toast://当前线路 '+h;}catch(e){return 'toast://'+String(e.message||e);}}),'text_2'));d.push(H.btn('浏览器验证',H.route('hanimeVerify',{url:st.base}),'text_2'));d.push(H.sec('测试版本',BUILD+' · Build '+BUILDNO+' · Shell v4'));d.push(H.btn('检查更新',act('check'),'text_2'));d.push(H.btn('更新测试版',act('update'),'text_2'));d.push(H.sec('维护','仅在更新异常或需要回退时使用。'));d.push(H.btn('重新加载当前版本',act('reinstall'),'text_3'));d.push(H.btn('回退上一测试版',act('rollback'),'text_3'));d.push(H.btn('恢复安装基线',act('reset'),'text_3'));};
HanimePages.build=BUILD;HanimeCore.build=BUILD;HanimeProvider.build=BUILD;
})(HanimeCore,HanimePages,HanimeUI9);


/* module: apps/video/hanime1/releases/2.0.0/settings_stable.js */
/* Hanime1 Stable 2.0.0 settings overlay promoted from verified Test29 */
(function(C,E,H){
var BUILD='2.0.0',BUILDNO=20029;
var BOOT='',VER=22008;
function act(kind){return $('#noLoading#').lazyRule(function(boot,ver,a){try{/* local mode: no remote boot */var r;if(a==='check'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});return 'toast://'+(r.hasUpdate?'发现新正式版 '+r.latest.version:'当前已是最新正式版');}if(a==='update'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok&&r.changed){refreshPage(false);return 'toast://已更新到 '+r.current.version;}return 'toast://'+(r.error||'暂无更新');}if(a==='reinstall'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://正式版已重新加载';}return 'toast://'+(r.error||'重新加载失败');}if(a==='rollback'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://已回退 '+r.current.version;}return 'toast://'+(r.error||'没有可回退版本');}return 'toast://未知操作';}catch(e){return 'toast://正式版维护异常：'+String(e.message||e);}},BOOT,VER,kind);}
E.renderSettings=function(d){var st=C.state(),acc=C.activeAccount();d.push(H.sec('账号',acc?(acc.name+(acc.email?' · '+acc.email:'')):'未登录'));d.push(H.btn(acc?'账号中心':'登录 Hanime1',acc?H.route('hanimeAccount',{}):H.route('hanimeLogin',{}),'text_center_1'));d.push(H.sec('界面','主要页面可独立设置封面列数与图文排版。'));d.push(H.btn('页面封面布局',H.route('hanimeLayoutSettings',{}),'text_center_1'));d.push(H.sec('网络','当前线路 · '+st.base));d.push(H.btn('重新检测线路',$('#noLoading#').lazyRule(function(){clearItem('hanime2_active_host');clearItem('hanime2_host_ts');try{var h=$.require('hanime').core().resolveHost(true);refreshPage(false);return 'toast://当前线路 '+h;}catch(e){return 'toast://'+String(e.message||e);}}),'text_2'));d.push(H.btn('浏览器验证',H.route('hanimeVerify',{url:st.base}),'text_2'));d.push(H.sec('正式版本',BUILD+' · Build '+BUILDNO+' · Stable Shell v5'));d.push(H.btn('检查正式版更新',act('check'),'text_2'));d.push(H.btn('更新正式版',act('update'),'text_2'));d.push(H.sec('维护','当前正式版由已实机可启动的 Test29 原样晋级，作为后续测试版的恢复兜底。'));d.push(H.btn('重新加载正式版',act('reinstall'),'text_2'));d.push(H.btn('回退上一正式版',act('rollback'),'text_2'));};
HanimePages.build=BUILD;HanimeCore.build=BUILD;HanimeProvider.build=BUILD;
})(HanimeCore,HanimePages,HanimeUI9);

/* module: apps/video/hanime1/releases/2.0.0-test.30/replies30.js */
/* Hanime1 Test30 replies: exact reply-start child pairs + resilient fallback */
(function(C,P,E,H){
var PREFIX='hanime_reply_cache30_',TTL=60000;
function clean(v){return C.clean(String(v==null?'':v));}
function abs(base,u){u=String(u||'').replace(/&amp;/g,'&').trim();return u?C.abs(base,u):'';}
function nodes(html,sel){try{return pdfa(String(html||''),sel)||[];}catch(e){return [];}}
function text(node,sel){try{return clean(pdfh(node,sel)||'');}catch(e){return '';}}
function attr(node,sel){try{return String(pdfh(node,sel)||'').replace(/&amp;/g,'&').trim();}catch(e){return '';}}
function firstText(node,sels){for(var i=0;i<sels.length;i++){var v=text(node,sels[i]);if(v)return v;}return '';}
function firstAttr(node,sels){for(var i=0;i<sels.length;i++){var v=attr(node,sels[i]);if(v)return v;}return '';}
function jsonPart(body){try{var j=JSON.parse(String(body||''));if(j&&typeof j.replies==='string')return j.replies;}catch(e){}return String(body||'');}
function cacheKey(id){return PREFIX+String(id||'');}
function read(id){try{var r=getItem(cacheKey(id),'');if(!r)return null;var x=JSON.parse(r);if(!x||!Array.isArray(x.items)||!x.items.length||Date.now()-Number(x.ts||0)>TTL){clearItem(cacheKey(id));return null;}return x.items;}catch(e){return null;}}
function write(id,a){if(!a||!a.length)return;try{setItem(cacheKey(id),JSON.stringify({ts:Date.now(),items:a}));}catch(e){}}
function clear(id){try{clearItem(cacheKey(id));}catch(e){}}
function norm(x){x=x||{};x.user=String(x.user||'').replace(/\s+/g,' ').trim()||'匿名用户';x.time=String(x.time||'').replace(/\s+/g,' ').replace(/\s*[·•|]?\s*\d+\s*回(?:复|覆)[\s\S]*$/i,'').trim();return x;}
function parseDirect(body,base){var out=[],children=nodes(body,'div[id^=reply-start] > *');for(var i=0;i+1<children.length;i+=2){var b=children[i],f=nodes(b,'.comment-index-text');if(f.length<2)continue;var u=firstText(f[0],['a&&Text','Text']),c=text(f[1],'Text');if(!u||!c)continue;out.push(norm({user:u,content:c,time:firstText(f[0],['span&&Text']),avatar:abs(base,firstAttr(b,['img&&src','img&&data-src','img&&data-original']))}));}return out;}
function parseRows(body,base){var out=[],rows=nodes(body,'.comment-index-text');for(var i=0;i+1<rows.length;i+=2){var u=firstText(rows[i],['a&&Text','Text']),c=text(rows[i+1],'Text');if(!u||!c)continue;out.push(norm({user:u,content:c,time:firstText(rows[i],['span&&Text']),avatar:abs(base,firstAttr(rows[i],['img&&src','img&&data-src','img&&data-original']))}));}return out;}
P.replies=function(commentId){commentId=String(commentId||'');if(!commentId)throw new Error('缺少评论 ID');var cached=read(commentId);if(cached)return cached;var base=C.resolveHost(false),url=C.query(base+'/loadReplies',{id:commentId}),r=C.get(url,{base:base,referer:base+'/',timeout:12000});if(!r||r.challenge||Number(r.statusCode||0)>=400||!String(r.body||''))throw new Error('回复加载失败：HTTP '+Number((r&&r.statusCode)||0));var body=jsonPart(r.body),out=parseDirect(body,base);if(!out.length)out=parseRows('<div id="hanime-r30-wrap">'+body+'</div>',base);if(!out.length)out=parseRows(body,base);write(commentId,out);return out;};
var baseComments=P.comments;
function digits(v){var m=String(v||'').match(/\d+/);return m?parseInt(m[0],10)||0:0;}
function commentIdFrom(wrapper){var w=nodes(wrapper,'div[id^=reply-section-wrapper]');if(!w.length)return '';var id=firstAttr(w[0],['id']);return id?String(id).split('-').pop():'';}
function parseComments(body,base){var children=nodes(body,'#comment-start > *'),out=[];for(var i=0;i<children.length;i+=4){var g=children.slice(i,i+4);if(!g.length)continue;var wrap='<div>'+g.join('')+'</div>',f=nodes(wrap,'.comment-index-text');if(f.length<2)continue;var u=firstText(f[0],['a&&Text','Text']),c=text(f[1],'Text');if(!u||!c)continue;var rc=digits(firstText(wrap,['div.load-replies-btn&&Text','.load-replies-btn&&Text']));out.push({id:commentIdFrom(wrap),user:u,content:c,time:firstText(f[0],['span&&Text']),avatar:abs(base,firstAttr(wrap,['img&&src','img&&data-src','img&&data-original'])),replyCount:rc});}return out;}
P.comments=function(videoId){var base=C.resolveHost(false),url=C.query(base+'/loadComment',{type:'video',id:videoId});try{var r=C.get(url,{base:base,referer:base+'/watch?v='+videoId,timeout:14000});if(r&&!r.challenge&&Number(r.statusCode||0)<400&&String(r.body||'')){var raw=String(r.body||''),body=raw;try{var j=JSON.parse(raw);if(j&&typeof j.comments==='string')body=j.comments;}catch(e){}var items=parseComments(body,base);if(items.length)return {items:items,csrf:firstAttr(body,['input[name=_token]&&value']),userId:firstAttr(body,['input[name=comment-user-id]&&value'])};}}catch(e){}return baseComments(videoId);};
var baseReply=P.replyComment;P.replyComment=function(id,content){var r=baseReply(id,content);clear(id);return r;};P.clearReplyCache30=clear;
function logged(){try{return !!C.activeAccount();}catch(e){return false;}}
function compose(id,ok){return ok?('input://'+JSON.stringify({value:'',hint:'输入回复内容',js:"if(!input)return 'toast://回复不能为空';try{var p=$.require('hanime').provider();p.replyComment('"+id+"',input);if(p.clearReplyCache30)p.clearReplyCache30('"+id+"');refreshPage(false);return 'toast://回复已发布';}catch(e){return 'toast://'+String(e.message||e);}"})):H.route('hanimeLogin',{});}
E.repliesPage=function(){try{var id=H.pv('id',''),u=H.pv('user','回复'),a=P.replies(id),d=[],ok=logged();setPageTitle(u+' · 回复');d.push(H.sec(u,'共 '+a.length+' 条回复'));d.push(H.btn(ok?'回复此评论':'登录后回复',compose(id,ok),'text_center_1'));for(var i=0;i<a.length;i++){var x=a[i];d.push({title:x.user||'匿名用户',desc:x.time||'',pic_url:x.avatar||'',url:'hiker://empty',col_type:'avatar',extra:{lineVisible:false}});d.push({title:x.content||'',url:'hiker://empty',col_type:'long_text',extra:{lineVisible:false,textSize:16}});d.push({col_type:'line'});}if(!a.length)d.push(H.sec('暂未取得回复','不会缓存空结果；返回评论页后可再次打开。'));setResult(d);}catch(x){setResult([{title:'回复加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9);

/* module: apps/video/hanime1/releases/2.0.0-test.30/library30.js */
/* Hanime1 Test30 public library density cleanup */
(function(P,E,H,U,L){
function setVar(key,val){return $('#noLoading#').lazyRule(function(k,v){if(v===''&&k!=='hanime8_sort')clearMyVar(k);else putMyVar(k,v);refreshPage(false);return 'hiker://empty';},key,String(val));}
function row(d,title,key,items,cur){d.push({title:title,url:'hiker://empty',col_type:'scroll_button'});for(var i=0;i<(items||[]).length;i++){var x=items[i],on=String(cur)===String(x[1]);d.push({title:(on?'✓ ':'')+x[0],url:setVar(key,x[1]),col_type:'scroll_button'});}d.push({col_type:'line_blank'});}
function clear(){return $('#noLoading#').lazyRule(function(){putMyVar('hanime8_sort','最新上傳');clearMyVar('hanime8_genre');clearMyVar('hanime8_date');clearMyVar('hanime8_duration');clearMyVar('hanime8_tags');clearMyVar('hanime8_broad');refreshPage(false);return 'toast://筛选已清空';});}
E.renderLibrary=function(d,page){page=Number(page||1);var s=H.state(),cat=s.cat||{};if(page===1){row(d,'类型','hanime8_genre',cat.genres||[],s.genre);row(d,'排序','hanime8_sort',cat.sorts||[],s.sort);row(d,'日期','hanime8_date',cat.dates||[],s.date);row(d,'时长','hanime8_duration',cat.durations||[],s.duration);var hot=[['全部',''],['无码','無碼'],['中字','中文字幕'],['1080P','1080p'],['60FPS','60FPS'],['AI解码','AI解碼'],['中文配音','中文配音'],['ASMR','ASMR']],tg=(s.tags&&s.tags[0])||'';d.push({title:'标签',url:'hiker://empty',col_type:'scroll_button'});for(var t=0;t<hot.length;t++)d.push({title:(tg===hot[t][1]?'✓ ':'')+hot[t][0],url:U.setSingleTag(hot[t][1]),col_type:'scroll_button'});d.push({title:'全部标签',url:H.route('hanimeVideoFilter',{section:'tags'}),col_type:'scroll_button'});d.push({col_type:'line_blank'});d.push({title:'完整分类',url:H.route('hanimeVideoFilter',{}),col_type:'text_2',extra:{lineVisible:false}});d.push({title:'清空筛选',url:clear(),col_type:'text_2',extra:{lineVisible:false}});}var r=P.publicLibrary({sort:s.sort,genre:s.genre,date:s.date,duration:s.duration,tags:s.tags,broad:s.broad,page:page}),list=r.items||[];if(page===1)d.push(H.sec('影片',H.summary(s)+' · '+list.length+' 部'));for(var i=0;i<list.length;i++)d.push(L.video(list[i],'library'));if(!list.length)d.push(H.sec('暂无结果','调整筛选条件后会立即刷新。'));};
})(HanimeProvider,HanimePages,HanimeUI9,HanimeUI10,HanimeLayout12);

/* module: apps/video/hanime1/releases/2.0.0-test.30/account30.js */
/* Hanime1 Test30 account hub + exact playlist parsing */
(function(C,P,E,H,L){
function clean(v){return C.clean(String(v==null?'':v));}
function nodes(html,sel){try{return pdfa(String(html||''),sel)||[];}catch(e){return [];}}
function text(node,sel){try{return clean(pdfh(node,sel)||'');}catch(e){return '';}}
function attr(node,sel){try{return String(pdfh(node,sel)||'').replace(/&amp;/g,'&').trim();}catch(e){return '';}}
function firstText(node,sels){for(var i=0;i<sels.length;i++){var v=text(node,sels[i]);if(v)return v;}return '';}
function firstAttr(node,sels){for(var i=0;i<sels.length;i++){var v=attr(node,sels[i]);if(v)return v;}return '';}
function abs(base,u){u=String(u||'').trim();return u?C.abs(base,u):'';}
function videoId(u){var m=String(u||'').match(/[?&]v=(\d+)/);return m?m[1]:'';}
function videoCard(n,base){var href=firstAttr(n,['a[href*=watch]&&href','[data-href]&&data-href']),id=videoId(href),title=firstText(n,['.video-title&&Text','.title&&Text','img.main-thumb&&alt','img&&alt']),img=firstAttr(n,['img.main-thumb&&src','img&&data-src','img&&src']);if(!id)return null;return {id:id,title:title||('影片 '+id),img:abs(base,img),artist:firstText(n,['.meta-author a&&Text','.subtitle a&&Text']),duration:firstText(n,['.duration&&Text']),views:firstText(n,['.stats-container .stat-item,1&&Text','.stats-container&&Text']),upload:firstText(n,['.meta-stats span&&Text'])};}
function videoList(h,base){var a=nodes(h,'.playlist-video-list > div.user-tab-item-wrapper'),out=[],seen={};if(!a.length)a=nodes(h,'.user-tab-item-wrapper');for(var i=0;i<a.length;i++){var x=videoCard(a[i],base);if(x&&x.id&&!seen[x.id]){seen[x.id]=1;out.push(x);}}return out;}
function playlistCards(h,base){var a=nodes(h,'.user-tab-item-wrapper,.playlist-item-wrapper,.playlist-card'),out=[],seen={};for(var i=0;i<a.length;i++){var href=firstAttr(a[i],['a.video-link&&href','a[href*=playlist?list=]&&href','a[href*=playlist]&&href']),m=String(href||'').match(/[?&]list=([^&]+)/),id=m?m[1]:'',title=firstText(a[i],['.title&&Text','.playlist-title&&Text']);if(!id||!title||seen[id])continue;seen[id]=1;out.push({id:id,title:title,count:firstText(a[i],['.stat-item&&Text','.playlist-count&&Text']),img:abs(base,firstAttr(a[i],['img.main-thumb&&src','img&&src']))});}return out;}
P.playlist=function(id,sort){var base=C.resolveHost(false),url=C.query(base+'/playlist',{list:id,sort:sort||'latest',page:1}),r=C.get(url,{base:base,referer:base+'/',timeout:15000});if(!r||r.challenge||Number(r.statusCode||0)>=400)throw new Error('片单详情请求失败：HTTP '+Number((r&&r.statusCode)||0));var h=String(r.body||''),items=videoList(h,base);return {id:String(id),title:firstText(h,['.playlist-title&&Text'])||'片单',desc:firstText(h,['.playlist-description&&Text']),author:firstText(h,['.playlist-author-info a&&Text']),cover:abs(base,firstAttr(h,['.playlist-main-thumbnail&&src'])),count:firstText(h,['#sidebar-video-count&&Text']),views:firstText(h,['.playlist-stats&&Text']),items:items,csrf:firstAttr(h,['meta[name=csrf-token]&&content','input[name=_token]&&value'])};};
P.librarySection30=function(kind){var a=C.activeAccount();if(!a)throw new Error('请先登录');var base=C.resolveHost(false),id=String(a.id||''),path=kind==='watchLater'?('/user/'+id+'/saves'):kind==='favorites'?('/user/'+id+'/likes'):kind==='playlists'?('/user/'+id+'/playlists'):kind==='history'?('/user/'+id+'/histories?sort=latest&page=1'):'/subscriptions?page=1',r=C.get(base+path,{base:base,referer:base+'/',timeout:15000});if(!r||r.challenge||Number(r.statusCode||0)>=400)throw new Error('账号内容加载失败：HTTP '+Number((r&&r.statusCode)||0));var h=String(r.body||'');return kind==='playlists'?{playlists:playlistCards(h,base),items:[]}:{playlists:[],items:videoList(h,base)};};
E.playlistPage=function(){try{var id=H.pv('id',''),p=P.playlist(id,'latest'),d=[];setPageTitle(p.title);d.push({title:p.title,desc:[p.author,p.count?('共 '+p.count+' 部'):'',p.desc].filter(Boolean).join(' · '),pic_url:p.cover||'',url:'hiker://empty',col_type:'movie_1_left_pic',extra:{lineVisible:false}});d.push(H.btn('修改名称','input://'+JSON.stringify({value:p.title||'',hint:'片单名称',js:"try{var m=$.require('hanime'),x=m.provider().playlist('"+id+"','latest');m.provider().updatePlaylist('"+id+"',input,x.desc||'',false);refreshPage(false);return 'toast://已修改';}catch(e){return 'toast://'+String(e.message||e);}"}),'text_2'));d.push(H.btn('删除片单','confirm://确认删除该片单？.js:'+$.toString(function(pid){try{$.require('hanime').provider().updatePlaylist(pid,'','',true);back(true);return 'toast://已删除';}catch(e){return 'toast://'+String(e.message||e);}},id),'text_2'));d.push(H.sec('影片',p.items.length+' 部'));for(var i=0;i<p.items.length;i++)d.push(L.video(p.items[i],'library'));if(!p.items.length)d.push(H.sec('暂无影片','片单存在，但当前没有解析到影片卡片。'));setResult(d);}catch(x){setResult([{title:'片单加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
function choose(kind){return $('#noLoading#').lazyRule(function(k){putMyVar('hanime30_my_section',k);refreshPage(false);return 'hiker://empty';},kind);}
E.renderMy=function(d){var acc=C.activeAccount();if(!acc){d.push(H.sec('我的','登录后查看片单、收藏、稍后看、订阅和历史。'));d.push(H.btn('登录 Hanime1',H.route('hanimeLogin',{}),'text_center_1'));return;}d.push({title:acc.name||('用户 '+acc.id),desc:acc.email||('账号 ID '+acc.id),pic_url:acc.avatar||'',url:H.route('hanimeAccount',{}),col_type:'avatar',extra:{lineVisible:false}});var cur=getMyVar('hanime30_my_section','playlists'),tabs=[['片单','playlists'],['收藏','favorites'],['稍后看','watchLater'],['订阅','subscriptions'],['历史','history']];for(var i=0;i<tabs.length;i++)d.push({title:(cur===tabs[i][1]?'✓ ':'')+tabs[i][0],url:choose(tabs[i][1]),col_type:'scroll_button'});d.push({col_type:'line_blank'});try{var r=P.librarySection30(cur);if(cur==='playlists'){d.push(H.sec('我的片单',r.playlists.length+' 个'));for(var j=0;j<r.playlists.length;j++){var p=r.playlists[j];d.push({title:p.title,desc:p.count||'',pic_url:p.img||'',url:H.route('hanimePlaylist',{id:p.id}),col_type:'movie_1_left_pic',extra:{lineVisible:false}});}if(!r.playlists.length)d.push(H.sec('暂无片单'));}else{var labels={favorites:'收藏',watchLater:'稍后看',subscriptions:'订阅',history:'观看历史'},list=r.items||[];d.push(H.sec(labels[cur]||'账号内容',list.length+' 部'));for(var k=0;k<list.length;k++)d.push(L.video(list[k],'library'));if(!list.length)d.push(H.sec('暂无内容','当前栏目为空，或官网未返回可解析影片。'));}}catch(e){d.push(H.sec('账号内容加载失败',String(e.message||e)));d.push(H.btn('重新登录',H.route('hanimeLogin',{}),'text_center_1'));}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeLayout12);

/* module: apps/video/hanime1/releases/2.0.0-test.30/ui30.js */
/* Hanime1 Test30 compact recommendation + player-safe detail actions */
(function(C,P,E,H,L){
var ROOT='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/hanime1/assets/icons/';
function icon(n,on){return ROOT+n+(on?'_active':'')+'.svg?v=30';}
function creatorRoute(type,o){o=o||{};o.creatorType=type;return H.route('hanimeVideoResults',o);}
function play(id){return $('#noLoading#').lazyRule(function(x){return $.require('hanime').play(x);},id);}
function tab(title,id,cur,ico){return {title:title,pic_url:icon(ico,cur===id),url:$('#noLoading#').lazyRule(function(v){putMyVar('hanime10_tab',v);refreshPage(false);return 'hiker://empty';},id),col_type:'icon_5_no_crop',extra:{lineVisible:false}};}
function featured(d,x){if(!x||!x.id)return;d.push(H.sec('精选推荐'));d.push({title:x.title||'推荐影片',desc:x.meta||[x.artist,x.views].filter(Boolean).join(' · '),pic_url:x.img||x.cover||'',url:H.route('hanimeDetail',{id:x.id,title:x.title}),col_type:'movie_1_left_pic',extra:{lineVisible:false}});}
function feed(d){var h=P.home();featured(d,h.featured);for(var i=0;i<h.sections.length;i++){var s=h.sections[i],list=s.items||[];d.push(H.sec(s.title||'推荐',list.length+' 部'));for(var j=0;j<Math.min(12,list.length);j++)d.push(L.video(list[j],'home'));if(i<h.sections.length-1)d.push({col_type:'line_blank'});}}
function comics(d){d.push({title:'标签',url:H.route('hanimeComicFilter',{path:'/comics/tags'}),col_type:'scroll_button'});d.push({title:'作者',url:H.route('hanimeComicFilter',{path:'/comics/artists'}),col_type:'scroll_button'});d.push({title:'角色',url:H.route('hanimeComicFilter',{path:'/comics/characters'}),col_type:'scroll_button'});d.push({title:'同人',url:H.route('hanimeComicFilter',{path:'/comics/parodies'}),col_type:'scroll_button'});d.push({title:'社团',url:H.route('hanimeComicFilter',{path:'/comics/groups'}),col_type:'scroll_button'});d.push({col_type:'line_blank'});var h=P.comicHome();d.push(H.sec('热门漫画',(h.hot||[]).length+' 部'));for(var i=0;i<Math.min(12,(h.hot||[]).length);i++)d.push(L.comic(h.hot[i],'comicHome'));d.push(H.sec('最新漫画',(h.latest||[]).length+' 部'));for(var j=0;j<(h.latest||[]).length;j++)d.push(L.comic(h.latest[j],'comicHome'));}
E.home=function(){try{setPageTitle('Hanime1');var d=[],page=Number(MY_PAGE||1),cur=getMyVar('hanime10_tab','home');if(page===1){d.push({title:'搜索',url:"if(!input)return 'hiker://empty';putMyVar('hanime2_search_q',input);return 'hiker://page/hanimeSearch?rule=&simple=true&q='+encodeURIComponent(input);",col_type:'input',extra:{hint:'搜索影片 / 作者',defaultValue:'',lineVisible:false}});d.push(tab('推荐','home',cur,'recommend'));d.push(tab('片库','library',cur,'library'));d.push(tab('漫画','comic',cur,'comic'));d.push(tab('我的','my',cur,'account'));d.push(tab('设置','settings',cur,'settings'));d.push({col_type:'line_blank'});}if(cur==='home')feed(d);else if(cur==='library')E.renderLibrary(d,page);else if(cur==='comic')comics(d);else if(cur==='my')E.renderMy(d);else E.renderSettings(d);setResult(d);}catch(x){setResult([{title:'Hanime1 加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
function secondary(t,i,u){return {title:t,pic_url:icon(i,false),url:u,col_type:'icon_small_3',extra:{lineVisible:false}};}
function epLabel(v,i){var t=String((v&&v.title)||''),m=t.match(/(?:第\s*)?(\d+)\s*(?:話|话|集)/i)||t.match(/#\s*(\d+)/)||t.match(/\b(?:EP?|Part)\s*[-_. ]?(\d+)\b/i);return m?('第'+m[1]+'集'):('第'+(i+1)+'集');}
E.detail=function(){try{var id=H.pv('id','');if(!id)throw new Error('缺少视频 ID');var v=P.video(id),d=[],top=(v.sources&&v.sources.length)?String(v.sources[0].quality||'最高'):'最高',logged=false;try{logged=!!C.activeAccount();}catch(e){}if(v.artist&&P.rememberArtist28)P.rememberArtist28(v.artist,v.artistAvatar||'',v.artist,v.artistCount||'');setPageTitle(v.title);d.push({title:v.title,desc:[v.genre,v.views?('观看 '+v.views):'',v.upload].filter(Boolean).join(' · '),pic_url:v.cover||'',url:play(id),col_type:'movie_1_vertical_pic_blur',extra:{gradient:true,lineVisible:false,inheritTitle:false,pageTitle:v.title,id:'hanime-video-'+id}});d.push({title:'播放 · '+top,pic_url:icon('play',true),url:play(id),col_type:'text_icon',extra:{lineVisible:false,id:'hanime-play-'+id}});d.push(secondary('评论'+(v.commentCount!==undefined?' '+v.commentCount:''),'comment',H.route('hanimeComments',{id:id,title:v.title})));d.push(secondary('加入片单','playlist',logged?H.route('hanimePlaylistPicker',{id:id}):H.route('hanimeLogin',{})));d.push(secondary(v.download?'下载原片':'暂无原片','download',v.download?('download://'+v.download):'hiker://empty'));var pl=v.playlist||[];if(pl.length>1){d.push(H.sec('选集 · '+pl.length,'点任意一集直接播放'));for(var p=0;p<pl.length;p++){var ep=pl[p],sel=String(ep.id)===String(id),lab=(sel?'▶ ':'')+epLabel(ep,p);d.push({title:lab,url:play(ep.id),col_type:'scroll_button',extra:{lineVisible:false,inheritTitle:false,pageTitle:ep.title||v.title,id:'hanime-episode-'+ep.id,cls:'playlist hanime-episodes'}});}d.push({col_type:'line_blank'});}if(v.artist||(v.uploader&&v.uploader.name)){d.push(H.sec('创作者'));if(v.artist)d.push({title:v.artist,desc:'作者 · 查看作者主页与作品',pic_url:v.artistAvatar||'',url:creatorRoute('artist',{creatorName:v.artist,creatorAvatar:v.artistAvatar||''}),col_type:'avatar',extra:{lineVisible:false}});if(v.uploader&&v.uploader.name)d.push({title:v.uploader.name,desc:'上传者 · 查看公开上传主页',pic_url:v.uploader.avatar||'',url:v.uploader.id?creatorRoute('uploader',{userId:v.uploader.id,creatorName:v.uploader.name,creatorAvatar:v.uploader.avatar||''}):H.route('hanimeVideoResults',{query:v.uploader.name}),col_type:'avatar',extra:{lineVisible:false}});}d.push(H.sec('作品信息'));if(v.genre)d.push(H.chip('类型 · '+v.genre,H.route('hanimeVideoResults',{genre:v.genre})));if(v.views)d.push(H.chip('观看 · '+v.views,'hiker://empty'));if(v.upload)d.push(H.chip('上传 · '+v.upload,'hiker://empty'));if(v.duration)d.push(H.chip('时长 · '+v.duration,'hiker://empty'));if(v.tags&&v.tags.length){d.push(H.sec('内容标签'));for(var i=0;i<Math.min(12,v.tags.length);i++){var tg=v.tags[i];d.push(H.chip(tg.name+(tg.count?' · '+tg.count:''),H.route('hanimeVideoResults',{tag:tg.name})));}if(v.tags.length>12)d.push(H.chip('全部标签 · '+v.tags.length,H.route('hanimeVideoFilter',{section:'tags'})));}if(v.caption)d.push({title:'简介',desc:v.caption,url:'hiker://empty',col_type:'long_text',extra:{lineVisible:false,textSize:16}});if(v.sources&&v.sources.length)d.push(H.sec('画质','默认优先 '+top+' · '+v.sources.map(function(s){return s.quality||'默认';}).join(' / ')));if(v.related&&v.related.length){d.push(H.sec('相关推荐',v.related.length+' 部'));for(var j=0;j<v.related.length;j++)d.push(L.video(v.related[j],'related'));}setResult(d);}catch(x){setResult([{title:'详情加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeLayout12);

/* module: apps/video/hanime1/releases/2.0.0-test.30/settings30.js */
/* Hanime1 Test30 settings */
(function(C,E,H){
var BUILD='2.0.0-test.30',BUILDNO=20030;
var BOOT='',VER=22008;
function act(kind){return $('#noLoading#').lazyRule(function(boot,ver,a){try{/* local mode: no remote boot */var r;if(a==='check'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});return 'toast://'+(r.hasUpdate?'发现新测试版 '+r.latest.version:'当前已是最新测试版');}if(a==='update'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok&&r.changed){refreshPage(false);return 'toast://已更新到 '+r.current.version;}return 'toast://'+(r.error||'暂无更新');}if(a==='rollback'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://已回退 '+r.current.version;}return 'toast://'+(r.error||'没有可回退版本');}if(a==='reinstall'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://当前测试版已重新加载';}return 'toast://'+(r.error||'重新加载失败');}if(a==='reset'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://已恢复 Test30 安装基线';}return 'toast://'+(r.error||'恢复失败');}return 'toast://未知操作';}catch(e){return 'toast://更新链异常：'+String(e.message||e);}},BOOT,VER,kind);}
E.renderSettings=function(d){var st=C.state(),acc=C.activeAccount();d.push(H.sec('账号',acc?(acc.name+(acc.email?' · '+acc.email:'')):'未登录'));d.push(H.btn(acc?'账号中心':'登录 Hanime1',acc?H.route('hanimeAccount',{}):H.route('hanimeLogin',{}),'text_center_1'));d.push(H.sec('界面','推荐页、片库、详情主操作已进入新一轮产品化调整。'));d.push(H.btn('页面封面布局',H.route('hanimeLayoutSettings',{}),'text_center_1'));d.push(H.sec('网络','当前线路 · '+st.base));d.push(H.btn('重新检测线路',$('#noLoading#').lazyRule(function(){clearItem('hanime2_active_host');clearItem('hanime2_host_ts');try{var h=$.require('hanime').core().resolveHost(true);refreshPage(false);return 'toast://当前线路 '+h;}catch(e){return 'toast://'+String(e.message||e);}}),'text_2'));d.push(H.btn('浏览器验证',H.route('hanimeVerify',{url:st.base}),'text_2'));d.push(H.sec('测试版本',BUILD+' · Build '+BUILDNO+' · Shell v4'));d.push(H.btn('检查更新',act('check'),'text_2'));d.push(H.btn('更新测试版',act('update'),'text_2'));d.push(H.sec('维护','Stable 2.0.0 / Build20029 已冻结为兜底；Test30 可随时回退。'));d.push(H.btn('重新加载当前版本',act('reinstall'),'text_3'));d.push(H.btn('回退上一测试版',act('rollback'),'text_3'));d.push(H.btn('恢复安装基线',act('reset'),'text_3'));};
HanimePages.build=BUILD;HanimeCore.build=BUILD;HanimeProvider.build=BUILD;
})(HanimeCore,HanimePages,HanimeUI9);

/* module: apps/video/hanime1/releases/2.0.0-test.31/patch31.js */
/* Hanime1 Test31 selector hardening before device validation */
(function(C,P){
function clean(v){return C.clean(String(v==null?'':v));}
function nodes(html,sel){try{return pdfa(String(html||''),sel)||[];}catch(e){return [];}}
function text(node,sel){try{return clean(pdfh(node,sel)||'');}catch(e){return '';}}
function attr(node,sel){try{return String(pdfh(node,sel)||'').replace(/&amp;/g,'&').trim();}catch(e){return '';}}
function firstText(node,sels){for(var i=0;i<sels.length;i++){var v=text(node,sels[i]);if(v)return v;}return '';}
function firstAttr(node,sels){for(var i=0;i<sels.length;i++){var v=attr(node,sels[i]);if(v)return v;}return '';}
function abs(base,u){u=String(u||'').trim();return u?C.abs(base,u):'';}
function replyId(w){var m=String(w||'').match(/\bid\s*=\s*(["'])reply-section-wrapper-([^"']+)\1/i);return m?m[2]:'';}
function replyCount(w){var s=firstText(w,['div.load-replies-btn&&Text','.load-replies-btn&&Text']),m=String(s||'').match(/\d+/);return m?parseInt(m[0],10)||0:0;}
var baseComments=P.comments;
P.comments=function(videoId){var r=baseComments(videoId),items=(r&&r.items)||[];if(!items.length)return r;try{var base=C.resolveHost(false),x=C.get(C.query(base+'/loadComment',{type:'video',id:videoId}),{base:base,referer:base+'/watch?v='+videoId,timeout:14000});if(x&&!x.challenge&&Number(x.statusCode||0)<400&&String(x.body||'')){var raw=String(x.body||''),body=raw;try{var j=JSON.parse(raw);if(j&&typeof j.comments==='string')body=j.comments;}catch(e){}var children=nodes(body,'#comment-start > *'),groups=[];for(var i=0;i<children.length;i+=4){var g=children.slice(i,i+4);if(g.length)groups.push('<div>'+g.join('')+'</div>');}if(groups.length===items.length){for(var k=0;k<items.length;k++){var id=replyId(groups[k]);if(id)items[k].id=id;var rc=replyCount(groups[k]);if(rc||items[k].replyCount)items[k].replyCount=rc;}}}}catch(e){}return r;};
function videoId(u){var m=String(u||'').match(/[?&]v=(\d+)/);return m?m[1]:'';}
function videoCard(n,base){var href=firstAttr(n,['a[href*=watch]&&href','[data-href]&&data-href']),id=videoId(href),title=firstText(n,['.video-title&&Text','.title&&Text','img.main-thumb&&alt','img&&alt']),img=firstAttr(n,['img.main-thumb&&src','img&&data-src','img&&src']);if(!id)return null;return {id:id,title:title||('影片 '+id),img:abs(base,img),artist:firstText(n,['.meta-author a&&Text','.subtitle a&&Text']),duration:firstText(n,['.duration&&Text']),views:firstText(n,['.stats-container&&Text']),upload:firstText(n,['.meta-stats span&&Text'])};}
function videoList(h,base){var a=nodes(h,'.playlist-video-list > div.user-tab-item-wrapper'),out=[],seen={};if(!a.length)a=nodes(h,'.user-tab-item-wrapper');for(var i=0;i<a.length;i++){var x=videoCard(a[i],base);if(x&&x.id&&!seen[x.id]){seen[x.id]=1;out.push(x);}}return out;}
function playlistCards(h,base){var a=nodes(h,'.user-tab-item-wrapper,.playlist-item-wrapper,.playlist-card'),out=[],seen={};for(var i=0;i<a.length;i++){var href=firstAttr(a[i],['a.video-link&&href','a[href*="playlist?list="]&&href','a[href*=playlist]&&href']),m=String(href||'').match(/[?&]list=([^&]+)/),id=m?m[1]:'',title=firstText(a[i],['.title&&Text','.playlist-title&&Text']);if(!id||!title||seen[id])continue;seen[id]=1;out.push({id:id,title:title,count:firstText(a[i],['.stat-item&&Text','.playlist-count&&Text']),img:abs(base,firstAttr(a[i],['img.main-thumb&&src','img&&src']))});}return out;}
P.playlist=function(id,sort){var base=C.resolveHost(false),url=C.query(base+'/playlist',{list:id,sort:sort||'latest',page:1}),r=C.get(url,{base:base,referer:base+'/',timeout:15000});if(!r||r.challenge||Number(r.statusCode||0)>=400)throw new Error('片单详情请求失败：HTTP '+Number((r&&r.statusCode)||0));var h=String(r.body||'');return {id:String(id),title:firstText(h,['.playlist-title&&Text'])||'片单',desc:firstText(h,['.playlist-description&&Text']),author:firstText(h,['.playlist-author-info a&&Text']),cover:abs(base,firstAttr(h,['.playlist-main-thumbnail&&src'])),count:firstText(h,['#sidebar-video-count&&Text']),views:firstText(h,['.playlist-stats&&Text']),items:videoList(h,base),csrf:firstAttr(h,['meta[name=csrf-token]&&content','input[name=_token]&&value'])};};
var baseSection=P.librarySection30;
P.librarySection30=function(kind){if(kind!=='playlists')return baseSection(kind);var a=C.activeAccount();if(!a)throw new Error('请先登录');var base=C.resolveHost(false),url=base+'/user/'+String(a.id||'')+'/playlists',r=C.get(url,{base:base,referer:base+'/',timeout:15000});if(!r||r.challenge||Number(r.statusCode||0)>=400)throw new Error('账号片单加载失败：HTTP '+Number((r&&r.statusCode)||0));return {playlists:playlistCards(String(r.body||''),base),items:[]};};
})(HanimeCore,HanimeProvider);

/* module: apps/video/hanime1/releases/2.0.0-test.31/settings31.js */
/* Hanime1 Test31 settings */
(function(C,E,H){
var BUILD='2.0.0-test.31',BUILDNO=20031;
var BOOT='',VER=22008;
function act(kind){return $('#noLoading#').lazyRule(function(boot,ver,a){try{/* local mode: no remote boot */var r;if(a==='check'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});return 'toast://'+(r.hasUpdate?'发现新测试版 '+r.latest.version:'当前已是最新测试版');}if(a==='update'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok&&r.changed){refreshPage(false);return 'toast://已更新到 '+r.current.version;}return 'toast://'+(r.error||'暂无更新');}if(a==='rollback'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://已回退 '+r.current.version;}return 'toast://'+(r.error||'没有可回退版本');}if(a==='reinstall'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://当前测试版已重新加载';}return 'toast://'+(r.error||'重新加载失败');}if(a==='reset'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://已恢复 Test31 安装基线';}return 'toast://'+(r.error||'恢复失败');}return 'toast://未知操作';}catch(e){return 'toast://更新链异常：'+String(e.message||e);}},BOOT,VER,kind);}
E.renderSettings=function(d){var st=C.state(),acc=C.activeAccount();d.push(H.sec('账号',acc?(acc.name+(acc.email?' · '+acc.email:'')):'未登录'));d.push(H.btn(acc?'账号中心':'登录 Hanime1',acc?H.route('hanimeAccount',{}):H.route('hanimeLogin',{}),'text_center_1'));d.push(H.sec('界面','推荐页、片库、详情主操作已进入新一轮产品化调整。'));d.push(H.btn('页面封面布局',H.route('hanimeLayoutSettings',{}),'text_center_1'));d.push(H.sec('网络','当前线路 · '+st.base));d.push(H.btn('重新检测线路',$('#noLoading#').lazyRule(function(){clearItem('hanime2_active_host');clearItem('hanime2_host_ts');try{var h=$.require('hanime').core().resolveHost(true);refreshPage(false);return 'toast://当前线路 '+h;}catch(e){return 'toast://'+String(e.message||e);}}),'text_2'));d.push(H.btn('浏览器验证',H.route('hanimeVerify',{url:st.base}),'text_2'));d.push(H.sec('测试版本',BUILD+' · Build '+BUILDNO+' · Shell v4'));d.push(H.btn('检查更新',act('check'),'text_2'));d.push(H.btn('更新测试版',act('update'),'text_2'));d.push(H.sec('维护','Stable 2.0.0 / Build20029 已冻结为兜底；Test31 可随时回退。'));d.push(H.btn('重新加载当前版本',act('reinstall'),'text_3'));d.push(H.btn('回退上一测试版',act('rollback'),'text_3'));d.push(H.btn('恢复安装基线',act('reset'),'text_3'));};
HanimePages.build=BUILD;HanimeCore.build=BUILD;HanimeProvider.build=BUILD;
})(HanimeCore,HanimePages,HanimeUI9);

/* module: apps/video/hanime1/releases/2.0.0-test.32/account32.js */
/* Hanime1 Test32 account: browser-session aware My/Account center */
(function(C,P,E,H,L){
var oldActive=C.activeAccount,profileCache=null,profileTs=0,PROFILE_TTL=45000;
function clean(v){return C.clean(String(v==null?'':v));}
function nodes(html,sel){try{return pdfa(String(html||''),sel)||[];}catch(e){return [];}}
function text(node,sel){try{return clean(pdfh(node,sel)||'');}catch(e){return '';}}
function attr(node,sel){try{return String(pdfh(node,sel)||'').replace(/&amp;/g,'&').trim();}catch(e){return '';}}
function firstText(node,sels){for(var i=0;i<sels.length;i++){var v=text(node,sels[i]);if(v)return v;}return '';}
function firstAttr(node,sels){for(var i=0;i<sels.length;i++){var v=attr(node,sels[i]);if(v)return v;}return '';}
function abs(base,u){u=String(u||'').trim();return u?C.abs(base,u):'';}
function videoId(u){var m=String(u||'').match(/[?&]v=(\d+)/);return m?m[1]:'';}
function profileItem(p){return p?{id:String(p.id||''),name:p.name||('用户 '+p.id),email:p.email||'',avatar:p.avatar||p.avatarUrl||'',cookie:p.cookie||'',base:p.base||'',browserSession:true}:null;}
function browserProfile(){try{var st=C.state();if(st&&st.managed)return null;var base=(st&&st.base)||C.resolveHost(false),cookie=C.browserCookie(base);if(!cookie)return null;if(profileCache&&Date.now()-profileTs<PROFILE_TTL)return profileCache;var p=P.profile();if(!p||!p.id)return null;profileCache=profileItem(p);profileTs=Date.now();return profileCache;}catch(e){return null;}}
C.activeAccount=function(){var a=null;try{a=oldActive();}catch(e){}return a||browserProfile();};
P.sessionProfile32=function(){var a=C.activeAccount();if(a)return a;return browserProfile();};
P.clearSessionProfile32=function(){profileCache=null;profileTs=0;};
function card(n,base){var href=firstAttr(n,['a[href*=watch]&&href','a.video-link&&href','[data-href]&&data-href','a&&href']),id=videoId(href),title=firstText(n,['.video-title&&Text','.title&&Text','.home-rows-videos-title&&Text','img.main-thumb&&alt','img&&alt']),img=firstAttr(n,['img.main-thumb&&src','img&&data-src','img&&src']);if(!id)return null;return {id:id,title:title||('影片 '+id),img:abs(base,img),artist:firstText(n,['.meta-author a&&Text','.subtitle a&&Text','.subtitle&&Text']),duration:firstText(n,['.duration&&Text','.card-mobile-duration&&Text']),views:firstText(n,['.stats-container&&Text','.card-mobile-meta&&Text']),upload:firstText(n,['.meta-stats span&&Text','.card-mobile-meta&&Text'])};}
function videoList(h,base){var out=[],seen={},sels=['.playlist-video-list > div.user-tab-item-wrapper','.user-tab-item-wrapper','div.horizontal-card','div[class^=video-item-container]','.home-rows-videos-wrapper > *','a[href*=watch]'];for(var s=0;s<sels.length;s++){var a=nodes(h,sels[s]);for(var i=0;i<a.length;i++){var x=card(a[i],base);if(x&&x.id&&!seen[x.id]){seen[x.id]=1;out.push(x);}}if(out.length&&s<2)break;}return out;}
function playlistCards(h,base){var a=nodes(h,'.user-tab-item-wrapper,.playlist-item-wrapper,.playlist-card'),out=[],seen={};for(var i=0;i<a.length;i++){var href=firstAttr(a[i],['a.video-link&&href','a[href*="playlist?list="]&&href','a[href*=playlist]&&href']),m=String(href||'').match(/[?&]list=([^&]+)/),id=m?m[1]:'',title=firstText(a[i],['.title&&Text','.playlist-title&&Text']);if(!id||!title||seen[id])continue;seen[id]=1;out.push({id:id,title:title,count:firstText(a[i],['.stat-item&&Text','.playlist-count&&Text']),img:abs(base,firstAttr(a[i],['img.main-thumb&&src','img&&src']))});}return out;}
P.librarySection30=function(kind){var a=P.sessionProfile32();if(!a||!a.id)throw new Error('请先登录');var base=C.resolveHost(false),id=String(a.id),path=kind==='watchLater'?('/user/'+id+'/saves'):kind==='favorites'?('/user/'+id+'/likes'):kind==='playlists'?('/user/'+id+'/playlists'):kind==='history'?('/user/'+id+'/histories?sort=latest&page=1'):'/subscriptions?page=1',r=C.get(base+path,{base:base,referer:base+'/',timeout:15000});if(!r||r.challenge||Number(r.statusCode||0)>=400)throw new Error('账号内容加载失败：HTTP '+Number((r&&r.statusCode)||0));var h=String(r.body||'');return kind==='playlists'?{playlists:playlistCards(h,base),items:[]}:{playlists:[],items:videoList(h,base)};};
function chooseAccountSection(k){return $('#noLoading#').lazyRule(function(v){putMyVar('hanime32_account_section',v);refreshPage(false);return 'hiker://empty';},k);}
function renderSection(d,cur){var r=P.librarySection30(cur);if(cur==='playlists'){d.push(H.sec('我的片单',r.playlists.length+' 个'));for(var i=0;i<r.playlists.length;i++){var p=r.playlists[i];d.push({title:p.title,desc:p.count||'',pic_url:p.img||'',url:H.route('hanimePlaylist',{id:p.id}),col_type:'movie_1_left_pic',extra:{lineVisible:false}});}if(!r.playlists.length)d.push(H.sec('暂无片单','官网当前没有返回可解析片单。'));return;}var names={favorites:'收藏',watchLater:'稍后看',subscriptions:'订阅',history:'观看历史'},list=r.items||[];d.push(H.sec(names[cur]||'账号内容',list.length+' 部'));for(var j=0;j<list.length;j++)d.push(L.video(list[j],'library'));if(!list.length)d.push(H.sec('暂无内容','当前栏目为空，或官网当前没有返回可解析影片。'));}
E.accountPage=function(){try{setPageTitle('账号中心');var d=[],p=null;try{p=P.profile();}catch(e){}if(!p||!p.id){d.push(H.sec('未登录','请先完成 Hanime1 登录。'));d.push(H.btn('登录 Hanime1',H.route('hanimeLogin',{}),'text_center_1'));setResult(d);return;}profileCache=profileItem(p);profileTs=Date.now();d.push({title:p.name||('用户 '+p.id),desc:[p.email,p.joined,'ID '+p.id].filter(Boolean).join(' · '),pic_url:p.avatar||'',url:'hiker://empty',col_type:'avatar',extra:{lineVisible:false}});var cur=getMyVar('hanime32_account_section','playlists'),tabs=[['片单','playlists'],['收藏','favorites'],['稍后看','watchLater'],['订阅','subscriptions'],['历史','history']];for(var i=0;i<tabs.length;i++)d.push({title:(cur===tabs[i][1]?'✓ ':'')+tabs[i][0],url:chooseAccountSection(tabs[i][1]),col_type:'scroll_button'});d.push({col_type:'line_blank'});try{renderSection(d,cur);}catch(e){d.push(H.sec('账号内容加载失败',String(e.message||e)));}d.push(H.sec('账号资料'));d.push(H.btn('修改昵称','input://'+JSON.stringify({value:p.name||'',hint:'新昵称',js:"try{var p=$.require('hanime').provider(),x=p.profile();p.updateProfile(input,x.email||'');if(p.clearSessionProfile32)p.clearSessionProfile32();refreshPage(false);return 'toast://资料已更新';}catch(e){return 'toast://'+String(e.message||e);}"}),'text_2'));d.push(H.btn('修改邮箱','input://'+JSON.stringify({value:p.email||'',hint:'新邮箱',js:"try{var p=$.require('hanime').provider(),x=p.profile();p.updateProfile(x.name||'',input);if(p.clearSessionProfile32)p.clearSessionProfile32();refreshPage(false);return 'toast://邮箱已更新';}catch(e){return 'toast://'+String(e.message||e);}"}),'text_2'));d.push(H.btn('修改密码',H.route('hanimePassword',{}),'text_2'));d.push(H.btn('官网账号页面','x5://'+(p.base||C.resolveHost(false))+'/user/'+p.id+'/edit','text_2'));var saved=null;try{saved=oldActive();}catch(e){}if(!saved)d.push(H.btn('保存当前登录',$('#noLoading#').lazyRule(function(){try{var p=$.require('hanime').provider(),a=p.syncBrowserAccount();if(p.clearSessionProfile32)p.clearSessionProfile32();refreshPage(false);return 'toast://已保存 '+a.name;}catch(e){return 'toast://'+String(e.message||e);}}),'text_center_1'));d.push(H.btn('重新登录',H.route('hanimeLogin',{}),'text_center_1'));setResult(d);}catch(x){setResult([{title:'账号中心失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeLayout12);


/* module: apps/video/hanime1/releases/2.0.0-test.32/community32.js */
/* Hanime1 Test32 community: resolve reply thread by video/comment index */
(function(C,P,E,H){
var ID_PREFIX='hanime32_comment_ids_',ID_TTL=120000;
function clean(v){return C.clean(String(v==null?'':v));}
function jsonPart(raw,key){try{var j=JSON.parse(String(raw||''));if(j&&typeof j[key]==='string')return j[key];}catch(e){}return String(raw||'');}
function xa(html,path){try{if(typeof xpathArray==='function')return xpathArray(String(html||''),path)||[];if(typeof xpa==='function')return xpa(String(html||''),path)||[];}catch(e){}return [];}
function idKey(videoId){return ID_PREFIX+String(videoId||'');}
function readIds(videoId){try{var raw=getItem(idKey(videoId),'');if(!raw)return null;var x=JSON.parse(raw);if(!x||!Array.isArray(x.ids)||!x.ids.length||Date.now()-Number(x.ts||0)>ID_TTL){clearItem(idKey(videoId));return null;}return x.ids;}catch(e){return null;}}
function writeIds(videoId,ids){if(!ids||!ids.length)return;try{setItem(idKey(videoId),JSON.stringify({ts:Date.now(),ids:ids}));}catch(e){}}
function extractIds(body){var out=[],seen={},re=/\bid\s*=\s*(["'])reply-section-wrapper-([^"']+)\1/gi,m;while((m=re.exec(String(body||'')))!==null){var id=String(m[2]||'');if(id&&!seen[id]){seen[id]=1;out.push(id);}if(m.index===re.lastIndex)re.lastIndex++;}if(out.length)return out;var a=xa(body,'//*[@id="comment-start"]//div[starts-with(@id,"reply-section-wrapper")]/@id');for(var i=0;i<a.length;i++){var s=String(a[i]||''),p='reply-section-wrapper-',id=s.indexOf(p)===0?s.slice(p.length):s;if(id&&!seen[id]){seen[id]=1;out.push(id);}}return out;}
P.commentIds32=function(videoId,force){videoId=String(videoId||'');if(!videoId)return [];if(!force){var c=readIds(videoId);if(c)return c;}var base=C.resolveHost(false),url=C.query(base+'/loadComment',{type:'video',id:videoId}),r=C.get(url,{base:base,referer:base+'/watch?v='+videoId,timeout:14000});if(!r||r.challenge||Number(r.statusCode||0)>=400||!String(r.body||''))return [];var ids=extractIds(jsonPart(r.body,'comments'));writeIds(videoId,ids);return ids;};
P.resolveReplyId32=function(videoId,index,fallback){var ids=P.commentIds32(videoId,false),i=Number(index);if(i>=0&&i<ids.length&&ids[i])return String(ids[i]);return String(fallback||'');};
function logged(){try{return !!P.profile();}catch(e){return false;}}
function composeReply(id,ok){return ok?('input://'+JSON.stringify({value:'',hint:'输入回复内容',js:"if(!input)return 'toast://回复不能为空';try{var p=$.require('hanime').provider();p.replyComment('"+id+"',input);if(p.clearReplyCache30)p.clearReplyCache30('"+id+"');refreshPage(false);return 'toast://回复已发布';}catch(e){return 'toast://'+String(e.message||e);}"})):H.route('hanimeLogin',{});}
function replyCard(d,x){d.push({title:x.user||'匿名用户',desc:x.time||'',pic_url:x.avatar||'',url:'hiker://empty',col_type:'avatar',extra:{lineVisible:false}});d.push({title:x.content||'',url:'hiker://empty',col_type:'long_text',extra:{lineVisible:false,textSize:16}});d.push({col_type:'line'});}
E.repliesPage=function(){try{var fallback=H.pv('id',''),videoId=H.pv('videoId',''),idx=Number(H.pv('index','-1')),expected=Number(H.pv('count','0')||0),u=H.pv('user','回复'),id=P.resolveReplyId32(videoId,idx,fallback),a=id?P.replies(id):[],used=id;if((!a||!a.length)&&fallback&&fallback!==id){var b=P.replies(fallback);if(b&&b.length){a=b;used=fallback;}}a=a||[];var d=[],ok=logged();setPageTitle(u+' · 回复');d.push(H.sec(u,'共 '+a.length+' 条回复'+(expected?(' · 原评论显示 '+expected+' 条'):'')));d.push(H.btn(ok?'回复此评论':'登录后回复',composeReply(used||fallback,ok),'text_center_1'));for(var i=0;i<a.length;i++)replyCard(d,a[i]);if(!a.length){d.push(H.sec('暂未取得回复','已按当前视频中的评论顺序重新定位真实回复线程；空结果不会缓存。'));d.push(H.btn('重新定位并重试',$('#noLoading#').lazyRule(function(v,fb){try{var p=$.require('hanime').provider();if(v){clearItem('hanime32_comment_ids_'+v);p.commentIds32(v,true);}if(p.clearReplyCache30&&fb)p.clearReplyCache30(fb);refreshPage(false);return 'toast://已重新定位回复线程';}catch(e){return 'toast://'+String(e.message||e);}},videoId,fallback),'text_center_1'));}setResult(d);}catch(x){setResult([{title:'回复加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
function composeComment(videoId,ok){return ok?('input://'+JSON.stringify({value:'',hint:'写下你的评论',js:"if(!input)return 'toast://评论不能为空';try{$.require('hanime').provider().postComment('"+videoId+"',input);refreshPage(false);return 'toast://评论已发布';}catch(e){return 'toast://'+String(e.message||e);}"})):H.route('hanimeLogin',{});}
function commentCard(d,c,videoId,index){var route=c.id?H.route('hanimeReplies',{id:c.id,videoId:videoId,index:index,count:c.replyCount||0,user:c.user||''}):'hiker://empty',meta=[c.time,c.replyCount?c.replyCount+' 回复':''].filter(Boolean).join(' · ');d.push({title:c.user||'匿名用户',desc:meta,pic_url:c.avatar||'',url:route,col_type:'avatar',extra:{lineVisible:false}});d.push({title:c.content||'',url:route,col_type:'long_text',extra:{lineVisible:false,textSize:16}});if(c.replyCount)d.push({title:'查看 '+c.replyCount+' 条回复 ›',url:route,col_type:'text_1',extra:{lineVisible:false}});d.push({col_type:'line'});}
E.commentsPage=function(){try{var videoId=H.pv('id',''),t=H.pv('title','视频'),r=P.comments(videoId),d=[],ok=logged(),page=Number(H.pv('page','1')||1),size=12;setPageTitle('评论');d.push(H.sec(t,'已加载 '+r.items.length+' 条主评论 · 第 '+page+' 页'));d.push(H.btn(ok?'发表评论':'登录后发表评论',composeComment(videoId,ok),'text_center_1'));var start=(page-1)*size,end=Math.min(r.items.length,start+size);for(var i=start;i<end;i++)commentCard(d,r.items[i],videoId,i);if(page>1)d.push(H.btn('‹ 上一页',H.route('hanimeComments',{id:videoId,title:t,page:page-1})));if(end<r.items.length)d.push(H.btn('下一页 ›',H.route('hanimeComments',{id:videoId,title:t,page:page+1})));setResult(d);}catch(x){setResult([{title:'评论加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9);


/* module: apps/video/hanime1/releases/2.0.0-test.32/creator32.js */
/* Hanime1 Test32 creator directory: real artist search + useful zero-query discovery */
(function(C,P){
var RECENT='hanime_recent_artists28';
function clean(v){return C.clean(String(v==null?'':v));}
function nodes(html,sel){try{return pdfa(String(html||''),sel)||[];}catch(e){return [];}}
function text(node,sel){try{return clean(pdfh(node,sel)||'');}catch(e){return '';}}
function attr(node,sel){try{return String(pdfh(node,sel)||'').replace(/&amp;/g,'&').trim();}catch(e){return '';}}
function firstText(node,sels){for(var i=0;i<sels.length;i++){var v=text(node,sels[i]);if(v)return v;}return '';}
function firstAttr(node,sels){for(var i=0;i<sels.length;i++){var v=attr(node,sels[i]);if(v)return v;}return '';}
function abs(base,u){u=String(u||'').trim();return u?C.abs(base,u):'';}
function pageCount(h,def){var total=Number(def||1),a=nodes(h,'ul.pagination li.page-item a.page-link');for(var i=0;i<a.length;i++){var n=parseInt(text(a[i],'Text'),10);if(n>total)total=n;}var mm=String(h||'').match(/page=(\d+)/g)||[];for(var j=0;j<mm.length;j++){var k=parseInt((mm[j].match(/\d+/)||['0'])[0],10);if(k>total)total=k;}return total;}
function recent(){try{var a=JSON.parse(getItem(RECENT,'[]'));return Array.isArray(a)?a:[];}catch(e){return [];}}
function add(out,seen,name,avatar,query,count){name=clean(name);if(!name||seen[name])return;seen[name]=1;out.push({name:name,avatar:avatar||'',query:query||name,count:count||''});}
function discover(){var out=[],seen={},a=recent();for(var i=0;i<a.length;i++)add(out,seen,a[i].name,a[i].avatar,a[i].query,a[i].count);try{var h=P.home(),sec=(h&&h.sections)||[];for(var s=0;s<sec.length&&out.length<30;s++){var list=sec[s].items||[];for(var j=0;j<list.length&&out.length<30;j++){var x=list[j];if(x&&x.artist)add(out,seen,x.artist,'',x.artist,'');}}}catch(e){}return out;}
function parseCards(h,base){var out=[],seen={},a=nodes(h,'.search-artist-card');for(var i=0;i<a.length;i++){var n=a[i],name=firstText(n,['.search-artist-title&&Text','.title&&Text']),img=firstAttr(n,['img[style*=object-fit]&&src','img&&data-src','img&&src']),href=firstAttr(n,['a.overlay&&href','a&&href']),q='';try{q=decodeURIComponent((String(href||'').match(/[?&]query=([^&]+)/)||[])[1]||'');}catch(e){}add(out,seen,name,abs(base,img),q||name,firstText(n,['.search-artist-count&&Text','.meta&&Text']));}if(out.length)return out;var src=String(h||''),re=/<[^>]+class\s*=\s*(["'])[^"']*search-artist-card[^"']*\1[^>]*>/gi,m,pos=[];while((m=re.exec(src))!==null){pos.push(m.index);if(m.index===re.lastIndex)re.lastIndex++;}for(var p=0;p<pos.length;p++){var f=src.slice(pos[p],p+1<pos.length?pos[p+1]:Math.min(src.length,pos[p]+18000)),nm=(f.match(/search-artist-title[^>]*>([\s\S]*?)<\//i)||[])[1]||'',hm=f.match(/href\s*=\s*(["'])([^"']+)\1/i),im=f.match(/<img\b[^>]*(?:data-src|src)\s*=\s*(["'])([^"']+)\1/i),cm=(f.match(/search-artist-count[^>]*>([\s\S]*?)<\//i)||[])[1]||'',href=hm?hm[2]:'',qq='';try{qq=decodeURIComponent((String(href).match(/[?&]query=([^&]+)/)||[])[1]||'');}catch(e){}add(out,seen,nm,abs(base,im?im[2]:''),qq||clean(nm),clean(cm));}return out;}
function fallbackFromVideos(q,page){var out=[],seen={};try{var r=P.search({query:q,page:page,type:''}),list=(r&&r.items)||[];for(var i=0;i<list.length;i++){var a=list[i]&&list[i].artist;if(a&&(!q||clean(a).toLowerCase().indexOf(clean(q).toLowerCase())>=0))add(out,seen,a,'',a,'来自影片结果');}return {items:out,page:Number(page||1),totalPages:Number((r&&r.totalPages)||page||1),query:q};}catch(e){return {items:[],page:Number(page||1),totalPages:Number(page||1),query:q};}}
P.artistDirectory28=function(query,page){var q=clean(query),p=Number(page||1);if(!q)return {items:discover(),page:1,totalPages:1,query:''};try{if(typeof P.artistDirectory26==='function'){var old=P.artistDirectory26(q,p);if(old&&old.items&&old.items.length)return old;}}catch(e){}var base=C.resolveHost(false),url=C.query(base+'/search',{page:p,query:q,type:'artist'}),r=C.get(url,{base:base,referer:base+'/',timeout:15000});if(r&&r.challenge)throw new Error('NEED_VERIFY|'+url+'|作者搜索');if(r&&Number(r.statusCode||0)<400){var h=String(r.body||''),items=parseCards(h,base);if(items.length)return {items:items,page:p,totalPages:pageCount(h,p),query:q};}return fallbackFromVideos(q,p);};
P.artistMeta28=function(name){name=clean(name);if(!name)return null;var r=P.artistDirectory28(name,1),a=r.items||[],pick=null;for(var i=0;i<a.length;i++){if(clean(a[i].name)===name){pick=a[i];break;}}return pick||(a.length?a[0]:null);};
})(HanimeCore,HanimeProvider);


/* module: apps/video/hanime1/releases/2.0.0-test.32/library_ui32.js */
/* Hanime1 Test32 compact two-strip public-library filters */
(function(P,E,H,U,L){
function setVar(key,val){return $('#noLoading#').lazyRule(function(k,v){if(v===''&&k!=='hanime8_sort')clearMyVar(k);else putMyVar(k,v);refreshPage(false);return 'hiker://empty';},key,String(val));}
function label(list,val,def){for(var i=0;i<(list||[]).length;i++)if(String(list[i][1])===String(val))return String(list[i][0]);return def||'全部';}
function chip(title,url,on){return {title:(on?'✓ ':'')+title,url:url,col_type:'scroll_button',extra:{lineVisible:false}};}
function clear(){return $('#noLoading#').lazyRule(function(){putMyVar('hanime8_sort','最新上傳');clearMyVar('hanime8_genre');clearMyVar('hanime8_date');clearMyVar('hanime8_duration');clearMyVar('hanime8_tags');clearMyVar('hanime8_broad');refreshPage(false);return 'toast://筛选已清空';});}
E.renderLibrary=function(d,page){page=Number(page||1);var s=H.state(),cat=s.cat||{};if(page===1){var genres=cat.genres||[],quick=[['全部',''],['里番','裏番'],['泡面番','泡麵番'],['Motion','Motion Anime'],['3D','3DCG']],gl=label(genres,s.genre,'全部');d.push(chip('类型·'+gl,H.selectUrl('影片类型','hanime8_genre',genres),false));for(var i=0;i<quick.length;i++)d.push(chip(quick[i][0],setVar('hanime8_genre',quick[i][1]),String(s.genre)===String(quick[i][1])));d.push(chip('›',H.selectUrl('影片类型','hanime8_genre',genres),false));var tg=(s.tags&&s.tags[0])||'',tagName=tg||'全部';d.push(chip('排序·'+label(cat.sorts,s.sort,'默认'),H.selectUrl('排序方式','hanime8_sort',cat.sorts||[]),false));d.push(chip('日期·'+label(cat.dates,s.date,'全部'),H.selectUrl('发布日期','hanime8_date',cat.dates||[]),false));d.push(chip('时长·'+label(cat.durations,s.duration,'全部'),H.selectUrl('影片时长','hanime8_duration',cat.durations||[]),false));d.push(chip('标签·'+tagName,H.selectTagUrl(),false));d.push(chip('全部筛选',H.route('hanimeVideoFilter',{}),false));d.push(chip('清空',clear(),false));d.push({col_type:'line_blank'});}var r=P.publicLibrary({sort:s.sort,genre:s.genre,date:s.date,duration:s.duration,tags:s.tags,broad:s.broad,page:page}),list=r.items||[];if(page===1)d.push(H.sec('影片',H.summary(s)+' · '+list.length+' 部'));for(var j=0;j<list.length;j++)d.push(L.video(list[j],'library'));if(!list.length)d.push(H.sec('暂无结果','调整筛选条件后会立即刷新。'));};
})(HanimeProvider,HanimePages,HanimeUI9,HanimeUI10,HanimeLayout12);


/* module: apps/video/hanime1/releases/2.0.0-test.32/settings32.js */
/* Hanime1 Test32 settings */
(function(C,E,H){
var BUILD='2.0.0-test.32',BUILDNO=20032;
var BOOT='',VER=22008;
function act(kind){return $('#noLoading#').lazyRule(function(boot,ver,a){try{/* local mode: no remote boot */var r;if(a==='check'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});return 'toast://'+(r.hasUpdate?'发现新测试版 '+r.latest.version:'当前已是最新测试版');}if(a==='update'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok&&r.changed){refreshPage(false);return 'toast://已更新到 '+r.current.version;}return 'toast://'+(r.error||'暂无更新');}if(a==='rollback'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://已回退 '+r.current.version;}return 'toast://'+(r.error||'没有可回退版本');}if(a==='reinstall'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://当前测试版已重新加载';}return 'toast://'+(r.error||'重新加载失败');}if(a==='reset'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://已恢复 Test32 安装基线';}return 'toast://'+(r.error||'恢复失败');}return 'toast://未知操作';}catch(e){return 'toast://更新链异常：'+String(e.message||e);}},BOOT,VER,kind);}
E.renderSettings=function(d){var st=C.state(),acc=C.activeAccount();d.push(H.sec('账号',acc?(acc.name+(acc.email?' · '+acc.email:'')):'未登录'));d.push(H.btn(acc?'账号中心':'登录 Hanime1',acc?H.route('hanimeAccount',{}):H.route('hanimeLogin',{}),'text_center_1'));d.push(H.sec('界面','片库筛选压缩为双行；推荐页继续沿用 Test31 的紧凑布局。'));d.push(H.btn('页面封面布局',H.route('hanimeLayoutSettings',{}),'text_center_1'));d.push(H.sec('网络','当前线路 · '+st.base));d.push(H.btn('重新检测线路',$('#noLoading#').lazyRule(function(){clearItem('hanime2_active_host');clearItem('hanime2_host_ts');try{var h=$.require('hanime').core().resolveHost(true);refreshPage(false);return 'toast://当前线路 '+h;}catch(e){return 'toast://'+String(e.message||e);}}),'text_2'));d.push(H.btn('浏览器验证',H.route('hanimeVerify',{url:st.base}),'text_2'));d.push(H.sec('测试版本',BUILD+' · Build '+BUILDNO+' · Shell v4'));d.push(H.btn('检查更新',act('check'),'text_2'));d.push(H.btn('更新测试版',act('update'),'text_2'));d.push(H.sec('维护','Stable 2.0.0 / Build20029 继续冻结为独立兜底。'));d.push(H.btn('重新加载当前版本',act('reinstall'),'text_3'));d.push(H.btn('回退上一测试版',act('rollback'),'text_3'));d.push(H.btn('恢复安装基线',act('reset'),'text_3'));};
HanimePages.build=BUILD;HanimeCore.build=BUILD;HanimeProvider.build=BUILD;
})(HanimeCore,HanimePages,HanimeUI9);


/* module: apps/video/hanime1/releases/2.0.0-test.37/account37.js */
/* Hanime1 Test37 account: exact upstream library selectors, preserve full base account center */
(function(C,P,E,H,L){
var baseProfile=P.profile;
function clean(v){return C.clean(String(v==null?'':v));}
function nodes(h,s){try{return pdfa(String(h||''),s)||[];}catch(e){return [];}}
function text(n,s){try{return clean(pdfh(n,s)||'');}catch(e){return '';}}
function attr(n,s){try{return String(pdfh(n,s)||'').replace(/&amp;/g,'&').trim();}catch(e){return '';}}
function firstText(n,a){for(var i=0;i<a.length;i++){var v=text(n,a[i]);if(v)return v;}return '';}
function firstAttr(n,a){for(var i=0;i<a.length;i++){var v=attr(n,a[i]);if(v)return v;}return '';}
function any(h,a){var out=[],seen={};for(var s=0;s<a.length;s++){var x=nodes(h,a[s]);for(var i=0;i<x.length;i++){var k=String(x[i]||'');if(!seen[k]){seen[k]=1;out.push(x[i]);}}}return out;}
function abs(base,u){u=String(u||'').trim();return u?C.abs(base,u):'';}
function vid(u){var m=String(u||'').match(/[?&]v=(\d+)/);return m?m[1]:'';}
function pid(u){var m=String(u||'').match(/[?&]list=([^&"']+)/);if(!m)return '';try{return decodeURIComponent(m[1]);}catch(e){return m[1];}}
function digits(s){var m=String(s||'').match(/\d+/);return m?m[0]:'';}
function fetchPage(path){var base=C.resolveHost(false),r=C.get(base+path,{base:base,referer:base+'/',timeout:16000});if(!r||r.challenge||Number(r.statusCode||0)>=400)throw new Error('账号内容加载失败：HTTP '+Number((r&&r.statusCode)||0));return {base:base,html:String(r.body||'')};}
P.profile=function(){var p=baseProfile();if(!p||!p.id||p.avatar)return p;try{var base=p.base||C.resolveHost(false),r=C.get(base+'/user/'+p.id+'/edit',{base:base,referer:base+'/',timeout:12000}),h=String(r&&r.body||''),av=firstAttr(h,['img#playlist-avatar&&src','.profile-avatar-wrapper img&&src']);if(!av){var x=C.get(base+'/',{base:base,referer:base+'/',timeout:12000}),hh=String(x&&x.body||'');av=firstAttr(hh,['#user-modal-dp-wrapper img&&src','.profile-avatar-wrapper img&&src']);}if(av)p.avatar=abs(base,av);}catch(e){}return p;};
function videoCard(n,base){var href=firstAttr(n,['a[href*=watch]&&href','a.video-link&&href','[data-href]&&data-href','a&&href']),id=vid(href);if(!id)return null;var image=firstAttr(n,['img.main-thumb&&src','img&&data-src','img&&src']),title=firstText(n,['.video-title&&Text','.title&&Text','img.main-thumb&&alt','img&&alt']);return {id:id,title:title||('影片 '+id),img:abs(base,image),artist:firstText(n,['.subtitle a&&Text','.meta-author a&&Text']),duration:firstText(n,['.duration&&Text']),views:'',rating:'',upload:firstText(n,['.meta-stats span&&Text'])};}
function libraryVideos(h,base,subscription){var sels=subscription?['.content-padding-new div[class^=video-item-container]','div[class^=video-item-container]']:['div[class^=user-tab-item-wrapper]','.user-tab-item-wrapper'],a=any(h,sels),out=[],seen={};for(var i=0;i<a.length;i++){var x=videoCard(a[i],base);if(x&&x.id&&!seen[x.id]){seen[x.id]=1;out.push(x);}}return out;}
function playlistCards(h,base){var a=any(h,['.user-tab-item-wrapper','.playlist-item-wrapper','.playlist-card','div[class^=user-tab-item-wrapper]']),out=[],seen={};for(var i=0;i<a.length;i++){var href=firstAttr(a[i],['a.video-link&&href','a[href*="playlist?list="]&&href','a[href*=playlist]&&href']),id=pid(href),title=firstText(a[i],['.title&&Text','.playlist-title&&Text','img&&alt']);if(!id||!title||seen[id])continue;seen[id]=1;var c=firstText(a[i],['.stat-item&&Text','.playlist-count&&Text']);out.push({id:id,title:title,count:c,img:abs(base,firstAttr(a[i],['img.main-thumb&&src','img&&src']))});}return out;}
P.librarySection30=function(kind){var a=P.sessionProfile32?P.sessionProfile32():C.activeAccount();if(!a||!a.id)throw new Error('请先登录');var id=String(a.id),path=kind==='watchLater'?('/user/'+id+'/saves'):kind==='favorites'?('/user/'+id+'/likes'):kind==='playlists'?('/user/'+id+'/playlists'):kind==='history'?('/user/'+id+'/histories?sort=latest&page=1'):'/subscriptions?page=1',x=fetchPage(path);if(kind==='playlists')return {playlists:playlistCards(x.html,x.base),items:[]};return {playlists:[],items:libraryVideos(x.html,x.base,kind==='subscriptions')};};
P.playlist=function(id,sort){id=String(id||'');var x=fetchPage('/playlist?list='+encodeURIComponent(id)+'&sort='+encodeURIComponent(sort||'latest')+'&page=1'),h=x.html,a=any(h,['.playlist-video-list > div.user-tab-item-wrapper']);if(!a.length)a=any(h,['.playlist-video-list .user-tab-item-wrapper']);var out=[],seen={};for(var i=0;i<a.length;i++){var v=videoCard(a[i],x.base);if(v&&v.id&&!seen[v.id]){seen[v.id]=1;out.push(v);}}return {id:id,title:firstText(h,['.playlist-title&&Text'])||'片单',desc:firstText(h,['.playlist-description&&Text']),author:firstText(h,['.playlist-author-info a&&Text']),cover:abs(x.base,firstAttr(h,['.playlist-main-thumbnail&&src'])),count:digits(firstText(h,['#sidebar-video-count&&Text'])),views:firstText(h,['.playlist-stats&&Text']),items:out,csrf:firstAttr(h,['meta[name=csrf-token]&&content','input[name=_token]&&value'])};};
function choose(k){return $('#noLoading#').lazyRule(function(v){putMyVar('hanime30_my_section',v);refreshPage(false);return 'hiker://empty';},k);}
function renderSection(d,cur){var r=P.librarySection30(cur);if(cur==='playlists'){d.push(H.sec('我的片单',r.playlists.length+' 个'));for(var i=0;i<r.playlists.length;i++){var p=r.playlists[i];d.push({title:p.title,desc:p.count||'',pic_url:p.img||'',url:H.route('hanimePlaylist',{id:p.id}),col_type:'movie_1_left_pic',extra:{lineVisible:false}});}if(!r.playlists.length)d.push(H.sec('暂无片单','未解析到真实片单卡片；不会再用裸 list ID 伪造片单。'));return;}var names={favorites:'收藏',watchLater:'稍后看',subscriptions:'订阅',history:'观看历史'},list=r.items||[];d.push(H.sec(names[cur]||'账号内容',list.length+' 部'));for(var j=0;j<list.length;j++)d.push(L.video(list[j],'library'));if(!list.length)d.push(H.sec('暂无内容','官网当前未返回可解析的影片卡片。'));}
E.renderMy=function(d){var p=null;try{p=P.profile();}catch(e){}if(!p||!p.id){d.push(H.sec('我的','登录后查看片单、收藏、稍后看、订阅和历史。'));d.push(H.btn('登录 Hanime1',H.route('hanimeLogin',{}),'text_center_1'));return;}d.push({title:p.name||('用户 '+p.id),desc:p.email||('账号 ID '+p.id),pic_url:p.avatar||'',url:H.route('hanimeAccount',{}),col_type:'avatar',extra:{lineVisible:false}});var cur=getMyVar('hanime30_my_section','playlists'),tabs=[['片单','playlists'],['收藏','favorites'],['稍后看','watchLater'],['订阅','subscriptions'],['历史','history']];for(var i=0;i<tabs.length;i++)d.push({title:(cur===tabs[i][1]?'✓ ':'')+tabs[i][0],url:choose(tabs[i][1]),col_type:'scroll_button'});d.push({col_type:'line_blank'});try{renderSection(d,cur);}catch(e){d.push(H.sec('账号内容加载失败',String(e.message||e)));}};
E.playlistPage=function(){try{var id=H.pv('id',''),p=P.playlist(id,'latest'),d=[];setPageTitle(p.title);d.push({title:p.title,desc:[p.author,p.count?('共 '+p.count+' 部'):'',p.desc].filter(Boolean).join(' · '),pic_url:p.cover||'',url:'hiker://empty',col_type:'movie_1_left_pic',extra:{lineVisible:false}});d.push(H.btn('修改名称','input://'+JSON.stringify({value:p.title||'',hint:'片单名称',js:"try{var m=$.require('hanime'),x=m.provider().playlist('"+id+"','latest');m.provider().updatePlaylist('"+id+"',input,x.desc||'',false);refreshPage(false);return 'toast://已修改';}catch(e){return 'toast://'+String(e.message||e);}"}),'text_2'));d.push(H.btn('删除片单','confirm://确认删除该片单？.js:'+$.toString(function(pid){try{$.require('hanime').provider().updatePlaylist(pid,'','',true);back(true);return 'toast://已删除';}catch(e){return 'toast://'+String(e.message||e);}},id),'text_2'));d.push(H.sec('影片',p.items.length+' 部'));for(var i=0;i<p.items.length;i++)d.push(L.video(p.items[i],'library'));if(!p.items.length)d.push(H.sec('暂无影片','片单存在，但当前页面没有解析到 playlist-video-list 影片卡片。'));setResult(d);}catch(x){setResult([{title:'片单加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeLayout12);


/* module: apps/video/hanime1/releases/2.0.0-test.37/creator37.js */
/* Hanime1 Test37 creator: square 3-column directory + text row, stronger image parsing */
(function(C,P,E,H){
var oldResults=E.videoResultsPage;
function clean(v){return C.clean(String(v==null?'':v));}
function xa(html,path){try{if(typeof xpathArray==='function')return xpathArray(String(html||''),path)||[];if(typeof xpa==='function')return xpa(String(html||''),path)||[];}catch(e){}return [];}
function first(a){return a&&a.length?String(a[0]||'').replace(/&amp;/g,'&').trim():'';}
function abs(base,u){return u?C.abs(base,String(u).trim()):'';}
function route(type,o){o=o||{};o.creatorType=type;return H.route('hanimeVideoResults',o);}
function fallback(){return 'https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/hanime1/assets/hanime1_official.svg';}
function parseArtists(h,base){var cards=xa(h,'//*[contains(concat(" ",normalize-space(@class)," ")," search-artist-card ")]'),out=[],seen={};for(var i=0;i<cards.length;i++){var g='<div>'+cards[i]+'</div>',name=clean(first(xa(g,'//*[contains(concat(" ",normalize-space(@class)," ")," search-artist-title ")][1]//text()'))),img=first(xa(g,'//img[1]/@src'))||first(xa(g,'//img[1]/@data-src'))||first(xa(g,'//img[1]/@data-original')),href=first(xa(g,'//a[contains(@href,"type=artist") or contains(@href,"query=")][1]/@href')),q='';try{q=decodeURIComponent((String(href).match(/[?&]query=([^&]+)/)||[])[1]||'');}catch(e){}var cnt=clean(first(xa(g,'//*[contains(concat(" ",normalize-space(@class)," ")," search-artist-count ")][1]//text()')));if(name&&!seen[name]){seen[name]=1;out.push({name:name,avatar:abs(base,img),query:q||name,count:cnt});}}return out;}
var oldDir=P.artistDirectory28;
P.artistDirectory28=function(query,page){var q=clean(query),p=Number(page||1);if(q){try{var base=C.resolveHost(false),url=C.query(base+'/search',{page:p,query:q,type:'artist'}),r=C.get(url,{base:base,referer:base+'/',timeout:15000});if(r&&!r.challenge&&Number(r.statusCode||0)<400){var items=parseArtists(String(r.body||''),base);if(items.length)return {items:items,page:p,totalPages:p,query:q};}}catch(e){}}return oldDir(query,page);};
function videoCard(x){return {title:x.title||'未命名',desc:[x.duration,x.views,x.artist].filter(Boolean).join(' · '),pic_url:x.img||x.cover||'',url:H.route('hanimeDetail',{id:x.id,title:x.title||''}),col_type:'movie_2',extra:{lineVisible:false}};}
function header(d,name,avatar,role,meta,url){d.push({title:name||role,desc:[role,meta].filter(Boolean).join(' · '),pic_url:avatar||fallback(),url:url||'hiker://empty',col_type:'movie_1_vertical_pic_blur',extra:{gradient:true,lineVisible:false,inheritTitle:false}});}
function inputUrl(q){return 'input://'+JSON.stringify({value:q||'',hint:'输入作者 / 制作商名称',js:"putMyVar('hanime37_artist_q',input);refreshPage(false);return 'hiker://empty';"});}
function directory(){var q=H.pv('query',getMyVar('hanime37_artist_q','')),page=Number(H.pv('page','1')||1),r=P.artistDirectory28(q,page),list=r.items||[],d=[];setPageTitle('作者目录');d.push({title:'搜索作者',url:inputUrl(q),col_type:'input',extra:{hint:'输入作者 / 制作商名称',defaultValue:q,lineVisible:false}});d.push(H.sec(q?('作者搜索 · '+q):'作者目录','第 '+page+' 页 · '+list.length+' 位'));for(var i=0;i<list.length;i+=3){var row=list.slice(i,i+3),j;for(j=0;j<3;j++){var x=row[j];if(x)d.push({title:'',pic_url:x.avatar||fallback(),url:route('artist',{creatorName:x.name,creatorQuery:x.query||x.name,creatorAvatar:x.avatar||'',creatorCount:x.count||''}),col_type:'pic_3_square',extra:{lineVisible:false}});else d.push({title:'',url:'hiker://empty',col_type:'pic_3_square'});}for(j=0;j<3;j++){var y=row[j];if(y)d.push({title:y.name,desc:y.count||'查看作品',url:route('artist',{creatorName:y.name,creatorQuery:y.query||y.name,creatorAvatar:y.avatar||'',creatorCount:y.count||''}),col_type:'text_3',extra:{lineVisible:false}});else d.push({title:'',url:'hiker://empty',col_type:'text_3'});}}if(page>1)d.push(H.btn('‹ 上一页',route('directory',{query:q,page:page-1})));if(page<Number(r.totalPages||page))d.push(H.btn('下一页 ›',route('directory',{query:q,page:page+1})));setResult(d);}
function artist(){var page=Number(H.pv('page','1')||1),name=H.pv('creatorName',''),query=H.pv('creatorQuery','')||name,avatar=H.pv('creatorAvatar',''),count=H.pv('creatorCount','');if(!name)throw new Error('缺少作者名称');var r=P.search({query:query,page:page,type:''}),list=r.items||[],d=[];setPageTitle(name);header(d,name,avatar,'作者',count||('第 '+page+' 页'));d.push(H.sec('影片',list.length?('第 '+page+' 页 · '+list.length+' 部'):'暂无作品'));for(var i=0;i<list.length;i++)d.push(videoCard(list[i]));if(page>1)d.push(H.btn('‹ 上一页',route('artist',{creatorName:name,creatorQuery:query,creatorAvatar:avatar,creatorCount:count,page:page-1})));if(page<Number(r.totalPages||page))d.push(H.btn('下一页 ›',route('artist',{creatorName:name,creatorQuery:query,creatorAvatar:avatar,creatorCount:count,page:page+1})));setResult(d);}
function uploader(){var page=Number(H.pv('page','1')||1),id=H.pv('userId',''),seed=H.pv('creatorName','')||H.pv('userName',''),seedAvatar=H.pv('creatorAvatar','');if(!id)throw new Error('缺少上传者 ID');var r=P.userUploads17(id,seed,page),name=r.name||seed||('用户 '+id),avatar=r.avatar||seedAvatar,d=[],list=r.items||[];setPageTitle(name);header(d,name,avatar,'上传者','公开上传 · 第 '+page+' 页',r.url);d.push(H.sec('影片',list.length?('第 '+page+' 页 · '+list.length+' 部'):'暂无公开作品'));for(var i=0;i<list.length;i++)d.push(videoCard(list[i]));if(page>1)d.push(H.btn('‹ 上一页',route('uploader',{userId:id,creatorName:name,creatorAvatar:avatar,page:page-1})));if(page<Number(r.totalPages||page))d.push(H.btn('下一页 ›',route('uploader',{userId:id,creatorName:name,creatorAvatar:avatar,page:page+1})));setResult(d);}
E.videoResultsPage=function(){var type=H.pv('creatorType','');try{if(type==='directory')return directory();if(type==='artist')return artist();if(type==='uploader')return uploader();return oldResults();}catch(x){setResult([{title:'创作者页面加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9);


/* module: apps/video/hanime1/releases/2.0.0-test.37/library37.js */
/* Hanime1 Test37 library: all options inline + restore full filter and creator directory */
(function(P,E,H,L){
function setVar(key,val){return $('#noLoading#').lazyRule(function(k,v){if(v===''&&k!=='hanime8_sort')clearMyVar(k);else putMyVar(k,v);refreshPage(false);return 'hiker://empty';},key,String(val));}
function chip(t,u,on){return {title:(on?'✓ ':'')+t,url:u,col_type:'scroll_button',extra:{lineVisible:false}};}
function pairs(a,addAll){var out=[],seen={};if(addAll){out.push(['全部','']);seen['']=1;}for(var i=0;i<(a||[]).length;i++){var x=a[i];if(!x||x.length<2)continue;var k=String(x[1]);if(seen[k])continue;seen[k]=1;out.push([String(x[0]),k]);}return out;}
function row(d,label,key,a,cur,addAll){d.push(chip(label,'hiker://empty',false));var x=pairs(a,addAll);for(var i=0;i<x.length;i++)d.push(chip(x[i][0],setVar(key,x[i][1]),String(cur||'')===String(x[i][1])));d.push({col_type:'line_blank'});}
function clear(){return $('#noLoading#').lazyRule(function(){putMyVar('hanime8_sort','最新上傳');clearMyVar('hanime8_genre');clearMyVar('hanime8_date');clearMyVar('hanime8_duration');clearMyVar('hanime8_tags');clearMyVar('hanime8_broad');refreshPage(false);return 'toast://筛选已清空';});}
function tagSet(v){return $('#noLoading#').lazyRule(function(x){if(x)putMyVar('hanime8_tags',JSON.stringify([x]));else clearMyVar('hanime8_tags');refreshPage(false);return 'hiker://empty';},String(v));}
E.renderLibrary=function(d,page){page=Number(page||1);var s=H.state(),cat=s.cat||{};if(page===1){row(d,'类型','hanime8_genre',cat.genres||[],s.genre,true);row(d,'排序','hanime8_sort',cat.sorts||[],s.sort,false);row(d,'日期','hanime8_date',cat.dates||[],s.date,true);row(d,'时长','hanime8_duration',cat.durations||[],s.duration,true);var tg=(s.tags&&s.tags[0])||'',quick=[['全部',''],['无码','無碼'],['中字','中文字幕'],['1080P','1080p'],['60FPS','60FPS'],['AI解码','AI解碼'],['中文配音','中文配音']];d.push(chip('标签','hiker://empty',false));for(var i=0;i<quick.length;i++)d.push(chip(quick[i][0],tagSet(quick[i][1]),String(tg)===String(quick[i][1])));d.push({col_type:'line_blank'});d.push({title:'全部筛选',url:H.route('hanimeVideoFilter',{}),col_type:'text_3',extra:{lineVisible:false}});d.push({title:'作者目录',url:H.route('hanimeVideoResults',{creatorType:'directory'}),col_type:'text_3',extra:{lineVisible:false}});d.push({title:'清空筛选',url:clear(),col_type:'text_3',extra:{lineVisible:false}});d.push({col_type:'line_blank'});}var r=P.publicLibrary({sort:s.sort,genre:s.genre,date:s.date,duration:s.duration,tags:s.tags,broad:s.broad,page:page}),list=r.items||[];if(page===1)d.push(H.sec('影片',H.summary(s)+' · '+list.length+' 部'));for(var j=0;j<list.length;j++)d.push(L.video(list[j],'library'));if(!list.length)d.push(H.sec('暂无结果','调整筛选条件后会立即刷新。'));};
})(HanimeProvider,HanimePages,HanimeUI9,HanimeLayout12);


/* module: apps/video/hanime1/releases/2.0.0-test.37/search37.js */
/* Hanime1 Test37 search: compact home + fixed native search handoff */
(function(P,E,H,L){
var ROOT='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/hanime1/assets/icons/';
function icon(n,on){return ROOT+n+(on?'_active':'')+'.svg?v=37';}
function tab(title,id,cur,ico){return {title:title,pic_url:icon(ico,cur===id),url:$('#noLoading#').lazyRule(function(v){putMyVar('hanime10_tab',v);refreshPage(false);return 'hiker://empty';},id),col_type:'icon_5_no_crop',extra:{lineVisible:false}};}
function featured(d,x){if(!x||!x.id)return;d.push(H.sec('精选推荐'));d.push({title:x.title||'推荐影片',desc:x.meta||[x.artist,x.views].filter(Boolean).join(' · '),pic_url:x.img||x.cover||'',url:H.route('hanimeDetail',{id:x.id,title:x.title}),col_type:'movie_1_left_pic',extra:{lineVisible:false}});}
function feed(d){var h=P.home();featured(d,h.featured);for(var i=0;i<h.sections.length;i++){var s=h.sections[i],list=s.items||[];d.push(H.sec(s.title||'推荐',list.length+' 部'));for(var j=0;j<Math.min(12,list.length);j++)d.push(L.video(list[j],'home'));if(i<h.sections.length-1)d.push({col_type:'line_blank'});}}
function comics(d){d.push({title:'标签',url:H.route('hanimeComicFilter',{path:'/comics/tags'}),col_type:'scroll_button'});d.push({title:'作者',url:H.route('hanimeComicFilter',{path:'/comics/artists'}),col_type:'scroll_button'});d.push({title:'角色',url:H.route('hanimeComicFilter',{path:'/comics/characters'}),col_type:'scroll_button'});d.push({title:'同人',url:H.route('hanimeComicFilter',{path:'/comics/parodies'}),col_type:'scroll_button'});d.push({title:'社团',url:H.route('hanimeComicFilter',{path:'/comics/groups'}),col_type:'scroll_button'});d.push({col_type:'line_blank'});var h=P.comicHome();d.push(H.sec('热门漫画',(h.hot||[]).length+' 部'));for(var i=0;i<Math.min(12,(h.hot||[]).length);i++)d.push(L.comic(h.hot[i],'comicHome'));d.push(H.sec('最新漫画',(h.latest||[]).length+' 部'));for(var j=0;j<(h.latest||[]).length;j++)d.push(L.comic(h.latest[j],'comicHome'));}
E.home=function(){try{setPageTitle('Hanime1');var d=[],page=Number(MY_PAGE||1),cur=getMyVar('hanime10_tab','home');if(page===1){d.push({title:'搜索',url:"if(!input)return 'hiker://empty';putMyVar('hanime2_search_q',String(input));return 'hiker://page/hanimeSearch?rule=&simple=true';",col_type:'input',extra:{hint:'搜索影片 / 作者',defaultValue:'',lineVisible:false}});d.push(tab('推荐','home',cur,'recommend'));d.push(tab('片库','library',cur,'library'));d.push(tab('漫画','comic',cur,'comic'));d.push(tab('我的','my',cur,'account'));d.push(tab('设置','settings',cur,'settings'));d.push({col_type:'line_blank'});}if(cur==='home')feed(d);else if(cur==='library')E.renderLibrary(d,page);else if(cur==='comic')comics(d);else if(cur==='my')E.renderMy(d);else E.renderSettings(d);setResult(d);}catch(x){setResult([{title:'Hanime1 加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
E.shellSearch=function(){try{var q='';try{q=getParam('kw')||getParam('q')||'';}catch(e){}try{if(!q&&typeof KEY!=='undefined')q=KEY||'';}catch(e2){}q=String(q||'').trim();if(q)putMyVar('hanime2_search_q',q);return E.searchPage();}catch(x){setResult([{title:'搜索失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeProvider,HanimePages,HanimeUI9,HanimeLayout12);


/* module: apps/video/hanime1/releases/2.0.0-test.37/settings37.js */
/* Hanime1 Test37 settings: maintenance actions bound to Build20037 */
(function(C,E,H){
var BUILD='2.0.0-test.37',BUILDNO=20037;
var BOOT='',VER=22008;
function act(kind){return $('#noLoading#').lazyRule(function(boot,ver,a){try{/* local mode: no remote boot */var r;if(a==='check'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});return 'toast://'+(r.hasUpdate?'发现新测试版 '+r.latest.version:'当前已是最新测试版');}if(a==='update'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok&&r.changed){refreshPage(false);return 'toast://已更新到 '+r.current.version;}return 'toast://'+(r.error||'暂无更新');}if(a==='rollback'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://已回退 '+r.current.version;}return 'toast://'+(r.error||'没有可回退版本');}if(a==='reinstall'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://当前测试版已重新加载';}return 'toast://'+(r.error||'重新加载失败');}if(a==='reset'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://已恢复 Test37 安装基线';}return 'toast://'+(r.error||'恢复失败');}return 'toast://未知操作';}catch(e){return 'toast://更新链异常：'+String(e.message||e);}},BOOT,VER,kind);}
E.renderSettings=function(d){var st=C.state(),acc=C.activeAccount();d.push(H.sec('账号',acc?(acc.name+(acc.email?' · '+acc.email:'')):'未登录'));d.push(H.btn(acc?'账号中心':'登录 Hanime1',acc?H.route('hanimeAccount',{}):H.route('hanimeLogin',{}),'text_center_1'));d.push(H.sec('界面','Test37 从实机可用 Test32 基线恢复；片库完整横向筛选并恢复“全部筛选 / 作者目录”。'));d.push(H.btn('页面封面布局',H.route('hanimeLayoutSettings',{}),'text_center_1'));d.push(H.sec('网络','当前线路 · '+st.base));d.push(H.btn('重新检测线路',$('#noLoading#').lazyRule(function(){clearItem('hanime2_active_host');clearItem('hanime2_host_ts');try{var h=$.require('hanime').core().resolveHost(true);refreshPage(false);return 'toast://当前线路 '+h;}catch(e){return 'toast://'+String(e.message||e);}}),'text_2'));d.push(H.btn('浏览器验证',H.route('hanimeVerify',{url:st.base}),'text_2'));d.push(H.sec('测试版本',BUILD+' · Build '+BUILDNO+' · Shell v4'));d.push(H.btn('检查更新',act('check'),'text_2'));d.push(H.btn('更新测试版',act('update'),'text_2'));d.push(H.sec('维护','Stable 2.0.0 / Build20029 继续冻结为独立兜底。'));d.push(H.btn('重新加载当前版本',act('reinstall'),'text_3'));d.push(H.btn('回退上一测试版',act('rollback'),'text_3'));d.push(H.btn('恢复安装基线',act('reset'),'text_3'));};
HanimePages.build=BUILD;HanimeCore.build=BUILD;HanimeProvider.build=BUILD;
})(HanimeCore,HanimePages,HanimeUI9);


/* module: apps/video/hanime1/releases/2.0.0-test.38/community38.js */
/* Hanime1 Test38 community: restore direct working reply contract + single-request avatar parsing */
(function(C,P,E,H){
var CACHE_PREFIX='hanime38_reply_cache_',CACHE_TTL=30000;
function clean(v){return C.clean(String(v==null?'':v));}
function nodes(h,s){try{return pdfa(String(h||''),s)||[];}catch(e){return [];}}
function text(n,s){try{return clean(pdfh(n,s)||'');}catch(e){return '';}}
function firstText(n,a){for(var i=0;i<a.length;i++){var v=text(n,a[i]);if(v)return v;}return '';}
function xa(h,path){try{if(typeof xpathArray==='function')return xpathArray(String(h||''),path)||[];if(typeof xpa==='function')return xpa(String(h||''),path)||[];}catch(e){}return [];}
function first(a){return a&&a.length?String(a[0]||'').replace(/&amp;/g,'&').trim():'';}
function abs(base,u){u=String(u||'').replace(/&amp;/g,'&').trim();return u?C.abs(base,u):'';}
function jsonPart(body,key){try{var j=JSON.parse(String(body||''));if(j&&typeof j[key]==='string')return j[key];}catch(e){}return String(body||'');}
function cacheKey(id){return CACHE_PREFIX+String(id||'');}
function readCache(id){try{var raw=getItem(cacheKey(id),'');if(!raw)return null;var x=JSON.parse(raw);if(!x||!x.ts||!Array.isArray(x.items)||Date.now()-Number(x.ts)>CACHE_TTL){clearItem(cacheKey(id));return null;}return x.items;}catch(e){return null;}}
function writeCache(id,a){if(!a||!a.length)return;try{setItem(cacheKey(id),JSON.stringify({ts:Date.now(),items:a}));}catch(e){}}
P.clearReplyCache38=function(id){try{clearItem(cacheKey(id));}catch(e){}};
P.replies=function(commentId){
  commentId=String(commentId||'');if(!commentId)return [];
  var cached=readCache(commentId);if(cached)return cached;
  var base=C.resolveHost(false),url=C.query(base+'/loadReplies',{id:commentId}),r=C.get(url,{base:base,referer:base+'/',timeout:14000});
  if(!r||r.challenge||Number(r.statusCode||0)>=400||!String(r.body||''))return [];
  var body=jsonPart(r.body,'replies'),rows=nodes(body,'.comment-index-text'),avatars=xa(body,'//div[starts-with(@id,"reply-start")]/*[position() mod 2 = 1]//img[1]/@src'),out=[];
  for(var i=0;i+1<rows.length;i+=2){var u=firstText(rows[i],['a&&Text','Text']),c=text(rows[i+1],'Text'),idx=Math.floor(i/2);if(u&&c)out.push({user:u,content:c,time:firstText(rows[i],['span&&Text']),avatar:abs(base,idx<avatars.length?avatars[idx]:'')});}
  if(!out.length){
    var blocks=xa(body,'//div[starts-with(@id,"reply-start")]/*');
    for(var b=0;b+1<blocks.length;b+=2){var g='<div>'+blocks[b]+'</div>',gg='<div>'+blocks[b+1]+'</div>',uu=clean(first(xa(g,'//a[1]//text()'))||first(xa(g,'//text()'))),cc=clean(first(xa(gg,'//text()'))),av=abs(base,first(xa(g,'//img[1]/@src')));if(uu&&cc)out.push({user:uu,content:cc,time:'',avatar:av});}
  }
  writeCache(commentId,out);return out;
};
function logged(){try{return !!P.profile();}catch(e){return false;}}
function compose(id,ok){return ok?('input://'+JSON.stringify({value:'',hint:'输入回复内容',js:"if(!input)return 'toast://回复不能为空';try{var p=$.require('hanime').provider();p.replyComment('"+id+"',input);if(p.clearReplyCache38)p.clearReplyCache38('"+id+"');refreshPage(false);return 'toast://回复已发布';}catch(e){return 'toast://'+String(e.message||e);}"})):H.route('hanimeLogin',{});}
function card(d,x){d.push({title:x.user||'匿名用户',desc:x.time||'',pic_url:x.avatar||'',url:'hiker://empty',col_type:'avatar',extra:{lineVisible:false}});d.push({title:x.content||'',url:'hiker://empty',col_type:'long_text',extra:{lineVisible:false,textSize:16}});d.push({col_type:'line'});}
E.repliesPage=function(){try{var id=H.pv('id',''),u=H.pv('user','回复'),expected=Number(H.pv('count','0')||0),a=P.replies(id)||[],d=[],ok=logged();setPageTitle(u+' · 回复');d.push(H.sec(u,'共 '+a.length+' 条回复'+(expected?(' · 原评论显示 '+expected+' 条'):'')));d.push(H.btn(ok?'回复此评论':'登录后回复',compose(id,ok),'text_center_1'));for(var i=0;i<a.length;i++)card(d,a[i]);if(!a.length)d.push(H.sec('暂未取得回复','已恢复 Test24 实机曾经可用的直接 commentId → /loadReplies 链；不再做评论顺序/指纹二次重定位。'));setResult(d);}catch(x){setResult([{title:'回复加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9);


/* module: apps/video/hanime1/releases/2.0.0-test.38/account38.js */
/* Hanime1 Test38 account: authoritative avatar + robust playlist/library raw fallback + complete native account center */
(function(C,P,E,H,L){
var baseProfile=P.profile,PROFILE_KEY='hanime38_profile_cache',PROFILE_TTL=45000;
function clean(v){return C.clean(String(v==null?'':v));}
function nodes(h,s){try{return pdfa(String(h||''),s)||[];}catch(e){return [];}}
function text(n,s){try{return clean(pdfh(n,s)||'');}catch(e){return '';}}
function attr(n,s){try{return String(pdfh(n,s)||'').replace(/&amp;/g,'&').trim();}catch(e){return '';}}
function firstText(n,a){for(var i=0;i<a.length;i++){var v=text(n,a[i]);if(v)return v;}return '';}
function firstAttr(n,a){for(var i=0;i<a.length;i++){var v=attr(n,a[i]);if(v)return v;}return '';}
function any(h,a){var out=[],seen={};for(var s=0;s<a.length;s++){var x=nodes(h,a[s]);for(var i=0;i<x.length;i++){var k=String(x[i]||'');if(!seen[k]){seen[k]=1;out.push(x[i]);}}}return out;}
function xa(h,path){try{if(typeof xpathArray==='function')return xpathArray(String(h||''),path)||[];if(typeof xpa==='function')return xpa(String(h||''),path)||[];}catch(e){}return [];}
function first(a){return a&&a.length?String(a[0]||'').replace(/&amp;/g,'&').trim():'';}
function abs(base,u){u=String(u||'').replace(/&amp;/g,'&').trim();return u?C.abs(base,u):'';}
function vid(u){var m=String(u||'').match(/[?&]v=(\d+)/);return m?m[1]:'';}
function pid(u){var m=String(u||'').match(/[?&]list=([^&"']+)/);if(!m)return '';try{return decodeURIComponent(m[1]);}catch(e){return m[1];}}
function digits(s){var m=String(s||'').match(/\d+/);return m?m[0]:'';}
function decodeHtml(s){return String(s||'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');}
function strip(s){return clean(decodeHtml(String(s||'').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,' ').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ')).replace(/\s+/g,' '));}
function fetchPath(path){var base=C.resolveHost(false),r=C.get(base+path,{base:base,referer:base+'/',timeout:16000});if(!r||r.challenge||Number(r.statusCode||0)>=400)throw new Error('账号内容加载失败：HTTP '+Number((r&&r.statusCode)||0));return {base:base,html:String(r.body||''),url:base+path};}
function avatarFrom(h,base){var paths=['//*[@id="playlist-avatar"]/@src','//*[@id="user-modal-dp-wrapper"]//img[1]/@src','//*[contains(@class,"profile-avatar-wrapper")]//img[1]/@src','//img[contains(@class,"profile-avatar")][1]/@src'],u='';for(var i=0;i<paths.length;i++){u=abs(base,first(xa(h,paths[i])));if(u)return u;}u=abs(base,firstAttr(h,['#playlist-avatar&&src','img#playlist-avatar&&src','#user-modal-dp-wrapper img&&src','.profile-avatar-wrapper img&&src']));return u;}
function readProfileCache(){try{var raw=getItem(PROFILE_KEY,'');if(!raw)return null;var x=JSON.parse(raw);if(!x||!x.ts||!x.item||Date.now()-Number(x.ts)>PROFILE_TTL){clearItem(PROFILE_KEY);return null;}return x.item;}catch(e){return null;}}
function writeProfileCache(p){try{setItem(PROFILE_KEY,JSON.stringify({ts:Date.now(),item:p}));}catch(e){}}
P.clearProfile38=function(){try{clearItem(PROFILE_KEY);}catch(e){}if(P.clearSessionProfile32)try{P.clearSessionProfile32();}catch(e2){}};
P.profile=function(){var c=readProfileCache();if(c&&c.id)return c;var p=baseProfile();if(!p||!p.id)return p;try{var base=p.base||C.resolveHost(false),r=C.get(base+'/user/'+p.id+'/edit',{base:base,referer:base+'/',timeout:12000}),h=String(r&&r.body||''),av=avatarFrom(h,base);if(!av){var h0=C.get(base+'/',{base:base,referer:base+'/',timeout:12000}),hh=String(h0&&h0.body||'');av=avatarFrom(hh,base);}if(av)p.avatar=av;}catch(e){}writeProfileCache(p);return p;};
function videoCard(n,base){var href=firstAttr(n,['a[href*=watch]&&href','a.video-link&&href','[data-href]&&data-href','a&&href']),id=vid(href);if(!id)return null;var image=firstAttr(n,['img.main-thumb&&src','img&&data-src','img&&src']),title=firstText(n,['.video-title&&Text','.title&&Text','.card-mobile-title&&Text','img.main-thumb&&alt','img&&alt']);return {id:id,title:title||('影片 '+id),img:abs(base,image),artist:firstText(n,['.subtitle a&&Text','.meta-author a&&Text']),duration:firstText(n,['.duration&&Text','.card-mobile-duration&&Text']),views:firstText(n,['.stats-container&&Text','.card-mobile-meta&&Text']),rating:'',upload:firstText(n,['.meta-stats span&&Text','.card-mobile-meta&&Text'])};}
function rawVideoCards(h,base,scope){var src=String(h||''),start=0,end=src.length;if(scope){var p=src.indexOf(scope);if(p>=0){start=p;var e=src.indexOf('playlist-sidebar',p);if(e<0)e=src.indexOf('sidebar-video-count',p);if(e>p)end=e+6000;}}src=src.slice(start,end);var re=/(?:href|data-href)\s*=\s*(["'])([^"']*watch\?[^"']*v=\d+[^"']*)\1/gi,m,out=[],seen={};while((m=re.exec(src))!==null){var href=decodeHtml(m[2]),id=vid(href);if(!id||seen[id])continue;seen[id]=1;var a=Math.max(0,m.index-3500),b=Math.min(src.length,m.index+7000),chunk=src.slice(a,b),title='',img='',artist='',duration='';var tm=chunk.match(/class\s*=\s*(["'])[^"']*(?:video-title|card-mobile-title|\btitle\b)[^"']*\1[^>]*>([\s\S]*?)<\//i);if(tm)title=strip(tm[2]);if(!title){var alt=chunk.match(/<img\b[^>]*\balt\s*=\s*(["'])([^"']+)\1/i);if(alt)title=decodeHtml(alt[2]).trim();}var im=chunk.match(/<img\b[^>]*(?:data-src|src)\s*=\s*(["'])([^"']+)\1/i);if(im)img=abs(base,decodeHtml(im[2]));var am=chunk.match(/class\s*=\s*(["'])[^"']*(?:meta-author|subtitle)[^"']*\1[\s\S]{0,1200}?<a\b[^>]*>([\s\S]*?)<\/a>/i);if(am)artist=strip(am[2]);var dm=chunk.match(/class\s*=\s*(["'])[^"']*duration[^"']*\1[^>]*>([\s\S]*?)<\//i);if(dm)duration=strip(dm[2]);out.push({id:id,title:title||('影片 '+id),img:img,artist:artist,duration:duration,views:'',rating:'',upload:''});if(m.index===re.lastIndex)re.lastIndex++;}return out;}
function libraryVideos(h,base,subscription){var sels=subscription?['.content-padding-new div[class^=video-item-container]','div[class^=video-item-container]']:['div[class^=user-tab-item-wrapper]','.user-tab-item-wrapper'],a=any(h,sels),out=[],seen={};for(var i=0;i<a.length;i++){var x=videoCard(a[i],base);if(x&&x.id&&!seen[x.id]){seen[x.id]=1;out.push(x);}}if(!out.length){var raw=rawVideoCards(h,base,'');for(var j=0;j<raw.length;j++)if(!seen[raw[j].id]){seen[raw[j].id]=1;out.push(raw[j]);}}return out;}
function playlistCards(h,base){var a=any(h,['.user-tab-item-wrapper','.playlist-item-wrapper','.playlist-card','div[class^=user-tab-item-wrapper]']),out=[],seen={};for(var i=0;i<a.length;i++){var href=firstAttr(a[i],['a.video-link&&href','a[href*="playlist?list="]&&href','a[href*=playlist]&&href']),id=pid(href),title=firstText(a[i],['.title&&Text','.playlist-title&&Text','.card-mobile-title&&Text','img&&alt']);if(!id||!title||seen[id])continue;seen[id]=1;out.push({id:id,title:title,count:firstText(a[i],['.stat-item&&Text','.playlist-count&&Text']),img:abs(base,firstAttr(a[i],['img.main-thumb&&src','img&&src']))});}if(!out.length){var src=String(h||''),re=/href\s*=\s*(["'])([^"']*playlist\?[^"']*list=[^"']+)\1/gi,m;while((m=re.exec(src))!==null){var href2=decodeHtml(m[2]),id2=pid(href2);if(!id2||seen[id2])continue;var c=src.slice(Math.max(0,m.index-2500),Math.min(src.length,m.index+5000)),tm=c.match(/class\s*=\s*(["'])[^"']*(?:playlist-title|\btitle\b|card-mobile-title)[^"']*\1[^>]*>([\s\S]*?)<\//i),im=c.match(/<img\b[^>]*(?:data-src|src)\s*=\s*(["'])([^"']+)\1/i),cm=c.match(/class\s*=\s*(["'])[^"']*(?:playlist-count|stat-item)[^"']*\1[^>]*>([\s\S]*?)<\//i),title2=tm?strip(tm[2]):'';if(!title2)continue;seen[id2]=1;out.push({id:id2,title:title2,count:cm?strip(cm[2]):'',img:im?abs(base,decodeHtml(im[2])):''});if(m.index===re.lastIndex)re.lastIndex++;}}return out;}
function pageCount(h){var total=1,a=nodes(h,'ul.pagination li.page-item a.page-link');for(var i=0;i<a.length;i++){var n=parseInt(text(a[i],'Text'),10);if(n>total)total=n;}var mm=String(h||'').match(/[?&]page=(\d+)/g)||[];for(var j=0;j<mm.length;j++){var k=parseInt((mm[j].match(/\d+/)||['0'])[0],10);if(k>total)total=k;}return total;}
P.librarySection30=function(kind){var a=P.sessionProfile32?P.sessionProfile32():C.activeAccount();if(!a||!a.id)throw new Error('请先登录');var id=String(a.id),path=kind==='watchLater'?('/user/'+id+'/saves'):kind==='favorites'?('/user/'+id+'/likes'):kind==='playlists'?('/user/'+id+'/playlists'):kind==='history'?('/user/'+id+'/histories?sort=latest&page=1'):'/subscriptions?page=1',x=fetchPath(path);if(kind==='playlists')return {playlists:playlistCards(x.html,x.base),items:[]};return {playlists:[],items:libraryVideos(x.html,x.base,kind==='subscriptions')};};
P.playlist=function(id,sort){id=String(id||'');var firstPage=fetchPath('/playlist?list='+encodeURIComponent(id)+'&sort='+encodeURIComponent(sort||'latest')+'&page=1'),h=firstPage.html,base=firstPage.base,out=[],seen={},dom=any(h,['.playlist-video-list > div.user-tab-item-wrapper','.playlist-video-list .user-tab-item-wrapper']);for(var i=0;i<dom.length;i++){var v=videoCard(dom[i],base);if(v&&v.id&&!seen[v.id]){seen[v.id]=1;out.push(v);}}var raw=rawVideoCards(h,base,'playlist-video-list');for(var r=0;r<raw.length;r++)if(!seen[raw[r].id]){seen[raw[r].id]=1;out.push(raw[r]);}var pages=Math.min(12,pageCount(h));for(var p=2;p<=pages;p++){try{var xp=fetchPath('/playlist?list='+encodeURIComponent(id)+'&sort='+encodeURIComponent(sort||'latest')+'&page='+p),rr=rawVideoCards(xp.html,base,'playlist-video-list');if(!rr.length){var nd=any(xp.html,['.playlist-video-list > div.user-tab-item-wrapper','.playlist-video-list .user-tab-item-wrapper']);for(var n=0;n<nd.length;n++){var vv=videoCard(nd[n],base);if(vv&&vv.id&&!seen[vv.id]){seen[vv.id]=1;out.push(vv);}}}else for(var q=0;q<rr.length;q++)if(!seen[rr[q].id]){seen[rr[q].id]=1;out.push(rr[q]);}}catch(e){break;}}return {id:id,title:firstText(h,['.playlist-title&&Text'])||strip(first(xa(h,'//*[contains(@class,"playlist-title")][1]//text()')))||'片单',desc:firstText(h,['.playlist-description&&Text']),author:firstText(h,['.playlist-author-info a&&Text']),cover:abs(base,firstAttr(h,['.playlist-main-thumbnail&&src']))||abs(base,first(xa(h,'//*[contains(@class,"playlist-main-thumbnail")][1]/@src'))),count:digits(firstText(h,['#sidebar-video-count&&Text'])||first(xa(h,'//*[@id="sidebar-video-count"][1]//text()'))),views:firstText(h,['.playlist-stats&&Text']),items:out,csrf:firstAttr(h,['meta[name=csrf-token]&&content','input[name=_token]&&value']),base:base};};
function choose(k){return $('#noLoading#').lazyRule(function(v){putMyVar('hanime38_my_section',v);refreshPage(false);return 'hiker://empty';},k);}
function accountTabs(d,cur){var tabs=[['片单','playlists'],['收藏','favorites'],['稍后看','watchLater'],['订阅','subscriptions'],['历史','history']];for(var i=0;i<tabs.length;i++)d.push({title:(cur===tabs[i][1]?'✓ ':'')+tabs[i][0],url:choose(tabs[i][1]),col_type:'text_3',extra:{lineVisible:false}});d.push({title:'账号中心',url:H.route('hanimeAccount',{}),col_type:'text_3',extra:{lineVisible:false}});d.push({col_type:'line_blank'});}
function renderSection(d,cur){var r=P.librarySection30(cur);if(cur==='playlists'){d.push(H.sec('我的片单',r.playlists.length+' 个'));for(var i=0;i<r.playlists.length;i++){var p=r.playlists[i];d.push({title:p.title,desc:p.count||'查看片单',pic_url:p.img||'',url:H.route('hanimePlaylist',{id:p.id}),col_type:'movie_1_left_pic',extra:{lineVisible:false}});}if(!r.playlists.length)d.push(H.sec('暂无片单','官网当前没有返回可解析片单。'));return;}var names={favorites:'收藏',watchLater:'稍后看',subscriptions:'订阅',history:'观看历史'},list=r.items||[];d.push(H.sec(names[cur]||'账号内容',list.length+' 部'));for(var j=0;j<list.length;j++)d.push(L.video(list[j],'library'));if(!list.length)d.push(H.sec('暂无内容','官网当前没有返回可解析影片，或该栏目为空。'));}
E.renderMy=function(d){var p=null;try{p=P.profile();}catch(e){}if(!p||!p.id){d.push(H.sec('我的','登录后查看片单、收藏、稍后看、订阅和历史。'));d.push(H.btn('登录 Hanime1',H.route('hanimeLogin',{}),'text_center_1'));return;}d.push({title:p.name||('用户 '+p.id),desc:[p.email,'ID '+p.id].filter(Boolean).join(' · '),pic_url:p.avatar||'',url:H.route('hanimeAccount',{}),col_type:'avatar',extra:{lineVisible:false}});var cur=getMyVar('hanime38_my_section',getMyVar('hanime30_my_section','playlists'));accountTabs(d,cur);try{renderSection(d,cur);}catch(e){d.push(H.sec('账号内容加载失败',String(e.message||e)));d.push(H.btn('刷新账号资料',$('#noLoading#').lazyRule(function(){try{var p=$.require('hanime').provider();if(p.clearProfile38)p.clearProfile38();refreshPage(false);return 'toast://已刷新账号资料';}catch(e){return 'toast://'+String(e.message||e);}}),'text_center_1'));}};
E.accountPage=function(){try{setPageTitle('账号中心');var d=[],p=P.profile();if(!p||!p.id){d.push(H.sec('未登录','请先完成 Hanime1 登录。'));d.push(H.btn('登录 Hanime1',H.route('hanimeLogin',{}),'text_center_1'));setResult(d);return;}d.push({title:p.name||('用户 '+p.id),desc:[p.email,p.joined,'ID '+p.id].filter(Boolean).join(' · '),pic_url:p.avatar||'',url:'hiker://empty',col_type:'avatar',extra:{lineVisible:false}});var cur=getMyVar('hanime38_my_section','playlists');accountTabs(d,cur);try{renderSection(d,cur);}catch(e){d.push(H.sec('账号内容加载失败',String(e.message||e)));}d.push(H.sec('账号资料'));d.push(H.btn('修改昵称','input://'+JSON.stringify({value:p.name||'',hint:'新昵称',js:"try{var p=$.require('hanime').provider(),x=p.profile();p.updateProfile(input,x.email||'');if(p.clearProfile38)p.clearProfile38();refreshPage(false);return 'toast://资料已更新';}catch(e){return 'toast://'+String(e.message||e);}"}),'text_2'));d.push(H.btn('修改邮箱','input://'+JSON.stringify({value:p.email||'',hint:'新邮箱',js:"try{var p=$.require('hanime').provider(),x=p.profile();p.updateProfile(x.name||'',input);if(p.clearProfile38)p.clearProfile38();refreshPage(false);return 'toast://邮箱已更新';}catch(e){return 'toast://'+String(e.message||e);}"}),'text_2'));d.push(H.btn('修改密码',H.route('hanimePassword',{}),'text_2'));d.push(H.btn('刷新账号资料',$('#noLoading#').lazyRule(function(){try{var p=$.require('hanime').provider();if(p.clearProfile38)p.clearProfile38();refreshPage(false);return 'toast://已刷新';}catch(e){return 'toast://'+String(e.message||e);}}),'text_2'));d.push(H.btn('官网账号页面','x5://'+(p.base||C.resolveHost(false))+'/user/'+p.id+'/edit','text_2'));d.push(H.btn('重新登录',H.route('hanimeLogin',{}),'text_2'));if(typeof P.syncBrowserAccount==='function')d.push(H.btn('同步当前网页登录',$('#noLoading#').lazyRule(function(){try{var p=$.require('hanime').provider(),a=p.syncBrowserAccount();if(p.clearProfile38)p.clearProfile38();refreshPage(false);return 'toast://已同步 '+(a.name||'账号');}catch(e){return 'toast://'+String(e.message||e);}}),'text_center_1'));setResult(d);}catch(x){setResult([{title:'账号中心失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
E.playlistPage=function(){try{var id=H.pv('id',''),p=P.playlist(id,'latest'),d=[];setPageTitle(p.title);d.push({title:p.title,desc:[p.author,p.count?('共 '+p.count+' 部'):'',p.desc].filter(Boolean).join(' · '),pic_url:p.cover||'',url:'hiker://empty',col_type:'movie_1_left_pic',extra:{lineVisible:false}});d.push(H.btn('修改名称','input://'+JSON.stringify({value:p.title||'',hint:'片单名称',js:"try{var m=$.require('hanime'),x=m.provider().playlist('"+id+"','latest');m.provider().updatePlaylist('"+id+"',input,x.desc||'',false);refreshPage(false);return 'toast://已修改';}catch(e){return 'toast://'+String(e.message||e);}"}),'text_3'));d.push(H.btn('官网片单','x5://'+(p.base||C.resolveHost(false))+'/playlist?list='+encodeURIComponent(id),'text_3'));d.push(H.btn('删除片单','confirm://确认删除该片单？.js:'+$.toString(function(pid){try{$.require('hanime').provider().updatePlaylist(pid,'','',true);back(true);return 'toast://已删除';}catch(e){return 'toast://'+String(e.message||e);}},id),'text_3'));d.push(H.sec('影片',p.items.length+' 部'+(p.count&&String(p.count)!==String(p.items.length)?(' · 官网标记 '+p.count+' 部'):'')));for(var i=0;i<p.items.length;i++)d.push(L.video(p.items[i],'library'));if(!p.items.length)d.push(H.sec('暂无影片','片单存在，但当前页面仍没有解析到影片；可先点“官网片单”直接查看，下一版再根据实机结果继续收敛。'));setResult(d);}catch(x){setResult([{title:'片单加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeLayout12);


/* module: apps/video/hanime1/releases/2.0.0-test.38/search38.js */
/* Hanime1 Test38 search: no navigation return from input callback; inline first-page results + stable dedicated search page */
(function(P,E,H,L){
var ROOT='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/hanime1/assets/icons/';
var SEARCH_KEY='hanime38_search_q';
function icon(n,on){return ROOT+n+(on?'_active':'')+'.svg?v=38';}
function tab(title,id,cur,ico){return {title:title,pic_url:icon(ico,cur===id),url:$('#noLoading#').lazyRule(function(v){putMyVar('hanime10_tab',v);refreshPage(false);return 'hiker://empty';},id),col_type:'icon_5_no_crop',extra:{lineVisible:false}};}
function searchInput(q){return {title:'搜索',url:"putMyVar('hanime38_search_q',String(input||''));putMyVar('hanime2_search_q',String(input||''));refreshPage(false);return 'hiker://empty';",col_type:'input',extra:{hint:'搜索影片 / 作者',defaultValue:q||'',lineVisible:false}};}
function clearSearch(){return $('#noLoading#').lazyRule(function(){clearMyVar('hanime38_search_q');clearMyVar('hanime2_search_q');refreshPage(false);return 'hiker://empty';});}
function featured(d,x){if(!x||!x.id)return;d.push(H.sec('精选推荐'));d.push({title:x.title||'推荐影片',desc:x.meta||[x.artist,x.views].filter(Boolean).join(' · '),pic_url:x.img||x.cover||'',url:H.route('hanimeDetail',{id:x.id,title:x.title}),col_type:'movie_1_left_pic',extra:{lineVisible:false}});}
function feed(d){var h=P.home();featured(d,h.featured);for(var i=0;i<h.sections.length;i++){var s=h.sections[i],list=s.items||[];d.push(H.sec(s.title||'推荐',list.length+' 部'));for(var j=0;j<Math.min(12,list.length);j++)d.push(L.video(list[j],'home'));if(i<h.sections.length-1)d.push({col_type:'line_blank'});}}
function comics(d){d.push({title:'标签',url:H.route('hanimeComicFilter',{path:'/comics/tags'}),col_type:'scroll_button'});d.push({title:'作者',url:H.route('hanimeComicFilter',{path:'/comics/artists'}),col_type:'scroll_button'});d.push({title:'角色',url:H.route('hanimeComicFilter',{path:'/comics/characters'}),col_type:'scroll_button'});d.push({title:'同人',url:H.route('hanimeComicFilter',{path:'/comics/parodies'}),col_type:'scroll_button'});d.push({title:'社团',url:H.route('hanimeComicFilter',{path:'/comics/groups'}),col_type:'scroll_button'});d.push({col_type:'line_blank'});var h=P.comicHome();d.push(H.sec('热门漫画',(h.hot||[]).length+' 部'));for(var i=0;i<Math.min(12,(h.hot||[]).length);i++)d.push(L.comic(h.hot[i],'comicHome'));d.push(H.sec('最新漫画',(h.latest||[]).length+' 部'));for(var j=0;j<(h.latest||[]).length;j++)d.push(L.comic(h.latest[j],'comicHome'));}
function resultBlock(d,q,page,compact){var r=P.search({query:q,page:page,type:''}),list=(r&&r.items)||[];d.push(H.sec('搜索 · '+q,(compact?'首屏':'第 '+page+' 页')+' · '+list.length+' 部'));for(var i=0;i<list.length;i++)d.push(L.video(list[i],'search'));if(!list.length)d.push(H.sec('暂无结果','没有找到相关影片，可尝试作者名、标题关键词或更短关键词。'));if(compact){d.push({title:'完整搜索结果',url:H.route('hanimeSearch',{q:q,page:1}),col_type:'text_2',extra:{lineVisible:false}});d.push({title:'同名作者',url:H.route('hanimeVideoResults',{creatorType:'directory',query:q}),col_type:'text_2',extra:{lineVisible:false}});d.push({title:'清除搜索',url:clearSearch(),col_type:'text_2',extra:{lineVisible:false}});}else{if(page>1)d.push(H.btn('‹ 上一页',H.route('hanimeSearch',{q:q,page:page-1})));if(page<Number((r&&r.totalPages)||page))d.push(H.btn('下一页 ›',H.route('hanimeSearch',{q:q,page:page+1})));}}
E.home=function(){try{setPageTitle('Hanime1');var d=[],page=Number(MY_PAGE||1),cur=getMyVar('hanime10_tab','home'),q=String(getMyVar(SEARCH_KEY,getMyVar('hanime2_search_q',''))||'').trim();if(page===1){d.push(searchInput(q));d.push(tab('推荐','home',cur,'recommend'));d.push(tab('片库','library',cur,'library'));d.push(tab('漫画','comic',cur,'comic'));d.push(tab('我的','my',cur,'account'));d.push(tab('设置','settings',cur,'settings'));d.push({col_type:'line_blank'});}if(q){if(page===1)resultBlock(d,q,1,true);}else if(cur==='home')feed(d);else if(cur==='library')E.renderLibrary(d,page);else if(cur==='comic')comics(d);else if(cur==='my')E.renderMy(d);else E.renderSettings(d);setResult(d);}catch(x){setResult([{title:'Hanime1 加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
function qv(){var q=H.pv('q','');if(!q)q=getMyVar(SEARCH_KEY,getMyVar('hanime2_search_q',''));return String(q||'').trim();}
E.searchPage=function(){try{var q=qv(),page=Number(H.pv('page',String(MY_PAGE||1))||1),d=[];setPageTitle(q?('搜索 · '+q):'搜索');d.push(searchInput(q));d.push({title:'全部筛选',url:H.route('hanimeVideoFilter',{}),col_type:'text_3',extra:{lineVisible:false}});d.push({title:'作者目录',url:H.route('hanimeVideoResults',{creatorType:'directory',query:q}),col_type:'text_3',extra:{lineVisible:false}});d.push({title:'清除关键词',url:clearSearch(),col_type:'text_3',extra:{lineVisible:false}});d.push({col_type:'line_blank'});if(!q){d.push(H.sec('搜索提示','输入影片标题、作者或关键词后直接刷新结果。'));setResult(d);return;}resultBlock(d,q,page,false);setResult(d);}catch(x){setResult([{title:'搜索失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
E.shellSearch=function(){try{var q='';try{q=getParam('kw')||getParam('q')||'';}catch(e){}try{if(!q&&typeof KEY!=='undefined')q=KEY||'';}catch(e2){}q=String(q||'').trim();if(q){putMyVar(SEARCH_KEY,q);putMyVar('hanime2_search_q',q);}var d=[];setPageTitle(q?('搜索 · '+q):'搜索');if(!q){d.push(H.sec('搜索提示','请输入关键词。'));setResult(d);return;}resultBlock(d,q,Number(MY_PAGE||1),false);setResult(d);}catch(x){setResult([{title:'搜索失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeProvider,HanimePages,HanimeUI9,HanimeLayout12);


/* module: apps/video/hanime1/releases/2.0.0-test.38/settings38.js */
/* Hanime1 Test38 settings: bind maintenance to Build20038 and summarize device-driven fixes */
(function(C,E,H){
var BUILD='2.0.0-test.38',BUILDNO=20038;
var BOOT='',VER=22008;
function act(kind){return $('#noLoading#').lazyRule(function(boot,ver,a){try{/* local mode: no remote boot */var r;if(a==='check'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});return 'toast://'+(r.hasUpdate?'发现新测试版 '+r.latest.version:'当前已是最新测试版');}if(a==='update'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok&&r.changed){refreshPage(false);return 'toast://已更新到 '+r.current.version;}return 'toast://'+(r.error||'暂无更新');}if(a==='rollback'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://已回退 '+r.current.version;}return 'toast://'+(r.error||'没有可回退版本');}if(a==='reinstall'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://当前测试版已重新加载';}return 'toast://'+(r.error||'重新加载失败');}if(a==='reset'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://已恢复 Test38 安装基线';}return 'toast://'+(r.error||'恢复失败');}return 'toast://未知操作';}catch(e){return 'toast://更新链异常：'+String(e.message||e);}},BOOT,VER,kind);}
E.renderSettings=function(d){var st=C.state(),acc=C.activeAccount();d.push(H.sec('账号',acc?(acc.name+(acc.email?' · '+acc.email:'')):'未登录'));d.push(H.btn(acc?'账号中心':'登录 Hanime1',acc?H.route('hanimeAccount',{}):H.route('hanimeLogin',{}),'text_center_1'));d.push(H.sec('本轮优化','搜索改为原页刷新，不再让输入回调返回导航 URL；更多回复恢复 Test24 的直接 commentId 链并合并头像请求；账号片单增加 raw HTML 兜底和多页合并。'));d.push(H.btn('页面封面布局',H.route('hanimeLayoutSettings',{}),'text_center_1'));d.push(H.sec('网络','当前线路 · '+st.base));d.push(H.btn('重新检测线路',$('#noLoading#').lazyRule(function(){clearItem('hanime2_active_host');clearItem('hanime2_host_ts');try{var h=$.require('hanime').core().resolveHost(true);refreshPage(false);return 'toast://当前线路 '+h;}catch(e){return 'toast://'+String(e.message||e);}}),'text_2'));d.push(H.btn('浏览器验证',H.route('hanimeVerify',{url:st.base}),'text_2'));d.push(H.sec('测试版本',BUILD+' · Build '+BUILDNO+' · Shell v4'));d.push(H.btn('检查更新',act('check'),'text_2'));d.push(H.btn('更新测试版',act('update'),'text_2'));d.push(H.sec('维护','Stable 2.0.0 / Build20029 继续冻结为独立兜底。'));d.push(H.btn('重新加载当前版本',act('reinstall'),'text_3'));d.push(H.btn('回退上一测试版',act('rollback'),'text_3'));d.push(H.btn('恢复安装基线',act('reset'),'text_3'));};
HanimePages.build=BUILD;HanimeCore.build=BUILD;HanimeProvider.build=BUILD;
})(HanimeCore,HanimePages,HanimeUI9);


/* module: apps/video/hanime1/releases/2.0.0-test.39/community39.js */
/* Hanime1 Test39 community: mirror upstream reply DOM grouping exactly */
(function(C,P,E,H){
var CACHE_PREFIX='hanime39_reply_cache_',CACHE_TTL=20000;
function clean(v){var s=String(v==null?'':v).trim();if(!s||s==='null'||s==='undefined')return '';try{s=C.clean(s);}catch(e){}s=String(s==null?'':s).trim();return (s==='null'||s==='undefined')?'':s;}
function nodes(h,s){try{return pdfa(String(h||''),s)||[];}catch(e){return [];}}
function text(n,s){try{return clean(pdfh(n,s)||'');}catch(e){return '';}}
function attr(n,s){try{var v=String(pdfh(n,s)||'').replace(/&amp;/g,'&').trim();return (v==='null'||v==='undefined')?'':v;}catch(e){return '';}}
function firstText(n,a){for(var i=0;i<a.length;i++){var v=text(n,a[i]);if(v)return v;}return '';}
function firstAttr(n,a){for(var i=0;i<a.length;i++){var v=attr(n,a[i]);if(v)return v;}return '';}
function abs(base,u){u=String(u||'').replace(/&amp;/g,'&').trim();return u?C.abs(base,u):'';}
function jsonPart(body,key){try{var j=JSON.parse(String(body||''));if(j&&typeof j[key]==='string')return j[key];}catch(e){}return String(body||'');}
function ck(id){return CACHE_PREFIX+String(id||'');}
function readCache(id){try{var x=JSON.parse(getItem(ck(id),'')||'null');if(!x||!x.ts||!Array.isArray(x.items)||Date.now()-Number(x.ts)>CACHE_TTL){clearItem(ck(id));return null;}return x.items;}catch(e){return null;}}
function writeCache(id,a){if(a&&a.length)try{setItem(ck(id),JSON.stringify({ts:Date.now(),items:a}));}catch(e){}}
P.clearReplyCache39=function(id){try{clearItem(ck(id));}catch(e){}};
function parseReplyBody(body,base){var rootKids=nodes(body,'div[id^=reply-start] > *');if(!rootKids.length)rootKids=nodes(body,'div[id^=reply-start]&&div');var out=[];
  for(var i=0;i+1<rootKids.length;i+=2){var bodyNode=rootKids[i],postNode=rootKids[i+1],fields=nodes(bodyNode,'.comment-index-text');if(fields.length<2)continue;var user=firstText(fields[0],['a&&Text','Text']),content=text(fields[1],'Text');if(!user||!content)continue;out.push({user:user,content:content,time:firstText(fields[0],['span&&Text']),avatar:abs(base,firstAttr(bodyNode,['img&&src','img&&data-src'])),likeCount:firstText(postNode,['span[style]&&Text'])});}
  if(out.length)return out;
  var bodies=nodes(body,'div[id^=reply-start]&&.comment-index-text');for(var j=0;j+1<bodies.length;j+=2){var u=firstText(bodies[j],['a&&Text','Text']),c=text(bodies[j+1],'Text');if(u&&c)out.push({user:u,content:c,time:firstText(bodies[j],['span&&Text']),avatar:''});}
  return out;
}
P.replies=function(commentId){commentId=String(commentId||'');if(!commentId)return [];var cached=readCache(commentId);if(cached)return cached;var base=C.resolveHost(false),url=C.query(base+'/loadReplies',{id:commentId}),r=C.get(url,{base:base,referer:base+'/',timeout:14000});if(!r||r.challenge||Number(r.statusCode||0)>=400||!String(r.body||''))return [];var body=jsonPart(r.body,'replies'),out=parseReplyBody(body,base);writeCache(commentId,out);return out;};
function logged(){try{return !!P.profile();}catch(e){return false;}}
function replyAction(id,ok){return ok?('input://'+JSON.stringify({value:'',hint:'输入回复内容',js:"if(!input)return 'toast://回复不能为空';try{var p=$.require('hanime').provider();p.replyComment('"+id+"',input);if(p.clearReplyCache39)p.clearReplyCache39('"+id+"');refreshPage(false);return 'toast://回复已发布';}catch(e){return 'toast://'+String(e.message||e);}"})):H.route('hanimeLogin',{});}
function card(d,x){d.push({title:x.user||'匿名用户',desc:x.time||'',pic_url:x.avatar||'',url:'hiker://empty',col_type:'avatar',extra:{lineVisible:false}});d.push({title:x.content||'',url:'hiker://empty',col_type:'long_text',extra:{lineVisible:false,textSize:16}});d.push({col_type:'line'});}
E.repliesPage=function(){try{var id=H.pv('id',''),u=H.pv('user','回复'),expected=Number(H.pv('count','0')||0),a=P.replies(id)||[],d=[],ok=logged();setPageTitle(u+' · 回复');d.push(H.sec(u,'共 '+a.length+' 条回复'+(expected?(' · 原评论显示 '+expected+' 条'):'')));d.push(H.btn(ok?'回复此评论':'登录后回复',replyAction(id,ok),'text_center_1'));for(var i=0;i<a.length;i++)card(d,a[i]);if(!a.length)d.push(H.sec('暂未取得回复','已按官网当前 DOM：reply-start 直属子节点每 2 个一组解析。'));setResult(d);}catch(x){setResult([{title:'回复加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9);


/* module: apps/video/hanime1/releases/2.0.0-test.39/account39.js */
/* Hanime1 Test39 account: authoritative profile + fetch-real-title playlist discovery + exact playlist item blocks */
(function(C,P,E,H,L){
var priorProfile=P.profile,priorSection=P.librarySection30,PROFILE_KEY='hanime39_profile',PLAYLISTS_KEY='hanime39_playlists';
function clean(v){var s=String(v==null?'':v).trim();if(!s||s==='null'||s==='undefined')return '';try{s=C.clean(s);}catch(e){}s=String(s==null?'':s).trim();return (s==='null'||s==='undefined')?'':s;}
function nodes(h,s){try{return pdfa(String(h||''),s)||[];}catch(e){return [];}}
function text(n,s){try{return clean(pdfh(n,s)||'');}catch(e){return '';}}
function attr(n,s){try{var v=String(pdfh(n,s)||'').replace(/&amp;/g,'&').trim();return (v==='null'||v==='undefined')?'':v;}catch(e){return '';}}
function firstText(n,a){for(var i=0;i<a.length;i++){var v=text(n,a[i]);if(v)return v;}return '';}
function firstAttr(n,a){for(var i=0;i<a.length;i++){var v=attr(n,a[i]);if(v)return v;}return '';}
function abs(base,u){u=String(u||'').replace(/&amp;/g,'&').trim();return u?C.abs(base,u):'';}
function decodeHtml(s){return String(s||'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');}
function strip(s){return clean(decodeHtml(String(s||'').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,' ').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ')).replace(/\s+/g,' '));}
function vid(u){var m=String(u||'').match(/[?&]v=(\d+)/);return m?m[1]:'';}
function pid(u){var m=String(u||'').match(/[?&]list=([^&"']+)/);if(!m)return '';try{return decodeURIComponent(m[1]);}catch(e){return m[1];}}
function digits(s){var m=String(s||'').match(/\d+/);return m?m[0]:'';}
function fetchPath(path){var base=C.resolveHost(false),r=C.get(base+path,{base:base,referer:base+'/',timeout:16000});if(!r||r.challenge||Number(r.statusCode||0)>=400)throw new Error('账号内容加载失败：HTTP '+Number((r&&r.statusCode)||0));return {base:base,html:String(r.body||'')};}
function cacheRead(k,ttl){try{var x=JSON.parse(getItem(k,'')||'null');if(x&&x.ts&&x.data&&Date.now()-Number(x.ts)<ttl)return x.data;}catch(e){}return null;}
function cacheWrite(k,data){try{setItem(k,JSON.stringify({ts:Date.now(),data:data}));}catch(e){}}
function authPic(u,base){u=String(u||'');if(!u)return '';return u+'@Referer='+String(base||C.resolveHost(false))+'/';}
P.clearProfile39=function(){try{clearItem(PROFILE_KEY);clearItem(PLAYLISTS_KEY);}catch(e){}if(P.clearProfile38)try{P.clearProfile38();}catch(e2){}};
P.profile=function(){var c=cacheRead(PROFILE_KEY,30000);if(c&&c.id)return c;var old={};try{old=priorProfile()||{};}catch(e){}var session={};try{session=P.sessionProfile32?P.sessionProfile32():{};}catch(e2){}var id=clean(old.id||session.id),base=clean(old.base||session.base)||C.resolveHost(false);if(!id)throw new Error('未检测到已登录账号');var home='',edit='';try{home=String(C.get(base+'/',{base:base,referer:base+'/',timeout:12000}).body||'');}catch(e3){}try{edit=String(C.get(base+'/user/'+id+'/edit',{base:base,referer:base+'/',timeout:12000}).body||'');}catch(e4){}var name=firstAttr(edit,['input[name=name]&&value'])||firstText(home,['#user-modal-name&&Text','.profile-display-name&&Text'])||clean(old.name),email=firstAttr(edit,['input[name=email]&&value'])||clean(old.email),avatar=abs(base,firstAttr(edit,['img#playlist-avatar&&src','img#playlist-avatar&&data-src','img#playlist-avatar&&data-original']))||abs(base,firstAttr(home,['#user-modal-dp-wrapper img&&src','.profile-avatar-wrapper img&&src','.profile-avatar-wrapper img&&data-src']))||clean(old.avatar),p={id:id,name:name||('用户 '+id),email:email,avatar:avatar,csrf:firstAttr(edit,['meta[name=csrf-token]&&content','input[name=_token]&&value'])||clean(old.csrf),joined:firstText(home,['#user-modal-created&&Text'])||clean(old.joined),cookie:old.cookie||session.cookie||'',base:base};cacheWrite(PROFILE_KEY,p);return p;};
function cardFromNode(n,base){var href=firstAttr(n,['a[href*=watch]&&href','[data-href]&&data-href','a&&href']),id=vid(href);if(!id)return null;var title=firstText(n,['.video-title&&Text','.title&&Text','img.main-thumb&&alt','img&&alt']),img=abs(base,firstAttr(n,['img.main-thumb&&src','img.main-thumb&&data-src','img&&src','img&&data-src']));return {id:id,title:title||('影片 '+id),img:img,artist:firstText(n,['.meta-author a&&Text','.subtitle a&&Text']),duration:firstText(n,['.duration&&Text']),views:'',rating:firstText(n,['.stats-container .stat-item&&Text']),upload:firstText(n,['.meta-stats span&&Text'])};}
function segmentPlaylistVideos(h,base){var out=[],seen={},dom=[];var sels=['div[id^=playlist-item-]','.playlist-video-list&&div.user-tab-item-wrapper'];for(var s=0;s<sels.length;s++){var a=nodes(h,sels[s]);for(var i=0;i<a.length;i++)dom.push(a[i]);}for(var j=0;j<dom.length;j++){var v=cardFromNode(dom[j],base);if(v&&v.id&&!seen[v.id]){seen[v.id]=1;out.push(v);}}if(out.length>1)return out;var src=String(h||''),re=/id\s*=\s*(["'])playlist-item-(\d+)\1/gi,m,marks=[];while((m=re.exec(src))!==null)marks.push(m.index);for(var k=0;k<marks.length;k++){var seg=src.slice(marks[k],k+1<marks.length?marks[k+1]:Math.min(src.length,marks[k]+16000)),hm=seg.match(/(?:href|data-href)\s*=\s*(["'])([^"']*watch\?[^"']*v=\d+[^"']*)\1/i);if(!hm)continue;var id=vid(decodeHtml(hm[2]));if(!id||seen[id])continue;var tm=seg.match(/class\s*=\s*(["'])[^"']*video-title[^"']*\1[^>]*>([\s\S]*?)<\//i),im=seg.match(/<img\b[^>]*(?:data-src|src)\s*=\s*(["'])([^"']+)\1/i),am=seg.match(/class\s*=\s*(["'])[^"']*meta-author[^"']*\1[\s\S]{0,1200}?<a\b[^>]*>([\s\S]*?)<\/a>/i),dm=seg.match(/class\s*=\s*(["'])[^"']*duration[^"']*\1[^>]*>([\s\S]*?)<\//i);seen[id]=1;out.push({id:id,title:tm?strip(tm[2]):('影片 '+id),img:im?abs(base,decodeHtml(im[2])):'',artist:am?strip(am[2]):'',duration:dm?strip(dm[2]):'',views:'',rating:'',upload:''});}return out;}
function playlistMeta(id,base){try{var x=fetchPath('/playlist?list='+encodeURIComponent(id)+'&sort=latest&page=1'),h=x.html;return {id:id,title:firstText(h,['.playlist-title&&Text'])||'',count:digits(firstText(h,['#sidebar-video-count&&Text'])),img:abs(base,firstAttr(h,['.playlist-main-thumbnail&&src']))};}catch(e){return {id:id,title:'',count:'',img:''};}}
function discoverPlaylists(h,base){var cached=cacheRead(PLAYLISTS_KEY,60000);if(cached&&cached.length)return cached;var by={},order=[],domSels=['.user-tab-item-wrapper','.playlist-item-wrapper','.playlist-card'];for(var s=0;s<domSels.length;s++){var a=nodes(h,domSels[s]);for(var i=0;i<a.length;i++){var href=firstAttr(a[i],['a.video-link&&href','a[href*=playlist]&&href']),id=pid(href);if(!id)continue;if(!by[id]){by[id]={id:id,title:'',count:'',img:''};order.push(id);}by[id].title=by[id].title||firstText(a[i],['.title&&Text','.playlist-title&&Text','img&&alt']);by[id].count=by[id].count||digits(firstText(a[i],['.stat-item&&Text','.playlist-count&&Text']));by[id].img=by[id].img||abs(base,firstAttr(a[i],['img.main-thumb&&src','img&&src']));}}
var re=/href\s*=\s*(["'])([^"']*playlist\?[^"']*list=[^"']+)\1/gi,m,src=String(h||'');while((m=re.exec(src))!==null){var id2=pid(decodeHtml(m[2]));if(id2&&!by[id2]){by[id2]={id:id2,title:'',count:'',img:''};order.push(id2);}}
var out=[];for(var j=0;j<order.length&&j<16;j++){var p=by[order[j]];if(!p.title){var meta=playlistMeta(p.id,base);p.title=meta.title;p.count=p.count||meta.count;p.img=p.img||meta.img;}if(p.title)out.push(p);}cacheWrite(PLAYLISTS_KEY,out);return out;}
P.librarySection30=function(kind){if(kind!=='playlists')return priorSection(kind);var p=P.profile(),x=fetchPath('/user/'+p.id+'/playlists');return {playlists:discoverPlaylists(x.html,x.base),items:[]};};
P.playlist=function(id,sort){id=String(id||'');var x=fetchPath('/playlist?list='+encodeURIComponent(id)+'&sort='+encodeURIComponent(sort||'latest')+'&page=1'),h=x.html,base=x.base,items=segmentPlaylistVideos(h,base);return {id:id,title:firstText(h,['.playlist-title&&Text'])||'片单',desc:firstText(h,['.playlist-description&&Text']),author:firstText(h,['.playlist-author-info a&&Text']),cover:abs(base,firstAttr(h,['.playlist-main-thumbnail&&src'])),count:digits(firstText(h,['#sidebar-video-count&&Text'])),views:firstText(h,['.playlist-stats&&Text']),items:items,csrf:firstAttr(h,['meta[name=csrf-token]&&content','input[name=_token]&&value']),base:base};};
function choose(k){return $('#noLoading#').lazyRule(function(v){putMyVar('hanime39_my_section',v);refreshPage(false);return 'hiker://empty';},k);}
function tabs(d,cur){var a=[['片单','playlists'],['收藏','favorites'],['稍后看','watchLater'],['订阅','subscriptions'],['历史','history']];for(var i=0;i<a.length;i++)d.push({title:(cur===a[i][1]?'✓ ':'')+a[i][0],url:choose(a[i][1]),col_type:'text_3',extra:{lineVisible:false}});d.push({title:'账号中心',url:H.route('hanimeAccount',{}),col_type:'text_3',extra:{lineVisible:false}});d.push({col_type:'line_blank'});}
function renderSection(d,cur){var r=P.librarySection30(cur);if(cur==='playlists'){d.push(H.sec('我的片单',(r.playlists||[]).length+' 个'));for(var i=0;i<(r.playlists||[]).length;i++){var p=r.playlists[i];d.push({title:p.title,desc:p.count?('共 '+p.count+' 部'):'查看片单',pic_url:p.img||'',url:H.route('hanimePlaylist',{id:p.id}),col_type:'movie_1_left_pic',extra:{lineVisible:false}});}if(!(r.playlists||[]).length)d.push(H.sec('暂无片单','没有解析到真实标题的片单。'));return;}var names={favorites:'收藏',watchLater:'稍后看',subscriptions:'订阅',history:'观看历史'},list=r.items||[];d.push(H.sec(names[cur]||'账号内容',list.length+' 部'));for(var j=0;j<list.length;j++)d.push(L.video(list[j],'library'));if(!list.length)d.push(H.sec('暂无内容','官网当前没有返回可解析影片，或该栏目为空。'));}
E.renderMy=function(d){var p=null;try{p=P.profile();}catch(e){}if(!p||!p.id){d.push(H.sec('我的','登录后查看账号内容。'));d.push(H.btn('登录 Hanime1',H.route('hanimeLogin',{}),'text_center_1'));return;}d.push({title:p.name||('用户 '+p.id),desc:[p.email,p.id?('ID '+p.id):''].filter(Boolean).join(' · '),pic_url:authPic(p.avatar,p.base),url:H.route('hanimeAccount',{}),col_type:'avatar',extra:{lineVisible:false}});var cur=getMyVar('hanime39_my_section','playlists');tabs(d,cur);try{renderSection(d,cur);}catch(e){d.push(H.sec('账号内容加载失败',String(e.message||e)));}};
E.playlistPage=function(){try{var id=H.pv('id',''),p=P.playlist(id,'latest'),d=[];setPageTitle(p.title);d.push({title:p.title,desc:[p.author,p.count?('官网标记 '+p.count+' 部'):'',p.desc].filter(Boolean).join(' · '),pic_url:p.cover||'',url:'hiker://empty',col_type:'movie_1_left_pic',extra:{lineVisible:false}});d.push(H.btn('修改名称','input://'+JSON.stringify({value:p.title||'',hint:'片单名称',js:"try{var m=$.require('hanime'),x=m.provider().playlist('"+id+"','latest');m.provider().updatePlaylist('"+id+"',input,x.desc||'',false);refreshPage(false);return 'toast://已修改';}catch(e){return 'toast://'+String(e.message||e);}"}),'text_3'));d.push(H.btn('官网片单',(p.base||C.resolveHost(false))+'/playlist?list='+encodeURIComponent(id),'text_3'));d.push(H.btn('删除片单','confirm://确认删除该片单？.js:'+$.toString(function(pid){try{$.require('hanime').provider().updatePlaylist(pid,'','',true);back(true);return 'toast://已删除';}catch(e){return 'toast://'+String(e.message||e);}},id),'text_3'));d.push(H.sec('影片',p.items.length+' 部'+(p.count?(' · 官网标记 '+p.count+' 部'):'')));for(var i=0;i<p.items.length;i++)d.push(L.video(p.items[i],'library'));if(!p.items.length)d.push(H.sec('暂无影片','当前 HTML 没有解析到 playlist-item 影片块，可点“官网片单”对照。'));setResult(d);}catch(x){setResult([{title:'片单加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeLayout12);


/* module: apps/video/hanime1/releases/2.0.0-test.39/library39.js */
/* Hanime1 Test39 library: remove legacy > sentinel items, keep full inline catalog */
(function(P,E,H,L){
function setVar(key,val){return $('#noLoading#').lazyRule(function(k,v){if(v===''&&k!=='hanime8_sort')clearMyVar(k);else putMyVar(k,v);refreshPage(false);return 'hiker://empty';},key,String(val));}
function chip(t,u,on){return {title:(on?'✓ ':'')+t,url:u,col_type:'scroll_button',extra:{lineVisible:false}};}
function skipPair(label,val){label=String(label||'').trim();val=String(val||'').trim();return label==='>'||label==='›'||label==='更多'||label==='更多筛选'||val==='>'||val==='more'||val==='__more__';}
function pairs(a,addAll){var out=[],seen={};if(addAll){out.push(['全部','']);seen['']=1;}for(var i=0;i<(a||[]).length;i++){var x=a[i];if(!x||x.length<2||skipPair(x[0],x[1]))continue;var k=String(x[1]);if(seen[k])continue;seen[k]=1;out.push([String(x[0]),k]);}return out;}
function row(d,label,key,a,cur,addAll){d.push(chip(label,'hiker://empty',false));var x=pairs(a,addAll);for(var i=0;i<x.length;i++)d.push(chip(x[i][0],setVar(key,x[i][1]),String(cur||'')===String(x[i][1])));d.push({col_type:'line_blank'});}
function clear(){return $('#noLoading#').lazyRule(function(){putMyVar('hanime8_sort','最新上傳');clearMyVar('hanime8_genre');clearMyVar('hanime8_date');clearMyVar('hanime8_duration');clearMyVar('hanime8_tags');clearMyVar('hanime8_broad');refreshPage(false);return 'toast://筛选已清空';});}
function tagSet(v){return $('#noLoading#').lazyRule(function(x){if(x)putMyVar('hanime8_tags',JSON.stringify([x]));else clearMyVar('hanime8_tags');refreshPage(false);return 'hiker://empty';},String(v));}
E.renderLibrary=function(d,page){page=Number(page||1);var s=H.state(),cat=s.cat||{};if(page===1){row(d,'类型','hanime8_genre',cat.genres||[],s.genre,true);row(d,'排序','hanime8_sort',cat.sorts||[],s.sort,false);row(d,'日期','hanime8_date',cat.dates||[],s.date,true);row(d,'时长','hanime8_duration',cat.durations||[],s.duration,true);var tg=(s.tags&&s.tags[0])||'',quick=[['全部',''],['无码','無碼'],['中字','中文字幕'],['1080P','1080p'],['60FPS','60FPS'],['AI解码','AI解碼'],['中文配音','中文配音']];d.push(chip('标签','hiker://empty',false));for(var i=0;i<quick.length;i++)d.push(chip(quick[i][0],tagSet(quick[i][1]),String(tg)===String(quick[i][1])));d.push({col_type:'line_blank'});d.push({title:'全部筛选',url:H.route('hanimeVideoFilter',{}),col_type:'text_3',extra:{lineVisible:false}});d.push({title:'作者目录',url:H.route('hanimeVideoResults',{creatorType:'directory'}),col_type:'text_3',extra:{lineVisible:false}});d.push({title:'清空筛选',url:clear(),col_type:'text_3',extra:{lineVisible:false}});d.push({col_type:'line_blank'});}var r=P.publicLibrary({sort:s.sort,genre:s.genre,date:s.date,duration:s.duration,tags:s.tags,broad:s.broad,page:page}),list=r.items||[];if(page===1)d.push(H.sec('影片',H.summary(s)+' · '+list.length+' 部'));for(var j=0;j<list.length;j++)d.push(L.video(list[j],'library'));if(!list.length)d.push(H.sec('暂无结果','调整筛选条件后会立即刷新。'));};
})(HanimeProvider,HanimePages,HanimeUI9,HanimeLayout12);


/* module: apps/video/hanime1/releases/2.0.0-test.39/search39.js */
/* Hanime1 Test39 search: valid input JS expression (IIFE) + fixed page handoff */
(function(P,E,H,L){
var ROOT='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/hanime1/assets/icons/';
var SEARCH_KEY='hanime39_search_q';
function icon(n,on){return ROOT+n+(on?'_active':'')+'.svg?v=39';}
function tab(title,id,cur,ico){return {title:title,pic_url:icon(ico,cur===id),url:$('#noLoading#').lazyRule(function(v){putMyVar('hanime10_tab',v);refreshPage(false);return 'hiker://empty';},id),col_type:'icon_5_no_crop',extra:{lineVisible:false}};}
function searchInput(q){return {title:'搜索',url:"(function(){var q=String(input||'').trim();putMyVar('hanime39_search_q',q);putMyVar('hanime2_search_q',q);return 'hiker://page/hanimeSearch?rule=&simple=true';})()",col_type:'input',extra:{hint:'搜索影片 / 作者',defaultValue:q||'',lineVisible:false,onChange:"putMyVar('hanime39_search_q',String(input||''));putMyVar('hanime2_search_q',String(input||''))"}};}
function clearSearch(){return $('#noLoading#').lazyRule(function(){clearMyVar('hanime39_search_q');clearMyVar('hanime2_search_q');refreshPage(false);return 'hiker://empty';});}
function featured(d,x){if(!x||!x.id)return;d.push(H.sec('精选推荐'));d.push({title:x.title||'推荐影片',desc:x.meta||[x.artist,x.views].filter(Boolean).join(' · '),pic_url:x.img||x.cover||'',url:H.route('hanimeDetail',{id:x.id,title:x.title}),col_type:'movie_1_left_pic',extra:{lineVisible:false}});}
function feed(d){var h=P.home();featured(d,h.featured);for(var i=0;i<h.sections.length;i++){var s=h.sections[i],list=s.items||[];d.push(H.sec(s.title||'推荐',list.length+' 部'));for(var j=0;j<Math.min(12,list.length);j++)d.push(L.video(list[j],'home'));if(i<h.sections.length-1)d.push({col_type:'line_blank'});}}
function comics(d){d.push({title:'标签',url:H.route('hanimeComicFilter',{path:'/comics/tags'}),col_type:'scroll_button'});d.push({title:'作者',url:H.route('hanimeComicFilter',{path:'/comics/artists'}),col_type:'scroll_button'});d.push({title:'角色',url:H.route('hanimeComicFilter',{path:'/comics/characters'}),col_type:'scroll_button'});d.push({title:'同人',url:H.route('hanimeComicFilter',{path:'/comics/parodies'}),col_type:'scroll_button'});d.push({title:'社团',url:H.route('hanimeComicFilter',{path:'/comics/groups'}),col_type:'scroll_button'});d.push({col_type:'line_blank'});var h=P.comicHome();d.push(H.sec('热门漫画',(h.hot||[]).length+' 部'));for(var i=0;i<Math.min(12,(h.hot||[]).length);i++)d.push(L.comic(h.hot[i],'comicHome'));d.push(H.sec('最新漫画',(h.latest||[]).length+' 部'));for(var j=0;j<(h.latest||[]).length;j++)d.push(L.comic(h.latest[j],'comicHome'));}
function resultBlock(d,q,page){var r=P.search({query:q,page:page,type:''}),list=(r&&r.items)||[];d.push(H.sec('搜索 · '+q,'第 '+page+' 页 · '+list.length+' 部'));for(var i=0;i<list.length;i++)d.push(L.video(list[i],'search'));if(!list.length)d.push(H.sec('暂无结果','没有找到相关影片，可尝试作者名、标题关键词或更短关键词。'));if(page>1)d.push(H.btn('‹ 上一页',H.route('hanimeSearch',{q:q,page:page-1})));if(page<Number((r&&r.totalPages)||page))d.push(H.btn('下一页 ›',H.route('hanimeSearch',{q:q,page:page+1})));}
E.home=function(){try{setPageTitle('Hanime1');var d=[],page=Number(MY_PAGE||1),cur=getMyVar('hanime10_tab','home'),q=String(getMyVar(SEARCH_KEY,getMyVar('hanime2_search_q',''))||'').trim();if(page===1){d.push(searchInput(q));d.push(tab('推荐','home',cur,'recommend'));d.push(tab('片库','library',cur,'library'));d.push(tab('漫画','comic',cur,'comic'));d.push(tab('我的','my',cur,'account'));d.push(tab('设置','settings',cur,'settings'));d.push({col_type:'line_blank'});}if(cur==='home')feed(d);else if(cur==='library')E.renderLibrary(d,page);else if(cur==='comic')comics(d);else if(cur==='my')E.renderMy(d);else E.renderSettings(d);setResult(d);}catch(x){setResult([{title:'Hanime1 加载失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
function qv(){var q=H.pv('q','');if(!q)q=getMyVar(SEARCH_KEY,getMyVar('hanime2_search_q',''));return String(q||'').trim();}
E.searchPage=function(){try{var q=qv(),page=Number(H.pv('page',String(MY_PAGE||1))||1),d=[];setPageTitle(q?('搜索 · '+q):'搜索');d.push(searchInput(q));d.push({title:'全部筛选',url:H.route('hanimeVideoFilter',{}),col_type:'text_3',extra:{lineVisible:false}});d.push({title:'作者目录',url:H.route('hanimeVideoResults',{creatorType:'directory',query:q}),col_type:'text_3',extra:{lineVisible:false}});d.push({title:'清除关键词',url:clearSearch(),col_type:'text_3',extra:{lineVisible:false}});d.push({col_type:'line_blank'});if(!q){d.push(H.sec('搜索提示','输入影片标题、作者或关键词后点击右侧搜索。'));setResult(d);return;}resultBlock(d,q,page);setResult(d);}catch(x){setResult([{title:'搜索失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
E.shellSearch=function(){try{var q='';try{q=getParam('kw')||getParam('q')||'';}catch(e){}try{if(!q&&typeof KEY!=='undefined')q=KEY||'';}catch(e2){}q=String(q||'').trim();if(q){putMyVar(SEARCH_KEY,q);putMyVar('hanime2_search_q',q);}var d=[];setPageTitle(q?('搜索 · '+q):'搜索');if(!q){d.push(H.sec('搜索提示','请输入关键词。'));setResult(d);return;}resultBlock(d,q,Number(MY_PAGE||1));setResult(d);}catch(x){setResult([{title:'搜索失败',desc:String(x.message||x),url:'hiker://empty',col_type:'text_center_1'}]);}};
})(HanimeProvider,HanimePages,HanimeUI9,HanimeLayout12);


/* module: apps/video/hanime1/releases/2.0.0-test.39/settings39.js */
/* Hanime1 Test39 settings: maintenance actions bound to Build20039 */
(function(C,E,H){
var BUILD='2.0.0-test.39',BUILDNO=20039;
var BOOT='',VER=22008;
function act(kind){return $('#noLoading#').lazyRule(function(boot,ver,a){try{/* local mode: no remote boot */var r;if(a==='check'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});return 'toast://'+(r.hasUpdate?'发现新测试版 '+r.latest.version:'当前已是最新测试版');}if(a==='update'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok&&r.changed){refreshPage(false);return 'toast://已更新到 '+r.current.version;}return 'toast://'+(r.error||'暂无更新');}if(a==='rollback'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://已回退 '+r.current.version;}return 'toast://'+(r.error||'没有可回退版本');}if(a==='reinstall'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://当前测试版已重新加载';}return 'toast://'+(r.error||'重新加载失败');}if(a==='reset'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://已恢复 Test39 安装基线';}return 'toast://'+(r.error||'恢复失败');}return 'toast://未知操作';}catch(e){return 'toast://更新链异常：'+String(e.message||e);}},BOOT,VER,kind);}
E.renderSettings=function(d){var st=C.state(),acc=C.activeAccount();d.push(H.sec('账号',acc?(acc.name+(acc.email?' · '+acc.email:'')):'未登录'));d.push(H.btn(acc?'账号中心':'登录 Hanime1',acc?H.route('hanimeAccount',{}):H.route('hanimeLogin',{}),'text_center_1'));d.push(H.sec('界面','Test39 修复回复 null、搜索 JSEngine#13、片单仅1部、账号头像/昵称和片库遗留 > 项。'));d.push(H.btn('页面封面布局',H.route('hanimeLayoutSettings',{}),'text_center_1'));d.push(H.sec('网络','当前线路 · '+st.base));d.push(H.btn('重新检测线路',$('#noLoading#').lazyRule(function(){clearItem('hanime2_active_host');clearItem('hanime2_host_ts');try{var h=$.require('hanime').core().resolveHost(true);refreshPage(false);return 'toast://当前线路 '+h;}catch(e){return 'toast://'+String(e.message||e);}}),'text_2'));d.push(H.btn('浏览器验证',H.route('hanimeVerify',{url:st.base}),'text_2'));d.push(H.sec('测试版本',BUILD+' · Build '+BUILDNO+' · Shell v4'));d.push(H.btn('检查更新',act('check'),'text_2'));d.push(H.btn('更新测试版',act('update'),'text_2'));d.push(H.sec('维护','Stable 2.0.0 / Build20029 继续冻结。'));d.push(H.btn('重新加载当前版本',act('reinstall'),'text_3'));d.push(H.btn('回退上一测试版',act('rollback'),'text_3'));d.push(H.btn('恢复安装基线',act('reset'),'text_3'));};
HanimePages.build=BUILD;HanimeCore.build=BUILD;HanimeProvider.build=BUILD;
})(HanimeCore,HanimePages,HanimeUI9);


/* module: apps/video/hanime1/releases/2.0.0-test.40/performance40.js */
/* Hanime1 Test40 performance: break profile recursion, stale-first account cache, one-request account sections */
(function(C,P,E,H,L){
var oldProfile=P.profile,oldActive=C.activeAccount,oldSection=P.librarySection30,oldAccountPage=E.accountPage;
var PROFILE_KEY='hanime40_profile',PROFILE_TTL=180000,LIB_PREFIX='hanime40_lib_',LIB_TTL=90000,activeGuard=false;
function clean(v){var s=String(v==null?'':v).trim();if(!s||s==='null'||s==='undefined')return '';try{s=C.clean(s);}catch(e){}s=String(s==null?'':s).trim();return (s==='null'||s==='undefined')?'':s;}
function nodes(h,s){try{return pdfa(String(h||''),s)||[];}catch(e){return [];}}
function text(n,s){try{return clean(pdfh(n,s)||'');}catch(e){return '';}}
function attr(n,s){try{var v=String(pdfh(n,s)||'').replace(/&amp;/g,'&').trim();return (v==='null'||v==='undefined')?'':v;}catch(e){return '';}}
function firstText(n,a){for(var i=0;i<a.length;i++){var v=text(n,a[i]);if(v)return v;}return '';}
function firstAttr(n,a){for(var i=0;i<a.length;i++){var v=attr(n,a[i]);if(v)return v;}return '';}
function abs(base,u){u=String(u||'').replace(/&amp;/g,'&').trim();return u?C.abs(base,u):'';}
function decodeHtml(s){return String(s||'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');}
function strip(s){return clean(decodeHtml(String(s||'').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,' ').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ')).replace(/\s+/g,' '));}
function pid(u){var m=String(u||'').match(/[?&]list=([^&"']+)/);if(!m)return '';try{return decodeURIComponent(m[1]);}catch(e){return m[1];}}
function readPack(k){try{return JSON.parse(getItem(k,'')||'null');}catch(e){return null;}}
function readProfileAny(){var x=readPack(PROFILE_KEY);if(x&&x.data&&x.data.id)return x.data;x=readPack('hanime39_profile');if(x&&x.data&&x.data.id)return x.data;x=readPack('hanime38_profile_cache');if(x&&x.item&&x.item.id)return x.item;return null;}
function writeProfile(p){if(!p||!p.id)return;try{setItem(PROFILE_KEY,JSON.stringify({ts:Date.now(),data:p}));}catch(e){}}
function profileFresh(){var x=readPack(PROFILE_KEY);return !!(x&&x.ts&&x.data&&x.data.id&&Date.now()-Number(x.ts)<PROFILE_TTL);}
function mergeProfile(a,b){a=a||{};b=b||{};return {id:clean(b.id||a.id),name:clean(b.name||a.name),email:clean(b.email||a.email),avatar:clean(b.avatar||b.avatarUrl||a.avatar||a.avatarUrl),csrf:clean(b.csrf||a.csrf),joined:clean(b.joined||a.joined),cookie:b.cookie||a.cookie||'',base:clean(b.base||a.base)||C.resolveHost(false),browserSession:true};}
function homeProfile(){var old=readProfileAny()||{},base=clean(old.base)||C.resolveHost(false),r=C.get(base+'/',{base:base,referer:base+'/',timeout:6500});if(!r||r.challenge||Number(r.statusCode||0)>=400||!String(r.body||''))return old;var h=String(r.body||''),href=firstAttr(h,['#user-modal-trigger&&href','a[href*="/user/"]&&href']),m=String(href||'').match(/\/user\/(\d+)/),id=m?m[1]:clean(old.id),name=firstText(h,['#user-modal-name&&Text','.profile-display-name&&Text']),avatar=abs(base,firstAttr(h,['#user-modal-dp-wrapper img&&src','.profile-avatar-wrapper img&&src','.profile-avatar-wrapper img&&data-src'])),joined=firstText(h,['#user-modal-created&&Text']);var p=mergeProfile(old,{id:id,name:name,avatar:avatar,joined:joined,base:base});if(p.id)writeProfile(p);return p;}
function fullProfile(force){var p=readProfileAny()||{};if((!p.id||force)&&!profileFresh())p=homeProfile()||p;if(!p||!p.id)return p;var base=clean(p.base)||C.resolveHost(false);try{var r=C.get(base+'/user/'+p.id+'/edit',{base:base,referer:base+'/',timeout:6500}),h=String(r&&r.body||'');if(r&&!r.challenge&&Number(r.statusCode||0)<400&&h){p=mergeProfile(p,{name:firstAttr(h,['input[name=name]&&value'])||p.name,email:firstAttr(h,['input[name=email]&&value'])||p.email,avatar:abs(base,firstAttr(h,['img#playlist-avatar&&src','img#playlist-avatar&&data-src','img#playlist-avatar&&data-original']))||p.avatar,csrf:firstAttr(h,['meta[name=csrf-token]&&content','input[name=_token]&&value'])||p.csrf,base:base});writeProfile(p);}}catch(e){}return p;}
P.profile=function(){return readProfileAny();};
P.profile40Refresh=function(force){if(force)try{clearItem(PROFILE_KEY);}catch(e){}var p=homeProfile();if(p&&p.id&&force)p=fullProfile(true);return p;};
C.activeAccount=function(){var c=readProfileAny();if(c&&c.id)return c;if(activeGuard)return null;activeGuard=true;try{var a=oldActive?oldActive():null;if(a&&a.id){writeProfile(mergeProfile(c,a));return mergeProfile(c,a);}return null;}catch(e){return null;}finally{activeGuard=false;}};
function cacheRead(k){var x=readPack(LIB_PREFIX+k);if(x&&x.ts&&x.data&&Date.now()-Number(x.ts)<LIB_TTL)return x.data;return null;}
function cacheWrite(k,v){try{setItem(LIB_PREFIX+k,JSON.stringify({ts:Date.now(),data:v}));}catch(e){}}
function fetchPath(path){var p=readProfileAny();if(!p||!p.id)p=homeProfile();if(!p||!p.id)throw new Error('未检测到已登录账号');var base=clean(p.base)||C.resolveHost(false),r=C.get(base+path,{base:base,referer:base+'/',timeout:7500});if(!r||r.challenge||Number(r.statusCode||0)>=400)throw new Error('账号内容加载失败：HTTP '+Number((r&&r.statusCode)||0));return {base:base,html:String(r.body||''),profile:p};}
function segmentForLink(src,pos){var candidates=['user-tab-item-wrapper','playlist-item-wrapper','playlist-card'];var best=-1;for(var i=0;i<candidates.length;i++){var cp=src.lastIndexOf(candidates[i],pos);if(cp>best&&pos-cp<7000)best=cp;}var start=best>=0?src.lastIndexOf('<',best):Math.max(0,pos-3500);if(start<0)start=Math.max(0,pos-3500);var next=src.length;for(var j=0;j<candidates.length;j++){var np=src.indexOf(candidates[j],pos+1);if(np>pos&&np<next){var tag=src.lastIndexOf('<',np);if(tag>pos)next=tag;}}if(next===src.length)next=Math.min(src.length,pos+7000);return src.slice(start,next);}
function playlistCardsFast(h,base){var out=[],seen={},allIds={},sels=['.user-tab-item-wrapper','.playlist-item-wrapper','.playlist-card'];for(var s=0;s<sels.length;s++){var a=nodes(h,sels[s]);for(var i=0;i<a.length;i++){var href=firstAttr(a[i],['a.video-link&&href','a[href*=playlist]&&href','a&&href']),id=pid(href);if(!id)continue;allIds[id]=1;var title=firstText(a[i],['.title&&Text','.playlist-title&&Text','img&&alt']),img=abs(base,firstAttr(a[i],['img.main-thumb&&src','img&&src','img&&data-src'])),count=firstText(a[i],['.stat-item&&Text','.playlist-count&&Text']);if(title&&!seen[id]){seen[id]=1;out.push({id:id,title:title,count:count,img:img});}}}
var src=String(h||''),re=/(?:href|data-href)\s*=\s*(["'])([^"']*playlist\?[^"']*list=[^"']+)\1/gi,m;while((m=re.exec(src))!==null){var href2=decodeHtml(m[2]),id2=pid(href2);if(!id2)continue;allIds[id2]=1;if(seen[id2])continue;var seg=segmentForLink(src,m.index),title='',img='',count='';var tm=seg.match(/class\s*=\s*(["'])[^"']*(?:playlist-title|(?:^|\s)title(?:\s|$)|card-mobile-title)[^"']*\1[^>]*>([\s\S]*?)<\//i);if(tm)title=strip(tm[2]);if(!title){var alt=seg.match(/<img\b[^>]*\balt\s*=\s*(["'])([^"']+)\1/i);if(alt)title=clean(decodeHtml(alt[2]));}if(!title){var ar=seg.match(/<a\b[^>]*(?:href|data-href)\s*=\s*(["'])[^"']*playlist\?[^"']*list=[^"']+\1[^>]*(?:title|aria-label)\s*=\s*(["'])([^"']+)\2/i);if(ar)title=clean(decodeHtml(ar[3]));}var im=seg.match(/<img\b[^>]*(?:data-src|src)\s*=\s*(["'])([^"']+)\1/i);if(im)img=abs(base,decodeHtml(im[2]));var cm=seg.match(/class\s*=\s*(["'])[^"']*(?:playlist-count|stat-item)[^"']*\1[^>]*>([\s\S]*?)<\//i);if(cm)count=strip(cm[2]);if(title){seen[id2]=1;out.push({id:id2,title:title,count:count,img:img});}}
var total=0;for(var k in allIds)if(allIds.hasOwnProperty(k))total++;return {playlists:out,items:[],totalIds:total,pending:Math.max(0,total-out.length)};}
function playlistSection(){var c=cacheRead('playlists');if(c)return c;var p=readProfileAny();if(!p||!p.id)p=homeProfile();if(!p||!p.id)throw new Error('请先登录');var x=fetchPath('/user/'+p.id+'/playlists'),r=playlistCardsFast(x.html,x.base);cacheWrite('playlists',r);return r;}
P.librarySection30=function(kind){kind=String(kind||'playlists');var c=cacheRead(kind);if(c)return c;if(kind==='playlists')return playlistSection();var r=oldSection(kind);cacheWrite(kind,r);return r;};
P.completePlaylists40=function(){try{clearItem(LIB_PREFIX+'playlists');}catch(e){}var r=oldSection('playlists');cacheWrite('playlists',r);return r;};
P.clearAccountCache40=function(){try{clearItem(PROFILE_KEY);clearItem(LIB_PREFIX+'playlists');clearItem(LIB_PREFIX+'favorites');clearItem(LIB_PREFIX+'watchLater');clearItem(LIB_PREFIX+'subscriptions');clearItem(LIB_PREFIX+'history');}catch(e){}};
function choose(k){return $('#noLoading#').lazyRule(function(v){putMyVar('hanime39_my_section',v);refreshPage(false);return 'hiker://empty';},k);}
function syncAction(){return $('#noLoading#').lazyRule(function(){try{var p=$.require('hanime').provider();if(p.clearAccountCache40)p.clearAccountCache40();p.profile40Refresh(true);refreshPage(false);return 'toast://账号资料已同步';}catch(e){return 'toast://'+String(e.message||e);}});}
function completeAction(){return $('#noLoading#').lazyRule(function(){try{$.require('hanime').provider().completePlaylists40();refreshPage(false);return 'toast://片单资料已补全';}catch(e){return 'toast://'+String(e.message||e);}});}
function tabs(d,cur){var a=[['片单','playlists'],['收藏','favorites'],['稍后看','watchLater'],['订阅','subscriptions'],['历史','history']];for(var i=0;i<a.length;i++)d.push({title:(cur===a[i][1]?'✓ ':'')+a[i][0],url:choose(a[i][1]),col_type:'text_3',extra:{lineVisible:false}});d.push({title:'账号中心',url:H.route('hanimeAccount',{}),col_type:'text_3',extra:{lineVisible:false}});d.push({col_type:'line_blank'});}
function renderSection(d,cur){var r=P.librarySection30(cur);if(cur==='playlists'){d.push(H.sec('我的片单',(r.playlists||[]).length+' 个'+(r.totalIds&&r.totalIds>(r.playlists||[]).length?(' · 官网检测 '+r.totalIds+' 个'):'')));for(var i=0;i<(r.playlists||[]).length;i++){var p=r.playlists[i];d.push({title:p.title,desc:p.count?('共 '+p.count+' 部'):'查看片单',pic_url:p.img||'',url:H.route('hanimePlaylist',{id:p.id}),col_type:'movie_1_left_pic',extra:{lineVisible:false}});}if(r.pending>0){d.push(H.sec('还有 '+r.pending+' 个片单名称未解析','为避免打开“我的”时逐个联网阻塞，默认不自动串行请求。'));d.push(H.btn('补全片单资料',completeAction(),'text_center_1'));}if(!(r.playlists||[]).length&&!r.pending)d.push(H.sec('暂无片单','官网当前没有返回可解析片单。'));return;}var names={favorites:'收藏',watchLater:'稍后看',subscriptions:'订阅',history:'观看历史'},list=r.items||[];d.push(H.sec(names[cur]||'账号内容',list.length+' 部'));for(var j=0;j<list.length;j++)d.push(L.video(list[j],'library'));if(!list.length)d.push(H.sec('暂无内容','官网当前没有返回可解析影片，或该栏目为空。'));}
E.renderMy=function(d){var p=P.profile();if(!p||!p.id){try{p=homeProfile();}catch(e){}}if(!p||!p.id){d.push(H.sec('我的','检测到网页登录后会在这里显示账号内容。'));d.push(H.btn('同步网页登录',syncAction(),'text_2'));d.push(H.btn('登录 Hanime1',H.route('hanimeLogin',{}),'text_2'));return;}d.push({title:p.name||('用户 '+p.id),desc:[p.email,p.id?('ID '+p.id):''].filter(Boolean).join(' · '),pic_url:p.avatar?(p.avatar+'@Referer='+(p.base||C.resolveHost(false))+'/'):'',url:H.route('hanimeAccount',{}),col_type:'avatar',extra:{lineVisible:false}});var cur=getMyVar('hanime39_my_section','playlists');tabs(d,cur);try{renderSection(d,cur);}catch(e){d.push(H.sec('账号内容加载失败',String(e.message||e)));}d.push(H.btn('同步账号资料',syncAction(),'text_center_1'));};
E.accountPage=function(){try{fullProfile(false);}catch(e){}return oldAccountPage();};
})(HanimeCore,HanimeProvider,HanimePages,HanimeUI9,HanimeLayout12);


/* module: apps/video/hanime1/releases/2.0.0-test.40/settings40.js */
/* Hanime1 Test40 settings: performance hotfix bound to Build20040 */
(function(C,E,H){
var BUILD='2.0.0-test.40',BUILDNO=20040;
var BOOT='',VER=22008;
function act(kind){return $('#noLoading#').lazyRule(function(boot,ver,a){try{/* local mode: no remote boot */var r;if(a==='check'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});return 'toast://'+(r.hasUpdate?'发现新测试版 '+r.latest.version:'当前已是最新测试版');}if(a==='update'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok&&r.changed){refreshPage(false);return 'toast://已更新到 '+r.current.version;}return 'toast://'+(r.error||'暂无更新');}if(a==='rollback'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://已回退 '+r.current.version;}return 'toast://'+(r.error||'没有可回退版本');}if(a==='reinstall'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://当前测试版已重新加载';}return 'toast://'+(r.error||'重新加载失败');}if(a==='reset'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://已恢复 Test40 安装基线';}return 'toast://'+(r.error||'恢复失败');}return 'toast://未知操作';}catch(e){return 'toast://更新链异常：'+String(e.message||e);}},BOOT,VER,kind);}
E.renderSettings=function(d){var st=C.state(),acc=null;try{acc=C.activeAccount();}catch(e){}d.push(H.sec('账号',acc?(acc.name+(acc.email?' · '+acc.email:'')):'未同步账号资料'));d.push(H.btn(acc?'账号中心':'到“我的”同步账号',acc?H.route('hanimeAccount',{}):'hiker://empty','text_center_1'));d.push(H.sec('性能','Test40 修复 Test39 的 profile 递归与账号串行请求阻塞；详情、设置和普通切页不再为了账号头像/片单发起额外网络请求。'));d.push(H.btn('页面封面布局',H.route('hanimeLayoutSettings',{}),'text_center_1'));d.push(H.sec('网络','当前线路 · '+st.base));d.push(H.btn('重新检测线路',$('#noLoading#').lazyRule(function(){clearItem('hanime2_active_host');clearItem('hanime2_host_ts');try{var h=$.require('hanime').core().resolveHost(true);refreshPage(false);return 'toast://当前线路 '+h;}catch(e){return 'toast://'+String(e.message||e);}}),'text_2'));d.push(H.btn('浏览器验证',H.route('hanimeVerify',{url:st.base}),'text_2'));d.push(H.sec('测试版本',BUILD+' · Build '+BUILDNO+' · Shell v4'));d.push(H.btn('检查更新',act('check'),'text_2'));d.push(H.btn('更新测试版',act('update'),'text_2'));d.push(H.sec('维护','Stable 2.0.0 / Build20029 继续冻结。'));d.push(H.btn('重新加载当前版本',act('reinstall'),'text_3'));d.push(H.btn('回退上一测试版',act('rollback'),'text_3'));d.push(H.btn('恢复安装基线',act('reset'),'text_3'));};
HanimePages.build=BUILD;HanimeCore.build=BUILD;HanimeProvider.build=BUILD;
})(HanimeCore,HanimePages,HanimeUI9);


/* module: apps/video/hanime1/releases/2.0.1/settings_stable.js */
/* Hanime1 Stable 2.0.1 settings overlay promoted from Test40 */
(function(C,E,H){
var BUILD='2.0.1',BUILDNO=20040;
var BOOT='',VER=22008;
function act(kind){return $('#noLoading#').lazyRule(function(boot,ver,a){try{/* local mode: no remote boot */var r;if(a==='check'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});return 'toast://'+(r.hasUpdate?'发现新正式版 '+r.latest.version:'当前已是最新正式版');}if(a==='update'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok&&r.changed){refreshPage(false);return 'toast://已更新到 '+r.current.version;}return 'toast://'+(r.error||'暂无更新');}if(a==='reinstall'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://正式版已重新加载';}return 'toast://'+(r.error||'重新加载失败');}if(a==='rollback'){r=({message:'请在「我的规则仓库」或本地安装页更新 Hanime1'});if(r.ok){refreshPage(false);return 'toast://已回退 '+r.current.version;}return 'toast://'+(r.error||'没有可回退版本');}return 'toast://未知操作';}catch(e){return 'toast://正式版维护异常：'+String(e.message||e);}},BOOT,VER,kind);}
E.renderSettings=function(d){var st=C.state(),acc=null;try{acc=C.activeAccount();}catch(e){}d.push(H.sec('账号',acc?(acc.name+(acc.email?' · '+acc.email:'')):'未同步账号资料'));d.push(H.btn(acc?'账号中心':'到“我的”同步账号',acc?H.route('hanimeAccount',{}):'hiker://empty','text_center_1'));d.push(H.sec('界面','当前正式版由 Test40 晋级；搜索与普通页面卡顿修复已纳入，账号/回复等仍有后续优化空间。'));d.push(H.btn('页面封面布局',H.route('hanimeLayoutSettings',{}),'text_center_1'));d.push(H.sec('网络','当前线路 · '+st.base));d.push(H.btn('重新检测线路',$('#noLoading#').lazyRule(function(){clearItem('hanime2_active_host');clearItem('hanime2_host_ts');try{var h=$.require('hanime').core().resolveHost(true);refreshPage(false);return 'toast://当前线路 '+h;}catch(e){return 'toast://'+String(e.message||e);}}),'text_2'));d.push(H.btn('浏览器验证',H.route('hanimeVerify',{url:st.base}),'text_2'));d.push(H.sec('正式版本',BUILD+' · Build '+BUILDNO+' · Stable Shell v6'));d.push(H.btn('检查正式版更新',act('check'),'text_2'));d.push(H.btn('更新正式版',act('update'),'text_2'));d.push(H.sec('维护','Stable 2.0.1 / Build20040 已由当前 Test40 用户批准晋级；上一正式版 2.0.0 / Build20029 保留为回退版本。'));d.push(H.btn('重新加载正式版',act('reinstall'),'text_2'));d.push(H.btn('回退上一正式版',act('rollback'),'text_2'));};
HanimePages.build=BUILD;HanimeCore.build=BUILD;HanimeProvider.build=BUILD;
})(HanimeCore,HanimePages,HanimeUI9);



/* Han1mePlus Upgrade Overlay — V2.2.0-test.8 (Build 22008) */
(function(){
  if(typeof HanimeCore!=='object'||typeof HanimeProvider!=='object'||typeof HanimePages!=='object'||typeof HanimeUI9!=='object'||typeof HanimeLayout12!=='object'){
    throw new Error('Hanime1 本地运行时完整性校验失败');
  }

  var PLUS_VER = "2.2.0-test.8";
  var PLUS_BUILD = 22008;
  var PLUS_DIR = "hiker://files/tiankong/Hanime1";
  var PLUS_CORE = "hiker://files/tiankong/Hanime1/main.js";
  var PLUS_ICON_B64 = {"recommend":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAEd0lEQVR42u2dS3KjMBCGcwivuYQPMSeYJQeYLXtfgvt470t4lyckFo7AwwrPNEETO+Pg1rNBblX9VV5/H8hCtOi7Ox48ePDgwcPhELJNhGxTIdtcyHb99/dWyFYK2XZCtsed/H2e9/G8jWWvcjjLKybVecqPdGV1kGV12JZVsy6rJi+rJi2rJpk69IWQbSZkuwHI32Xi8E/SXMqmrJqsFM1iOuDr/mrP1dUdMfyPiD5dIZq8EMR3hajbFQZ8ZPCPxWdAxIoC/FLU41PNDcA/zaYQzTIU/FTUuKv+RuCf3g2pb/iZqHHgbwz+aTKGTwffj4Rh2mH4yLzsakjq8g+X53w9+JDuZVcvXQjg1Y4+fJWNi3U+wzeDr7KyecLtGL4VfDUVJSZ7OznDt4avkptsrHUM3wl8dRcsdARkDN8Z/D7PuzrTEbBh+E7hQzZY+AnDdw7/+PzWJ8EISBm+F/iQ1Hj1w/Ct4UNyjIA1w/cCH7LGCNgyfC/wIVuMAEkJ/8fPX7HCh0iMANLSERBwJiEe+MfnN9lhBJBOO0rAPxHxwO9zVQD1nP9VgJIQA3x9AQR/uJcEqMwdvp4AotXOmIBPEfOE/4QWQLjUxAi4KGEG8HECiNf5WAFnImYC31pAiIcsXQG9hJnAtxIQ6gnXRIDK1OE/vRoKCLm9YCMAK4EKvpGA0Hs7tgKuiaCEry2AYmPNlYBLEqjhawmg2tV0KeBUxBTgowVQbin7EACZAnyUAOr9fF8CsCJ8wrcTEOhlim8BYyJ8wzcXEPBNVigBXyWEgG8mIPBrxJACVELBf9QWQPAOl0JALyEAfD0BRC/QqQR8L8IdfLwAwuoFagHnEtzCxwkgLh2ZjgD38B9f37EC6Op2YoaPFEBbNBXjtKPgP5aaAigq1mKGryWAqlyQbsXjHz5aAGWtZszwUQKoC2Xnvs4fg+9GgOdazbBPumHh2wsIUCgbM3w7AYGqlMPs79DAfzAWELBEPGb4ZgIC1+fPZVfTBL6+AILDETHD1xNAdDLF+IXKDODjBRAeC4oZPk4A8ZmsKb5GdAVfWwDFsaCY4WsJoDqTda2KYc7wHwqkAMoDcWPlI3OHjxJAfRoxZvhYAR3laUTKoinf8B+K9w4jQFIeBY0YPkRiBGznfA53wvCP98V+ixDQt+1g+O7hQ9YYATnD9wIfkmMEpAzfC3xIihGQMHwv8CG4L+gO3YIYvlv4+A95D62aGL47+BD8h1uhT9bQqonhu4Hf3Rd7vd5jQ58shm8PH7f6uSAgKTTuAoa/H7v6zRq+QZMyhm8FH2LX6G1oUsbwzeDbtTAZBCy/m4oY/v7a1OOmux50iGP4WvBxT72aEjKGj4bvp5seSGD4RPDVgA5xQ08Uhv//nO+3meeJhCU0KWP4n6sdZ3+4miJWl+6GG3vICt/Q+YuEBPpkKRE3tLeTGz/hehKxgFZN0C0o5i1l+JPV3lgLPaBbEDSsgZ4p0LYDOkdA8wL4fv4cSkegegFeoMM73OFKTyd1tfPgwYMHjyjGH2AgB6GQ1D4wAAAAAElFTkSuQmCC","recommend_active":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAFI0lEQVR42u2d21YTSRSGfQjWEh1tDyOKQHA0zkySK3DGE6cQz8laeYnc8xJ5H+4EexBFwQMiIR5m1BmS3OS+a9buVAMzuOjd3VW9u4v9r/W/wPdDp7pqV/9HjrBYLBaLpVDtfMVq58vVVr5cb+XK861cudHKlbvbubKznXsktn99JP7Z618eir/3+NvPnh+4/nr1v/5y9b74ku35L89X7rn+0/Ple+Kz67s9/3RXfNrxHfERfGnXH8CjJbDTHC11m6OlRjNTmm9mSvWtzGx1KzNrJRp6p1Dpa+crtXa+YrfzZdEC53a97Trx8EXTc6bnrcxszyOu7cbIbK0xUuxLEnirU6jU2/mK085XhMHwRcN1EexsDhfrm8NFixr+XKfggT808MXm8I4hiDkK8NlOoWJ3Ch74Qwnf9fuhGbD9fmgmGxf8KvzVM/wd+K43hmacjYszVd3wawCe4e+DLzYuep6uMXw6+OJdzzUdjx2Gj4Mv3g1Oi/XB6arKH1x+5geDL9YHp5z1wamsigB4tRMcfs8XpmwV63yGHw6+eNvzXJQ3XIfhR4IPdt6cn7TCBFBn+JHhizfnJ8H1MBtrDsNXAh8M/wX4DTy5q8nw1cB3/XpgshYkAJvhK4UPtrHwLYavHL54PTABthABuCdZDF89fPFqYML/7VgeIzJ89fDFq3MT/qsheYbL8NXDB89jAmgwfC3wxdq52w1MAF1K+CBD4YO7vgFQj454MhC+WPvxtoMIgPax838ZBN+1fwDEz/zvyRT4q5gAqH9wD1La4QcLgGi1g1Fa4a+evYUMgHCpiVUa4b9EBUC8zg+qNMFHBUD9khVGaYEfKACqN9woSjr8l2eQAVBuL0RVkuG/wARAvbejSkmE/+LMTWwAdBtrKpU0+MgAaHc1dSgp8FewAVBuKetSEuCvnEYEQL2fr1uU8AMHQHGYEpco4K+cvoEPgOokK07FDf85NgDKY0QKxQX/+SlEANRnuFSKAz4uAOIDdGrphP8MGwDl9EISpAs+KgDq0ZHEBKAB/jPrOjIAwrkdk+HjAiAemjLxsePBX8YGQDmxZjJ8VADU44Jxr3jihL98EhsA4aymyfBxARAPyqZ9nX8Q/Kcnf/cPgHpKWRt4zW+4GPjIAGhHxE2Gjw+AcD5f9f5OkuAvncAEQHw5wmT4qACoL0ekZVczDPylE79hA6C7HGEyfGQAtDdTwh+oJB/+Hz8gAqC+FmQyfFwAxHeykniMqAp+oACorgWZDN/GBkB5J8tviiHN8O3j1/wDoL4Qd9D4SNrh4wIgvo1oMnxsAA7lbUTKoSnd8J8cv+Z/UVuWF5BdBTUYPriLCaCR5nu4CYYvnhwb9/9Yh6ztYPjq4YvFY+PzmADqDF8LfLD/B5tkYQ3DVw8fXMUEYDF8LfDFYv847gu6si2I4auFj/+Qt6xqYvjq4IuF/vFagACKfbKqieGrge8s9I8F6x6TPVkMPzp8sdA/Fuzj3TIAS/ZkMfxo8OGvP1zhG5SUMfxI8MHRit5kSRnDDwc/WoWJDCArS8oYfjD4zuOjY2ra9aAhjuEHgi8eHx1T26oHDXEMHw1fT5seNMQxfCL4nqAhTpaUMfz9z3y9ZZ67IUxloaSM4e+udpT94AYRlJTJnqzD/JIVf6HzXkFJGfRkyaqmw7S3Uw/9hqspiD6oaoK2IJO3lGFXM/DGWtyCtiAorIHOFKjtgOYIKC+A7+enYXQEphfgAB3OcOEYEU6y0IcpLBaLxWIh9S+rwJC8e5t+BAAAAABJRU5ErkJggg==","library":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAFe0lEQVR42u2dwW4TSRCGeYic/RJ+CA7ZKwcO8wAcAMlHUF6ArLQwt124b7iwbDiwgHwJQfJL+EZCmEnSdtqTndPMUmZGOFnHru7+q2PiaqmkHCZq6ftmenqqS65bt3To0KFDhw7gMLbsGFsmxpapsWX/299DY0trbFkZW9an9t+LcbY4ThbFuI3zC3HMidHFyL9HlY/ObT46H+ajop+PijQfFUk+KjqrDn3D2LJnbDkgyFfFisOfiWJeDPJR0ctNsbE64CfTuz1t7+4bDP97mGlUmSnSzFzzU2Em5RYH/A2DX2c/gkRsXQf4rpksXmrWAP5sDDJTdGPBT8yEd9evCfzZpyGRht8zEx74NYM/Gz2Ff33wZSQ0y47CZ8bX0wlFgnzh6prvBp+i+no66SIE6G7HHX4bA8Q+X+H7wW9jK+QLt1L4QfDbpajjk9tJFX4w/DZSn8RapfAh8NunYMNFQE/hw+BP4+h00nMRMFD4UPgUAy78jsKHw6+PTqbR4QhIFL4IfIrEe/ej8IPhU6QcAX0J+G8+fKofPv61/uXu/fr2nXusoGsfPt6ud9/vO8P/+93+9H+d53u0Pf1fAfgUfY6AIRp++uIlG8JV8ez5Dhs+XRs639M/dtDwKYYcARZ954fCaGP33T7rzkfN9/qfj0j4FJYjAFo6QssOCggtKcvWfLoGNd+DR9tI+PXRia04AqAvXJc1mLNGL3vhIufbvHsfCX8aSwWgdzsoGG0s2+2g50PCdxcA2GrKCChWQoArfDcBoH0+XsDifX4sAT7wv7AFAD+yogkw8QT4wucJAH/hRhEw84UrLSAEfrAAn/SCuIBL6QVJAaHwgwT45nZEBczJ7UgJQMD/cuwpICSxJibgisSahAAUfC8BoVlNEQELspro+ZDwnQUgUspwAUtSyiICQPCdBKDy+fBUxJK8PToVgYTPFoA8TEEmxyhXv+zghK5BJuOQ8FkC0CdZdJiCAnL5oGReINPRf739CIUfJiDgGBF5QMIJujZ0vt9+34HD9xcAOMPdBR4RcoIOU2gJ2XSYj66l/5G48/0FrO8BOhz+obMAhQ+F7yZA4cPh8wUofBH4PAEKXwz+4fEZV4DCl4DPFKDwpeAf5o4CFD4WvpMANPzYtZphH2J7IvDZAtDwY9dqYlIRf8LhswRI3PkxazXpGlwybg8KHyPAcc2PXav5AJyORsIPF+Dxwo1dq7kJng8JP0yA524ndq0mej4k/ANvAQFbzdi1mjEE+ML3ExC4z49dqyktIAS+uwDAR1bsWk1JAaHw3QSAvnBj12pKCUDA5wsAphdi12pKCEDB5wkA53Zi12qi50PCdxaASKzFrtWUFRAG30kAKqsZu1ZTTkA4/IOMKQCZUo5dqykjAAOfJQCdz49dq4lORSDhcwVUyMOU2LWa2GTcEyj8g+ys4giwyJOs2LWalEJGzffq7R4SPoXlCBiijxFj12rSYQriQAYMv/6cjYcMAdO2HfAz3Ni1mvQk+M33ROLOJ/gUfY6AVA/QReBTpBwBicIXgU+RcAR0FL4IfAreL+g23YIUPhY+/4e8m1ZNCh8Hn4L/w63UJ6tp1aTwMfCrz9nYrfdY0ydL4YfD5+1+5gjoZA5PgcIfL7r7/Rq+UZMyhR8EnyKs0VvTpEzh+8EPa2HSCOhetRQp/PGypQfTXY86xCl8J/i8r15HCT2Fz4Yv002PJCj8a4LfDuoQ1/REUfj/X/Nlm3nOSOhSkzKF/2O3A3vhOorYmvc0rNlHVvyGzpckdKhPVitijXI7qfcXrpCIDWrVRN2CbnJKmV6yzom12IO6BVHDGuqZQm07qHMENS+g38//CeBXVL1AB+h0htvc6clK3e06dOjQoeNGjP8AQS21ByvIFF0AAAAASUVORK5CYII=","library_active":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAGcklEQVR42u2d229UVRTG+SOaUBBGUIql7dTLoM70qcUrvVdQmUnmTzAhE+Ilps9eghLn0UiU+GhEjM99ozAtLYXeLIXpAGKBdmYwThXx4WyzzpxpqyQ9a8/59m6l60u+N5KT/L7Dnr3X2j1ryxaRSCQSiYAqxBKhQiyezMfi6Xw0PpCPxrP5aLy0GI07i9EjavHFI2phtV94W91d5TvPV/yW69v7/+35/W+q+UjZv1b83GHXtyp+9rD6xfWhsp85pG4u+w11g/z0iq+Tm/vITq65r5Rr7svmwn0DuXBfei7cm5wL94Y2NPRiS6KmEEukCrFEphCLqzw5uuJF1xsevspVHC57LtxbdpPrTLapN5Vt6qnZSOBDxZZEuhBLOIVYQj3C8FXWdQ/ZudbYk77W2BNab/j9xZYK+E0DX11rXDYF0b8e4CPFlkSm2FIBvynhu77a0E3OXG3ojtiCn6S3XuAvw3c929DtzO7rTpqGnyLwAv8h+Gp2X8VdKYG/fvDVlbJTJpYdgc+Dr67Ud6mZ+q4k8gdX1nw9+GqmvtOZqe+MIAKQ3Y4+/LKf6swg9vkCvzr46uey+4OccB2BHwg+2Zne2xGqJoC0wA8MX03v7SCnqymsOQIfAp9M/wv4BTyvqinwMfBdT9V1pHQCyAh8KHxyhgs/JPDh8NVUXTs5xAjA7WQJfDx8NVnX7n869tqIAh8PX03uafffDXk9XDj8ex9+oR6MTivnwd+KK/q3f41OqfwHJ7ThL7z3ubo/Mqn9vD8vTKrbx46bgE8e4ASQRcNf+vYnFVS/n/qRDf+3U2cCP6/49Q9o+Gpiz8EsJ4AS+s1HKf/+Cdabj9L8seNI+OSSbwDoqyO07KB0f2TKd82nZQclWo6A8NXEkwcdRgDYH1ydNZizRvv94KKfB4Tv2j8A8G4HLb/dDlpI+OOcANBbTSMBrLHVRAsJXy8A0D4fHoDPPt9UAAj440+8zgwAeMgyEcBahywTAaDgX2YFAD7houV3wkULCZ8VALq8YCSANcoLJgMICl8rAFRtBx6AT23HVAAI+Jd3MwNAFtZMBLBWYc1EACj4lzgBoKuaaPlVNdFCwr+0+zVuALiSMj6AtUvKZgLAwGcGgK3no0sDfvV89POQ8Me4ASCbKVTPxxXjJn2bKVRAQ+mP4Qko/LFdjADQnSxqpqB0593PfDtZ1ExB6VbqUyh87QBQbURqpgTVvW/OsNuI1EwJ3Hs4eRoOf2zXq/wA0D1caqZQPV+3RUjLDufN/28Pl5optBzpPo+WHRNvPsG/yA1AGuhm4F98nBGAwDcHnxeAwDcGf5QbgMA3A58VgMA3B3809AozAIFvBD4vAIFvDP4INwCBbwY+KwBT8G3f1aTDFB2qdJ+3NDShbh79xAj8kZ3cAMDwbd/VLJw8Hfh5C199D4fPC8DAm2/zria9+SjdOPoxFP6FnS/7B4Be823f1aRlB6WloXEofGYA2B9c23c10c9DwucHANzt2L6riRYS/vAOTgDgrabtu5poIeGzAkDv823f1YQHAIQ/vOMlbgC4Q5btu5pmAsDAZwaAPeHavquJDwAHf+gxRgDo8oLtu5poIeHzAgDXdmzf1YQHAISvFQCqsGb7rqaJAFDwM9wAkFVN23c10ULCz2w/4B8AuqRs+66mkQBA8HkBgOv5tu9qop+HhM8NwEE2U2zf1aR6PkqlzDgU/vntB/z/UNsbXgDrZNm+q0nNFJRy73yEhE8ucQLIotuItu9qUjMlqO5++R0avjq/rc3/Yx3e2A54D9f2XU1qplA9X/d5tOwYePMJvjq3rW2AE0BaGuhG4JP9P9jkDawR+Hj45CQngJDANwJfnatt431B15sWJPCx8Pkf8vZGNQl8HHw1WNuW0gigp8Yb1STwMfCdwdpWvdlj3pwsgR8cvhqsbdX7eLcXQMibkyXwg8Gnt7+6gW80pEzgB4JPDjbozRtSJvCrgx9shIkXQMQbUibw9eA7Z7e2Yqbr0YQ4ga8FX53d2oqdqkcT4gQ+G76ZaXo0IU7grxP8imhCnDekTOA/vOabHea5EkJnhIaUCfyV3Q7sB1dHNKTMm5O1mQ9Z9gc6rxYNKaM5Wd6ops1U20lXfcI1FEQNjWqiaUGPckmZqprahTXbomlBNLCGZqbQ2A6aHEHDC+j7+f8D+A7dXqAGOvVwqY1InSx2M0UkEolEIqb+ASbXl1v7E1tdAAAAAElFTkSuQmCC","comic":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAFNElEQVR42u2dP2/bRhiH8yE860voQxTIHqAL4a6FM6ntqDTo1AYIkjAZuyT9HFoKtBCKtlPTLNESxI5D2j7KJzqcyPalSVh2LOm9u99J4uk94Adoo/A8/HM83t175440adKkSZMGbEoXPaWLSOkiVroY/f97onShlS5KpYvqTH+6nvPlOV2WaZuLaznhJLue9DJlml3oNLuYpFk+SrM8TrM8SrO8t+3Q95QuBkoXY4K8KFsOfy75bRmnWT5IVb63PeBn9dket2d3wPAvo+qUicrjRG34qlCzYsgBHxj8KrkKiRhuAnxfzZbfanYA/nzGicr764IfqRnvrN8R+PNXQ+Qb/kDNeOB3DP58BgJ/c/D9SGhuOwKfmY9nM0qEfODKPd8MPqX8eDbrIwRIb8ccfpsxop8v8O3gtxm6vOGWAt8Jfnsr6tmM7cQC3xl+m9hmYK0U+BD47VWwZyJgIPBh8Oscn80GJgLGAh8KnzLmwu8JfDj86vi0To8jIBL4XuBTIuvej8B3hk+JOQJGPuGP/35TPXrxS/XV/QfV3S8Pqi/ufb3R0H/Yv/+g+un5q+r3v/71CZ8y4giY+IJP4DcNfFVIhCf4lAlHgPYB/7uHz7YefptvHz71AZ+iOQLKXTzzP78SXqLhV8enuuQIgN/zfQD64fHP1eu3h3Xot49j/PbnayT8OisFoHs7vs5+Av/uOKtDvzd1FZjANxcA6GpSb8cHnBZ+Gx/HoN4REr6ZAFA/31dXcx0C6L8j4X9gCwC+ZPl6SK5DAAUJnycA/IYbmgAX+M4CbIYXFvVebgJclEW9nFUCUMdBwncSYDu2s6z3YgLHVADqOEj4H04sBbgMrK0Cx42pANRxkPCtBLiOanZdABK+sQDEkHLXb0FI+EYCUOP5XX8II+GzBSA/pnS9G4qEzxKA/pIVpgA7+G4CLD8jhifAHr69AIdvuGEJcINvJ8DxA3o4AtzhHxkLAMxeCEMABr6ZANDUke4LwMHnCwDO2wlJgCt8ngDwpKlQBCDgH52ccwXgZqyFIAAFnykAO12w6wKQ8I9SQwGIuZpBCXCEbyQANVE2GAEA+GwByFnKQQgAwWcJQE8R77wAIHyMAMP5+aELMIHvLsBicUTIAkzhuwmwXJkSqgAb+IfWAhyWBYUowBa+nQDHNVmhCXCBby4AsCAuJAGu8M0EgFYjhiIAAZ8vALgUNAQBKPg8AeB1uF0XgIRvLACxCLrrCzSQ8I0EoFag73d5idLBEAr/MGEKQC7/p4XPXV2k92P8EgqfJQC99wIt/+/qMtVf//gHCp8roERvfOHrKvCZy7MfC/8wOS85ArSPXUdo+X9X4H/z/RMf8CmaI2Dia8sXWvi8o2d+nffJdMIQUJft8LbfDi3/JxH727RdzcGwBu/jnj8HnzLiCIi3dLMj+ERZ9EvWCviUmCMgEvhe4FMijoCewPcCn8LbQbepFiTwsfD5G3k3pZoEPg4+hb9xK9XJako1CXwM/PJ9MjWrPdbUyRL47vB5vZ9bBPQSg6tA4E+Xnf12Bd+oSJnAd4JPcSv01hQpE/h28N1KmDQC+otuRQJ/uurWg6muRxXiBL4RfN5br6GEgcBnw/dTTY8kCPwNwW8bVYhraqII/M/v+X6Lec5J6FORMoF/1duBPXANRQxvuxp27CVr/QWdb0joUZ2sVsQOje3E1m+4nkTsUakmqhYU8pAyPWSNB9bW3ahaEBWsoZopVLaDKkdQ8QLaP78D8EuavUAf0OkbbnOmR1t1tkuTJk2atCDaf0dYuyP2t/6wAAAAAElFTkSuQmCC","comic_active":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAGD0lEQVR42u2d224bVRSG+xCRmpbGtNCUNIlTwKXYvkrKqc3JMS00tuQLnqCShbhBeQk/AxetxCWiUqVcIJpgStKkR9I0jkmbhoMPFLkXhUaz0RqPk0AJs8b+t+09WUv6pdw5+r7xeM8+zNq3T0pKSkpKClilSDJQiiRSxUgiUwwnpovhRK4YTlQK4YRVCE+qwtuT6redOXVB/bojv7xVy8d2fj75z2yc/EhthKp5XMub5+2s1/LGefXIzrlqXj+nHm7lQ7VGObGdnygDcYqVH4hX8gPxXD4Yn84H45nV4ERqNTgRaGvo5WiyoxRJpkuRZLYUSagiJbydgp22h6/ytQSrWQ1OVNNvJ5vrn0jn+mMd7QQ+UI4mM6VI0ipFksrH8FXOToxirfTFMit9sUCr4U+VozXwewa+WunbComYagX4UDmazJajNfB7Er6dB73jlOyD3vFQs+Cn6KoX+Fvw7Sz3jlvLx8dTuuGnCbzAfwG+Wj5ey1ha4LcOvrpfTVrHbUfg8+Cr+z1jaqlnLIX8wZV7vjf4aqln1FrqGQ0hBMhoxzv8al4bzSLG+QK/Pvjqx2qmGnnCtQR+Q/Ap1r1jI4F6BGQEfsPw1b1jI5RMPRNrlsCHwKfQt4A/gefMagp8DHw7d7tH0l4EZAU+FD4ly4UfEPhw+Opu9zAlwBBgr2QJfDx8dad72P3p2FlGFPh4+OrO0WH30ZCzhqsNfuGTz9XTL6+q52sbSm1uqlaX9XxT/ZV/rJ5cvqIeJj/TCZ8yzRGQ0wWfwLd7Pbl0RRd8dfvo2RxHQEUH/Gezi8qUevrtvA74lIqrAB1bR0y48v/rmwCGr26/etZiCMDf87VcpZevqkcnLtihv3XU2uSnSPh23AWARzu6rn4Cv9Z1xg79raN+v/Q1FP4tjgD0UNMe7ei4Oh34teioP/PrUPjeBIDG+bqGms0QQENUJPxbr5xhCgA+ZOmqZgigQsK/yRIAfsI1XQASPksAenpht9HLvwHult1GOW4CUJ+DhO9JAGpu5/9GL17geBWA+hwk/JtHmAKQE2tu4LjxKgD1OUj4ixwB6FlN0wUg4S8e+YArADelbPotCAmfKQA7n2/6jzAS/gJXAHIxxfRhKBL+wmGGAPRKlukCkPA9C0AsIxovAAh/4fD7fAGoNVw/CEDBv8EVgFxAN10AEv6NlxkC0LsXfCEABJ8nALx1xHgBQPjzXAHIfTt+EICCzxKA3jRlugAk/PnAe0wBwB1rvhAAgs8TAN4uaLwAIPw5rgDkXk3TBSDhswSgN8r6RgAA/lwXVwBwl7IvBIDg8wSAt4gbLwAI/4eud90FoPfnmy4ACZ8pAHs4wnwBOPh8AcCTKX4QgIJ//RBHAPhYkOkCkPBZAtBnsowXAIR//dA7XAG4A3H+EICBzxSAPY1ovgAc/O9fYghAHwU1XQASPk8A+Byu8QKA8D0JQB2CpkMOpgqg/x0JP8sVgDyBToegTRXwbHUdCj978LS7APTxfzqBrqOacUiv8MVXUPg8AeB3L9Dxfx3VjGOqS/GLUPhcARb6xRd06Nm0sq9+MPzvDp52P6jtNC+Av3WEjv+bUn98M6cDPqXCEZDT9coXE74Jmq78ag4Mub+sw2nboe19O3T8n06g0yFoXUNUr0NNGu0QeB33/B3w1eyBoWmOgEybvuwIvlEW/ZDlAp/i/sImp2GNwMfDp6Q4AgICXwt8Nds5xHuDrtMtSOBj4fNf5O20ahL4OPhqpnMo7UFArMNp1STwMfCtmc5Bb73HnD5ZAr9x+Gqmc9Dby7sdAQGnT5bAbww+Xf31NXyjJmUCvyH4lMYavTlNygR+ffAba2HiCAg5TcoEvjf41rX9g5juetQhTuB7gq+u7R/EdtWjDnECnw1fTzc96hAn8FsEv1bUIc5pUibwX7zn623muS1hNERNygT+9mgH9oPrpahJmdMnay8/ZDW/ofPOoiZl1CfLadW0l+Z2MnU/4WoS0UGtmqhbkJ+nlGlW0/PEWrOLugVRwxrqmUJtO6hzBDUvoPfnGwDfot0LtIBOa7i0jEgrWezFFCkpKSkpKWb9DTwbRHbFpDcAAAAAAElFTkSuQmCC","account":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAFuklEQVR42u2dz24cRRDG8xA+70vsQ6A8APFpTvgCOThaFHMIDuEGtgXSJCBhkMAoCCKBhHMk3hwCgkVyEucQO5d1guR/mbHdu54dM6cZqMmMst6s19UzXd093mrpkyyvZEu/r7u6u6q1deECDx48ePDgoXCIIKqJIHJEELkiiJr//9wWQRSIIIpFECWHwb8ndTRaB6PUzXV8QvsYdU7Kf6XY7xwHfue47XfCpt8JXb8TOn4nrNkOfUIEUUMEUQsgnybL4fcpHKaW3wkbvggn7AHfS2e7m8/ucwz/lUSq2BOh6wnDq0L0olkM+HMGP/FeC4yYNQG+LnqjQ80YwO9XyxNhXRd8R/Rws35M4PevBocafkP0cODHDH6/GgzfHHwaE7Kww/CRennYAzkqN1yO+XLwQfHLw15dhQF82pGHn6ul4pzP8IvBzzVb5oYbM/xS8PNQVCuS23EZfmn4udwiibWY4SuBn6+CCRkDGgxfGfxUe4e9howBLYavFD6ohYVfY/jK4Sd7B6lqGAMchk8CH+QUPv3YAP/vtWfJl9/9kly5tpBcemcmuTj5Xir4GX4Hn7Ueb9gKH+RiDGjaBn/lj4fJlQ8XkrfefhclMOPe76u2wQc1MQa0bYI/d+t7NPhBfXprySb4oDbGgMAG+P/sHkjN+lGr4cX2vg3wQQHGACuejqiAn2v62oIN8JO9gyDGGFDpsHNqOLq5ZBp+qjMNsGHDVQ0/170Hq0bhyxtg4KipMvTIhiJq+HIGGDrnU8HP9dejDWPwd9EGGLrhwkWK2oAvvv3ZGHycAQbTC3BkpDZgMAzphF/aAOrcDqQUqA2A/2EKfikDdCTWIK9DbQD8D1Pwd/cLGqArq6nLAFPwCxmgM6WsJwRdNQZf2gDd+Xw9m/C8MfhSBpgopug6hpqCjzbAVCULiinUBvz5cN0YfJQBpsuIlGEIE34o4ZczQFMNFypZVAb89mDVKPziBmguoEMlSzX8T24uGYdfzABDrxdUhqKzQo8u+DvSBhh8OgJlxGkFJgD8zS3fCvhyBljybgcqWVUPOzvSBlj2aAoqWTKrAWa9DRvuIHycARa/WINiClykpt94mHU1hQ6fmT7nj4K/s3+ENWCsngtqg480gOFTwd/xJQ1g+GrhSxnA8NXDRxvA8GngowwwAf/JsxfJNz/cTd6//nkyOfVBcnHyMkEl7HL6txvXP0u+vr2crK0/1w5fjQEK4QP4j+cXyVPQp+nG/GKytr6pDX55AxTCv3P3PslML1Ij/ml5RQv8cgYohA/hxjT4QS3eXiaHv13YAMUz3zb4udKVQAi/mAGKY74NYWdUOHr8dJMMvrwBik87Jjdc9MY8t0gGX84AgqOm7fBzDVsFKuDjDSC4ZNm48Y7ckAng4wwguuHCJasqBsBljQK+tAEq0wtwC62KAZNTMyTwpQxQndux+fQz7DREAX/bQxpAkVirtgFq4KMMoMpqVikEXZqaIYGPNSCmSClXbROmgL/tHcUYAwKKfH7VjqEE8EEBxoA2RTGlShexR0/bFPCTLa/bRhiQtu0gqWTdqEAq4qO5r6jgg5oYA1yqMuKTjefWJ+PS2U8DH+RiDHAoa7h3lpvWGvDjryuU8EEOxoAaF9BJ4INw36CbdQti+Grh47/IO2vVxPDVwQfhv7gV+mRlrZoYvhr48ZbXles9lvXJYvjl4eNOP0MMqHkSq4Dhd0fN/mIN36BJGcMvBR9UrtFb1qSM4ReDX66FSWZA/bRQxPC7Z4UeNd31oEMcw5eCj7v1SprQYPho+DTd9MAEhm8Ifj6gQ1zWE4XhvxnzaZt59plQhyZlDP/1aUfZhitpxOyw1TBmlyz9DZ0HTKhBn6zciDHK7biFb7hERkxAqyboFnSeU8qwyUon1nQP6BYEDWugZwq07YDOEdC8AL4/vwLwY3i9AAV0qOFmM92xarbz4MGDB49zMf4D+sz9IDh1dwIAAAAASUVORK5CYII=","account_active":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAGj0lEQVR42u2d729TZRTH+SOWMBAqKOBgdP4YaNvEZGOgjP0WxLWxJsZFCfFVYyQhWdToK39EVmNCwgtU3gj4QqKJ+GL+iAPKfgIdMMq6Mn5ssLWd0IBG7D3m3N5ukwV6bnvPfZ6y55t8E96RfL63z32ec57ds2CBkpKSkpKShUq4fY6E2+uPu73BuMvbGXd5o3GXNzXp8mqTrlaYfK4VJmb72VfgxixfX5/1dt3j6/7vsXUvw1hlxteyfmab7qtZP70NrujemvFTW+HytF+CUfSTM76ErmhBa7GKllSsoiUac7Z0xpwtwRFns3/E2eyQGnrS4ytJuH2BhNsXSri9EEe7ZjypW3r4EMvamfGIsznjtbpD0bXNgejaphKZwDuSHl8w4fZpCbcPHmL4ENXdhNaGy5uCw+VNDtHw25OeLPh5Ax+Gy6eNQbSLAF+Z9PhCSU8W/LyEr/vimkZ06OKaxkq74PvxqVfwp+Hrjqxp1CKrG/3c8AMIXsGfAx8iq7NuCCj44uDDhYwDHMuOgk+DDxfKGmCorMFv5QtXrfnm4MNQWb02VFZfaUUAardjHn7GT9SHrNjnK/j5wYfzGbcXcsLVFPyC4KO1c6vqHPkEEFTwC4YP51bVoYP5FNY0Bd8S+Gj8FdALeEZVU8G3Br7usyvrAmYCCCn4lsJHh6jwHQq+5fDh7MotaAchAL2TpeBbDx8GV27JfTo22ohSwh9/dRfc3Pcd/N07CP/GpwDSad347796BuHPfYdhzPeurPBhcMWW3Lsho4crFfyJtz/SoVOFYVzf+aFs8NGdlACiMsFPHf4Z8tWtQ0dlgg/hFbVRSgApGeBfff41U0/9/X8NYYh5fDLAR6dyBiDL1REr4Gd1pycsA3wIP16rEQIo7mXnfrp58Kho+LpzByDBC5dL13Z8IBT+GUoAoreaVi49c5ai7rBQ+OYCELTP59bl1neEwT/z2GZiAIJOuHjI4lZi7yFh8E+TAhBYXuBcfmYvQ6LgkwIQWdvRywvMwv9DFHxTAYgorOm1HW6l08Lgn15ODEBUVdO2AATBP0UJQGRJ2a4lSBT8U8tfpAYgpp6PVUxu3e4OC4NPDEBcMwXr+dyK7z0oDP4ANQBRnSxspnDr0vaAMPgDywgBiG4jci5D+vIjEL7pAET0cLGTxaUrb74vFP7AshfoAYhsoGMny2pNffuTcPj91ABkuL2AnSwrlx4Z4Pc/SghAlqsj2Ea8Y0EICD+yvlUK+LQAJLu3g52sYl92svD7qAHIdmkKO1lYxTTz1Mvwwr0XPikAmW+sYTMF6/kYxr0XsxA6HrJE7/MfBL/PsYkYwPy6LmgbfFoACj4b/F5qAAo+D3xSAAo+H/zepdQAFHwW+LQABMAfrdsJ8T0H4PbxAbg7keTpjKXTcHciAamufrjx2dcQ2dRmO/yepRtzB2AnfASf+vF3EKWpI79CZGObbfCJAdgDf+K9L+3pARN+GVd3d9gCnx4AM/xExwGQTeOffsUOv3sJJQA7nnxJdWV3Byt8UgDca74Uy84DlqPzNW1s8LuX1FAD4NntiHzhUpU88gsbfGIAfFvNYtG5mjdY4J98hBAA1yEL9/nForFP9rPApwXAdMLFQ1ax6NYf/SzwTQVgdXlBP+EWif65kWCBH6IGwFHbkXr3c4+0dJoFfmjxhtwBcBXWijEAq+HTAmCqahbbEsQBnxqAxlFSLq6XcB8L/BOLN+T+Q21jeIHl9fzJPd8UTQDXPt7PAR+dogQQ5WimxGp3FE0AZ6te54APJxZV5/5YhzG2g6WTdfOH36SHn/i+kws+HF9U3UkJIMjVRhzZ/JbUuyHc/eDTzwQfnfuDTcbAGrYe7nj7F9IGMLrrc074aD8lAIdqoLPAh+Ol1bQv6BrTghR8a+HTP+RtjGpS8K2DD8dKqwMmAmgqMUY1KfjWwNeOlVaZmz1mzMlS8AuHD8dKq8x9vNsIwGHMyVLwC4OPT39+A99wSJmCXxB8dGGD3owhZQp+fvALG2FiBFBpDClT8M3B17oWVlkzXQ8nxCn4puBD18Iqa6fq4YQ4BZ8Mn2eaHk6IU/AFwc8KJ8QZQ8oU/LlrPu8wz5kQ6itxSJmCP7PbseyFa0Y4pMyYkzWfD1n2D3SeLRxShnOyjFFN86m2E8z7hMsURAmOasJpQQ9zSRmrmqYLa3YLpwXhwBqcmYJjO3ByBA4vwO/nFwF8DW8vYAMde7jYRsROFrmZoqSkpKSkRNR/qnN5RAGzgW8AAAAASUVORK5CYII=","settings":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAGIklEQVR42u2dTW8bVRSG+yOy9p/wj4Bd2cBuYAeCbipDuqqlRlQCoSzaIWoWtAiJSijpglAk0iBcCmThEvEhVMECjErVOO448dgZO3g1A6/roY7Jx7kf587YPld6JcuJneh5Z879OnfOmTPSpEmTJk2axRZG/UIY9b0w6vth1K/8+7oWRv0ojPpxGPWTVvT3Ye2frL2T1El1cEi7FLUPq/lUcbN9EDXbB7Vmu1dptnt+s93zmu1eIe/Q58KoXwqjfhWQj1PO4Y+od5SqzXav1Ax7c/kB3x1c7X56dU8x/KcKB4qDsOcHYcZ3Rdjtlyngpwx+EjwTjChnAb4Ydk8ONTMAf1TVIOwVXcH3wi7tqp8R+KN3g8cNvxR2aeBnDP6oSgI/O/g8JgzDjsAn6kmrC3k2O1yJ+WrwofhJq1u0YYCMdtThp6raGOcLfD34qcomM9xY4BvBT0NRQWdtxxf4xvBT+ToLa7HAtwI/vQvmVAwoCXxr8AdqtLolFQOqAt8qfKhKhV8Q+NbhJ429gQoUAzyBzwIf8rRHPwLfGD7kUwyoCHwW+FCFYkBN4LPAh2oUA6K8wa8HnWTj3laydONWcmHhavLKuXLygnc+ef6lNwbCa7w3v3A1ef/GarJx7/tkO2jnDT4UUQzITerIxjdbSfnd5QHk5158XUn4DD4LM3ICP2nsRTHFgMzh3/5yM3ntzcvK0I/Tq6XLydrGZtbwBzrVgCzh//Trn4MQYwv8uBCifnxQywy+ugEO4a9+flcr1OiEppXblUzgqxngEP7Sh7fYwY8LnbVr+DtkAxzCX1y+6Rx+qsVrN53Cpxkw5Vf+uPzrq87gGxtgO+ZnDT/VymcVJ/CNDLA92nHR4ap0zD88+IMd/s6upgG2x/mcQ03tIeqlK+zwtQzgmGTlDX6qtTvfscJXNoBjecF0hruweD1Zu7OZ/Pzbw+RhvTUQXuM9/Mx0xswJX8kArrUdE/AA/ajRPlH4HRMj1r++zwafbADXqiYWx3SgfLS6fir4ceEzOn/r4jvLbPBJBnAuKeuMfHTgm5iA//FRI2SBb2aA4WYK1vN1wo4u/FQ64eiLu/dZ4OsbYGEnC5spqiAoMZ/SJ+jMjjng6xlgaRtRdexv4+rXvQswJ+CAX1c2wOIeLrYM1cbkm9YMwHep/O2Xz5VZ4KsZYHkDHfu2rsOPbhg6651ngU83gCF7QXUEhAmWLQPwXaojIQ74NAOYUkcmzwD78Ou7+1QD7OftTF4Isg+faABP0tTkdcL24debigbYzFibn7hhqH34SgbYThfEJvjkTMRWWOCTDeDI1USG2iQtRXDAJxnAlSiLXM1JWYz7a6fFAt+OAQZZypOxHH2NDb65AYYp4jphyPWGzH/hhwG+mQGW8vOx7ZffLcm3WeFvaxtg8XAEspTzuin/6fq3rPD1DGA4mTKfw7SUty5dYYevbgDTsSCkiOctMWvrl9/Z4asZwHwmCynieTHgk7WvnMCnG+DoQJzO7Nh6cu4HK87g0wxwfBoRKeJZwX9v6WOn8JUNcHUUFJvg037lKxvg+hwuUsRdHVFyGfMPKSAakNUhaKSIYymYc6jparRzFHySAXk4gY4sZdMZ8/gM18Uk6zT4VAPivBz/R6IscjV1D2pjYY17bUcF/nawH1MMiPL27AXkagIkOmuEKGwZnh15VAFe4z38DJsp+F3OJWVN+FBEMaA2IQ++YEsdYYKfPA46NYIBg7IdAt8+fKhCMcAX+CzwIZ9igCfwWeBDHsWAgsBngQ/RnqA7rBYk8O3Cpz/Ie1iqSeDbgw/RH9yKOlnDUk0C3w78+HHQUas9NqyTJfDN4dNGP0cYUAgU7gKB3znp6tcr+IYiZQLfCD5kVuhtWKRM4OvBNythMjSgeFwoEvid00KPnep6qBAn8JXg02a9iiaUBD4ZPk81PZgg8DOCnzZUiBvWRBH4/4/5vMU8R0wookiZwH822rHW4SoaUT7qbpixSZb7gs5jJhRQJys1YobWdnztGS6TEXMo1YRqQdO8pIxOVnlhzXVDtSAUrEHNFJTtQOUIFC/A8/MnAH6M7AVsoGMPd3ile7m62qVJkyZN2lS0fwCDCcM3FdTbtgAAAABJRU5ErkJggg==","settings_active":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAHEUlEQVR42u2d/W9TZRTH+SOWMBDqUIaD0fkylHY/bfgCjG3dAIU2mT8uGLOINTHhh6mBKDHGGKtRCVETExMzRRNj1GCWiGyjwjZextiAdWXgxtjaCnQbgvEec25v2QBjz733Oc+93Z6TfJNlwEI+37unz3POee5ZsECFChUqVKgQGEl/yJP0BxsT/mAk4Qu2JXzBWMIXTE/4gtqEbztMrN0O47P1xDa4Mktjj2f1nK7La+7U6JpnYbQ8o5GsHtuq64+sHt0Kl3RtyeiRLXDxtjbDMOrhGV1AlTWgtHhZQzpe1hCLexva4t6GyJC3vnHIW+9xNfRURagg6Q+Fk/5QNOkPQgLlm9GELtfDh3hW3oyGvPUZrdYVja2uD8dWBwrcBN6TqghFkv6QlvSHYA7Dh5iuAEobLA1EBksDHqfht6QqsuDnDXwYLL0tNKLFCfDlqYpQNFWRBT8v4es6v6oOFT2/qq5cFvxGfOoV/NvwdZ1bVaedW1nXyA0/jOAV/Hvgw7mVWdWGFXzn4MPZjMIcy46CT4MPZ0tqYaCktlHkB65a883Bh4GSGm2gpKZchAFqt2MefkYP1URF7PMVfGvwoT+jFjsnXE3BtwUfpZ1ZscljxYCIgm8bPpxZsQkVsZJY0xR8IfBR+FtAT+AZWU0FXwx8XX3Fm8JmDIgq+ELho6JU+B4FXzh86CuuRnkIBuiVLAVfPHw4XVyd+3RslBEVfPHw4fTy6ty7IaOGq+CLh49qoxgQU/BZ4EPv8o0xigFpt8G/uDYI4y/thWuffQvT7T3w9/Ao/DM5DaBpuvDrW8OjMN3eDVc/PQBjzW9BfM02t8FHpXMa4KbWkfGde2Hql84MaLOhaTB5sAMuN7/pFvjQ++BGjWCA8/ATu96Dm/1DICr+6o/B2KvvOg1fV24DHIR/eevLcKO9B7hi6nA3DAeaHYN/imKAU/BTuz+2ttRYWJquvP6hI/DNGSAR/rXPvwPZkdp/QDr8Uw9sIBogEX76q5/Aqfjzyx+kwj9JMmCOP/l3R3L/N9LgkwyQuua7JMZe+0AKfFMGcO92pHzgmvhgjte8yA7/5DKiAdz7fM6tptWY/K2LHf4JigEyDllujZFX3mGFf2LZeqoBfOkFuyfcydaDMNG0B0Z8z8NwUbUu/Bq/h39mJ26cibHCJxrAm9uxA16HvnTD/wr/jh0jLr2wmw3+caoBXFlNPbFm5dDU8lFO8HcL/42VuP5zOxv840UEAzhTylZ2Plbg2zJB06Dfu5kFvmkDRBZTMJ9vZdmxCj8rK8vRxR27WeAfL3qGboDoShYWU0zvSghrPuUzwWxM7PuaBX4P1QCOMuK0yb2/iKff6m9B+lAXC/ye+wkGcNVwsYxo6ils2iPMAPxZZuJmfIQFPs0ApgK6XsOVvPxYXYbw/8oBv5tqAEf3gtkdkH7IEmQA/iyzOyEO+CQDuFpH8s4ABvjdnqeJBjD07eTXEjTFAp9mAFPT1K08+xDmgN9FNYCjYw2bpvJlG3r90DEW+CQDuNoFsWMtXw5i4/taWeB3LaUawNCrie2C+ZKKuND0Bgt8mgFMjbLYq5kvybje0gAL/GNLn8ptAGeXMvZquj0dffXHw2zwiQbwtYhjo6zbCzLx7PLDAJ9uAGN/PjbKurUkOd03yAr/6BKKAcyXI7BL2a0xvPNtVvgkA2TcTMEuZbfF9V+PscM/uuRJqgG814KwRdxtjVln1+9gh080QM6dLGwRd0tc2vW+FPi/30cwQOaFOGwRdzrGP2mVBp9mgOTbiNgi7lQkvvheKnxTBsi8Coot4nP9yUdFqQY4cQ8XW8RlXVGSuebPhh9dvC63AU5egsYWcexS5txqytrt/Bd8mgEuuIGOXcrYKCsq8IQr45CVCz7VAM0t1/+xURZ7Na1e1MbEGnduxwz8I4vX5b6obQwvcNW7F7BXE9sFsWMNm6awZHjnqwqm9O9hJQuLKZjP50wpW4SPSlMMiOXJiy/YWkeY4MORRVW5X9ZhjO1Q8MXDh85FVW0UAyIKPgt8VO4XNhkDaxR88fBRjRQDPAo+C3zoLKyivUHXmBak4IuFT3+RtzGqScEXBx86CqvCJgwIFBijmhR8MfC1jsJKc7PHjDlZCr59+NBRWGnu5d2GAR5jTpaCbw8+Pv3WBr7hkDIF3xZ8lL1Bb8aQMgXfGnx7I0wMA8qNIWUKvjn4WvvCSjHT9XBCnIJvCj60L6wUO1UPJ8Qp+GT4PNP0cEKcgu8Q/GzghDhjSJmCf++azzvMc8aEmnIcUqbgz+x2hH3gmgkcUmbMyZrPhyz5A51nBw4pwzlZxqim+ZTbiVg+4TIZUYCjmnBa0FxOKWNW03RiTXbgtCAcWIMzU3BsB06OwOEF+P78PICvYfcCFtCxhotlRKxkkYspKlSoUKFCBTH+BYivhlkgAd7OAAAAAElFTkSuQmCC"};
  var PLUS_CAT = {"source":"com.liar.han1meplus.apk","genres":[["全部",""],["里番","裏番"],["泡面番","泡麵番"],["Motion Anime","Motion Anime"],["3D动画","3DCG"],["2.5D","2.5D"],["2D动画","2D動畫"],["AI生成","AI生成"],["MMD","MMD"],["Cosplay","Cosplay"]],"sorts":[["默认",""],["最新上市","最新上市"],["最新上传","最新上傳"],["本日排行","本日排行"],["本周排行","本週排行"],["本月排行","本月排行"],["观看次数","觀看次數"],["点赞比例","讚好比例"],["他们在看","他們在看"],["时长最长","時長最長"]],"durations":[["全部",""],["1分钟以上","1 分鐘 +"],["5分钟以上","5 分鐘 +"],["10分钟以上","10 分鐘 +"],["20分钟以上","20 分鐘 +"],["30分钟以上","30 分鐘 +"],["60分钟以上","60 分鐘 +"],["0~10分钟","0 - 10 分鐘"],["0~20分钟","0 - 20 分鐘"]],"dates":[["全部",""],["过去24小时","過去 24 小時"],["过去2天","過去 2 天"],["过去1周","過去 1 週"],["过去1个月","過去 1 個月"],["过去3个月","過去 3 個月"],["过去1年","過去 1 年"]],"tagGroups":[{"id":"video_attributes","name":"视频属性","tags":[["无码","無碼"],["AI解码","AI解碼"],["中文字幕","中文字幕"],["中文配音","中文配音"],["同人作品","同人作品"],["断面图","斷面圖"],["ASMR","ASMR"],["1080P","1080p"],["60FPS","60FPS"]]},{"id":"character_relationships","name":"人物关系","tags":[["近亲","近親"],["姐","姐"],["妹","妹"],["母","母"],["女儿","女兒"],["师生","師生"],["情侣","情侶"],["青梅竹马","青梅竹馬"],["同事","同事"]]},{"id":"characteristics","name":"角色特征","tags":[["JK","JK"],["处女","處女"],["御姐","御姐"],["熟女","熟女"],["人妻","人妻"],["女教师","女教師"],["男教师","男教師"],["女医生","女醫生"],["女病人","女病人"],["护士","護士"],["OL","OL"],["女警","女警"],["大小姐","大小姐"],["偶像","偶像"],["女仆","女僕"],["巫女","巫女"],["魔女","魔女"],["修女","修女"],["风俗娘","風俗娘"],["公主","公主"],["女忍者","女忍者"],["女战士","女戰士"],["女骑士","女騎士"],["魔法少女","魔法少女"],["异种族","異種族"],["天使","天使"],["妖精","妖精"],["魔物娘","魔物娘"],["魅魔","魅魔"],["吸血鬼","吸血鬼"],["女鬼","女鬼"],["兽娘","獸娘"],["Furry","福瑞"],["乳牛","乳牛"],["机械娘","機械娘"],["碧池","碧池"],["痴女","痴女"],["雌小鬼","雌小鬼"],["不良少女","不良少女"],["傲娇","傲嬌"],["病娇","病嬌"],["无口","無口"],["无表情","無表情"],["眼神死","眼神死"],["正太","正太"],["伪娘","偽娘"],["扶他","扶他"]]},{"id":"appearance_and_figure","name":"外貌体型","tags":[["短发","短髮"],["马尾","馬尾"],["双马尾","雙馬尾"],["丸子头","丸子頭"],["巨乳","巨乳"],["乳环","乳環"],["舌环","舌環"],["贫乳","貧乳"],["黑皮肤","黑皮膚"],["晒痕","曬痕"],["眼镜娘","眼鏡娘"],["兽耳","獸耳"],["尖耳朵","尖耳朵"],["异色瞳","異色瞳"],["美人痣","美人痣"],["肌肉女","肌肉女"],["白虎","白虎"],["阴毛","陰毛"],["腋毛","腋毛"],["大屌","大屌"],["穿衣","著衣"],["水手服","水手服"],["体操服","體操服"],["泳装","泳裝"],["比基尼","比基尼"],["死库水","死庫水"],["和服","和服"],["兔女郎","兔女郎"],["围裙","圍裙"],["啦啦队","啦啦隊"],["丝袜","絲襪"],["吊袜带","吊襪帶"],["热裤","熱褲"],["迷你裙","迷你裙"],["性感内衣","性感內衣"],["紧身衣","緊身衣"],["丁字裤","丁字褲"],["高跟鞋","高跟鞋"],["睡衣","睡衣"],["婚纱","婚紗"],["旗袍","旗袍"],["古装","古裝"],["哥特萝莉塔","哥德"],["口罩","口罩"],["刺青","刺青"],["淫纹","淫紋"],["身体写字","身體寫字"]]},{"id":"story_location","name":"剧情场所","tags":[["校园","校園"],["教室","教室"],["图书馆","圖書館"],["保健室","保健室"],["游泳池","游泳池"],["爱情宾馆","愛情賓館"],["医院","醫院"],["办公室","辦公室"],["浴室","浴室"],["窗边","窗邊"],["公共厕所","公共廁所"],["公共场合","公眾場合"],["户外野战","戶外野戰"],["电车","電車"],["车震","車震"],["游艇","遊艇"],["露营帐篷","露營帳篷"],["电影院","電影院"],["健身房","健身房"],["沙滩","沙灘"],["温泉","溫泉"],["夜店","夜店"],["监狱","監獄"],["教堂","教堂"]]},{"id":"story_plot","name":"剧情题材","tags":[["纯爱","純愛"],["恋爱喜剧","戀愛喜劇"],["后宫","後宮"],["十指紧扣","十指緊扣"],["开大车","開大車"],["NTR","NTR"],["精神控制","精神控制"],["药物","藥物"],["痴汉","痴漢"],["阿嘿颜","阿嘿顏"],["精神崩溃","精神崩潰"],["猎奇","獵奇"],["BDSM","BDSM"],["捆绑","綑綁"],["眼罩","眼罩"],["项圈","項圈"],["调教","調教"],["异物插入","異物插入"],["寻欢洞","尋歡洞"],["肉便器","肉便器"],["性奴隶","性奴隸"],["胃凸","胃凸"],["强制","強制"],["轮奸","輪姦"],["凌辱","凌辱"],["性暴力","性暴力"],["逆强制","逆強制"],["女王大人","女王樣"],["榨精","榨精"],["母女丼","母女丼"],["姐妹丼","姐妹丼"],["出轨","出軌"],["醉酒","醉酒"],["摄影","攝影"],["睡眠奸","睡眠姦"],["机械奸","機械姦"],["虫奸","蟲姦"],["性转换","性轉換"],["百合","百合"],["耽美","耽美"],["时间停止","時間停止"],["异世界","異世界"],["怪兽","怪獸"],["哥布林","哥布林"],["世界末日","世界末日"]]},{"id":"sex_positions","name":"玩法姿势","tags":[["手交","手交"],["指交","指交"],["乳交","乳交"],["乳头交","乳頭交"],["肛交","肛交"],["双洞齐下","雙洞齊下"],["足交","腳交"],["素股","素股"],["拳交","拳交"],["3P","3P"],["群交","群交"],["口交","口交"],["跪舔","跪舔"],["深喉","深喉嚨"],["口爆","口爆"],["吞精","吞精"],["舔蛋蛋","舔蛋蛋"],["舔穴","舔穴"],["69","69"],["自慰","自慰"],["腋交","腋交"],["舔腋下","舔腋下"],["发交","髮交"],["舔耳朵","舔耳朵"],["舔脚","舔腳"],["内射","內射"],["外射","外射"],["顏射","顏射"],["潮吹","潮吹"],["怀孕","懷孕"],["喷奶","噴奶"],["放尿","放尿"],["排便","排便"],["骑乘位","騎乘位"],["背后位","背後位"],["颜面骑乘","顏面騎乘"],["火车便当","火車便當"],["一字马","一字馬"],["性玩具","性玩具"],["飞机杯","飛機杯"],["跳蛋","跳蛋"],["毒龙钻","毒龍鑽"],["触手","觸手"],["兽交","獸交"],["颈手枷","頸手枷"],["扯头发","扯頭髮"],["掐脖子","掐脖子"],["打屁股","打屁股"],["肉棒打脸","肉棒打臉"],["阴道外翻","陰道外翻"],["男乳首责","男乳首責"],["接吻","接吻"],["舌吻","舌吻"],["POV","POV"]]}]};

  var KEY_MIRROR = 'hanime_plus_mirror_v1';
  var KEY_QUAL = 'hanime_plus_quality_v1';
  var KEY_LOCAL_FAV = 'hanime_plus_fav_v1';
  var KEY_LOCAL_LATER = 'hanime_plus_later_v1';
  var KEY_LOCAL_HIS = 'hanime_plus_history_v1';
  var KEY_LOCAL_SEA = 'hanime_plus_search_v1';

  var preferred = 'https://www.hanime169.net';
  var MIRRORS = [
    { label: '默认 · 169', host: '' },
    { label: 'hanime169.net', host: preferred },
    { label: 'hanime1.me', host: 'https://hanime1.me' },
    { label: 'hanime1.com', host: 'https://hanime1.com' },
    { label: 'hanimeone.me', host: 'https://hanimeone.me' }
  ];
  function landing(host){return host === preferred ? '/enter' : '/';}
  var QUALITIES = [
    { label: '自动最高画质', val: 'auto' },
    { label: '优先 1080P', val: '1080' },
    { label: '优先 720P', val: '720' },
    { label: '优先 480P', val: '480' }
  ];
  var HOT_TAGS = ['無碼', 'AI解碼', '中文字幕', '1080p', '60FPS', '純愛', 'NTR', '巨乳', 'JK', '3DCG', '泡麵番', '後宮'];

  HanimePages.build = PLUS_VER;
  HanimeCore.build = PLUS_VER;
  HanimeProvider.build = PLUS_VER;
  HanimePages.localCorePath = PLUS_CORE;

  /* 1. Materialize crisp 96x96 local PNG icons (replaces all legacy remote GitHub SVGs!) */
  var _iconCache = {};
  function localIcon(name){
    name = String(name || 'recommend');
    if(_iconCache[name]) return _iconCache[name];
    var b64 = PLUS_ICON_B64[name] || PLUS_ICON_B64.recommend;
    var hikerPath = PLUS_DIR + '/icons/' + name + '.png';
    try{
      if(typeof getPath === 'function' && typeof java !== 'undefined' && typeof android !== 'undefined'){
        var realPath = String(getPath(hikerPath) || '').replace(/^file:\/\//i, '');
        if(realPath){
          var f = new java.io.File(realPath);
          if(!f.exists() || Number(f.length()) < 100){
            var parent = f.getParentFile();
            if(parent && !parent.exists()) parent.mkdirs();
            var bytes = android.util.Base64.decode(b64, 0);
            var fos = new java.io.FileOutputStream(f);
            try{ fos.write(bytes); fos.flush(); }finally{ try{ fos.close(); }catch(e0){} }
          }
          if(f.exists() && Number(f.length()) >= 100){
            _iconCache[name] = 'file://' + realPath;
            return _iconCache[name];
          }
        }
      }
    }catch(e){}
    _iconCache[name] = 'data:image/png;base64,' + b64;
    return _iconCache[name];
  }

  function rewriteLegacySvgIcons(arr){
    if(!Array.isArray(arr)) return arr;
    for(var i=0;i<arr.length;i++){
      var it = arr[i];
      if(!it || typeof it !== 'object') continue;
      var pic = String(it.pic_url || it.img || '');
      var m = pic.match(/\/assets\/icons\/(recommend|library|comic|account|settings)(_active)?\.svg/i);
      if(m){
        var k = m[1].toLowerCase() + (m[2] ? '_active' : '');
        var lp = localIcon(k);
        it.pic_url = lp;
        if(it.img) it.img = lp;
      }
    }
    return arr;
  }

  /* 2. Fast-fail Host & Cloudflare handling (NEVER block 45s x 4 in invisible WebView!) */
  HanimeCore.resolveHost = function(force){
    var pinned = String(getItem(KEY_MIRROR, '') || '').trim();
    for(var i=1;i<MIRRORS.length;i++) if(pinned===MIRRORS[i].host)return pinned;
    return preferred;
  };
  // Reuse the same response while legacy parsers extract rows and reply IDs.
  var commentRequest = null;
  var readComments = HanimeProvider.comments;
  HanimeProvider.comments = function(id){
    var prev=commentRequest;
    commentRequest={};
    try{
      var result=readComments.apply(this,arguments);
      var rows=result&&result.items||[];
      rows.forEach(function(row){
        row.content=String(row.content||'').replace(/\uFFFD+/g,'…');
      });
      if(!rows.length&&commentRequest.error)throw Error(commentRequest.error);
      return result;
    }finally{commentRequest=prev;}
  };
  var _lastHtml = '';
  var origCoreGet = HanimeCore.get;
  if(typeof origCoreGet === 'function'){
    HanimeCore.get = function(url, opt){
      opt = Object.assign({ verify: false, timeout: 10000 }, opt || {});
      if(opt.verify !== true) opt.verify = false;
      if(String(url).indexOf(HanimeCore.comicHost+'/comic')===0 && getMyVar('hplus_comic_web','0')==='1'){
        if(typeof fetchCodeByWebView!=='function')throw Error('当前版本不支持网页加载，请切回普通加载');
        var html=String(fetchCodeByWebView(url,{timeout:18000,checkJs:$.toString(function(){
          return document.readyState!=='loading' && document.body ? document.body.innerHTML.length : null;
        })})||'');
        return {url:url,body:html,statusCode:html?200:0,challenge:/challenge-form|cf-chl-|Just a moment|Verify you are human/i.test(html),headers:{}};
      }
      var track=commentRequest&&String(url).indexOf('/loadComment?')>=0;
      if(track&&commentRequest.url===url)return commentRequest.response;
      var res = origCoreGet.call(this, url, opt);
      if(track){
        commentRequest.url=url;commentRequest.response=res;
        if(!res||!res.body||res.challenge||Number(res.statusCode)>=400)
          commentRequest.error=res&&res.challenge?'评论页需要原站验证':'评论请求失败，请刷新重试';
      }
      if(res && res.body && String(res.body).length > 500) _lastHtml = String(res.body);
      return res;
    };
  }
  function cleanVideoTitle(t){
    return String(t || '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/gi, '&').replace(/&quot;/gi, '"').replace(/&#39;|&apos;/gi, "'").replace(/&lt;/gi, '<').replace(/&gt;/gi, '>').replace(/&nbsp;/gi, ' ')
      .replace(/\s*[-–|]\s*(?:hanime\d*\.(?:me|com|one|tv|net|sbs)|hanimeone\.me|Hanime1(?:\.me)?)\s*$/i, '')
      .replace(/\s+/g, ' ')
      .trim();
  }
  function extractTitleFromHtml(html, id){
    html = String(html || '');
    id = String(id || '');
    if(!html || !id) return '';
    var idx = html.indexOf('watch?v=' + id);
    if(idx < 0) return '';
    var win = html.slice(Math.max(0, idx - 300), Math.min(html.length, idx + 1600));
    var pats = [
      /class="[^"]*home-rows-videos-title[^"]*"[^>]*>([\s\S]*?)<\/div>/i,
      /class="[^"]*card-mobile-title[^"]*"[^>]*>([\s\S]*?)<\/div>/i,
      /class="[^"]*video-title[^"]*"[^>]*>([\s\S]*?)<\/[^>]+>/i,
      /\btitle="([^"]{2,120})"/i,
      /\balt="([^"]{2,120})"/i
    ];
    for(var i=0;i<pats.length;i++){
      var m = win.match(pats[i]);
      if(m && m[1]){
        var t = cleanVideoTitle(m[1]);
        if(t && !/^影片\s*\d+$/.test(t) && !/^https?:\/\//i.test(t) && !/^(?:hanime|thumbnail|cover)$/i.test(t)) return t;
      }
    }
    return '';
  }
  function repairItemTitles(list, html){
    if(!Array.isArray(list)) return list;
    for(var i=0;i<list.length;i++){
      var it = list[i];
      if(!it || !it.id) continue;
      var cur = cleanVideoTitle(it.title || '');
      if(!cur || /^影片\s*\d+$/.test(cur)){
        var real = extractTitleFromHtml(html || _lastHtml, it.id);
        if(real) it.title = real;
      }else{
        it.title = cur;
      }
    }
    return list;
  }
  // Bounded session cache. Never keep the watch HTML or playback credentials.
  function viewKey(params){
    return JSON.stringify([HanimeCore.resolveHost(false),getItem('hanime2_account_mode',''),getItem('hanime2_active_account',''),params]);
  }
  function viewCache(kind,key,value){
    try{
      var prefix='hplus_22008_'+kind, now=Date.now();
      var keys=JSON.parse(getMyVar(prefix,'[]')||'[]'), slot=-1, oldest=0;
      for(var i=0;i<keys.length;i++){
        if(keys[i].key===key){slot=i;break;}
        if(keys[i].until<keys[oldest].until)oldest=i;
      }
      if(!value){
        if(slot>=0 && keys[slot].until>now)return JSON.parse(getMyVar(prefix+'_'+slot,'null'));
        return null;
      }
      var data=JSON.stringify(value);
      if(data.length>100000)return;
      if(slot<0)slot=keys.length<6?keys.length:oldest;
      keys[slot]={key:key,until:now+(kind==='detail'?90000:60000)};
      putMyVar(prefix+'_'+slot,data);
      putMyVar(prefix,JSON.stringify(keys));
    }catch(e){}
  }
  (function(fnName){
    var origFn = HanimeProvider[fnName];
    if(typeof origFn === 'function'){
      HanimeProvider[fnName] = function(){
        var opt=arguments[0], key=opt && opt.tags && opt.tags.length ? viewKey(opt) : '';
        var hit=key && viewCache('tags',key);
        if(hit)return hit;
        var r = origFn.apply(this, arguments);
        if(r && Array.isArray(r.items)) repairItemTitles(r.items, _lastHtml);
        if(key && r && r.items && r.items.length)viewCache("tags",key,{items:r.items,page:r.page,totalPages:r.totalPages,url:r.url,artists:r.artists});
        return r;
      };
    }
  })('search');
  var origProvHome = HanimeProvider.home;
  if(typeof origProvHome === 'function'){
    HanimeProvider.home = function(){
      var h = origProvHome.apply(this, arguments);
      if(h){
        if(h.featured && h.featured.title) h.featured.title = cleanVideoTitle(h.featured.title);
        if(Array.isArray(h.sections)){
          for(var i=0;i<h.sections.length;i++) repairItemTitles(h.sections[i] && h.sections[i].items, _lastHtml);
        }
      }
      return h;
    };
  }
  // Keep list and detail requests on the selected host, including redirects from old bookmarks.
  HanimeCore.video = function(path,opt){
    var host=HanimeCore.resolveHost(false), p=String(path||'/');
    if(/^https?:/i.test(p)){
      var origin=HanimeCore.origin(p);
      if(!MIRRORS.some(function(m){return m.host===origin;}))throw Error('未知影片站点');
      p=p.slice(origin.length);
    }
    if(!p||p==='/') p=landing(host);
    if(p.charAt(0)!=='/')p='/'+p;
    var r=HanimeCore.get(host+p,{base:host,referer:host+landing(host),verify:false,timeout:12000});
    r.base=host;
    if(r.challenge)throw Error('站点需要人机验证');
    if(Number(r.statusCode)>=400||!r.body)throw Error('站点请求失败 HTTP '+(r.statusCode||0));
    return r;
  };
  var origCoreComic = HanimeCore.comic;
  if(typeof origCoreComic === 'function'){
    HanimeCore.comic = function(path){
      var base = HanimeCore.comicHost || 'https://hanimeone.me';
      var url = /^https?:\/\//i.test(String(path || '')) ? String(path) : (base + (String(path || '').charAt(0) === '/' ? '' : '/') + String(path || ''));
      if(detailMemo && detailMemo.path===path && detailMemo.response)return detailMemo.response;
      var r = HanimeCore.get(url, { base: base, referer: base + '/', verify: false, timeout: 16000 });
      if(detailMemo && detailMemo.path===path)detailMemo.response=r;
      r.base = base;
      return r;
    };
  }

  /* 3. Sync Han1mePlus official search_options catalog into HanimeProvider.filters */
  if(HanimeProvider.filters && typeof HanimeProvider.filters === 'object'){
    HanimeProvider.filters.genres = PLUS_CAT.genres;
    HanimeProvider.filters.sorts = PLUS_CAT.sorts;
    HanimeProvider.filters.durations = PLUS_CAT.durations;
    HanimeProvider.filters.dates = PLUS_CAT.dates;
    HanimeProvider.filters.tagGroups = PLUS_CAT.tagGroups;
  }

  /* 4. Local Storage Helpers (Favorites, Watch-Later, History + Viewing Stats, Search History) */
  function readJson(k, def){ try{ var v = JSON.parse(getItem(k, '') || ''); return v != null ? v : def; }catch(e){ return def; } }
  function writeJson(k, v){ try{ setItem(k, JSON.stringify(v)); }catch(e){} }
  function readList(k){ var a = readJson(k, []); return Array.isArray(a) ? a : []; }
  function hasItem(k, id){
    id = String(id || '');
    var a = readList(k);
    for(var i=0;i<a.length;i++) if(a[i] && String(a[i].id) === id) return true;
    return false;
  }
  function toggleLocalList(k, item){
    var id = String(item && item.id || '');
    if(!id) return false;
    var a = readList(k), out = [], found = false;
    for(var i=0;i<a.length;i++){
      if(a[i] && String(a[i].id) === id){ found = true; continue; }
      out.push(a[i]);
    }
    if(!found) out.unshift({ id: id, title: item.title || '', img: item.img || '', brand: item.brand || '', tags: item.tags || [], time: Date.now() });
    writeJson(k, out.slice(0, 150));
    return !found;
  }
  function recordWatch(item){
    if(!item || !item.id) return;
    var id = String(item.id), a = readList(KEY_LOCAL_HIS), out = [], prevCount = 0;
    for(var i=0;i<a.length;i++){
      if(a[i] && String(a[i].id) === id){ prevCount = Number(a[i].plays || 1); continue; }
      out.push(a[i]);
    }
    out.unshift({
      id: id,
      title: String(item.title || ''),
      img: String(item.img || ''),
      brand: String(item.brand || ''),
      tags: Array.isArray(item.tags) ? item.tags.slice(0, 12) : [],
      plays: prevCount + 1,
      time: Date.now()
    });
    writeJson(KEY_LOCAL_HIS, out.slice(0, 200));
  }
  function saveSearchTerm(kw){
    kw = String(kw || '').trim();
    if(!kw) return;
    var a = readList(KEY_LOCAL_SEA), out = [kw];
    for(var i=0;i<a.length;i++) if(a[i] && String(a[i]) !== kw) out.push(String(a[i]));
    writeJson(KEY_LOCAL_SEA, out.slice(0, 20));
  }
  function clearLocalStore(kind){
    if(kind === 'fav') writeJson(KEY_LOCAL_FAV, []);
    else if(kind === 'later') writeJson(KEY_LOCAL_LATER, []);
    else if(kind === 'history') writeJson(KEY_LOCAL_HIS, []);
    else if(kind === 'search') writeJson(KEY_LOCAL_SEA, []);
  }

  /* 5. UI Helpers (Han1mePlus Rose-Crimson Accent #E11D48) */
  function sec(title, sub){
    return {
      title: '‘‘’’<b><font color="#E11D48">▍</font> ' + title + '</b>',
      desc: sub ? ('‘‘’’<small><font color="#64748B">' + sub + '</font></small>') : '',
      col_type: 'text_1',
      url: 'hiker://empty',
      extra: { lineVisible: false }
    };
  }
  function pill(label, active, url, col){
    return {
      title: active ? ('‘‘’’<b><font color="#E11D48">' + label + '</font></b>') : label,
      col_type: col || 'scroll_button',
      url: url,
      extra: { backgroundColor: active ? '#FFE4E6' : '', lineVisible: false }
    };
  }
  function route(page, params){
    var q = [];
    Object.keys(params || {}).forEach(function(k){
      var v = params[k];
      if(v !== undefined && v !== null && String(v) !== '') q.push(encodeURIComponent(k) + '=' + encodeURIComponent(String(v)));
    });
    return 'hiker://page/' + page + '?rule=&simple=true' + (q.length ? '&' + q.join('&') : '');
  }
  function detailCard(it, col){
    return {
      title: it.title || ('视频 ' + it.id),
      desc: it.brand ? (it.brand + (it.plays ? (' · 看过' + it.plays + '次') : '')) : (it.plays ? ('看过 ' + it.plays + ' 次') : ''),
      pic_url: it.img || localIcon('recommend_active'),
      img: it.img || localIcon('recommend_active'),
      col_type: col || 'movie_2',
      url: route('hanimeDetail', { id: it.id, title: it.title || '' }),
      extra: { pageTitle: it.title || '视频详情' }
    };
  }

  /* 6. Upgrade Home cleanly (NEVER reassign read-only Rhino global setResult!) */
  var SEARCH_KEY = 'hanime39_search_q';
  function plusTab(title, id, cur, ico){
    return {
      title: title,
      pic_url: localIcon(ico + (cur === id ? '_active' : '')),
      url: $('#noLoading#').lazyRule(function(v){ putMyVar('hanime10_tab', v); refreshPage(false); return 'hiker://empty'; }, id),
      col_type: 'icon_5_no_crop',
      extra: { lineVisible: false }
    };
  }
  function plusSearchInput(q){
    return {
      title: '搜索',
      desc: '搜索影片 / 作者 / 标签',
      url: $.toString(function(){var q=String(input||'').trim();putMyVar('hanime39_search_q',q);putMyVar('hanime2_search_q',q);return 'hiker://page/hanimeSearch?rule=&simple=true';}),
      col_type: 'input',
      extra: { hint: '搜索影片 / 作者 / 标签', defaultValue: q || '', titleVisible: true, lineVisible: false, onChange: "putMyVar('hanime39_search_q',String(input||''));putMyVar('hanime2_search_q',String(input||''))" }
    };
  }
  function plusFeed(d){
    var h = HanimeProvider.home();
    if(h && h.featured && h.featured.id){
      var x = h.featured;
      d.push(sec('精选推荐', ''));
      d.push({
        title: x.title || '推荐影片',
        desc: x.meta || [x.artist, x.views].filter(Boolean).join(' · '),
        pic_url: x.img || x.cover || '',
        url: route('hanimeDetail', { id: x.id, title: x.title || '' }),
        col_type: 'movie_1_left_pic',
        extra: { lineVisible: false }
      });
    }
    var sections = (h && h.sections) || [];
    if(!sections.length&&!(h&&h.featured&&h.featured.id)) throw Error('未解析到推荐内容');
    for(var i=0;i<sections.length;i++){
      var s = sections[i], list = s.items || [];
      d.push(sec(s.title || '推荐', list.length + ' 部'));
      for(var j=0;j<list.length;j++) d.push(HanimeLayout12.video(list[j], 'home'));
      if(i < sections.length - 1) d.push({ col_type: 'line_blank' });
    }
  }
  var comicRoot=HanimeCore.comicHost+'/comics';
  var detailMemo=null, getComicDetail=HanimeProvider.comicDetail;
  HanimeProvider.comicDetail=function(id){
    detailMemo={path:'/comic/'+id};
    try{return getComicDetail(id);}finally{detailMemo=null;}
  };
  function comicAction(title,key,next){
    return {title:title,col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(k,v){
      putMyVar(k,v);refreshPage(false);return 'hiker://empty';
    },key,next)};
  }
  function comicHelp(d,error){
    var msg=String(error && error.message || error || '页面没有返回漫画条目');
    var verify=/VERIFY|403|验证|challenge/i.test(msg);
    d.push({title:verify?'漫画站需要验证':'漫画暂时无法加载',desc:verify?'请在漫画原站验证后返回重试':msg.slice(0,130),col_type:'text_1',url:'web://'+comicRoot});
    d.push({title:verify?'打开漫画站验证':'打开漫画原站',col_type:'text_2',url:'web://'+comicRoot});
    d.push({title:'重新加载',col_type:'text_2',url:$('#noLoading#').lazyRule(function(){refreshPage(false);return 'hiker://empty';})});
  }
  function plusComics(d,page){
    var textOnly=getMyVar('hplus_comic_list','0')==='1';
    if(page<=1){
      var web=getMyVar('hplus_comic_web','0')==='1';
      d.push(comicAction(web?'切回普通加载':'网页加载','hplus_comic_web',web?'0':'1'));
      d.push(comicAction(textOnly?'封面模式':'文字列表','hplus_comic_list',textOnly?'0':'1'));
      d.push({title:'漫画原站',url:'web://'+comicRoot,col_type:'scroll_button'});
      ['标签','作者','角色','同人','社团'].forEach(function(name,i){
        var path='/comics/'+['tags','artists','characters','parodies','groups'][i];
        d.push({title:name,url:route('hanimeComicFilter',{path:path}),col_type:'scroll_button'});
      });
      d.push({col_type:'line_blank'});
    }
    function group(name,items){
      if(!items.length)return;
      d.push(sec(name,items.length+' 部'));
      items.forEach(function(it){
        var row=HanimeLayout12.comic(it,'comicHome');
        row.col_type=textOnly||!it.img?'text_1':'movie_3';
        if(textOnly)delete row.pic_url;
        d.push(row);
      });
    }
    try{
      if(page>1){
        var next=HanimeProvider.comicBrowse('/comics',page);
        group('最新漫画 · 第 '+page+' 页',next.items||[]);
        return;
      }
      var h;
      try{h=HanimeProvider.comicHome();}
      catch(err){
        if(/VERIFY|403|429|challenge/i.test(String(err)))throw err;
      }
      var hot=h&&h.hot||[], latest=h&&h.latest||[];
      if(!hot.length&&!latest.length){
        latest=HanimeProvider.comicBrowse('/comics',1).items||[];
        if(!latest.length)throw Error('漫画首页和分页均未返回条目');
      }
      group('热门漫画',hot);
      group('最新漫画',latest);
      d.push({title:'下一页 ›',url:route('hanimeComicBrowse',{path:'/comics',page:2}),col_type:'text_center_1'});
    }catch(err){comicHelp(d,err);}
  }

  HanimePages.home = function(){
    try{
      setPageTitle('Hanime1');
      var d = [], page = Number(typeof MY_PAGE !== 'undefined' ? MY_PAGE : 1);
      var cur = String(getMyVar('hanime10_tab', 'home') || 'home');
      var q = String(getMyVar(SEARCH_KEY, getMyVar('hanime2_search_q', '')) || '').trim();
      if(page <= 1){
        d.push(plusSearchInput(q));
        d.push(plusTab('推荐', 'home', cur, 'recommend'));
        d.push(plusTab('片库', 'library', cur, 'library'));
        d.push(plusTab('漫画', 'comic', cur, 'comic'));
        d.push(plusTab('我的', 'my', cur, 'account'));
        d.push(plusTab('设置', 'settings', cur, 'settings'));
        if(cur === 'home'){
          d.push(pill('🔥 本日排行', false, route('hanimeVideoResults', { sort: '本日排行', title: '本日排行' })));
          d.push(pill('📅 新番预告', false, route('hanimePreviews', {})));
          d.push(pill('🎛️ 235+标签筛选', false, route('hanimeVideoFilter', {})));
          d.push(pill('📊 观影统计', false, route('hanimeStats', {})));
          d.push(pill('⚡ 无码专区', false, route('hanimeVideoResults', { tags: '無碼', title: '无码专区' })));
          d.push(pill('🎬 1080P', false, route('hanimeVideoResults', { tags: '1080p', title: '1080P 高清' })));
        }
        d.push({ col_type: 'line_blank' });
      }
      try{
        if(cur === 'home'){if(page===1)plusFeed(d);}
        else if(cur === 'library') HanimePages.renderLibrary(d, page);
        else if(cur === 'comic') plusComics(d,page);
        else if(cur === 'my') HanimePages.renderMy(d);
        else HanimePages.renderSettings(d);
      }catch(fe){
        var curBase = HanimeCore.resolveHost(false);
        var msg = String(fe && fe.message || fe || '');
        var isCf = /验证|challenge|cloudflare|403|人机/i.test(msg);
        d.push({
          title: isCf ? '需要完成一次 Cloudflare 人机验证' : '当前镜像暂时无法访问',
          desc: curBase + ' · ' + (isCf ? '请在原站完成验证后刷新' : msg),
          url: 'hiker://empty',
          col_type: 'long_text',
          extra: { lineVisible: false }
        });
        d.push({
          title: isCf ? '打开原站完成验证' : '查看原站',
          url: 'web://' + curBase + landing(curBase),
          col_type: 'text_center_1',
          extra: { lineVisible: false }
        });
        d.push(sec('或快速切换镜像站点', '切换后自动刷新'));
        d.push({title:'重新加载',col_type:'text_center_1',url:$('#noLoading#').lazyRule(function(){refreshPage(true);return 'hiker://empty';})});
        for(var mi=1;mi<MIRRORS.length;mi++){
          var m = MIRRORS[mi];
          d.push(pill(m.label, curBase === m.host, $('#noLoading#').lazyRule(function(h){
            setItem('hanime_plus_mirror_v1', h);
            refreshPage(false);
            return 'toast://已切换镜像：' + h;
          }, m.host)));
        }
      }
      setResult(d);
    }catch(x){
      var fb = HanimeCore.resolveHost(false);
      setResult([
        { title: 'Hanime1 加载失败', desc: String(x && x.message || x), url: 'hiker://empty', col_type: 'long_text', extra: { lineVisible: false } },
        { title: '‘‘’’<b><font color="#E11D48">打开原站</font></b>', url: 'web://' + fb + landing(fb), col_type: 'text_center_1', extra: { lineVisible: false } }
      ]);
    }
  };

  /* 7. Upgrade Video Filter Page (Han1mePlus 235+ Categorized Tags + Multi-Facet Filter) */
  HanimePages.videoFilterPage = function(){
    var d = [];
    setPageTitle('Hanime1 · 高级筛选');
    var curGenre = String(getMyVar('hplus_f_genre', '') || '');
    var curSort  = String(getMyVar('hplus_f_sort', '') || '');
    var curDur   = String(getMyVar('hplus_f_dur', '') || '');
    var curDate  = String(getMyVar('hplus_f_date', '') || '');
    var curBroad = String(getMyVar('hplus_f_broad', '1') || '1') === '1';
    var curCat   = String(getMyVar('hplus_f_tagcat', PLUS_CAT.tagGroups[0].id) || PLUS_CAT.tagGroups[0].id);
    var curTags  = [];
    try{ curTags = JSON.parse(getMyVar('hplus_f_tags', '[]') || '[]'); if(!Array.isArray(curTags)) curTags = []; }catch(e){ curTags = []; }

    var activeCount = (curGenre?1:0) + (curSort?1:0) + (curDur?1:0) + (curDate?1:0) + curTags.length;
    var applyUrl = route('hanimeVideoResults', {
      genre: curGenre,
      sort: curSort,
      duration: curDur,
      date: curDate,
      broad: curBroad ? 'on' : '',
      tags: curTags.join(','),
      title: (curGenre || curSort || (curTags[0] ? (curTags[0]) : '筛选结果'))
    });

    d.push({
      title: '‘‘’’<b><font color="#E11D48">🔍 应用筛选查看结果' + (activeCount ? ('（已选 ' + activeCount + ' 项）') : '') + '</font></b>',
      col_type: 'text_center_1',
      url: applyUrl,
      extra: { lineVisible: false }
    });
    d.push({
      title: curBroad ? '匹配模式：宽泛匹配（推荐）' : '匹配模式：精确匹配',
      col_type: 'text_2',
      url: $('#noLoading#').lazyRule(function(){
        putMyVar('hplus_f_broad', getMyVar('hplus_f_broad','1') === '1' ? '0' : '1');
        refreshPage(false);
        return 'hiker://empty';
      })
    });
    d.push({
      title: '↺ 重置全部条件',
      col_type: 'text_2',
      url: $('#noLoading#').lazyRule(function(){
        ['hplus_f_genre','hplus_f_sort','hplus_f_dur','hplus_f_date','hplus_f_tags'].forEach(function(k){ putMyVar(k, k==='hplus_f_tags'?'[]':''); });
        refreshPage(false);
        return 'toast://筛选条件已重置';
      })
    });

    function addRow(title, key, list, cur){
      d.push(sec(title, ''));
      for(var i=0;i<list.length;i++){
        var label = list[i][0], val = list[i][1];
        d.push(pill(label, cur === val, $('#noLoading#').lazyRule(function(k, v){
          putMyVar(k, v);
          refreshPage(false);
          return 'hiker://empty';
        }, key, val)));
      }
    }

    addRow('影片类型', 'hplus_f_genre', PLUS_CAT.genres, curGenre);
    addRow('排序方式', 'hplus_f_sort',  PLUS_CAT.sorts,  curSort);
    addRow('影片时长', 'hplus_f_dur',   PLUS_CAT.durations, curDur);
    addRow('发布时间', 'hplus_f_date',  PLUS_CAT.dates,  curDate);

    d.push(sec('分类标签（支持多选）', curTags.length ? ('已选：' + curTags.join(' / ')) : '共 7 大类 235+ 官方标签'));
    for(var gi=0;gi<PLUS_CAT.tagGroups.length;gi++){
      var g = PLUS_CAT.tagGroups[gi];
      d.push(pill(g.name + ' (' + g.tags.length + ')', curCat === g.id, $('#noLoading#').lazyRule(function(id){
        putMyVar('hplus_f_tagcat', id);
        refreshPage(false);
        return 'hiker://empty';
      }, g.id)));
    }
    var activeGrp = PLUS_CAT.tagGroups[0];
    for(var g2=0;g2<PLUS_CAT.tagGroups.length;g2++) if(PLUS_CAT.tagGroups[g2].id === curCat){ activeGrp = PLUS_CAT.tagGroups[g2]; break; }
    for(var ti=0;ti<activeGrp.tags.length;ti++){
      var tLabel = activeGrp.tags[ti][0], tVal = activeGrp.tags[ti][1];
      var on = curTags.indexOf(tVal) >= 0;
      d.push(pill((on ? '✓ ' : '') + tLabel, on, $('#noLoading#').lazyRule(function(val){
        var arr = [];
        try{ arr = JSON.parse(getMyVar('hplus_f_tags','[]') || '[]'); if(!Array.isArray(arr)) arr = []; }catch(e){ arr = []; }
        var idx = arr.indexOf(val);
        if(idx >= 0) arr.splice(idx, 1);
        else arr.push(val);
        putMyVar('hplus_f_tags', JSON.stringify(arr));
        refreshPage(false);
        return 'hiker://empty';
      }, tVal), 'flex_button'));
    }
    setResult(d);
  };

  /* 8. Upgrade Previews with 6-Month Calendar Switcher (Han1mePlus previews_page.dart) */
  var origPreviews = HanimePages.previews;
  if(typeof origPreviews === 'function'){
    HanimePages.previews = function(){
      var now = new Date();
      var months = [];
      for(var offset = 2; offset >= -3; offset--){
        var dt = new Date(now.getFullYear(), now.getMonth() + offset, 1);
        var ym = String(dt.getFullYear()) + String(dt.getMonth() + 1).padStart(2, '0');
        var label = dt.getFullYear() + '年' + String(dt.getMonth() + 1).padStart(2, '0') + '月';
        months.push({ ym: ym, label: label });
      }
      var curYm = String(getMyVar('hplus_preview_ym', '') || months[2].ym);
      setPageTitle('新番预告 · ' + curYm.slice(0,4) + '年' + curYm.slice(4) + '月');
      var d = [];
      d.push(sec('新番预告月历', '点击切换月份查看当月新番发布列表'));
      for(var mi=0;mi<months.length;mi++){
        var m = months[mi];
        d.push(pill(m.label, curYm === m.ym, $('#noLoading#').lazyRule(function(v){
          putMyVar('hplus_preview_ym', v);
          refreshPage(false);
          return 'hiker://empty';
        }, m.ym)));
      }
      try{
        var items = HanimeProvider.previews(curYm);
        if(Array.isArray(items) && items.length){
          d.push(sec('本月新番列表', '共 ' + items.length + ' 部'));
          for(var i=0;i<items.length;i++){
            var it = items[i];
            d.push({
              title: it.title || '新番预告',
              desc: [it.brand || '', it.desc || ''].filter(Boolean).join(' · '),
              pic_url: it.img || localIcon('recommend_active'),
              img: it.img || localIcon('recommend_active'),
              col_type: 'movie_1_left_pic',
              url: route('hanimeVideoResults', { query: it.title || it.brand || '', title: it.title || '搜索预告' }),
              extra: { pageTitle: it.title || '新番搜索' }
            });
          }
        }else{
          d.push({ title: '该月份暂无预告条目', desc: '可切换其他月份查看', col_type: 'long_text', url: 'hiker://empty' });
        }
      }catch(e){
        d.push({ title: '预告加载失败', desc: String(e && e.message || e), col_type: 'long_text', url: 'hiker://empty' });
        d.push({ title: '🌐 打开官网验证 / 切换镜像', col_type: 'text_center_1', url: route('hanimeVerify', {}) });
      }
      setResult(d);
    };
  }

  /* 9. Upgrade Search Page cleanly (Local Search History + Hot Quick Tags, NEVER reassign setResult!) */
  HanimePages.searchPage = function(){
    try{
      var q = String(HanimeUI9.pv('q', '') || getMyVar(SEARCH_KEY, getMyVar('hanime2_search_q', '')) || '').trim();
      var page = Number(HanimeUI9.pv('page', String(typeof MY_PAGE !== 'undefined' ? MY_PAGE : 1)) || 1);
      var d = [];
      setPageTitle(q ? ('搜索 · ' + q) : '搜索');
      d.push(plusSearchInput(q));
      d.push({ title: '🎛️ 高级筛选', url: route('hanimeVideoFilter', {}), col_type: 'text_3', extra: { lineVisible: false } });
      d.push({ title: '👤 作者目录', url: route('hanimeVideoResults', { creatorType: 'directory', query: q }), col_type: 'text_3', extra: { lineVisible: false } });
      d.push({ title: '↺ 清除关键词', url: $('#noLoading#').lazyRule(function(){ clearMyVar('hanime39_search_q'); clearMyVar('hanime2_search_q'); refreshPage(false); return 'hiker://empty'; }), col_type: 'text_3', extra: { lineVisible: false } });
      d.push({ col_type: 'line_blank' });
      if(!q){
        var hs = readList(KEY_LOCAL_SEA);
        if(hs.length){
          d.push({
            title: '‘‘’’<b><font color="#E11D48">▍</font> 最近搜索</b>',
            desc: '点击清空',
            col_type: 'text_1',
            url: $('#noLoading#').lazyRule(function(){
              $.require('hanime').plusClearLocal('search');
              refreshPage(false);
              return 'toast://搜索历史已清空';
            }),
            extra: { lineVisible: false }
          });
          for(var hi=0;hi<hs.length;hi++){
            d.push(pill(hs[hi], false, $('#noLoading#').lazyRule(function(w){
              putMyVar('hanime39_search_q', w);
              putMyVar('hanime2_search_q', w);
              refreshPage(false);
              return 'hiker://empty';
            }, hs[hi]), 'flex_button'));
          }
        }
        d.push(sec('热门标签直达', '来自 Han1mePlus 官方标签库'));
        for(var ti=0;ti<HOT_TAGS.length;ti++){
          d.push(pill(HOT_TAGS[ti], false, route('hanimeVideoResults', { tags: HOT_TAGS[ti], title: HOT_TAGS[ti] }), 'flex_button'));
        }
        setResult(d);
        return;
      }
      saveSearchTerm(q);
      var r = HanimeProvider.search({ query: q, page: page, type: '' });
      var list = (r && r.items) || [];
      d.push(sec('搜索 · ' + q, '第 ' + page + ' 页 · ' + list.length + ' 部'));
      for(var i=0;i<list.length;i++) d.push(HanimeLayout12.video(list[i], 'search'));
      if(!list.length) d.push(sec('暂无结果', '没有找到相关影片，可尝试作者名、标题关键词或更短关键词。'));
      if(page > 1) d.push({ title: '‹ 上一页', url: route('hanimeSearch', { q: q, page: page - 1 }), col_type: 'text_3', extra: { lineVisible: false } });
      if(page < Number((r && r.totalPages) || page)) d.push({ title: '下一页 ›', url: route('hanimeSearch', { q: q, page: page + 1 }), col_type: 'text_3', extra: { lineVisible: false } });
      setResult(d);
    }catch(x){
      setResult([{ title: '搜索失败', desc: String(x && x.message || x), url: 'hiker://empty', col_type: 'text_center_1' }]);
    }
  };

  /* 10. Upgrade Video Fetch, PlayModel, Detail Page & Library Page (clean Rose-Crimson UI, zero broken SVG B-icon!) */
  function sortSourcesByQuality(sources){
    var pref = String(getItem(KEY_QUAL, 'auto') || 'auto');
    if(!Array.isArray(sources) || sources.length <= 1 || pref === 'auto') return sources;
    sources.sort(function(a, b){
      var sa = String(a && (a.quality || a.size || a.label || a.name || '')).indexOf(pref) >= 0 ? 1 : 0;
      var sb = String(b && (b.quality || b.size || b.label || b.name || '')).indexOf(pref) >= 0 ? 1 : 0;
      return sb - sa;
    });
    return sources;
  }
  var origPlayModel = HanimeProvider.playModel;
  if(typeof origPlayModel === 'function'){
    HanimeProvider.playModel = function(){
      var model = origPlayModel.apply(this, arguments);
      if(model && Array.isArray(model.sources)) sortSourcesByQuality(model.sources);
      return model;
    };
  }
  var origVideoFetch = HanimeProvider.video;
  if(typeof origVideoFetch === 'function'){
    HanimeProvider.video = function(id){
      var v = origVideoFetch.apply(this, arguments);
      try{
        if(v && id){
          v.title = cleanVideoTitle(v.title || ('视频 ' + id));
          if(Array.isArray(v.sources)) sortSourcesByQuality(v.sources);
          if(Array.isArray(v.playlist)&&v.raw){
            var names={},m,re=/<h4\b[^>]*class=["'][^"']*video-title[^"']*["'][^>]*>\s*<a\b[^>]*href=["'][^"']*watch\?v=(\d+)(?:&[^"']*)?["'][^>]*>([\s\S]*?)<\/a>/gi;
            while((m=re.exec(v.raw)))if(!names[m[1]])names[m[1]]=cleanVideoTitle(m[2]);
            v.playlist.forEach(function(ep){
              if(String(ep.id)===String(id))ep.title=v.title;
              else if(names[ep.id])ep.title=names[ep.id];
              else if(/^第\s+\d+\s+集$/.test(ep.title||''))ep.title='影片 '+ep.id;
            });
          }
          if(Array.isArray(v.related)) repairItemTitles(v.related, _lastHtml);
          var tagNames = Array.isArray(v.tags) ? v.tags.map(function(t){ return String(t && (t.name || t) || ''); }).filter(Boolean) : [];
          recordWatch({ id: String(id), title: v.title, img: v.cover || '', brand: v.artist || '', tags: tagNames });
        }
      }catch(e){}
      return v;
    };
  }

  /* Clean Library Tab UI (compact Rose-Crimson active pills, no gray divider spam!) */
  HanimePages.renderLibrary = function(d, page){
    page = Number(page || 1);
    var s = HanimeUI9.state ? HanimeUI9.state() : {};
    function setLibVar(key, val){
      return $('#noLoading#').lazyRule(function(k, v){
        if(v === '' && k !== 'hanime8_sort') clearMyVar(k);
        else putMyVar(k, v);
        refreshPage(false);
        return 'hiker://empty';
      }, key, String(val));
    }
    function libRow(label, key, pairs, cur){
      d.push({ title: '‘‘’’<b><font color="#64748B">' + label + '</font></b>', url: 'hiker://empty', col_type: 'scroll_button', extra: { lineVisible: false } });
      for(var i=0;i<pairs.length;i++){
        var nm = pairs[i][0], val = pairs[i][1];
        d.push(pill(nm, String(cur || '') === String(val), setLibVar(key, val)));
      }
      d.push({ col_type: 'blank_block' });
    }
    if(page <= 1){
      libRow('类型', 'hanime8_genre', PLUS_CAT.genres, s.genre || '');
      libRow('排序', 'hanime8_sort', PLUS_CAT.sorts, s.sort || '最新上傳');
      libRow('日期', 'hanime8_date', PLUS_CAT.dates, s.date || '');
      libRow('时长', 'hanime8_duration', PLUS_CAT.durations, s.duration || '');
      var curTag = (s.tags && s.tags[0]) || '';
      var quickTags = [['全部',''],['无码','無碼'],['中字','中文字幕'],['1080P','1080p'],['60FPS','60FPS'],['AI解码','AI解碼'],['纯爱','純愛'],['NTR','NTR'],['巨乳','巨乳']];
      d.push({ title: '‘‘’’<b><font color="#64748B">标签</font></b>', url: 'hiker://empty', col_type: 'scroll_button', extra: { lineVisible: false } });
      for(var ti=0;ti<quickTags.length;ti++){
        var qn = quickTags[ti][0], qv = quickTags[ti][1];
        d.push(pill(qn, String(curTag) === String(qv), $('#noLoading#').lazyRule(function(x){
          if(x) putMyVar('hanime8_tags', JSON.stringify([x]));
          else clearMyVar('hanime8_tags');
          refreshPage(false);
          return 'hiker://empty';
        }, qv)));
      }
      d.push({ col_type: 'blank_block' });
      d.push({ title: '🎛️ 235+高级筛选', url: route('hanimeVideoFilter', {}), col_type: 'text_3', extra: { lineVisible: false } });
      d.push({ title: '👤 作者目录', url: route('hanimeVideoResults', { creatorType: 'directory' }), col_type: 'text_3', extra: { lineVisible: false } });
      d.push({
        title: '↺ 清空筛选',
        col_type: 'text_3',
        url: $('#noLoading#').lazyRule(function(){
          putMyVar('hanime8_sort', '最新上傳');
          ['hanime8_genre','hanime8_date','hanime8_duration','hanime8_tags','hanime8_broad'].forEach(function(k){ clearMyVar(k); });
          refreshPage(false);
          return 'toast://筛选已清空';
        }),
        extra: { lineVisible: false }
      });
    }
    var r = HanimeProvider.publicLibrary({ sort: s.sort, genre: s.genre, date: s.date, duration: s.duration, tags: s.tags, broad: s.broad, page: page });
    var list = (r && r.items) || [];
    if(page <= 1) d.push(sec('影片列表', (HanimeUI9.summary ? HanimeUI9.summary(s) : '') + ' · ' + list.length + ' 部'));
    for(var j=0;j<list.length;j++) d.push(HanimeLayout12.video(list[j], 'library'));
    if(!list.length && page <= 1) d.push(sec('暂无结果', '调整筛选条件后会立即刷新。'));
  };

  /* Clean Video Detail UI (replaces broken yellow 'B' SVG play icon + adds local Fav/Watch-Later/Stats bar!) */
  HanimePages.playlistTarget=function(id){
    try{if(HanimeCore.activeAccount())return route('hanimePlaylistPicker',{id:id});}catch(e){}
    return route('hanimeLogin',{});
  };
  function detailView(id){
    var key=viewKey(id), force=getMyVar('hplus_force_detail','')===key;
    if(force)putMyVar('hplus_force_detail','');
    var hit=!force && viewCache('detail',key);
    if(hit){
      recordWatch({id:String(id),title:hit.title,img:hit.cover||'',brand:hit.artist||'',tags:(hit.tags||[]).map(function(t){return t.name||t;})});
      return hit;
    }
    var v=HanimeProvider.video(id);
    if(v && v.title && !v.download && v.sources && v.sources.length){
      var copy={};
      'id title cover duration views artist artistId genre upload caption tags related commentCount playlist artistAvatar artistCount uploader'.split(' ').forEach(function(k){copy[k]=v[k];});
      copy.sources=v.sources.map(function(x){return {quality:x.quality};});
      viewCache('detail',key,copy);
    }
    return v;
  }
  HanimePages.detail = function(){
    try{
      var id = HanimeUI9.pv('id', '');
      if(!id) throw new Error('缺少视频 ID');
      var v = detailView(id);
      var d = [];
      var top = (v.sources && v.sources.length) ? String(v.sources[0].quality || '最高') : '最高';

      if(v.artist && HanimeProvider.rememberArtist28) HanimeProvider.rememberArtist28(v.artist, v.artistAvatar || '', v.artist, v.artistCount || '');
      var playAction = function(vid){ return $('#noLoading#').lazyRule(function(x){ return $.require('hanime').play(x); }, String(vid)); };
      var epLabel = function(ep, idx){
        var t = String(String(ep.id) === String(id) ? v.title : (ep.title || ''));
        var m = t.match(/(?:第\s*)?(\d+)\s*(?:話|话|集)/i) || t.match(/#\s*(\d+)/) || t.match(/\b(?:EP?|Part)\s*[-_. ]?(\d+)\b/i);
        if(!m)m=t.match(/第\s*(\d+)\s*[卷巻]/) || t.match(/\s+(\d{1,3})\s*$/);
        if(!m){
          var vol=t.match(/第\s*([一二三四五六七八九十])\s*[卷巻話话集]/);
          if(vol)m=[vol[0],'零一二三四五六七八九十'.indexOf(vol[1])];
        }
        return m ? ('第' + Number(m[1]) + '集') : (t || '影片 ' + ep.id);
      };

      setPageTitle(v.title);
      d.push({
        title: v.title,
        desc: [v.genre, v.views ? ('观看 ' + v.views) : '', v.upload].filter(Boolean).join(' · '),
        pic_url: v.cover || '',
        url: playAction(id),
        col_type: 'movie_1_left_pic',
        extra: { gradient: true, lineVisible: false, inheritTitle: false, pageTitle: v.title, id: 'hanime-video-' + id }
      });

      d.push({
        title: '‘‘’’<b><font color="#E11D48">▶ 立即播放 · ' + top + (/^\d+$/.test(top) ? 'P' : '') + '</font></b>',
        col_type: 'text_center_1',
        url: playAction(id),
        extra: { lineVisible: false, id: 'hanime-play-' + id }
      });

      d.push({ title: '评论' + (v.commentCount !== undefined ? (' ' + v.commentCount) : ''), col_type: 'text_2', url: route('hanimeComments', { id: id, title: v.title }), extra: { lineVisible: false } });
      d.push({ title: '加入片单', col_type: 'text_2', url: $('#noLoading#').lazyRule(function(x){return $.require('hanime').playlistTarget(x);},id), extra: { lineVisible: false } });
      d.push({ title: v.download ? '⬇ 下载原片' : '原站观看', col_type: 'text_2', url: v.download ? ('download://' + v.download) : ('web://' + HanimeCore.resolveHost(false) + '/watch?v=' + id), extra: { lineVisible: false } });

      var isFav = hasItem(KEY_LOCAL_FAV, id), isLater = hasItem(KEY_LOCAL_LATER, id);
      var metaObj = { id: String(id), title: v.title, img: v.cover || '', brand: v.artist || '', tags: Array.isArray(v.tags) ? v.tags.map(function(t){ return String(t && (t.name || t) || ''); }).filter(Boolean) : [] };
      d.push({
        title: isFav ? '★ 已本地收藏' : '☆ 本地收藏',
        col_type: 'text_2',
        url: $('#noLoading#').lazyRule(function(obj){ var on = $.require('hanime').plusToggleLocal('fav', obj); refreshPage(false); return 'toast://' + (on ? '已加入本地收藏' : '已取消本地收藏'); }, metaObj),
        extra: { lineVisible: false }
      });
      d.push({
        title: isLater ? '已加稍后看' : '⏰ 稍后再看',
        col_type: 'text_2',
        url: $('#noLoading#').lazyRule(function(obj){ var on = $.require('hanime').plusToggleLocal('later', obj); refreshPage(false); return 'toast://' + (on ? '已加入稍后再看' : '已移出稍后再看'); }, metaObj),
        extra: { lineVisible: false }
      });
      d.push({ title: '观影统计', col_type: 'text_2', url: route('hanimeStats', {}), extra: { lineVisible: false } });

      var pl = (v.playlist || []).slice();
      var numbers = pl.map(function(x){var n=epLabel(x).match(/^第([0-9]+)集$/);return n?Number(n[1]):0;});
      var numbered=numbers.every(function(n,i){return n>0 && numbers.indexOf(n)===i;});
      if(numbered)pl.sort(function(a,b){return parseInt(epLabel(a).slice(1),10)-parseInt(epLabel(b).slice(1),10);});
      if(pl.length > 1){
        d.push(sec('选集 · ' + pl.length, '点任意一集直接播放'));
        for(var p=0;p<pl.length;p++){
          var ep = pl[p], sel = String(ep.id) === String(id);
          var label=numbered?epLabel(ep):(sel?v.title:ep.title)||'影片 '+ep.id;
          d.push({
            title:(sel?'▶ ':'')+label,
            col_type:numbered?'text_3':'text_center_1',
            url:playAction(ep.id),
            extra:{id:'hanime-episode-'+ep.id,lineVisible:false,textColor:sel?'#E11D48':'#334155'}
          });
        }
      }

      if(v.artist || (v.uploader && v.uploader.name)){
        d.push(sec('创作者', ''));
        if(v.artist){
          d.push({ title: v.artist, desc: '作者 · 点击查看全部作品', pic_url: v.artistAvatar || localIcon('account'), url: route('hanimeVideoResults', { creatorType: 'artist', creatorName: v.artist, creatorAvatar: v.artistAvatar || '' }), col_type: 'icon_1_left_pic', extra: { lineVisible: false } });
        }
        if(v.uploader && v.uploader.name){
          d.push({ title: v.uploader.name, desc: '上传者 · 查看公开上传主页', pic_url: v.uploader.avatar || localIcon('account'), url: v.uploader.id ? route('hanimeVideoResults', { creatorType: 'uploader', userId: v.uploader.id, creatorName: v.uploader.name, creatorAvatar: v.uploader.avatar || '' }) : route('hanimeVideoResults', { query: v.uploader.name }), col_type: 'icon_1_left_pic', extra: { lineVisible: false } });
        }
      }

      d.push(sec('作品信息', (v.sources && v.sources.length) ? ('可用画质：' + v.sources.map(function(s){ return s.quality || '默认'; }).join(' / ')) : ''));
      if(v.genre) d.push(pill('类型 · ' + v.genre, false, route('hanimeVideoResults', { genre: v.genre })));
      if(v.views) d.push(pill('观看 · ' + v.views, false, 'hiker://empty'));
      if(v.upload) d.push(pill('上传 · ' + v.upload, false, 'hiker://empty'));
      if(v.duration) d.push(pill('时长 · ' + v.duration, false, 'hiker://empty'));

      if(v.tags && v.tags.length){
        d.push(sec('内容标签', '点击标签直达筛选'));
        for(var i=0;i<Math.min(16, v.tags.length);i++){
          var tg = v.tags[i];
          d.push(pill(tg.name + (tg.count ? (' · ' + tg.count) : ''), false, route('hanimeVideoResults', { tags: tg.name, title: tg.name }), 'flex_button'));
        }
        if(v.tags.length > 16) d.push(pill('全部 235+ 标签 →', true, route('hanimeVideoFilter', {}), 'flex_button'));
      }

      if(v.caption) d.push({ title: v.caption, col_type: 'long_text', url: 'hiker://empty', extra: { lineVisible: false, textSize: 15 } });

      if(v.related && v.related.length){
        d.push(sec('相关推荐', v.related.length + ' 部'));
        for(var j=0;j<v.related.length;j++) d.push(HanimeLayout12.video(v.related[j], 'related'));
      }
      d.push({title:'刷新详情',col_type:'text_center_1',url:$('#noLoading#').lazyRule(function(key){
        putMyVar('hplus_force_detail',key);refreshPage(false);return 'hiker://empty';
      },viewKey(id))});
      setResult(d);
    }catch(x){
      setResult([{ title: '详情加载失败', desc: String(x && x.message || x), url: 'hiker://empty', col_type: 'text_center_1' }]);
    }
  };

  /* 11. New Subpage: hanimeStats (Viewing Stats & Local Library — Han1mePlus stats_page.dart) */
  HanimePages.statsPage = function(){
    var d = [];
    setPageTitle('Hanime1 · 观影统计与本地片库');
    var his = readList(KEY_LOCAL_HIS), favs = readList(KEY_LOCAL_FAV), laters = readList(KEY_LOCAL_LATER);
    var totalPlays = 0, tagFreq = {};
    for(var i=0;i<his.length;i++){
      totalPlays += Number(his[i].plays || 1);
      var ts = Array.isArray(his[i].tags) ? his[i].tags : [];
      for(var t=0;t<ts.length;t++){
        var k = String(ts[t] || '').trim();
        if(k) tagFreq[k] = (tagFreq[k] || 0) + Number(his[i].plays || 1);
      }
    }
    var topTags = Object.keys(tagFreq).sort(function(a, b){ return tagFreq[b] - tagFreq[a]; }).slice(0, 10);

    d.push(sec('个人观影数据总览', '本地统计 · 无需登录自动累计'));
    d.push({ title: '已看影片：' + his.length + ' 部', col_type: 'text_3', url: 'hiker://empty' });
    d.push({ title: '累计播放：' + totalPlays + ' 次', col_type: 'text_3', url: 'hiker://empty' });
    d.push({ title: '收藏/稍后：' + favs.length + '/' + laters.length, col_type: 'text_3', url: 'hiker://empty' });

    if(topTags.length){
      d.push(sec('最常看的标签 TOP ' + topTags.length, '点击直达同类推荐'));
      for(var ti=0;ti<topTags.length;ti++){
        d.push(pill(topTags[ti] + ' (' + tagFreq[topTags[ti]] + ')', false, route('hanimeVideoResults', { tags: topTags[ti], title: topTags[ti] }), 'flex_button'));
      }
    }

    var tab = String(getMyVar('hplus_stats_tab', 'fav') || 'fav');
    d.push(pill('本地收藏 (' + favs.length + ')', tab === 'fav', $('#noLoading#').lazyRule(function(){ putMyVar('hplus_stats_tab', 'fav'); refreshPage(false); return 'hiker://empty'; }), 'text_3'));
    d.push(pill('稍后再看 (' + laters.length + ')', tab === 'later', $('#noLoading#').lazyRule(function(){ putMyVar('hplus_stats_tab', 'later'); refreshPage(false); return 'hiker://empty'; }), 'text_3'));
    d.push(pill('观看历史 (' + his.length + ')', tab === 'history', $('#noLoading#').lazyRule(function(){ putMyVar('hplus_stats_tab', 'history'); refreshPage(false); return 'hiker://empty'; }), 'text_3'));

    var curList = tab === 'fav' ? favs : (tab === 'later' ? laters : his);
    if(!curList.length){
      d.push({ title: '这里还没有记录', desc: '在视频详情页点击「本地收藏」或观看视频后自动记录', col_type: 'long_text', url: 'hiker://empty' });
    }else{
      for(var k=0;k<curList.length;k++) d.push(detailCard(curList[k]));
    }
    setResult(d);
  };

  /* 12. Upgrade Settings Dashboard (Han1mePlus settings_dashboard.dart) */
  var origRenderSettings = HanimePages.renderSettings;
  if(typeof origRenderSettings === 'function'){
    HanimePages.renderSettings = function(d){
      if(Array.isArray(d)){
        var curMir = String(getItem(KEY_MIRROR, '') || '');
        var curQual = String(getItem(KEY_QUAL, 'auto') || 'auto');
        d.push(sec('Han1mePlus 增强设置', '镜像切换 · 默认画质 · 观影统计'));

        d.push(sec('镜像站点切换', '当前：' + (curMir || preferred)));
        for(var mi=0;mi<MIRRORS.length;mi++){
          var m = MIRRORS[mi];
          d.push(pill(m.label, curMir === m.host, $('#noLoading#').lazyRule(function(h){
            setItem('hanime_plus_mirror_v1', h);
            refreshPage(false);
            return 'toast://镜像已切换为：' + (h || 'hanime169.net');
          }, m.host)));
        }

        d.push(sec('默认播放画质偏好', '进入视频详情自动置顶首选画质'));
        for(var qi=0;qi<QUALITIES.length;qi++){
          var q = QUALITIES[qi];
          d.push(pill(q.label, curQual === q.val, $('#noLoading#').lazyRule(function(v, lbl){
            setItem('hanime_plus_quality_v1', v);
            refreshPage(false);
            return 'toast://已设为：' + lbl;
          }, q.val, q.label)));
        }

        d.push({ title: '📊 观影统计与本地片库', desc: '查看最常看标签、本地收藏、稍后再看与观看历史', col_type: 'text_1', url: route('hanimeStats', {}) });
        d.push({ title: '清空搜索历史', col_type: 'text_2', url: $('#noLoading#').lazyRule(function(){ $.require('hanime').plusClearLocal('search'); return 'toast://搜索历史已清空'; }) });
        d.push({ title: '清空本地观看历史', col_type: 'text_2', url: $('#noLoading#').lazyRule(function(){ $.require('hanime').plusClearLocal('history'); return 'toast://本地观看历史已清空'; }) });
      }
      var ret = origRenderSettings.apply(this, arguments);
      if(Array.isArray(d)){
        d.push({ title: 'Tiankong 本地运行状态 · ' + PLUS_VER, desc: 'Build ' + PLUS_BUILD + ' · Han1mePlus 增强版 · 已内联 90 个模块（零 GitHub 代码/SVG 加载）\n目录：' + PLUS_CORE, col_type: 'long_text', url: 'hiker://empty' });
        d.push({ title: '本地程序安装 / 修复', desc: '重新校验并修复本地 main.js，保留账号、收藏与观看记录', col_type: 'text_1', url: 'hiker://page/ruleRepoUpdate?rule=&simple=true' });
      }
      return ret;
    };
  }

  /* Export helper hooks for lazyRule callbacks */
  HanimePages.plusLocalIcon = localIcon;
  HanimePages.plusCatalog = PLUS_CAT;
  HanimePages.plusToggleLocal = function(kind, obj){
    return toggleLocalList(kind === 'later' ? KEY_LOCAL_LATER : KEY_LOCAL_FAV, obj);
  };
  HanimePages.plusClearLocal = clearLocalStore;
  HanimePages.plusMirrors = MIRRORS;
})();


return HanimePages;

})()
