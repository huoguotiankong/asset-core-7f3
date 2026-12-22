// GetAV · 海阔视界本地核心
(function(){
 var base=typeof getItem==='function'&&getItem('getav.site','net')==='co'?'https://getav.co':'https://getav.net',empty='hiker://empty',ns='getav.',color='#6D44CF';
 var ua='Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/126.0 Mobile Safari/537.36';
 var icons={"grid":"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","rank":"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","trophy":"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","video":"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","mine":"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"};
  function icon(k){
    try{
      var path=String(getPath('hiker://files/tiankong/GetAV/icons/'+k+'-10001.png')).replace(/^file:\/\//,'');
      if(path.charAt(0)!=='/')return '';
      var file=new Packages.java.io.File(path),bytes=Packages.android.util.Base64.decode(icons[k],0);
      if(!file.exists() || Number(file.length())!==bytes.length){
        file.getParentFile().mkdirs();
        var stream=new Packages.java.io.FileOutputStream(file);
        try{stream.write(bytes);}finally{stream.close();}
      }
      return 'file://'+path;
    }catch(ignore){return '';}
  }
 function cap(s,re){return (re.exec(s||'')||[])[1]||'';}
 function entities(s){
   return String(s||'').replace(/&amp;/gi,'&').replace(/&quot;|&#34;/gi,'"').replace(/&#0*39;|&apos;/gi,"'").replace(/&nbsp;|&#160;/gi,' ');
 }
 function clean(s){
   return entities(String(s||'').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,'').replace(/<[^>]+>/g,' '))
     .replace(/‘‘’’|““””|[<>]/g,'').replace(/\s+/g,' ').trim();
 }
 function decode(s){try{return decodeURIComponent(s);}catch(e){return s;}}
 function excluded(s){
   return /未成年|幼女|小学生|初中|高中生|中学生|学生妹|校园学生|萝莉|幼齿|(?:^|\D)1[0-7]岁|偷拍|偷录|泄密|泄露|流出|迷奸|强奸|性侵|强暴|私密照|开盒|人肉搜索/.test(clean(s).replace(/\s/g,''));
 }
 // 在页面渲染完成后导出结构化数据，外层只读取 JSON。
 function collect(mode,kind,q,page){
   if(location.origin!=='https://getav.net'&&location.origin!=='https://getav.co')return null;
   function all(node,sel){return Array.prototype.slice.call(node.querySelectorAll(sel));}
   function txt(el){return String(el&&(el.innerText||el.textContent)||'').replace(/\s+/g,' ').trim();}
   function path(el){
     try{var u=new URL(el.getAttribute('href'),location.href);return u.origin===location.origin?u.pathname+u.search:'';}catch(e){return '';}
   }
   function photo(el){
     var im=el.querySelector('img');
     if(!im){
       var bg=el.querySelector('[style*="background-image"]')||el;
       var match=(bg.style&&bg.style.backgroundImage||'').match(/url\(["']?([^"')]+)/);
       if(match)try{return new URL(match[1],location.href).href;}catch(ignore){}
     }
     if(!im)return '';
     var src=im.getAttribute('data-src')||im.getAttribute('data-original')||im.getAttribute('data-lazy-src')||im.getAttribute('data-url')||im.currentSrc||im.src||im.getAttribute('src')||'';
     if(!src||/^data:|placeholder/i.test(src))src=(im.getAttribute('data-srcset')||im.getAttribute('srcset')||'').split(',').pop().trim().split(/\s+/)[0];
     try{return src?new URL(src,location.href).href:'';}catch(e){return '';}
   }
   function emit(data){
     var el=document.getElementById('ga-native-data');
     if(!el){el=document.createElement('div');el.id='ga-native-data';el.hidden=true;document.body.appendChild(el);}
     el.textContent=encodeURIComponent(JSON.stringify(data));return 'ok';
   }
   if(!document.body)return null;
   var gate=document.querySelector('[role="dialog"],dialog[open]');
   if(gate&&/年龄验证|年齡驗證|Age Verification/i.test(txt(gate)))return mode==='sniff'?'toast://请先在原站完成验证':emit({verification:true});
   var now=Date.now(),root=document.querySelector('main')||document.body;
   var state=window.__gaRead||(window.__gaRead={start:now});
   var elapsed=now-state.start;
   // Only read matching same-origin list resources already loaded by this page.
   function extraRows(type){
     var store=state[type]||(state[type]={seen:{},rows:[],count:0});
     if(!window.performance||!performance.getEntriesByType||typeof window.fetch!=='function')return store.rows;
     var comments=type==='discussion';
     var pattern=comments?/\/(?:comments?|reviews?)(?:\/(?:list|\d+))?\/?$/i:/\/(?:subtitles?|captions?|tracks?)(?:\/(?:list|[a-z]{2}))?\/?$/i;
     performance.getEntriesByType('resource').forEach(function(r){
       if(store.count>=3||store.seen[r.name]||!/^(?:fetch|xmlhttprequest)$/.test(r.initiatorType))return;
       var u=new URL(r.name,location.href);
       if(u.origin!==location.origin||!pattern.test(u.pathname)||!/\/api\//.test(u.pathname)||/delete|create|update|report|submit|vote|like/i.test(u.pathname))return;
       store.count++;store.seen[r.name]=true;
       window.fetch(u.href,{method:'GET',redirect:'error',cache:'force-cache'}).then(function(res){
         if(res.ok&&/json/i.test(res.headers.get('content-type')||''))return res.json();
       }).then(function(body){
         var obj=body&&body.data||body;
         if(!obj)return;
         var list=Array.isArray(obj)?obj:obj.items||obj.results||obj.list||(comments?obj.comments||obj.reviews:obj.subtitles||obj.tracks||obj.captions);
         if(Array.isArray(list))list.slice(0,100).forEach(function(x){
           if(!x)return;
           if(!comments){
             store.rows.push({url:typeof x==='string'?x:x.url||x.fileUrl||x.src||x.path||x.subtitleUrl,lang:x.language||x.lang,label:x.label||x.name,type:x.type,version:x.version});return;
           }
           var who=x.user||x.author||{};
           store.rows.push({name:x.username||x.nickname||who.nickname||who.name||who.username,content:x.text||x.content||x.body||x.comment,date:x.createdAt||x.time});
         });
       }).catch(function(){});
     });
     return store.rows;
   }
   function cueTracks(){
     var el=root.querySelector('video'),found=[];
     if(!el||!el.textTracks)return found;
     Array.prototype.forEach.call(el.textTracks,function(t){
       if(!/^(captions|subtitles)$/.test(t.kind))return;
       if(t.mode==='disabled')t.mode='hidden';
       if(!t.cues||!t.cues.length||t.cues.length>12000)return;
       var list=[];
       for(var i=0;i<t.cues.length;i++){
         var c=t.cues[i];
         if(c.text)list.push([c.startTime,c.endTime,c.text]);
       }
       if(list.length)found.push({lang:t.language,label:t.label,cues:list});
     });
     return found;
   }
   function readTracks(){
     var found=all(document,'video track[src]').filter(function(t){return !t.kind||/^(subtitles|captions)$/.test(t.kind);}).map(function(t){
       return {url:t.src||t.getAttribute('src'),lang:t.srclang||t.getAttribute('srclang'),label:t.label||t.getAttribute('label')};
     });
     if(window.performance&&performance.getEntriesByType)performance.getEntriesByType('resource').forEach(function(r){
       if(/\.(?:srt|vtt|ass)(?:\?|$)/i.test(r.name)&&!/sprite|thumb|preview|storyboard|segment|\/ads?\//i.test(r.name))found.push({url:r.name});
     });
     return found.concat(extraRows('captions'),cueTracks());
   }
   if(mode==='comments'){
     var panel=document.querySelector('[data-testid="comments"],[data-testid="comment-list"],#comments,[class*="comment-list"],[role="dialog"],[data-vaul-drawer]');
     var area=panel||document.body,remote=extraRows('discussion');
     var nodes=all(area,'[data-comment-id],[data-testid="comment"],[data-testid="comment-item"],article[itemprop="comment"],.comment-item,[class*="commentItem"]');
     if(!state.opened&&!nodes.length&&!remote.length){
       var trigger=all(document.body,'button,[role="button"],a[href="#comments"]').find(function(el){
         return /^(?:查看|全部)?(?:评论|評論|Comments?)[\d()（）万+.,]*$/i.test((txt(el)||el.getAttribute('aria-label')||el.title||'').replace(/\s/g,''));
       });
       if(trigger&&elapsed>650){state.opened=now;trigger.click();return null;}
     }
     if(!nodes.length&&(panel||state.opened)){
       panel=area;
       all(panel,'time,[data-testid="comment-time"]').forEach(function(t){
         var parent=t.closest('article,li,[data-comment-id]')||t.parentElement.parentElement;
         if(parent&&nodes.indexOf(parent)<0)nodes.push(parent);
       });
       if(!nodes.length&&panel!==document.body)nodes=all(panel,'article,li');
       if(!nodes.length)all(panel,'button,[role="button"]').forEach(function(b){
         if(!/^(回复|回覆|Reply)$/i.test(txt(b)))return;
         var n=b.parentElement;
         for(var i=0;n&&n!==panel&&i<5;i++,n=n.parentElement){
           if(n.querySelector('p,.whitespace-pre-wrap,[class*="break-words"]')&&all(n,'p').length<=1){if(nodes.indexOf(n)<0)nodes.push(n);break;}
         }
       });
     }
     var rows=nodes.map(function(n){
       var name=txt(n.querySelector('[data-author],[itemprop="author"],[class*="author"],[class*="username"],a[href*="/user"],strong'));
       var time=txt(n.querySelector('time,[class*="time"],[data-testid="comment-time"]'));
       var body=txt(n.querySelector('[data-testid="comment-content"],[itemprop="text"],[class*="comment-content"],[class*="commentContent"],.content,.whitespace-pre-wrap,[class*="break-words"],p'));
       if(!body)body=txt(n).replace(name,'').replace(time,'').replace(/回复\s*$/,'').trim();
       return {name:name,date:time,content:body};
     }).filter(function(x){return x.content;});
     var empty=/暂无评论|还没有评论|尚無評論|No comments yet/i.test(txt(area));
     if(!rows.length&&!remote.length&&!empty&&now-(state.opened||state.start)<8000)return null;
     return emit({comments:remote.concat(rows),empty:empty,opened:!!state.opened,requests:state.discussion.count});
   }
   if(mode==='play'||mode==='detail'){extraRows('captions');cueTracks();}
   if(mode==='play'||mode==='sniff'){
     var video=root.querySelector('video[poster],video')||document.querySelector('video'),urls=state.sources||(state.sources=[]);
     function add(u,label){
       if(!u||!/\.m3u8(?:[?#]|$)|\.mp4(?:[?#]|$)/i.test(u)||/trailer|preview|teaser|\/ads?\//i.test(u))return;
       try{u=new URL(u,location.href).href;}catch(e){return;}
       if(!urls.some(function(x){return x.url===u;}))urls.push({url:u,label:label||''});
     }
     if(video){
       all(video,'source').forEach(function(s){add(s.src,s.getAttribute('label')||s.getAttribute('size'));});
       add(video.currentSrc||video.src,video.videoHeight?String(video.videoHeight):'');
       if(video.paused&&!state.started){state.started=true;video.muted=true;try{video.play().catch(function(){});}catch(e){}}
     }
     if(!state.clicked&&elapsed>600){
       var play=document.querySelector('.vjs-big-play-button,.plyr__control--overlaid,.dplayer-play-icon,.art-state,.jw-icon-display,button[aria-label="播放"],button[aria-label="Play"]');
       if(play){state.clicked=true;play.click();}
     }
     try{
       if(typeof window._getUrls==='function')Array.prototype.forEach.call(window._getUrls()||[],function(u){
         if(/\.m3u8(?:[?#]|$)/i.test(u))add(String(u),'');
       });
     }catch(ignore){}
     if(window.performance&&performance.getEntriesByType)performance.getEntriesByType('resource').forEach(function(r){if(/\.m3u8(?:[?#]|$)/i.test(r.name))add(r.name,'');});
     if(!urls.length)return mode==='play'&&elapsed>3600?emit({sources:[],tracks:readTracks(),agent:window.navigator&&window.navigator.userAgent}):null;
     if(mode==='play'&&elapsed<2800)return null;
     if(!state.found)state.found=now;
     if(elapsed<1200||now-state.found<500)return null;
     if(mode==='sniff'){
       var allowed=urls.filter(function(x){return /^https:\/\/[a-z0-9.-]+(?::\d+)?\/[^\s;#{}<>"'\\]*$/i.test(x.url)&&!/@js=|&&/i.test(x.url);});
       if(!allowed.length)return null;
       var masters=allowed.filter(function(x){return /master|playlist|manifest/i.test(x.url);});
       var url=(masters[0]||allowed[0]).url;
       return url+';{Referer@'+location.origin+'/&&Origin@'+location.origin+'}#isVideo=true#';
     }
     return emit({sources:urls,tracks:readTracks(),agent:window.navigator&&window.navigator.userAgent});
   }
   if(q){
     var target=decodeURI(location.pathname+location.search.replace(/\+/g,' '));
     if(!state.submitted&&(!/search/i.test(target)||target.indexOf(q)<0)){
       var box=document.querySelector('input[type="search"],input[placeholder*="番号"],input[placeholder*="搜索"],input[placeholder*="搜尋"]');
       if(!box){
         var trigger=document.querySelector('a[href*="/search"],button[aria-label*="搜"],button[aria-label*="Search"]')||all(document,'button,span,div').find(function(e){return e.children.length<2&&/^搜番号/.test(txt(e));});
         if(trigger&&!state.triggered){state.triggered=true;trigger.click();}
         return null;
       }
       box.focus();
       Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(box,q);
       box.dispatchEvent(new Event('input',{bubbles:true}));
       box.dispatchEvent(new Event('change',{bubbles:true}));
       state.submitted=now;
       setTimeout(function(){
         if(box.form&&box.form.requestSubmit)box.form.requestSubmit();
         else ['keydown','keyup'].forEach(function(type){box.dispatchEvent(new KeyboardEvent(type,{bubbles:true,key:'Enter',code:'Enter',keyCode:13,which:13}));});
       },180);
       return null;
     }
     if(state.submitted&&now-state.submitted<1100)return null;
     if(!/search/i.test(location.href)&&!txt(root).includes(q))return null;
   }
   var pending=[],dict=Object.create(null),cards=[],links=[],seen={},next='';
   all(root,'a[href]').forEach(function(el){
     var url=path(el),name=txt(el);
     if(/下一页|下一頁|^Next$/i.test(name)||el.rel==='next'){next=url;return;}
     var match=url.match(/^\/zh\/videos\/([\w.-]+)\/?(?:\?|$)/i);
     if(match){
       var code=match[1].toUpperCase(),id=code.toLowerCase();
       if(!dict[id]){dict[id]={id:id,title:'',img:'',marks:'',duration:''};cards.push(dict[id]);}
       var c=dict[id],img=el.querySelector('img'),pic=photo(el);
       if(/^https:/i.test(pic))c.img=pic;
       if(!c.img&&(img||el.querySelector('picture')||/:\d\d/.test(name))){
         if(img&&img.loading==='lazy')img.loading='eager';
         pending.push({card:c,el:el});
       }
       var dur=name.match(/\b(?:\d+:)?\d{1,2}:\d{2}/)||name.match(/(?:\d+:)?\d{1,2}:\d{2}/);
       if(dur)c.duration=dur[0];
       var label=el.getAttribute('title')||(img&&img.alt)||txt(el.querySelector('h2,h3,h4'))||name;
       if(!c.title||label.toUpperCase().indexOf(code)===0)c.title=label;
       var marks=all(el,'span,b,small,div,[aria-label],[title]').map(function(n){return txt(n)||(n.getAttribute&& (n.getAttribute('aria-label')||n.getAttribute('title')))||'';}).filter(function(v){return v.length<9;}).join(' ');
       c.marks+=' '+marks+' '+(dur?name.split(dur[0])[0]:'');
       return;
     }
     var entity=url.match(/^\/zh\/(stars|genres|studios|publishers|series|codes|directors)\/[^/?]+/);
     if(entity&&!seen[url]&&name&&(!kind||kind===entity[1])){
       seen[url]=1;links.push({title:name,path:url,img:photo(el),kind:entity[1]});
     }
   });
   // Scroll only incomplete cards into view. Some sites mount images on intersection.
   if(!kind&&pending.length){
     var cache=state.covers||(state.covers=Object.create(null));
     cards.forEach(function(c){if(c.img)cache[c.id]=c.img;else c.img=cache[c.id]||'';});
     var missing=pending.filter(function(x){return !x.card.img;});
     if(missing.length&&!(document.readyState==='complete'&&/localImg/.test(document.documentElement.innerHTML))){
         if(!state.sweep){
         state.wait=Math.min(5600,1400+missing.length*100);
         state.sweep=now;
         var idx=0;
         (function advance(){
           var target=missing[idx++].el;
           if(target.scrollIntoView)try{target.scrollIntoView({block:'center',behavior:'auto'});}catch(ignore){target.scrollIntoView();}
           if(idx<missing.length&&Date.now()-now<4200)setTimeout(advance,90);
         })();
       }
       if(now-state.sweep<state.wait)return null;
     }
   }
   var heading=txt(root.querySelector('h1')),body=txt(root);
   if(mode==='detail'){
     if(!heading||(!links.length&&elapsed<2500)||elapsed<1600||(document.readyState!=='complete'&&elapsed<2600))return null;
     var poster=document.querySelector('meta[property="og:image"]'),cover=root.querySelector('video[poster]');
     return emit({title:heading,tracks:readTracks(),marks:document.title.split(']')[0].slice(0,24),img:cover&&cover.poster||poster&&poster.content||photo(root),
       links:links,items:cards,date:(body.match(/\d{4}-\d{2}-\d{2}/)||[])[0]||'',views:(body.match(/[\d,.万]+\s*次观看/)||[])[0]||''});
   }
   var items=kind?links:cards;
   if(!kind&&!items.length&&document.readyState==='complete'&&/localImg/.test(document.documentElement.innerHTML))return emit({items:[],here:location.pathname+location.search,next:next});
   if(!items.length&&!/没有找到|暂无结果|未找到|没有相关|暂无数据|共\s*0\s*部/.test(body))return null;
   if(!kind&&items.length&&items.every(function(x){return !x.img;})&&elapsed<2300)return null;
   return emit({items:items,next:next,links:kind?[]:links.slice(0,12),heading:heading,here:location.pathname+location.search});
 }
 function valid(path){return /^\/zh(?:\/[\w%.-]+){0,3}\/?(?:\?[\w%=+&.,~-]+)?$/.test(path)&&!/(?:^|\/)\.\.?(?:\/|$)/.test(path);}
  // Next.js streams records in fragments; join JSON strings without running site scripts.
 function pageText(html){
   var pieces=[],match,chunk=/\bself\.__next_f\.push\(\s*\[\s*1\s*,\s*("(?:\\.|[^"\\])*")\s*\]\s*\)/g;
   while((match=chunk.exec(html)))try{pieces.push(JSON.parse(match[1]));}catch(ignore){}
   return pieces.join('')+'\n'+html;
 }
 function records(html,key){
   var match,text=pageText(html),pattern=new RegExp('"'+key+'"\\s*:\\s*\\[','g'),rows=[];
   while((match=pattern.exec(text))&&rows.length<600){
     var start=pattern.lastIndex-1,depth=1,quoted=false;
     for(var i=start+1;i<text.length;i++){
       var ch=text.charAt(i);
       if(quoted&&ch==='\\'){i++;continue;}
       if(ch==='"')quoted=!quoted;
       if(quoted)continue;
       if(ch==='[')depth++;
       if(ch===']'&&!--depth){
         try{rows=rows.concat(JSON.parse(text.slice(start,i+1)));}catch(ignore){}
         pattern.lastIndex=i+1;break;
       }
     }
     if(depth)break;
   }
   return rows;
 }
 function coverPath(m){
   var path=String(m.localImg||m.img||'');
   if(!path)return '';
   return resolve(path,m.localImg?'https://static.worldstatic.com/':base+'/');
 }
 function pictureUrl(u){
   if(!/^https:\/\/static\.worldstatic\.com\/images\/cover\//i.test(u))return u;
   var fmt=getItem(ns+'cover','jpg');
   var full=u.replace(/\/cover\/thumb\/(.+)_thumb\.avif(?:\?.*)?$/i,'/cover/$1.avif');
   if(fmt==='thumb'&&/\.avif$/i.test(full)){
     var v=cap(full,/_([a-f0-9]+)\.avif$/i);
     return full.replace('/cover/','/cover/thumb/').replace(/\.avif$/i,'_thumb.avif')+(v?'?v='+v:'');
   }
   return fmt==='jpg'?full.replace(/\.avif(?=\?|$)/i,'.jpg'):full;
 }
 function enrich(data,html){
   var byId=Object.create(null),list=[];
   records(html,'movies').forEach(function(m){
     if(!m||!m.id)return;
     var id=String(m.id).toLowerCase();
     if(!/^[a-z0-9_-]+(?:\.[a-z0-9_-]+)*$/.test(id))return;
     if(byId[id]&&byId[id].img)return;
     var sec=Math.floor(Number(m.durationSeconds||m.videoLength)||0);
     function pad(n){return ('0'+n).slice(-2);}
     var tags=[m.is4k||m.is4K?'4K':'',m.isUncensored||m.hasUncensored||m.hasUc||m.hasUC?'无码':'',m.hasSubtitle||m.hasSubtitles||m.hasRefinedSubtitle||/zh|chinese|中文/i.test(String(m.subtitleLanguages||''))?'字幕':''];
     if(m.isAIUncensored)tags.push('AI去码');
     if(Array.isArray(m.videoSources))m.videoSources.forEach(function(v){if(v)tags.push(edition(v));});
     if(!byId[id])list.push(id);
     byId[id]={id:id,img:coverPath(m),title:String(m.title||id.toUpperCase()),marks:tags.join(' '),
       duration:sec>0?(sec>=3600?Math.floor(sec/3600)+':':'')+pad(Math.floor(sec/60)%60)+':'+pad(sec%60):''};
   });
   if(!data.items)data.items=[];
   if(!data.items.length)data.items=list.map(function(id){return byId[id];});
   else data.items.forEach(function(x){
     var m=byId[x.id];if(!m)return;
     x.img=m.img||x.img;x.marks=badges([x.marks,m.marks].join(' ')).join(' ');
     x.duration=x.duration||m.duration;x.title=x.title||m.title;
   });
   return data;
 }
 function edition(x){
   var tag=[x.version,x.edition,x.source,x.type,x.label,x.name,x.sourceType,x.videoVersion].join(' ').toLowerCase();
   if(/ai\s*去码|ai[-_ ]?(?:decensor|uncensor)|去碼/.test(tag))return 'AI去码';
   if(x.isUncensored===true||/无码|無碼|uncensor|decensor|(^|[\s_-])uc($|[\s_-])/.test(tag))return '无码';
   if(/原版|原始|original|有[码碼]|(^|[\s_-])(censored|orig|raw)($|[\s_-])/.test(tag))return '原版';
   return '';
 }
 function tracksFrom(html,path,dom){
   var seen=Object.create(null),tracks=[];
   var all=(dom||[]).concat(records(html,'(?:subtitles|subtitleTracks|captions|textTracks|subtitleFiles)'));
   var field=/"(?:subtitleUrl|subtitle_url|vttUrl|srtUrl)"\s*:\s*("(?:\\.|[^"\\])*")/gi,hit,txt=pageText(html);
   while((hit=field.exec(txt))&&all.length<120)try{all.push(JSON.parse(hit[1]));}catch(ignore){}
   all.forEach(function(x){
     if(typeof x==='string')x={url:x};
     if(!x||/^(chapters|metadata|thumbnails)$/i.test(x.kind||''))return;
     var file=x.url||x.src||x.file||x.path||x.subtitleUrl||x.fileUrl||x.vttUrl;
     var cues=Array.isArray(x.cues)&&x.cues.length?x.cues:null;
     if(cues)file='/inline/'+tracks.length+'.srt';
     if(typeof file!=='string'||!file||(!/\.(vtt|srt|ass)(?:[?#]|$)/i.test(file)&&!/^(?:https:\/\/|\/)/i.test(file)))return;
     var u=resolve(file.split('#')[0],base+path);
     if(!u||seen[u]||/\.(?:m3u8|mp4|jpg|png|js|html)(?:\?|$)/i.test(u))return;
     seen[u]=1;
     var lang=clean(x.language||x.lang||x.srclang||x.locale||'').slice(0,20);
     var name=clean(x.label||x.name||x.title||lang).slice(0,26);
     var meta=[name,lang,x.type,x.quality,u.split('?')[0].split('/').pop()].join(' ');
     var zh=/中文|中[字文]|简体|繁體|(?:^|[._ -])(?:zh\w*|chi|chs|cht|cmn)(?:[._ -]|$)/i.test(meta);
     var refined=x.isRefined===true||/精校|refined/i.test(meta);
     var ai=x.isAI===true||/\bai\b/i.test(meta);
     if(zh&&(!name||/^zh/i.test(name)))name=/tw|hant|cht/i.test(meta)?'繁体中文':'中文';
     name=(refined&&!/精校/.test(name)?'精校 ':ai&&!/ai/i.test(name)?'AI ':'')+(name||'字幕 '+(tracks.length+1));
     tracks.push({url:cues?'':u,cues:cues,name:name,group:edition({version:x.version,source:x.source}),rank:(zh?10:0)+(refined?2:0)});
   });
   return tracks.sort(function(a,b){return b.rank-a.rank;});
 }
 function commentRows(html,data){
   var seen=Object.create(null),rows=[];
   function add(x,level){
     if(!x||typeof x!=='object'||level>3)return;
     var msg=x.content||x.text||x.body||x.message||x.comment;
     if(typeof msg!=='string'||!clean(msg))return;
     var author=x.user||x.author||x.profile||{};
     var name=clean(x.username||x.nickname||x.name||author.nickname||author.username||author.name||(typeof author==='string'?author:'')||'匿名用户');
     var date=clean(x.createdAt||x.date||x.time||'').replace(/T(\d\d:\d\d).*/,' $1');
     var key=name+'|'+clean(msg);
     if(seen[key])return;
     seen[key]=1;
     rows.push({title:(level?'↳ ':'')+name+(date?'  ·  '+date:''),content:clean(msg)});
     if(Array.isArray(x.replies))x.replies.forEach(function(r){add(r,level+1);});
   }
   records(html,'(?:comments|initialComments|commentList)').concat(data.comments||[]).forEach(function(x){add(x,0);});
   return rows;
 }
 function comments(d,s){
   var path=videoPath(s.id),data;
   try{data=pageData(path,'comments');}catch(e){errorRow(d,path);return;}
   head(d,'评论'+(data.rows.length?' · '+data.rows.length:''));
   if(!data.rows.length){
     if(data.empty)text(d,'暂无评论');
     else {text(d,data.opened?'已点击评论，未读到内容。匹配到的列表请求数为 '+(data.requests||0):'未读取到评论，页面未识别出评论入口。请重试或在原站完成验证。');errorRow(d,path);}
     return;
   }
   data.rows.forEach(function(r){
     d.push({title:r.title,url:empty,col_type:'text_1',extra:{lineVisible:false,textSize:13}});
     text(d,r.content);
   });
 }
 function linesFrom(html,path){
   var lines=[],seen=Object.create(null);
   var inputs=records(html,'videoSources');
   if(!inputs.length&&path.indexOf('/zh/embed/')===0){
     var field=/"(hlsUrl|playUrl|streamUrl|m3u8Url|videoUrl|hls|m3u8)"\s*:\s*("(?:\\.|[^"\\])*")/gi,hit,txt=pageText(html);
     while((hit=field.exec(txt))&&inputs.length<12){
       try{inputs.push({url:JSON.parse(hit[2]),type:hit[1]});}catch(ignore){}
     }
   }
   inputs.forEach(function(x){
     if(!x||!x.url)return;
     var url=resolve(String(x.url).split('#')[0],base+path),type=String(x.type||'');
     if(!url||seen[url]||/preview|trailer/i.test(type+' '+x.source)||/preview|sprite|trailer|thumb|\/ads?\/|\.(jpg|png|webp|avif)(?:\?|$)/i.test(url))return;
     if(!/\.(m3u8|mp4|txt)(?:\?|$)|\/deliveries\//i.test(url)&&!/^raw_|hls|m3u8|mp4|video|4k|\d{3,4}p?/i.test(type))return;
     seen[url]=1;
     lines.push({url:url,group:edition(x),label:clean([x.source,type,x.quality].join(' ')).slice(0,60),priority:Number(x.priority)||0});
   });
   return lines.sort(function(a,b){return b.priority-a.priority;});
 }
 function pageData(path,mode,kind,q){
   if(!valid(path)||typeof fetchCodeByWebView!=='function')throw Error('route');
   var html=String(fetchCodeByWebView(base+path,{timeout:mode==='play'?19000:15000,headers:{Referer:base+'/zh'},checkJs:$.toString(collect,mode,kind||'',q||'',1)})||'');
   var json=cap(html,/<div\b[^>]*id=["']ga-native-data["'][^>]*>([^<]+)<\/div>/i);
   var data=json?JSON.parse(decodeURIComponent(json)):{items:[],here:path};
   if(!json&&/Just a moment|Attention Required|年龄验证|checking your browser/i.test(html))throw Error('verification');
   if(data.verification)throw Error('verification');
   if(mode==='comments'){data.rows=commentRows(html,data);return data;}
   if(mode==='play'||mode==='detail'){
     data.tracks=tracksFrom(html,path,data.tracks);data.lines=linesFrom(html,path);
     if(data.lines.some(function(l){return l.group;}))data.lines.forEach(function(l){if(!l.group)l.group='其他线路';});
     data.groups=[];data.lines.forEach(function(line){if(line.group&&data.groups.indexOf(line.group)<0)data.groups.push(line.group);});
   }
   if(mode==='play'){
     data.sources=data.sources||[];
     return data;
   }
   if(!kind)enrich(data,html);
   if(mode==='detail'&&data.lines.length){data.links=data.links||[];return data;}
   if(!json&&(mode!=='list'||!data.items.length))throw Error('render');
   return data;
 }
 function safe(u){return /^https:\/\/[a-z0-9.-]+(?::\d+)?\/[^\s;#{}<>"'\\]*$/i.test(u||'')&&!/@js=|&&/i.test(u);}
 function resolve(u,parent){
   u=String(u||'').trim().replace(/&amp;/g,'&');
   if(!u)return '';
   if(/^\/\//.test(u))u='https:'+u;
   if(!/^[a-z]+:/i.test(u)){
     var origin=cap(parent,/^(https:\/\/[^/]+)/),parts=(u[0]==='/'?u:parent.slice(origin.length).split('?')[0].replace(/[^/]*$/,'')+u).split('/'),out=[];
     parts.forEach(function(p){if(p==='..')out.pop();else if(p!=='.')out.push(p);});
     u=origin+out.join('/');
   }
   return safe(u)?u:'';
 }
 function height(s){return /(?:^|\D)4k/i.test(s)?2160:Number(cap(s,/(?:^|\D)(4320|2160|1440|1080|720|540|480|360|240)(?:p|\D|$)/i))||0;}
 function variants(raw,url){
   var lines=String(raw).split(/\r?\n/).map(function(l){return l.trim();}),out=[];
   lines.forEach(function(line,i){
     if(!/^#EXT-X-STREAM-INF:/i.test(line))return;
     var j=i+1;
     while(j<lines.length&&(!lines[j]||/^#(?!EXT)/i.test(lines[j])))j++;
     if(!lines[j]||lines[j].charAt(0)==='#')return;
     var u=resolve(lines[j],url);
     if(!u)return;
     var h=Number(cap(line,/\bRESOLUTION\s*=\s*"?\d+\s*x\s*(\d+)/i));
     out.push({url:u,h:h||height(cap(line,/NAME="([^"]+)"/i))||height(u.split('?')[0]),rate:Number(cap(line,/(?:^|[:,])\s*BANDWIDTH=(\d+)/i))||0,tag:line});
   });return out;
 }
 function localMedia(key,ext,text){
   if(typeof writeFile!=='function'||typeof getPath!=='function'||!text||text.length>3000000)return '';
   try{
     var file='hiker://files/cache/getav_'+key+'.'+ext;
     writeFile(file,text);
     var path=String(getPath(file)||'');
     return path.indexOf('file://')===0?path:path.charAt(0)==='/'?'file://'+path:'';
   }catch(e){return '';}
 }
 function pinnedVariant(master,raw,v,index,off){
   var media=String(raw).split(/\r?\n/).filter(function(l){
     return /^#EXT-X-MEDIA:/i.test(l)&&(!off||!/TYPE=SUBTITLES/i.test(l));
   }),bad=false;
   if(!media.some(function(l){return /URI="/i.test(l);}))return v.url;
   var playlist=['#EXTM3U','#EXT-X-VERSION:6'];
   media.forEach(function(l){
     playlist.push(l.replace(/URI="([^"]+)"/g,function(_,u){
       var full=resolve(u,master);
       if(!full)bad=true;
       return 'URI="'+full+'"';
     }));
   });
   playlist.push(off?v.tag.replace(/,\s*SUBTITLES="[^"]*"/i,''):v.tag,v.url,'');
   if(bad)return '';
   return localMedia('quality_'+index,'m3u8',playlist.join('\n'));
 }
 function inspectSources(sources,ref,agent,off,diagnose){
   var choices=[],masters=[],report=[],seen=Object.create(null),started=Date.now(),serial=0;
   sources.forEach(function(x){
     var url=x.url;
     if(!safe(url)||seen[url]||(!x.structured&&!/\.(m3u8|mp4|txt)(?:\?|$)|\/deliveries\//i.test(url)))return;
     seen[url]=true;
     var label=String(x.label||''),h=height(label)||height(url.split('?')[0]),raw='',status='';
     var hls=/\.(m3u8|txt)(?:\?|$)/i.test(url)||(/\/deliveries\/|hls/i.test(url+' '+label)&&!/\.mp4/i.test(url));
     if(hls){
       if(Date.now()-started<10500){
         try{raw=String(fetch(url,{timeout:3500,headers:{Referer:ref,Origin:base,'User-Agent':agent||ua}})||'').trim();}catch(ignore){}
         status=!raw?'请求失败':/^#EXTM3U/.test(raw)?'媒体清单':'未返回清单';
       }else status='超时未检查';
       var list=/^#EXTM3U/.test(raw)?variants(raw,url):[];
       if(list.length){
         var levels=[],highest=0;
         list.forEach(function(v){
           highest=Math.max(highest,v.h);
           if(v.h&&levels.indexOf(v.h+'P')<0)levels.push(v.h+'P');
           var link=diagnose?v.url:pinnedVariant(url,raw,v,serial++,off);
           if(link)choices.push({url:link,h:v.h,rate:v.rate,group:x.group,label:v.h?v.h+'P':'分流',local:link!==v.url});
         });
         masters.push({url:url,h:highest,group:x.group,label:'自动'+(highest?' · 最高 '+highest+'P':'')});
         report.push('主清单 · '+(levels.join(' / ')||'未声明分辨率')+(/TYPE=SUBTITLES/i.test(raw)?' · 字幕轨':'')+(/TYPE=AUDIO/i.test(raw)?' · 独立音轨':''));
         return;
       }
     }
     report.push((status||'直连')+(h?' · 标注 '+h+'P':' · 无分辨率信息'));
     if(raw&&raw.indexOf('#EXTM3U')<0)return;
     choices.push({url:url,h:h,rate:0,label:label,group:x.group});
   });
   choices.sort(function(a,b){return b.h-a.h||b.rate-a.rate;});
   masters.sort(function(a,b){return b.h-a.h;});
   return {choices:choices,masters:masters,report:report};
 }
 function choose(pool,limit){
   var first=pool.choices[0],master=pool.masters[0];
   if(limit==='auto'&&master)return master;
   if(+limit){
     var below=pool.choices.filter(function(x){return x.h&&x.h<=+limit;});
     if(below.length)return below[0];
   }
   return master&&(!first||master.h>first.h)?master:first;
 }
 function best(sources,ref,limit,agent){
   var selected=choose(inspectSources(sources,ref,agent,false),limit);
   return selected?selected.url:'';
 }
 function sniff(id,x5){
   return (x5?'x5Rule://':'webRule://')+base+videoPath(id)+'@('+collect.toString()+')("sniff","","",1)';
 }
 function cueFile(cues){
   function stamp(t){
     var ms=Math.round(t*1000);
     function two(n){return ('0'+n).slice(-2);}
     return two(Math.floor(ms/3600000))+':'+two(Math.floor(ms/60000)%60)+':'+two(Math.floor(ms/1000)%60)+','+('00'+ms%1000).slice(-3);
   }
   var out=[],count=0;
   cues.forEach(function(c){
     if(!Array.isArray(c)||!isFinite(c[0])||!isFinite(c[1])||c[0]<0||c[1]<=c[0]||!c[2])return;
     out.push(++count,stamp(c[0])+' --> '+stamp(c[1]),String(c[2]).trim(),'');
   });
   return out.join('\n');
 }
 function subtitleFile(track,ref,agent){
   if(!track)return '';
   if(track.cues)return localMedia('subtitle','srt',cueFile(track.cues));
   var u=track.url;
   if(!safe(u))return '';
   if(typeof writeFile!=='function'||typeof getPath!=='function')return u;
   try{
     var body=String(fetch(u,{timeout:4200,headers:{Referer:ref,Origin:base,'User-Agent':agent}})||'').trim();
     if(!body||body.length>3000000||/^<(!DOCTYPE|html)|^#EXTM3U/i.test(body))return '';
     var ext=/^WEBVTT/.test(body)?'vtt':/^\[Script Info\]/i.test(body)?'ass':/\d\d:\d\d[.,]\d+\s*-->/.test(body)?'srt':'';
     if(!ext)return '';
     return localMedia('subtitle',ext,body)||u;
   }catch(ignore){return u;}
 }
 function nativeLines(lines,limit,agent,subtitle,pool,ref){
   var headers={Referer:ref,Origin:base,'User-Agent':agent.replace(/;/g,'；；')},urls=[],names=[],heads=[];
   function add(x){
     if(!x||(!x.local&&!safe(x.url))||urls.indexOf(x.url)>=0)return;
     var label=String(x.label||'').trim();
     if(x.h&&!height(label))label=x.h+'P '+label;
     urls.push(x.url);names.push((x.group?x.group+' · ':'')+(label.trim()||'线路 '+urls.length));heads.push(headers);
   }
   add(choose(pool,limit));
   pool.choices.forEach(add);
   pool.masters.forEach(add);
   lines.forEach(function(x){add({url:x.url,label:x.label,group:x.group});});
   return JSON.stringify({urls:urls.map(function(u){
     if(/\.txt(?:\?|$)/i.test(u))return u+'#isVideo=true#.m3u8';
     return /\.(mp4|m3u8)(?:\?|$)/i.test(u)?u:u+'#isVideo=true#';
   }),names:names,headers:heads,subtitle:subtitle||undefined});
 }
 function play(id,limit,group,subName,diagnose){
   var path=videoPath(id),ref=base+path;
   try{
     var data;
     try{data=pageData(path,'play');}catch(err){if(err.message==='verification')throw err;data={lines:[],sources:[]};}
     var tracks=data.tracks||[];
     if(!data.lines.length&&!data.sources.length){data=pageData('/zh/embed/'+id,'play');tracks=tracks.concat(data.tracks||[]);}
     tracks.sort(function(a,b){return b.rank-a.rank;});
     var singleGroup=data.groups&&data.groups.length===1;
     if(group){
       data.lines=data.lines.filter(function(line){return line.group===group;});
       if(!data.lines.length)return 'toast://该版本暂不可用，请刷新详情';
     }
     tracks=tracks.filter(function(t){return !t.group||t.group===(group||(data.lines[0]||{}).group);});
     var track=tracks.filter(function(t){return !subName||subName===t.name;})[0];
     if(subName&&subName!=='off'&&!track)return 'toast://该字幕暂不可用，请刷新详情或切换字幕';
     var subtitle='';
     var agent=String(data.agent||ua);
     if(agent.length>420||/[\r\n{}@#&]/.test(agent))agent=ua;
     var lines=data.lines.slice(),unmatched=0;
     lines.forEach(function(x){x.structured=true;});
     data.sources.forEach(function(x){
       var url=String(x.url||'');
       if(!safe(url)||lines.some(function(y){return y.url===url;})||/\/(?:audio|subtitles?|captions?|text|subs)(?:[-_.\/]|$)/i.test(url))return;
       var tag=edition({label:url.split('?')[0].replace(/[./]/g,' ')});
       if(group&&tag!==group&&(!singleGroup||tag)){unmatched++;return;}
       lines.push({url:url,label:x.label||'',group:group||tag});
     });
     var referer=data.lines.length?base+'/':ref;
     var pool=inspectSources(lines,referer,agent,subName==='off',diagnose);
     if(diagnose){
       head(diagnose,id.toUpperCase()+' · '+(group||'默认版本'));
       pool.report.forEach(function(r,i){text(diagnose,'线路 '+(i+1)+' · '+r);});
       if(!pool.report.length)text(diagnose,'未读取到线路');
       if(unmatched)text(diagnose,'另有 '+unmatched+' 条网页线路无法匹配当前版本，未混入播放列表。');
       text(diagnose,'独立字幕 · '+(tracks.map(function(t){return t.name;}).join(' / ')||'未发现'));
       text(diagnose,'清单显示的是服务器声明的档位，标注来自线路名称或链接。实际分辨率以解码信息为准。');
       return;
     }
     if(subName!=='off'&&track){
       subtitle=subtitleFile(track,ref,agent);
       if(!subtitle&&!subName)for(var i=0;i<tracks.length&&i<3;i++){
         var alt=tracks[i];
         if(alt!==track&&(!alt.group||alt.group===group)&&alt.rank>=10){subtitle=subtitleFile(alt,ref,agent);if(subtitle)break;}
       }
       if(!subtitle&&subName)return 'toast://字幕文件未能加载，请切换字幕或关闭';
     }
     if(lines.length&&(data.lines.length||subtitle||pool.masters.length||lines.length>1))return nativeLines(lines,limit,agent,subtitle,pool,referer);
     var selected=choose(pool,limit);
     if(selected)return selected.url+';{Referer@'+ref+'&&Origin@'+base+'&&User-Agent@'+agent.replace(/;/g,'；；')+'}#isVideo=true#';
   }catch(e){if(e.message==='verification')return 'toast://请点击原站验证，完成后再播放';}
   if(diagnose)return;
   if(group||subName&&subName!=='off')return 'toast://未取得所选版本或字幕，请刷新后重试';
   return sniff(id,false);
 }
 function badges(s){
   var a=[];
   if(/4K|2160P/i.test(s))a.push('4K');
   if(/无码|無碼/.test(s))a.push('无码');
   if(/AI\s*[去解][码碼]/i.test(s))a.push('AI去码');
   if(/字幕|中字/.test(s))a.push('字幕');
   return a;
 }
 function pic(x){
   var u=pictureUrl(resolve(x.img,base+'/zh'));
   if(!u)return '';
   var plain=u+'@Referer='+base+'/';
   var labels=badges(x.marks||'');
   if(!labels.length)return plain;
   try{
     var rule=$(u,{'Referer':base+'/'}).image(function(){
       var io=Packages.java.io,javaLang=Packages.java.lang,bytes=new io.ByteArrayOutputStream();
       try{
         var buf=javaLang.reflect.Array.newInstance(javaLang.Byte.TYPE,8192),n;
         while((n=Number(input.read(buf)))>0){
           if(bytes.size()+n>12582912)throw Error('图片过大');
           bytes.write(buf,0,n);
         }
       }finally{input.close();}
       var raw=bytes.toByteArray(),bitmap=null;
       try{
         var g=Packages.android.graphics,opt=new g.BitmapFactory.Options();
         opt.inJustDecodeBounds=true;g.BitmapFactory.decodeByteArray(raw,0,raw.length,opt);
         if(opt.outWidth<80||opt.outHeight<48)return new io.ByteArrayInputStream(raw);
         opt.inSampleSize=1;opt.inJustDecodeBounds=false;opt.inMutable=true;
         while(opt.outWidth/opt.inSampleSize>1200||opt.outHeight/opt.inSampleSize>1200)opt.inSampleSize*=2;
         bitmap=g.BitmapFactory.decodeByteArray(raw,0,raw.length,opt);
         var canvas=new g.Canvas(bitmap),paint=new g.Paint(1),unit=Math.min(bitmap.getWidth()/360,bitmap.getHeight()/185);
         var labels='GA_CHIPS'.split('|'),left=16*unit,row=25*unit,width=54*unit;
         var bottom=bitmap.getHeight()-16*unit,top=bottom-labels.length*row;
         paint.setFakeBoldText(true);paint.setTextSize(16*unit);
         labels.forEach(function(label){width=Math.max(width,paint.measureText(label)+14*unit);});
         paint.setColor(g.Color.parseColor('#D0101012'));
         canvas.drawRoundRect(new g.RectF(left,top,left+width,bottom),6*unit,6*unit,paint);
         paint.setStrokeWidth(unit);
         labels.forEach(function(label,i){
           var y=top+i*row;
           if(i){
             paint.setColor(g.Color.parseColor('#80FFFFFF'));
             canvas.drawLine(left+6*unit,y,left+width-6*unit,y,paint);
           }
           paint.setColor(g.Color.parseColor('#FFFFFF'));
           canvas.drawText(label,left+(width-paint.measureText(label))/2,y+18*unit,paint);
         });
         var out=new io.ByteArrayOutputStream();
         if(bitmap.compress(g.Bitmap.CompressFormat.JPEG,92,out))return new io.ByteArrayInputStream(out.toByteArray());
       }catch(ignore){}finally{if(bitmap)bitmap.recycle();}
       return new io.ByteArrayInputStream(raw);
     });
     var result=String(rule).replace('GA_CHIPS',labels.join('|'));
     return result.indexOf('@js=')===0?plain+result:result.indexOf(u)===0?result:plain;
   }catch(ignore){return plain;}
 }
 function array(s){try{var a=JSON.parse(s);return Array.isArray(a)?a:[];}catch(e){return [];}}
 function read(k){return array(getItem(ns+k,'[]')).filter(function(x){return x&&x.title&&/^[\w.-]+$/.test(x.id)&&!excluded(x.title);});}
 function remember(k,item){
   var a=read(k),rest=a.filter(function(x){return x.id!==item.id;});
   if(k==='history'||a.length===rest.length)rest.unshift(item);
   setItem(ns+k,JSON.stringify(k==='history'?rest.slice(0,120):rest));
 }
 function record(){return getItem(ns+'record','1')==='1';}
 function lazy(k,data){return $(empty+'#noLoading#').lazyRule(function(k,json){return $.require('ruleRepoCore').act(k,JSON.parse(json));},k,JSON.stringify(data||{}));}
 function link(state){
   state.slot=ns+'view.'+Date.now()+'_'+Math.floor(Math.random()*1e8);
   return $(empty+'?id='+state.slot+(state.kind==='detail'?'':'&p=fypage')).rule(function(json){$.require('ruleRepoCore').open(JSON.parse(json));},JSON.stringify(state));
 }
 function change(slot,s){return lazy('switch',{slot:slot,state:s});}
 function act(k,x){
   if(k==='accept')setItem(ns+'adult','1');
   else if(getItem(ns+'adult','')!=='1')return empty;
   else if(k==='play')return play(x.id,x.limit,x.group,x.subName);
   else if(k==='sniff')return sniff(x.id,x.x5);
   else if(k==='site'){
     base=base==='https://getav.net'?'https://getav.co':'https://getav.net';
     setItem(ns+'site',base.split('.').pop());clearMyVar(ns+'home.next');
   }
   else if(k==='cover')setItem(ns+'cover',({jpg:'thumb',thumb:'avif',avif:'jpg'})[getItem(ns+'cover','jpg')]||'jpg');
   else if(k==='quality')setItem(ns+'quality',x.value);
   else if(k==='switch'){
     if(!/^getav\.(?:home|view\.\d+_\d+)$/.test(x.slot))return empty;
     putMyVar(x.slot,JSON.stringify(x.state));clearMyVar(x.slot+'.next');
   }else if(k==='favorite')remember('favorites',x);
   else if(k==='record'||k==='layout')setItem(ns+k,getItem(ns+k,'1')==='1'?'0':'1');
   else if(k==='reset'){setItem(ns+'adult','0');clearMyVar(ns+'home');}
   else if(k==='clear'){
     if(!/^(history|queries)$/.test(x.key))return empty;
     var key=ns+'clear.'+x.key;
     if(Number(getMyVar(key,'0'))<Date.now()){
       putMyVar(key,String(Date.now()+5000));return 'toast://5 秒内再点一次确认清空';
     }
     clearMyVar(key);setItem(ns+x.key,'[]');
   }
   refreshPage(k==='switch'||k==='retry'||k==='accept');return empty;
 }
 function head(d,title){
   d.push({title:'‘‘’’<font color="'+color+'">▍</font><b>'+clean(title)+'</b>',url:empty,col_type:'text_1',extra:{lineVisible:false}});
 }
 function btn(d,title,url,on,col){
   title=clean(title);
   d.push({title:on&&!col?'● '+title:on?'‘‘’’<b><font color="'+color+'">'+title+'</font></b>':title,url:url,col_type:col||'scroll_button',extra:{lineVisible:false,backgroundColor:on?'#EEE8FC':'#F5F5F7'}});
 }
 function text(d,s){d.push({title:s,url:empty,col_type:'long_text',extra:{lineVisible:false,textSize:16}});}
 function br(d){d.push({col_type:'blank_block'});}
 function feed(title,path){return {kind:'feed',title:title,path:path};}
 function query(input,slot){
   var q=clean(input).slice(0,80).replace(/[\uD800-\uDBFF]$/,'');
   if(!q||/^\.{1,2}$/.test(q)||excluded(q))return 'toast://请更换搜索词';
   var state={kind:'search',q:q,title:'搜索 · '+q};
   return slot?act('switch',{slot:slot,state:state}):link(state);
 }
 function searchBox(d,s){
   d.push({title:'搜索',desc:'搜索番号、演员或题材',col_type:'input',extra:{defaultValue:s.q||'',titleVisible:true},
     url:$.toString(function(slot){return $.require('ruleRepoCore').query(input,slot);},s.kind==='search'?s.slot:'')});
 }
 var tabs=[['热门','/zh/hot'],['最新','/zh/latest?page=1&sort=uploadDate'],['4K','/zh/4k'],['字幕','/zh/subtitle?page=1&type=refined'],['无码','/zh/uncensored'],['有码','/zh/censored'],['AI 去码','/zh/censored?page=1&sort=latest&source=uc']];
 var dirs=[['演员','stars'],['题材','genres'],['片商','studios'],['系列','series'],['番号','codes'],['导演','directors']];
 function videoPath(id){if(!/^[a-z0-9_-]+(?:\.[a-z0-9_-]+)*$/i.test(id))throw Error('id');return '/zh/videos/'+id;}
 function card(d,x){
   if(!x.id||excluded(x.title))return;
   var u=pic(x),marks=badges(x.marks||''),code=x.id.toUpperCase();
   var title=clean(x.title||code);
   if(title.toUpperCase().indexOf(code)!==0)title=code+'  '+title;
   var cols=getItem(ns+'layout','1')==='1';
   if(!u)title='暂无封面 · '+title;
   var caption=[x.duration].filter(Boolean);
   if(!cols||!u||u.indexOf('@js=')<0)caption=marks.concat(caption);
   d.push({title:title,desc:caption.join('  ·  '),img:u,pic_url:u,col_type:cols?'movie_2':'movie_1_left_pic',url:link({kind:'detail',title:code,item:x}),extra:{lineVisible:false,pageTitle:code}});
 }
 function directory(kind,title){return {kind:'feed',path:'/zh/'+kind,dir:kind,title:title};}
 function homeNav(d,s){
   searchBox(d,s);
   [['演员','mine',directory('stars','演员')],['题材','grid',directory('genres','题材')],['片商','trophy',directory('studios','片商')],['系列','video',directory('series','系列')],['我的','rank',{kind:'mine',title:'我的',tab:'favorites'}]].forEach(function(a){
     var u=icon(a[1]);d.push({title:a[0],pic_url:u,img:u,col_type:u?'icon_5':'scroll_button',url:link(a[2])});
   });
   tabs.forEach(function(t){btn(d,t[0],change(s.slot,{kind:'home',title:'GetAV',label:t[0],path:t[1]}),s.path===t[1]);});br(d);
 }
 function errorRow(d,path){
   btn(d,'重新加载',lazy('retry'),true,'text_2');
   btn(d,'原站验证','web://'+base+(valid(path)?path:'/zh'),false,'text_2');
   text(d,'暂未读取到内容。若原站要求验证，请完成后返回重试。');
 }
 function entity(d,x,slot){
   if(!valid(x.path)||!x.title||excluded(x.title))return;
   var state=feed(clean(x.title),x.path),url=slot?change(slot,state):link(state);
   if(x.kind==='stars'&&x.img){
     var u=pic(x);d.push({title:state.title,img:u,pic_url:u,url:url,col_type:u?'movie_3':'text_3',extra:{pageTitle:state.title}});
   }else btn(d,state.title,url,false,'flex_button');
 }
 function listing(d,s,pg){
   var key=s.slot+'.next',path=s.path||'/zh',q=s.q||'';
   if(pg>1){
     var next=JSON.parse(getMyVar(key,'{}'));
     if(next.pg!==pg||!next.path)return;
     path=next.path;q='';
   }else{
     clearMyVar(key);
     if(s.kind==='home')homeNav(d,s);
     if(s.dir){
       dirs.forEach(function(z){btn(d,z[0],change(s.slot,directory(z[1],z[0])),s.dir===z[1]);});br(d);
     }
     if(s.kind==='search'){
       searchBox(d,s);
       if(!q||excluded(q)){head(d,'请更换搜索词');return;}
       if(record()){
         var recent=array(getItem(ns+'queries','[]')).filter(function(v){return v!==q;});
         setItem(ns+'queries',JSON.stringify([q].concat(recent).slice(0,20)));
       }
       if(/^[a-z]{2,12}-\d{2,8}$/i.test(q))btn(d,'直接查看 · '+q.toUpperCase(),link({kind:'detail',title:q,item:{id:q.toLowerCase(),title:q}}),true,'text_center_1');
     }
   }
   var data=pageData(path,'list',s.dir,q),items=data.items;
   if(pg===1)head(d,s.label||s.title);
   if(!items.length){text(d,'没有匹配的结果');return;}
   var stamp=items.map(function(x){return x.id||x.path;}).join(',');
   if(pg>1&&next.stamp===stamp)return;
   var turn=data.next;
   if(!turn&&!s.dir&&items.length>=20&&(!q||/search/.test(data.here))){
     var here=data.here||path;
     turn=/[?&]page=\d+/.test(here)?here.replace(/([?&]page=)\d+/,'$1'+(pg+1)):here+(here.indexOf('?')<0?'?':'&')+'page='+(pg+1);
   }
   if(turn&&valid(turn)&&turn!==path)putMyVar(key,JSON.stringify({pg:pg+1,path:turn,stamp:stamp}));
   else clearMyVar(key);
   items.forEach(function(x){if(s.dir)entity(d,x);else card(d,x);});
 }
 function detail(d,s){
   var x=s.item,path=videoPath(x.id),info;
   try{info=pageData(path,'detail');}catch(ignore){}
   if(info&&excluded(info.title)){head(d,'该条目已过滤');return;}
   var item={id:x.id,title:info&&info.title||x.title,img:x.img||info&&info.img||'',marks:badges([x.marks,info&&info.marks].join(' ')).join(' '),duration:x.duration||''};
   var u=pic(item),code=item.id.toUpperCase(),meta=[code,item.marks,item.duration,info&&info.date,info&&info.views].filter(Boolean);
   d.push({title:clean(item.title),desc:meta.join(' · '),img:u,pic_url:u,col_type:u?'movie_1_left_pic':'text_1',url:'copy://'+code,extra:{lineVisible:false}});
   if(record()&&info)remember('history',item);
   var saved=read('favorites').some(function(y){return y.id===item.id;});
   var pref=getItem(ns+'quality','best');
   var groups=info&&info.groups||[],group=groups.indexOf(s.group)>=0?s.group:groups[0]||'';
   var tracks=(info&&info.tracks||[]).filter(function(t){return !t.group||t.group===group;});
   var subName=s.subName==='off'||tracks.some(function(t){return t.name===s.subName;})?s.subName:'';
   function pick(g,sub){
     return change(s.slot,{kind:'detail',item:item,title:code,group:g,subName:sub});
   }
   if(groups.length){
     head(d,'播放版本');
     groups.forEach(function(g){btn(d,g,pick(g,subName==='off'?'off':''),g===group);});br(d);
   }
   if(tracks.length){
     head(d,'字幕');
     btn(d,'关闭',pick(group,'off'),subName==='off');
     tracks.forEach(function(t,i){btn(d,t.name,pick(group,t.name),subName?t.name===subName:i===0);});br(d);
   }else if(/字幕/.test(item.marks))text(d,'原站标注有字幕，暂未找到独立字幕文件。');
   btn(d,'▶  播放 · '+(pref==='best'?'最高画质':pref==='auto'?'自动':pref+'P'),lazy('play',{id:item.id,limit:pref,group:group,subName:subName}),true,'text_center_1');
   btn(d,'备用播放 · 系统',lazy('sniff',{id:item.id}),false,'text_2');
   btn(d,'备用播放 · X5',lazy('sniff',{id:item.id,x5:true}),false,'text_2');
   btn(d,saved?'已收藏':'＋ 收藏',lazy('favorite',item),saved,'text_3');
   btn(d,'复制番号','copy://'+code,false,'text_3');
   btn(d,'原站播放','web://'+base+path,false,'text_3');
   btn(d,'画质与字幕检测',link({kind:'inspect',id:item.id,title:'画质与字幕检测',group:group}),false,'text_center_1');
   btn(d,'查看评论',link({kind:'comments',id:item.id,title:code+' · 评论'}),false,'text_center_1');
   quality(d);
   if(!info){errorRow(d,path);return;}
   dirs.concat([['发行商','publishers']]).forEach(function(z){
     var group=info.links.filter(function(y){return y.kind===z[1];});
     if(group.length){head(d,z[0]);group.forEach(function(y){entity(d,y);});br(d);}
   });
   var related=info.items.filter(function(y){return y.id!==x.id;});
   if(related.length){head(d,'相关推荐');related.forEach(function(y){card(d,y);});}
 }
 function quality(d){
   [['最高画质','best'],['1080P','1080'],['720P','720'],['自动','auto']].forEach(function(z){
     btn(d,z[0],lazy('quality',{value:z[1]}),getItem(ns+'quality','best')===z[1]);
   });br(d);
 }
 function mine(d,s,pg){
   var tab=s.tab||'favorites',fav=read('favorites'),history=read('history');
   if(pg===1){
     [['收藏 '+fav.length,'favorites'],['历史 '+history.length,'history'],['设置','settings']].forEach(function(a){
       btn(d,a[0],change(s.slot,{kind:'mine',title:'我的',tab:a[1]}),tab===a[1],'text_3');
     });
     if(tab==='settings'){
       head(d,'默认画质');quality(d);head(d,'显示和隐私');
       btn(d,'站点 · '+base.slice(8),lazy('site'),false,'text_1');
       btn(d,'封面格式 · '+({jpg:'JPG 大图',thumb:'站点缩略图',avif:'AVIF 原图'})[getItem(ns+'cover','jpg')],lazy('cover'),false,'text_1');
       btn(d,'列表样式 · '+(getItem(ns+'layout','1')==='1'?'双列封面':'左图列表'),lazy('layout'),false,'text_1');
       btn(d,'记录浏览与搜索 · '+(record()?'开启':'暂停'),lazy('record'),false,'text_1');
       btn(d,'清空浏览历史',lazy('clear',{key:'history'}),false,'text_2');
       btn(d,'清空搜索记录',lazy('clear',{key:'queries'}),false,'text_2');
       btn(d,'重置年龄确认',lazy('reset'),false,'text_1');
       head(d,'GetAV · 1.0.0-test.5');return;
     }
     if(tab==='history'){
       var queries=array(getItem(ns+'queries','[]'));
       if(queries.length){
         head(d,'最近搜索');
         queries.forEach(function(q){btn(d,q,link({kind:'search',q:q,title:'搜索 · '+q}),false,'flex_button');});br(d);
       }
     }
   }
   if(tab==='settings')return;
   var a=tab==='favorites'?fav:history;
   if(!a.length&&pg===1)head(d,tab==='favorites'?'暂无收藏':'暂无浏览记录');
   a.slice((pg-1)*30,pg*30).forEach(function(x){card(d,x);});
 }
 function open(initial){
   var pg=Math.max(1,parseInt(typeof MY_PAGE==='undefined'?1:MY_PAGE,10)||1),s=initial,d=[],slot=s.slot;
   if(getItem(ns+'adult','')!=='1'){
     if(pg===1){
       head(d,'GetAV · 年龄确认');
       text(d,'仅限年满 21 周岁者访问。确认结果保存在本机，可在「我的 → 设置」中重置。');
       btn(d,'我已满 21 周岁，进入',lazy('accept'),true,'text_center_1');
     }
     setResult(d);return;
   }
   try{
     var state=getMyVar(slot,'');
     if(!state&&pg===1&&slot!==ns+'home'){
       putMyVar(slot,'{}');
       if(typeof addListener==='function')addListener('onClose',$.toString(function(k){
         clearMyVar(k);clearMyVar(k+'.next');
       },slot));
     }
     var saved=JSON.parse(state||'{}');
     if(saved.kind){s=saved;s.slot=slot;}
     if(pg===1)setPageTitle(clean(s.title));
     if(s.kind==='mine')mine(d,s,pg);
     else if(s.kind==='inspect'){if(pg===1){play(s.id,'best',s.group,'',d);if(!d.length)errorRow(d,videoPath(s.id));}}
     else if(s.kind==='comments'){if(pg===1)comments(d,s);}
     else if(s.kind==='detail'){if(pg===1)detail(d,s);}
     else listing(d,s,pg);
   }catch(e){
     errorRow(d,s.path||'/zh');
   }
   setResult(d);
 }
 function home(){open({kind:'home',slot:ns+'home',title:'GetAV',path:tabs[0][1],label:'今日热门'});}
 function search(){
   var q=clean(decode(String((typeof MY_KEYWORD==='undefined'?'':MY_KEYWORD)||getParam('kw')||'')));
   if(!q){setResult([]);return;}
   var id=q.split('').reduce(function(n,c){return (n*31+c.charCodeAt(0))>>>0;},0);
   open({kind:'search',q:q,title:'搜索 · '+q,slot:ns+'view.0_'+id});
 }
 return {home:home,open:open,search:search,act:act,query:query,collect:collect,best:best,variants:variants,badges:badges,pic:pic};
})()
