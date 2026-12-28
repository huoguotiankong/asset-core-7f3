/* 夜社 · 1.0.0-test.2 · 海阔视界 ES5 */
(function(){
  var BUILD=10002,ns='yeshe.',empty='hiker://empty',fallback='https://xn---a835tvn2k4y-jt2zv13wkwj5r1f.bazhakecoffee.com:7983';
  var base=fallback;
  function origin(raw){
    var v=String(raw||'').trim();
    if(!/^https?:\/\//i.test(v))v='https://'+v;
    var m=/^(https?):\/\/([^\/:?#\s@]+)(?::(\d{1,5}))?(?:[/?#].*)?$/i.exec(v);
    if(!m||m[3]&&(+m[3]<1||+m[3]>65535))return '';
    var host=m[2].toLowerCase();
    if(/[^\x00-\x7f]/.test(host)){
      try{host=String(Packages.java.net.IDN.toASCII(host)).toLowerCase();}catch(e){return '';}
    }
    if(host.length>253||!/^([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+([a-z]{2,63}|xn--[a-z0-9-]+)$/.test(host))return '';
    return m[1].toLowerCase()+'://'+host+(m[3]?':'+Number(m[3]):'');
  }
  function current(){return origin(getItem(ns+'domain',''))||fallback;}
  function setDomain(raw){
    var v=origin(raw);
    if(!v)return 'toast://请输入有效域名或网址，端口范围为 1–65535';
    setItem(ns+'domain',v===fallback?'':v);
    base=v;putMyVar(ns+'editor','0');refreshPage(true);
    return 'toast://'+(v===fallback?'已恢复默认网址':'已切换到 '+v);
  }
  function address(d){
    var edit=getMyVar(ns+'editor','0')==='1';
    chip(d,edit?'收起设置':'更换网址',lazy('editor'),edit);
    chip(d,'打开原站',base+'/');
    br(d);
    if(edit){
      row(d,'粘贴夜社新网址，自动保留协议、域名和端口',empty,'long_text');
      d.push({title:'保存',desc:'输入夜社网址',col_type:'input',extra:{defaultValue:base,titleVisible:true},
        url:$.toString(function(){return $.require('ruleRepoCore').setDomain(typeof input==='undefined'?'':input);})});
      row(d,'恢复默认网址',lazy('reset'),'text_center_1');
    }
    return edit;
  }
  var icons={"logo":"iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAylpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDkuMS1jMDAxIDc5LjE0NjI4OTk3NzcsIDIwMjMvMDYvMjUtMjM6NTc6MTQgICAgICAgICI+IDxyZGY6UkRGIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyI+IDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PSIiIHhtbG5zOnhtcD0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wLyIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0UmVmPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VSZWYjIiB4bXA6Q3JlYXRvclRvb2w9IkFkb2JlIFBob3Rvc2hvcCAyNS4wIChNYWNpbnRvc2gpIiB4bXBNTTpJbnN0YW5jZUlEPSJ4bXAuaWlkOjczNzFGQUZEQjI2NzExRUY4RjYwQkZFNUY1MjJEQTBGIiB4bXBNTTpEb2N1bWVudElEPSJ4bXAuZGlkOjczNzFGQUZFQjI2NzExRUY4RjYwQkZFNUY1MjJEQTBGIj4gPHhtcE1NOkRlcml2ZWRGcm9tIHN0UmVmOmluc3RhbmNlSUQ9InhtcC5paWQ6NzM3MUZBRkJCMjY3MTFFRjhGNjBCRkU1RjUyMkRBMEYiIHN0UmVmOmRvY3VtZW50SUQ9InhtcC5kaWQ6NzM3MUZBRkNCMjY3MTFFRjhGNjBCRkU1RjUyMkRBMEYiLz4gPC9yZGY6RGVzY3JpcHRpb24+IDwvcmRmOlJERj4gPC94OnhtcG1ldGE+IDw/eHBhY2tldCBlbmQ9InIiPz7gmeBnAAAce0lEQVR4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","shelf":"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","clock":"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","grid":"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","rank":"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","layout":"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"},_iconCache={};
  var groups={'2':'视频','1':'动漫','3':'有声','4':'漫画','5':'写真','6':'小说','37':'影视','13':'AI短剧'};
  function b64Decode(str){
    var cleanStr=String(str||'').replace(/\s+/g,'');
    try{
      if(typeof Packages!=='undefined'&&Packages.android&&Packages.android.util&&Packages.android.util.Base64){
        return Packages.android.util.Base64.decode(cleanStr,0);
      }
    }catch(e1){}
    return Packages.java.util.Base64.getDecoder().decode(cleanStr);
  }

  function icon(k){
    if(!icons||!icons[k])return '';
    if(_iconCache[k])return _iconCache[k];
    try{
      if(typeof getPath!=='function')return '';
      var path=String(getPath('hiker://files/tiankong/夜社/icons/'+k+'-'+BUILD+'.png')).replace(/^file:\/\//,'');
      if(path.charAt(0)!=='/')return '';
      var file=new Packages.java.io.File(path),bytes=b64Decode(icons[k]);
      if(!file.exists()||Number(file.length())!==bytes.length){
        var parent=file.getParentFile();
        if(parent&&parent.mkdirs)parent.mkdirs();
        var stream=new Packages.java.io.FileOutputStream(file);
        try{stream.write(bytes);}finally{stream.close();}
      }
      var uri='file://'+path;
      _iconCache[k]=uri;
      return uri;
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
  function getParamSafe(key,def){
    var v='';
    try{if(typeof getParam==='function')v=getParam(key)||'';}catch(e){}
    if(!v){try{if(typeof MY_PARAMS!=='undefined'&&MY_PARAMS&&MY_PARAMS[key]!=null)v=MY_PARAMS[key];}catch(e2){}}
    if(!v){try{if(typeof MY_URL!=='undefined'&&MY_URL){var re=new RegExp('[?&]'+key+'=([^&#]*)');var m=re.exec(String(MY_URL));if(m)v=m[1];}}catch(e3){}}
    v=String(v||'');
    return v||def||'';
  }
  function lazy(k,data){

    var target=(k==='play'||k==='images')?empty:(empty+'#noLoading#');
    return $(target).lazyRule(function(k,json){return $.require('ruleRepoCore').act(k,JSON.parse(json));},k,JSON.stringify(data||{}));
  }
  function link(state){
    state.slot=ns+'view.'+Date.now()+'_'+Math.floor(Math.random()*1e8);
    return $(empty+'?id='+state.slot+(state.kind!=='list'?'':'&p=fypage')).rule(function(json){$.require('ruleRepoCore').open(JSON.parse(json));},JSON.stringify(state));
  }
  function searchBox(d,s){
    d.push({title:'搜索',desc:'搜索片名、演员或关键词',col_type:'input',extra:{defaultValue:s.q||'',titleVisible:true},
      url:$.toString(function(){
        var kw=String(typeof input==='undefined'?'':input).replace(/^\s+|\s+$/g,'');
        if(!kw)return 'toast://请输入搜索关键词';
        return 'hiker://page/search?kw='+encodeURIComponent(kw)+'&p=fypage&rule=&simple=true';
      })});
  }
  function valid(p){
    return /^\/(?:(?:n?filter\/\d+|vod\/search)(?:\/[\w%+!()',~-]+)*|play\/\d+\/\d+\/\d+|(?:detail|novel)\/\d+|nchpter\/\d+\/\d+)\.html$/.test(p)||p==='/'||/^\/vod\/search\.html\?wd=[\w%+.~!()*'-]+$/.test(p);
  }
  function media(u){
    return /^https:\/\/[a-z0-9.-]+\.[a-z]{2,}(?::\d+)?\/[^\s;{}#"'<>\\]+$/i.test(u)?u:'';
  }
  function unpack(raw){
    var data=cap(raw,/atob\("([A-Za-z0-9+/=]+)"\)/);
    if(!data||data.slice(0,4)!=='H4sI')return raw;
    var j=Packages.java,stream=new j.util.zip.GZIPInputStream(new j.io.ByteArrayInputStream(b64Decode(data)));
    var out=new j.io.ByteArrayOutputStream(),buf=j.lang.reflect.Array.newInstance(j.lang.Byte.TYPE,16384),n;
    try{
      while((n=stream.read(buf))>0){
        if(out.size()+n>12582912)throw Error('页面过大');
        out.write(buf,0,n);
      }
      return String(out.toString('UTF-8'));
    }finally{stream.close();}
  }
  function page(p){
    if(!valid(p))throw Error('页面路径无效');
    var h=unpack(String(fetch(base+p,{timeout:15000,headers:{'User-Agent':'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/126.0 Mobile Safari/537.36',Referer:base+'/'}})));
    if(h.indexOf('module-')<0&&h.indexOf('class="content"')<0)throw Error('暂时无法读取夜社');
    return h;
  }
  function cards(h,limit){
    var a=[],seen={},m,re=/<a href="(\/(?:play|detail|novel)\/[\d/]+\.html)"\s*title="([^"]*)"\s*class="module-poster-item[^"]*">([\s\S]*?)<\/a>/g;
    while((m=re.exec(h))&&a.length<(limit||100)){
      if(seen[m[1]]||!valid(m[1]))continue;
      seen[m[1]]=1;
      var t=clean(cap(m[3],/class="type">([^<]+)/)).replace(/^#+/,'');
      var len=clean(cap(m[3],/class="time">([^<]+)/)),date=clean(cap(m[3],/time-line"><\/i>([^<]+)/));
      a.push({path:m[1],title:clean(m[2]),img:media(cap(m[3],/<img[^>]*src="([^"]+)"/)),desc:[t,len||date].filter(Boolean).join(' · ')});
    }
    return a;
  }
  function player(h){
    var raw=cap(h,/player_aaaa\s*=\s*(\{[\s\S]*?\})\s*;?<\/script>/);
    return raw?JSON.parse(raw):{};
  }
  function episodes(h,x){
    var list=[],m,re=/<a href="(\/(?:play|nchpter)\/(\d+)\/[\d/]+\.html)"\s*class="link">([^<]+)/g;
    while((m=re.exec(h)))if(m[2]===x.path.split('/')[2].split('.')[0]&&valid(m[1]))list.push({path:m[1],label:clean(m[3])});
    if(!list.length&&/^\/play\//.test(x.path))list.push({path:x.path,label:'开始'});
    return list;
  }
  function saved(k){
    try{var a=JSON.parse(getItem(ns+k,'[]'));if(Array.isArray(a))return a.filter(function(x){return x&&valid(x.path);});}catch(e){}
    return [];
  }
  function remember(k,x,remove){
    var a=saved(k).filter(function(v){return v.path!==x.path;});
    if(!remove)a.unshift(x);
    setItem(ns+k,JSON.stringify(a.slice(0,k==='history'?100:500)));
  }
  function record(x,ep){
    if(getItem(ns+'private','0')!=='1')remember('history',{path:x.path,title:x.title,img:x.img,desc:x.desc,last:ep.path,label:ep.label});
  }
  function act(k,x){
    base=current();
    if(k==='reset')return setDomain(fallback);
    if(k==='editor')putMyVar(ns+'editor',getMyVar(ns+'editor','0')==='1'?'0':'1');
    if(k==='images'){
      try{
        var h=page(x.ep.path),imgs=[],re=/<img\b[^>]*\bid="\d+P"[^>]*>/gi,m;
        while((m=re.exec(h))){
          var img=media(entities(cap(m[0],/\bsrc="([^"]+)"/i)));
          if(img&&img.indexOf('&&')<0)imgs.push(img);
        }
        if(!imgs.length)return 'toast://暂未找到图片，请重试或打开原网页';
        record(x.item,x.ep);
        return 'pics://'+imgs.join('&&');
      }catch(err){return 'toast://图集加载失败，请重试';}
    }
    if(k==='play'){
      try{
        var p=player(page(x.ep.path)),u=media(p.url||'');
        if(!u||Number(p.encrypt)||Number(p.points)||!/\.(m3u8|mp4|mp3|m4a)(\?|$)/i.test(u))return 'toast://未找到可直接播放的地址，请打开原页';
        record(x.item,x.ep);
        var audio=x.audio||p.from==='yeshemusic'||/\.(mp3|m4a)(\?|$)/i.test(u);
        return u+(audio?'#isMusic=true#':'#isVideo=true#')+';{Referer@'+base+'/}';
      }catch(e){return 'toast://播放地址读取失败，请重试';}
    }
    if(k==='switch')putMyVar(x.slot,JSON.stringify(x));
    if(k==='fav')remember('fav',x.item,x.on);
    if(k==='clear'){setItem(ns+'history','[]');clearMyVar(x.slot);}
    if(k==='layout'||k==='private'||k==='large')setItem(ns+k,getItem(ns+k,'0')==='1'?'0':'1');
    refreshPage(false);
    return empty;
  }
  function row(d,t,url,col,img,desc,on){
    d.push({title:t,url:url||empty,col_type:col||'text_1',pic_url:img||'',img:img||'',desc:desc||'',
      extra:on?{lineVisible:false,backgroundColor:'#26EC3857',textColor:'#E73756'}:col==='scroll_button'?{lineVisible:false,backgroundColor:'#128792A6'}:{lineVisible:false}});
  }
  function chip(d,t,url,on){row(d,(on?'● ':'')+t.replace(/^#+/,''),url,'scroll_button','','',on);}
  function br(d){d.push({col_type:'blank_block'});}
  function show(d,a){
    var wide=getItem(ns+'layout','0')==='1';
    a.forEach(function(x){
      row(d,x.title,link({kind:'detail',title:x.title,item:x}),x.img?(wide?'movie_1_left_pic':'movie_2'):'text_1',x.img,x.label?'上次 · '+x.label:x.desc);
    });
  }
  function feed(id,path){return {kind:'list',title:groups[id],id:id,path:path||'/'+(id==='6'?'n':'')+'filter/'+id+'.html'};}
  function menu(d,s){
    var logo=icon('logo');
    row(d,'夜社  ·  NIGHT',base+'/',logo?'icon_1_left_pic':'text_1',logo,'今日放映   /   图文书架   ·   18+');
    searchBox(d,s);
    [['分类','grid',link(feed('2'))],['热榜','rank',link(feed('2','/filter/2/by/hits.html'))],
     ['收藏','shelf',link({kind:'fav',title:'我的收藏'})],['历史','clock',link({kind:'history',title:'浏览历史'})],
     [getItem(ns+'layout','0')==='1'?'双列':'列表','layout',lazy('layout')]].forEach(function(a){
      var u=icon(a[1]);row(d,a[0],a[2],u?'icon_5':'scroll_button',u);
    });
    br(d);
  }
  function channels(d,s){
    ['2','1','3','4','5','6','37','13'].forEach(function(id){
      var v=feed(id);v.slot=s.slot;
      chip(d,groups[id],s.kind==='home'?link(v):lazy('switch',v),s.id===id);
    });
    chip(d,'直播 · 原站',base+'/live/filter.html');
    br(d);
  }
  function filters(d,h,s){
    var re=/<div class="module-item-box">([\s\S]*?)<\/div>/g,m;
    while((m=re.exec(h))){
      var r=/<a ([^>]*href="(\/n?filter\/[^"]+)"[^>]*)>([^<]+)<\/a>/g,b,count=0;
      while((b=r.exec(m[1]))){
        if(!valid(b[2]))continue;
        var v=feed(s.id,b[2]);v.slot=s.slot;
        chip(d,clean(b[3]),lazy('switch',v),b[1].indexOf('active')>=0||s.path===v.path);
        count++;
      }
      if(count)br(d);
    }
  }
  function front(d,h){
    var blocks=h.split(/class="module-items module-poster-items-base module-/),ids={video:'2',hvideo:'1',cartoon:'4',album:'5',yingshi:'37',novel:'6'},total=0;
    blocks.slice(1).forEach(function(block){
      var name=block.split('"')[0],a=cards(block,4),id=name==='asmr'?(block.indexOf('>AI短剧</div>')>=0?'13':'3'):ids[name];
      if(!id||!a.length)return;
      row(d,'▍'+groups[id]+'   ·   最新更新    ›',link(feed(id)));
      show(d,a);total+=a.length;
    });
    if(!total)throw Error('首页内容未加载');
  }
  function detail(d,s){
    var x=s.item,h=page(x.path),p=player(h),info=p.vod_data||{},eps=episodes(h,x);
    var fav=saved('fav').some(function(y){return y.path===x.path;});
    var last=saved('history').filter(function(y){return y.path===x.path;})[0];
    var reading=/^\/(novel|detail)\//.test(x.path)||p.from==='yesheimage';
    row(d,x.title,base+x.path,'movie_1_left_pic',x.img,[eps.length>1?x.desc.split(' · ')[0]+' · '+eps.length+(reading?'章':'集'):x.desc,clean(info.vod_director),clean(info.vod_actor).slice(0,60)].filter(Boolean).join('\n'));
    chip(d,fav?'已收藏':'＋ 收藏',lazy('fav',{item:x,on:fav}),fav);
    chip(d,'复制链接','copy://'+base+x.path);
    chip(d,'原网页',base+x.path);
    br(d);
    var tags=/<a href="(\/filter\/(\d+)\/class\/[^"]+)">([^<]+)<\/a>/g,b;
    while((b=tags.exec(h))){
      if(valid(b[1]))chip(d,clean(b[3]),link({kind:'list',id:'2',title:clean(b[3]).replace(/^#+/,''),path:b[1]}));
    }
    br(d);
    function target(i){
      if(!reading)return lazy('play',{item:x,ep:eps[i],audio:p.from==='yeshemusic'});
      if(eps[i].path.indexOf('/nchpter/')!==0)return lazy('images',{item:x,ep:eps[i]});
      return link({kind:'read',title:x.title,item:x,ep:eps[i],prev:eps[i-1],next:eps[i+1]});
    }
    var i=0;
    eps.forEach(function(e,j){if(last&&last.last===e.path)i=j;});
    if(eps.length){
      row(d,(reading?'▤  ':'▶  ')+(last?'继续 · '+eps[i].label:reading?'开始阅读':p.from==='yeshemusic'?'立即收听':'立即播放'),target(i),'text_center_1','','',true);
      if(eps.length>1){
        row(d,(reading?'▍章节':'▍选集')+'  ·  '+eps.length);
        eps.forEach(function(e,j){chipGrid(d,e.label,target(j),j===i);});
      }
    }else row(d,'请在原页查看此内容  ›',base+x.path);
    var related=cards(h,7).filter(function(y){return y.path!==x.path;}).slice(0,6);
    if(related.length){row(d,'▍相关推荐');show(d,related);}
  }
  function chipGrid(d,t,u,on){row(d,t,u,t.length>6?'text_1':'text_3','','',on);}
  function reader(d,s){
    var h=page(s.ep.path);
    function step(e){
      var dest={kind:'read',title:s.title,item:s.item,ep:e,slot:s.slot};
      return lazy('switch',dest);
    }
    var all=[],r=/<a href="(\/(?:play|nchpter)\/(\d+)\/[\d/]+\.html)">([^<]+)<\/a>/g,m;
    while((m=r.exec(h)))if(m[2]===s.item.path.split('/')[2].split('.')[0]&&valid(m[1])&&!/^(上|下)一/.test(m[3]))all.push({path:m[1],label:clean(m[3])});
    all.forEach(function(e,i){if(e.path===s.ep.path){s.prev=all[i-1];s.next=all[i+1];}});
    function nav(){
      if(s.prev)chip(d,'‹ 上一章',step(s.prev));
      chip(d,s.ep.label,base+s.ep.path,true);
      if(s.next)chip(d,'下一章 ›',step(s.next));
      chip(d,getItem(ns+'large','0')==='1'?'标准字':'大字',lazy('large'));
      br(d);
    }
    nav();
    var body=cap(h,/<div class="content">([\s\S]*?)<\/div>/);
    var parts=body.split(/<\/p>/).map(clean).filter(Boolean);
    if(!parts.length)throw Error('章节暂时无法加载');
    for(var j=0;j<parts.length;j+=12)d.push({title:parts.slice(j,j+12).join('\n\n'),col_type:'long_text',extra:{textSize:getItem(ns+'large','0')==='1'?20:16,lineSpacing:5,lineVisible:false}});
    record(s.item,s.ep);nav();
  }
  function library(d,s){
    var a=saved(s.kind);
    if(s.kind==='history'){
      var off=getItem(ns+'private','0')==='1';
      chip(d,off?'无痕已开':'开启无痕',lazy('private'),off);
      if(a.length)chip(d,'清空历史',s.confirm?lazy('clear',{slot:s.slot}):lazy('switch',{slot:s.slot,kind:'history',title:s.title,confirm:true}));
      if(s.confirm&&a.length)row(d,'再次点击清空历史即可删除本机记录');
      br(d);
    }
    if(a.length)show(d,a);
    else row(d,s.kind==='fav'?'还没有收藏，打开详情即可加入':'暂无播放或阅读记录');
  }
  function open(initial){
    var d=[],s=initial,pg=Number(typeof MY_PAGE==='undefined'?1:MY_PAGE)||1,key=s.slot;
    try{
      base=current();
      var state=getMyVar(key,'');
      if(state)s=JSON.parse(state);
      if(pg===1){
        if(typeof addListener==='function'&&s.kind!=='home')addListener('onClose',$.toString(function(k){clearMyVar(k);clearMyVar(k+'.next');},key));
        setPageTitle(s.title);
      }
      if(s.kind==='list'||s.kind==='search'){
        var path=pg===1?s.path:getMyVar(key+'.next','');
        if(pg===1){putMyVar(key+'.next','');if(s.kind==='list')channels(d,s);else searchBox(d,s);}
        if(path){
          var h=page(path),a=cards(h);
          if(pg===1&&s.kind==='list')filters(d,h,s);
          var next=cap(h,/href="([^"]+)"\s*class="page-link page-next"\s*title="下一页"/);
          putMyVar(key+'.next',valid(next)&&next!==path&&a.length?next:'');
          if(!a.length&&pg===1)row(d,'没有匹配内容，试试其他关键词或分类');
          show(d,a);
        }
      }else if(pg===1){
        if(s.kind==='home'){if(getMyVar(ns+'editor','0')!=='1')menu(d,s);if(!address(d)){channels(d,s);front(d,page('/'));}}
        else if(s.kind==='detail')detail(d,s);
        else if(s.kind==='read')reader(d,s);
        else library(d,s);
      }
    }catch(e){
      row(d,'加载失败  ·  点击重试',lazy('retry'));
      row(d,'打开夜社原页  ›',base+(s.ep?s.ep.path:s.item?s.item.path:s.path||'/'));
    }
    setResult(d);
  }
  function home(){open({kind:'home',title:'夜社',slot:ns+'home'});}
  function search(){
    var q=String((typeof MY_KEYWORD==='undefined'?'':MY_KEYWORD)||getParamSafe('kw',''));
    try{q=decodeURIComponent(q);}catch(e){}
    q=clean(q).slice(0,80).replace(/[\uD800-\uDBFF]$/,'');
    if(!q){var d=[];searchBox(d,{});setResult(d);return;}
    var kw=encodeURIComponent(q);
    open({kind:'search',title:'搜索 · '+q,q:q,path:'/vod/search.html?wd='+kw,slot:ns+'search.'+kw});
  }
  return {setDomain:setDomain,home:home,open:open,search:search,act:act,cards:cards,episodes:episodes,player:player,valid:valid,unpack:unpack};
})();
