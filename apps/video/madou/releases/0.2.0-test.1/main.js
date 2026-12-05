/* Tiankong 麻豆传媒 Local-First Test 0.2.0-test.1 (Build 10201) */

(function(){

/* module: core (apps/video/madou/releases/0.1.0-test.1/core.js) */
/* 麻豆传媒 Remote Core 0.1.0-test.1 - madoup2.cc adaptive provider */
var MadouCore=(function(){
  var C={};
  C.version='0.1.0-test.1';
  C.build=10101;
  C.base='https://madoup2.cc';
  C.bootstrap='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/madou/bootstrap_test_v1_b10101.js?v=10101';
  C.ua='Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36';
  C.cachePrefix='madou_v1_';
  C.favoriteKey='madou_favorites_v1';
  C.historyKey='madou_history_v1';
  C.menuFallback=['首页','🔥精选推荐','欧美P站','原创AV','网黄','乱伦','日韩','男同百合','Onlyfans','三级','猛料-SM','成人综艺🔥','短视频','性爱教学','影视剧'];

  C.s=function(v){return v===undefined||v===null?'':String(v);};
  C.trim=function(v){return C.s(v).replace(/^\s+|\s+$/g,'');};
  C.decode=function(v){return C.s(v).replace(/&amp;/ig,'&').replace(/&#38;/ig,'&').replace(/&quot;/ig,'"').replace(/&#39;|&apos;/ig,"'").replace(/&nbsp;/ig,' ').replace(/&lt;/ig,'<').replace(/&gt;/ig,'>');};
  C.strip=function(v){return C.trim(C.decode(C.s(v).replace(/<br\s*\/?\s*>/ig,'\n').replace(/<script\b[\s\S]*?<\/script>/ig,' ').replace(/<style\b[\s\S]*?<\/style>/ig,' ').replace(/<[^>]+>/g,' ')).replace(/\s+/g,' '));};
  C.origin=function(u){var m=C.s(u).match(/^(https?:\/\/[^\/]+)/i);return m?m[1]:C.base;};
  C.abs=function(u,base){u=C.decode(C.trim(u));base=base||C.base;if(!u)return'';u=u.replace(/\\\//g,'/');if(/^https?:\/\//i.test(u))return u;if(/^\/\//.test(u))return'https:'+u;if(/^data:/i.test(u)||/^javascript:/i.test(u)||u.charAt(0)==='#')return'';var o=C.origin(base);if(u.charAt(0)==='/')return o+u;if(u.charAt(0)==='?')return C.s(base).replace(/[?#].*$/,'')+u;return C.s(base).replace(/[?#].*$/,'').replace(/[^\/]*$/,'')+u;};
  C.headers=function(ref){return{'User-Agent':C.ua,'Referer':ref||C.base+'/','Accept':'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8','Accept-Language':'zh-CN,zh;q=0.9,en;q=0.6'};};
  C.image=function(u,ref){u=C.abs(u,ref||C.base);if(!u)return'';return u+'@headers='+JSON.stringify({'User-Agent':C.ua,'Referer':ref||C.base+'/'});};
  C.cacheKey=function(s){var x=C.s(s),h=0,i;for(i=0;i<x.length;i++)h=((h<<5)-h+x.charCodeAt(i))|0;return C.cachePrefix+Math.abs(h);};
  C.isBadHtml=function(h){var s=C.s(h),l=s.toLowerCase();return s.length<250||l.indexOf('just a moment')>=0||l.indexOf('cf-chl-')>=0||l.indexOf('attention required')>=0||l.indexOf('captcha')>=0&&s.length<2500;};
  C.fetchHtml=function(url,force){var key=C.cacheKey(url),tsKey=key+'_ts',now=new Date().getTime(),old=getItem(key,''),ts=parseInt(getItem(tsKey,'0'),10)||0,h='';if(!force&&old&&now-ts<10*60*1000)return old;try{h=C.s(fetch(url,{timeout:9000,headers:C.headers(url)}));}catch(e){h='';}if(C.isBadHtml(h)){try{h=C.s(fetchCodeByWebView(url,{timeout:15000,headers:C.headers(url)}));}catch(e2){}}
    if(!C.isBadHtml(h)){setItem(key,h);setItem(tsKey,String(now));return h;}return old||h;
  };
  C.page=function(path,params){var title='麻豆传媒';try{if(MY_RULE&&MY_RULE.title)title=MY_RULE.title;}catch(e){}var a=['rule='+encodeURIComponent(title),'simple=true'];params=params||{};for(var k in params)if(params.hasOwnProperty(k)&&params[k]!==undefined&&params[k]!==null&&C.s(params[k])!=='')a.push(encodeURIComponent(k)+'='+encodeURIComponent(C.s(params[k])));return'hiker://page/'+path+'?'+a.join('&');};
  C.param=function(name,def){var u='';try{u=C.s(MY_URL);}catch(e){}var m=u.match(new RegExp('[?&]'+name+'=([^&#]*)'));if(!m)return def||'';try{return decodeURIComponent(m[1]);}catch(e2){return m[1];}};
  C.ruleTitle=function(){try{return MY_RULE&&MY_RULE.title?MY_RULE.title:'麻豆传媒';}catch(e){return'麻豆传媒';}};

  C.attr=function(tag,name){var m=C.s(tag).match(new RegExp('(?:^|\\s)'+name+'\\s*=\\s*["\\\']([^"\\\']+)["\\\']','i'));return m?C.decode(m[1]):'';};
  C.imgFrom=function(raw,base){var m=C.s(raw).match(/<img\b[^>]*(?:data-original|data-src|data-lazy-src|data-url|src)\s*=\s*["']([^"']+)["'][^>]*>/i);return m?C.abs(m[1],base):'';};
  C.meta=function(html,key){var s=C.s(html),re=new RegExp('<meta[^>]+(?:property|name)=["\\\']'+key.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'["\\\'][^>]+content=["\\\']([^"\\\']+)["\\\']','i'),m=s.match(re);if(!m){re=new RegExp('<meta[^>]+content=["\\\']([^"\\\']+)["\\\'][^>]+(?:property|name)=["\\\']'+key.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'["\\\']','i');m=s.match(re);}return m?C.decode(m[1]):'';};
  C.titleFromHtml=function(html){var t=C.meta(html,'og:title');if(!t){var m=C.s(html).match(/<title[^>]*>([\s\S]*?)<\/title>/i);t=m?C.strip(m[1]):'';}return C.trim(t.replace(/\s*[-|｜_]\s*麻豆.*$/i,''));};

  C.allAnchors=function(html,base){var s=C.s(html),out=[],re=/<a\b([^>]*)href\s*=\s*["']([^"']+)["']([^>]*)>([\s\S]*?)<\/a>/ig,m;while((m=re.exec(s))){var href=C.abs(m[2],base||C.base),text=C.strip(m[4]),raw=m[0];if(!href||!/^https?:\/\//i.test(href))continue;out.push({text:text,href:href,raw:raw,index:m.index,img:C.imgFrom(raw,href),title:C.attr(m[1]+' '+m[3],'title')});}return out;};
  C.internal=function(u){return C.origin(u)===C.origin(C.base);};
  C.cleanLabel=function(t){return C.trim(C.s(t).replace(/[▾▴▼▲⌄⌃]+/g,'').replace(/\s+/g,' '));};
  C.isUtilityLabel=function(t){return /^(登录|注册|APP|下载|广告|备用网址|发布页|收藏本站|客服|商务|加入群|电报|Telegram|Twitter|X|Facebook|Instagram|联系我们)$/i.test(C.cleanLabel(t));};
  C.menuRegion=function(html){var s=C.s(html),parts=[],re=/<nav\b[^>]*>[\s\S]*?<\/nav>/ig,m;while((m=re.exec(s)))parts.push(m[0]);re=/<(?:div|aside|section|ul)\b[^>]*(?:class|id)=["'][^"']*(?:menu|nav|sidebar|drawer|category|cate)[^"']*["'][^>]*>[\s\S]*?<\/(?:div|aside|section|ul)>/ig;while((m=re.exec(s)))parts.push(m[0]);return parts.join('\n');};
  C.menu=function(html){var region=C.menuRegion(html),a=C.allAnchors(region||html,C.base),out=[],seen={},i,t,h;for(i=0;i<a.length;i++){t=C.cleanLabel(a[i].text||a[i].title);h=a[i].href;if(!t||t.length>18||!C.internal(h)||C.isUtilityLabel(t))continue;if(/^(上一页|下一页|上页|下页|\d+)$/.test(t))continue;if(/(category|cate|type|sort|tag|channel|class|index|home|recommend|featured|onlyfans)/i.test(h+' '+t)||/(P站|AV|日韩|欧美|原创|网黄|乱伦|男同|百合|三级|SM|综艺|短视频|教学|影视)/i.test(t)||C.menuFallback.indexOf(t)>=0){var k=t+'|'+h;if(seen[k])continue;seen[k]=1;out.push({name:t,url:h});}}
    if(out.length<6){for(i=0;i<C.menuFallback.length;i++){t=C.cleanLabel(C.menuFallback[i]);var found='';for(var j=0;j<a.length;j++)if(C.cleanLabel(a[j].text).replace(/^🔥|🔥$/g,'')===t.replace(/^🔥|🔥$/g,'')){found=a[j].href;break;}out.push({name:t,url:found||C.base+'/'});}}
    var uniq=[],u={};for(i=0;i<out.length;i++){var kk=out[i].name+'|'+out[i].url;if(!u[kk]){u[kk]=1;uniq.push(out[i]);}}return uniq.slice(0,80);
  };

  C.cardScore=function(a,ctx){var score=0,t=C.cleanLabel(a.text||a.title),h=a.href,img=a.img;if(img)score+=5;if(t&&t.length>=2)score+=3;if(/(video|vod|movie|play|detail|watch|view|post|archives|film)/i.test(h))score+=4;if(/(banner|advert|ads|promo|tg|telegram|download|app)/i.test(h+' '+ctx))score-=7;if(/\.(jpg|jpeg|png|webp|gif)(\?|$)/i.test(h))score-=6;if(h===C.base+'/'||/category|tag|class|channel|sort/i.test(h))score-=4;return score;};
  C.cards=function(html,base){var s=C.s(html),a=C.allAnchors(s,base||C.base),out=[],seen={},i,it,ctx,title,img,desc,score;for(i=0;i<a.length;i++){it=a[i];if(!C.internal(it.href)||seen[it.href])continue;ctx=s.substring(Math.max(0,it.index-700),Math.min(s.length,it.index+it.raw.length+900));title=C.cleanLabel(it.text||it.title);img=it.img||C.imgFrom(ctx,it.href);if(!title){var am=ctx.match(/(?:title|alt)\s*=\s*["']([^"']{2,160})["']/i);if(am)title=C.cleanLabel(am[1]);}
      score=C.cardScore({text:title,title:title,href:it.href,img:img},ctx);if(score<7||!img||!title||title.length<2||title.length>180)continue;
      desc='';var dm=ctx.match(/(?:时长|duration|更新|日期|views?|播放|热度)[^<]{0,30}<[^>]*>([^<]{1,40})</i);if(dm)desc=C.strip(dm[0]);else{var tm=ctx.match(/\b\d{1,2}:\d{2}(?::\d{2})?\b/);if(tm)desc=tm[0];}
      seen[it.href]=1;out.push({url:it.href,title:title,img:C.image(img,it.href),rawImg:img,desc:desc});}
    return out;
  };
  C.cardsJsonLd=function(html,base){var s=C.s(html),out=[],seen={},re=/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/ig,m,obj;while((m=re.exec(s))){try{obj=JSON.parse(C.decode(m[1]));}catch(e){continue;}C.walkJsonCards(obj,out,seen,base||C.base);}return out;};
  C.walkJsonCards=function(o,out,seen,base){if(!o||out.length>100)return;if(Object.prototype.toString.call(o)==='[object Array]'){for(var i=0;i<o.length;i++)C.walkJsonCards(o[i],out,seen,base);return;}if(typeof o!=='object')return;var u=C.abs(o.url||o.contentUrl||o.embedUrl||'',base),t=C.s(o.name||o.headline||''),im=o.thumbnailUrl||o.image||'';if(typeof im==='object'&&im)im=im.url||im.contentUrl||'';if(Object.prototype.toString.call(im)==='[object Array]')im=im[0]||'';im=C.abs(im,u||base);if(u&&t&&im&&!seen[u]){seen[u]=1;out.push({url:u,title:C.cleanLabel(t),img:C.image(im,u),rawImg:im,desc:C.s(o.duration||o.uploadDate||'')});}for(var k in o)if(o.hasOwnProperty(k)&&k!=='image')C.walkJsonCards(o[k],out,seen,base);};
  C.parseCards=function(html,base){var a=C.cards(html,base),b=C.cardsJsonLd(html,base),seen={},out=[],i;for(i=0;i<a.length;i++){seen[a[i].url]=1;out.push(a[i]);}for(i=0;i<b.length;i++)if(!seen[b[i].url]){seen[b[i].url]=1;out.push(b[i]);}return out;};

  C.discoverPage2=function(html,base){var a=C.allAnchors(html,base),i,t,u;for(i=0;i<a.length;i++){t=C.cleanLabel(a[i].text);u=a[i].href;if(t==='2'&&(/page[=\/-]?2/i.test(u)||/\/2\/?(?:\?|$)/.test(u)))return u;}for(i=0;i<a.length;i++){u=a[i].href;if(/[?&](page|paged|p)=2(?:&|$)/i.test(u)||/\/page\/2\/?/i.test(u))return u;}return'';};
  C.pageUrl=function(base,page,html1){page=parseInt(page,10)||1;if(page<=1)return base;var key=C.cacheKey('page2:'+base),tpl=getItem(key,'');if(!tpl&&html1){tpl=C.discoverPage2(html1,base);if(tpl)setItem(key,tpl);}if(tpl){if(/[?&](page|paged|p)=\d+/i.test(tpl))return tpl.replace(/([?&](?:page|paged|p)=)\d+/i,'$1'+page);if(/\/page\/\d+\/?/i.test(tpl))return tpl.replace(/\/page\/\d+\/?/i,'/page/'+page+'/');if(/\/\d+\/?(?:\?|$)/.test(tpl))return tpl.replace(/\/\d+\/?(?=\?|$)/,'/'+page+'/');}
    if(/[?&](page|paged|p)=\d+/i.test(base))return base.replace(/([?&](?:page|paged|p)=)\d+/i,'$1'+page);if(/\/page\/\d+\/?/i.test(base))return base.replace(/\/page\/\d+\/?/i,'/page/'+page+'/');return base.replace(/\/$/,'')+'/page/'+page+'/';
  };

  C.detail=function(html,url){var d={url:url,title:C.titleFromHtml(html),cover:'',desc:'',date:'',duration:'',tags:[],actors:[],related:[],sources:[],html:html};d.cover=C.abs(C.meta(html,'og:image')||C.meta(html,'twitter:image')||'',url);if(!d.cover)d.cover=(C.parseCards(html,url)[0]||{}).rawImg||'';d.desc=C.meta(html,'og:description')||C.meta(html,'description');var dm=C.s(html).match(/20\d{2}[-\/.]\d{1,2}[-\/.]\d{1,2}/);if(dm)d.date=dm[0].replace(/[\/.]/g,'-');var tm=C.s(html).match(/\b(?:\d{1,2}:)?\d{1,2}:\d{2}\b/);if(tm)d.duration=tm[0];
    var a=C.allAnchors(html,url),seen={},i,t;for(i=0;i<a.length;i++){t=C.cleanLabel(a[i].text);if(!t||t.length>30)continue;if(/tag|标签|演员|女优|男优|明星|star|actor/i.test(a[i].href+' '+t)){if(!seen[t]){seen[t]=1;d.tags.push({name:t,url:a[i].href});}}}
    d.sources=C.mediaSources(html,url);d.related=C.parseCards(html,url);var filtered=[];for(i=0;i<d.related.length;i++)if(d.related[i].url!==url)filtered.push(d.related[i]);d.related=filtered.slice(0,24);return d;
  };
  C.mediaSources=function(html,url){var s=C.decode(C.s(html)).replace(/\\\//g,'/'),out=[],seen={},re=/(https?:\/\/[^\s"'<>\\]+?(?:\.m3u8|\.mp4)(?:\?[^\s"'<>\\]*)?)/ig,m,u;while((m=re.exec(s))){u=C.abs(m[1],url);if(!u||seen[u]||/(advert|ads|promo|preview-ad)/i.test(u))continue;seen[u]=1;out.push(u);}var re2=/<(?:video|source)\b[^>]*(?:src|data-src)\s*=\s*["']([^"']+)["'][^>]*>/ig;while((m=re2.exec(s))){u=C.abs(m[1],url);if(!u||seen[u])continue;if(/\.(m3u8|mp4)(?:\?|$)/i.test(u)){seen[u]=1;out.push(u);}}return out;};
  C.mediaScore=function(u){var s=C.s(u),x=0;if(/\.m3u8/i.test(s))x+=6;if(/\.mp4/i.test(s))x+=4;if(/1080|hd|fhd/i.test(s))x+=2;if(/720/i.test(s))x+=1;if(/preview|trailer|sample|ads|advert|promo/i.test(s))x-=8;return x;};
  C.resolvePlay=function(url){var h=C.fetchHtml(url,true),src=C.mediaSources(h,url);src.sort(function(a,b){return C.mediaScore(b)-C.mediaScore(a);});if(src.length){return src[0]+';{User-Agent@'+C.ua+'&&Referer@'+url+'}#isVideo=true#';}return'video://'+url;};

  C.searchForm=function(html){var s=C.s(html),re=/<form\b([^>]*)>([\s\S]*?)<\/form>/ig,m,b,action,method,im,name;while((m=re.exec(s))){b=m[2];if(!/(search|搜索|keyword|关键词|请输入)/i.test(m[0]))continue;action=C.abs(C.attr(m[1],'action')||'/',C.base);method=(C.attr(m[1],'method')||'GET').toUpperCase();im=b.match(/<input\b[^>]*(?:name)\s*=\s*["']([^"']+)["'][^>]*(?:type\s*=\s*["'](?:search|text)["']|placeholder\s*=\s*["'][^"']*(?:搜|search)[^"']*["'])[^>]*>/i)||b.match(/<input\b[^>]*name\s*=\s*["']([^"']+)["'][^>]*>/i);name=im?im[1]:'s';return{action:action,method:method,name:name};}return{action:C.base+'/',method:'GET',name:'s'};};
  C.searchHtml=function(keyword,page){var home=C.fetchHtml(C.base+'/',false),f=C.searchForm(home),kw=C.s(keyword),p=parseInt(page,10)||1,url,body,h='';if(f.method==='POST'){body=encodeURIComponent(f.name)+'='+encodeURIComponent(kw);try{h=C.s(fetch(f.action,{method:'POST',body:body,timeout:10000,headers:(function(){var x=C.headers(f.action);x['Content-Type']='application/x-www-form-urlencoded';return x;})()}));}catch(e){h='';}}else{url=f.action+(f.action.indexOf('?')>=0?'&':'?')+encodeURIComponent(f.name)+'='+encodeURIComponent(kw);if(p>1)url=C.pageUrl(url,p,p===2?C.fetchHtml(url,false):'');h=C.fetchHtml(url,true);}if(C.parseCards(h,f.action).length)return{html:h,url:f.action};var cand=[C.base+'/?s='+encodeURIComponent(kw),C.base+'/search?q='+encodeURIComponent(kw),C.base+'/search?keyword='+encodeURIComponent(kw),C.base+'/search/'+encodeURIComponent(kw)];for(var i=0;i<cand.length;i++){h=C.fetchHtml(cand[i],true);if(C.parseCards(h,cand[i]).length)return{html:h,url:cand[i]};}return{html:h,url:f.action};};

  C.readList=function(key){var s=getItem(key,'[]');try{var a=JSON.parse(s);return Object.prototype.toString.call(a)==='[object Array]'?a:[];}catch(e){return[];}};
  C.writeList=function(key,a){setItem(key,JSON.stringify(a||[]));};
  C.isFav=function(url){var a=C.readList(C.favoriteKey);for(var i=0;i<a.length;i++)if(a[i].url===url)return true;return false;};
  C.toggleFav=function(item){var a=C.readList(C.favoriteKey),out=[],hit=false,i;for(i=0;i<a.length;i++){if(a[i].url===item.url){hit=true;continue;}out.push(a[i]);}if(!hit){item.time=new Date().getTime();out.unshift(item);}if(out.length>500)out=out.slice(0,500);C.writeList(C.favoriteKey,out);return!hit;};
  C.addHistory=function(item){var a=C.readList(C.historyKey),out=[item],i;item.time=new Date().getTime();for(i=0;i<a.length;i++)if(a[i].url!==item.url)out.push(a[i]);if(out.length>300)out=out.slice(0,300);C.writeList(C.historyKey,out);};
  C.clearCaches=function(){var keys=[];try{keys=Object.keys(getItem('','')||{});}catch(e){}return true;};

  C.sniffUrl=function(url){return'video://'+url;};
  return C;
})();


/* module: runtime (apps/video/madou/releases/0.1.0-test.1/runtime.js) */
/* 麻豆传媒 Remote Runtime 0.1.0-test.1 */
var MadouRemoteRuntime=(function(){
  var R={version:'0.1.0-test.1',build:10101};
  function add(d,x){d.push(x);}
  function title(t){try{setPageTitle(t);}catch(e){}}
  function section(d,t,desc){add(d,{title:t,desc:desc||'',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});}
  function routeCard(c){return MadouCore.page('madouDetail',{u:c.url});}
  function renderCards(d,cards,limit){limit=limit||cards.length;for(var i=0;i<cards.length&&i<limit;i++){var c=cards[i];add(d,{title:c.title,desc:c.desc||'',pic_url:c.img||'',url:routeCard(c),col_type:'movie_2',extra:{id:'madou_card_'+c.url}});}}

  R.home=function(){title('麻豆传媒');var d=[],h=MadouCore.fetchHtml(MadouCore.base+'/',false);if(MadouCore.isBadHtml(h)){section(d,'麻豆传媒','原站暂时无法直接解析，先用原站入口确认网络/域名状态。');add(d,{title:'🌐 打开原站',desc:MadouCore.base,col_type:'text_1',url:'web://'+MadouCore.base+'/'});add(d,{title:'🔄 强制重新加载',col_type:'text_1',url:$(MadouCore.base).lazyRule(function(boot,u){require(boot,{headers:{'Cache-Control':'no-cache'}},10101);MadouBoot.loadOnly();MadouCore.fetchHtml(u,true);refreshPage(false);return'toast://已重新请求';},MadouCore.bootstrap,MadouCore.base)});setResult(d);return;}
    add(d,{title:'🔎 搜索',desc:'站内内容',col_type:'icon_4',url:'input://'+JSON.stringify({value:'',hint:'输入关键词',js:"'hiker://search?s='+encodeURIComponent(input)+'&rule='+encodeURIComponent('"+MadouCore.ruleTitle()+"')"})});
    add(d,{title:'🧭 全部分类',desc:'动态同步原站菜单',col_type:'icon_4',url:MadouCore.page('madouCategories')});
    add(d,{title:'⭐ 本地收藏',desc:'仅保存在本机',col_type:'icon_4',url:MadouCore.page('madouFavorites')});
    add(d,{title:'🕘 浏览历史',desc:'最近浏览',col_type:'icon_4',url:MadouCore.page('madouHistory')});
    var menu=MadouCore.menu(h),i;for(i=0;i<menu.length&&i<14;i++){add(d,{title:menu[i].name,col_type:'scroll_button',url:MadouCore.page('madouList',{u:menu[i].url,page:'fypage',n:menu[i].name})});}
    var cards=MadouCore.parseCards(h,MadouCore.base);section(d,'🔥 首页精选',cards.length?'已解析 '+cards.length+' 项，广告位默认不进入内容流。':'未识别到内容卡片，可从分类页或原站入口继续。');renderCards(d,cards,18);
    if(cards.length>18)add(d,{title:'查看更多首页内容 ›',col_type:'text_1',url:MadouCore.page('madouList',{u:MadouCore.base+'/',page:'fypage',n:'首页'})});
    section(d,'工具','');add(d,{title:'⚙️ 设置与诊断',desc:R.version+' · Build '+R.build,col_type:'text_1',url:MadouCore.page('madouSettings')});add(d,{title:'🌐 原站网页',desc:MadouCore.base,col_type:'text_1',url:'web://'+MadouCore.base+'/'});setResult(d);
  };

  R.list=function(){var name=MadouCore.param('n','分类'),base=MadouCore.param('u',MadouCore.base+'/'),page=parseInt(MadouCore.param('page','1'),10)||1;title(name);var d=[],h1='',u=base;if(page>1)h1=MadouCore.fetchHtml(base,false);u=MadouCore.pageUrl(base,page,h1);var h=MadouCore.fetchHtml(u,page===1?false:true),cards=MadouCore.parseCards(h,u);if(page===1){var sub=MadouCore.menu(h);for(var i=0;i<sub.length&&i<12;i++)add(d,{title:sub[i].name,col_type:'scroll_button',url:MadouCore.page('madouList',{u:sub[i].url,page:'fypage',n:sub[i].name})});}renderCards(d,cards);if(!cards.length&&page===1){section(d,'暂无可展示内容','页面已请求，但本版自适应解析器未识别到有效视频卡片。');add(d,{title:'用原站页面打开',desc:u,col_type:'text_1',url:'web://'+u});}setResult(d);};

  R.categories=function(){title('全部分类');var d=[],h=MadouCore.fetchHtml(MadouCore.base+'/',false),menu=MadouCore.menu(h);section(d,'站点导航','从原站菜单动态提取；原站新增分类后无需改壳。');for(var i=0;i<menu.length;i++)add(d,{title:menu[i].name,desc:menu[i].url.replace(MadouCore.base,''),col_type:'text_1',url:MadouCore.page('madouList',{u:menu[i].url,page:'fypage',n:menu[i].name}),extra:{lineVisible:false}});setResult(d);};

  R.detail=function(){var u=MadouCore.param('u','');title('影片详情');var d=[],h=MadouCore.fetchHtml(u,true);if(MadouCore.isBadHtml(h)){section(d,'详情加载失败','原站返回内容异常或触发验证。');add(d,{title:'🌐 原站打开',col_type:'text_1',url:'web://'+u});setResult(d);return;}var x=MadouCore.detail(h,u);title(x.title||'影片详情');MadouCore.addHistory({url:u,title:x.title||'影片',img:MadouCore.image(x.cover,u),rawImg:x.cover,desc:x.date||x.duration||''});
    add(d,{title:x.title||'影片',desc:[x.date,x.duration].filter(function(v){return!!v;}).join(' · '),pic_url:MadouCore.image(x.cover,u),url:'hiker://empty',col_type:'movie_1_left_pic',extra:{lineVisible:false}});
    add(d,{title:'▶ 立即播放',desc:x.sources.length?'检测到 '+x.sources.length+' 个直链候选':'自动嗅探网页媒体',col_type:'text_1',url:$(u).lazyRule(function(boot,target){require(boot,{headers:{'Cache-Control':'no-cache'}},10101);MadouBoot.loadOnly();return MadouCore.resolvePlay(target);},MadouCore.bootstrap,u),extra:{id:'madou_play_'+u,lineVisible:false}});
    var fav=MadouCore.isFav(u);add(d,{title:fav?'★ 取消收藏':'☆ 加入本地收藏',desc:'收藏信息只保存在当前设备',col_type:'text_1',url:$(u).lazyRule(function(boot,target,tt,im,ds){require(boot,{headers:{'Cache-Control':'no-cache'}},10101);MadouBoot.loadOnly();var on=MadouCore.toggleFav({url:target,title:tt,img:im,rawImg:im,desc:ds});refreshPage(false);return'toast://'+(on?'已收藏':'已取消收藏');},MadouCore.bootstrap,u,x.title||'影片',x.cover||'',x.date||x.duration||''),extra:{lineVisible:false}});
    add(d,{title:'🌐 原站详情',col_type:'text_1',url:'web://'+u,extra:{lineVisible:false}});
    if(x.desc){section(d,'简介','');add(d,{title:x.desc,col_type:'rich_text',url:'hiker://empty'});}if(x.tags.length){section(d,'标签 / 相关分类','');for(var i=0;i<x.tags.length&&i<20;i++)add(d,{title:x.tags[i].name,col_type:'scroll_button',url:MadouCore.page('madouList',{u:x.tags[i].url,page:'fypage',n:x.tags[i].name})});}
    if(x.related.length){section(d,'相关推荐','');renderCards(d,x.related,16);}setResult(d);
  };

  R.search=function(){var kw='';try{kw=String(MY_KEYWORD||'');}catch(e){kw=MadouCore.param('kw','');}var page=1;try{page=MY_PAGE||1;}catch(e2){}title('搜索 · '+kw);var d=[],r=MadouCore.searchHtml(kw,page),cards=MadouCore.parseCards(r.html,r.url);renderCards(d,cards);if(!cards.length&&page===1){section(d,'没有匹配结果','可尝试更短关键词，或进入原站搜索。');add(d,{title:'🌐 原站打开',col_type:'text_1',url:'web://'+MadouCore.base+'/'});}setResult(d);};

  R.favorites=function(){title('本地收藏');var d=[],a=MadouCore.readList(MadouCore.favoriteKey);section(d,'⭐ 本地收藏',a.length+' 项 · 仅本机保存');for(var i=0;i<a.length;i++){var c=a[i];add(d,{title:c.title||'影片',desc:c.desc||'',pic_url:c.img||MadouCore.image(c.rawImg,c.url),url:MadouCore.page('madouDetail',{u:c.url}),col_type:'movie_2'});}if(!a.length)section(d,'还没有收藏','进入详情页点击“加入本地收藏”。');setResult(d);};
  R.history=function(){title('浏览历史');var d=[],a=MadouCore.readList(MadouCore.historyKey);section(d,'🕘 最近浏览',a.length+' 项');for(var i=0;i<a.length;i++){var c=a[i];add(d,{title:c.title||'影片',desc:c.desc||'',pic_url:c.img||MadouCore.image(c.rawImg,c.url),url:MadouCore.page('madouDetail',{u:c.url}),col_type:'movie_2'});}if(!a.length)section(d,'暂无历史','打开过的详情页会自动记录。');setResult(d);};

  R.settings=function(){title('设置与诊断');var d=[],h=MadouCore.fetchHtml(MadouCore.base+'/',true),menu=MadouCore.menu(h),cards=MadouCore.parseCards(h,MadouCore.base);section(d,'运行信息','');add(d,{title:'版本',desc:R.version+' · Build '+R.build,col_type:'text_1',url:'hiker://empty'});add(d,{title:'站点',desc:MadouCore.base,col_type:'text_1',url:'web://'+MadouCore.base+'/'});add(d,{title:'首页诊断',desc:'HTML '+String(h.length)+' 字符 · 分类 '+menu.length+' · 内容卡 '+cards.length,col_type:'text_1',url:'hiker://empty'});add(d,{title:'🔄 清首页缓存并重试',desc:'重新请求普通 HTML，必要时自动回退 WebView 渲染',col_type:'text_1',url:$(MadouCore.base).lazyRule(function(boot,u){require(boot,{headers:{'Cache-Control':'no-cache'}},10101);MadouBoot.loadOnly();setItem(MadouCore.cacheKey(u),'');setItem(MadouCore.cacheKey(u)+'_ts','0');MadouCore.fetchHtml(u,true);refreshPage(false);return'toast://已刷新';},MadouCore.bootstrap,MadouCore.base)});add(d,{title:'🗑 清空浏览历史',col_type:'text_1',url:$(MadouCore.historyKey).lazyRule(function(boot,key){require(boot,{headers:{'Cache-Control':'no-cache'}},10101);MadouBoot.loadOnly();MadouCore.writeList(key,[]);refreshPage(false);return'toast://历史已清空';},MadouCore.bootstrap,MadouCore.historyKey)});setResult(d);};

  R.module=function(){return{home:R.home,list:R.list,categories:R.categories,detail:R.detail,search:R.search,favorites:R.favorites,history:R.history,settings:R.settings};};
  return R;
})();


/* module: performanceRuntime (apps/video/madou/releases/0.1.0-test.10/performance_runtime.js) */
/* 麻豆传媒 Test10 - performance-first runtime: zero-network category index + seed-first detail */
(function(){
  if (typeof MadouCore === 'undefined' || typeof MadouRemoteRuntime === 'undefined') throw new Error('Madou runtime unavailable');
  var C=MadouCore,R=MadouRemoteRuntime;
  var ROOT='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/madou/';
  var MAJORS=['精选推荐','欧美P站','原创AV','网黄','乱伦','日韩','男同百合','Onlyfans','三级','猛料-SM','成人综艺','短视频','性爱教学','影视剧'];
  var CAT_KEY='madou_t10_category_index_v1';
  var FEED_KEY='madou_t10_feed_cache_v1';

  C.version='0.1.0-test.10'; C.build=10110;
  R.version='0.1.0-test.10'; R.build=10110;
  C.bootstrap=ROOT+'bootstrap_test_v10_b10110.js?v=10110';
  C.cachePrefix='madou_t10_';

  function str(v){return v===undefined||v===null?'':String(v);}
  function clean(v){return C.cleanLabel(str(v)).replace(/^\s+|\s+$/g,'');}
  function add(d,x){d.push(x);}
  function section(d,t,desc){add(d,{title:t,desc:desc||'',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});}
  function divider(d){add(d,{col_type:'line'});}
  function same(a,b){a=clean(a).toLowerCase();b=clean(b).toLowerCase();return a===b||a.indexOf(b)>=0||b.indexOf(a)>=0;}
  function hash(v){var x=str(v),h=0,i;for(i=0;i<x.length;i++)h=((h<<5)-h+x.charCodeAt(i))|0;return Math.abs(h);}
  function safeClear(k){try{if(typeof clearItem==='function'){clearItem(k);return;}}catch(e0){}try{if(typeof removeItem==='function'){removeItem(k);return;}}catch(e1){}try{setItem(k,'');}catch(e2){}}
  function legacyKey(prefix,url){return prefix+hash(url);}
  function purgeLegacyUrl(url){var u=str(url);if(!u)return;['madou_v1_','madou_v2_'].forEach(function(p){safeClear(legacyKey(p,u));safeClear(legacyKey(p,u)+'_ts');});}
  purgeLegacyUrl(C.base); purgeLegacyUrl(C.base+'/');

  C.page=function(path,params){
    var u='hiker://page/'+path+'?rule=&simple=true',k;
    params=params||{};
    for(k in params) if(params.hasOwnProperty(k)&&params[k]!==undefined&&params[k]!==null&&str(params[k])!=='') u+='&'+encodeURIComponent(k)+'='+encodeURIComponent(str(params[k]));
    return u;
  };

  var baseParse=C.parseCards;
  C.parseCards=function(html,base){
    var src=baseParse(html,base),out=[],seen={},i,x,t;
    for(i=0;i<src.length;i++){
      x=src[i]||{}; t=clean(x.title||'');
      if(!t||/^(arrow|next|prev|previous|more|menu|home|logo|favicon|loading|返回|更多|上一页|下一页|首页)$/i.test(t))continue;
      if(!x.url||seen[x.url])continue;
      seen[x.url]=1; out.push(x);
    }
    return out;
  };

  C._t10Html={}; C._t10HtmlTs={};
  C.fetchPlainHtml=function(url,timeout){
    var target=str(url||C.base+'/'),h='';
    try{h=str(fetch(target,{timeout:Number(timeout||6500),headers:C.headers(target)}));}catch(e0){h='';}
    return h;
  };
  C.fetchHtml=function(url,force){
    var target=str(url||C.base+'/'),now=Date.now(),old=C._t10Html[target]||'',ts=Number(C._t10HtmlTs[target]||0),h='';
    if(!force&&old&&now-ts<180000)return old;
    h=C.fetchPlainHtml(target,6500);
    if(!C.isBadHtml(h)){
      C._t10Html[target]=h; C._t10HtmlTs[target]=now;
      try{setItem('madou_diag_last_html_len',String(h.length));}catch(e1){}
      try{setItem('madou_diag_last_fetch_ts',String(now));}catch(e2){}
      return h;
    }
    return old||h;
  };

  C.slimItem=function(item){
    var x=item||{},img=str(x.img||''),raw=str(x.rawImg||'');
    if(img.length>1800||/^data:/i.test(img))img='';
    if(raw.length>1800||/^data:/i.test(raw))raw='';
    return {url:str(x.url||'').substring(0,1800),title:str(x.title||'影片').substring(0,180),img:img,rawImg:raw,desc:str(x.desc||'').substring(0,240),time:Number(x.time||Date.now())};
  };
  C.readList=function(key){var raw='[]';try{raw=str(getItem(key,'[]'));}catch(e0){}if(raw.length>220000){safeClear(key);return [];}try{var a=JSON.parse(raw);return Object.prototype.toString.call(a)==='[object Array]'?a:[];}catch(e1){return [];}};
  C.writeList=function(key,items){
    var src=items||[],out=[],max=key===C.historyKey?60:90,i,text;
    for(i=0;i<src.length&&i<max;i++)out.push(C.slimItem(src[i]));
    text=JSON.stringify(out);
    while(text.length>120000&&out.length>10){out=out.slice(0,Math.max(10,Math.floor(out.length/2)));text=JSON.stringify(out);}
    try{setItem(key,text);return true;}catch(e0){return false;}
  };
  C.addHistory=function(item){var old=C.readList(C.historyKey),cur=C.slimItem(item),out=[cur],i;for(i=0;i<old.length&&out.length<60;i++)if(old[i]&&old[i].url!==cur.url)out.push(C.slimItem(old[i]));return C.writeList(C.historyKey,out);};
  C.toggleFav=function(item){var old=C.readList(C.favoriteKey),cur=C.slimItem(item),out=[],hit=false,i;for(i=0;i<old.length;i++){if(old[i]&&old[i].url===cur.url)hit=true;else out.push(C.slimItem(old[i]));}if(!hit)out.unshift(cur);C.writeList(C.favoriteKey,out);return !hit;};

  C.categoryGroups=function(html){
    var region=C.menuRegion(html)||str(html),anchors=C.allAnchors(region,C.base),marks=[],i,j,pos,label,href;
    for(i=0;i<MAJORS.length;i++){
      pos=region.indexOf(MAJORS[i]); href='';
      for(j=0;j<anchors.length;j++){label=clean(anchors[j].text||anchors[j].title);if(same(label,MAJORS[i])){if(pos<0)pos=anchors[j].index;href=anchors[j].href;break;}}
      if(pos>=0)marks.push({name:MAJORS[i],pos:pos,url:href});
    }
    marks.sort(function(a,b){return a.pos-b.pos;});
    var groups=[],start,end,item,name,isMajor,k,seen,children,m;
    for(i=0;i<marks.length;i++){
      start=marks[i].pos; end=i+1<marks.length?marks[i+1].pos:region.length; seen={}; children=[];
      for(j=0;j<anchors.length;j++){
        item=anchors[j]; if(item.index<=start||item.index>=end)continue;
        name=clean(item.text||item.title); if(!name||name.length>24||!C.internal(item.href)||C.isUtilityLabel(name))continue;
        if(/^(首页|最新|上一页|下一页|上页|下页|更多|展开|收起|arrow|next|prev|menu)$/i.test(name))continue;
        isMajor=false; for(m=0;m<MAJORS.length;m++)if(same(name,MAJORS[m])){isMajor=true;break;} if(isMajor)continue;
        k=name+'|'+item.href; if(seen[k])continue; seen[k]=1; children.push({name:name,url:item.href});
      }
      groups.push({name:marks[i].name,url:marks[i].url,children:children});
    }
    if(!groups.length)for(i=0;i<MAJORS.length;i++)groups.push({name:MAJORS[i],url:'',children:[]});
    return groups;
  };
  C.groupByName=function(groups,name){for(var i=0;i<groups.length;i++)if(same(groups[i].name,name))return groups[i];return null;};
  C.groupByUrl=function(groups,url){for(var i=0;i<groups.length;i++){if(groups[i].url===url)return groups[i];for(var j=0;j<groups[i].children.length;j++)if(groups[i].children[j].url===url)return groups[i];}return null;};

  function compactGroups(groups){
    var out=[],i,j,g,c;for(i=0;i<groups.length&&i<20;i++){g=groups[i]||{};var kids=[];for(j=0;j<(g.children||[]).length&&j<80;j++){c=g.children[j]||{};if(c.name&&c.url)kids.push({name:str(c.name).substring(0,40),url:str(c.url).substring(0,800)});}out.push({name:str(g.name).substring(0,40),url:str(g.url||'').substring(0,800),children:kids});}return out;
  }
  function saveGroups(groups){var obj={ts:Date.now(),groups:compactGroups(groups)},txt=JSON.stringify(obj);if(txt.length>120000)return false;try{setItem(CAT_KEY,txt);return true;}catch(e){return false;}}
  function readGroups(){var raw='';try{raw=str(getItem(CAT_KEY,''));}catch(e0){}if(!raw||raw.length>130000)return[];try{var o=JSON.parse(raw);return o&&Object.prototype.toString.call(o.groups)==='[object Array]'?o.groups:[];}catch(e1){return[];}}
  function groupsFast(allowNetwork){var groups=readGroups(),html;if(groups.length)return groups;if(!allowNetwork)return[];html=C.fetchHtml(C.base+'/',false);if(C.isBadHtml(html))return[];groups=C.categoryGroups(html);saveGroups(groups);return groups;}

  function rawImage(c){var x=str((c&&c.rawImg)||'');if(x)return x;var y=str((c&&c.img)||'');var p=y.indexOf('@headers=');return p>0?y.substring(0,p):y;}
  function compactCard(c){return {url:str(c.url||'').substring(0,1600),title:str(c.title||'影片').substring(0,180),rawImg:rawImage(c).substring(0,1600),desc:str(c.desc||'').substring(0,220)};}
  function readFeedStore(){var raw='';try{raw=str(getItem(FEED_KEY,''));}catch(e0){}if(!raw||raw.length>150000)return[];try{var a=JSON.parse(raw);return Object.prototype.toString.call(a)==='[object Array]'?a:[];}catch(e1){return[];}}
  function writeFeedStore(a){var out=a.slice(0,6),txt=JSON.stringify(out);while(txt.length>140000&&out.length>1){out.pop();txt=JSON.stringify(out);}try{setItem(FEED_KEY,txt);}catch(e){}}
  function getFeed(url,allowStale){var a=readFeedStore(),now=Date.now(),i;for(i=0;i<a.length;i++)if(a[i]&&a[i].url===url){if(allowStale||now-Number(a[i].ts||0)<20*60*1000)return a[i];}return null;}
  function putFeed(url,cards){var a=readFeedStore(),out=[],item={url:url,ts:Date.now(),cards:[]},i;for(i=0;i<cards.length&&i<30;i++)item.cards.push(compactCard(cards[i]));out.push(item);for(i=0;i<a.length&&out.length<6;i++)if(a[i]&&a[i].url!==url)out.push(a[i]);writeFeedStore(out);}
  function inflateCard(c){var raw=str(c.rawImg||'');return {url:c.url,title:c.title,desc:c.desc||'',rawImg:raw,img:raw?C.image(raw,c.url):''};}

  function routeCard(c){return C.page('madouDetail',{u:c.url,t:c.title||'影片',im:rawImage(c),ds:c.desc||''});}
  function renderCards(d,cards,limit,prefix){var max=limit||cards.length,i,c;for(i=0;i<cards.length&&i<max;i++){c=cards[i]||{};add(d,{title:c.title||'影片',desc:c.desc||'',pic_url:c.img||'',img:c.img||'',url:routeCard(c),col_type:'movie_2',extra:{lineVisible:false,id:(prefix||'madou_t10_card_')+i}});}}
  function renderCachedCards(d,cards,limit,prefix){var a=[],i;for(i=0;i<cards.length;i++)a.push(inflateCard(cards[i]));renderCards(d,a,limit,prefix);}
  function quick(d,title,img,url){add(d,{title:title,img:img,pic_url:img,url:url,col_type:'icon_small_4',extra:{lineVisible:false}});}
  function directFromHtml(html,base){
    var s=str(html).replace(/\\u002[fF]/g,'/').replace(/\\u003[aA]/g,':').replace(/\\\//g,'/'),re,m,out=[],seen={};
    function push(raw){var u='';try{u=C.abs(raw,base);}catch(e){}if(!u||!/\.(?:m3u8|mp4)(?:[?#]|$)/i.test(u)||seen[u])return;seen[u]=1;out.push(u);}
    re=/(https?:\/\/[^\s"'<>\\]+?\.(?:m3u8|mp4)(?:\?[^\s"'<>\\]*)?)/ig;while((m=re.exec(s)))push(m[1]);
    re=/(?:file|src|source|videoUrl|video_url|playUrl|play_url|m3u8)\s*[:=]\s*["']([^"']+)["']/ig;while((m=re.exec(s)))push(m[1]);
    if(!out.length)return'';out.sort(function(a,b){try{return C.mediaScore(b)-C.mediaScore(a);}catch(e){return 0;}});return out[0];
  }
  function playerTarget(html,detailUrl){
    var s=str(html).replace(/\\u002[fF]/g,'/').replace(/\\u003[aA]/g,':').replace(/\\\//g,'/'),re,m,u;
    re=/<iframe\b[^>]*(?:src|data-src)\s*=\s*["']([^"']+)["']/i;m=s.match(re);if(m){try{u=C.abs(m[1],detailUrl);}catch(e0){}if(u)return u;}
    re=/(?:player|embed|iframe|playUrl|play_url|playerUrl|player_url)\s*[:=]\s*["']([^"']+)["']/i;m=s.match(re);if(m){try{u=C.abs(m[1],detailUrl);}catch(e1){}if(u)return u;}
    return detailUrl;
  }
  function playItem(target,detailUrl,id){
    return {title:'▶ 立即播放',desc:'快速播放 · 媒体解析移出详情首屏',col_type:'text_center_1',url:'video://'+target,extra:{id:id,lineVisible:false,blockRules:['.jpg','.jpeg','.png','.gif','.webp','.svg','.ico','banner','advert','ads','doubleclick','googleads','analytics'],videoRules:['.m3u8','.mp4','m3u8','mp4'],videoExcludeRules:['advert','promo','banner','?ad='],cacheM3u8:true,referer:detailUrl}};
  }
  function directPlay(url,ref){return url+';{User-Agent@'+C.ua+'&&Referer@'+ref+'}#isVideo=true#';}

  R.home=function(){
    try{setPageTitle('麻豆传媒');}catch(e0){}
    var d=[],cached=getFeed(C.base+'/',false),groups=groupsFast(false),html='',cards=[],i;
    if(cached&&cached.cards&&cached.cards.length){
      quick(d,'搜索',ROOT+'assets/quick_search.svg',C.page('madouSearch'));
      quick(d,'全部分类',ROOT+'assets/quick_categories.svg',C.page('madouCategories'));
      quick(d,'本地收藏',ROOT+'assets/quick_favorite.svg',C.page('madouFavorites'));
      quick(d,'浏览历史',ROOT+'assets/quick_history.svg',C.page('madouHistory'));
      add(d,{title:'首页',col_type:'scroll_button',url:C.page('madouList',{u:C.base+'/',page:'fypage',n:'首页'})});
      for(i=0;i<groups.length&&i<8;i++)add(d,{title:groups[i].name,col_type:'scroll_button',url:C.page('madouCategories',{g:groups[i].name})});
      if(groups.length>8)add(d,{title:'更多',col_type:'scroll_button',url:C.page('madouCategories')});
      section(d,'首页精选','缓存优先 · '+cached.cards.length+' 项'); renderCachedCards(d,cached.cards,18,'madou_t10_home_');
      add(d,{title:'刷新首页数据',desc:'仅在需要时重新请求原站',col_type:'text_center_1',url:$('#noLoading#').lazyRule(function(k){var a=[];try{a=JSON.parse(getItem('madou_t10_feed_cache_v1','[]'));}catch(e){}var o=[];for(var i=0;i<a.length;i++)if(a[i]&&a[i].url!==k)o.push(a[i]);try{setItem('madou_t10_feed_cache_v1',JSON.stringify(o));}catch(e2){}refreshPage(false);return'hiker://empty';},C.base+'/'),extra:{lineVisible:false}});
      setResult(d);return;
    }
    html=C.fetchHtml(C.base+'/',false);
    if(C.isBadHtml(html)){section(d,'麻豆传媒','原站响应较慢或暂时不可用。');add(d,{title:'打开原站',col_type:'text_1',url:'web://'+C.base+'/'});setResult(d);return;}
    groups=C.categoryGroups(html);saveGroups(groups);cards=C.parseCards(html,C.base);putFeed(C.base+'/',cards);
    quick(d,'搜索',ROOT+'assets/quick_search.svg',C.page('madouSearch'));
    quick(d,'全部分类',ROOT+'assets/quick_categories.svg',C.page('madouCategories'));
    quick(d,'本地收藏',ROOT+'assets/quick_favorite.svg',C.page('madouFavorites'));
    quick(d,'浏览历史',ROOT+'assets/quick_history.svg',C.page('madouHistory'));
    add(d,{title:'首页',col_type:'scroll_button',url:C.page('madouList',{u:C.base+'/',page:'fypage',n:'首页'})});
    for(i=0;i<groups.length&&i<8;i++)add(d,{title:groups[i].name,col_type:'scroll_button',url:C.page('madouCategories',{g:groups[i].name})});
    if(groups.length>8)add(d,{title:'更多',col_type:'scroll_button',url:C.page('madouCategories')});
    section(d,'首页精选',cards.length+' 项');renderCards(d,cards,18,'madou_t10_home_');setResult(d);
  };

  R.categories=function(){
    try{setPageTitle('全部分类');}catch(e0){}
    var d=[],groups=groupsFast(true),focus=C.param('g',''),key='madou_cat_active_t10',current='',active=null,i,j,total=0;
    try{current=getMyVar(key,'');}catch(e1){} if(focus)current=focus; if(!current&&groups.length)current=groups[0].name;
    for(i=0;i<groups.length;i++){total+=(groups[i].children||[]).length;if(same(groups[i].name,current))active=groups[i];}
    if(!active&&groups.length)active=groups[0];
    section(d,'分类中心',groups.length+' 个大分类 · '+total+' 个小分类 · 分类索引本地缓存');
    for(i=0;i<groups.length;i++)(function(g){var selected=active&&same(active.name,g.name);add(d,{title:(selected?'● ':'')+g.name,col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(k,n){putMyVar(k,n);refreshPage(false);return'hiker://empty';},key,g.name),extra:{lineVisible:false}});})(groups[i]);
    if(!active){section(d,'暂无分类','分类索引还没有建立，可返回首页刷新一次。');setResult(d);return;}
    section(d,active.name,(active.children||[]).length+' 个小分类');
    if(active.url)add(d,{title:'全部',col_type:'text_3',url:C.page('madouList',{u:active.url,page:'fypage',n:'全部'+active.name,g:active.name}),extra:{lineVisible:false}});
    for(j=0;j<(active.children||[]).length;j++)add(d,{title:active.children[j].name,col_type:'text_3',url:C.page('madouList',{u:active.children[j].url,page:'fypage',n:active.children[j].name,g:active.name}),extra:{lineVisible:false}});
    setResult(d);
  };

  R.list=function(){
    var initialName=C.param('n','分类'),initialBase=C.param('u',C.base+'/'),groupName=C.param('g',''),page=1;
    try{page=Number(MY_PAGE||1);}catch(e0){} if(!page||page<1)page=1;
    var token=initialBase+'|'+groupName,stateKey='madou_list_active_t10_'+hash(token),nameKey=stateKey+'_name',activeBase=initialBase,activeName=initialName;
    try{activeBase=str(getMyVar(stateKey,initialBase)||initialBase);activeName=str(getMyVar(nameKey,initialName)||initialName);}catch(e1){}
    try{setPageTitle(activeName||initialName);}catch(e2){}
    var d=[],groups=groupsFast(false),group=groupName?C.groupByName(groups,groupName):C.groupByUrl(groups,activeBase),i,requestUrl,cached,stale,html,cards;
    if(!group&&initialBase!==activeBase)group=C.groupByUrl(groups,initialBase); if(group&&!groupName)groupName=group.name;
    if(page===1&&group){for(i=0;i<(group.children||[]).length;i++)(function(child){var selected=child.url===activeBase;add(d,{title:(selected?'● ':'')+child.name,col_type:'scroll_button',url:$('#noLoading#').lazyRule(function(k,nk,u,n){putMyVar(k,u);putMyVar(nk,n);refreshPage(false);return'hiker://empty';},stateKey,nameKey,child.url,child.name),extra:{lineVisible:false}});})(group.children[i]);if(group.children.length)add(d,{col_type:'blank_block'});}
    if(page===1){
      cached=getFeed(activeBase,false);
      if(cached&&cached.cards&&cached.cards.length){renderCachedCards(d,cached.cards,0,'madou_t10_list_');add(d,{title:'刷新当前分类',desc:'当前为20分钟内容缓存',col_type:'text_center_1',url:$('#noLoading#').lazyRule(function(u){var raw='';try{raw=getItem('madou_t10_feed_cache_v1','[]');}catch(e){}var a=[];try{a=JSON.parse(raw);}catch(e2){}var o=[];for(var i=0;i<a.length;i++)if(a[i]&&a[i].url!==u)o.push(a[i]);try{setItem('madou_t10_feed_cache_v1',JSON.stringify(o));}catch(e3){}refreshPage(false);return'hiker://empty';},activeBase),extra:{lineVisible:false}});setResult(d);return;}
      stale=getFeed(activeBase,true);
    }
    purgeLegacyUrl(activeBase);
    requestUrl=C.pageUrl(activeBase,page,''); html=C.fetchPlainHtml(requestUrl,6500);
    if(C.isBadHtml(html)){
      if(page===1&&stale&&stale.cards&&stale.cards.length){section(d,'网络较慢','已显示上一次成功内容');renderCachedCards(d,stale.cards,0,'madou_t10_stale_');setResult(d);return;}
      section(d,'加载超时','当前分类请求超过快速预算，请稍后重试。');add(d,{title:'原站打开',desc:requestUrl,col_type:'text_center_1',url:'web://'+requestUrl,extra:{lineVisible:false}});setResult(d);return;
    }
    cards=C.parseCards(html,requestUrl);if(page===1&&cards.length)putFeed(activeBase,cards);renderCards(d,cards,0,'madou_t10_list_');if(!cards.length&&page===1)section(d,'暂无内容','当前页面没有识别到有效影片。');setResult(d);
  };

  R.detail=function(){
    var u=C.param('u',''),seedTitle=C.param('t',''),seedImg=C.param('im',''),seedDesc=C.param('ds',''),fullKey='madou_t10_detail_full_'+hash(u),full=false;
    try{full=getMyVar(fullKey,'0')==='1';}catch(e0){}
    try{setPageTitle(seedTitle||'影片详情');}catch(e1){}
    purgeLegacyUrl(u);
    var d=[],x=null,html='',title=seedTitle||'影片',rawCover=seedImg||'',cover='',meta=seedDesc||'',direct='',target=u,i,historyOk=false;
    if(!seedTitle||full){
      html=C.fetchPlainHtml(u,6500);
      if(!C.isBadHtml(html)){
        x=C.detail(html,u); title=x.title||title; rawCover=x.cover||rawCover; meta=(x.date||'')+(x.date&&x.duration?' · ':'')+(x.duration||'')||meta; direct=directFromHtml(html,u); target=playerTarget(html,u);
      }
    }
    try{setPageTitle(title||'影片详情');}catch(e2){}
    cover=rawCover?C.image(rawCover,u):'';
    try{historyOk=C.addHistory({url:u,title:title||'影片',img:cover,rawImg:rawCover,desc:meta||''});}catch(e3){}
    if(cover)add(d,{title:'',pic_url:cover,img:cover,url:'hiker://empty',col_type:'pic_1_full',extra:{lineVisible:false}});
    add(d,{title:title||'影片',desc:meta||'',col_type:'text_center_1',url:'hiker://empty',extra:{lineVisible:false}});
    if(direct)add(d,{title:'▶ 立即播放',desc:'直连播放',col_type:'text_center_1',url:directPlay(direct,u),extra:{id:'madou_t10_play_'+hash(u),lineVisible:false}});
    else add(d,playItem(target,u,'madou_t10_play_'+hash(u)));
    divider(d);
    if(full&&x){
      if(x.tags&&x.tags.length){section(d,'相关标签','');for(i=0;i<x.tags.length&&i<14;i++)add(d,{title:x.tags[i].name,col_type:'scroll_button',url:C.page('madouList',{u:x.tags[i].url,page:'fypage',n:x.tags[i].name}),extra:{lineVisible:false}});}
      if(x.related&&x.related.length){section(d,'相关推荐','');renderCards(d,x.related,18,'madou_t10_related_');}
      add(d,{title:'收起扩展信息',col_type:'text_center_1',url:$('#noLoading#').lazyRule(function(k){clearMyVar(k);refreshPage(false);return'hiker://empty';},fullKey),extra:{lineVisible:false}});
    }else{
      add(d,{title:'加载标签与相关推荐',desc:'默认不加载，避免阻塞详情首屏',col_type:'text_center_1',url:$('#noLoading#').lazyRule(function(k){putMyVar(k,'1');refreshPage(false);return'hiker://empty';},fullKey),extra:{lineVisible:false}});
    }
    var fav=C.isFav(u);add(d,{title:fav?'★ 取消本地收藏':'☆ 加入本地收藏',desc:historyOk?'已记录本次浏览':'浏览记录写入失败时已自动跳过',col_type:'text_center_1',url:$(u).lazyRule(function(boot,targetUrl,tt,im,ds){require(boot,{headers:{'Cache-Control':'no-cache'}},10110);MadouBoot.loadOnly();MadouCore.toggleFav({url:targetUrl,title:tt,img:im,rawImg:im,desc:ds});refreshPage(false);return'toast://收藏状态已更新';},C.bootstrap,u,title||'影片',rawCover||'',meta||''),extra:{lineVisible:false}});
    setResult(d);
  };

  R.search=function(){
    var kw=C.param('kw',''),page=1,d=[],searchJs,r,cards,i;try{if(!kw&&typeof MY_KEYWORD!=='undefined')kw=str(MY_KEYWORD);}catch(e0){}try{page=Number(MY_PAGE||1);}catch(e1){}kw=str(kw).replace(/^\s+|\s+$/g,'');try{setPageTitle(kw?'搜索 · '+kw:'搜索');}catch(e2){}
    searchJs="(function(){var q=String(input||'').replace(/^\\s+|\\s+$/g,'');return q?('hiker://page/madouSearch?rule=&simple=true&kw='+encodeURIComponent(q)):'toast://请输入关键词';})()";
    add(d,{title:kw?'重新搜索：'+kw:'搜索全站内容',desc:'输入片名、演员或关键词',col_type:'text_1',url:'input://'+JSON.stringify({value:kw,hint:'输入片名、演员或关键词',js:searchJs}),extra:{lineVisible:false}});
    if(!kw){var groups=groupsFast(false);section(d,'快速浏览','分类索引本地读取');for(i=0;i<groups.length&&i<10;i++)add(d,{title:groups[i].name,col_type:'scroll_button',url:C.page('madouCategories',{g:groups[i].name})});setResult(d);return;}
    r=C.searchHtml(kw,page);cards=C.parseCards(r.html,r.url);section(d,'搜索结果',cards.length?'找到 '+cards.length+' 项':'没有找到匹配内容');renderCards(d,cards,0,'madou_t10_search_');setResult(d);
  };

  R.favorites=function(){try{setPageTitle('本地收藏');}catch(e0){}var d=[],a=C.readList(C.favoriteKey),i,c;section(d,'本地收藏',a.length+' 项');for(i=0;i<a.length;i++){c=a[i];add(d,{title:c.title||'影片',desc:c.desc||'',pic_url:c.img||C.image(c.rawImg,c.url),url:C.page('madouDetail',{u:c.url,t:c.title||'影片',im:c.rawImg||'',ds:c.desc||''}),col_type:'movie_2'});}if(!a.length)section(d,'还没有收藏','进入详情页后可加入本地收藏。');setResult(d);};
  R.history=function(){try{setPageTitle('浏览历史');}catch(e0){}var d=[],a=C.readList(C.historyKey),i,c;section(d,'最近浏览',a.length+' 项');for(i=0;i<a.length;i++){c=a[i];add(d,{title:c.title||'影片',desc:c.desc||'',pic_url:c.img||C.image(c.rawImg,c.url),url:C.page('madouDetail',{u:c.url,t:c.title||'影片',im:c.rawImg||'',ds:c.desc||''}),col_type:'movie_2'});}if(!a.length)section(d,'暂无历史','打开详情页后自动记录。');setResult(d);};
  R.settings=function(){try{setPageTitle('设置与诊断');}catch(e0){}var d=[],groups=readGroups(),feeds=readFeedStore();section(d,'运行信息','性能优先运行时');add(d,{title:'版本',desc:R.version+' · Build '+R.build,col_type:'text_1',url:'hiker://empty'});add(d,{title:'分类索引',desc:groups.length+' 个大分类 · 本地读取',col_type:'text_1',url:'hiker://empty'});add(d,{title:'内容缓存',desc:feeds.length+' 个最近页面 · 每页最多30项',col_type:'text_1',url:'hiker://empty'});add(d,{title:'清空页面缓存',desc:'不影响收藏和历史',col_type:'text_center_1',url:$('#noLoading#').lazyRule(function(){try{clearItem('madou_t10_category_index_v1');}catch(e){}try{clearItem('madou_t10_feed_cache_v1');}catch(e2){}refreshPage(false);return'toast://页面缓存已清空';}),extra:{lineVisible:false}});add(d,{title:'原站网页',desc:C.base,col_type:'text_center_1',url:'web://'+C.base+'/',extra:{lineVisible:false}});setResult(d);};
})();


/* module: storageRescue (apps/video/madou/releases/0.1.0-test.12/storage_rescue.js) */
/* 麻豆传媒 Test12A - private-file storage rescue */
var MadouT12State=(function(){
  if(typeof MadouCore==='undefined'||typeof MadouRemoteRuntime==='undefined') throw new Error('Madou runtime unavailable');
  var C=MadouCore,R=MadouRemoteRuntime;
  var ROOT='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/madou/';
  var S={};
  S.SETTINGS_FILE='madou_t12_settings.json';
  S.PLAY_CACHE_FILE='madou_t12_media_cache.json';
  S.PLAY_DIAG_FILE='madou_t12_play_diag.txt';
  S.FAVORITES_FILE='madou_t12_favorites.json';
  S.HISTORY_FILE='madou_t12_history.json';
  S.PAGE_TPL_FILE='madou_t12_page_templates.json';
  S.PLAY_TTL=30*60*1000;
  C.version='0.1.0-test.12';C.build=10112;R.version='0.1.0-test.12';R.build=10112;C.bootstrap=ROOT+'bootstrap_test_v12_b10112.js?v=10112';
  S.str=function(v){return v===undefined||v===null?'':String(v);};
  S.hash=function(v){var x=S.str(v),h=0,i;for(i=0;i<x.length;i++)h=((h<<5)-h+x.charCodeAt(i))|0;return Math.abs(h);};
  S.readFile=function(name,def){var s='';try{s=S.str(readFile(name));}catch(e){}return s||def||'';};
  S.writeFile=function(name,text){try{saveFile(name,S.str(text));return true;}catch(e){return false;}};
  S.deleteFile=function(name){try{deleteFile(name);return true;}catch(e){return false;}};
  S.readJson=function(name,def){var s=S.readFile(name,'');if(!s)return def;try{return JSON.parse(s);}catch(e){return def;}};
  S.writeJson=function(name,obj,maxChars){var s='';try{s=JSON.stringify(obj);}catch(e){return false;}if(maxChars&&s.length>maxChars)return false;return S.writeFile(name,s);};
  S.settings=function(){var o=S.readJson(S.SETTINGS_FILE,{});if(!o||typeof o!=='object')o={};return{detailMode:/^(manual|tags|all)$/.test(S.str(o.detailMode))?S.str(o.detailMode):'manual',sniffFallback:o.sniffFallback===true};};
  S.saveSettings=function(patch){var o=S.settings(),k;for(k in patch)if(patch.hasOwnProperty(k))o[k]=patch[k];return S.writeJson(S.SETTINGS_FILE,o,12000);};
  function legacyArray(key){var raw='[]',a=[];try{raw=S.str(getItem(key,'[]'));a=JSON.parse(raw);}catch(e){a=[];}return Object.prototype.toString.call(a)==='[object Array]'?a:[];}
  function fileForKey(key){return key===C.favoriteKey?S.FAVORITES_FILE:S.HISTORY_FILE;}
  C.slimItem=function(item){var x=item||{},img=S.str(x.img||''),raw=S.str(x.rawImg||'');if(img.length>1800||/^data:/i.test(img))img='';if(raw.length>1800||/^data:/i.test(raw))raw='';return{url:S.str(x.url||'').substring(0,1800),title:S.str(x.title||'影片').substring(0,180),img:img,rawImg:raw,desc:S.str(x.desc||'').substring(0,240),time:Number(x.time||Date.now())};};
  C.readList=function(key){var fn=fileForKey(key),a=S.readJson(fn,null),i,out=[];if(Object.prototype.toString.call(a)!=='[object Array]'){a=legacyArray(key);if(a.length)S.writeJson(fn,a,220000);}for(i=0;i<(a||[]).length;i++)if(a[i]&&a[i].url)out.push(C.slimItem(a[i]));return out;};
  C.writeList=function(key,items){var fn=fileForKey(key),src=items||[],out=[],max=key===C.historyKey?60:90,i,s;for(i=0;i<src.length&&i<max;i++)out.push(C.slimItem(src[i]));s=JSON.stringify(out);while(s.length>180000&&out.length>10){out=out.slice(0,Math.max(10,Math.floor(out.length/2)));s=JSON.stringify(out);}return S.writeFile(fn,s);};
  C.addHistory=function(item){var old=C.readList(C.historyKey),cur=C.slimItem(item),out=[cur],i;for(i=0;i<old.length&&out.length<60;i++)if(old[i]&&old[i].url!==cur.url)out.push(C.slimItem(old[i]));return C.writeList(C.historyKey,out);};
  C.toggleFav=function(item){var old=C.readList(C.favoriteKey),cur=C.slimItem(item),out=[],hit=false,i;for(i=0;i<old.length;i++){if(old[i]&&old[i].url===cur.url)hit=true;else out.push(C.slimItem(old[i]));}if(!hit)out.unshift(cur);C.writeList(C.favoriteKey,out);return !hit;};
  C.isFav=function(url){var a=C.readList(C.favoriteKey),i;for(i=0;i<a.length;i++)if(a[i]&&a[i].url===url)return true;return false;};
  C.pageUrl=function(base,page,html1){
    page=parseInt(page,10)||1;if(page<=1)return base;
    var map=S.readJson(S.PAGE_TPL_FILE,{}),key=String(S.hash('page2:'+base)),tpl=S.str(map[key]||'');
    if(!tpl&&html1){tpl=C.discoverPage2(html1,base);if(tpl){map[key]=tpl;S.writeJson(S.PAGE_TPL_FILE,map,70000);}}
    if(tpl){if(/[?&](page|paged|p)=\d+/i.test(tpl))return tpl.replace(/([?&](?:page|paged|p)=)\d+/i,'$1'+page);if(/\/page\/\d+\/?/i.test(tpl))return tpl.replace(/\/page\/\d+\/?/i,'/page/'+page+'/');if(/\/\d+\/?(?:\?|$)/.test(tpl))return tpl.replace(/\/\d+\/?(?=\?|$)/,'/'+page+'/');}
    if(/[?&](page|paged|p)=\d+/i.test(base))return base.replace(/([?&](?:page|paged|p)=)\d+/i,'$1'+page);if(/\/page\/\d+\/?/i.test(base))return base.replace(/\/page\/\d+\/?/i,'/page/'+page+'/');return base.replace(/\/$/,'')+'/page/'+page+'/';
  };
  C._t12Html={};C._t12HtmlTs={};
  C.fetchHtml=function(url,force){var target=S.str(url||C.base+'/'),now=Date.now(),old=C._t12Html[target]||'',ts=Number(C._t12HtmlTs[target]||0),h='';if(!force&&old&&now-ts<180000)return old;try{h=S.str(fetch(target,{timeout:6500,headers:C.headers(target)}));}catch(e){}if(!C.isBadHtml(h)){C._t12Html[target]=h;C._t12HtmlTs[target]=now;return h;}return old||h;};
  return S;
})();

/* module: defaultDetailPlayback (apps/video/madou/releases/0.1.0-test.13/default_detail_playback.js) */
/* 麻豆传媒 Test13 - default detail extras + restored proven playback */
(function(){
  if(typeof MadouCore==='undefined'||typeof MadouRemoteRuntime==='undefined'||typeof MadouT12State==='undefined') throw new Error('Madou Test13 base unavailable');
  var C=MadouCore,R=MadouRemoteRuntime,S=MadouT12State;
  var ROOT='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/madou/';
  var DETAIL_FILE='madou_t13_detail_models.json';
  var DETAIL_TTL=30*60*1000;
  C.version='0.1.0-test.13';C.build=10113;R.version='0.1.0-test.13';R.build=10113;
  C.bootstrap=ROOT+'bootstrap_test_v13_b10113.js?v=10113';

  function str(v){return v===undefined||v===null?'':String(v);}
  function add(d,x){d.push(x);}
  function section(d,t,desc){add(d,{title:t,desc:desc||'',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});}
  function divider(d){add(d,{col_type:'line'});}
  function hash(v){return S.hash(v);}
  function rawImage(c){var x=str((c&&c.rawImg)||'');if(x)return x;var y=str((c&&c.img)||''),p=y.indexOf('@headers=');return p>0?y.substring(0,p):y;}
  function routeCard(c){return C.page('madouDetail',{u:c.url,t:c.title||'影片',im:rawImage(c),ds:c.desc||''});}
  function renderCards(d,cards,limit,prefix){var max=limit||cards.length,i,c;for(i=0;i<cards.length&&i<max;i++){c=cards[i]||{};add(d,{title:c.title||'影片',desc:c.desc||'',pic_url:c.img||'',img:c.img||'',url:routeCard(c),col_type:'movie_2',extra:{lineVisible:false,id:(prefix||'madou_t13_card_')+i}});}}

  function directFromHtml(html,base){
    var src=[];try{src=C.mediaSources(html,base)||[];}catch(e0){src=[];}
    src.sort(function(a,b){try{return C.mediaScore(b)-C.mediaScore(a);}catch(e){return 0;}});
    return src.length?src[0]:'';
  }
  function playerTarget(html,detailUrl){
    var s=str(html).replace(/\\u002[fF]/g,'/').replace(/\\u003[aA]/g,':').replace(/\\\//g,'/'),m,u;
    m=s.match(/<iframe\b[^>]*(?:src|data-src|data-url)\s*=\s*["']([^"']+)["'][^>]*>/i);
    if(m){try{u=C.abs(m[1],detailUrl);}catch(e0){}if(u)return u;}
    m=s.match(/(?:playerUrl|player_url|embedUrl|embed_url|iframe|player|embed|playUrl|play_url)\s*[:=]\s*["']([^"']+)["']/i);
    if(m){try{u=C.abs(m[1],detailUrl);}catch(e1){}if(u)return u;}
    return detailUrl;
  }
  function directPlay(url,ref){
    return url+';{User-Agent@'+C.ua+'&&Referer@'+ref+'}#isVideo=true#';
  }
  function sniffPlay(target,detailUrl,id){
    return {title:'▶ 立即播放',desc:'网页媒体自动提取',col_type:'text_center_1',url:'video://'+target,extra:{id:id,lineVisible:false,blockRules:['.jpg','.jpeg','.png','.gif','.webp','.svg','.ico','banner','advert','ads','doubleclick','googleads','analytics'],videoRules:['.m3u8','.mp4','m3u8','mp4'],videoExcludeRules:['advert','promo','banner','?ad='],cacheM3u8:true,referer:detailUrl}};
  }

  function compactDetail(x,u,direct,player){
    var o={url:str(u).substring(0,1800),title:str(x&&x.title||'').substring(0,220),cover:str(x&&x.cover||'').substring(0,1800),date:str(x&&x.date||'').substring(0,80),duration:str(x&&x.duration||'').substring(0,80),direct:str(direct||'').substring(0,3500),player:str(player||u).substring(0,2200),tags:[],related:[],ts:Date.now()},i,c,raw;
    for(i=0;i<((x&&x.tags)||[]).length&&i<16;i++){c=x.tags[i]||{};if(c.name&&c.url)o.tags.push({name:str(c.name).substring(0,80),url:str(c.url).substring(0,1600)});}
    for(i=0;i<((x&&x.related)||[]).length&&i<16;i++){c=x.related[i]||{};raw=rawImage(c);if(c.url)o.related.push({url:str(c.url).substring(0,1600),title:str(c.title||'影片').substring(0,180),desc:str(c.desc||'').substring(0,220),rawImg:str(raw).substring(0,1600)});}
    return o;
  }
  function inflate(o){var i,c;if(!o)return null;for(i=0;i<(o.related||[]).length;i++){c=o.related[i];c.img=c.rawImg?C.image(c.rawImg,c.url):'';}return o;}
  function readStore(){var a=S.readJson(DETAIL_FILE,[]);return Object.prototype.toString.call(a)==='[object Array]'?a:[];}
  function readDetail(u){var a=readStore(),now=Date.now(),i,x;for(i=0;i<a.length;i++){x=a[i];if(x&&x.url===u&&now-Number(x.ts||0)<DETAIL_TTL)return inflate(x);}return null;}
  function saveDetail(model){var a=readStore(),out=[model],i,txt;for(i=0;i<a.length&&out.length<12;i++)if(a[i]&&a[i].url!==model.url&&Date.now()-Number(a[i].ts||0)<DETAIL_TTL)out.push(a[i]);txt=JSON.stringify(out);while(txt.length>180000&&out.length>2){out.pop();txt=JSON.stringify(out);}try{saveFile(DETAIL_FILE,txt);}catch(e){}}

  R.detail=function(){
    var u=C.param('u',''),seedTitle=C.param('t',''),seedImg=C.param('im',''),seedDesc=C.param('ds','');
    try{setPageTitle(seedTitle||'影片详情');}catch(e0){}
    var d=[],x=readDetail(u),html='',title=seedTitle||'影片',rawCover=seedImg||'',cover='',meta=seedDesc||'',direct='',target=u,i,historyOk=false;
    if(!x){
      try{html=str(fetch(u,{timeout:6500,headers:C.headers(u)}));}catch(e1){html='';}
      if(!C.isBadHtml(html)){
        try{x=C.detail(html,u);}catch(e2){x=null;}
        direct=directFromHtml(html,u);target=playerTarget(html,u);
        if(x){x=compactDetail(x,u,direct,target);saveDetail(x);x=inflate(x);}
      }
    }
    if(x){title=x.title||title;rawCover=x.cover||rawCover;meta=(x.date||'')+(x.date&&x.duration?' · ':'')+(x.duration||'')||meta;direct=x.direct||'';target=x.player||u;}
    try{setPageTitle(title||'影片详情');}catch(e3){}
    cover=rawCover?C.image(rawCover,u):'';
    try{historyOk=C.addHistory({url:u,title:title||'影片',img:cover,rawImg:rawCover,desc:meta||''});}catch(e4){}
    if(cover)add(d,{title:'',pic_url:cover,img:cover,url:'hiker://empty',col_type:'pic_1_full',extra:{lineVisible:false}});
    add(d,{title:title||'影片',desc:meta||'',col_type:'text_center_1',url:'hiker://empty',extra:{lineVisible:false}});
    if(direct)add(d,{title:'▶ 立即播放',desc:'直连播放',col_type:'text_center_1',url:directPlay(direct,u),extra:{id:'madou_t13_play_'+hash(u),lineVisible:false}});
    else add(d,sniffPlay(target||u,u,'madou_t13_play_'+hash(u)));
    divider(d);

    if(x&&x.tags&&x.tags.length){
      section(d,'相关标签','');
      for(i=0;i<x.tags.length&&i<16;i++)add(d,{title:x.tags[i].name,col_type:'scroll_button',url:C.page('madouList',{u:x.tags[i].url,page:'fypage',n:x.tags[i].name}),extra:{lineVisible:false}});
    }
    if(x&&x.related&&x.related.length){section(d,'相关推荐','');renderCards(d,x.related,16,'madou_t13_related_');}
    if(!x)section(d,'扩展信息加载失败','当前网络未取到完整详情；播放仍按原网页媒体解析策略处理。');

    var fav=C.isFav(u);
    add(d,{title:fav?'★ 取消本地收藏':'☆ 加入本地收藏',desc:historyOk?'已记录本次浏览':'浏览记录写入失败时已自动跳过',col_type:'text_center_1',url:$(u).lazyRule(function(boot,targetUrl,tt,im,ds){require(boot,{headers:{'Cache-Control':'no-cache'}},10113);MadouBoot.loadOnly();MadouCore.toggleFav({url:targetUrl,title:tt,img:im,rawImg:im,desc:ds});refreshPage(false);return'toast://收藏状态已更新';},C.bootstrap,u,title||'影片',rawCover||'',meta||''),extra:{lineVisible:false}});
    setResult(d);
  };

  R.settings=function(){
    try{setPageTitle('运行说明');}catch(e0){}
    var d=[];
    section(d,'当前策略','Test13 已取消详情加载/免嗅开关，避免设置动作再次触发旧私有 KV 问题。');
    add(d,{title:'详情信息',desc:'标签 + 相关推荐默认开启；首次进入请求一次详情，30分钟内复用结构化详情缓存。',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});
    add(d,{title:'播放',desc:'恢复已实机验证可播放的策略：详情直链优先；无直链时使用 video:// 对播放器/详情页做媒体自动提取。',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});
    add(d,{title:'存储',desc:'收藏、历史、详情缓存继续使用规则私有文件；本页不提供任何需要写 setItem 的设置项。',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});
    add(d,{title:'版本',desc:'Test13 · Build 10113',col_type:'text_1',url:'hiker://empty',extra:{lineVisible:false}});
    setResult(d);
  };
})();

/* module: stablePatch (apps/video/madou/releases/0.1.0/stable_patch.js) */
/* 麻豆传媒 Stable 0.1.0 - promoted from Test13 */
(function(C,R){
  if(!C||!R) throw new Error('Madou stable base runtime missing');
  C.version='0.1.0'; C.build=10114;
  R.version='0.1.0'; R.build=10114;
  C.bootstrap='https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/apps/video/madou/bootstrap_stable_v1_b10114.js?v=10114';
})(MadouCore,MadouRemoteRuntime);


if(typeof MadouRemoteRuntime==="undefined")throw new Error("本地模块未导出: MadouRemoteRuntime");return (typeof MadouRemoteRuntime.module==="function")?MadouRemoteRuntime.module():MadouRemoteRuntime;

})()
