// ES5, evaluated as a local module. No external script fetch.
(function () {
  var empty = 'hiker://empty', pink = '#D64269', jade = '#097F78';
  var names = {fav:'我的收藏', later:'稍后看', up:'关注的 UP', seen:'浏览足迹'};
  function safe(t) { return String(t || '').replace(/[<>\r\n]/g,' ').replace(/‘‘’’/g,'').slice(0,110); }
  function load(k) {
    try {
      var a = JSON.parse(getItem('tx34.'+k,'[]'));
      if (Array.isArray(a)) return a.filter(function(x){return x && typeof x.id==='string' && /^(v|u)$/.test(x.type);});
    } catch(ignore) {}
    return [];
  }
  function has(k,x) {
    return load(k).some(function(y){return y.id===x.id && y.type===x.type;});
  }
  function change(k,x,record) {
    var a = load(k), rest = a.filter(function(y){return y.id!==x.id || y.type!==x.type;});
    var add = record || rest.length===a.length;
    if (add) rest.unshift({type:x.type,id:x.id,title:safe(x.title),pic:x.pic || '',desc:safe(x.desc)});
    if (k==='seen') rest=rest.slice(0,80);
    setItem('tx34.'+k, JSON.stringify(rest));
    return add;
  }
  function lazy(k,x) {
    return $(empty+'#noLoading#').lazyRule(function(k,x){
      return $.require('shelf').act(k,x);
    },k,x);
  }
  function act(k,x) {
    var msg = '';
    if (k==='library') {
      putMyVar('tx34.tab',x); clearMyVar('tx34.confirm');
      return 'hiker://page/library#noHistory#';
    }
    if (k==='style') setItem('tx34.style',fancy()?'native':'glass');
    else if (k==='pick') putMyVar('tx34.pick',String((parseInt(getMyVar('tx34.pick','0'),10) || 0)+1));
    else if (k==='hero') setItem('tx34.hero',getItem('tx34.hero','1')==='1'?'0':'1');
    else if (k==='cols') setItem('tx34.cols',cols()===2?'3':'2');
    else if (k==='record') setItem('tx34.record',getItem('tx34.record','1')==='1'?'0':'1');
    else if (k==='tab') putMyVar('tx34.tab',x);
    else if (k==='clear') {
      if (getMyVar('tx34.confirm','')!=='yes') {
        putMyVar('tx34.confirm','yes'); refreshPage(false); return 'toast://再次点击确认清空足迹';
      }
      setItem('tx34.seen','[]'); clearMyVar('tx34.confirm');
    } else if (k==='reset') {
      clearItem('tx_host'); clearItem('tx_info'); clearItem('tx_ups');
    } else if (k==='token') clearItem('tx_token');
    else if (k==='img') setItem('tx_img',getItem('tx_img','aes')==='aes'?'raw':'aes');
    else if (k==='cap') setItem('tx_up',({'6':'12','12':'20','20':'6'})[getItem('tx_up','12')] || '12');
    else if (names[k] && x && x.id) {
      msg = change(k,x,false) ? '已加入'+names[k] : '已移出'+names[k];
    }
    if (k!=='clear') clearMyVar('tx34.confirm');
    refreshPage(k==='cols' || k==='reload');
    return msg ? 'toast://'+msg : empty;
  }
  function cols(){return getItem('tx34.cols','3')==='2'?2:3;}
  function link(k) {
    return lazy('library',k);
  }
  function button(d,t,url,color) {
    d.push({title:color?'‘‘’’<b><font color="#FFFFFF">'+safe(t)+'</font></b>':safe(t),
      url:url,col_type:'scroll_button',extra:color?{backgroundColor:color}:{}});
  }
  function heading(d,t,url) {
    d.push({title:'‘‘’’<font color="'+pink+'">▍</font><b>'+safe(t)+'</b>',
      col_type:url?'text_icon':'text_1',pic_url:url?'hiker://images/icon_right5':'',url:url || empty});
  }
  function card(d,it,n) {
    if (!it || !it.url || !it.title) return;
    d.push({title:safe(it.title),desc:safe(it.desc).replace(/·\s*·/g,'·'),pic_url:it.pic || '',
      url:it.url,extra:{lineVisible:false},col_type:'movie_'+(n || cols())});
  }
  function library() {
    var k=getMyVar('tx34.tab','fav'), d=[];
    if (!names[k]) k='fav';
    setPageTitle('我的片库');
    ['fav','later','up','seen'].forEach(function(key){
      button(d,names[key]+' '+load(key).length,lazy('tab',key),key===k?pink:'');
    });
    d.push({col_type:'line_blank'});
    if (k==='seen') {
      button(d,getItem('tx34.record','1')==='1'?'暂停记录':'恢复记录',lazy('record',''));
      button(d,getMyVar('tx34.confirm','')==='yes'?'确认清空足迹':'清空足迹',lazy('clear',''));
      d.push({col_type:'line_blank'});
    }
    var items=load(k);
    if (!items.length) d.push({title:'这里还没有内容',desc:k==='seen'?'开启记录后，访问过的详情会出现在这里':'打开详情页即可添加',col_type:'text_1',url:empty});
    var tx={}; try {tx=$.require('tx');}catch(ignore){}
    items.forEach(function(it){
      var pic='';
      try {pic=tx.pic(it.pic);} catch(ignore) {}
      card(d,{title:it.title,pic:pic,desc:it.desc,url:it.type==='u'?discovery.upLink(it.id,it.title,it.pic):'hiker://empty?vid='+encodeURIComponent(it.id)+'@rule=js:$.require("tx").detail()'});
    });
    setResult(d);
  }
  function toolbar(d,x) {
    if (!x || !x.id) return;
    x={id:x.id,type:x.type,title:x.title,pic:x.pic,desc:x.desc};
    if (getItem('tx34.record','1')==='1') {
      try {change('seen',x,true);} catch(ignore) {}
    }
    if (x.type==='u') button(d,has('up',x)?'已关注':'＋ 关注 UP',lazy('up',x),jade);
    else {
      button(d,has('fav',x)?'★ 已收藏':'☆ 收藏',lazy('fav',x),pink);
      button(d,has('later',x)?'移出稍后看':'＋ 稍后看',lazy('later',x));
    }
    button(d,'我的片库',link(x.type==='u'?'up':'fav'));
    d.push({col_type:'line_blank'});
  }
  function intro(d,data) {
    var key='tx34.desc.'+(data.entry?data.entry.id:'detail');
    var full=getMyVar(key,'0')==='1', value=String(data.intro).trim().replace(/<[^>]*>/g,'');
    if (!value) return;
    var long=value.length>88;
    d.push({title:long && !full?value.slice(0,88)+'… 展开':value+(long?'  收起':''),
      col_type:'long_text',url:long?$(empty+'#noLoading#').lazyRule(function(k){
        putMyVar(k,getMyVar(k,'0')==='1'?'0':'1');refreshPage(false);return 'hiker://empty';
      },key):empty});
  }
  function settings() {
    var d=[];
    setPageTitle('糖心设置');
    function row(t,k){d.push({title:t,url:lazy(k,''),col_type:'text_1'});}
    heading(d,'显示与隐私');
    row('展示风格 · '+(fancy()?'叠放轮播与毛玻璃':'原生卡片'),'style');
    row('精选大图 · '+(getItem('tx34.hero','1')==='1'?'显示':'隐藏'),'hero');
    row('作品布局 · 每行 '+cols()+' 张','cols');
    row('浏览足迹 · '+(getItem('tx34.record','1')==='1'?'记录最近 80 条':'已暂停'),'record');
    row('UP 作品 · '+getItem('tx_up','12')+' 部','cap');
    row('图片模式 · '+(getItem('tx_img','aes')==='aes'?'默认':'直连'),'img');
    heading(d,'连接维护');
    row('清理线路缓存，下次进入时重选','reset');
    row('清理登录状态，下次请求时重新获取','token');
    ['selftest','diag'].forEach(function(name){
      d.push({title:name==='selftest'?'运行自检':'网络诊断',col_type:'text_1',url:$(empty).rule(function(n){
        $.require('tx')[n]();
      },name)});
    });
    setResult(d);
  }
  var showcase=// Native image hooks don't run inside X5. Only render a preview when a compact local JPEG is available.
(function(){
  function thumb(url,key,deadline) {
    var conn,stream,bitmap,scaled;
    try {
      if (!/^https:\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}\/[^\s\\#]+$/i.test(url)) return '';
      var J=Packages.java, A=Packages.android, X=Packages.javax.crypto;
      var ms=Math.min(850,deadline-Date.now());
      if(ms<150) return '';
      conn=new J.net.URL(url).openConnection();
      conn.setInstanceFollowRedirects(false);
      conn.setConnectTimeout(ms);conn.setReadTimeout(ms);
      conn.setRequestProperty('User-Agent','Dart/3.12 (dart:io)');
      if(conn.getResponseCode()!==200 || conn.getContentLength()>1048576) return '';
      stream=conn.getInputStream();
      var buf=J.lang.reflect.Array.newInstance(J.lang.Byte.TYPE,8192),bytes=new J.io.ByteArrayOutputStream(),n;
      while((n=stream.read(buf))>0){
        if(Date.now()>deadline || bytes.size()+n>1048576) return '';
        bytes.write(buf,0,n);
      }
      var raw=bytes.toByteArray();
      if (/\.bnc(?:\?|$)/i.test(url) && !(raw.length%16) && (raw[0]&255)!==255) {
        var cipher=X.Cipher.getInstance('AES/ECB/PKCS5Padding');
        cipher.init(X.Cipher.DECRYPT_MODE,new X.spec.SecretKeySpec(new J.lang.String(key).getBytes('UTF-8'),'AES'));
        raw=cipher.doFinal(raw);
      }
      var G=A.graphics,opts=new G.BitmapFactory.Options();
      opts.inJustDecodeBounds=true;
      G.BitmapFactory.decodeByteArray(raw,0,raw.length,opts);
      var w=Number(opts.outWidth),h=Number(opts.outHeight);
      if(w<1 || h<1 || w*h>24000000) return '';
      opts.inJustDecodeBounds=false;
      opts.inSampleSize=1;
      while(Math.max(w,h)/opts.inSampleSize>880) opts.inSampleSize*=2;
      bitmap=G.BitmapFactory.decodeByteArray(raw,0,raw.length,opts);
      var ratio=Math.min(1,420/Math.max(w,h));
      scaled=G.Bitmap.createScaledBitmap(bitmap,Math.max(1,Math.round(w*ratio)),Math.max(1,Math.round(h*ratio)),true);
      bytes.reset();
      if(!scaled.compress(G.Bitmap.CompressFormat.JPEG,78,bytes) || bytes.size()>60000) return '';
      return 'data:image/jpeg;base64,'+String(A.util.Base64.encodeToString(bytes.toByteArray(),2));
    } catch(ignore){return '';}
    finally{
      try{if(stream)stream.close();}catch(e){}
      try{if(conn)conn.disconnect();}catch(e2){}
      try{if(scaled && scaled!==bitmap)scaled.recycle();if(bitmap)bitmap.recycle();}catch(e3){}
    }
  }
  function esc(t) {
    return String(t || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }
  // No network requests, playback or arbitrary rule URLs inside the WebView.
  function carousel(){
    var cards=document.querySelectorAll('article'),index=0,x=0,y=0,hold=0,moved=false;
    function go(i,manual){
      index=(i+cards.length)%cards.length;
      if(manual)hold=Date.now()+7000;
      for(var j=0;j<cards.length;j++){
        cards[j].className=j===index?'front':j===(index+1)%cards.length?'right':'left';
        document.querySelectorAll('i')[j].className=j===index?'current':'';
      }
      document.getElementById('wash').src=cards[index].querySelector('img').src;
    }
    document.addEventListener('touchstart',function(e){x=e.touches[0].clientX;y=e.touches[0].clientY;moved=false;});
    document.addEventListener('touchend',function(e){
      var dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
      moved=Math.abs(dx)>18 || Math.abs(dy)>18;
      if(Math.abs(dx)>28 && Math.abs(dx)>Math.abs(dy))go(index+(dx<0?1:-1),true);
    });
    function bind(j){
      document.querySelectorAll('i')[j].onclick=function(){go(j,true);};
      cards[j].onclick=function(){
        if(moved){moved=false;return;}
        if(j!==index){go(j,true);return;}
        var u='hiker://page/work?rule=糖心&vid='+encodeURIComponent(cards[j].getAttribute('data-id'));
        var b=window.fy_bridge_app || window.fba;
        try{if(b && b.open){b.open(JSON.stringify({rule:'糖心',title:'作品详情',url:u,group:'',col_type:'',findRule:'',preRule:'',extra:{}}));return;}}catch(e){}
        location.href=u;
      };
    }
    for(var j=0;j<cards.length;j++)bind(j);
    go(0,false);
    setInterval(function(){if(!document.hidden && Date.now()>hold)go(index+1,false);},4800);
  }
  var css='*{box-sizing:border-box;margin:0}body{background:transparent;color:white;font:13px system-ui,sans-serif;overflow:hidden;-webkit-tap-highlight-color:transparent}'+
    'main{position:relative;overflow:hidden;background:#181727;border-radius:18px;isolation:isolate}#wash{position:absolute;inset:-20%;width:140%;height:140%;object-fit:cover;filter:blur(22px) saturate(1.4);opacity:.5;z-index:-2}'+
    'main:before,article:after{content:"";position:absolute;inset:0;background:linear-gradient(150deg,#23182755,#111323bd);z-index:-1}'+
    'img{width:100%;height:100%;object-fit:cover}small{font-size:11px;letter-spacing:1px;color:#ffd2d7}'+
    'header{padding:13px 18px;font-size:17px;font-weight:700}header small{float:right;line-height:24px}header span{color:#ff7997;padding-right:8px}'+
    'article{position:absolute;top:46px;left:18%;width:64%;height:182px;border-radius:15px;overflow:hidden;box-shadow:0 9px 20px #0006;transition:transform .45s,opacity .45s;isolation:isolate}'+
    'article:after{z-index:1;background:linear-gradient(transparent 28%,#110e1a42 48%,#0d0a17ed)}article div{position:absolute;bottom:13px;left:13px;right:13px;z-index:2}'+
    'b{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;font-size:16px;line-height:21px;margin-bottom:5px}em{font-style:normal;font-size:11px;color:#eee;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
    '.front{z-index:3;border:1px solid #ffdfc999;box-shadow:0 5px 24px #fa6a6655}.left,.right{opacity:.66;transform:translateX(-56%) scale(.82) rotate(-6deg)}.right{transform:translateX(56%) scale(.82) rotate(6deg)}'+
    'footer{position:absolute;bottom:3px;display:flex;justify-content:center;width:100%}i{padding:10px 3px}i:after{content:"";display:block;background:#ffffff65;width:6px;height:5px;border-radius:4px}i.current:after{width:21px;background:#ff869b}';
  function render(items,detail,section){
    var limit=Date.now()+(detail?950:2050),cards=[],seen={},dots='',html='';
    for(var i=0;i<items.length && cards.length<(detail?1:3) && i<4;i++){
      var it=items[i];
      if(!it || !it.id || seen[it.id] || !it.thumb) continue;
      seen[it.id]=true;
      var src='';
      try{src=it.thumb(limit);}catch(ignore){continue;}
      if(!src || !/^data:image\/jpeg;base64,[a-z0-9+/=]+$/i.test(src))continue;
      cards.push(src);
      if(!detail){
        html+='<article data-id="'+esc(it.id)+'"><img src="'+src+'"><div><b>'+esc(it.title)+'</b><em>'+esc(it.desc)+'</em></div></article>';
        dots+='<i></i>';
      }
    }
    if(cards.length<(detail?1:3))return null;
    var height=detail?184:256;
    var body='<main style="height:'+height+'px"><img id="wash">';
    if(detail){
      var x=items[0];
      body+='<section><img src="'+cards[0]+'"><div><small>'+ (x.type==='u'?'关注创作者':'糖心  /  作品详情')+'</small><b>'+esc(x.title)+'</b>';
      String(x.desc || '').split(' · ').slice(0,4).forEach(function(t){if(t)body+='<label>'+esc(t)+'</label>';});
      body+='</div></section>';
    } else body+='<header><span>糖心</span>精选<small>'+esc(String(section || "今日推荐").slice(0,10))+'</small></header>'+html+'<footer>'+dots+'</footer>';
    var styles=css+'section{display:flex;align-items:center;padding:16px;gap:16px;height:100%}section img{width:32%;height:100%;border-radius:12px;box-shadow:0 6px 18px #0005}section div{flex:1;min-width:0;max-height:166px;overflow:hidden}section b{margin:6px 0;font-size:18px;line-height:22px;-webkit-line-clamp:3}label{vertical-align:top;display:inline-block;font-size:11px;background:#ffffff24;border-radius:6px;padding:4px 6px;margin:3px 4px 0 0;max-width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}';
    var doc='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+styles+'</style>'+body+'</main>';
    if(detail)doc+='<script>document.getElementById("wash").src=document.querySelector("section img").src;</script>';
    else doc+='<script>('+carousel.toString()+')();</script>';
    return {col_type:'x5_webview_single',desc:height+'&&list',url:'data:text/html;charset=utf-8,'+encodeURIComponent(doc),extra:{showProgress:false,imgLongClick:false}};
  }
  return {thumb:thumb,render:render};
})(), icons={"fav":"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","later":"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","up":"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","seen":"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","settings":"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"};
  function fancy(){return getItem('tx34.style','glass')==='glass';}
  function shortcutIcon(k){
    try{
      var path=String(getPath('hiker://files/tiankong/糖心/icons/'+k+'.png'));
      var file=new Packages.java.io.File(path.replace(/^file:\/\//,''));
      var bytes=Packages.android.util.Base64.decode(icons[k],0);
      if(!file.exists() || Number(file.length())!==bytes.length){
        file.getParentFile().mkdirs();
        var stream=new Packages.java.io.FileOutputStream(file);
        try{stream.write(bytes);}finally{stream.close();}
      }
      return 'file://'+file.getAbsolutePath();
    }catch(ignore){return '';}
  }
  function shortcuts(d){
    var keys=['fav','later','up','seen','settings'],pics=keys.map(shortcutIcon);
    var titles=['收藏','稍后看','关注','足迹','设置'];
    keys.forEach(function(k,i){
      var url=i===4?'hiker://page/settings':link(k);
      if(pics.indexOf('')<0)d.push({title:titles[i],url:url,col_type:'icon_5',img:pics[i],pic_url:pics[i]});
      else button(d,titles[i],url,i===0?pink:'');
    });
  }
  var discovery=// Inlined inside the shelf module. Query state belongs to the destination, never to sd_cls.
(function(){
  function arr(x){return Array.isArray(x)?x:[];}
  function rows(x){return Array.isArray(x)?x:arr(x && x.data);}
  function id(x){return typeof x==='string' || typeof x==='number'?String(x).trim():'';}
  function profile(user){
    user=user || {};
    var key=id(user.home_id)||id(user.user_id)||id(user.id);
    var name=safe(user.nickname || user.username || user.name);
    return key && key!=='0' && name ? {id:key,name:name,pic:String(user.headico || user.avatar || '')}:null;
  }
  // d.user can be the current account. Do not label actors or the account as publisher.
  function creator(it){
    var list=arr(it.user_id), match;
    for(var i=0;i<list.length;i++) {
      match=profile(list[i]);
      if(match && (!id(it.home_id) || match.id===id(it.home_id))) return match;
    }
    var user=profile(it.user_id);
    if(user && (!id(it.home_id) || user.id===id(it.home_id)))return user;
    var key=id(it.home_id)||id(it.user_id);
    if(!key || key==='0')return null;
    if(it.nickname)return profile({id:key,nickname:it.nickname,headico:it.headico});
    return null;
  }
  function filter(raw){
    var out={};
    if(typeof raw==='string'){try{raw=JSON.parse(raw);}catch(e){return out;}}
    if(raw && typeof raw==='object')Object.keys(raw).forEach(function(k){
      if(/^(?:__proto__|prototype|constructor|token|session|cookie|page|page_size)$/i.test(k))return;
      if(/^[a-zA-Z0-9_]+$/.test(k) && /^(string|number|boolean)$/.test(typeof raw[k]))out[k]=raw[k];
    });
    return out;
  }
  function tags(list){
    var seen={},out=[];
    arr(list).forEach(function(x){
      if(!x)return;
      var name=safe(typeof x==='string'?x:x.name).trim(),key=id(x.id);
      if(!name || seen['#'+name])return;
      seen['#'+name]=1;
      out.push({title:name,id:key,filter:key?{tag_id:key}:{tag:name}});
    });
    return out;
  }
  function spec(kind,title,key,f){return {kind:kind,title:safe(title),id:id(key),filter:filter(f)};}
  function up(u){var s=spec('up',u.name,u.id);s.pic=String(u.pic || '').split('?')[0];return s;}
  function linkTo(s){
    var param=s.kind==='up'?'hid':'section';
    return $('hiker://empty?'+param+'='+encodeURIComponent(s.kind==='up'?s.id:s.kind+'_'+s.id)+'&p=fypage').rule(function(raw){
      $.require('tx').browse(JSON.parse(raw));
    },JSON.stringify(s));
  }
  function remember(it){
    var u=creator(it), t=tags(it.tags);
    if(u || t.length){
      // Bounded in-memory hints for detail responses that omit the author or tags.
      var k='tx34.hint.'+(hash(id(it.id))%128);
      putMyVar(k,JSON.stringify({id:id(it.id),creator:u,tags:t.slice(0,16)}));
    }

  }
  function hash(s){var n=0;for(var i=0;i<s.length;i++)n=(n*31+s.charCodeAt(i))>>>0;return n;}
  function pageKey(s){return 'tx34.list.'+hash(JSON.stringify(s));}
  function select(k,v){
    return $(empty+'#noLoading#').lazyRule(function(k,v){
      putMyVar(k,v);refreshPage(true);return 'hiker://empty';
    },k,String(v));
  }
  function choices(d,k,opts,def,first){
    var cur=getMyVar(k,def);
    if(!opts.some(function(x){return x[0]===cur;}))cur=def;
    if(first && opts.length){
      opts.forEach(function(x){button(d,x[1],select(k,x[0]),cur===x[0]?pink:'');});
      d.push({col_type:'blank_block'});
    }
    return cur;
  }
  function movies(list,skip){
    var seen={},out=[];
    arr(list).forEach(function(x){
      if(!x || !id(x.id) || id(x.id)===skip || !x.name || x.type==='ad' || x.type==='user' || seen['#'+x.id])return;
      seen['#'+x.id]=1;out.push(x);
    });
    return out;
  }
  function context(it,api,make){
    var key=id(it.id),u=creator(it),t=tags(it.tags),hint;
    try{hint=JSON.parse(getMyVar('tx34.hint.'+(hash(key)%128),'{}'));}catch(ignore){}
    if(hint && hint.id===key){
      var expected=id(it.home_id)||id(it.user_id);
      if(!u && hint.creator && (!expected || expected===hint.creator.id))u=hint.creator;
      if(!t.length)t=arr(hint.tags);
    }
    if(!t.length && it.cat_id && it.cat_name)t.push({title:safe(it.cat_name),id:id(it.cat_id),filter:{cat_id:it.cat_id}});
    var f=filter(it.recommend_filter), title='相关推荐';
    if(!Object.keys(f).length) {
      if(t.length) {f=t[0].filter;title='同标签推荐';}
      else if(u){f={home_id:u.id};title='同一 UP 的作品';}
      else if(it.cat_id){f={cat_id:it.cat_id};title='同类推荐';}
      else {f={order:'hot'};title='热门推荐';}
    }
    var dest=spec('list',title,key,f);dest.skip=key;
    return {creator:u,tags:t,related:function(){
      var q=filter(f);q.page=1;q.page_size=18;
      var results=movies(rows(api('txapi/search/movie',q,0)),key);
      return {dest:dest,items:results.slice(0,6).map(make)};
    }};
  }
  function detail(d,c){
    if(!c)return;
    if(c.creator){
      var u=c.creator;
      d.push({title:'UP · '+safe(u.name),desc:'查看全部作品',col_type:'text_icon',
        pic_url:'hiker://images/icon_right5',url:linkTo(up(u))});
    }
    c.tags.forEach(function(t,i){
      if(i && !(i%4))d.push({col_type:'blank_block'});
      button(d,'# '+t.title,linkTo(spec('list',t.title,t.id || t.title,t.filter)));
    });
    if(c.tags.length)d.push({col_type:'line_blank'});
  }
  function recommend(d,c){
    if(!c)return;
    try{
      var r=c.related();
      d.push({col_type:'line_blank'});
      heading(d,r.dest.title+'  ·  查看全部',linkTo(r.dest));
      r.items.forEach(function(it){card(d,it,2);});
      if(!r.items.length)button(d,'浏览热门作品',linkTo(spec('rank','排行榜','hot')));
    } catch(ignore){button(d,'查看更多作品',linkTo(spec('directory','全部分类')));}
  }
  function groups(navs){
    var channels=[],shorts=[],seen={};
    function add(a,s){
      var k=s.title.replace(/[\s\u200b]/g,'');
      if(!k || seen[a===shorts?'s'+k:'m'+k])return;
      seen[a===shorts?'s'+k:'m'+k]=1;a.push(s);
    }
    arr(navs).forEach(function(x){
      var parts=String(x.id).split('#'),kind=parts[0],key=parts[1];
      if(!key || key==='-1')return;
      if(kind==='mv' || kind==='nf')add(channels,spec(kind,x.title,key));
      if(kind==='sh')add(shorts,spec('list',String(x.title).replace(/^短剧·/,''),'sh'+key,{position:'short',cat_id:key}));
    });
    // Fallbacks from txvlog-base-engine CAT_CH, HOME_LIST and SHORT_CATS.
    [['精选',1],['最新',2],['原创',5],['尤物圈',11],['自制',7],['热门',6],['网黄',4],['AV',9],['实时热点',12],['人妻',13],['极致SM',15],['色播名场面',17]].forEach(function(x){
      if(!channels.some(function(y){return y.id===String(x[1]);}))add(channels,spec('mv',x[0],x[1]));
    });
    [['免费',{pay_type:'free'}],['典藏',{order:'favorite'}],['国产',{tag_id:'240'}],['动漫',{tag:'动漫'}],['福利姬',{cat_id:'118'}]].forEach(function(x){add(channels,spec('list',x[0],x[0],x[1]));});
    [['糖心原创','165'],['连载作品','upd0'],['单体作品','164'],['AI漫剧','166']].forEach(function(x){
      if(!shorts.some(function(y){return y.id==='sh'+x[1];}))add(shorts,spec('list',x[0],'sh'+x[1],x[1]==='upd0'?{position:'short',update_status:'0'}:{position:'short',cat_id:x[1]}));
    });
    return {channels:channels,shorts:shorts};
  }
  function grid(d,list){
    list.forEach(function(s){d.push({title:s.title,col_type:'text_4',url:linkTo(s)});});
    d.push({col_type:'line_blank'});
  }
  function nav(d,navs){
    var g=groups(navs);
    grid(d,[spec('directory','全部分类'),spec('users','糖女郎'),spec('rank','排行榜'),spec('shorts','短剧')]);
    button(d,'社区',linkTo(spec('community','社区图文')),pink);
    button(d,'Vlog',linkTo(spec('list','Vlog','vl',{short:'y'})),jade);
    ['最新','原创','热门','免费','典藏','国产','动漫','尤物圈'].forEach(function(k){
      g.channels.forEach(function(s){if(s.title===k)button(d,k,linkTo(s));});
    });
    d.push({col_type:'line_blank'});
  }
  function blockHasQuery(f){
    return Object.keys(f).some(function(k){
      return /^(tag|tag_id|cat_id|user_id|home_id|pay_type|position|keywords|order|short|update_status)$/.test(k) && String(f[k]).length;
    });
  }
  function blockSpec(b,parent,pg){
    var f=filter(b.filter);
    if(f.home_id){
      var hint=matchUp(arr(b.items),id(f.home_id));
      return up({id:f.home_id,name:hint.nickname || b.name,pic:hint.headico});
    }
    var s=spec('block',b.name,parent+':'+b.id,f);
    s.parent=parent;s.block=id(b.id);s.sourcePage=pg;
    return s;
  }
  function userCard(u,pic){
    return {title:u.name,desc:'查看全部作品  ›',pic:pic(u.pic),url:linkTo(up(u))};
  }
  function browse(s,engine){
    var d=[],pg=Math.max(1,parseInt(MY_PAGE,10)||1),first=pg===1,k=pageKey(s),kind=s.kind;
    var list=[],q=filter(s.filter),count=0,firstPic=true;
    var sorts=[['new','最新'],['hot','热度'],['click','播放'],['favorite','收藏']];
    function show(items,limit){
      var valid=movies(items,s.skip),slice=limit?valid.slice(0,limit):valid;
      var cards=slice.map(engine.card);
      if(kind==='rank')cards.forEach(function(c,i){c.title=String((pg-1)*24+i+1)+'  ·  '+c.title;});
      if(first && firstPic && cards.length>=3 && fancy() && getItem('tx34.hero','1')==='1' && kind!=='up'){
        var panel=showcase.render(cards,false,s.title);
        if(panel)d.unshift(panel);
        firstPic=false;
      }
      cards.forEach(function(x){card(d,x,cols());count++;});
    }
    function people(items){
      var seen={};
      arr(items).forEach(function(x){
        var u=profile(x);
        if(!u || seen[u.id])return;
        seen[u.id]=1;
        var item=userCard(u,engine.pic);
        var facts=[];
        if(x.movie_total || x.movie)facts.push((x.movie_total || x.movie)+' 部作品');
        if(x.fans_total || x.fans)facts.push((x.fans_total || x.fans)+' 粉丝');
        d.push({title:item.title,desc:facts.length?safe(facts.join(' · ')):x.sign?safe(x.sign):item.desc,col_type:'movie_1_left_pic',pic_url:item.pic,url:item.url});
        count++;
      });
    }
    function search(f){return rows(engine.api('txapi/search/movie',f));}
    if(first)setPageTitle(s.title);
    if(kind==='directory' || kind==='shorts'){
      if(first){
        var g=groups(engine.navs());
        if(kind==='directory'){
          heading(d,'发现');
          grid(d,[spec('users','糖女郎'),spec('rank','排行榜'),spec('list','Vlog','vl',{short:'y'}),spec('rank','原创榜','original')]);
          grid(d,[spec('community','社区图文'),spec('rank','视频榜','hot'),spec('rank','解锁榜','buy'),spec('rank','糖心榜','user')]);
          var picks=['精选','最新','热门','免费','典藏','原创','自制','实时热点'];
          var main=[],more=[];
          g.channels.forEach(function(c){(picks.indexOf(c.title)>=0?main:more).push(c);});
          heading(d,'精选频道');grid(d,main);
          if(more.length){heading(d,'题材分类  ·  '+more.length);grid(d,more);}
        }
        heading(d,'短剧');grid(d,g.shorts);
        if(kind==='directory')button(d,'刷新分类',lazy('reset',''));
      }
      setResult(d);return;
    }
    if(kind==='community' || kind==='post'){
      if(kind==='post'){
        if(first){
          var post=engine.api('txapi/post/detail',{id:s.id});
          if(post){
            var author=profile(post.actor);
            if(author)detail(d,{creator:author,tags:[]});
            heading(d,post.title || '社区动态');
            if(post.content)d.push({title:String(post.content).replace(/<[^>]*>/g,''),col_type:'long_text',url:empty});
            arr(post.images).forEach(function(x){
              var image=engine.pic(x.url || x);
              if(image)d.push({pic_url:image,img:image,col_type:'pic_1_full',url:empty});
            });
            count++;
          }
        }
      } else {
        var by=choices(d,k,[['new','最新动态'],['hot','热门'],['love','获赞最多']],'new',first);
        var posts=rows(engine.api('txapi/search/post',{order:by,page:pg,page_size:24}));
        posts.forEach(function(p){
          if(!p || p.type==='app' || p.type==='ad' || !id(p.id))return;
          var title=safe(p.title || String(p.content || '').replace(/<[^>]*>/g,'').slice(0,40) || '社区动态');
          var img=arr(p.images)[0] || '';
          d.push({title:title,desc:safe((p.actor||{}).nickname || p.created_at || '查看图文'),
            col_type:img?'movie_1_left_pic':'text_1',pic_url:engine.pic(img.url || img),
            url:linkTo(spec('post','社区图文',p.id))});
          count++;
        });
      }
    } else if(kind==='mv'){
      var blocks=rows(engine.api('txapi/movie/navBlock',{id:s.id,page:pg}));
      blocks.forEach(function(b){
        if(!b || id(b.id)==='-1')return;
        var videos=movies(b.items),users=arr(b.items).filter(function(x){return x && x.type==='user';});
        if(!videos.length && !users.length && !(b.filter && b.filter.home_id))return;
        var dest=blockSpec(b,s.id,pg);
        heading(d,b.name+(dest.kind==='up'?'  ·  作品':blockHasQuery(dest.filter)?'  ·  全部':'  ·  专题'),linkTo(dest));
        if(videos.length)show(videos,cols()*2);
        else if(users.length)people(users.slice(0,4));
        else {button(d,'查看 UP 作品',linkTo(dest));count++;}
        d.push({col_type:'line_blank'});
      });
    } else if(kind==='users'){
      var order=choices(d,k, [['movie_hot','推荐'],['fans','粉丝榜'],['new','新入驻']],'movie_hot',first);
      people(rows(engine.api('txapi/search/up',{order:order,page:pg,page_size:24})));
    } else if(kind==='rank'){
      var rank=choices(d,k,[['hot','视频榜'],['original','原创榜'],['buy','解锁榜'],['user','糖心榜']],s.id || 'hot',first);
      if(rank==='user' || rank==='original'){
        list=rows(engine.api('txapi/ranking/'+rank,{})).slice((pg-1)*24,pg*24);
        if(rank==='user')people(list);else show(list);
      }else show(search({order:rank,page:pg,page_size:24}));
    } else {
      var fixed=false;
      if(kind==='block' && !blockHasQuery(q)){
        fixed=true;
        if(first)rows(engine.api('txapi/movie/navBlock',{id:s.parent,page:s.sourcePage})).forEach(function(b){
          if(id(b.id)!==s.block)return;
          list=arr(b.items);
          heading(d,'本期专题  ·  '+list.length+' 项');
          people(list.filter(function(x){return x.type==='user';}));
        });
      }
      if(kind==='nf'){
        var nf=engine.facets(s.id)||{},options=arr(nf.filters);
        var idx=choices(d,k,options.map(function(x,i){return [String(i),x.name];}),'0',first);
        q=filter((options[Number(idx)]||{}).filter);
        q.canvas=q.canvas || 'long';
        var ts=tags(nf.tags);
        if(ts.length){
          var chosen=choices(d,k+'.tag',[['','全部']].concat(ts.map(function(x){return [x.id || x.title,x.title];})),'',first);
          ts.forEach(function(x){if(chosen===(x.id || x.title)){if(x.id)q.tag_id=x.id;else q.tag=x.title;}});
        }
      } else if(!fixed){
        if(kind==='up'){
          q.home_id=s.id;
          if(first){
            var entry={id:s.id,type:'u',title:s.title,pic:s.pic,desc:'UP 主 · 全部作品',thumb:engine.preview(s.pic)};
            poster(d,{entry:entry,poster:{title:s.title,pic:engine.pic(s.pic),desc:entry.desc}});
            toolbar(d,entry);
            button(d,'快速选集', 'hiker://empty?hid='+encodeURIComponent(s.id)+'@rule=js:$.require("tx").detail()');
            d.push({col_type:'line_blank'});
          }
        }
        if(q.order && !sorts.some(function(x){return x[0]===q.order;}))sorts.unshift([q.order,'推荐']);
        q.order=choices(d,k,sorts,q.order || 'new',first);
      }
      if(!fixed){
        q.page=pg;q.page_size=24;
        list=search(q);
        if(kind==='up' && !list.length && (first || getMyVar(k+'.by','')==='user_id')){
          delete q.home_id;q.user_id=s.id;list=search(q);
          if(first && list.length)putMyVar(k+'.by','user_id');
        }
      }
      if(first && kind!=='nf'){
        var ts2=tags(list.reduce(function(a,x){return a.concat(arr(x && x.tags));},[])).slice(0,8);
        if(ts2.length)detail(d,{tags:ts2});
      }
      show(list);
    }
    if(first && !count)d.push({title:'暂未取得作品',desc:'点此重新加载，或切换筛选条件',col_type:'text_1',url:lazy('reload','')});
    setResult(d);
  }
  function matchUp(list,key){
    for(var i=0;i<list.length;i++){
      var u=creator(list[i]);
      if(u && u.id===String(key))return {nickname:u.name,headico:u.pic};
    }
    return {};
  }
  return {matchUp:matchUp,nav:nav,remember:remember,context:context,detail:detail,recommend:recommend,browse:browse,
    upLink:function(key,name,pic){return linkTo(up({id:key,name:name || key,pic:pic}));},
    blockLink:function(b){return linkTo(blockSpec(b,'1',1));}};
})();
  function poster(d,data){
    var p=data.poster || {},x=data.entry;
    var panel=fancy() && x && showcase.render([x],true);
    if(panel)d.push(panel);
    else d.push({title:safe(p.title),desc:p.desc || '',pic_url:p.pic || '',url:p.url || empty,
      col_type:'movie_1_vertical_pic_blur',extra:{gradient:true}});
    discovery.detail(d,data.discovery);
    if(panel && p.desc && p.desc.indexOf('\n')>=0){
      d.push({title:safe(p.desc.split('\n')[1]),col_type:'text_1',url:empty});
    }
  }
  function episodeTitle(d,data) {
    var lines=data.lines || [],count=lines.length && lines[0].episodes ? lines[0].episodes.length : 0;
    var label=data.entry && data.entry.type==='u'?'作品列表':count>1?'选集':'正片';
    heading(d,label+(count>1?'  ·  '+count:''));
  }
  function homeRows(data,ui) {
    var d=[];
    d.push({title:'搜索',desc:'搜索作品或 UP 主',col_type:'input',extra:{titleVisible:true},
      url:$.toString(function(){
        var kw=String(input || '').trim();
        if (!kw) return 'toast://请输入关键词';
        return $('hiker://empty?kw='+encodeURIComponent(kw)+'&p=fypage').rule(function(q){
          $.require('tx').search(q);
        },kw);
      })});
    shortcuts(d);
    d.push({col_type:'line_blank'});
    discovery.nav(d,data.navs);
    var count=0;
    var picks = ((data.sections || [])[0] || {}).items || [];
    if (picks.length && getItem('tx34.hero','1')==='1') {
      var idx = Math.abs(Number(getMyVar('tx34.pick','0')) || 0) % picks.length;
      var hero = picks[Math.floor(idx)];
      var stack=fancy() && showcase.render(picks,false);
      if (stack) d.unshift(stack);
      else if (hero && hero.pic && hero.url) {
        heading(d,'今日精选 · 换一部',lazy('pick',''));
        d.push({title:safe(hero.title),desc:safe(hero.desc),img:hero.pic,pic_url:hero.pic,
          col_type:'pic_1_card',url:hero.url});
        d.push({col_type:'line_blank'});
      }
    }
    (data.sections || []).forEach(function(sec){
      var items=(sec.items || []).filter(function(x){return x && x.url && x.title;});
      if (!items.length) return;
      heading(d,sec.title+'  ·  查看更多',sec.url);
      var n=count++===0?2:cols();
      items.slice(0,n*3).forEach(function(it){card(d,it,n);});
      d.push({col_type:'line_blank'});
    });
    if (!count) d.push({title:'推荐暂时不可用',desc:'点此重试，或在设置中重新选线',col_type:'text_1',url:lazy('reload','')});
    setResult(d);
  }
  function results(data) {
    var d=[],first=Number(MY_PAGE || 1)<=1;
    if(first && (data.items || []).length) heading(d,'搜索结果');
    (data.items || []).forEach(function(it){card(d,it);});
    if (first && !d.length) d.push({title:'未找到相关内容',desc:'换个关键词再试',col_type:'text_1',url:empty});
    setResult(d);
  }

  // Every edit is anchored to v34. The original play, playAll, playEp and episode callbacks remain intact.
  function patch(path,s) {
    function replace(a,b) {
      if(s.indexOf(a)<0) throw Error('原包结构不匹配 '+path);
      s=s.replace(a,function(){return b;});
    }
    function block(a,b,value) {
      var i=s.indexOf(a), j=s.indexOf(b,i+1);
      if(i<0 || j<0) throw Error('缺少页面区段 '+path);
      s=s.slice(0,i)+value+'\n'+s.slice(j);
    }
    if(path==='tx') {
      s=s.replace(/(^|[^\w.])(javax?|android)\./g,'$1Packages.$2.');
      replace('function _card(it) {',"function preview(u){return function(end){return $.require('shelf').thumb(String(u || ''),IMG_KEY,end);};} function _card(it) {");
      replace("pic: _pic(it.img || ''),","pic: _pic(it.img || ''),id:vid,thumb:preview(it.img),");
      // Only the new child route owns list pagination. Old builds can leave sd_cls set.
      replace("var cls = String(getMyVar('sd_cls', '') || '');","var cls = '';");
      block('function _upCard(', 'function _navs()', "function _upCard(id,name,head){return {title:'UP · '+(name || id),pic:_pic(head || ''),desc:'查看全部作品',url:$.require('shelf').discovery.upLink(id,name,head)};} function _upJumpCard(id,name,head){return _upCard(id,name,head);}");
      replace('i < blocks.length && sections.length < 6','i < blocks.length');
      block('  var ups = _ups();','  return out;', '');
      replace("var vid = String(it.id || ''), desc = '';","var vid = String(it.id || ''), desc = ''; $.require('shelf').discovery.remember(it);");
      replace("if (names.length) actor = '\\nUP主：' + names.join('、');","if (names.length) actor = '\\n出演：' + names.join('、');");
      replace("更多作品请回首页选「UP·' + (nick || hid) + '」分类翻页。","返回博主作品页可翻页浏览。");
      replace("var u0 = (L[0].user_id || [{}])[0] || {};","var u0 = $.require('shelf').discovery.matchUp(L,hid);");
      replace("var cid = fl.home_id ? ('u#' + String(fl.home_id)) : ('mv#1:' + String(b.id));","var cid = $.require('shelf').discovery.blockLink(b);");
      block("          url: 'hiker://empty#noLoading#@lazyRule=.js:(function(){try{putMyVar(\"sd_cls\",","        });","          url: cid");
      replace("$.exports = { home: home,", "function browse(s){try{_init();}catch(ignore){} $.require('shelf').discovery.browse(s,{api:_api,navs:_navs,facets:_navFilter,card:_card,pic:_pic,preview:preview});} $.exports = { home: home, browse:browse,");
      block('function _nfIdx(', 'function home()', '');
      block('function _renderCat(cls)', 'function search()', '');
      replace('  _renderCat(cls);','');
      replace('function search() {','function search(query) {');
      block("var kw = '';","var pg = parseInt(MY_PAGE",
        "var kw = String(query || (typeof MY_KEYWORD !== 'undefined' && MY_KEYWORD) || getParam('kw') || '').trim(); if (!kw) { setResult([]); return; }");
      replace("if (!v) { setError('缺少资源ID'); return; }","if (!v) { setResult([{title:'缺少作品编号',col_type:'text_1',url:'hiker://empty'}]); return; }");
      replace("poster: { title: d.name","discovery:$.require('shelf').discovery.context(d,_api,_card),entry:{thumb:preview(d.img),type:'v',id:vid0,title:d.name || vid0,pic:String(d.img || '').split('?')[0],desc:meta.join(' · ')}, poster: { title: d.name");
      replace("poster: { title: 'UP·'","entry:{thumb:preview(head),type:'u',id:String(hid),title:nick || hid,pic:String(head || '').split('?')[0],desc:total+' 部作品'}, poster: { title: 'UP·'");
      replace("if (it.duration) desc += it.duration + ' · ';","if (it.duration) desc += it.duration;");
      replace("if (it.click) desc += (","if (it.click) desc += (desc ? ' · ' : '') + (");
      replace("setResult([{ title: '— 首页已到底，点上方分类看更多 —', col_type: 'rich_text', url: 'javascript:;' }]);","setResult([]);");
      // Do not expose the original diagnostic dumps of session fields.
      replace("gotTok.substr(0, 28) + '…'","'已获取'");
      replace("t.substring(0, 20) + '…'","'已获取'");
      replace("_abs(dd.play_links[0].m3u8_url)","'检测到线路'");
      replace("setItem('tx_debug', '1');","void 0;");
      replace("'✅ ' + t.substr(0, 90)","'✅ JSON'");
      replace("'非JSON: ' + t.substr(0, 40)","'非 JSON'");
      replace("txt.substr(0, 160)","'响应不可解析'");
      s=s.replace(/fetch\(url, \{ method: 'POST',/g,"fetch(url, { method: 'POST', rejectCoding:true,")
        .replace("var cfg = { method: String(method || 'POST')","var cfg = { rejectCoding:true, method: String(method || 'POST')")
        .replace('糖心VLOG 网络诊断','糖心网络诊断');
      s=s.replace(/#immersiveTheme#/g,'');
    }
    if(path==='uil') {
      replace("extra: { backgroundColor: active ? '#20FA7298' : '' }","extra: { backgroundColor: active ? '#24EB4267' : '#0F808080', lineVisible:false }");
      block('UI.rndColor =','UI.hi =',"UI.rndColor = function(){ return '#D64269'; };");
      block('UI.sectionTitle =','UI.renderDetail =',[
        "var shelf=$.require('shelf');",
        "UI.sectionTitle=function(d,t,icon,url){ shelf.heading(d,t,url); };",
        "UI.renderHome=function(data){ shelf.homeRows(data,UI); };",
        "UI.renderSearch=shelf.results;"
      ].join('\n'));
      block('// ① 海报卡','// ② 简介','shelf.poster(d,data);');
      replace('if (data.sortable) {','shelf.episodeTitle(d,data); if (data.sortable && lines.length && lines[0].episodes && lines[0].episodes.length>1) {');
      replace('if (data.intro) UI.setDesc(d, data.intro, 60);',"shelf.toolbar(d,data.entry); if (data.intro) shelf.intro(d,data);");
      replace('setResult(d);','shelf.discovery.recommend(d,data.discovery); setResult(d);');
      block('UI.setDesc =','$.exports = UI;', '');
      replace('if (cur < 0','if (!isFinite(cur) || cur < 0');
      replace("var state = JSON.parse(getVar(filterKey, '{}'));","var state={};try{state=JSON.parse(getVar(filterKey,'{}')) || {};}catch(e){}");
      replace("var st = JSON.parse(getVar(params.k, '{}'));","var st={};try{st=JSON.parse(getVar(params.k,'{}')) || {};}catch(e){}");
      s=s.replace(/#FF5D50/g,'#D64269').replace(/#4285F4|#098AC1/g,'#097F78');
    }
    return s;
  }
  var hashes={
    tx:'5ed000d85b57edc08148eaad90bfa1a3b7febe60c9f67d54f536c444c3daa7ee',
    uil:'64661ef5e5dbd0e5f0c45cf04f75d7c4c478643fa971b038497f45dc85f5577f',
    imgAes:'da02d48a14a30f9d59a6fc42464cd9acfa37353b244dd68c75d29d3c6c9f2b61'
  };
  function digest(s) {
    var bytes=new Packages.java.lang.String(s).getBytes('UTF-8');
    var a=Packages.java.security.MessageDigest.getInstance('SHA-256').digest(bytes), out='';
    for(var i=0;i<a.length;i++) out+=('0'+(Number(a[i])&255).toString(16)).slice(-2);
    return out;
  }
  function source(path) {
    var raw='';
    try { raw=JSON.parse(request('hiker://page/'+path+'?rule=糖心VLOG')).rule; } catch(ignore) {}
    if (!raw || digest(String(raw).replace(/\r\n?/g,'\n').trim())!==hashes[path]) {
      var local=JSON.parse(request('hiker://files/tiankong/糖心/rule.json'));
      var pages=JSON.parse(local.pages);
      for (var j=0;j<pages.length;j++) if (pages[j].path===path) raw=pages[j].rule;
    }
    raw=String(raw || '').replace(/\r\n?/g,'\n').trim();
    if (!hashes[path] || digest(raw)!==hashes[path]) throw Error('需要原版第 34 版');
    return raw;
  }
  function moduleFor(path) {
    if (path!=='tx' && path!=='uil') throw Error('未知模块');
    var code=patch(path,source(path)).replace(/^js:\s*/,'');
    if(path==='tx') {
      var imageSource=source('imgAes');
      code=code.replace("JSON.parse(request('hiker://page/imgAes')).rule",'imageSource');
    }
    var result;
    eval(code.replace('$.exports =','result ='));
    return result;
  }
  function run(search) {
    try {
      var tx=$.require('tx');
      if (!tx || typeof tx.home!=='function') throw Error('module');
      if(search) tx.search(); else tx.home();
    } catch(e) {
      var ready=false;
      try {source('tx');source('imgAes');source('uil');ready=true;}catch(ignore){}
      var rows=[{title:ready?'页面加载失败':'需要本机原包 · 第 34 版',
        desc:ready?'请重新加载或在设置中清理线路缓存':'导入原版糖心VLOG 并保留原名，或将原包 rule.json 放入 hiker://files/tiankong/糖心/。也可用独立包。',
        col_type:'text_1',url:empty}];
      button(rows,'重新加载',lazy('reload',''),pink);
      button(rows,'设置','hiker://page/settings');
      setResult(rows);
    }
  }
  return {home:function(){run(false);},search:function(){run(true);},moduleFor:moduleFor,patch:patch,
    discovery:discovery,thumb:showcase.thumb,poster:poster,episodeTitle:episodeTitle,intro:intro,heading:heading,toolbar:toolbar,library:library,settings:settings,act:act,card:card,
    results:results,homeRows:homeRows,hashes:hashes};
})()
