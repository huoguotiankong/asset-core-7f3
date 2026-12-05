/* Tiankong 夜社短剧 Local-First Test 0.2.0-test.1 (Build 10201) */

(function(){

/* module: protocol (apps/video/yeshe/releases/0.1.0-test.5/protocol.js) */
/* 夜社短剧 Protocol 0.1.0-test.5 */
var YesheProtocol=(function(){
  var VERSION='0.1.0-test.5',BUILD=10105;
  var UA='Mozilla/5.0 (Linux; Android 16) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Mobile Safari/537.36';
  var SEED='https://xn--f562sym-ph2mz2penax520c.baitasi.org';
  var LANDING='https://yeshe.tv/';
  var DISCOVERY='https://ysurl.win/755WwN';
  var HOST_KEY='yeshe_last_good_origin_v2',DIAG_KEY='yeshe_protocol_diag_v2',NAV_KEY='yeshe_nav_cache_v2';
  function s(v){return v==null?'':String(v);}
  function trim(v){return s(v).replace(/^\s+|\s+$/g,'');}
  function decode(v){return s(v).replace(/\\u0026/ig,'&').replace(/\\\//g,'/').replace(/&amp;/ig,'&').replace(/&quot;/ig,'"').replace(/&#39;|&apos;|&#x27;/ig,"'").replace(/&nbsp;/ig,' ').replace(/&lt;/ig,'<').replace(/&gt;/ig,'>');}
  function clean(v){return trim(decode(s(v).replace(/<br\s*\/?\s*>/ig,' ').replace(/<script\b[\s\S]*?<\/script>/ig,' ').replace(/<style\b[\s\S]*?<\/style>/ig,' ').replace(/<[^>]+>/g,' ')).replace(/\s+/g,' '));}
  function saveDiag(o){try{o=o||{};o.time=new Date().getTime();o.version=VERSION;o.build=BUILD;setItem(DIAG_KEY,JSON.stringify(o));}catch(e){}}
  function diag(){try{return JSON.parse(getItem(DIAG_KEY,'{}')||'{}');}catch(e){return{};}}
  function origin(u){var m=s(u).match(/^(https?:\/\/[^\/]+)/i);return m?m[1]:'';}
  function isHttp(u){return /^https?:\/\//i.test(s(u));}
  function abs(u,base){
    u=trim(decode(u));base=trim(base);
    if(!u||/^javascript:|^#/.test(u))return'';
    if(isHttp(u))return u;if(/^\/\//.test(u))return'https:'+u;
    var o=origin(base)||SEED;if(u.charAt(0)==='/')return o+u;
    if(u.charAt(0)==='?')return s(base).replace(/[?#].*$/,'')+u;
    return s(base||o+'/').replace(/[?#].*$/,'').replace(/[^\/]*$/,'')+u;
  }
  function parsePack(raw){
    var text=s(raw),o=null;try{o=JSON.parse(text);}catch(e){}
    if(o&&typeof o==='object'&&(o.body!=null||o.statusCode!=null||o.headers!=null))return{body:s(o.body),status:Number(o.statusCode||o.status||200)||200,headers:o.headers||{}};
    return{body:text,status:200,headers:{}};
  }
  function header(h,name){
    var k,v,l=String(name||'').toLowerCase();
    if(h&&typeof h==='object')for(k in h)if(String(k).toLowerCase()===l){v=h[k];return Array.isArray(v)?s(v[0]):s(v);}
    h=s(h);var m=h.match(new RegExp('(?:^|\\n)'+name+'\\s*:\\s*([^\\r\\n]+)','i'));return m?trim(m[1]):'';
  }
  function looksHtml(h){h=s(h);if(h.length<300)return false;if(/just a moment|cf-chl-|captcha|checking your browser/i.test(h)&&h.length<8000)return false;return /<!doctype|<html\b|<body\b|<div\b|<a\b/i.test(h);}
  function fetchDirect(url,opt){
    opt=opt||{};var hs={'User-Agent':UA,'Accept':'text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8','Accept-Language':'zh-CN,zh;q=0.9'},k;
    if(opt.referer)hs.Referer=opt.referer;if(opt.headers)for(k in opt.headers)hs[k]=opt.headers[k];
    var cfg={headers:hs,timeout:Number(opt.timeout||10000),withHeaders:true,withStatusCode:true};
    if(opt.redirect===false)cfg.redirect=false;if(opt.method)cfg.method=opt.method;if(opt.body!=null)cfg.body=opt.body;
    return parsePack(fetch(url,cfg));
  }
  function fetchBrowser(url,opt){
    opt=opt||{};var h='';
    try{h=s(fetchCodeByWebView(url,{timeout:Number(opt.timeout||12000),checkJs:'document.body&&document.body.innerHTML&&document.body.innerHTML.length>200'}));}catch(e){return{body:'',status:598,headers:{},error:s(e.message||e)};}
    return{body:h,status:h?200:598,headers:{},browser:true};
  }
  function rawHtml(url,opt){
    opt=opt||{};var p=null,err='';
    try{p=fetchDirect(url,opt);}catch(e){p={body:'',status:599,headers:{}};err=s(e.message||e);}
    if(looksHtml(p.body))return{body:p.body,status:p.status,headers:p.headers,transport:'direct',url:url};
    if(opt.browser!==false){
      var b=fetchBrowser(url,opt);if(looksHtml(b.body))return{body:b.body,status:b.status,headers:b.headers,transport:'webview',url:url};
      if(b.error)err=(err?err+' | ':'')+b.error;
    }
    return{body:p&&p.body||'',status:p&&p.status||599,headers:p&&p.headers||{},transport:'direct',url:url,error:err||'响应不是可解析 HTML'};
  }
  function testOrigin(o){if(!isHttp(o))return false;var r=rawHtml(o+'/type/13.html?chl=yeshetv',{timeout:7000});return looksHtml(r.body);}
  function redirectOrigin(){try{var p=fetchDirect(DISCOVERY,{redirect:false,timeout:6500}),loc=header(p.headers,'location');return origin(loc);}catch(e){return'';}}
  function discover(force){
    var cached=trim(getItem(HOST_KEY,'')),candidates=[],seen={},i,o,rd;
    if(!force&&cached)return cached;
    rd=redirectOrigin();if(rd)candidates.push(rd);if(cached)candidates.push(cached);candidates.push(SEED);
    for(i=0;i<candidates.length;i++){o=trim(candidates[i]);if(!o||seen[o])continue;seen[o]=1;if(testOrigin(o)){setItem(HOST_KEY,o);saveDiag({ok:true,stage:'DISCOVER',host:o,source:o===rd?'shortlink':o===SEED?'seed':'cache'});return o;}}
    o=cached||SEED;setItem(HOST_KEY,o);saveDiag({ok:false,stage:'DISCOVER_FALLBACK',host:o,error:'候选线路探测失败，保留可恢复入口'});return o;
  }
  function requestUrl(url,opt){
    opt=opt||{};var base=discover(false),u=abs(url,base),r=rawHtml(u,opt),newHost='';
    if(looksHtml(r.body)||opt.allowNonHtml){saveDiag({ok:true,stage:'REQUEST',url:u,status:r.status,host:origin(u),transport:r.transport,len:s(r.body).length});return r;}
    if(origin(u)===base){newHost=discover(true);if(newHost&&newHost!==base){u=newHost+s(u).substring(base.length);r=rawHtml(u,opt);}}
    saveDiag({ok:looksHtml(r.body),stage:'REQUEST_FAIL',url:u,status:r.status,host:origin(u),transport:r.transport,len:s(r.body).length,error:r.error||'HTML 不可解析'});return r;
  }
  function requestPath(path,opt){return requestUrl(abs(path,discover(false)),opt);}
  function attr(tag,name){var m=s(tag).match(new RegExp('(?:^|\\s)'+name+'\\s*=\\s*["\\\']([^"\\\']*)["\\\']','i'));return m?decode(m[1]):'';}
  function firstImage(raw,base){
    var re=/<img\b([^>]*)>/ig,m,u='';while((m=re.exec(s(raw)))){u=attr(m[1],'data-original')||attr(m[1],'data-src')||attr(m[1],'data-lazy-src')||attr(m[1],'data-echo')||attr(m[1],'src');u=abs(u,base);if(u&&!/(logo|favicon|icon[-_.]|avatar|loading|placeholder|banner|(?:^|\/)(?:ad|ads)(?:\/|[_.-])|qrcode)/i.test(u))return u;}return'';
  }
  function anchors(html,base){
    var re=/<a\b([^>]*)href\s*=\s*["']([^"']+)["']([^>]*)>([\s\S]*?)<\/a>/ig,m,out=[],seen={},u,n,at;
    while((m=re.exec(s(html)))&&out.length<1800){u=abs(m[2],base);if(!u||seen[u])continue;at=m[1]+' '+m[3];n=clean(attr(at,'title')||attr(at,'aria-label')||m[4]);if(!n)n=clean(attr((m[4].match(/<img\b([^>]*)>/i)||[])[1]||'','alt'));seen[u]=1;out.push({href:u,text:n,title:n,img:firstImage(m[4],base),raw:m[0]});}
    return out;
  }
  function cards(html,base){
    var re=/<a\b([^>]*)href\s*=\s*["']([^"']+)["']([^>]*)>([\s\S]*?)<\/a>/ig,m,out=[],seen={},u,at,title,img,desc,inner,ctx,dm;
    while((m=re.exec(s(html)))&&out.length<160){
      u=abs(m[2],base);if(!u||seen[u]||/login|register|logout|javascript:|\/type\/|\/category\/|\/search(?:\/|\.)|\/tag\/|\/actor\//i.test(u))continue;
      inner=m[4];img=firstImage(inner,base);if(!img)continue;at=m[1]+' '+m[3];title=clean(attr(at,'title')||attr(at,'aria-label')||attr((inner.match(/<img\b([^>]*)>/i)||[])[1]||'','alt'));if(!title)title=clean(inner);if(title.length<2||title.length>120)continue;
      ctx=s(html).substring(Math.max(0,m.index-300),Math.min(s(html).length,m.index+m[0].length+500));desc='';dm=ctx.match(/(?:更新至|共|第)\s*\d+\s*(?:集|话|章)|\d+\s*(?:小时前|分钟前|天前)|\d+(?:\.\d+)?[kKwW万]?\s*(?:播放|观看|人气)?/);if(dm)desc=clean(dm[0]);
      seen[u]=1;out.push({url:u,title:title,cover:img,desc:desc});
    }
    return out;
  }
  function nav(html,base){
    var as=anchors(html,base),map={},all=[],i,a,n,re=/(\/type\/|\/filter\/|\/list\/|\/category\/|\/class\/|[?&](?:type|tid|cat|category|class)=)/i;
    for(i=0;i<as.length;i++){
      a=as[i];n=clean(a.text||a.title);
      if(!n||n.length>24||!re.test(a.href))continue;
      if(!map[n])map[n]=a.href;
      all.push({name:n,url:a.href});
    }
    var er=/<[^>]+(?:data-href|data-url)\s*=\s*["']([^"']+)["'][^>]*>([\s\S]*?)<\/[^>]+>/ig,m,u,t,seen={};
    while((m=er.exec(s(html)))&&all.length<500){
      u=abs(m[1],base);t=clean(m[2]);
      if(!u||!t||t.length>24||!re.test(u)||seen[u])continue;
      seen[u]=1;if(!map[t])map[t]=u;all.push({name:t,url:u});
    }
    return{map:map,all:all};
  }
  function navCached(force){
    var now=new Date().getTime(),old=null,base=discover(false),urls=[base+'/',base+'/type/13.html?chl=yeshetv',base+'/filter/13.html?chl=yeshetv'],map={},all=[],seen={},i,r,n,j,x,transport=[],total=0;
    if(!force){try{old=JSON.parse(getItem(NAV_KEY,'{}')||'{}');}catch(e){}if(old&&old.host===base&&now-Number(old.time||0)<21600000&&old.map)return old;}
    for(i=0;i<urls.length;i++){
      r=requestUrl(urls[i],{timeout:9000});
      if(!looksHtml(r.body))continue;
      transport.push(r.transport||'direct');total+=s(r.body).length;n=nav(r.body,urls[i]);
      for(j=0;j<n.all.length;j++){x=n.all[j];if(!map[x.name])map[x.name]=x.url;if(!seen[x.url]){seen[x.url]=1;all.push(x);}}
    }
    var obj={map:map,all:all,host:base,time:now,transport:transport.join('+'),len:total};
    try{setItem(NAV_KEY,JSON.stringify(obj));}catch(e2){}
    saveDiag({ok:all.length>0,stage:'NAV',host:base,transport:obj.transport,len:total,count:all.length});
    return obj;
  }
  function metaVal(html,key){
    var kk=s(key).replace(/[.*+?^$()|[\]\\]/g,'\\$&'),m=s(html).match(new RegExp('<meta[^>]+(?:property|name)=["\\\']'+kk+'["\\\'][^>]+content=["\\\']([^"\\\']+)["\\\']','i'));if(!m)m=s(html).match(new RegExp('<meta[^>]+content=["\\\']([^"\\\']+)["\\\'][^>]+(?:property|name)=["\\\']'+kk+'["\\\']','i'));return m?decode(m[1]):'';
  }
  function meta(html,base){
    var title=metaVal(html,'og:title'),cover=metaVal(html,'og:image'),desc=metaVal(html,'description'),m;if(!title){m=s(html).match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);if(m)title=clean(m[1]);}if(!title){m=s(html).match(/<title[^>]*>([\s\S]*?)<\/title>/i);if(m)title=clean(m[1]);}if(!cover)cover=firstImage(html,base);return{title:clean(title).replace(/\s*[-_|].*夜社.*$/,''),cover:cover?abs(cover,base):'',desc:clean(desc)};
  }
  function episodes(html,base,current){
    var as=anchors(html,base),out=[],seen={},i,a,m,id='',cur=s(current).match(/\/play\/(\d+)\/(\d+)\/(\d+)\.html(?:[?#]|$)/i);
    if(cur)id=cur[1];
    for(i=0;i<as.length;i++){
      a=as[i];m=a.href.match(/\/play\/(\d+)\/(\d+)\/(\d+)\.html(?:[?#]|$)/i);
      if(!m)continue;if(id&&m[1]!==id)continue;
      var line=Number(m[2])||1,ep=Number(m[3])||1,key=m[1]+'|'+line+'|'+ep;
      if(seen[key])continue;seen[key]=1;
      out.push({id:m[1],line:line,episode:ep,title:'第'+ep+'集',url:a.href});
    }
    out.sort(function(x,y){if(x.line!==y.line)return x.line-y.line;return x.episode-y.episode;});
    return out;
  }
  function article(html){
    var sels=['.chapter-content','.novel-content','.article-content','#content','.content','.detail-content'],i,v='';for(i=0;i<sels.length;i++){try{v=pdfh(html,sels[i]+'&&Text');}catch(e){v='';}v=clean(v);if(v.length>120)return v;}return'';
  }
  function gallery(html,base){
    var re=/<img\b([^>]*)>/ig,m,out=[],seen={},u='';while((m=re.exec(s(html)))&&out.length<350){u=attr(m[1],'data-original')||attr(m[1],'data-src')||attr(m[1],'data-lazy-src')||attr(m[1],'data-echo')||attr(m[1],'src');u=abs(u,base);if(!u||seen[u]||/(logo|favicon|icon[-_.]|avatar|loading|placeholder|banner|(?:^|\/)(?:ad|ads)(?:\/|[_.-])|qrcode)/i.test(u))continue;seen[u]=1;out.push(u);}return out;
  }
  function loginUrl(){var n=navCached(false),keys=['登录','登陆','用户登录','会员登录'],i,k;for(i=0;i<keys.length;i++){k=keys[i];if(n.map[k])return n.map[k];}return discover(false)+'/user/login.html';}
  return{version:VERSION,build:BUILD,ua:UA,seed:SEED,landing:LANDING,discovery:DISCOVERY,diagKey:DIAG_KEY,discover:discover,requestUrl:requestUrl,requestPath:requestPath,abs:abs,clean:clean,cards:cards,anchors:anchors,nav:nav,navCached:navCached,meta:meta,episodes:episodes,article:article,gallery:gallery,loginUrl:loginUrl,diag:diag,saveDiag:saveDiag,looksHtml:looksHtml};
})();

/* module: provider (apps/video/yeshe/releases/0.1.0-test.6/provider.js) */
/* 夜社短剧 Provider 0.1.0-test.6 */
var YesheProvider=(function(){
  var P=YesheProtocol,VERSION='0.1.0-test.6',BUILD=10106;
  var PAGER_KEY='yeshe_pager_mode_v2',SEARCH_KEY='yeshe_search_route_v2';
  var GROUPS=[
    {id:'video',name:'视频',items:['AI短剧','擦边短剧','国产视频','日本AV','欧美无码','韩国BJ']},
    {id:'anime',name:'动漫',items:['同人作品','动画卡通','3D动漫','中文动漫','里番','泡面番']},
    {id:'audio',name:'有声',items:['有声小说','淫词艳曲','激情强麦']},
    {id:'comic',name:'漫画',items:['韩国H漫','日本H漫','3D漫画']},
    {id:'photo',name:'写真',items:['素人系列','网红COS','机构套图','内购私拍','各国套图']},
    {id:'novel',name:'小说',items:['都市生活','学生校园','家庭乱伦','玄幻武侠','同人改编']}
  ];
  var SHORT_TABS=[
    {id:'hot',name:'热播',tid:''},{id:'yanqing',name:'言情',tid:'yanqing'},{id:'dushi',name:'都市',tid:'dushi'},
    {id:'guzhuang',name:'古装',tid:'guzhuang'},{id:'chuanyue',name:'穿越',tid:'chuanyue'},{id:'chongsheng',name:'重生',tid:'chongsheng'},
    {id:'nixi',name:'逆袭',tid:'nixi'},{id:'tianchong',name:'甜宠',tid:'tianchong'},{id:'xuanyi',name:'悬疑',tid:'xuanyi'}
  ];
  function s(v){return v==null?'':String(v);}
  function trim(v){return s(v).replace(/^\s+|\s+$/g,'');}
  function norm(v){return P.clean(v).toLowerCase().replace(/[\s·•|｜\-—_\/\\:：，,。.!！?？()（）【】\[\]]+/g,'');}
  function pageNo(){var p=1;try{p=Number(MY_PAGE||1)||1;}catch(e){p=1;}return p<1?1:p;}
  function shortUrl(tid){var u=P.discover(false)+'/type/13.html?chl=yeshetv';if(tid)u+='&tid='+encodeURIComponent(tid);return u;}
  function kindPlayable(k){return k==='video'||k==='anime'||k==='audio';}
  function pageCandidates(base,page){
    if(page<=1)return[base];var a=[],mode=getItem(PAGER_KEY,''),u=s(base),q='',main=u,m;
    m=u.match(/([?#].*)$/);if(m){q=m[1];main=u.substring(0,u.length-q.length);}
    function byMode(x){
      if(x==='dash'&&/\.html$/i.test(main))return main.replace(/\.html$/i,'-'+page+'.html')+q;
      if(x==='query')return u+(u.indexOf('?')>=0?'&':'?')+'page='+page;
      if(x==='slash')return main.replace(/\/$/,'')+'/'+page+q;
      return'';
    }
    if(mode&&byMode(mode))a.push(byMode(mode));
    if(/\.html$/i.test(main))a.push(main.replace(/\.html$/i,'-'+page+'.html')+q);
    a.push(u+(u.indexOf('?')>=0?'&':'?')+'page='+page);
    a.push(main.replace(/\/$/,'')+'/'+page+q);
    return a;
  }
  function detectMode(base,chosen,page){
    if(page<=1)return;var main=s(base).replace(/([?#].*)$/,'');
    if(chosen.indexOf('page='+page)>=0)setItem(PAGER_KEY,'query');
    else if(new RegExp('-'+page+'\\.html(?:[?#]|$)','i').test(chosen))setItem(PAGER_KEY,'dash');
    else if(new RegExp('/'+page+'(?:[?#]|$)').test(chosen))setItem(PAGER_KEY,'slash');
  }
  function tagItems(items,kind){for(var i=0;i<(items||[]).length;i++)items[i].kind=kind||items[i].kind||'';return items||[];}
  function feed(base,page,kind){
    page=Number(page||1)||1;var cs=pageCandidates(base,page),best={items:[],url:cs[0],html:'',kind:kind||''},i,p,it;
    for(i=0;i<cs.length&&i<3;i++){
      p=P.requestUrl(cs[i],{timeout:10000});it=tagItems(P.cards(p.body,cs[i]),kind);
      if(it.length>best.items.length)best={items:it,url:cs[i],html:p.body,kind:kind||''};
      if(it.length>=6){detectMode(base,cs[i],page);break;}
    }
    return best;
  }
  function home(tab,page){
    var tid='',i;tab=s(tab||'hot');
    for(i=0;i<SHORT_TABS.length;i++)if(SHORT_TABS[i].id===tab){tid=SHORT_TABS[i].tid;break;}
    var r=feed(shortUrl(tid),page||pageNo(),'video');r.tab=tab;r.tabs=SHORT_TABS;return r;
  }
  function navIndex(nav){
    var byNorm={},all=nav.all||[],i,k;
    for(i=0;i<all.length;i++){k=norm(all[i].name);if(k&&!byNorm[k])byNorm[k]=all[i].url;}
    return byNorm;
  }
  function resolveCategory(name,nav){
    name=P.clean(name);if(!name)return'';
    if(name==='AI短剧'||name==='短剧'||name==='热播短剧')return shortUrl('');
    var map=nav.map||{},idx=navIndex(nav),n=norm(name),i,x,k,best='';
    if(map[name])return map[name];
    if(idx[n])return idx[n];
    for(i=0;i<(nav.all||[]).length;i++){
      x=nav.all[i];k=norm(x.name);
      if(!k||k.length<2)continue;
      if(k===n)return x.url;
      if((k.indexOf(n)>=0||n.indexOf(k)>=0)&&(!best||Math.abs(k.length-n.length)<best.diff))best={url:x.url,diff:Math.abs(k.length-n.length)};
    }
    return best&&best.url?best.url:'';
  }
  function detailKind(groupId){
    if(groupId==='comic')return'comic';
    if(groupId==='novel')return'novel';
    return'video';
  }
  function catalog(){
    var n=P.navCached(false),groups=[],i,j,g,x,url,used={},extras=[];
    for(i=0;i<GROUPS.length;i++){
      g={id:GROUPS[i].id,name:GROUPS[i].name,items:[]};
      for(j=0;j<GROUPS[i].items.length;j++){
        x=GROUPS[i].items[j];url=resolveCategory(x,n);
        g.items.push({name:x,url:url,kind:detailKind(GROUPS[i].id),group:GROUPS[i].id,available:!!url});
        if(url)used[url]=1;
      }
      groups.push(g);
    }
    for(i=0;i<(n.all||[]).length;i++){
      x=n.all[i];if(!x.url||used[x.url]||!x.name||x.name.length>14||/首页|更多|全部|登录|注册/i.test(x.name))continue;
      extras.push({name:x.name,url:x.url,kind:'unknown',group:'dynamic',available:true});used[x.url]=1;
    }
    return{groups:groups,extras:extras,host:n.host||P.discover(false),navCount:(n.all||[]).length,transport:n.transport||'',htmlLen:n.len||0};
  }
  function category(name,url,page,kind){
    name=P.clean(name);url=trim(url);kind=trim(kind)||'unknown';
    if(!url){var n=P.navCached(true);url=resolveCategory(name,n);}
    if(!url)return{items:[],url:'',html:'',error:'当前线路未解析到“'+name+'”的真实分类地址',kind:kind};
    var r=feed(url,page||pageNo(),kind);r.name=name;r.kind=kind;return r;
  }
  function formInfo(html,base){
    var forms=[],i,f,action='',name='';try{forms=pdfa(html,'form')||[];}catch(e){}
    for(i=0;i<forms.length;i++){
      f=s(forms[i]);if(!/(搜索|search|keyword|\bwd\b|name=["'](?:wd|keyword|key|q)["'])/i.test(f))continue;
      action=(f.match(/action\s*=\s*["']([^"']+)["']/i)||[])[1]||'';
      name=(f.match(/name\s*=\s*["'](wd|keyword|key|q)["']/i)||[])[1]||'wd';
      if(action)return{action:P.abs(action,base),name:name};
    }
    return null;
  }
  function searchCandidates(keyword){
    var host=P.discover(false),root=P.requestUrl(host+'/',{timeout:8000}).body,fi=formInfo(root,host),saved=getItem(SEARCH_KEY,''),a=[],enc=encodeURIComponent(keyword);
    if(saved)try{a.push(saved.replace('{kw}',enc));}catch(e){}
    if(fi)a.push(fi.action+(fi.action.indexOf('?')>=0?'&':'?')+fi.name+'='+enc);
    a.push(host+'/search/-------------.html?wd='+enc);
    a.push(host+'/search.html?wd='+enc);
    a.push(host+'/?s='+enc);
    return a;
  }
  function saveSearchTemplate(url,keyword){try{var enc=encodeURIComponent(keyword);if(enc&&url.indexOf(enc)>=0)setItem(SEARCH_KEY,url.replace(enc,'{kw}'));}catch(e){}}
  function search(keyword,page){
    keyword=trim(keyword);if(!keyword)return{items:[],url:'',html:'',error:''};
    var cs=searchCandidates(keyword),best={items:[],url:cs[0],html:''},i,r,p,it;
    for(i=0;i<cs.length&&i<4;i++){
      r=cs[i];
      if((page||pageNo())>1){p=feed(r,page||pageNo(),'unknown');it=p.items;}
      else{p=P.requestUrl(r,{timeout:10000});it=tagItems(P.cards(p.body,r),'unknown');p={items:it,url:r,html:p.body};}
      if(it.length>best.items.length)best=p;
      if(it.length>=3){saveSearchTemplate(r,keyword);break;}
    }
    best.keyword=keyword;return best;
  }
  function relatedCards(html,url,kind){
    var all=P.cards(html,url),cur=s(url),out=[],i;
    for(i=0;i<all.length&&out.length<18;i++)if(all[i].url!==cur){all[i].kind=kind||'unknown';out.push(all[i]);}
    return out;
  }
  function chapterLinks(html,url){
    var as=P.anchors(html,url),out=[],seen={},i,a;
    for(i=0;i<as.length&&out.length<300;i++){
      a=as[i];if(!/(\/read\/|\/chapter\/|\/novel\/read|\/book\/read)/i.test(a.href)||seen[a.href])continue;
      seen[a.href]=1;out.push({title:a.text||('章节'+(out.length+1)),url:a.href});
    }
    return out;
  }
  function summary(metaDesc,seedDesc){
    var x=P.clean(seedDesc)||P.clean(metaDesc)||'';
    x=x.replace(/为保证正常访问[\s\S]*$/,'').replace(/推荐使用(?:Chrome|Edge|Safari)[\s\S]*$/i,'');
    if(/^\d{1,4}$/.test(x))x='';
    if(x.length>260)x=x.substring(0,260)+'…';
    return x;
  }
  function detail(url,seed){
    url=trim(url);seed=seed||{};
    var p=P.requestUrl(url,{timeout:11000}),html=p.body,m=P.meta(html,url),hint=trim(seed.kind)||'unknown';
    var title=P.clean(seed.title)||P.clean(m.title)||'夜社内容';
    if(/^(夜社|夜社短剧|首页|详情)$/i.test(title)&&seed.title)title=P.clean(seed.title);
    var cover=P.clean(seed.cover)||P.clean(m.cover),desc=summary(m.desc,seed.desc);
    var eps=[],chapters=[],article='',gallery=[],kind=hint,related=[];
    if(kindPlayable(kind)||/\/play\/\d+\/\d+\/\d+\.html/i.test(url)){
      kind='video';
      eps=P.episodes(html,url,url);
      related=relatedCards(html,url,'video');
    }else if(kind==='comic'){
      gallery=P.gallery(html,url);
      if(cover){var cg=[];for(var gi=0;gi<gallery.length;gi++)if(gallery[gi]!==cover)cg.push(gallery[gi]);if(cg.length>=3)gallery=cg;}
      related=relatedCards(html,url,'comic');
    }else if(kind==='novel'){
      chapters=chapterLinks(html,url);article=P.article(html);related=relatedCards(html,url,kind);
    }else{
      eps=P.episodes(html,url,url);
      if(eps.length){kind='video';related=relatedCards(html,url,'video');}
      else{
        gallery=P.gallery(html,url);
        if(gallery.length>=5){kind='gallery';related=relatedCards(html,url,'gallery');}
        else{
          chapters=chapterLinks(html,url);
          if(chapters.length){kind='novel';article=P.article(html);}
          else{article=P.article(html);kind=article.length>120?'text':'unknown';}
          related=relatedCards(html,url,kind);
        }
      }
    }
    return{url:url,title:title,cover:cover,desc:desc,kind:kind,episodes:eps,chapters:chapters,article:article,gallery:gallery,related:related,html:html,status:p.status};
  }
  function toolLinks(){
    var n=P.navCached(false),as=n.all||[],want=['红灯秘境','每日签到','签到','闲聊吹水','登录','登陆'],out=[],seen={},i,j,a;
    for(i=0;i<want.length;i++)for(j=0;j<as.length;j++){a=as[j];if((a.name===want[i]||a.name.indexOf(want[i])>=0)&&!seen[a.url]){seen[a.url]=1;out.push(a);break;}}
    return out;
  }
  return{version:VERSION,build:BUILD,groups:GROUPS,shortTabs:SHORT_TABS,pageNo:pageNo,shortUrl:shortUrl,home:home,catalog:catalog,category:category,search:search,detail:detail,toolLinks:toolLinks,resolveCategory:resolveCategory};
})();

/* module: playback (apps/video/yeshe/releases/0.1.0-test.1/playback.js) */
/* 夜社短剧 PlaybackAdapter 0.1.0-test.1 */
var YeshePlayback=(function(){
  var P=YesheProtocol,VERSION='0.1.0-test.1',BUILD=10101,DIAG='yeshe_play_diag_v1',FALLBACK='yeshe_play_fallback_v1';
  function s(v){return v==null?'':String(v);}
  function save(o){try{o=o||{};o.time=new Date().getTime();setItem(DIAG,JSON.stringify(o));}catch(e){}}
  function diag(){try{return JSON.parse(getItem(DIAG,'{}')||'{}');}catch(e){return{};}}
  function decodeEntities(v){return s(v).replace(/&amp;/ig,'&').replace(/&quot;/ig,'"').replace(/&#39;/ig,"'").replace(/\\\//g,'/').replace(/\\u0026/ig,'&').replace(/\\u003d/ig,'=').replace(/\\u002f/ig,'/');}
  function isMedia(u){return /\.(m3u8|mp4|m4v|mp3|m4a|aac|flac|ts)(?:[?#]|$)/i.test(s(u));}
  function normal(u,base){u=decodeEntities(u).replace(/^['"]|['"]$/g,'');if(!u)return'';try{u=decodeURIComponent(u);}catch(e){}return P.abs(u,base);}
  function attr(html,name){var m=s(html).match(new RegExp('\\b'+name+'\\s*=\\s*["\\\']([^"\\\']+)["\\\']','i'));return m?m[1]:'';}
  function directTags(html,base){
    var out=[],seen={},m,u,re=/<(?:video|source|audio)\b[^>]*\bsrc\s*=\s*["']([^"']+)["'][^>]*>/ig;
    while((m=re.exec(s(html)))!==null&&out.length<8){u=normal(m[1],base);if(u&&isMedia(u)&&!seen[u]){seen[u]=1;out.push(u);}}
    re=/(https?:\\?\/\\?\/[A-Za-z0-9._~%\-/?:#\[\]@!$&'()*+,;=]+?\.(?:m3u8|mp4|m4v|mp3|m4a|aac|flac)(?:\?[^"'<>\\s\\]*)?)/ig;
    while((m=re.exec(s(html)))!==null&&out.length<8){u=normal(m[1],base);if(u&&!seen[u]){seen[u]=1;out.push(u);}}
    return out;
  }
  function objectAfter(text,marker){
    text=s(text);var p=text.indexOf(marker),start=-1,i,ch,depth=0,quote='',esc=false;if(p<0)return'';
    for(i=p+marker.length;i<text.length;i++){ch=text.charAt(i);if(ch==='{'){start=i;break;}}if(start<0)return'';
    for(i=start;i<text.length;i++){ch=text.charAt(i);if(quote){if(esc){esc=false;continue;}if(ch==='\\'){esc=true;continue;}if(ch===quote)quote='';continue;}if(ch==='"'||ch==="'"){quote=ch;continue;}if(ch==='{')depth++;else if(ch==='}'){depth--;if(depth===0)return text.substring(start,i+1);}}
    return'';
  }
  function decodePlayerUrl(o,base){
    if(!o||!o.url)return'';var u=s(o.url),enc=Number(o.encrypt||0)||0;
    try{if(enc===1)u=unescape(u);else if(enc===2){try{u=base64Decode(u);}catch(e){}u=unescape(u);}}catch(ignore){}
    return normal(u,base);
  }
  function playerObject(html,base){
    var markers=['var player_aaaa','player_aaaa','var player_data','player_data'],i,obj='',o=null,u='';
    for(i=0;i<markers.length;i++){obj=objectAfter(html,markers[i]);if(!obj)continue;try{o=JSON.parse(obj);}catch(e){o=null;}if(o){u=decodePlayerUrl(o,base);if(u)return{url:u,raw:o,route:'player-json'};}}
    return null;
  }
  function iframe(html,base){var re=/<iframe\b[^>]*\bsrc\s*=\s*["']([^"']+)["'][^>]*>/i,m=s(html).match(re);return m?P.abs(decodeEntities(m[1]),base):'';}
  function resolvePage(url,allowIframe){
    var p=P.requestUrl(url,{timeout:11000}),html=s(p.body),arr=directTags(html,url),po=null,fr='',p2=null,arr2=[];
    if(arr.length)return{ok:true,url:arr[0],route:'source-tag',page:url,status:p.status};
    po=playerObject(html,url);if(po&&po.url&&isMedia(po.url))return{ok:true,url:po.url,route:po.route,page:url,status:p.status};
    if(allowIframe!==false){fr=iframe(html,url);if(fr&&fr!==url){try{p2=P.requestUrl(fr,{timeout:9000});arr2=directTags(p2.body,fr);if(arr2.length)return{ok:true,url:arr2[0],route:'iframe-source',page:url,iframe:fr,status:p2.status};po=playerObject(p2.body,fr);if(po&&po.url&&isMedia(po.url))return{ok:true,url:po.url,route:'iframe-player-json',page:url,iframe:fr,status:p2.status};}catch(e){}}}
    return{ok:false,page:url,status:p.status,error:'未解析到结构化媒体地址'};
  }
  function headerSuffix(url,referer){
    var vals=['User-Agent@'+s(P.ua).replace(/;/g,'；；'),'Referer@'+s(referer).replace(/;/g,'；；')],ck='';try{ck=s(getCookie(P.discover(false))||'');}catch(e){}if(ck)vals.push('Cookie@'+ck.replace(/;/g,'；；'));
    return url+';{'+vals.join('&&')+'}';
  }
  function play(url){
    url=s(url).replace(/^\s+|\s+$/g,'');if(!url)return'toast://缺少播放地址';
    try{
      var r=resolvePage(url,true);if(r.ok){save({ok:true,stage:'READY',route:r.route,page:url,mediaHost:(r.url.match(/^(https?:\/\/[^\/]+)/)||[])[1]||'',status:r.status});return headerSuffix(r.url,r.iframe||url);}
      var fb=getItem(FALLBACK,'sniff');save({ok:false,stage:'SOURCE_PARSE',route:fb,page:url,status:r.status,error:r.error});
      if(fb==='web')return'web://'+url;
      if(fb==='none')return'toast://未解析到直链，已记录播放诊断';
      return'video://'+url;
    }catch(e){save({ok:false,stage:'PLAY_ERROR',route:'exception',page:url,error:s(e.message||e)});return'toast://播放解析失败：'+s(e.message||e);}
  }
  return{version:VERSION,build:BUILD,diagKey:DIAG,fallbackKey:FALLBACK,diag:diag,play:play,resolvePage:resolvePage};
})();

/* module: runtime (apps/video/yeshe/releases/0.1.0-test.6/runtime.js) */
/* 夜社短剧 Runtime/UI 0.1.0-test.6 */
var YesheRemoteRuntime=(function(){
  var VERSION='0.1.0-test.6',BUILD=10106,P=YesheProtocol,D=YesheProvider,PB=YeshePlayback;
  var BOOT='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/yeshe/bootstrap_test_v6_b10106.js?v=10106';
  var ASSET='https://cdn.jsdelivr.net/gh/huoguotiankong/asset-core-7f3@main/apps/video/yeshe/assets/';
  var FAV='yeshe_favorites_v1',HIS='yeshe_history_v1',SH='yeshe_search_history_v1',TAB='yeshe_home_tab_v1',DETAIL_SEED='yeshe_detail_seed_v2',READER_PREFIX='yeshe_reader_seed_v1_';
  function s(v){return v==null?'':String(v);}
  function clean(v){return P.clean(v);}
  function arr(key){try{var a=JSON.parse(getItem(key,'[]')||'[]');return Array.isArray(a)?a:[];}catch(e){return[];}}
  function saveArr(key,a){try{setItem(key,JSON.stringify(a));}catch(e){}}
  function hash(v){v=s(v);var h=0,i;for(i=0;i<v.length;i++)h=((h<<5)-h+v.charCodeAt(i))|0;return Math.abs(h);}
  function upsert(key,o,limit){var a=arr(key),b=[],i;if(!o||!o.url)return a;b.push(o);for(i=0;i<a.length&&b.length<(limit||80);i++)if(a[i]&&a[i].url!==o.url)b.push(a[i]);saveArr(key,b);return b;}
  function remove(key,url){var a=arr(key),b=[],i;for(i=0;i<a.length;i++)if(a[i]&&a[i].url!==url)b.push(a[i]);saveArr(key,b);return b;}
  function isFav(url){var a=arr(FAV),i;for(i=0;i<a.length;i++)if(a[i]&&a[i].url===url)return true;return false;}
  function ruleTitle(){try{return MY_RULE&&MY_RULE.title?String(MY_RULE.title):'夜社短剧';}catch(e){return'夜社短剧';}}
  function param(name,def){var u='';try{u=s(MY_URL);}catch(e){}var m=u.match(new RegExp('[?&]'+name+'=([^&#]*)'));if(!m)return def===undefined?'':def;try{return decodeURIComponent(m[1]);}catch(e2){return m[1];}}
  function route(path,params){var u='hiker://page/'+path+'?rule=&simple=true',k;params=params||{};for(k in params)if(params[k]!=null&&s(params[k])!=='')u+='&'+encodeURIComponent(k)+'='+encodeURIComponent(s(params[k]));return u;}
  function image(u,ref){u=s(u);if(!u)return ASSET+'icon_v1.svg?v=10101';try{return u+'@headers='+JSON.stringify({'Referer':ref||P.discover(false)+'/', 'User-Agent':P.ua});}catch(e){return u;}}
  function icon(name){return ASSET+name+'_v1.svg?v=10101';}
  function banner(){return ASSET+'banner_v1.svg?v=10101';}
  function tint(title){return '▌'+title;}
  function pageTitle(t){try{setPageTitle(t);}catch(e){}}
  function lazyPlay(url){return $('').lazyRule(function(boot,u){require(boot,{headers:{'Cache-Control':'no-cache'}},10106);return YesheBoot.module().play(u);},BOOT,url);}
  function lazyFavorite(item){return $('').lazyRule(function(boot,j){require(boot,{headers:{'Cache-Control':'no-cache'}},10106);var m=YesheBoot.module(),o={};try{o=JSON.parse(j);}catch(e){}return m.toggleFavorite(o);},BOOT,JSON.stringify(item||{}));}
  function lazyTab(key,val){return $('').lazyRule(function(k,v){putMyVar(k,v);refreshPage(false);return'hiker://empty';},key,val);}
  function openDetail(x){
    x=x||{};var seed={url:s(x.url),title:clean(x.title),cover:s(x.cover),desc:clean(x.desc),kind:s(x.kind||'unknown')};
    return $('').lazyRule(function(j){
      var o={};try{o=JSON.parse(j);}catch(e){}
      if(!o.url)return'toast://详情地址无效';
      try{setItem('yeshe_detail_seed_v2',j);}catch(ignore){}
      return'hiker://page/yesheDetail?rule=&simple=true&yeshe_url='+encodeURIComponent(String(o.url));
    },JSON.stringify(seed));
  }
  function card(x,cls){
    x=x||{};return{title:clean(x.title)||'未命名内容',desc:clean(x.desc)||'点击查看详情',pic_url:image(x.cover,x.url),url:openDetail(x),col_type:'movie_3',extra:{id:'yeshe-card-'+hash(x.url),cls:cls||'yeshe-cards'}};
  }
  function cards(xs,cls){var o=[],i;for(i=0;i<(xs||[]).length;i++)o.push(card(xs[i],cls));return o;}
  function section(t,desc){return{title:t,desc:desc||'',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}};}
  function searchBox(){return{title:'搜索夜社内容',desc:'短剧、视频、动漫、漫画、写真、小说…',col_type:'input',url:"'hiker://page/yesheSearch?rule=&simple=true&kw='+encodeURIComponent(input)",extra:{id:'yeshe-search-input'}};}
  function shortcut(title,pic,url){return{title:title,pic_url:pic,col_type:'icon_small_4',url:url};}
  function home(){
    var page=D.pageNo(),tab=getMyVar(TAB,'hot'),head=[],r,i,t,items=[];
    if(page>1){r=D.home(tab,page);setResult(cards(r.items,'yeshe-home-feed'));return;}
    pageTitle('夜社短剧');
    head.push({title:'夜社短剧',desc:'短剧 · 视频 · 动漫 · 漫画 · 写真 · 小说\n最近更新与热门内容',pic_url:icon('icon'),url:route('yesheCatalog'),col_type:'movie_1_left_pic',extra:{id:'yeshe-home-banner',lineVisible:false}});
    head.push(searchBox());
    head.push(shortcut('分类大全',icon('category'),route('yesheCatalog')));
    head.push(shortcut('热门短剧',icon('hot'),route('yesheCategory',{yeshe_category_name:'短剧',yeshe_category_url:D.shortUrl(''),yeshe_kind:'video'})));
    head.push(shortcut('我的收藏',icon('favorite'),route('yesheFavorites')));
    head.push(shortcut('浏览历史',icon('history'),route('yesheHistory')));
    head.push({title:tint('短剧频道'),desc:'热门类型横向切换 · 同页刷新',col_type:'text_1',url:'hiker://empty'});
    for(i=0;i<D.shortTabs.length;i++){t=D.shortTabs[i];head.push({title:t.name,col_type:'scroll_button',url:lazyTab(TAB,t.id),extra:{backgroundColor:t.id===tab?'#E93650':'#F4F4F4',fontColor:t.id===tab?'#FFFFFF':'#333333'}});}
    head.push({title:'最近更新',desc:'当前：'+(function(){for(var j=0;j<D.shortTabs.length;j++)if(D.shortTabs[j].id===tab)return D.shortTabs[j].name;return'热播';})(),col_type:'text_1',url:route('yesheCategory',{yeshe_category_name:'短剧',yeshe_category_url:D.shortUrl((function(){for(var j=0;j<D.shortTabs.length;j++)if(D.shortTabs[j].id===tab)return D.shortTabs[j].tid;return'';})()),yeshe_kind:'video'}),extra:{id:'yeshe-home-anchor'}});
    head.push({title:'正在加载内容…',desc:'首次打开会解析当前可用线路',col_type:'text_1',url:'hiker://empty',extra:{id:'yeshe-home-loading'}});
    setResult(head);
    r=D.home(tab,1);items=cards(r.items,'yeshe-home-feed');
    try{deleteItem('yeshe-home-loading');if(items.length)addItemAfter('yeshe-home-anchor',items);else {var dg=P.diag();addItemAfter('yeshe-home-anchor',{title:'暂未解析到内容',desc:'阶段：'+s(dg.stage||'未知')+' · '+s(dg.transport||'')+' · HTML '+s(dg.len||0)+'。进入设置可刷新线路并查看完整诊断。',col_type:'text_1',url:route('yesheSettings')});}}catch(e){setResult(head.concat(items));}
  }
  function catalog(){
    pageTitle('分类大全');var c=D.catalog(),d=[],i,j,g,x,u;
    d.push(searchBox());
    d.push({title:tint('全站分类'),desc:'已从当前线路合并首页 / type / filter 导航 · 识别 '+c.navCount+' 个分类入口',col_type:'text_1',url:'hiker://empty'});
    for(i=0;i<c.groups.length;i++){
      g=c.groups[i];d.push({title:'▌'+g.name,desc:'',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});
      for(j=0;j<g.items.length;j++){
        x=g.items[j];
        u=x.available?route('yesheCategory',{yeshe_category_name:x.name,yeshe_category_url:x.url,yeshe_kind:x.kind}):'toast://当前线路暂未解析到“'+x.name+'”的真实分类地址';
        d.push({title:x.name+(x.available?'':' · 待解析'),col_type:'flex_button',url:u,extra:{backgroundColor:x.available?'#F6F6F7':'#F1F1F1',fontColor:x.available?'#333333':'#999999'}});
      }
    }
    if(c.extras.length){
      d.push({title:'更多动态分类',desc:'来自当前站点真实导航',col_type:'text_1',url:'hiker://empty'});
      for(i=0;i<c.extras.length&&i<36;i++){x=c.extras[i];d.push({title:x.name,col_type:'flex_button',url:route('yesheCategory',{yeshe_category_name:x.name,yeshe_category_url:x.url,yeshe_kind:x.kind||'unknown'})});}
    }
    setResult(d);
  }
  function category(){
    var name=param('yeshe_category_name')||'分类',url=param('yeshe_category_url')||'',kind=param('yeshe_kind')||'unknown',page=D.pageNo(),r=D.category(name,url,page,kind),d=[];
    if(page===1){pageTitle(name);d.push(searchBox());d.push({title:tint(name),desc:r.url?'当前线路真实分类 · 支持翻页':'真实分类地址尚未恢复',col_type:'text_1',url:'hiker://empty'});}
    if(r.error&&page===1){
      var dg=P.diag();
      d.push({title:'分类暂不可用',desc:r.error+'\n导航诊断：'+s(dg.stage||'')+' · count '+s(dg.count||0)+' · HTML '+s(dg.len||0),col_type:'text_1',url:route('yesheSettings')});
      setResult(d);return;
    }
    d=d.concat(cards(r.items,'yeshe-category-feed'));
    if(!r.items.length&&page===1)d.push({title:'当前分类没有解析到内容卡',desc:'分类 URL 已恢复，但列表 DOM 仍未命中。请把此页与设置诊断截图发回。',col_type:'text_1',url:route('yesheSettings')});
    setResult(d);
  }
  function search(){
    var kw=param('kw')||param('yeshe_kw')||'',page=D.pageNo(),d=[],r;if(page===1){pageTitle('搜索');d.push(searchBox());if(kw){var sh=arr(SH),b=[kw],i;for(i=0;i<sh.length&&b.length<20;i++)if(sh[i]!==kw)b.push(sh[i]);saveArr(SH,b);}else{var hs=arr(SH);if(hs.length){d.push(section('最近搜索','点词直接搜索'));for(var j=0;j<hs.length;j++)d.push({title:hs[j],col_type:'flex_button',url:route('yesheSearch',{kw:hs[j]})});}setResult(d);return;}}
    r=D.search(kw,page);if(page===1)d.push({title:tint('搜索：'+kw),desc:r.items.length?'已找到 '+r.items.length+' 个当前页结果':'正在使用站点搜索结构',col_type:'text_1',url:'hiker://empty'});d=d.concat(cards(r.items,'yeshe-search-feed'));if(!r.items.length&&page===1)d.push({title:'没有解析到结果',desc:'可能是站点搜索路由变化；设置页可查看最近协议诊断。',col_type:'text_1',url:route('yesheSettings')});setResult(d);
  }
  function detailSeed(url){
    var seed={};try{seed=JSON.parse(getItem(DETAIL_SEED,'{}')||'{}');}catch(e){seed={};}
    if(seed&&seed.url===url)return seed;
    return{url:url,title:param('yeshe_title')||'',cover:'',desc:'',kind:param('yeshe_kind')||'unknown'};
  }
  function detail(){
    var url=param('yeshe_url')||'',seed=detailSeed(url),o=D.detail(url,seed),d=[],i,lineMap={},lines=[],ln,key='yeshe_line_'+hash(url),sel='',ordKey='yeshe_order_'+hash(url),order=getMyVar(ordKey,'asc'),eps=[],chapters=o.chapters||[],playable=(o.kind==='video'||o.kind==='anime'||o.kind==='audio');
    pageTitle(o.title||'内容详情');
    upsert(HIS,{url:o.url,title:o.title,cover:o.cover,desc:o.desc,kind:o.kind,time:new Date().getTime()},100);

    d.push({title:o.title||'夜社内容',desc:(o.desc||('类型：'+o.kind)).substring(0,260),pic_url:image(o.cover,o.url),url:'hiker://empty',col_type:o.cover?'movie_1_left_pic':'text_1',extra:{id:'yeshe-detail-hero',lineVisible:false}});

    if(playable){
      for(i=0;i<o.episodes.length;i++){ln=o.episodes[i].line;if(!lineMap[ln]){lineMap[ln]=[];lines.push(ln);}lineMap[ln].push(o.episodes[i]);}
      if(lines.length){
        sel=getMyVar(key,String(lines[0]));if(!lineMap[Number(sel)])sel=String(lines[0]);
        eps=lineMap[Number(sel)]||[];if(order==='desc')eps=eps.slice(0).reverse();
        d.push({title:'▶ 立即播放 · '+(eps[0]?eps[0].title:'第1集'),desc:'只使用当前作品真实 /play/<id>/<line>/<episode> 剧集',col_type:'text_center_1',url:eps[0]?lazyPlay(eps[0].url):'hiker://empty',extra:{backgroundColor:'#E93650',lineVisible:false}});
      }else{
        d.push({title:'▶ 智能播放',desc:'当前页未解析到标准选集，交给播放适配器继续解析',col_type:'text_center_1',url:lazyPlay(o.url),extra:{backgroundColor:'#E93650',lineVisible:false}});
      }
    }else if((o.kind==='comic'||o.kind==='gallery')&&o.gallery.length){
      d.push({title:'开始阅读 · '+o.gallery.length+' 张',desc:'独立纵向阅读页 · 返回一次回到详情',col_type:'text_center_1',url:openReader({title:o.title,ref:o.url,images:o.gallery}),extra:{backgroundColor:'#E93650',lineVisible:false}});
    }else if((o.kind==='novel'||o.kind==='text')&&o.article){
      d.push({title:'开始阅读',desc:'正文已独立解析，不混入视频详情',col_type:'text_center_1',url:'hiker://empty',extra:{backgroundColor:'#E93650',lineVisible:false}});
    }

    d.push({title:isFav(o.url)?'已收藏':'加入本地收藏',pic_url:icon('favorite'),col_type:'icon_small_4',url:lazyFavorite({url:o.url,title:o.title,cover:o.cover,desc:o.desc,kind:o.kind})});
    d.push({title:'网站原页',pic_url:icon('browser'),col_type:'icon_small_4',url:'web://'+o.url});
    d.push({title:'登录账号',pic_url:icon('account'),col_type:'icon_small_4',url:'web://'+P.loginUrl()});
    d.push({title:'设置诊断',pic_url:icon('settings'),col_type:'icon_small_4',url:route('yesheSettings')});

    if(playable&&lines.length){
      d.push(section('选集','共 '+o.episodes.length+' 集 · 线路 '+sel+' · '+(order==='asc'?'正序':'倒序')));
      for(i=0;i<lines.length;i++)d.push({title:'线路 '+lines[i],col_type:'scroll_button',url:lazyTab(key,String(lines[i])),extra:{backgroundColor:String(lines[i])===String(sel)?'#E93650':'#F4F4F4',fontColor:String(lines[i])===String(sel)?'#FFFFFF':'#333333'}});
      d.push({title:order==='asc'?'切换倒序':'切换正序',col_type:'flex_button',url:lazyTab(ordKey,order==='asc'?'desc':'asc')});
      for(i=0;i<eps.length;i++)d.push({title:'第'+eps[i].episode+'集',desc:'',col_type:'text_4',url:lazyPlay(eps[i].url),extra:{cls:'yeshe-episode'}});
    }

    if((o.kind==='novel'||o.kind==='text')){
      if(chapters.length){
        d.push(section('章节目录','共 '+chapters.length+' 章'));
        for(i=0;i<chapters.length;i++)d.push({title:chapters[i].title,col_type:'text_1',url:openDetail({url:chapters[i].url,title:chapters[i].title,kind:'novel'})});
      }else if(o.article){
        d.push(section('正文',''));
        d.push({title:o.article,col_type:'long_text',url:'hiker://empty'});
      }
    }

    if(o.related.length){
      d.push(section('相关推荐','继续发现'));
      d=d.concat(cards(o.related,'yeshe-related'));
    }
    setResult(d);
  }
  function openReader(o){
    o=o||{};var key=READER_PREFIX+hash(s(o.ref)||s(o.title));
    return $('').lazyRule(function(k,j){
      try{setItem(k,j);}catch(e){}
      return'hiker://page/yesheReader?rule=&simple=true&yeshe_reader_key='+encodeURIComponent(k);
    },key,JSON.stringify(o));
  }
  function reader(){
    var key=param('yeshe_reader_key')||'',o={};try{o=JSON.parse(getItem(key,'{}')||'{}');}catch(e){o={};}
    var imgs=o.images||[],ref=s(o.ref),d=[],i;
    pageTitle(clean(o.title)||'漫画阅读');
    if(!imgs.length){setResult([{title:'图片读取失败',desc:'没有恢复到本章节图片，可返回详情重试。',col_type:'text_1',url:'hiker://empty'}]);return;}
    for(i=0;i<imgs.length;i++)d.push({title:'',desc:'',pic_url:image(imgs[i],ref),url:'hiker://empty',col_type:'pic_1_full',extra:{id:'yeshe-reader-'+i,lineVisible:false}});
    setResult(d);
  }
  function toggleFavorite(o){if(!o||!o.url)return'toast://收藏对象无效';if(isFav(o.url)){remove(FAV,o.url);refreshPage(false);return'toast://已取消收藏';}upsert(FAV,o,100);refreshPage(false);return'toast://已收藏';}
  function listLocal(key,title){pageTitle(title);var a=arr(key),d=[],i;d.push(searchBox());d.push(section(title,'共 '+a.length+' 条'));for(i=0;i<a.length;i++)d.push(card(a[i],'yeshe-local'));if(!a.length)d.push({title:'这里还没有内容',desc:key===FAV?'在详情页点“加入本地收藏”即可保存':'打开内容详情后会自动记录',col_type:'text_1',url:route('yesheCatalog')});setResult(d);}
  function favorites(){listLocal(FAV,'我的收藏');}
  function history(){listLocal(HIS,'浏览历史');}
  function mine(){
    pageTitle('我的');var d=[],tools=D.toolLinks(),i,t;d.push(shortcut('我的收藏',icon('favorite'),route('yesheFavorites')));d.push(shortcut('浏览历史',icon('history'),route('yesheHistory')));d.push(shortcut('网站登录',icon('account'),'web://'+P.loginUrl()));d.push(shortcut('设置诊断',icon('settings'),route('yesheSettings')));d.push(section('站点功能','登录/签到/社区类功能先复用网站会话，后续再按实机协议原生化'));for(i=0;i<tools.length;i++){t=tools[i];d.push({title:t.name,desc:t.url,col_type:'text_1',url:'web://'+t.url});}setResult(d);
  }
  function settings(){
    pageTitle('设置与诊断');var d=[],pd=P.diag(),bd=PB.diag(),host=P.discover(false),fb=getItem(PB.fallbackKey,'sniff'),label=fb==='web'?'网页兜底':fb==='none'?'关闭兜底':'自动嗅探';
    d.push({title:'当前线路',desc:host,col_type:'text_1',url:$('').lazyRule(function(boot){require(boot,{headers:{'Cache-Control':'no-cache'}},10106);var h=YesheBoot.module().refreshHost();refreshPage(false);return'toast://当前线路：'+h;},BOOT)});
    d.push({title:'播放兜底 · '+label,desc:'结构化直链优先；只在直链失败时使用',col_type:'text_1',url:$(['自动嗅探','网页兜底','关闭兜底'],1,'播放兜底').select(function(){var m={'自动嗅探':'sniff','网页兜底':'web','关闭兜底':'none'};setItem('yeshe_play_fallback_v1',m[input]||'sniff');refreshPage(false);return'toast://已切换：'+input;})});
    d.push({title:'网站登录',desc:'打开当前线路登录页并保留网站 Cookie',col_type:'text_1',url:'web://'+P.loginUrl()});
    d.push({title:'程序版本',desc:VERSION+' · Build '+BUILD+' · Test',col_type:'text_1',url:'hiker://empty'});
    d.push({title:'协议诊断\n'+JSON.stringify(pd),desc:'',col_type:'long_text',url:'hiker://empty'});
    d.push({title:'播放诊断\n'+JSON.stringify(bd),desc:'',col_type:'long_text',url:'hiker://empty'});
    d.push({title:'清理页面缓存',desc:'仅清分类导航/分页/搜索路由缓存，不清收藏历史和登录 Cookie',col_type:'text_1',url:$('').lazyRule(function(){clearItem('yeshe_nav_cache_v2');clearItem('yeshe_pager_mode_v2');clearItem('yeshe_search_route_v2');refreshPage(false);return'toast://页面缓存已清理';})});
    setResult(d);
  }
  function refreshHost(){clearItem('yeshe_last_good_origin_v2');clearItem('yeshe_nav_cache_v2');return P.discover(true);}
  function play(u){return PB.play(u);}
  function routePage(){var path=param('yeshe_page')||'';if(path==='catalog')return catalog();if(path==='mine')return mine();return home();}
  function module(){return{version:VERSION,build:BUILD,home:home,catalog:catalog,category:category,search:search,detail:detail,reader:reader,favorites:favorites,history:history,mine:mine,settings:settings,play:play,toggleFavorite:toggleFavorite,refreshHost:refreshHost,route:routePage};}
  return{version:VERSION,build:BUILD,module:module};
})();

if(typeof YesheRemoteRuntime==="undefined")throw new Error("本地模块未导出: YesheRemoteRuntime");return (typeof YesheRemoteRuntime.module==="function")?YesheRemoteRuntime.module():YesheRemoteRuntime;

})()
