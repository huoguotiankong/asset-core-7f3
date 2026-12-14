/* Tiankong Shared Script: JAV 聚合播放引擎 2.0.0-test.3 (Build 20003) — 100% local, zero GitHub runtime dependency. */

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


(function(S, VERSION, BUILD, CORE_PATH){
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

  function isCfBlocked(html){
    var s = String(html || '');
    return !s || s.length < 1200 || /Just a moment|cf-browser-verification|challenges\.cloudflare|Attention Required!/i.test(s);
  }

  function normFc2Space(code){
    return String(code||'').toLowerCase().replace(/fc2[^0-9]*ppv[^0-9]*(\d+)/i, 'fc2ppv $1');
  }
  function normFc2Dash(code){
    return String(code||'').toLowerCase().replace(/fc2[^0-9]*ppv[^0-9]*(\d+)/i, 'fc2ppv-$1');
  }

  /* 1. Live-Verified 10-Source Registry with HTTP 200 Official Website Icons */
  S.providers = function(){
    return [
      { id:'missav',     name:'MissAV',   color:'#FF3B30', icon:'https://www.google.com/s2/favicons?domain=missav.ai&sz=128',   searchUrl:function(c){ return 'https://missav.ai/cn/search/'+encodeURIComponent(c); } },
      { id:'123av',      name:'123AV',    color:'#2563EB', icon:'https://www.google.com/s2/favicons?domain=123av.com&sz=128',    searchUrl:function(c){ return 'https://123av.com/cn/search?keyword='+encodeURIComponent(c); } },
      { id:'jable',      name:'Jable',    color:'#FF8C00', icon:'https://jable.tv/favicon.ico',                                  searchUrl:function(c){ return 'https://jable.tv/videos/'+encodeURIComponent(normFc2Dash(c))+'/'; } },
      { id:'netflav',    name:'Netflav',  color:'#E11D48', icon:'https://netflav.com/static/assets/favicon.ico',                 searchUrl:function(c){ return 'https://netflav.com/search?type=title&keyword='+encodeURIComponent(c); } },
      { id:'javguru',    name:'JavGuru',  color:'#06B6D4', icon:'https://cdn.javguru.cc/wp-content/uploads/2016/09/favicon.ico', searchUrl:function(c){ return 'https://jav.guru/?s='+encodeURIComponent(c); } },
      { id:'javhd',      name:'JavHD',    color:'#F59E0B', icon:'https://static-images.javhd.today/apple-icon-60x60.png',        searchUrl:function(c){ return 'https://javhd.today/?s='+encodeURIComponent(c); } },
      { id:'av01',       name:'AV01',     color:'#8A2BE2', icon:'https://static.iw01.xyz/static/pwa-192x192.png',                searchUrl:function(c){ return 'https://www.av01.media/'+encodeURIComponent(String(c||'').toLowerCase()); } },
      { id:'njav',       name:'NJav',     color:'#1E90FF', icon:'https://www.google.com/s2/favicons?domain=njav.tv&sz=128',      searchUrl:function(c){ return 'https://njav.tv/zh/v/'+encodeURIComponent(String(c||'').toLowerCase()); } },
      { id:'supjav',     name:'SupJav',   color:'#6366F1', icon:'https://www.google.com/s2/favicons?domain=supjav.com&sz=128',   searchUrl:function(c){ return 'https://supjav.com/zh/?s='+encodeURIComponent(normFc2Space(c)); } },
      { id:'magnet_hub', name:'磁力聚搜',  color:'#64748B', icon:'https://javdb.com/favicon.ico',                                 searchUrl:function(c){ return 'https://www.google.com/search?q='+encodeURIComponent(c); } }
    ];
  };

  /* 2. MissAV */
  /* MissAV public-page data core. No network occurs until a caller supplies and invokes fetch.
 * fetch(url, {headers:{}}) returns {status, body, url}; the adapter requests no
 * redirect and does not explicitly add credentials. Host cookie and redirect behavior
 * and final response URL are not independently verified on the target device.
 * This module does not authenticate, discover mirrors, or execute page scripts. */
var MissAVCore = (function () {
  'use strict';
  var SITES = [
    {id:'ai',   name:'主站 missav.ai',   base:'https://missav.ai'},
    {id:'live', name:'备用 missav.live', base:'https://missav.live'},
    {id:'ws',   name:'备用 missav.ws',   base:'https://missav.ws'},
    {id:'m9',   name:'镜像 missav9.net', base:'https://www.missav9.net'}
  ];
  var ALLOWED_HOSTS = {'missav.ai':true,'www.missav.ai':true,'missav.live':true,'missav.ws':true,'www.missav9.net':true,'missav123.com':true};
  var activeBase = SITES[0].base;
  var categories = [
    ['最近更新','/cn/new'],['新作上市','/cn/release'],
    ['中文字幕','/cn/chinese-subtitle'],['无码流出','/cn/uncensored-leak'],
    ['今日热门','/cn/today-hot'],['本周热门','/cn/weekly-hot'],
    ['本月热门','/cn/monthly-hot'],['FC2','/cn/fc2'],
    ['东京热','/cn/tokyohot'],['一本道','/cn/1pondo'],
    ['Caribbeancom','/cn/caribbeancom'],['麻豆传媒','/cn/madou'],
    ['SIRO','/cn/siro'],['LUXU','/cn/luxu'],['GANA','/cn/gana'],
    ['HEYZO','/cn/heyzo'],['S-CUTE','/cn/scute'],
    ['PRESTIGE','/cn/maan'],['VR','/cn/genres/VR'],['女优一览','/cn/actresses'],
    ['Caribbeancompr','/cn/caribbeancompr'],['10musume','/cn/10musume'],
    ['pacopacomama','/cn/pacopacomama'],['Gachinco','/cn/gachinco'],
    ['XXX-AV','/cn/xxxav'],['人妻斩','/cn/marriedslash'],['顽皮4610','/cn/naughty4610'],
    ['顽皮0930','/cn/naughty0930'],['ARA','/cn/ara'],['TWAV','/cn/twav'],
    ['Furuke','/cn/furuke'],['123AV','/cn/site/123av'],
    ['Njav','/cn/site/njav'],['Supjav','/cn/site/supjav']
  ];
  function error(code, message) { return {ok:false, code:code, message:message}; }
  function pageNumber(n) { return typeof n === 'number' && n >= 1 && n <= 10000 && n % 1 === 0 ? n : 0; }
  function clean(s) { return String(s || '').replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#0?39;|&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').replace(/^\s+|\s+$/g,''); }
  function attr(tag, name) { var m = tag.match(new RegExp('\\b' + name + '\\s*=\\s*(["\'])([\\s\\S]*?)\\1','i')); return m ? clean(m[2]) : ''; }
  function siteOrigin(url) {
    var m = String(url || '').match(/^(https:\/\/[a-z0-9.-]+)(?:\/|$)/i);
    return m && ALLOWED_HOSTS[m[1].slice(8).toLowerCase()] ? m[1].toLowerCase() : activeBase;
  }
  function siteUrl(raw) {
    raw = String(raw || '').replace(/&amp;/g,'&');
    if (/^\/(?!\/)/.test(raw)) raw = activeBase + raw;
    if (/[\x00-\x20\x7f]/.test(raw)) return '';
    var m = /^(https:\/\/([a-z0-9.-]+))(\/[^\s\\#]*)?$/i.exec(raw);
    if (!m || !ALLOWED_HOSTS[m[2].toLowerCase()]) return '';
    return 'https://' + m[2].toLowerCase() + (m[3] || '');
  }
  function publicHost(host) {
    host = String(host || '').toLowerCase();
    if (host.length > 253 || host.indexOf('.') < 0 || /[^a-z0-9.-]/.test(host) || /(^|\.)-|-($|\.)|\.\./.test(host)) return false;
    if (/^(?:[0-9]+\.)*[0-9]+$/.test(host) || /(^|\.)(localhost|local|internal|lan|home|test|invalid|example|onion)$/.test(host)) return false;
    return /\.[a-z]{2,}$/.test(host);
  }
  function request(fetch, url) {
    if (typeof fetch !== 'function') return error('adapter','需要公开网页请求适配器');
    var r;
    try { r = fetch(url, {headers:{'User-Agent':'Mozilla/5.0 (Windows NT 10.0)'}}); }
    catch (e) { return error('network','网络请求失败：' + (e && e.message ? String(e.message).slice(0, 80) : '无法连接当前线路')); }
    if (!r || typeof r !== 'object' || typeof r.status !== 'number' || typeof r.body !== 'string' || typeof r.url !== 'string') return error('adapter','请求适配器必须返回状态、正文及最终 URL');
    if (!siteUrl(r.url.split('#')[0])) return error('redirect','重定向已拒绝');
    if (r.status === 401 || r.status === 403 || r.status === 429) return error('restricted','访问受限或需要验证，请在官方页面处理');
    if (r.status < 200 || r.status >= 300) return error('http','公开网页请求失败 HTTP ' + r.status);
    if (r.body.length > 2000000) return error('format','网页超过解析大小限制');
    var visible = r.body.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi,'');
    if (/cf-chl-|challenges\.cloudflare/i.test(r.body) || /\bcaptcha\b|verify you are human|just a moment|checking your browser|access denied|验证您是|人机验证/i.test(visible)) return error('verification','网页要求验证，不进行绕过');
    if (/login required|sign in to (?:watch|view)|members only|premium only|付费观看|登录后观看|地域限制|not available in your (?:country|region)/i.test(visible)) return error('restricted','网页显示登录、付费或地域限制');
    return {ok:true, body:r.body, url:siteUrl(r.url.split('#')[0]) || url};
  }
  function categoryUrl(index, page) {
    if (typeof index !== 'number' || index % 1 || !categories[index] || !pageNumber(page)) return '';
    return activeBase + categories[index][1] + '?page=' + page;
  }
  function searchUrl(query, page) {
    if (typeof query !== 'string' || !query.replace(/\s/g,'') || query.length > 200 || !pageNumber(page)) return '';
    return activeBase + '/cn/search/' + encodeURIComponent(query) + '?page=' + page;
  }
  function imageUrl(raw) {
    var same = siteUrl(raw);
    if (same) return same;
    raw = String(raw || '').replace(/&amp;/g,'&');
    if (/[\x00-\x20\x7f]/.test(raw) || raw.indexOf('..') >= 0) return '';
    var m = /^https:\/\/([a-z0-9.-]+)\/[^\s"'<>]+$/i.exec(raw);
    return m && publicHost(m[1]) ? raw : '';
  }
  function highResCover(url) {
    return url ? url.replace(/\/cover-t\.jpg(?=$|[?#])/i, '/cover-n.jpg') : '';
  }
  function extractVideoBadges(href, flagText, overlayHtml, extraText) {
    var upper = (String(href || '') + ' ' + String(flagText || '')).toUpperCase();
    var tokens = [], m;
    if (overlayHtml) {
      var tagRe = /<(span|a)\b[^>]*>([\s\S]*?)<\/\1>/gi;
      while ((m = tagRe.exec(overlayHtml))) {
        var openTag = m[0].slice(0, m[0].indexOf('>') + 1);
        if (m[1].toLowerCase() === 'a' && !/\b(?:bg-|rounded)/i.test(openTag)) continue;
        if (/(?:^|\s)text-secondary(?:\s|$)/i.test(attr(openTag, 'class'))) continue;
        var txt = clean(m[2]);
        if (!txt || /^\d{1,2}(?::\d{1,2}){1,2}$/.test(txt)) continue;
        tokens.push(txt);
      }
    }
    var badgeText = tokens.join(' ') + (extraText ? ' ' + extraText : '');
    var hasSub = upper.indexOf('-CHINESE-SUBTITLE') >= 0 || /中文字幕|中文|中字/.test(badgeText);
    var isLeak = upper.indexOf('-UNCENSORED-LEAK') >= 0 || /无码流出|無碼流出|无码破解|無碼破解|流出/.test(badgeText);
    var isUncensored = !isLeak && (upper.indexOf('-UNCENSORED') >= 0 || /无码|無碼/.test(badgeText) ||
      /\/(?:fc2-ppv-|heyzo-|1pondo-|caribbean|tokyohot-|10musume-|pacopacomama-|gachinco-|xxx-av-|naughty4610-|naughty0930-)/i.test(String(href || '')));
    var isEngSub = upper.indexOf('-ENGLISH-SUBTITLE') >= 0 || /英文字幕|英字/.test(badgeText);
    var is4K = /(?:^|[^0-9])4K(?:[^A-Z0-9]|$)/i.test(badgeText) || /(?:^|[^0-9])4K(?:[^A-Z0-9]|$)/i.test(upper);
    var isVR = /(?:^|[^A-Z0-9])VR(?:[^A-Z0-9]|$)/i.test(badgeText) || /[-/]VR(?:[-/]|$)/i.test(upper);
    var list = [];
    if (hasSub) list.push('中字');
    if (isLeak) list.push('无码流出');
    if (isUncensored) list.push('无码');
    if (isEngSub) list.push('英字');
    if (is4K) list.push('4K');
    if (isVR) list.push('VR');
    return {badges:list, hasSub:hasSub, isLeak:isLeak, isUncensored:isUncensored};
  }
  function parseList(html) {
    if (typeof html !== 'string' || html.length > 2000000 || !/class\s*=\s*["'][^"']*\bgrid\b/i.test(html)) return error('format','未识别列表结构，页面可能已改变');
    html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
    var items = [], seen = {}, tags = /<\/?div\b[^>]*>/gi, m, depth = 0, start = -1, tag, block, anchors, a, open, href, im, image, title, candidate, flagText;
    while ((m = tags.exec(html))) {
      tag = m[0];
      if (start < 0) {
        if (!/^<\//.test(tag) && /(?:^|\s)thumbnail(?:\s|$)/.test(attr(tag,'class'))) { start = tags.lastIndex; depth = 1; }
        continue;
      }
      if (/^<\//.test(tag)) depth--; else depth++;
      if (depth !== 0) continue;
      block = html.slice(start,m.index); start = -1;
      anchors = /<a\b[^>]*>[\s\S]*?<\/a\s*>/gi; href = ''; image = ''; title = ''; flagText = '';
      while ((a = anchors.exec(block))) {
        open = a[0].match(/^<a\b[^>]*>/i)[0]; candidate = siteUrl(attr(open,'href'));
        if (!candidate || /^https:\/\/[^/]+\/?$/i.test(candidate)) continue;
        im = a[0].match(/<img\b[^>]*>/i);
        if (im && !href) {
          href = candidate;
          image = highResCover(imageUrl(attr(im[0],'data-src') || attr(im[0],'src')));
          title = attr(im[0],'alt') || attr(open,'title');
          flagText = attr(open,'alt') || '';
        } else if (candidate === href) {
          if (!flagText) flagText = attr(open,'alt') || '';
          if (/(?:^|\s)text-secondary(?:\s|$)/.test(attr(open,'class'))) title = clean(a[0]) || title;
        }
      }
      if (href && title && !seen[href]) {
        seen[href] = true;
        var time = clean(block).match(/\b(?:\d{1,2}:)?\d{1,2}:\d{2}\b/);
        var code = href.match(/\/([a-z0-9]+-\d+)(?:-|$)/i);
        var info = extractVideoBadges(href, flagText, block, '');
        var codeStr = code ? code[1].toUpperCase() : '';
        var durStr = time ? time[0] : '';
        var tagPrefix = info.badges.map(function (b) { return '[' + b + ']'; }).join('');
        var descParts = [];
        if (tagPrefix) descParts.push(tagPrefix);
        if (codeStr) descParts.push(codeStr);
        if (durStr) descParts.push(tagPrefix ? '⏰ ' + durStr : durStr);
        items.push({
          title: title,
          url: href,
          image: image,
          code: codeStr,
          duration: durStr,
          badges: info.badges,
          hasSub: info.hasSub,
          isLeak: info.isLeak,
          isUncensored: info.isUncensored,
          desc: tagPrefix ? descParts.join('  ') : descParts.join('  ·  ')
        });
      }
    }
    return {ok:true, items:items};
  }
  // Read only public catalog routes. Never hand arbitrary markup or script to the host.
  var directories = {actresses:'演员一览','actresses/ranking':'演员排行',genres:'类型',makers:'发行商',articles:'影评'};
  var labels = {actresses:'演员',genres:'类型',series:'系列',makers:'发行商',directors:'导演',labels:'厂牌'};
  function catalogPath(url) {
    var path = siteUrl(url).replace(/^https:\/\/[a-z0-9.-]+/i, '');
    if (!/^\/(?:dm\d+\/)?cn\/[a-z0-9_-]+(?:\/[a-z0-9_~%.'-]+)?$/i.test(path) || /(?:\.\.|%(?:2e|5c|00))/i.test(path)) return '';
    return path;
  }
  function anchors(html, visit) {
    var re = /<a\b[^>]*>[\s\S]*?<\/a\s*>/gi, m;
    while ((m = re.exec(html))) {
      var tag = m[0].match(/^<a\b[^>]*>/i)[0];
      visit(attr(tag,'href'),m[0],tag);
    }
  }
  function relations(html, kind) {
    var items = [], seen = {};
    anchors(html,function(raw,body,tag){
      var path = catalogPath(raw), match = path.match(/\/cn\/(actresses|makers|genres|series|labels|directors|articles)\/([^/]+)$/);
      if (!match || match[2]==='ranking' || (kind && match[1]!==kind)) return;
      if (!kind && !/\bfont-medium\b/.test(attr(tag,'class'))) return;
      if (match[1]==='articles' && !/^[a-f0-9]{24}$/i.test(match[2])) return;
      if (kind==='genres' && match[2]==='VR' && /\bblock\b/.test(attr(tag,'class'))) return;
      var img = body.match(/<img\b[^>]*>/i);
      var h4 = !img && kind === 'actresses' ? body.match(/<h4\b[^>]*>([\s\S]*?)<\/h4>/i) : null;
      var fullText = clean(body);
      var title = img ? attr(img[0],'alt') : (h4 ? clean(h4[1]) : fullText);
      if (!title || title.length>300) return;
      var item = seen[path];
      if (!item) {
        item = {url:activeBase+path,title:title,kind:match[1],label:labels[match[1]] || '影评'};
        seen[path] = item;
        items.push(item);
      }
      if (img) {
        var src = attr(img[0],'data-src') || attr(img[0],'src');
        item.image = imageUrl(src) || (/^https:\/\/storage\.ghost\.io\/[a-z0-9_./-]+$/i.test(src) ? src : '');
      } else if (kind && fullText !== item.title) {
        var extraDesc = fullText.replace(item.title, '').replace(/^\s+/, '').slice(0, 75);
        if (extraDesc) item.desc = extraDesc;
      }
    });
    return items;
  }
  function extractAvatar(html) {
    var m = html.match(/<img\b[^>]*class\s*=\s*["'][^"']*\bobject-cover\b[^"']*\bobject-top\b[^"']*["'][^>]*>/i);
    if (!m) {
      var rf = html.match(/rounded-full[\s\S]{0,400}(<img\b[^>]*>)/i);
      if (rf) m = [rf[1]];
    }
    if (!m) return '';
    return imageUrl(attr(m[0], 'src') || attr(m[0], 'data-src'));
  }
  function actressProfile(html) {
    var av = extractAvatar(html);
    var nameMatch = html.match(/<h4\b[^>]*class\s*=\s*["'][^"']*\btext-nord6\b[^"']*["'][^>]*>([\s\S]*?)<\/h4>/i) ||
      html.match(/<div\b[^>]*hero-pattern[\s\S]{0,600}<h4\b[^>]*>([\s\S]*?)<\/h4>/i);
    var name = nameMatch ? clean(nameMatch[1]) : '';
    var bio = [];
    var bioBox = html.match(/<div\b[^>]*class\s*=\s*["'][^"']*\btext-nord9\b[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);
    if (bioBox) {
      var ps = bioBox[1].match(/<p\b[^>]*>[\s\S]*?<\/p>/gi) || [];
      for (var i = 0; i < ps.length; i++) {
        var line = clean(ps[i]);
        if (line) bio.push(line);
      }
      if (!bio.length) {
        var flat = clean(bioBox[1]);
        if (flat) bio.push(flat);
      }
    }
    if (!av && !bio.length) return null;
    return {name:name, image:av, bio:bio};
  }
  function actressAvatar(fetch, url) {
    var u = siteUrl(url);
    if (!u || !/\/cn\/actresses\/(?!ranking$)[^/?#]+$/i.test(u)) return error('input','无效演员地址');
    var r = request(fetch, u);
    if (!r.ok) return {ok:false, image:''};
    var img = extractAvatar(r.body);
    return {ok:!!img, image:img};
  }
  function articleMediaUrl(raw) {
    var u = imageUrl(raw);
    if (u) return u;
    raw = String(raw || '').replace(/&amp;/g, '&');
    return /^https:\/\/storage\.ghost\.io\/[a-z0-9_./~%-]+$/i.test(raw) && raw.indexOf('..') < 0 ? raw : '';
  }
  function parseArticleBlocks(articleHtml) {
    var blocks = [], tokenRe = /<(h[1-4]|p)\b[^>]*>[\s\S]*?<\/\1>|<img\b[^>]*>/gi, m;
    while ((m = tokenRe.exec(articleHtml))) {
      if (m[1]) {
        var tag = m[1].toLowerCase();
        var txt = clean(m[0]);
        if (txt) blocks.push({type: tag.charAt(0) === 'h' ? 'heading' : 'text', text: txt});
        var innerImgs = m[0].match(/<img\b[^>]*>/gi) || [];
        for (var i = 0; i < innerImgs.length; i++) {
          var iu = articleMediaUrl(attr(innerImgs[i], 'data-src') || attr(innerImgs[i], 'src'));
          if (iu) blocks.push({type: 'image', url: iu});
        }
      } else {
        var imgUrl = articleMediaUrl(attr(m[0], 'data-src') || attr(m[0], 'src'));
        if (imgUrl) blocks.push({type: 'image', url: imgUrl});
      }
    }
    return blocks;
  }
  function filtersFor(html,path,params) {
    var filters=[], seen={};
    var selected={};
    var normTarget=path.replace(/^\/dm\d+/,'');
    anchors(html,function(raw,body){
      var parts=raw.split('?');
      if (!parts[1] || /(?:^|&)page=/.test(parts[1]) || catalogPath(parts[0]).replace(/^\/dm\d+/,'')!==normTarget) return;
      parts[1].split('&').forEach(function(pair){
        if (!/^(?:sort|filters)=[a-z0-9_,-]+$/i.test(pair) || seen[pair]) return;
        var label=clean(body);
        if (!label || label.length>18 || /^(所有|全部|默认)$/.test(label)) return;
        var key=pair.split('=')[0], value=pair.split('=')[1];
        if (params && params[key]===value) {
          if (parts[1].split('&').some(function(part){
            var kv=part.split('=');
            return kv[0]!==key && params[kv[0]]!==kv[1];
          })) return;
          // The current sort and filter can share the same href. They occur in separate menus.
          if (parts[1].indexOf('&')>=0 && !selected[label]) {
            var expected=filters.some(function(f){return f.key==='sort';}) ? 'sort' : 'filters';
            if (key!==expected) return;
          }
          if (selected[label]) return;
          selected[label]=true;
        }
        seen[pair]=true;
        filters.push({key:pair.split('=')[0],value:pair.split('=')[1],title:label});
      });
    });
    if (path==='/cn/actresses') {
      var re=/<select\b[^>]*x-model="(height|cup|age|debut)"[^>]*>([\s\S]*?)<\/select>/gi, select, opt;
      while ((select=re.exec(html))) {
        var options=/<option\b[^>]*value="([a-z0-9-]+)"[^>]*>([^<]*|<\s*\d+)\s*<\/option>/gi;
        while ((opt=options.exec(select[2]))) filters.push({key:select[1],value:opt[1],title:clean(opt[2])});
      }
    }
    return filters;
  }
  function browse(fetch,url,page,params) {
    var path=catalogPath(url);
    if (!path || !pageNumber(page)) return error('input','目录地址或页码无效');
    var base=siteUrl(url) ? siteOrigin(url) : activeBase;
    var target=base+path+'?page='+page;
    ['sort','filters','height','cup','age','debut'].forEach(function(k){
      if (params && typeof params[k]==='string' && /^[a-z0-9_,-]{1,64}$/i.test(params[k])) target+='&'+k+'='+encodeURIComponent(params[k]);
    });
    var response=request(fetch,target);
    if (!response.ok) return response;
    var html=response.body.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>|<!--[\s\S]*?-->/gi,'');
    var kind=path.replace(/^\/cn\//,''), result;
    if (/^articles\/[a-f0-9]{24}$/i.test(kind)) {
      var article=html.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i);
      if (!article) return error('format','未识别影评正文');
      var lines=article[1].match(/<(?:p|h[1-4])\b[^>]*>[\s\S]*?<\/(?:p|h[1-4])>/gi) || [];
      return {ok:true,article:lines.map(clean).filter(Boolean),articleBlocks:parseArticleBlocks(article[1]),items:[]};
    }
    if (Object.prototype.hasOwnProperty.call(directories,kind)) {
      result={ok:true,items:relations(html,kind.split('/')[0])};
      if (kind==='actresses/ranking') result.items=result.items.filter(function(x){return !!x.image;});
    } else {
      result=parseList(html);
      if (/\/cn\/search\//.test(path) && page===1) {
        var people=relations(html,'actresses').filter(function(x){return !!x.image;});
        if (people.length && !result.ok) result={ok:true,items:[]};
        result.people=people;
      }
      if (/\/cn\/actresses\/(?!ranking$)[^/]+$/.test(path) && page===1) {
        var prof=actressProfile(html);
        if (prof) result.profile=prof;
      }
    }
    var pages=html.match(/id="price-currency"[^>]*>\s*\/\s*(\d+)/);
    result.pages=pages ? pageNumber(+pages[1]) : 0;
    if (result.pages && page>result.pages) return {ok:true,items:[],pages:result.pages,filters:[]};
    result.filters=page===1 ? filtersFor(html,path,params) : [];
    result.page=page;
    result.url=target;
    return result;
  }
  function list(fetch,index,page,params) {
    var url=categoryUrl(index,page);
    return url ? browse(fetch,url.split('?')[0],page,params) : error('input','无效分类或页码');
  }
  function search(fetch,query,page,params) {
    var url=searchUrl(query,page);
    return url ? browse(fetch,url.split('?')[0],page,params) : error('input','无效关键词或页码');
  }
  function readQuoted(s, pos) {
    if (s.charAt(pos) !== "'") return null;
    var out = '', i = pos + 1, c, n;
    for (; i < s.length && out.length < 500000; i++) {
      c = s.charAt(i);
      if (c === "'") return {value:out, end:i+1};
      if (c === '\\') { n = s.charAt(++i); if (n === "'" || n === '\\' || n === '/') out += n; else return null; }
      else if (c === '\n' || c === '\r') return null; else out += c;
    }
    return null;
  }
  function unpack(html) {
    var start = html.indexOf('eval(function(p,a,c,k,e,d)');
    if (start < 0) return '';
    var end = html.indexOf('return p}', start); if (end < 0) return '';
    var tail = html.slice(end + 9, end + 600000), pfx = tail.match(/^\s*\(\s*/); if (!pfx) return '';
    var p = readQuoted(tail,pfx[0].length); if (!p) return '';
    var nums = tail.slice(p.end).match(/^\s*,\s*(\d{1,2})\s*,\s*(\d{1,5})\s*,\s*/); if (!nums) return '';
    var radix = +nums[1], count = +nums[2]; if (radix < 2 || radix > 36 || count > 10000) return '';
    var k = readQuoted(tail,p.end + nums[0].length); if (!k || !/^\s*\.split\(\s*'\|'\s*\)\s*,\s*0\s*,\s*\{\s*\}\s*\)\s*\)/.test(tail.slice(k.end))) return '';
    var words = k.value.split('|'); if (words.length > 10000) return '';
    var dict = {}, i; for (i = 0; i < count; i++) if (words[i]) dict[i.toString(radix)] = words[i];
    return p.value.replace(/\b\w+\b/g,function (word) { return Object.prototype.hasOwnProperty.call(dict,word) ? dict[word] : word; });
  }
  function qualityScore(label) {
    var s = String(label || '');
    var dim = s.match(/(\d+)\s*[x×]\s*(\d+)/i);
    if (dim) return parseInt(dim[2], 10) || 0;
    var p = s.match(/(\d{3,4})\s*p/i);
    if (p) return parseInt(p[1], 10) || 0;
    return 0;
  }
  function isAllowedMediaUrl(raw, allowedMediaHosts) {
    var parts = /^https:\/\/([a-z0-9.-]+)(\/[^\s"'<>#?;]+\.m3u8(?:\?[^\s"'<>#]*)?)$/i.exec(raw);
    if (!parts || !publicHost(parts[1]) || parts[2].indexOf('..') >= 0) return null;
    var host = parts[1].toLowerCase();
    var trustedSurrit = host === 'surrit.com' || /\.surrit\.com$/i.test(host);
    if (host === 'www.missav9.net' && /^\/jmpres\/c\.surrit\.com\//i.test(parts[2])) return {host:host, path:parts[2], trusted:true};
    if (trustedSurrit || (Array.isArray(allowedMediaHosts) && allowedMediaHosts.indexOf(host) >= 0)) return {host:host, path:parts[2], trusted:true};
    return null;
  }
  function parseMasterPlaylist(masterText, masterUrl, allowedMediaHosts) {
    if (typeof masterText !== 'string' || !masterText || typeof masterUrl !== 'string') return [];
    var lines = masterText.replace(/\r/g, '').split('\n');
    var list = [], seen = {}, i, j;
    var mOrigin = masterUrl.match(/^(https:\/\/[^/]+)/i);
    var mDir = masterUrl.replace(/[?#].*$/, '').replace(/\/[^\/]*$/, '/');
    for (i = 0; i < lines.length; i++) {
      var line = lines[i].replace(/^\s+|\s+$/g, '');
      if (line.indexOf('#EXT-X-STREAM-INF') !== 0) continue;
      var res = line.match(/RESOLUTION=(\d+)[x×](\d+)/i);
      var label = res ? (res[2] + 'p') : '';
      for (j = i + 1; j < lines.length; j++) {
        var next = lines[j].replace(/^\s+|\s+$/g, '');
        if (!next || next.charAt(0) === '#') continue;
        if (next.indexOf('.m3u8') < 0) break;
        var resolved = next;
        if (/^\/\//.test(resolved)) resolved = 'https:' + resolved;
        else if (resolved.charAt(0) === '/' && mOrigin) resolved = mOrigin[1] + resolved;
        else if (!/^https?:\/\//i.test(resolved)) resolved = mDir + resolved;
        resolved = resolved.replace(/&amp;/g, '&');
        if (isAllowedMediaUrl(resolved, allowedMediaHosts) && !seen[resolved]) {
          seen[resolved] = true;
          if (!label) {
            var pm = resolved.match(/(?:^|\/)(2160|1440|1080|720|540|480|360|240)p\//i);
            label = pm ? (pm[1] + 'p') : '自动';
          }
          list.push({label:label, url:resolved});
        }
        break;
      }
    }
    list.sort(function (a, b) { return qualityScore(b.label) - qualityScore(a.label); });
    return list;
  }
  function expandMaster(fetchMedia, player, ref, allowedMediaHosts) {
    if (!player || !player.ok || typeof fetchMedia !== 'function' || !player.sources || !player.sources.length) return player;
    if (qualityScore(player.sources[0].label) > 0) return player;
    try {
      var text = fetchMedia(player.url, ref);
      var variants = parseMasterPlaylist(text, player.url, allowedMediaHosts);
      if (!variants.length) return player;
      var merged = [], seen = {}, k;
      variants.concat(player.sources).forEach(function (s) {
        if (s && s.url && !seen[s.url]) {
          seen[s.url] = true;
          merged.push(s);
        }
      });
      merged.sort(function (a, b) { return qualityScore(b.label) - qualityScore(a.label); });
      return {ok:true, url:merged[0].url, sources:merged};
    } catch (e) {
      return player;
    }
  }
  function resolve(html, allowedMediaHosts) {
    if (typeof html !== 'string' || html.length > 2000000) return error('format','播放器页面无效');
    var visible = html.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi,'').replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi,'');
    if (/cf-chl-|challenges\.cloudflare/i.test(html) || /\bcaptcha\b|verify you are human|just a moment|login required|members only|premium only|付费观看|登录后观看|地域限制/i.test(visible)) return error('restricted','页面受限或要求验证，不进行绕过');
    var sources = [], seen = {}, rejected = false;
    function labelFor(rawMatch, urlPath) {
      var res = urlPath.match(/(?:^|\/)(2160|1440|1080|720|540|480|360|240)p\//i);
      if (res) return res[1] + 'p';
      var vn = rawMatch.match(/source(2160|1920|1440|1280|1080|842|720|640|480|360|240)\b/i);
      if (vn) {
        var n = parseInt(vn[1], 10);
        if (n === 1920 || n === 1280) return '1080p';
        if (n === 842) return '720p';
        if (n === 640) return '480p';
        return n + 'p';
      }
      return '自动';
    }
    function collect(script, packed) {
      var pattern = /(?:^|[;\s])(?:source\d*\s*=\s*)?["'](https:\/\/[^"'\s]+)["']/g, m;
      if (packed && /^https:\/\/[^\s"']+$/.test(script)) script = "'" + script + "'";
      while ((m = pattern.exec(script)) && sources.length < 10) {
        if (!packed && m[0].indexOf('=') < 0) continue;
        var parts = /^https:\/\/([a-z0-9.-]+)(\/[^\s"'<>#?;]+\.m3u8(?:\?[^\s"'<>#]*)?)$/i.exec(m[1]);
        if (!parts || !publicHost(parts[1]) || parts[2].indexOf('..') >= 0) continue;
        var host = parts[1].toLowerCase();
        var trustedSurrit = host === 'surrit.com' || /\.surrit\.com$/i.test(host);
        if (!trustedSurrit && !(Array.isArray(allowedMediaHosts) && allowedMediaHosts.indexOf(host) >= 0)) {
          rejected = true;
          continue;
        }
        var url = (activeBase === 'https://www.missav9.net' && host === 'c.surrit.com')
          ? (activeBase + '/jmpres/' + host + parts[2])
          : ('https://' + host + parts[2]);
        if (seen[url]) continue;
        seen[url] = true;
        sources.push({label:labelFor(m[0], parts[2]),url:url});
      }
    }
    var scripts = /<script\b[^>]*>([\s\S]*?)<\/script\s*>/gi, block;
    while ((block = scripts.exec(html))) {
      collect(unpack(block[1]),true);
      collect(block[1],false);
    }
    if (!sources.length) return rejected ? error('media_host','媒体域名未获授权') : error('player','未找到公开播放清单');
    sources.sort(function(a,b){return qualityScore(b.label) - qualityScore(a.label);});
    return {ok:true,url:sources[0].url,sources:sources};
  }
  function playback(url, ref) {
    if (typeof url !== 'string' || typeof ref !== 'string') return '';
    if (/[;\r\n\x00-\x1f\x7f\s#{}]|&&/.test(url) || url.indexOf('..') >= 0) return '';
    var safeRef = siteUrl(ref);
    if (!safeRef || /[;\r\n\x00-\x1f\x7f\s#{}]|&&/.test(safeRef)) return '';
    if (/^https:\/\/www\.missav9\.net\/jmpres\/c\.surrit\.com\/[^\s"'<>#]+\.m3u8(?:\?[^\s"'<>#]*)?$/i.test(url)) {
      return url + ';{Referer@' + safeRef + '}#isVideo=true#';
    }
    if (/^https:\/\/(?:[a-z0-9-]+\.)*surrit\.com\/[^\s"'<>#]+\.m3u8(?:\?[^\s"'<>#]*)?$/i.test(url)) {
      return JSON.stringify({names:['播放'],urls:[url],headers:[{Referer:siteOrigin(safeRef) + '/'}]});
    }
    return '';
  }
  function parseMagnets(html) {
    var tableMatch = html.match(/<table\b[^>]*class\s*=\s*["'][^"']*\bmin-w-full\b[^"']*["'][^>]*>([\s\S]*?)<\/table>/i);
    if (!tableMatch) return [];
    var rows = tableMatch[1].match(/<tr\b[^>]*>[\s\S]*?<\/tr>/gi) || [], out = [], seen = {}, i;
    for (i = 0; i < rows.length && out.length < 30; i++) {
      var tr = rows[i], linkMatch = tr.match(/<a\b[^>]*href\s*=\s*(["'])(magnet:\?[\s\S]*?)\1[^>]*>([\s\S]*?)<\/a>/i);
      if (!linkMatch) continue;
      var magUrl = linkMatch[2].replace(/&amp;/g, '&').replace(/\s+/g, '');
      if (!/^magnet:\?xt=urn:btih:[a-z0-9]{20,64}(?:&[^\s"'<>]*)?$/i.test(magUrl) || seen[magUrl]) continue;
      seen[magUrl] = true;
      var tds = tr.match(/<td\b[^>]*>[\s\S]*?<\/td>/gi) || [];
      var size = tds[1] ? clean(tds[1]) : '';
      var date = tds[2] ? clean(tds[2]) : '';
      var title = clean(linkMatch[3]) || magUrl;
      out.push({title:title, url:magUrl, size:size, date:date});
    }
    return out;
  }
  function parseSecondaryRows(html, meta, links, seenLink) {
    var rowRe = /<div\b[^>]*class\s*=\s*["'][^"']*\btext-secondary\b[^"']*["'][^>]*>([\s\S]*?)<\/div>/gi, m;
    while ((m = rowRe.exec(html))) {
      var inner = m[1], sp = inner.match(/<span\b[^>]*>([\s\S]*?)<\/span>/i);
      if (!sp) continue;
      var label = clean(sp[1]).replace(/：/g, ':');
      var rest = clean(inner.slice(sp.index + sp[0].length));
      if (label === '发行日期:' && rest) meta['发行日期'] = rest;
      else if (label === '番号:' && rest) meta['番号'] = rest.replace(/-UNCENSORED-LEAK|-CHINESE-SUBTITLE/gi, '').replace(/\s+/g, '');
      else if (label === '标题:' && rest) meta['原标题'] = rest;
      else if (label === '女优:' || label === '类型:' || label === '系列:' || label === '发行商:' || label === '导演:' || label === '标籤:' || label === '标签:') {
        var extraKind = label === '女优:' ? 'actresses' : label === '类型:' ? 'genres' : label === '系列:' ? 'series' : label === '发行商:' ? 'makers' : label === '导演:' ? 'directors' : 'labels';
        anchors(inner, function(raw, body) {
          var p = catalogPath(raw);
          if (!p || seenLink[p]) return;
          var match = p.match(/\/cn\/(actresses|makers|genres|series|labels|directors)\/([^/]+)$/);
          if (!match || match[2] === 'ranking' || match[1] !== extraKind) return;
          var t = clean(body);
          if (!t || t.length > 300) return;
          seenLink[p] = true;
          links.push({url:activeBase + p, title:t, kind:match[1], label:labels[match[1]] || label.replace(/:$/, '')});
        });
      }
    }
  }
  function detail(fetch, url, allowedMediaHosts, fetchMedia) {
    var u = siteUrl(url); if (!u) return error('input','仅允许配置中的站点详情地址');
    var r = request(fetch,u); if (!r.ok) return r;
    var body = r.body.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi,'');
    var m = body.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i), title = m ? clean(m[1]) : '';
    if (!title) return error('format','未识别详情页面');
    var metas = body.match(/<meta\b[^>]*>/gi) || [], image = '', description = '', i, name, meta = {}, actors = [];
    var code = u.match(/\/([a-z0-9]+-\d+)(?:-|$)/i);
    if (code) meta['番号'] = code[1].toUpperCase();
    for (i=0;i<metas.length;i++) {
      name = (attr(metas[i],'property') || attr(metas[i],'name')).toLowerCase();
      var value = attr(metas[i],'content');
      if (name === 'og:video:actor' && value && actors.indexOf(value) < 0) actors.push(value);
      if (name === 'og:video:release_date' && value && !meta['发行日期']) meta['发行日期'] = value;
      if (name === 'og:video:duration' && +value > 0) meta['时长'] = Math.round(+value/60) + ' 分钟';
      if (name === 'og:video:director' && value) meta['导演'] = value;
      if (name === 'og:title' && value) title = value;
      if (name === 'og:image' && !image) image = highResCover(imageUrl(attr(metas[i],'content')));
      if ((name === 'description' || name === 'og:description') && !description) description = attr(metas[i],'content');
    }
    var descDiv = body.match(/<div\b[^>]*class\s*=\s*["'][^"']*\btext-secondary\b[^"']*\bbreak-all\b[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);
    if (descDiv) {
      var divText = clean(descDiv[1]);
      if (divText) description = divText;
    }
    var links = relations(body), seenLink = {};
    for (i = 0; i < links.length; i++) seenLink[links[i].url.replace(/^https:\/\/[a-z0-9.-]+/i, '')] = true;
    parseSecondaryRows(body, meta, links, seenLink);
    var linkText = links.map(function (x) { return x.title; }).join(' ');
    var rawBadge = extractVideoBadges(u, '', '', title + ' ' + linkText);
    var detBadges = [];
    rawBadge.badges.forEach(function (b) {
      detBadges.push(b === '中字' ? '中文字幕' : b === '英字' ? '英文字幕' : b);
    });
    var related = parseList(body);
    var magnets = parseMagnets(body);
    var player = resolve(r.body, allowedMediaHosts);
    if (player.ok && typeof fetchMedia === 'function') player = expandMaster(fetchMedia, player, u, allowedMediaHosts);
    return {ok:true, title:title, url:u, image:image, description:description, badges:detBadges, metadata:meta, links:links, actors:actors, magnets:magnets, related:related.ok ? related.items.filter(function(x){return x.url !== u;}).slice(0,12) : [], player:player};
  }
  function getCategories() { var out=[], i; for (i=0;i<categories.length;i++) out.push({index:i,title:categories[i][0],path:categories[i][1]}); return out; }
  function getSites() { return SITES.map(function(s){return {id:s.id,name:s.name,base:s.base};}); }
  var api = {
    actressAvatar:actressAvatar,browse:browse,directories:directories,playback:playback,
    siteUrl:siteUrl,sites:getSites,get base() { return activeBase; },getBase:function(){return activeBase;},
    setBase:function(url){
      for (var i = 0; i < SITES.length; i++) {
        if (SITES[i].base === url) { activeBase = url; break; }
      }
      return activeBase;
    },
    parseMasterPlaylist:parseMasterPlaylist,expandMaster:expandMaster,
    categories:getCategories,categoryUrl:categoryUrl,searchUrl:searchUrl,
    parseList:parseList,list:list,search:search,detail:detail,resolve:resolve
  };
  return api;
}());

  var ai = MissAVCore.setBase('https://missav.ai');
  function page(url, ref){
    try {
      var o = opts();
      if(url.indexOf(ai+'/')===0)o.headers['User-Agent']='Mozilla/5.0 (Windows NT 10.0)';
      o.headers.Referer = ref;
      return String(fetch(url,o)||'');
    } catch(e){ return ''; }
  }
  function matchingSlug(slug,code){
    var compact=code.replace(/-/g,'');
    if(slug===compact||slug.indexOf(compact+'-')===0)code=compact;
    return slug===code || (slug.indexOf(code+'-')===0 &&
      /^(?:(?:chinese-subtitle|english-subtitle|uncensored-leak(?:ed)?|uncensored|leaked|4k|vr)-?)+$/.test(slug.slice(code.length+1)));
  }
  S.missavBases = function(){return [ai];};
  S.missavSearch = function(code){
    var c=this.normalizeCode(code), out=[], seen={};
    if(!/^[a-z0-9-]+$/.test(c))return out;
    var html=page(MissAVCore.searchUrl(c,1),ai+'/');
    function add(raw,badges){
      var m=/^(?:https:\/\/missav\.ai)?\/(?:dm\d+\/)?(?:cn|en|ja)\/([\w-]+)\/?(?:[?#].*)?$/i.exec(raw);
      if(!m)return;
      var slug=m[1].toLowerCase();
      if(!matchingSlug(slug,c)||seen[slug])return;
      seen[slug]=true;
      var tags=(badges||[]).map(function(t){return t==='中字'?'中文字幕':t;});
      function tag(re,label){if(re.test(slug)&&tags.indexOf(label)<0)tags.push(label);}
      tag(/chinese-subtitle/,'中文字幕');
      if(/uncensored-leak|leaked/.test(slug))tag(/leak/,'无码流出');
      else tag(/uncensored/,'无码');
      tag(/english-subtitle/,'英文字幕');
      tag(/-4k/,'4K');
      tag(/-vr/,'VR');
      out.push({name:tags.join(' · ')||'普通版',url:ai+'/cn/'+slug});
    }
    html=html.replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi,'');
    var list=MissAVCore.parseList(html);
    (list.items||[]).forEach(function(x){add(x.url,x.badges);});
    var re=/<a\b[^>]*\shref=["']([^"']+)["']/gi,m;
    while((m=re.exec(html)))add(m[1]);
    return out;
  };
  S.resolveMissavVariant=function(item,code){
    var url=String(item&&item.url||''),prefix=ai+'/cn/';
    if(url.indexOf(prefix)!==0||!matchingSlug(url.slice(prefix.length),this.normalizeCode(code)))return 'toast://版本地址无效';
    var player=MissAVCore.resolve(page(url,ai+'/'));
    if(!player.ok)return 'video://'+url;
    player=MissAVCore.expandMaster(page,player,ai+'/');
    return MissAVCore.playback(player.url,url)||'video://'+url;
  };
  S.resolveMissav = function(code){
    var c=this.normalizeCode(code);
    if(!/^[a-z0-9-]+$/.test(c))return 'toast://番号无效';
    var items=this.missavSearch(c);
    if(!items.length){
      var direct=ai+'/cn/'+c;
      items=[{name:'普通版（尝试）',url:direct},
             {name:'中文字幕（尝试）',url:direct+'-chinese-subtitle'},
             {name:'无码流出（尝试）',url:direct+'-uncensored-leak'}];
    }
    var names = [], seen = {}, i, n, key;
    for(i=0;i<items.length;i++){
      key = String(items[i].name||'默认视频');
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
        var res = sdk.resolveMissavVariant(items[idx], code);
        return (res && String(res).indexOf('toast://') !== 0) ? res : ('video://' + items[idx].url);
      }catch(e){
        return 'video://' + items[idx].url;
      }
    }, items, names, code);
  };

  /* 3. NEW LIVE NO-CF Source: Netflav (HTTP 200, parses __NEXT_DATA__ JSON -> video page -> stream/video://) */
  S.resolveNetflav = function(code){
    var c = this.normalizeCode(code);
    var searchUrl = 'https://netflav.com/search?type=title&keyword=' + encodeURIComponent(c);
    var html = '';
    try{ html = String(fetch(searchUrl, { headers:{'User-Agent':this.ua,'Accept-Language':'zh-CN,zh;q=0.9'}, timeout:6500 }) || ''); }catch(e){}
    if(!html || isCfBlocked(html)) return 'video://' + searchUrl;
    var items = [];
    try{
      var m = html.match(/<script[^>]+id=["']__NEXT_DATA__["'][^>]*>([\s\S]*?)<\/script>/i);
      if(m && m[1]){
        var data = JSON.parse(m[1]);
        var docs = (data && data.props && data.props.initialState && data.props.initialState.search && data.props.initialState.search.docs)
          || (data && data.props && data.props.pageProps && data.props.pageProps.docs) || [];
        for(var i=0;i<docs.length;i++){
          var it = docs[i] || {};
          var vid = it.videoId || it.id || '';
          if(!vid) continue;
          var label = [it.code || '', it.title_zh || it.title || ''].filter(Boolean).join(' · ').slice(0, 42);
          items.push({ title: label || ('视频 '+(i+1)), url: 'https://netflav.com/video?id=' + encodeURIComponent(vid) });
        }
      }
    }catch(e1){}
    if(!items.length){
      var re = /\/video\?id=([A-Za-z0-9_-]+)/g, mm, seen = {};
      while((mm = re.exec(html)) !== null){
        if(!seen[mm[1]]){ seen[mm[1]] = 1; items.push({ title: c + ' · 线路 ' + (items.length+1), url: 'https://netflav.com/video?id=' + mm[1] }); }
      }
    }
    if(!items.length) return 'toast://Netflav 暂无该番号视频';
    if(items.length === 1){
      var u0 = items[0].url;
      try{
        var vh = String(fetch(u0, { headers:{'User-Agent':this.ua,'Referer':searchUrl}, timeout:6500 }) || '');
        var ms = this.findM3u8(vh);
        if(ms.length) return this.hls(ms[0], u0, 'https://netflav.com');
      }catch(e2){}
      return 'video://' + u0;
    }
    var names = items.map(function(x, idx){ return (idx+1)+'. '+x.title; });
    return $(names, 1, 'Netflav · 选择视频').select(function(items, names){
      var idx = names.indexOf(input);
      if(idx < 0) return 'hiker://empty';
      return 'video://' + items[idx].url;
    }, items, names);
  };

  /* 4. NEW LIVE NO-CF Source: JavHD.today (HTTP 200, direct search -> video page -> m3u8/video://) */
  S.resolveJavHD = function(code){
    var c = this.normalizeCode(code);
    var searchUrl = 'https://javhd.today/?s=' + encodeURIComponent(c);
    var html = '';
    try{ html = String(fetch(searchUrl, { headers:{'User-Agent':this.ua}, timeout:6500 }) || ''); }catch(e){}
    if(!html || isCfBlocked(html)) return 'video://' + searchUrl;
    var items = [], list = [], i, href, title, needle = c.toLowerCase().replace(/[^a-z0-9]/g, '');
    try{ list = pdfa(html, '.videos&&.video||article') || []; }catch(e1){ list = []; }
    for(i=0;i<list.length;i++){
      try{ href = pdfh(list[i], 'a&&href') || ''; title = pdfh(list[i], 'a&&title') || pdfh(list[i], '.title&&Text') || ''; }catch(e2){ href=''; title=''; }
      if(!href || /\/category\/|\/tag\/|\/actress\//i.test(href)) continue;
      var abs = this.absolute(searchUrl, href);
      if(String(title + ' ' + abs).toLowerCase().replace(/[^a-z0-9]/g, '').indexOf(needle) >= 0){
        items.push({ title: (title || c).slice(0, 42), url: abs });
      }
    }
    if(!items.length) return 'toast://JavHD 暂无该番号视频';
    if(items.length === 1){
      var target = items[0].url;
      try{
        var vh = String(fetch(target, { headers:{'User-Agent':this.ua,'Referer':searchUrl}, timeout:6500 }) || '');
        var ms = this.findM3u8(vh);
        if(ms.length) return this.hls(ms[0], target, 'https://javhd.today');
      }catch(e3){}
      return 'video://' + target;
    }
    var names = items.map(function(x, idx){ return (idx+1)+'. '+x.title; });
    return $(names, 1, 'JavHD · 选择视频').select(function(items, names){
      var idx = names.indexOf(input);
      if(idx < 0) return 'hiker://empty';
      return 'video://' + items[idx].url;
    }, items, names);
  };

  /* 5. Jable: Direct fetch first; on CF 403 fallback directly to video://https://jable.tv/videos/<code>/ */
  S.resolveJable = function(code){
    var slug = normFc2Dash(code);
    var av = 'https://jable.tv/videos/' + encodeURIComponent(slug) + '/';
    var html = '';
    try{ html = String(fetch(av, { headers:{'User-Agent':this.ua}, timeout:5000 }) || ''); }catch(e){}
    if(html && !isCfBlocked(html)){
      var m = html.match(/https?:\/\/[^\s"'<>]+\.m3u8[^\s"'<>]*/i);
      if(m) return this.hls(m[0], av, 'https://jable.tv');
      if(/404|找不到|not found/i.test(html)) return 'toast://Jable 暂无该番号视频';
    }
    return 'video://' + av;
  };

  /* 6. 123AV */
  var base='https://123av.com';
   function cap(s,re){return (re.exec(s)||[])[1]||'';}
 function opts(){return {headers:{'User-Agent':'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/126.0 Mobile Safari/537.36',Referer:base+'/cn'},timeout:9500};}
 function episodes(s){
   var raw=cap(s,/player\(JSON\.parse\('([^']+)'/);
   try{return JSON.parse(JSON.parse('"'+raw+'"')).filter(function(e){return e&&/^https:\/\/(?:sadie-shop\.site|(?:[\w-]+\.)?123av\.com)\/e\/[\w-]+(?:\?[\w%=.&+-]+)?$/.test(e.url);});}catch(e){return [];}
 }
 function playback(e){
   // The embed query carries an image, not the media. Resolve the selected episode on each tap.
   var m=/^(https:\/\/(?:sadie-shop\.site|(?:[\w-]+\.)?123av\.com))\/e\/([\w-]+)(?:\?|$)/.exec(e.url);
   if(!m)return '';
   var origin=m[1],o=opts();
   o.headers.Referer=origin+'/e/'+m[2];o.headers.Accept='application/json';
   var data=JSON.parse(String(fetch(origin+'/stream?id='+m[2],o)));
   var url=data && data.status==='ok' && data.media && data.media.stream;
   if(typeof url!=='string'||!/^https:\/\/[a-z0-9-]+\.[a-z0-9-]+\.[a-z]{2,24}\/[\w./%+=-]+\.m3u8(?:\?[\w.=&%+/-]+)?$/i.test(url))return '';
   return url+';{Referer@'+origin+'/&&Origin@'+origin+'}#isVideo=true#';
 }
  S.play123Episode=function(e){
    var result='';
    try{result=playback(e);}catch(err){}
    if(!result)return 'toast://123AV 未获取到视频流，请重试';
    var url=result.split(';')[0],origin=result.split('Origin@')[1].split('}')[0];
    try{
      var o=opts();
      o.headers.Referer=origin+'/';
      o.headers.Origin=origin;
      var variants=MissAVCore.parseMasterPlaylist(String(fetch(url,o)),url,[url.split('/')[2]]);
      if(variants.length&&/^\d+p$/.test(variants[0].label)&&!/[;{}#\s]|&&/.test(variants[0].url))
        return variants[0].url+result.slice(url.length);
    }catch(err){}
    return result;
  };
  S.resolve123av=function(code){
    var c=this.normalizeCode(code);
    if(!/^[a-z0-9-]+$/.test(c))return 'toast://番号无效';
    var root=base+'/cn/v/',list=episodes(page(root+c,base+'/cn'));
    if(!list.length){
      var html=page(base+'/cn/search?keyword='+encodeURIComponent(c),base+'/cn');
      var re=/href=["'](?:https:\/\/123av\.com)?\/cn\/v\/([\w-]+)["']/gi,m,seen={},tries=0;
      while(!list.length && tries<3 && (m=re.exec(html))){
        var slug=m[1].toLowerCase();
        if(slug===c||seen[slug]||!matchingSlug(slug,c))continue;
        seen[slug]=true;
        tries++;
        list=episodes(page(root+slug,base+'/cn'));
      }
    }
    if(!list.length)return 'toast://123AV 未找到匹配的播放列表';
    if(list.length===1)return this.play123Episode(list[0]);
    var names=list.map(function(e,i){return (i+1)+' · '+(e.name||'分段');});
    return $(names,1,'123AV · 选择分段').select(function(list,names){
      var idx=names.indexOf(input);
      if(idx<0)return 'hiker://empty';
      var src=(function readLocalCore(p){
 var uri=getPath(p);if(typeof uri!=='string'||!/^file:\/\/\//.test(uri)||/[?#]/.test(uri))throw Error('本地路径无效');
 var file=new java.io.File(new java.net.URI(uri.replace(/ /g,'%20')));if(file.isAbsolute()!==true||String(file.getCanonicalPath())!==String(file.getAbsolutePath())||file.isFile()!==true)throw Error('本地 Core 路径无效');
 var input=null,out=new java.io.ByteArrayOutputStream(),count=0;
 try{input=new java.io.FileInputStream(file);var buffer=java.lang.reflect.Array.newInstance(java.lang.Byte.TYPE,8192);for(;;){var raw=input.read(buffer);if(raw===null||raw===undefined)throw Error('本地 Core 读取无效');var n=Number(raw);if(n===-1)break;if(!isFinite(n)||Math.floor(n)!==n||n<=0||n>8192||(count+=n)>4*1024*1024)throw Error('本地 Core 读取无效或超限');out.write(buffer,0,n);}var bytes=out.toByteArray(),text=String(new java.lang.String(bytes,'UTF-8')),round=new java.lang.String(text).getBytes('UTF-8');if(round.length!==bytes.length||java.util.Arrays.equals(bytes,round)!==true)throw Error('本地 Core UTF-8 无效');if(!text.trim())throw Error('本地 Core 文件不存在或为空');return text;}finally{try{if(input!==null)input.close();}finally{out.close();}}
})("hiker://files/tiankong/shared/jav-playback/main.js");
      return eval(src).play123Episode(list[idx]);
    },list,names);
  };

  /* 7. AV01: Follows av01.tv -> av01.media; on CF fallback directly to video://https://www.av01.media/<code> */
  var prevAV01 = S.resolveAV01;
  S.resolveAV01 = function(code){
    var c = this.normalizeCode(code).toLowerCase();
    try{
      if(typeof prevAV01 === 'function'){
        var r = prevAV01.call(this, code);
        if(r && String(r).indexOf('toast://') !== 0 && String(r) !== 'hiker://empty') return r;
      }
    }catch(e){}
    return 'video://https://www.av01.media/' + encodeURIComponent(c);
  };

  /* 8. NJav: Direct ajax API first; on CF 403 fallback directly to video://https://njav.tv/zh/v/<code> */
  S.resolveNJav = function(code){
    var c = this.normalizeCode(code).toLowerCase();
    var av = 'https://njav.tv/zh/v/' + encodeURIComponent(c);
    var html = '';
    try{ html = String(fetch(av, { headers:{'User-Agent':this.ua}, timeout:5000 }) || ''); }catch(e){}
    if(isCfBlocked(html)) return 'video://' + av;
    if(html.indexOf('请检查地址栏中的网址') >= 0) return 'toast://NJav 暂无该番号视频';
    try{
      var scope = pdfh(html, '#page-video&&v-scope') || '';
      var im = scope.match(/'([^']+)'/) || scope.match(/"([^"]+)"/);
      if(!im) return 'video://' + av;
      var api = 'https://njav.tv/zh/ajax/v/' + im[1] + '/videos';
      var data = JSON.parse(String(fetch(api, { headers:{'Referer':av,'User-Agent':this.ua}, timeout:5000 }) || '{}'));
      var watch = data && data.data && data.data.watch;
      if(!watch || !watch.length) return 'video://' + av;
      var javplayer = watch[0].url;
      var pHtml = String(fetch(javplayer, { headers:{'Referer':av,'User-Agent':this.ua}, timeout:6000 }) || '');
      var pScope = pdfh(pHtml, '#player&&v-scope') || pHtml;
      var pm = pScope.match(/https?:\\?\/\\?\/[^"'\s]+\.m3u8[^"'\s]*/i);
      if(!pm) return 'video://' + javplayer;
      return pm[0].replace(/\\\//g, '/') + ';{Referer@' + javplayer + '}';
    }catch(e){
      return 'video://' + av;
    }
  };

  /* 9. SupJav: Direct search (or 𝐒𝐮𝐩𝐣𝐚𝐯 rule if installed); on CF 403 fallback to video:// search */
  S.resolveSupJav = function(code){
    var q = normFc2Space(code), search = 'https://supjav.com/zh/?s=' + encodeURIComponent(q);
    var hasSupRule = false;
    try{ var sr = String(request('hiker://home@𝐒𝐮𝐩𝐣𝐚𝐯')||''); hasSupRule = !!sr && sr !== 'null'; }catch(e){}
    var html = '';
    try{
      html = String(fetch(search, { headers:{ 'User-Agent':'Mozilla/5.0 (iPhone; CPU iPhone OS 16_4_1 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1', 'Referer':'https://supjav.com/' }, timeout:5500 }) || '');
    }catch(e){}
    if(isCfBlocked(html)) return 'video://' + search;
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

  /* 10. Magnet Hub */
  S.resolveMagnetHub = function(code){
    var c = this.normalizeCode(code);
    try{
      var r = String(request('hiker://home@磁力君.简')||'');
      if(r && r !== 'null') return 'hiker://page/sou?rule=磁力君.简&p=fypage&searchTerms=' + encodeURIComponent(c);
    }catch(e){}
    return 'hiker://search?s=' + encodeURIComponent(c);
  };

  /* 11. Unified Dispatcher */
  var prevResolve = S.resolve;
  S.resolve = function(id, code){
    id = String(id||'').toLowerCase();
    if(id === 'missav')     return this.resolveMissav(code);
    if(id === 'netflav')    return this.resolveNetflav(code);
    if(id === 'javhd')      return this.resolveJavHD(code);
    if(id === 'jable')      return this.resolveJable(code);
    if(id === '123av')      return this.resolve123av(code);
    if(id === 'av01')       return this.resolveAV01(code);
    if(id === 'njav')       return this.resolveNJav(code);
    if(id === 'supjav')     return this.resolveSupJav(code);
    if(id === 'magnet_hub') return this.resolveMagnetHub(code);
    return prevResolve.call(this, id, code);
  };

  /* 12. Universal Cross-App providerUrl (ZERO dependency on javdb3!) */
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

  /* 13. Universal UI Renderer — drop-in for JavDB v3, JavBus, JavMenu, MyAv, etc. */
  S.renderSection = function(d, code, opts){
    if(!Array.isArray(d)) return d;
    opts = opts || {};
    var c = this.normalizeCode(code);
    var ps = this.providers();
    var colType = opts.col_type || 'icon_5';
    if(opts.showHeader !== false){
      d.push({
        title: '‘‘’’<b>第三方在线播放</b> <small><font color="#888888">(' + ps.length + ' 源 · 共享引擎 ' + VERSION + ')</font></small>',
        col_type: 'text_1',
        url: 'hiker://empty',
        extra: { lineVisible: false }
      });
    }
    for(var i=0;i<ps.length;i++){
      var p = ps[i];
      var sUrl = typeof p.searchUrl === 'function' ? p.searchUrl(c) : '';
      var lc = [];
      if(sUrl) lc.push({ title:'X5 网页打开', js:$.toString(function(u){ return 'x5://' + u; }, sUrl) });
      if(sUrl) lc.push({ title:'浏览器查看搜索', js:$.toString(function(u){ return u; }, sUrl) });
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
  S.renderInto = function(d, opt){
    var code = opt && (opt.code || opt.number || opt.jdb3_number) || '';
    return this.renderSection(d, code, opt || {});
  };

  /* 14. Standalone Dashboard UI */
  S.home = function(){
    var d = [];
    var ps = this.providers();
    var testCode = String(getMyVar('tk_jav_pb_test_code', 'SSIS-001') || 'SSIS-001');
    d.push({
      title: 'JAV 聚合播放引擎 · ' + VERSION,
      desc: 'Build ' + BUILD + ' · 共 ' + ps.length + ' 个播放源（MissAV 和 123AV 优先最高画质）\n共享目录：' + CORE_PATH + '\n更新本模块后，JavDB v3 及其他 JAV 小程序无需升级即可自动生效。',
      col_type: 'long_text',
      url: 'hiker://empty'
    });
    d.push({
      title: '测试番号：' + testCode,
      desc: '点击输入任意番号（如 SSIS-001、SONE-200）下方立即测试各源解析',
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
})(JAVPlayback, "2.0.0-test.3", 20003, "hiker://files/tiankong/shared/jav-playback/main.js");


return JAVPlayback;

})()
