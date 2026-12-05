/* Tiankong Shared Script: JAV 聚合播放引擎 2.0.0-test.1 (Build 20001) — 100% local, zero GitHub runtime dependency. */

(function(){

var JAVPlayback;

(function(){

  var src="/* Shared JAV Playback SDK 1.0.0-test.2 - Hiker ES5 runtime */\nJAVPlayback={\n  version:'1.0.0-test.2',\n  managerUrl:'https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/shared/jav-playback/manager.js',\n  channel:'test',\n  ua:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',\n  providers:function(){return[\n    {id:'missav',name:'MissAV',icon:'https://missav.ws/favicon.ico'},\n    {id:'123av',name:'123AV',icon:'https://123av.com/favicon.ico'},\n    {id:'jable',name:'Jable',icon:'https://jable.tv/favicon.ico'}\n  ];},\n  normalizeCode:function(code){var s=String(code||'').trim().toLowerCase().replace(/[＿_\\s]+/g,'-');var fm=s.match(/fc2[^0-9]*(?:ppv[^0-9]*)?(\\d+)/i);if(fm)return 'fc2-ppv-'+fm[1];return s.replace(/--+/g,'-');},\n  origin:function(url){var m=String(url||'').match(/^(https?:\\/\\/[^\\/]+)/i);return m?m[1]:'';},\n  cleanUrl:function(url){return String(url||'').replace(/\\\\u002[fF]/g,'/').replace(/\\\\\\//g,'/').replace(/&amp;/g,'&').trim();},\n  hls:function(url,referer,origin){var u=this.cleanUrl(url);if(!u)return '';var hs=[];if(referer)hs.push('Referer@'+String(referer).replace(/;/g,'；；'));if(origin)hs.push('Origin@'+String(origin).replace(/;/g,'；；'));hs.push('User-Agent@'+this.ua.replace(/;/g,'；；'));return u+'#isVideo=true#;{'+hs.join('&&')+'}';},\n  html:function(url,referer,timeout){var h={'User-Agent':this.ua};if(referer)h.Referer=referer;return String(fetch(url,{headers:h,timeout:timeout||8000})||'');},\n  webHtml:function(url,referer){try{return String(fetchCodeByWebView(url,{headers:{'User-Agent':this.ua,'Referer':referer||this.origin(url)+'/'},timeout:12000})||'');}catch(e){return '';}},\n  findM3u8:function(text){var s=this.cleanUrl(text),m=s.match(/https?:\\/\\/[^\\s\"'<>]+?\\.m3u8(?:\\?[^\\s\"'<>]*)?/ig);return m&&m.length?m:[];},\n  absolute:function(base,u){u=this.cleanUrl(u);if(!u)return '';if(/^https?:\\/\\//i.test(u))return u;if(u.indexOf('//')===0)return 'https:'+u;var o=this.origin(base);if(u.charAt(0)==='/')return o+u;return String(base).replace(/[^\\/]*(?:\\?.*)?$/,'')+u;},\n  highest:function(master,headers){var txt='';try{txt=String(fetch(master,{headers:headers||{},timeout:7500})||'');}catch(e){return master;}if(txt.indexOf('#EXT-X-STREAM-INF')<0)return master;var lines=txt.replace(/\\r/g,'').split('\\n'),best=null,i,j,inf,u,rm,bm,h,b;for(i=0;i<lines.length;i++){if(lines[i].indexOf('#EXT-X-STREAM-INF:')!==0)continue;inf=lines[i];j=i+1;while(j<lines.length&&(!String(lines[j]).trim()||String(lines[j]).trim().charAt(0)==='#'))j++;if(j>=lines.length)continue;u=this.absolute(master,String(lines[j]).trim());rm=inf.match(/RESOLUTION=\\d+x(\\d+)/i);bm=inf.match(/BANDWIDTH=(\\d+)/i);h=rm?parseInt(rm[1],10):0;b=bm?parseInt(bm[1],10):0;if(!best||h>best.h||(h===best.h&&b>best.b))best={url:u,h:h,b:b};}return best&&best.url?best.url:master;},\n  missavVariants:function(code){var lc=this.normalizeCode(code),roots=['https://missav.ws/dm247/cn','https://missav.ws/cn','https://missav.ai/cn'];function defs(root){return[{name:'默认视频',url:root+'/'+lc},{name:'中文字幕',url:root+'/'+lc+'-chinese-subtitle'},{name:'无码流出',url:root+'/'+lc+'-uncensored-leak'},{name:'无码版',url:root+'/'+lc+'-uncensored'},{name:'流出版',url:root+'/'+lc+'-leaked'}];}function valid(html){var s=String(html||''),l=s.toLowerCase();if(s.length<500)return false;var hit=l.indexOf(lc)>=0||l.indexOf(lc.replace(/-/g,''))>=0;var media=/m3u8|playlist|video|player|source/.test(l);var bad=/(404|page not found|video not found|not found<\\/title>)/i.test(l);return hit&&media&&!bad;}var ri,a,req,res,out,i;for(ri=0;ri<roots.length;ri++){a=defs(roots[ri]);req=[];for(i=0;i<a.length;i++)req.push({url:a[i].url,options:{headers:{'User-Agent':this.ua,'Referer':this.origin(roots[ri])+'/'},timeout:5200}});res=[];try{res=batchFetch(req)||[];}catch(e){res=[];}out=[];for(i=0;i<a.length;i++)if(valid(res[i]))out.push(a[i]);if(out.length)return out;}return [];},\n  resolveMissavVariant:function(item,code){var detail=String(item&&item.url||''),origin=this.origin(detail),headers={'User-Agent':this.ua,'Referer':detail,'Origin':origin};if(!detail)return 'toast://MissAV 线路无效';try{var html=String(fetch(detail,{headers:headers,timeout:8500})||''),s=this.cleanUrl(html),master='';var pm=html.match(/'m3u8([\\s\\S]*?)video/);if(pm){var pp=String(pm[1]||'').split('|').reverse();if(pp.length>=9)master=pp[1]+'://'+pp[2]+'.'+pp[3]+'/'+pp[4]+'-'+pp[5]+'-'+pp[6]+'-'+pp[7]+'-'+pp[8]+'/playlist.m3u8';}if(!master){var ms=this.findM3u8(s);if(ms.length)master=ms[0];}if(!master){var wh=this.webHtml(detail,origin+'/');var wm=this.findM3u8(wh);if(wm.length)master=wm[0];}if(!master)return 'video://'+detail;var play=this.highest(master,headers);return this.hls(play,detail,origin);}catch(e){return 'video://'+detail;}},\n  resolveMissav:function(code){var items=this.missavVariants(code),manager=this.managerUrl,channel=this.channel;if(!items.length)return 'toast://MissAV 暂无该番号视频';return $(items.map(function(x){return x.name;}),1,'MissAV').select(function(items,code,manager,channel){var i=-1,j;for(j=0;j<items.length;j++)if(items[j].name===input){i=j;break;}if(i<0)return 'hiker://empty';eval(fetch(manager,{timeout:10000,headers:{'Cache-Control':'no-cache'}}));var sdk=JAVPlaybackManager.load(channel);return sdk.resolveMissavVariant(items[i],code);},items,code,manager,channel);},\n  decodePlayerObject:function(html){var s=String(html||''),m=s.match(/JSON\\.parse\\(\\s*'((?:\\\\.|[^'])*)'\\s*\\)/i);if(!m)m=s.match(/JSON\\.parse\\(\\s*\"((?:\\\\.|[^\"])*)\"\\s*\\)/i);if(!m)return null;var raw=String(m[1]||'');raw=raw.replace(/\\\\u([0-9a-fA-F]{4})/g,function(_,h){return String.fromCharCode(parseInt(h,16));}).replace(/\\\\\\//g,'/').replace(/\\\\\"/g,'\"').replace(/\\\\'/g,\"'\");try{return JSON.parse(raw);}catch(e1){try{return JSON.parse(raw.replace(/\\\\/g,''));}catch(e2){return null;}}},\n  urlsFromObject:function(obj){var text='';try{text=JSON.stringify(obj||{});}catch(e){text='';}return this.findM3u8(text);},\n  parse123Player:function(html){var obj=this.decodePlayerObject(html),urls=obj?this.urlsFromObject(obj):[];if(urls.length)return urls;return this.findM3u8(html);},\n  find123Detail:function(code){var lc=this.normalizeCode(code),langs=['zh','cn','en'],suffix=['-uncensored-leaked',''],i,j,url,h;for(i=0;i<langs.length;i++)for(j=0;j<suffix.length;j++){url='https://123av.com/'+langs[i]+'/v/'+lc+suffix[j];try{h=this.html(url,'https://123av.com/',6500);if(h&&h.length>500&&!/(404|not found|请检查地址栏中的URL)/i.test(h))return{url:url,html:h,lang:langs[i]};}catch(e){}}for(i=0;i<langs.length;i++){url='https://123av.com/'+langs[i]+'/search?keyword='+encodeURIComponent(lc);try{h=this.html(url,'https://123av.com/',6500);var re=/href=[\"']([^\"']*\\/v\\/[^\"']+)[\"']/ig,m;while((m=re.exec(h))){var du=this.absolute(url,m[1]),low=String(du).toLowerCase();if(low.indexOf(lc)>=0||low.replace(/-/g,'').indexOf(lc.replace(/-/g,''))>=0){return{url:du,html:this.html(du,url,6500),lang:langs[i]};}}}catch(e2){}}return null;},\n  follow123Continue:function(detail){var h=String(detail.html||'');if(!/click here to continue/i.test(h))return detail;var m=h.match(/href=[\"']([^\"']+)[\"']/i);if(!m)return detail;var u=this.absolute(detail.url,m[1]);try{return{url:u,html:this.html(u,detail.url,6500),lang:detail.lang};}catch(e){return detail;}},\n  resolve123:function(code){var detail=this.find123Detail(code);if(!detail)return 'toast://123AV 暂无该番号视频';detail=this.follow123Continue(detail);var direct=this.parse123Player(detail.html),i,playPages=[],names=[],headers=[],urls=[];if(direct.length){for(i=0;i<direct.length;i++){urls.push(this.cleanUrl(direct[i]));names.push('线路'+(i+1));headers.push({Referer:detail.url,'User-Agent':this.ua});}return this.playlistOrOne(urls,names,headers);}var idm=String(detail.html||'').match(/(?:\\bid\\b|videoId|video_id)\\s*[:=]\\s*[\"']?(\\d{2,})/i);if(!idm)idm=String(detail.html||'').match(/v-scope[^>]*[^\\n]{0,500}?id\\s*:\\s*(\\d+)/i);if(idm){try{var ajax='https://123av.com/'+(detail.lang||'zh')+'/ajax/v/'+idm[1]+'/videos';var raw=String(fetch(ajax,{headers:{'User-Agent':this.ua,'Referer':detail.url,'Accept':'application/json'},timeout:7500})||''),j=JSON.parse(raw),watch=j&&j.result&&j.result.watch||[];for(i=0;i<watch.length;i++)if(watch[i]&&watch[i].url)playPages.push(String(watch[i].url));}catch(e3){}}for(i=0;i<playPages.length;i++){try{var ph=this.html(playPages[i],detail.url,7500),pu=this.parse123Player(ph),k;for(k=0;k<pu.length;k++){urls.push(this.cleanUrl(pu[k]));names.push('线路'+(urls.length));var ref=this.origin(playPages[i]);if(/javplayer\\.me/i.test(playPages[i]))ref='https://javplayer.me';headers.push({Referer:ref+'/' ,'User-Agent':this.ua});}}catch(e4){}}if(urls.length)return this.playlistOrOne(urls,names,headers);return 'video://'+detail.url;},\n  playlistOrOne:function(urls,names,headers){var clean=[],cn=[],ch=[],seen={},i,u;for(i=0;i<urls.length;i++){u=this.cleanUrl(urls[i]);if(!u||seen[u])continue;seen[u]=1;clean.push(u+'#isVideo=true#');cn.push(names[i]||('线路'+clean.length));ch.push(headers[i]||{});}if(!clean.length)return '';if(clean.length===1){var h=ch[0]||{};return this.hls(clean[0].replace('#isVideo=true#',''),h.Referer||'',h.Origin||'');}return JSON.stringify({urls:clean,names:cn,headers:ch});},\n  resolveJable:function(code){var lc=this.normalizeCode(code).replace(/^fc2-ppv-/,'fc2ppv-'),detail='https://jable.tv/videos/'+lc+'/',h,urls,headers={'User-Agent':this.ua,'Referer':detail};try{h=this.html(detail,'https://jable.tv/',8000);urls=this.findM3u8(h);if(urls.length)return this.hls(this.highest(urls[0],headers),detail,this.origin(detail));}catch(e){}h=this.webHtml(detail,'https://jable.tv/');urls=this.findM3u8(h);if(urls.length)return this.hls(this.highest(urls[0],headers),detail,this.origin(detail));return 'video://'+detail;},\n  resolve:function(id,code){id=String(id||'').toLowerCase();if(!code)return 'toast://缺少番号';if(id==='missav')return this.resolveMissav(code);if(id==='123av')return this.resolve123(code);if(id==='jable')return this.resolveJable(code);return 'toast://未知播放站点';},\n  providerUrl:function(id,code){var manager=this.managerUrl,channel=this.channel;return $('#noLoading#').lazyRule(function(manager,channel,id,code){try{eval(fetch(manager,{timeout:10000,headers:{'Cache-Control':'no-cache'}}));var sdk=JAVPlaybackManager.load(channel);return sdk.resolve(id,code);}catch(e){return 'toast://'+id+' 解析失败：'+String(e.message||e);}},manager,channel,id,code);},\n  renderInto:function(d,opt){opt=opt||{};var code=String(opt.code||'').trim().toUpperCase(),ps=this.providers(),i,p;for(i=0;i<ps.length;i++){p=ps[i];d.push({title:p.name,pic_url:p.icon,img:p.icon,url:this.providerUrl(p.id,code),col_type:'icon_1_left_pic',extra:{lineVisible:false,pageTitle:p.name+' · '+code}});}}\n};";

  eval(src);

  if(!JAVPlayback)throw new Error("JAV Playback base SDK 导出失败");

  JAVPlayback.version='1.0.0-test.4';
  JAVPlayback.providers=function(){return[
    {id:'missav',name:'MissAV',icon:'https://missav.live/favicon.ico'},
    {id:'123av',name:'123AV',icon:'https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/shared/jav-playback/assets/123av.svg'},
    {id:'jable',name:'Jable',icon:'https://jable.tv/favicon.ico'}
  ];};
  JAVPlayback.missavBases=function(){return['https://missav.live','https://missav.ws','https://missav.ai','https://missav123.com'];};
  JAVPlayback.missavLabel=function(url){var u=String(url||'').toLowerCase();if(u.indexOf('chinese-subtitle')>=0)return'中文字幕';if(u.indexOf('uncensored-leak')>=0)return'无码流出';if(u.indexOf('uncensored')>=0)return'无码版';if(u.indexOf('leaked')>=0)return'流出版';return'默认视频';};
  JAVPlayback.missavSearch=function(code){var lc=this.normalizeCode(code),bases=this.missavBases(),bi,base,search,h,list,i,href,abs,out,seen,low;for(bi=0;bi<bases.length;bi++){base=bases[bi];search=base+'/cn/search/'+encodeURIComponent(lc);try{h=this.html(search,base+'/',7000);}catch(e){h='';}if(!h||h.length<300){try{h=this.webHtml(search,base+'/');}catch(e0){h='';}}if(!h||h.length<300)continue;out=[];seen={};try{list=pdfa(h,'.grid&&.relative:has(a[href])')||[];}catch(e2){list=[];}for(i=0;i<list.length;i++){try{href=pdfh(list[i],'a&&href')||'';}catch(e3){href='';}if(!href)continue;abs=this.absolute(search,href);low=String(abs).toLowerCase();if(low.indexOf(lc)<0&&low.replace(/-/g,'').indexOf(lc.replace(/-/g,''))<0)continue;if(seen[abs])continue;seen[abs]=1;out.push({name:this.missavLabel(abs),url:abs,base:base});}if(!out.length){var re=/href=["']([^"']+)["']/ig,m;while((m=re.exec(h))){abs=this.absolute(search,m[1]);low=String(abs).toLowerCase();if(low.indexOf('/cn/')<0)continue;if(low.indexOf(lc)<0&&low.replace(/-/g,'').indexOf(lc.replace(/-/g,''))<0)continue;if(seen[abs])continue;seen[abs]=1;out.push({name:this.missavLabel(abs),url:abs,base:base});}}if(out.length)return out;}return[];};
  JAVPlayback.extractMissavSource=function(html){var s=String(html||''),direct=this.findM3u8(s);if(direct.length)return direct[0];var m=s.match(/eval.*?source.*?(?:\r?\n|<\/script>)/i);var source='';if(m){var code=String(m[0]||'').replace(/<\/script>[\s\S]*$/i,'');try{eval(code);}catch(e){}if(source)return this.cleanUrl(source);direct=this.findM3u8(code);if(direct.length)return direct[0];}m=s.match(/eval\(function\(p,a,c,k,e,d\)[\s\S]*?<\/script>/i);if(m){var code2=String(m[0]||'').replace(/<\/script>[\s\S]*$/i,'');try{eval(code2);}catch(e2){}if(source)return this.cleanUrl(source);direct=this.findM3u8(code2);if(direct.length)return direct[0];}var um=s.match(/urls:\s*\[\"https:\\\/\\\/[^/]+\\\/([a-f0-9\-]+)\\\/seek/i);if(um)return'https://surrit.com/'+um[1]+'/playlist.m3u8';return'';};
  JAVPlayback.resolveMissavVariant=function(item,code){var detail=String(item&&item.url||''),base=String(item&&item.base||this.origin(detail)||''),headers={'User-Agent':this.ua,'Referer':base+'/' ,'Origin':base},html='',master='',wh='';if(!detail)return'toast://MissAV 线路无效';try{html=this.html(detail,base+'/',9000);master=this.extractMissavSource(html);if(!master){wh=this.webHtml(detail,base+'/');master=this.extractMissavSource(wh);}if(!master)return'video://'+detail;master=this.absolute(detail,master);var play=this.highest(master,headers);return this.hls(play,base+'/',base);}catch(e){return'video://'+detail;}};
  JAVPlayback.resolveMissav=function(code){var items=this.missavSearch(code),manager=this.managerUrl,channel=this.channel;if(!items.length)return'toast://MissAV 暂无该番号视频';var names=[],seen={},i,n,key;for(i=0;i<items.length;i++){key=items[i].name;seen[key]=(seen[key]||0)+1;n=key+(seen[key]>1?' '+seen[key]:'');names.push(n);}return $(names,1,'MissAV').select(function(items,names,code,manager,channel){var i=names.indexOf(input);if(i<0)return'hiker://empty';eval(fetch(manager,{timeout:10000,headers:{'Cache-Control':'no-cache'}}));var sdk=JAVPlaybackManager.load(channel);return sdk.resolveMissavVariant(items[i],code);},items,names,code,manager,channel);};


})();

var __UP=(function(){var old=typeof $!=="undefined"?$.exports:null;var mod=null;try{/* Shared JAV Playback Upgrade 1.1.0-test.1 */
var JAVPlaybackUpgrade11001=(function(){
var VERSION='1.1.0-test.1',BUILD=11001;
function uniq(a){var o=[],s={},i,v;for(i=0;i<(a||[]).length;i++){v=String(a[i]||'').trim();if(!v||s[v])continue;s[v]=1;o.push(v);}return o;}
function apply(S,opt){
if(!S||typeof S.resolve!=='function')throw new Error('JAV Playback base SDK unavailable');opt=opt||{};S.version=VERSION;S.build=BUILD;S._localReentry=!!opt.localReentry;
S._diag=function(id,stage,ok,msg){try{setItem('jav_playback_last_diag',JSON.stringify({time:Date.now(),provider:String(id||''),stage:String(stage||''),ok:!!ok,message:String(msg||'').slice(0,160)}));}catch(_e){}return ok;};
S.codeVariants=function(code){var n=this.normalizeCode(code),a=[n],m=n.match(/^fc2-ppv-(\d+)$/i);if(m)a=a.concat(['fc2ppv-'+m[1],'fc2ppv '+m[1]]);else a=a.concat([n.replace(/-/g,''),n.replace(/-/g,' ')]);return uniq(a);};
S.webFallback=function(u){return u?'video://'+u:'hiker://empty';};
S.providers=function(){return[{id:'missav',name:'MissAV',icon:'https://missav.live/favicon.ico'},{id:'123av',name:'123AV',icon:String(opt.icon123||'https://raw.githubusercontent.com/huoguotiankong/asset-core-7f3/main/shared/jav-playback/assets/123av.svg')},{id:'jable',name:'Jable',icon:'https://jable.tv/favicon.ico'},{id:'av01',name:'AV01',icon:'https://www.av01.tv/favicon.ico'},{id:'tktube',name:'TKTUBE',icon:'https://tktube.com/favicon.ico'},{id:'javguru',name:'JavGuru',icon:'https://jav.guru/favicon.ico'}];};

/* MissAV: keep Test4 parser, improve domain rotation and remember last good base. */
var oldMissSearch=S.missavSearch,oldExtract=S.extractMissavSource;
S.missavBases=function(){var last='';try{last=getItem('jav_playback_missav_base','');}catch(_e){}return uniq([last,'https://missav.live','https://missav.to','https://missav.ws','https://missav.ai','https://missav123.com']);};
S.missavSearch=function(code){var out=oldMissSearch?oldMissSearch.call(this,code):[];if(out&&out.length){try{setItem('jav_playback_missav_base',String(out[0].base||this.origin(out[0].url)||''));}catch(_e){}}return out||[];};
S.extractMissavSource=function(html){var u='';try{u=oldExtract?oldExtract.call(this,html):'';}catch(_e){}if(u)return u;var s=String(html||''),m=s.match(/(?:\?|&|\bid=)([A-Za-z0-9_-]{6,})(?:["'&\s]|$)/i);if(m&&/missav\.to|embedmv|hls/i.test(s))return'https://emb.missav.to/embedmv/hls/'+m[1]+'.m3u8';return'';};

/* AV01: follow current av01.tv redirect to the real content host, then parse direct/script HLS. */
S.av01Detail=function(code){var vs=this.codeVariants(code),i,u,j,loc,h;for(i=0;i<vs.length&&i<3;i++){u='https://www.av01.tv/'+encodeURIComponent(vs[i]);try{j=JSON.parse(String(fetch(u,{onlyHeaders:true,timeout:4500,headers:{'User-Agent':this.ua}})||'{}'));loc=String(j.url||u);if(/\/error\b/i.test(loc))continue;h=this.html(loc,'https://www.av01.tv/',6500);if(h&&h.length>300)return{url:loc,html:h};}catch(e){}}return null;};
S.resolveAV01=function(code){var d=this.av01Detail(code);if(!d)return'toast://AV01 暂无该番号视频';var origin=this.origin(d.url),hdr={'User-Agent':this.ua,'Referer':d.url,'Origin':origin},urls=this.findM3u8(d.html),names=[],hs=[],i;if(!urls.length){var sm=String(d.html).match(/<script[^>]+src=["']([^"']+)["'][^>]*>/i),src=sm?this.absolute(d.url,sm[1]):'',js='',m;if(src)try{js=this.html(src,d.url,6500);m=js.match(/base64,([A-Za-z0-9+\/=]+)/i);if(m)try{urls=this.findM3u8(String(base64Decode(m[1])||''));}catch(_e){}if(!urls.length)urls=this.findM3u8(js);}catch(e){}}
if(urls.length){for(i=0;i<urls.length;i++){names.push('线路 '+(i+1));hs.push(hdr);}this._diag('av01','direct',true,String(urls.length));return this.playlistOrOne(urls,names,hs);}this._diag('av01','fallback',false,d.url);return this.webFallback(d.url);};

/* TKTUBE: self-contained KVS flashvars parser; no dependency on another Hiker rule. */
S.tktubeDetail=function(code){var q=this.normalizeCode(code).replace(/-/g,'--'),search='https://tktube.com/zh/search/'+q+'/',h='',list=[],i,href,title,abs,needle=this.normalizeCode(code).replace(/-/g,'');try{h=this.html(search,'https://tktube.com/',6500);}catch(e){}if(!h)return null;try{list=pdfa(h,'.list-videos&&.item')||[];}catch(e1){}for(i=0;i<list.length;i++){try{href=pdfh(list[i],'a&&href')||'';title=pdfh(list[i],'.title&&Text')||'';}catch(e2){href='';title='';}if(!href)continue;abs=this.absolute(search,href);if(String(title+' '+abs).toLowerCase().replace(/[-_\s]/g,'').indexOf(needle)<0&&i>0)continue;try{return{url:abs,html:this.html(abs,search,6500)};}catch(e3){}}return null;};
S.parseTktube=function(html){var s=String(html||''),m=s.match(/var\s+flashvars\s*=\s*(\{[\s\S]*?\});/i),o=null,urls=[],names=[],ks=['video_alt_url2','video_alt_url','video_url'],ts=['video_alt_url2_text','video_alt_url_text','video_url_text'],i;if(m)try{o=eval('('+m[1]+')');}catch(e){}if(o)for(i=0;i<ks.length;i++)if(o[ks[i]]){urls.push(String(o[ks[i]]));names.push(String(o[ts[i]]||('线路 '+(urls.length))));}if(!urls.length)urls=this.findM3u8(s);return{urls:urls,names:names};};
S.resolveTktube=function(code){var d=this.tktubeDetail(code);if(!d)return'toast://TKTUBE 暂无该番号视频';var p=this.parseTktube(d.html),origin=this.origin(d.url),hs=[],i;if(p.urls.length){for(i=0;i<p.urls.length;i++)hs.push({Referer:d.url,Origin:origin,'User-Agent':this.ua});this._diag('tktube','direct',true,String(p.urls.length));return this.playlistOrOne(p.urls,p.names,hs);}return this.webFallback(d.url);};

/* JavGuru: structured search; direct/WebView media extraction, browser-assisted final fallback. */
S.javguruDetail=function(code){var vs=this.codeVariants(code),i,url,h,list,j,href,title,needle=this.normalizeCode(code).replace(/-/g,'');for(i=0;i<vs.length&&i<3;i++){url='https://jav.guru/?s='+encodeURIComponent(vs[i]);try{h=this.html(url,'https://jav.guru/',6500);}catch(e){h='';}if(!h)continue;try{list=pdfa(h,'main&&.inside-article:has(.imgg)')||[];}catch(e1){list=[];}for(j=0;j<list.length;j++){try{href=pdfh(list[j],'a&&href')||'';title=pdfh(list[j],'h2&&a&&title')||'';}catch(e2){href='';title='';}if(!href)continue;if(String(title+' '+href).toLowerCase().replace(/[-_\s]/g,'').indexOf(needle)<0&&j>0)continue;var abs=this.absolute(url,href);try{return{url:abs,html:this.html(abs,url,6500)};}catch(e3){return{url:abs,html:''};}}}return null;};
S.resolveJavGuru=function(code){var d=this.javguruDetail(code);if(!d)return'toast://JavGuru 暂无该番号视频';var origin=this.origin(d.url),hdr={'User-Agent':this.ua,'Referer':d.url,'Origin':origin},urls=this.findM3u8(d.html),p;if(urls.length){p=this.highest(urls[0],hdr);this._diag('javguru','html',true,p);return this.hls(p,d.url,origin);}try{var wh=this.webHtml(d.url,origin+'/');urls=this.findM3u8(wh);if(urls.length){p=this.highest(urls[0],hdr);this._diag('javguru','webview',true,p);return this.hls(p,d.url,origin);}}catch(e){}return this.webFallback(d.url);};

var baseResolve=S.resolve;
S.resolve=function(id,code){id=String(id||'').toLowerCase();if(id==='av01')return this.resolveAV01(code);if(id==='tktube')return this.resolveTktube(code);if(id==='javguru')return this.resolveJavGuru(code);return baseResolve.call(this,id,code);};
if(S._localReentry)S.providerUrl=function(id,code){return $('#noLoading#').lazyRule(function(id,code){try{return $.require('javdb3').playback().resolve(id,code);}catch(e){return'toast://'+id+' 解析失败：'+String(e.message||e);}},id,code);};
return S;}
return{version:VERSION,build:BUILD,apply:apply};
})();
if(typeof $!=='undefined')$.exports=JAVPlaybackUpgrade11001;
;mod=typeof $!=="undefined"?$.exports:null;}finally{if(typeof $!=="undefined")$.exports=old;}return mod;})();

if(__UP&&typeof __UP.apply==="function")JAVPlayback=__UP.apply(JAVPlayback,{localReentry:true,icon123:"data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20128%20128%22%3E%3Crect%20width%3D%22128%22%20height%3D%22128%22%20rx%3D%2224%22%20fill%3D%22%23181818%22%2F%3E%3Ctext%20x%3D%2215%22%20y%3D%2278%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2242%22%20font-weight%3D%22700%22%20fill%3D%22%23f2f2f2%22%3E123%3C%2Ftext%3E%3Ctext%20x%3D%2282%22%20y%3D%2278%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2228%22%20font-weight%3D%22700%22%20fill%3D%22%23ff4f87%22%3EAV%3C%2Ftext%3E%3C%2Fsvg%3E"});


(function(S, VERSION, BUILD, CORE_PATH, ICON123){
  S.version = VERSION;
  S.build = BUILD;
  S.channel = 'tiankong-shared';
  S.corePath = CORE_PATH;
  S.managerUrl = '';

  function uniq(a){
    var o=[], seen={}, i, v;
    for(i=0;i<(a||[]).length;i++){
      v=String(a[i]||'').trim();
      if(!v||seen[v])continue;
      seen[v]=1; o.push(v);
    }
    return o;
  }

  function normFc2Space(code){
    return String(code||'').toLowerCase().replace(/fc2[^0-9]*ppv[^0-9]*(\d+)/i, 'fc2ppv $1');
  }
  function normFc2Dash(code){
    return String(code||'').toLowerCase().replace(/fc2[^0-9]*ppv[^0-9]*(\d+)/i, 'fc2ppv-$1');
  }

  /* 1. Enhanced Provider Registry (11 sources: 6 existing + 5 CodeLazy additions) */
  S.providers = function(){
    return [
      { id:'missav',     name:'MissAV',     color:'#FF3B30', icon:'https://missav.live/favicon.ico',         searchUrl:function(c){ return 'https://missav.live/cn/search/'+encodeURIComponent(c); } },
      { id:'123av',      name:'123AV',      color:'#2563EB', icon:ICON123,                                    searchUrl:function(c){ return 'https://123av.com/zh/search?keyword='+encodeURIComponent(c); } },
      { id:'jable',      name:'Jable',      color:'#FF8C00', icon:'https://jable.tv/favicon.ico',             searchUrl:function(c){ return 'https://jable.tv/videos/'+encodeURIComponent(normFc2Dash(c))+'/'; } },
      { id:'javfinder',  name:'JavFinder',  color:'#EAB308', icon:'https://javfinder.ai/favicon.ico',         searchUrl:function(c){ return 'https://javfinder.ai/search/movie/'+encodeURIComponent(normFc2Space(c)); } },
      { id:'njav',       name:'JavGo/NJav', color:'#1E90FF', icon:'https://njav.tv/favicon.ico',              searchUrl:function(c){ return 'https://njav.tv/zh/v/'+encodeURIComponent(String(c||'').toLowerCase()); } },
      { id:'av01',       name:'AV01',       color:'#8A2BE2', icon:'https://www.av01.tv/favicon.ico',          searchUrl:function(c){ return 'https://www.av01.tv/'+encodeURIComponent(String(c||'').toLowerCase()); } },
      { id:'tktube',     name:'TKTube',     color:'#10B981', icon:'https://tktube.com/favicon.ico',           searchUrl:function(c){ return 'https://tktube.com/zh/search/'+encodeURIComponent(String(c||'').toLowerCase().replace(/-/g,'--'))+'/'; } },
      { id:'missav_to',  name:'MissAV.to',  color:'#63A233', icon:'https://missav.to/favicon.ico',            searchUrl:function(c){ return 'https://missav.to/search/movie/'+encodeURIComponent(normFc2Space(c)); } },
      { id:'javguru',    name:'JavGuru',    color:'#06B6D4', icon:'https://jav.guru/favicon.ico',             searchUrl:function(c){ return 'https://jav.guru/?s='+encodeURIComponent(c); } },
      { id:'supjav',     name:'SupJav',     color:'#6366F1', icon:'https://supjav.com/favicon.ico',           searchUrl:function(c){ return 'https://supjav.com/zh/?s='+encodeURIComponent(normFc2Space(c)); } },
      { id:'magnet_hub', name:'磁力聚搜',    color:'#64748B', icon:'https://javdb.com/favicon.ico',            searchUrl:function(c){ return 'https://www.google.com/search?q='+encodeURIComponent(c); } }
    ];
  };

  /* 2. Context-free loader expression so ANY mini-app can invoke shared engine inside lazyRule/select */
  function loadSharedInCallback(){
    var __s = (function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/shared/jav-playback/main.js");
    var __m = eval(__s);
    if(!__m || typeof __m.resolve !== 'function') throw new Error('JAV 聚合播放引擎未就绪');
    return __m;
  }

  /* 3. Enhanced MissAV (multi-domain + CodeLazy multi-resolution playlist) */
  var prevMissavBases = S.missavBases;
  S.missavBases = function(){
    var base = prevMissavBases ? prevMissavBases.call(this) : [];
    return uniq(base.concat(['https://missav.live','https://missav.ws','https://missav.ai','https://missav.com','https://missav.to','https://missav123.com']));
  };
  S.resolveMissav = function(code){
    var items = this.missavSearch(code), names = [], seen = {}, i, n, key;
    if(!items.length) return 'toast://MissAV 暂无该番号视频';
    for(i=0;i<items.length;i++){
      key = String(items[i].name||'默认视频')
        .replace(/uncensored-leak/gi, '无码破解')
        .replace(/chinese-subtitle/gi, '中文字幕');
      seen[key] = (seen[key]||0) + 1;
      n = key + (seen[key]>1 ? ' '+seen[key] : '');
      names.push(n);
    }
    return $(names, 1, 'MissAV · 选择版本').select(function(items, names, code){
      var idx = names.indexOf(input);
      if(idx < 0) return 'hiker://empty';
      try{
        var __s = (function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/shared/jav-playback/main.js");
        var sdk = eval(__s);
        return sdk.resolveMissavVariant(items[idx], code);
      }catch(e){
        return 'toast://MissAV 解析失败：' + String(e&&e.message||e);
      }
    }, items, names, code);
  };

  /* 4. NEW CodeLazy Source: JavFinder */
  S.resolveJavFinder = function(code){
    var q = normFc2Space(code), search = 'https://javfinder.ai/search/movie/' + encodeURIComponent(q);
    var html = '', list = [], items = [], i, title, href, m;
    try{ html = String(fetch(search, { headers:{'User-Agent':this.ua}, redirect:false, timeout:5000 }) || ''); }catch(e){}
    if(html){
      try{ list = pdfa(html, '.videos-list&&article') || []; }catch(e1){ list = []; }
      for(i=0;i<list.length;i++){
        try{
          title = pdfh(list[i], 'a&&title') || '';
          href = pdfh(list[i], 'a&&href') || '';
        }catch(e2){ title=''; href=''; }
        if(!href) continue;
        m = title.match(/^\[(.*?)\]/);
        items.push({ title: m ? m[1] : (title.slice(0,24) || 'Original Video'), url: this.absolute('https://javfinder.ai/', href) });
      }
    }
    if(!items.length){
      try{
        var redir = JSON.parse(String(fetch(search, { onlyHeaders:true, timeout:5000, headers:{'User-Agent':this.ua} }) || '{}')).url || '';
        if(/\.ai\/\d+/i.test(redir)){
          var h1 = '';
          try{ h1 = pdfh(fetch(redir, { headers:{'User-Agent':this.ua}, timeout:5000 }), 'h1&&Text') || ''; }catch(e3){}
          m = h1.match(/^\[(.*?)\]/);
          items.push({ title: m ? m[1] : 'Original Video', url: redir });
        }
      }catch(e4){}
    }
    if(!items.length) return 'toast://JavFinder 暂无该番号视频';
    var names = items.map(function(x, idx){ return (idx+1)+'. '+x.title; });
    return $(names, 1, 'JavFinder · 选择版本').select(function(items, names){
      var idx = names.indexOf(input);
      if(idx < 0) return 'hiker://empty';
      var target = items[idx].url;
      try{
        var ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36';
        var pageHtml = String(fetch(target, { headers:{'User-Agent':ua}, timeout:6000 }) || '');
        var im = pageHtml.match(/iframe[^>]+src=["']([^"']+)["']/i);
        if(!im || im[1].indexOf('#')<0) return 'video://' + target;
        var src = 'https://javfinder.ai/stream/' + im[1].split('#')[1];
        var loc = JSON.parse(String(fetch(src, { headers:{'User-Agent':ua}, timeout:6000 }) || '{}')).list[0].url;
        var masterHtml = String(fetch(loc, { headers:{'User-Agent':ua}, timeout:6000 }) || '');
        var sm = masterHtml.match(/sources:[\s\S]*?["'](https?:\/\/[^"']+)["']/i);
        if(!sm) return 'video://' + target;
        var master = sm[1];
        var stream = String(fetch(master, { headers:{'User-Agent':ua}, timeout:6000 }) || '');
        var domain = master.replace(/(https?:\/\/.*?urlset\/).*/i, '$1');
        var vqs = (stream.match(/index[^\r\n]*/g) || []).map(function(u){ return /^https?:/i.test(u) ? u : domain + u; }).reverse();
        var nqs = (stream.match(/\d+x\d+/g) || []).slice(0, vqs.length).reverse();
        if(!vqs.length) return master;
        return { urls: vqs, names: nqs.length === vqs.length ? nqs : vqs.map(function(_,k){ return '线路 '+(k+1); }) };
      }catch(e){
        return 'video://' + target;
      }
    }, items, names);
  };

  /* 5. NEW CodeLazy Source: JavGo / NJav */
  S.resolveNJav = function(code){
    var c = this.normalizeCode(code).toLowerCase();
    var av = 'https://njav.tv/zh/v/' + encodeURIComponent(c);
    var html = '';
    try{ html = String(fetch(av, { headers:{'User-Agent':this.ua}, timeout:5000 }) || ''); }catch(e){}
    if(!html) return 'toast://NJav 网络请求失败';
    if(html.indexOf('请检查地址栏中的网址') >= 0) return 'toast://NJav 暂无该番号视频';
    try{
      var scope = pdfh(html, '#page-video&&v-scope') || '';
      var im = scope.match(/'([^']+)'/) || scope.match(/"([^"]+)"/);
      if(!im) return this.webFallback(av);
      var api = 'https://njav.tv/zh/ajax/v/' + im[1] + '/videos';
      var data = JSON.parse(String(fetch(api, { headers:{'Referer':av,'User-Agent':this.ua}, timeout:5000 }) || '{}'));
      var watch = data && data.data && data.data.watch;
      if(!watch || !watch.length) return 'toast://NJav 暂无可用播放源';
      var javplayer = watch[0].url;
      var pHtml = String(fetch(javplayer, { headers:{'Referer':av,'User-Agent':this.ua}, timeout:6000 }) || '');
      var pScope = pdfh(pHtml, '#player&&v-scope') || pHtml;
      var pm = pScope.match(/https?:\\?\/\\?\/[^"'\s]+\.m3u8[^"'\s]*/i);
      if(!pm) return this.webFallback(javplayer);
      var playUrl = pm[0].replace(/\\\//g, '/');
      this._diag('njav', 'direct', true, playUrl);
      return playUrl + ';{Referer@' + javplayer + '}';
    }catch(e){
      return this.webFallback(av);
    }
  };

  /* 6. NEW CodeLazy Source: MissAV.to Fast Embed */
  S.resolveMissavTo = function(code){
    var vs = uniq([normFc2Space(code), this.normalizeCode(code), this.normalizeCode(code).replace(/[-_]/g, ' ')]);
    var items = [], i, j, html, list, title, href, m;
    for(i=0;i<vs.length && !items.length;i++){
      var search = 'https://missav.to/search/movie/' + encodeURIComponent(vs[i]);
      try{ html = String(fetch(search, { headers:{'User-Agent':this.ua}, timeout:5000 }) || ''); }catch(e){ html=''; }
      if(!html) continue;
      try{ list = pdfa(html, '.videos-list&&article') || []; }catch(e1){ list = []; }
      for(j=0;j<list.length;j++){
        try{ title = pdfh(list[j], 'a&&title') || ''; href = pdfh(list[j], 'a&&href') || ''; }catch(e2){ title=''; href=''; }
        if(!href) continue;
        m = title.match(/^\[(.*?)\]/);
        items.push({ title: m ? m[1] : (title.slice(0,24) || 'Original'), url: this.absolute('https://missav.to/', href) });
      }
    }
    if(!items.length) return 'toast://MissAV.to 暂无该番号视频';
    var names = items.map(function(x, idx){ return (idx+1)+'. '+x.title; });
    return $(names, 1, 'MissAV.to · 选择版本').select(function(items, names){
      var idx = names.indexOf(input);
      if(idx < 0) return 'hiker://empty';
      var target = items[idx].url;
      try{
        var htm = String(fetch(target, { headers:{'User-Agent':'Mozilla/5.0 (Windows NT 10.0)'}, timeout:5000 }) || '');
        var idm = htm.match(/id=([^'"&\s]+)/);
        if(idm) return 'https://emb.missav.to/embedmv/hls/' + idm[1] + '.m3u8';
      }catch(e){}
      return 'video://' + target;
    }, items, names);
  };

  /* 7. NEW CodeLazy Source: SupJav (uses 𝐒𝐮𝐩𝐣𝐚𝐯 if installed, else clean web fallback) */
  S.resolveSupJav = function(code){
    var q = normFc2Space(code), search = 'https://supjav.com/zh/?s=' + encodeURIComponent(q);
    var hasSupRule = false;
    try{ hasSupRule = String(request('hiker://home@𝐒𝐮𝐩𝐣𝐚𝐯')||'') !== 'null' && String(request('hiker://home@𝐒𝐮𝐩𝐣𝐚𝐯')||'') !== ''; }catch(e){}
    var html = '';
    try{
      html = String(fetch(search, { headers:{ 'User-Agent':'Mozilla/5.0 (iPhone; CPU iPhone OS 16_4_1 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1', 'Referer':'https://supjav.com/' }, timeout:5500 }) || '');
    }catch(e){}
    if(!html) return this.webFallback(search);
    var list = [], items = [], i, title, href, desc;
    try{ list = pdfa(html, '.posts&&.post') || []; }catch(e1){ list = []; }
    for(i=0;i<list.length;i++){
      try{ title = pdfh(list[i], 'a&&title') || ''; href = pdfh(list[i], 'a&&href') || ''; }catch(e2){ title=''; href=''; }
      if(!href) continue;
      desc = /^\[.*?\]/.test(title)
        ? title.replace(/^((?:\[.*?\])?.*?)\s.*/, '$1').replace('4K', '4K画质')
        : '[默认]' + title.replace(/^((?:\[.*?\])?.*?)\s.*/, '$1');
      items.push({ title: desc, url: this.absolute('https://supjav.com/', href) });
    }
    if(!items.length) return 'toast://SupJav 暂无该番号视频';
    var names = items.map(function(x){ return x.title; });
    return $(names, 1, 'SupJav · 选择版本').select(function(items, names, hasSupRule){
      var idx = names.indexOf(input);
      if(idx < 0) return 'hiker://empty';
      if(hasSupRule) return 'hiker://page/er?rule=𝐒𝐮𝐩𝐣𝐚𝐯&url=' + items[idx].url;
      return 'video://' + items[idx].url;
    }, items, names, hasSupRule);
  };

  /* 8. NEW CodeLazy Source: Magnet Hub (磁力君.简 if installed, else Hiker global search) */
  S.resolveMagnetHub = function(code){
    var c = this.normalizeCode(code);
    try{
      var r = String(request('hiker://home@磁力君.简')||'');
      if(r && r !== 'null') return 'hiker://page/sou?rule=磁力君.简&p=fypage&searchTerms=' + encodeURIComponent(c);
    }catch(e){}
    return 'hiker://search?s=' + encodeURIComponent(c);
  };

  /* 9. Unified Dispatcher */
  var prevResolve = S.resolve;
  S.resolve = function(id, code){
    id = String(id||'').toLowerCase();
    if(id === 'javfinder')  return this.resolveJavFinder(code);
    if(id === 'njav')       return this.resolveNJav(code);
    if(id === 'missav_to')  return this.resolveMissavTo(code);
    if(id === 'supjav')     return this.resolveSupJav(code);
    if(id === 'magnet_hub') return this.resolveMagnetHub(code);
    return prevResolve.call(this, id, code);
  };

  /* 10. Universal Cross-App providerUrl (ZERO dependency on javdb3!) */
  S.providerUrl = function(id, code){
    return $('#noLoading#').lazyRule(function(id, code){
      try{
        var __s = (function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/shared/jav-playback/main.js");
        var sdk = eval(__s);
        return sdk.resolve(id, code);
      }catch(e){
        return 'toast://' + id + ' 解析失败：' + String(e&&e.message||e);
      }
    }, String(id||''), String(code||''));
  };

  /* 11. Universal CodeLazy-style UI Renderer — any JAV mini-app can call renderSection(d, code, opts) in 1 line! */
  S.renderSection = function(d, code, opts){
    if(!Array.isArray(d)) return d;
    opts = opts || {};
    var c = this.normalizeCode(code);
    var ps = this.providers();
    var colType = opts.col_type || 'icon_5';
    if(opts.showHeader !== false){
      d.push({
        title: '‘‘’’<b>更多在线播放源</b> <small><font color="#888888">(' + ps.length + ' 源 · 共享引擎 ' + VERSION + ')</font></small>',
        col_type: 'text_1',
        url: 'hiker://empty',
        extra: { lineVisible: false }
      });
    }
    for(var i=0;i<ps.length;i++){
      var p = ps[i];
      var sUrl = typeof p.searchUrl === 'function' ? p.searchUrl(c) : '';
      var lc = [];
      if(sUrl) lc.push({ title:'浏览器查看搜索', js:$.toString(function(u){ return u; }, sUrl) });
      if(p.id === 'supjav' && sUrl) lc.push({ title:'X5 网页打开', js:$.toString(function(u){ return 'x5://' + u; }, sUrl) });
      if(p.id === 'magnet_hub'){
        lc.push({ title:'Google 搜索', js:$.toString(function(q){ return 'https://www.google.com/search?q=' + encodeURIComponent(q); }, c) });
        lc.push({ title:'Yandex 搜索', js:$.toString(function(q){ return 'https://yandex.com/search/touch/?text=' + encodeURIComponent(q); }, c) });
      }
      lc.push({ title:'复制番号 ' + c, js:$.toString(function(q){ return 'copy://' + q; }, c) });
      d.push({
        title: '‘‘’’<b><font color="' + (p.color||'') + '">' + p.name + '</font></b>',
        pic_url: p.icon,
        url: this.providerUrl(p.id, c),
        col_type: colType,
        extra: { lineVisible: false, longClick: lc }
      });
    }
    return d;
  };

  /* 12. Standalone Dashboard UI when user opens「JAV 聚合播放引擎」directly in Hiker */
  S.home = function(){
    var d = [];
    var ps = this.providers();
    var testCode = String(getMyVar('tk_jav_pb_test_code', 'SSIS-001') || 'SSIS-001');
    d.push({
      title: 'JAV 聚合播放引擎 · ' + VERSION,
      desc: 'Build ' + BUILD + ' · 已内置 ' + ps.length + ' 个第三方播放源\n共享目录：' + CORE_PATH + '\n更新本模块后，JavDB v3 / JavBus / JavMenu 等小程序无需升级即可自动生效。',
      col_type: 'long_text',
      url: 'hiker://empty'
    });
    d.push({
      title: '测试番号：' + testCode,
      desc: '点击输入任意番号（如 SSIS-001、FC2-PPV-1234567）下方立即测试各源解析',
      col_type: 'text_1',
      url: $(testCode, '输入要测试的番号').input(function(){
        var v = String(input||'').trim().toUpperCase();
        if(v) putMyVar('tk_jav_pb_test_code', v);
        refreshPage(false);
        return 'hiker://empty';
      })
    });
    this.renderSection(d, testCode, { showHeader: true, col_type: 'icon_5' });
    d.push({
      title: '本地引擎安装 / 修复',
      desc: '重新校验并安装最新 main.js，不影响任何小程序数据',
      col_type: 'text_1',
      url: 'hiker://page/ruleRepoUpdate?rule=&simple=true'
    });
    setResult(d);
  };
})(JAVPlayback, "2.0.0-test.1", 20001, "hiker://files/tiankong/shared/jav-playback/main.js", "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20128%20128%22%3E%3Crect%20width%3D%22128%22%20height%3D%22128%22%20rx%3D%2224%22%20fill%3D%22%23181818%22%2F%3E%3Ctext%20x%3D%2215%22%20y%3D%2278%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2242%22%20font-weight%3D%22700%22%20fill%3D%22%23f2f2f2%22%3E123%3C%2Ftext%3E%3Ctext%20x%3D%2282%22%20y%3D%2278%22%20font-family%3D%22Arial%2Csans-serif%22%20font-size%3D%2228%22%20font-weight%3D%22700%22%20fill%3D%22%23ff4f87%22%3EAV%3C%2Ftext%3E%3C%2Fsvg%3E");


return JAVPlayback;

})()
