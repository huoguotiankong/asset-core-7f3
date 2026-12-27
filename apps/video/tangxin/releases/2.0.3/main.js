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
      clearItem('tx_host'); clearItem('tx_info'); clearItem('tx_ups'); clearItem('tx_blocknav');
    } else if (k==='token') { clearItem('tx_token'); clearItem('tx_did'); clearItem('tx_sid'); clearItem('tx_fp'); clearItem('tx_info'); clearItem('tx_engine_ver'); }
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
  function softBg(color) {
    if (!color) return '';
    var c = String(color).trim();
    if (/^#[0-9a-fA-F]{6}$/.test(c)) return '#22' + c.slice(1);
    return c;
  }
  function button(d,t,url,color) {
    d.push({title:safe(t),
      url:url,col_type:'scroll_button',extra:color?{backgroundColor:softBg(color),lineVisible:false}:{}});
  }
  function heading(d,t,url) {
    d.push({title:'▍ '+safe(t),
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
      card(d,{title:it.title,pic:pic,desc:it.desc,url:it.type==='u'?discovery.upLink(it.id,it.title,it.pic):'hiker://page/work?rule=&simple=true&vid='+encodeURIComponent(it.id)});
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
  var createEngine=// Pure ES5 standalone Tangxin API engine based on v38 core (zero original-package dependency)
(function(deps){
  deps = deps || {};
  var showcase = deps.showcase;
  var discovery = deps.discovery;
  var shelf = deps.shelf;

  var ENGINE_VER = 'v38';
  var UA = 'Dart/3.12 (dart:io)';
  var PLAY_UA = 'Dart/3.12 (dart:io)';
  var SIGN_PREFIX = '2DCiXDoNmuQrJjxktdLPy5cXcVhoC5pw';
  var SESSION = '2bd557a935cc4f889d4a13c689d5051f';
  var FP = '45f96859303705101251d93fe9d3adc59bf7d6d768be80860e8695cc40cbb983';
  var SECRET = '45f6af497734161d';
  var DEVICE_ID = '4310ced81499c24b';
  var IMG_KEY = '525202f9149e061d';
  var VERSION = '4.79.0';
  var SDK = '1.4.8';
  var FPV = '3.0.0';
  var HOSTS = [
    'api.0yhxyky2v099lb9.com',
    'w5r.ogrj4sml9o.com',
    'voi.w9xntvyv4y.com',
    'vtd.mjjvv8hckz.com',
    '2uo.37qq1vajex.com',
    'jnd.hkcch70le4.com',
    'k0f.55txli9922.com'
  ];
  var BOX_HOSTS = [
    '38.46.10.6', '38.46.10.2', '38.46.10.3', '38.46.10.4', '38.46.10.5',
    '168.76.70.26', '168.76.70.27', '168.76.70.28', '168.76.70.29', '168.76.70.30'
  ];
  var BOX_KEY = '8992d27bceae2962';
  var BOX_IV = '62233532ac9029c6';
  var BOX_SALT = '1f2b2cd0f9503f960c2ad3f0194b4175';
  var EMPTY = 'hiker://empty';
  var PINK = '#D64269';

  var _LAST = { via: '-', code: 0, bytes: 0, body: 0, err: '' };
  var _NF_CACHE = {};

  function s(v){ return v === undefined || v === null ? '' : String(v); }
  function trim(v){ return s(v).replace(/^\s+|\s+$/g, ''); }
  function gi(k, d){
    try{
      var v = getItem(k, d === undefined ? '' : String(d));
      return v === undefined || v === null ? (d === undefined ? '' : String(d)) : String(v);
    }catch(e){ return d === undefined ? '' : String(d); }
  }
  function si(k, v){ try{ setItem(k, s(v)); }catch(e){} }
  function ci(k){ try{ clearItem(k); }catch(e){} }
  function dbg(msg){
    if(gi('tx_debug', '0') === '1'){
      try{ if(typeof log === 'function') log('[tx] ' + msg); }catch(e){}
    }
  }
  function decodeQueryVal(v){
    var cur = trim(s(v));
    if(!cur) return '';
    cur = cur.replace(/\+/g, ' ');
    var i, next;
    for(i = 0; i < 2; i++){
      if(!/%[0-9A-Fa-f]{2}/.test(cur)) break;
      try{ next = decodeURIComponent(cur); }catch(e){ break; }
      if(next === cur) break;
      cur = next;
    }
    return trim(cur);
  }
  function readParam(name){
    try{
      if(typeof getParam === 'function'){
        var gp = getParam(name);
        if(gp !== undefined && gp !== null && String(gp) !== '') return decodeQueryVal(gp);
      }
    }catch(e){}
    var u = s(typeof MY_URL === 'undefined' ? '' : MY_URL);
    var re = new RegExp('[?&]' + name + '=([^&#]*)');
    var m = u.match(re);
    return m ? decodeQueryVal(m[1]) : '';
  }

  /* ---------------- Ad Filtering ---------------- */
  function isAdBlock(b){
    if(!b || typeof b !== 'object') return true;
    var bid = s(b.id);
    if(bid === '-1' || bid === '-3') return true;
    if(bid !== '' && !isNaN(Number(bid)) && Number(bid) < 0) return true;
    var name = trim(b.name);
    if(/^(?:广告|小方块|推荐应用|福利推荐|应用推荐)$/i.test(name)) return true;
    return false;
  }
  function isAdItem(it){
    if(!it || typeof it !== 'object') return true;
    var t = s(it.type).toLowerCase();
    if(t === 'ad' || t === 'app' || t === 'image') return true;
    if(Array.isArray(it.ad_items) && it.ad_items.length > 0) return true;
    return false;
  }

  /* ---------------- Pure-JS Gzip / Inflate & Base64 ---------------- */
  var _LBASE = [3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258];
  var _LEXT  = [0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0];
  var _DBASE = [1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577];
  var _DEXT  = [0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
  var _CLORDER = [16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];
  var _B64T = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

  function _hexBytes(text){
    text = s(text).replace(/[^0-9a-f]/ig, '');
    var out = [], i;
    for(i = 0; i + 1 < text.length; i += 2) out.push(parseInt(text.substr(i, 2), 16));
    return out;
  }
  function _bytesHex(arr){
    var out = '', T = '0123456789abcdef', i, v;
    for(i = 0; i < arr.length; i++){ v = arr[i] & 255; out += T.charAt(v >> 4) + T.charAt(v & 15); }
    return out;
  }
  function _b64Bytes(str){
    var clean = s(str).replace(/[^A-Za-z0-9+/=]/g, '');
    if(!clean) return [];
    var out = [], i, c0, c1, c2, c3;
    for(i = 0; i < clean.length; i += 4){
      c0 = _B64T.indexOf(clean.charAt(i));
      c1 = _B64T.indexOf(clean.charAt(i + 1));
      c2 = _B64T.indexOf(clean.charAt(i + 2));
      c3 = _B64T.indexOf(clean.charAt(i + 3));
      if(c0 < 0 || c1 < 0) break;
      out.push(((c0 << 2) | (c1 >> 4)) & 255);
      if(c2 >= 0) out.push(((c1 << 4) | (c2 >> 2)) & 255);
      if(c3 >= 0) out.push(((c2 << 6) | c3) & 255);
    }
    return out;
  }
  function _inflateGzipHex(hex){
    var src = _hexBytes(hex), n = src.length, p, i;
    if(n < 18 || src[0] !== 0x1f || src[1] !== 0x8b || src[2] !== 8) return '';
    var flg = src[3];
    p = 10;
    if(flg & 4){ var xlen = src[p] | (src[p + 1] << 8); p += 2 + xlen; }
    if(flg & 8){ while(p < n && src[p]) p++; p++; }
    if(flg & 16){ while(p < n && src[p]) p++; p++; }
    if(flg & 2) p += 2;
    if(p >= n) return '';

    var bb = 0, bc = 0, pos = p;
    function get(k){
      while(bc < k){ if(pos >= n) return -1; bb |= (src[pos++] & 255) << bc; bc += 8; }
      var v = bb & ((1 << k) - 1);
      bb = bb >>> k; bc -= k;
      return v;
    }
    function align(){ bb = 0; bc = 0; }
    function buildMap(lengths){
      var maxb = 15, bl = [], nb = [], map = {}, bits, code = 0, j, L;
      for(j = 0; j <= maxb; j++) bl[j] = 0;
      for(j = 0; j < lengths.length; j++) if(lengths[j]) bl[lengths[j]]++;
      for(bits = 1; bits <= maxb; bits++){ code = (code + bl[bits - 1]) << 1; nb[bits] = code; }
      for(j = 0; j < lengths.length; j++){
        L = lengths[j];
        if(!L) continue;
        map[L * 65536 + nb[L]] = j;
        nb[L]++;
      }
      return map;
    }
    function decSym(map){
      var code = 0, l, b, sym;
      for(l = 1; l <= 15; l++){
        b = get(1);
        if(b < 0) return -1;
        code = (code << 1) | b;
        sym = map[l * 65536 + code];
        if(sym !== undefined) return sym;
      }
      return -1;
    }
    var fixedLit = null, fixedDist = null;
    function getFixed(){
      if(fixedLit) return;
      var l = [], d = [], k;
      for(k = 0; k < 144; k++) l.push(8);
      for(k = 144; k < 256; k++) l.push(9);
      for(k = 256; k < 280; k++) l.push(7);
      for(k = 280; k < 288; k++) l.push(8);
      for(k = 0; k < 30; k++) d.push(5);
      fixedLit = buildMap(l);
      fixedDist = buildMap(d);
    }
    var out = [], isFinal = 0, guard = 0;
    while(!isFinal){
      if(++guard > 100000) return '';
      isFinal = get(1);
      var btype = get(2);
      if(isFinal < 0 || btype < 0) return '';
      if(btype === 0){
        align();
        var LEN = src[pos] | (src[pos + 1] << 8);
        pos += 4;
        for(i = 0; i < LEN; i++) out.push(src[pos + i]);
        pos += LEN;
      } else if(btype === 1 || btype === 2){
        var litMap, distMap;
        if(btype === 1){ getFixed(); litMap = fixedLit; distMap = fixedDist; }
        else {
          var hlit = get(5) + 257, hdist = get(5) + 1, hclen = get(4) + 4;
          var clen = [], k2;
          for(k2 = 0; k2 < 19; k2++) clen[k2] = 0;
          for(k2 = 0; k2 < hclen; k2++) clen[_CLORDER[k2]] = get(3);
          var clMap = buildMap(clen);
          var lens = [], total = hlit + hdist, idx = 0;
          while(idx < total){
            var sym = decSym(clMap);
            if(sym < 0) return '';
            if(sym < 16){ lens[idx++] = sym; }
            else if(sym === 16){
              if(idx === 0) return '';
              var rep = 3 + get(2), prev = lens[idx - 1];
              while(rep-- > 0 && idx < total) lens[idx++] = prev;
            } else if(sym === 17){
              var rep2 = 3 + get(3);
              while(rep2-- > 0 && idx < total) lens[idx++] = 0;
            } else {
              var rep3 = 11 + get(7);
              while(rep3-- > 0 && idx < total) lens[idx++] = 0;
            }
          }
          litMap = buildMap(lens.slice(0, hlit));
          distMap = buildMap(lens.slice(hlit));
        }
        for(;;){
          var s2 = decSym(litMap);
          if(s2 < 0) return '';
          if(s2 < 256) out.push(s2);
          else if(s2 === 256) break;
          else {
            var li = s2 - 257;
            if(li >= 29) return '';
            var len = _LBASE[li] + get(_LEXT[li]);
            var ds = decSym(distMap);
            if(ds < 0 || ds >= 30) return '';
            var dist = _DBASE[ds] + get(_DEXT[ds]);
            var start = out.length - dist;
            if(start < 0) return '';
            for(i = 0; i < len; i++) out.push(out[start + i]);
          }
          if(out.length > 8 * 1024 * 1024) return '';
        }
      } else return '';
    }
    return _bytesHex(out);
  }

  /* ---------------- Java Byte Bridge & Crypto (Packages.*) ---------------- */
  function _jbytes(arr){
    var out = Packages.java.lang.reflect.Array.newInstance(Packages.java.lang.Byte.TYPE, arr.length), i, v;
    for(i = 0; i < arr.length; i++){
      v = Number(arr[i]) & 255;
      out[i] = v > 127 ? v - 256 : v;
    }
    return out;
  }
  function _bytes(value){
    var out = [], i;
    if(!value) return out;
    for(i = 0; i < value.length; i++) out.push(value[i] & 255);
    return out;
  }
  function _utf8(text){ return _bytes(new Packages.java.lang.String(s(text)).getBytes('UTF-8')); }
  function _text(arr){ return String(new Packages.java.lang.String(_jbytes(arr), 'UTF-8')); }
  function _randomBytes(size){
    var v = Packages.java.lang.reflect.Array.newInstance(Packages.java.lang.Byte.TYPE, size);
    new Packages.java.security.SecureRandom().nextBytes(v);
    return _bytes(v);
  }
  function _uuid(){ return String(Packages.java.util.UUID.randomUUID().toString()); }
  function _concat(){
    var out = [], i, j, part;
    for(i = 0; i < arguments.length; i++){
      part = arguments[i] || [];
      for(j = 0; j < part.length; j++) out.push(part[j] & 255);
    }
    return out;
  }
  function _gzip(arr){
    var output = new Packages.java.io.ByteArrayOutputStream();
    var stream = new Packages.java.util.zip.GZIPOutputStream(output);
    stream.write(_jbytes(arr));
    stream.finish();
    stream.close();
    return _bytes(output.toByteArray());
  }
  function _gunzip(arr){
    try{
      var input = new Packages.java.util.zip.GZIPInputStream(new Packages.java.io.ByteArrayInputStream(_jbytes(arr)));
      var output = new Packages.java.io.ByteArrayOutputStream();
      var buffer = Packages.java.lang.reflect.Array.newInstance(Packages.java.lang.Byte.TYPE, 8192);
      var size;
      while((size = input.read(buffer)) > 0) output.write(buffer, 0, size);
      input.close();
      return _bytes(output.toByteArray());
    }catch(e){
      dbg('java gunzip fail, fallback pure-JS inflate: ' + e);
      try{ return _hexBytes(_inflateGzipHex(_bytesHex(arr))); }catch(e2){ return []; }
    }
  }
  function _aes(mode, data, key, iv){
    var cipher = Packages.javax.crypto.Cipher.getInstance('AES/CBC/PKCS5Padding');
    cipher.init(mode, new Packages.javax.crypto.spec.SecretKeySpec(_jbytes(key), 'AES'),
      new Packages.javax.crypto.spec.IvParameterSpec(_jbytes(iv)));
    return _bytes(cipher.doFinal(_jbytes(data)));
  }
  function _hmacSha256(keyStr, msgBytes){
    var mac = Packages.javax.crypto.Mac.getInstance('HmacSHA256');
    mac.init(new Packages.javax.crypto.spec.SecretKeySpec(_jbytes(_utf8(keyStr)), 'HmacSHA256'));
    return _bytes(mac.doFinal(_jbytes(msgBytes)));
  }
  function _md5Hex(text){
    var d = Packages.java.security.MessageDigest.getInstance('MD5');
    return _bytesHex(_bytes(d.digest(_jbytes(_utf8(text)))));
  }

  /* ---------------- HTTP Transport ---------------- */
  function _httpBytes(url, headers, body, method){
    var m = s(method || 'POST').toUpperCase();
    var conn = new Packages.java.net.URL(s(url)).openConnection();
    conn.setConnectTimeout(12000);
    conn.setReadTimeout(20000);
    conn.setUseCaches(false);
    conn.setDoInput(true);
    conn.setRequestMethod(m);
    var hasBody = (m !== 'GET' && m !== 'HEAD');
    if(hasBody) conn.setDoOutput(true);
    var names = Object.keys(headers || {}), i;
    for(i = 0; i < names.length; i++) conn.setRequestProperty(names[i], s(headers[names[i]]));
    if(hasBody){
      var packed = _jbytes(body || []);
      conn.setFixedLengthStreamingMode(packed.length);
      var out = conn.getOutputStream();
      out.write(packed);
      out.flush();
      out.close();
    }
    var status = conn.getResponseCode();
    var input = (status >= 200 && status < 400) ? conn.getInputStream() : conn.getErrorStream();
    var result = new Packages.java.io.ByteArrayOutputStream();
    if(input){
      var buffer = Packages.java.lang.reflect.Array.newInstance(Packages.java.lang.Byte.TYPE, 8192);
      var size;
      while((size = input.read(buffer)) > 0) result.write(buffer, 0, size);
      input.close();
    }
    conn.disconnect();
    return { code: status, bytes: _bytes(result.toByteArray()) };
  }
  function _fetchText(url, headers, method){
    try{
      var cfg = { method: s(method || 'GET').toUpperCase(), headers: headers, timeout: 15000 };
      var r = fetch(url, cfg);
      if(r === null || r === undefined) return '';
      var str = s(r);
      return str === 'error' ? '' : str;
    }catch(e){ dbg('fetchText fail ' + e); return ''; }
  }

  /* ---------------- Host, Migration & Box Token ---------------- */
  function _normalizePath(p){
    var clean = trim(s(p)).replace(/^\/+/, '');
    if(!clean) return 'txapi/';
    return /^txapi\//i.test(clean) ? clean : ('txapi/' + clean);
  }
  function _host(){
    var h = trim(gi('tx_host', ''));
    if(!h || /^https?:\/\//i.test(h) || HOSTS.indexOf(h) < 0) return HOSTS[0];
    return h;
  }
  function _setHost(h){ si('tx_host', h); }
  function _hostOrder(){
    var cur = _host(), out = [cur], i;
    for(i = 0; i < HOSTS.length; i++){
      if(HOSTS[i] !== cur) out.push(HOSTS[i]);
    }
    return out;
  }
  function _migrateCache(){
    var ver = gi('tx_engine_ver', '');
    var rawHost = trim(gi('tx_host', ''));
    if(ver !== ENGINE_VER || (rawHost && HOSTS.indexOf(rawHost) < 0)){
      ci('tx_host');
      ci('tx_token');
      ci('tx_info');
      ci('tx_ups');
      ci('tx_blocknav');
      si('tx_engine_ver', ENGINE_VER);
      _NF_CACHE = {};
      return true;
    }
    return false;
  }
  function _boxToken(){
    var i, j, ms, sig, r, ft, txt, raw, pt, obj, tk;
    for(i = 0; i < BOX_HOSTS.length; i++){
      try{
        ms = String(new Date().getTime());
        sig = _md5Hex('/box/api/splash' + ms + BOX_SALT);
        r = null;
        try{
          r = _httpBytes('http://' + BOX_HOSTS[i] + ':6868/box/api/splash',
            { 'user-agent': UA, 'time': ms, 'accept-encoding': 'gzip', 'uuid': sig }, [], 'GET');
        }catch(eHttp){ r = null; }
        if(!r || r.code !== 200 || !r.bytes || r.bytes.length < 40){
          ft = _fetchText('http://' + BOX_HOSTS[i] + ':6868/box/api/splash',
            { 'user-agent': UA, 'time': ms, 'accept-encoding': 'gzip', 'uuid': sig }, 'GET');
          if(ft && ft.length > 40) r = { code: 200, bytes: _utf8(ft) };
        }
        if(!r || !r.bytes || r.bytes.length < 40) continue;
        txt = trim(_text(r.bytes));
        if(txt.charAt(0) === '"'){ try{ txt = JSON.parse(txt); }catch(e0){} }
        raw = _b64Bytes(txt);
        if(!raw || raw.length < 64) continue;
        pt = _aes(Packages.javax.crypto.Cipher.DECRYPT_MODE, raw, _utf8(BOX_KEY), _utf8(BOX_IV));
        if(pt.length > 2 && pt[0] === 31 && pt[1] === 139) pt = _gunzip(pt);
        obj = JSON.parse(_text(pt));
        tk = (obj && obj.data && obj.data.token) || [];
        for(j = 0; j < tk.length; j++){
          if(tk[j] && tk[j].name === 'token_txvlog' && tk[j].token){
            dbg('token<-' + BOX_HOSTS[i]);
            return String(tk[j].token);
          }
        }
      }catch(e){ dbg('box ' + BOX_HOSTS[i] + ' ' + e); }
    }
    return '';
  }
  function _token(){
    var t = gi('tx_token', '');
    if(t) return t;
    t = _boxToken();
    if(t) si('tx_token', t);
    return t;
  }

  /* ---------------- API Layer ---------------- */
  function _headers(uid, ms, sign){
    return {
      'user-agent': UA,
      'accept-encoding': 'gzip',
      'Accept': '*/*',
      'Connection': 'keep-alive',
      'time': ms,
      'systemname': 'Android',
      'devicebrand': 'nubia',
      'systemversion': '9',
      'devicetype': 'android',
      'devicemodel': 'NX729J',
      'devicefingerprint': FP,
      'fpversion': FPV,
      'sdkversion': SDK,
      'version': VERSION,
      'sessionid': SESSION,
      'requestid': uid,
      'content-type': 'application/json',
      'sign': sign
    };
  }
  function _apiRaw(path, data, hostOverride){
    var normPath = _normalizePath(path);
    var host = hostOverride || _host();
    var uid = _uuid();
    var ms = String(new Date().getTime());
    var sign = _md5Hex(SIGN_PREFIX + '|' + SESSION + '|' + uid + '|' + ms + '|' + host + '/' + normPath) + '_' + ms;
    var key = _hmacSha256(SECRET, _hexBytes(uid.replace(/-/g, '')));
    var iv = _randomBytes(16);
    var payload = { token: gi('tx_token', ''), deviceId: DEVICE_ID, data: (data === undefined ? null : data) };
    var gz = _gzip(_utf8(JSON.stringify(payload)));
    var body = _concat(iv, _aes(Packages.javax.crypto.Cipher.ENCRYPT_MODE, gz, key, iv));
    var url = 'https://' + host + '/' + normPath;
    _LAST.body = body.length; _LAST.code = 0; _LAST.bytes = 0; _LAST.err = '';
    var r = null;
    try{
      r = _httpBytes(url, _headers(uid, ms, sign), body, 'POST');
    }catch(e){
      _LAST.err = 'java: ' + s(e).substr(0, 200);
      _LAST.via = 'java';
      dbg(_LAST.err);
      return null;
    }
    if(!r || r.code !== 200 || !r.bytes || r.bytes.length < 32){
      _LAST.code = r ? r.code : 0;
      _LAST.bytes = (r && r.bytes) ? r.bytes.length : 0;
      _LAST.via = 'java';
      return null;
    }
    _LAST.via = 'java'; _LAST.code = r.code; _LAST.bytes = r.bytes.length;
    var pt = [];
    try{ pt = _aes(Packages.javax.crypto.Cipher.DECRYPT_MODE, r.bytes.slice(16), key, r.bytes.slice(0, 16)); }
    catch(e3){ _LAST.err = 'aes: ' + e3; return null; }
    if(!pt.length) return null;
    if(pt.length > 2 && pt[0] === 31 && pt[1] === 139) pt = _gunzip(pt);
    var txt = '';
    try{ txt = _text(pt); }catch(e4){ return null; }
    var obj = null;
    try{ obj = JSON.parse(txt); }catch(e5){ _LAST.err = 'json: ' + txt.substr(0, 80); return null; }
    return obj;
  }
  function _api(path, data, retry){
    var attempts = (retry === undefined ? 1 : retry) + 1;
    var i, hi, cands, obj;
    for(i = 0; i < attempts; i++){
      cands = _hostOrder();
      obj = null;
      for(hi = 0; hi < 3 && hi < cands.length; hi++){
        try{ obj = _apiRaw(path, data, cands[hi]); }catch(e){ obj = null; }
        if(obj){
          if(cands[hi] !== _host()) _setHost(cands[hi]);
          break;
        }
      }
      if(!obj) return null;
      if(obj.status === 'y') return obj.data;
      if(String(obj.errorCode) === '2002' && i === 0){
        ci('tx_token'); ci('tx_info');
        if(_token()) continue;
      }
      dbg('status!=y ' + path + ' ' + s(obj.error) + '/' + s(obj.errorCode));
      return null;
    }
    return null;
  }
  function _info(){
    var cached = gi('tx_info', '');
    if(cached){ try{ return JSON.parse(cached); }catch(e){} }
    var d = _api('txapi/system/info', null, 1);
    if(d && typeof d === 'object'){
      si('tx_info', JSON.stringify(d));
      return d;
    }
    return null;
  }
  function _init(){
    _migrateCache();
    if(gi('tx_host', '') && gi('tx_info', '') && gi('tx_token', '')) return;
    try{ if(!gi('tx_token', '')) _token(); }catch(e0){}
    var i, d;
    for(i = 0; i < HOSTS.length && i < 3; i++){
      _setHost(HOSTS[i]);
      try{
        d = _apiRaw('txapi/system/info', null, HOSTS[i]);
        if(d && d.status === 'y' && d.data && d.data.version){
          si('tx_info', JSON.stringify(d.data));
          dbg('init host=' + HOSTS[i] + ' v=' + d.data.version);
          return;
        }
      }catch(e1){}
    }
    _setHost(HOSTS[0]);
  }

  /* ---------------- Image Hook & Media Helpers ---------------- */
  var _imgHookCache = null;
  function imgHook(){
    if(_imgHookCache !== null) return _imgHookCache;
    try{
      if(typeof $ === 'function' && $('') && typeof $('').image === 'function'){
        _imgHookCache = $('').image(function(){
          var raw = null;
          try{
            var bos = new Packages.java.io.ByteArrayOutputStream();
            var buf = Packages.java.lang.reflect.Array.newInstance(Packages.java.lang.Byte.TYPE, 8192);
            var n = 0;
            while((n = input.read(buf)) > 0) bos.write(buf, 0, n);
            raw = bos.toByteArray();
          }catch(eR){ return input; }
          if(!raw || raw.length < 4) return input;
          if((raw[0] & 255) === 255 && (raw[1] & 255) === 216) return new Packages.java.io.ByteArrayInputStream(raw);
          if((raw[0] & 255) === 137 && raw[1] === 80 && raw[2] === 78 && raw[3] === 71) return new Packages.java.io.ByteArrayInputStream(raw);
          if(raw[0] === 71 && raw[1] === 73 && raw[2] === 70 && raw[3] === 56) return new Packages.java.io.ByteArrayInputStream(raw);
          if(raw.length % 16 !== 0) return new Packages.java.io.ByteArrayInputStream(raw);
          try{
            var key = new Packages.java.lang.String('525202f9149e061d').getBytes('UTF-8');
            var Cipher = Packages.javax.crypto.Cipher;
            var cipher = Cipher.getInstance('AES/ECB/PKCS5Padding');
            cipher.init(Cipher.DECRYPT_MODE, new Packages.javax.crypto.spec.SecretKeySpec(key, 'AES'));
            return new Packages.java.io.ByteArrayInputStream(cipher.doFinal(raw));
          }catch(e){ return new Packages.java.io.ByteArrayInputStream(raw); }
        });
        return _imgHookCache;
      }
    }catch(e){}
    _imgHookCache = '';
    return _imgHookCache;
  }
  function absMedia(u){
    u = trim(s(u));
    if(!u) return '';
    if(/^https?:\/\//i.test(u)) return u;
    if(u.indexOf('//') === 0) return 'https:' + u;
    return 'https://' + _host() + (u.charAt(0) === '/' ? u : ('/' + u));
  }
  function pic(rawUrl){
    var u = absMedia(rawUrl);
    if(!u) return '';
    if(gi('tx_img', 'aes') === 'raw' || !/\.bnc(?:\?|$)/i.test(u)) return u;
    return u + imgHook();
  }
  function preview(rawUrl){
    var absUrl = absMedia(rawUrl);
    return function(deadline){
      if(!showcase || !showcase.thumb) return '';
      return showcase.thumb(absUrl, IMG_KEY, deadline);
    };
  }

  /* ---------------- Navigation & Facets ---------------- */
  function _defaultNavs(){
    return [
      { id: 'mv#1', title: '精选' },
      { id: 'mv#2', title: '最新' },
      { id: 'mv#5', title: '原创' },
      { id: 'mv#4', title: '网黄' },
      { id: 'mv#6', title: '热门' },
      { id: 'mv#7', title: '自制' },
      { id: 'mv#9', title: 'AV' },
      { id: 'mv#11', title: '尤物圈' },
      { id: 'mv#12', title: '实时热点' },
      { id: 'mv#13', title: '人妻' },
      { id: 'mv#15', title: '极致SM' },
      { id: 'mv#17', title: '色播名场面' },
      { id: 'sh#165', title: '短剧·糖心原创' },
      { id: 'sh#164', title: '短剧·单体作品' },
      { id: 'sh#166', title: '短剧·AI漫剧' }
    ];
  }
  function navs(){
    var info = _info();
    if(!info) return _defaultNavs();
    var out = [], i, mv, sh, dk, al, po, f0, isNF;
    mv = info.movie_nav || [];
    for(i = 0; i < mv.length; i++){
      if(!mv[i] || Number(mv[i].id) < 0 || s(mv[i].id) === '-1') continue;
      isNF = (s(mv[i].style) === 'video_3');
      out.push({ title: s(mv[i].name), id: (isNF ? 'nf#' : 'mv#') + s(mv[i].id) });
    }
    sh = info.short_nav || [];
    for(i = 0; i < sh.length; i++){
      if(!sh[i]) continue;
      f0 = (sh[i].filter || [{}])[0] || {};
      out.push({ title: '短剧·' + s(sh[i].name), id: 'sh#' + s((f0.filter || {}).cat_id || sh[i].id) });
    }
    dk = info.dark_nav || [];
    for(i = 0; i < dk.length; i++){
      if(!dk[i] || Number(dk[i].id) < 0 || s(dk[i].id) === '-1') continue;
      out.push({ title: '专属·' + s(dk[i].name), id: 'mv#' + s(dk[i].id) });
    }
    al = info.album_nav || [];
    for(i = 0; i < al.length; i++){
      if(!al[i]) continue;
      out.push({ title: '写真·' + s(al[i].name), id: 'al#' + s(al[i].id) });
    }
    po = info.post_nav || [];
    for(i = 0; i < po.length; i++){
      if(!po[i]) continue;
      out.push({ title: '社区·' + s(po[i].name), id: 'pa#' + s(po[i].id) });
    }
    return out.length ? out : _defaultNavs();
  }
  function facets(id, kind){
    var k = trim(s(kind || 'movie'));
    var sid = trim(s(id));
    if(!sid){
      return {
        filters: [
          { name: '最新', filter: { order: 'new' } },
          { name: '热度', filter: { order: 'hot' } },
          { name: '播放', filter: { order: 'click' } },
          { name: '收藏', filter: { order: 'favorite' } }
        ],
        tags: []
      };
    }
    var ck = k + '_' + sid;
    var nf = _NF_CACHE[ck];
    if(!nf){
      var saved = gi('tx_nf_' + ck, '');
      if(saved){ try{ nf = JSON.parse(saved); _NF_CACHE[ck] = nf; }catch(e){} }
    }
    if(!nf){
      nf = _api('txapi/' + k + '/navFilter', { id: sid });
      if(nf && (nf.filters || nf.tags || nf.banner)){
        _NF_CACHE[ck] = nf;
        si('tx_nf_' + ck, JSON.stringify(nf));
      }
    }
    if(!nf){
      return {
        filters: [
          { name: '最新', filter: { order: 'new' } },
          { name: '热度', filter: { order: 'hot' } },
          { name: '播放', filter: { order: 'click' } },
          { name: '收藏', filter: { order: 'favorite' } }
        ],
        tags: []
      };
    }
    var rawF = nf.filters, filters = [];
    if(Array.isArray(rawF)){
      filters = rawF;
    } else if(rawF && typeof rawF === 'object'){
      filters = [{ name: '默认', filter: rawF }];
    }
    if(!filters.length){
      filters = [{ name: '默认', filter: {} }];
    }
    return {
      filters: filters,
      tags: Array.isArray(nf.tags) ? nf.tags : []
    };
  }

  /* ---------------- Cards ---------------- */
  function payLabel(pay, money){
    pay = s(pay);
    if(pay === 'free') return '免费';
    if(pay === 'vip') return 'VIP';
    if(pay === 'money') return money ? (money + '金币') : '金币';
    return '';
  }
  function card(it){
    if(!it) return null;
    var vid = s(it.id);
    if(!vid) return null;
    if(discovery && discovery.remember) discovery.remember(it);
    var parts = [];
    if(it.duration) parts.push(s(it.duration));
    if(it.click) parts.push(/播放$/.test(s(it.click)) ? s(it.click) : (s(it.click) + '播放'));
    var pl = payLabel(it.pay_type, it.money);
    if(pl) parts.push(pl);
    return {
      id: vid,
      title: s(it.name || it.title || vid),
      pic: pic(it.img || ''),
      thumb: preview(it.img || ''),
      desc: parts.join(' · '),
      url: 'hiker://page/work?rule=&simple=true&vid=' + encodeURIComponent(vid)
    };
  }
  function upCard(u){
    if(!u || !u.id) return null;
    var uid = s(u.id);
    var name = s(u.nickname || u.username || u.name || uid);
    var head = s(u.headico || u.avatar || '');
    return {
      id: uid,
      isUp: true,
      title: 'UP·' + name,
      pic: pic(head),
      desc: 'UP 主 · 点击查看全部作品',
      url: discovery && discovery.upLink ? discovery.upLink(uid, name, head) : ('hiker://page/work?rule=&simple=true&hid=' + encodeURIComponent(uid))
    };
  }

  /* ---------------- Playback (v38 PlayAll / PlayEp / PlayPost) ---------------- */
  function _packLines(links, wantIdx){
    var urls = [], names = [], i, u0, nm;
    for(i = 0; i < links.length; i++){
      if(!links[i]) continue;
      u0 = absMedia(links[i].m3u8_url || links[i].hevc_url || '');
      if(u0 && /^https?:\/\//i.test(u0)){
        urls.push(u0);
        names.push(s(links[i].name || ('线路' + (i + 1))));
      }
    }
    if(!urls.length) return '';
    var idx = parseInt(wantIdx, 10);
    if(!isNaN(idx) && idx >= 0 && idx < urls.length){
      if(idx > 0){
        u0 = urls.splice(idx, 1)[0];
        nm = names.splice(idx, 1)[0];
        urls.unshift(u0);
        names.unshift(nm);
      }
    }
    if(urls.length === 1) return urls[0] + '#isVideo=true#';
    return JSON.stringify({ urls: urls, names: names });
  }
  function play(vid, idx){
    try{ _init(); }catch(e){}
    vid = trim(s(vid));
    if(!vid) return 'toast://缺少作品编号';
    var d = _api('txapi/movie/detail', { id: vid });
    if(!d) return 'toast://该集暂无法播放（可能为VIP专享）';
    var links = Array.isArray(d.play_links) ? d.play_links : [];
    if(!links.length) return 'toast://该作品无播放线路';
    var packed = _packLines(links, idx);
    return packed || 'toast://线路地址为空';
  }
  function playAll(vid){ return play(vid, -1); }
  function playEp(vid, lid){
    try{ _init(); }catch(e){}
    vid = trim(s(vid));
    lid = trim(s(lid));
    if(!vid || !lid) return 'toast://缺少集数编号';
    var d = _api('txapi/movie/detail', { id: vid, lid: lid }) || {};
    var links = Array.isArray(d.play_links) ? d.play_links : [];
    var packed = _packLines(links, -1);
    if(packed) return packed;
    var st = d.short || {}, ls = s(st.link_status);
    if(ls === 'locked' || ls === 'vip'){
      return 'toast://该集需 VIP 解锁' + (st.tier_name ? ('（' + st.tier_name + '）') : '');
    }
    return 'toast://该集暂无播放地址';
  }
  function playPost(pid, idx){
    try{ _init(); }catch(e){}
    pid = trim(s(pid));
    if(!pid) return 'toast://缺少帖子编号';
    var d = _api('txapi/post/detail', { id: pid });
    if(!d) return 'toast://帖子详情获取失败，请重试';
    var vids = Array.isArray(d.videos) ? d.videos : [];
    var i = parseInt(idx, 10);
    if(isNaN(i) || i < 0 || i >= vids.length) i = 0;
    if(!vids.length) return 'toast://该帖无视频';
    var u = absMedia(vids[i].url || '');
    if(!u || !/^https?:\/\//i.test(u)) return 'toast://视频地址为空';
    return u + '#isVideo=true#';
  }
  function playLazy(id, lineIdx){
    return $(EMPTY + '#noLoading#').lazyRule(function(vid, idx){
      try{ return $.require('tx').play(vid, idx); }catch(e){ return 'toast://播放失败：' + String(e && e.message || e); }
    }, s(id), Number(lineIdx === undefined ? -1 : lineIdx));
  }
  function playEpLazy(vid, lid){
    return $(EMPTY + '#noLoading#').lazyRule(function(v, l){
      try{ return $.require('tx').playEp(v, l); }catch(e){ return 'toast://播放失败：' + String(e && e.message || e); }
    }, s(vid), s(lid));
  }
  function playPostLazy(pid, idx){
    return $(EMPTY + '#noLoading#').lazyRule(function(p, i){
      try{ return $.require('tx').playPost(p, i); }catch(e){ return 'toast://播放失败：' + String(e && e.message || e); }
    }, s(pid), Number(idx || 0));
  }

  /* ---------------- Detail Sub-pages (Album / Post / Movie / Short) ---------------- */
  function _albumDetail(id){
    try{
      var d = _api('txapi/album/detail', { id: s(id) }) || {};
      var pics = Array.isArray(d.images) ? d.images : [];
      var name = s(d.title || d.name || ('写真 ' + id));
      setPageTitle(name);
      var cover = s(d.img || d.cover || (pics.length ? (pics[0].url || pics[0].img || '') : ''));
      var meta = [];
      if(pics.length) meta.push('共 ' + pics.length + ' 张');
      if(d.click) meta.push(s(d.click) + '浏览');
      var pl = payLabel(d.pay_type, d.money);
      if(pl) meta.push(pl);
      var rows = [{
        title: name, desc: meta.join(' · '),
        pic_url: pic(cover), col_type: 'movie_1_vertical_pic_blur', url: EMPTY
      }];
      var i, u;
      for(i = 0; i < pics.length; i++){
        u = s(pics[i] && (pics[i].url || pics[i].img || pics[i]));
        if(!u) continue;
        rows.push({ title: '', pic_url: pic(u), col_type: 'pic_1_full', url: EMPTY });
      }
      if(rows.length <= 1){
        rows.push({ title: '未解析到图片，请下拉刷新重试', col_type: 'text_1', url: EMPTY });
      }
      setResult(rows);
    }catch(e){
      setResult([{ title: '写真详情加载失败：' + s(e && e.message || e), desc: '请下拉刷新重试', col_type: 'text_1', url: EMPTY }]);
    }
  }
  function _postDetail(id){
    try{
      var d = _api('txapi/post/detail', { id: s(id) }) || {};
      var actor = d.actor || {};
      var title = trim(s(d.title));
      var txt = trim(s(d.content).replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' '));
      if(!title) title = txt.substr(0, 40) || ('帖子 ' + id);
      setPageTitle(title);
      var meta = [];
      if(actor.nickname) meta.push('@' + s(actor.nickname));
      if(d.created_at) meta.push(s(d.created_at));
      if(d.love) meta.push(s(d.love) + '赞');
      if(d.comment) meta.push(s(d.comment) + '评');
      var pics = Array.isArray(d.images) ? d.images : [];
      var vids = Array.isArray(d.videos) ? d.videos : [];
      var cover = '';
      if(vids.length && vids[0] && vids[0].img) cover = s(vids[0].img);
      else if(pics.length) cover = s(pics[0] && (pics[0].url || pics[0].img || pics[0]));
      else cover = s(actor.headico || '');
      var rows = [{
        title: title, desc: meta.join(' · '),
        pic_url: pic(cover), col_type: 'movie_1_vertical_pic_blur', url: EMPTY
      }];
      if(txt) rows.push({ title: txt.substr(0, 3000), col_type: 'long_text', url: EMPTY });
      var j, lazy, i, u;
      for(j = 0; j < vids.length; j++){
        lazy = playPostLazy(id, j);
        if(vids[j] && vids[j].img){
          rows.push({
            title: '', desc: '▶ 点击播放视频' + (vids.length > 1 ? (' ' + (j + 1)) : ''),
            pic_url: pic(vids[j].img), col_type: 'pic_1_full', url: lazy
          });
        }
        rows.push({
          title: '▶ 播放视频' + (vids.length > 1 ? (' ' + (j + 1)) : ''),
          col_type: 'text_center_1',
          url: lazy,
          extra: { backgroundColor: '#22D64269', lineVisible: false }
        });
      }
      for(i = 0; i < pics.length; i++){
        u = s(pics[i] && (pics[i].url || pics[i].img || pics[i]));
        if(!u) continue;
        rows.push({ title: '', pic_url: pic(u), col_type: 'pic_1_full', url: EMPTY });
      }
      if(rows.length <= 1){
        rows.push({ title: '未解析到内容，请下拉刷新重试', col_type: 'text_1', url: EMPTY });
      }
      setResult(rows);
    }catch(e){
      setResult([{ title: '帖子详情加载失败：' + s(e && e.message || e), desc: '请下拉刷新重试', col_type: 'text_1', url: EMPTY }]);
    }
  }
  function _episodes(d){
    var out = [], groups = (d && Array.isArray(d.links)) ? d.links : [], gi0, its, i;
    for(gi0 = 0; gi0 < groups.length; gi0++){
      its = (groups[gi0] && Array.isArray(groups[gi0].items)) ? groups[gi0].items : [];
      for(i = 0; i < its.length; i++){
        if(its[i] && its[i].id) out.push(its[i]);
      }
    }
    return out;
  }

  /* ---------------- Pages ---------------- */
  function home(){
    try{ _init(); }catch(e){}
    var pg = 1;
    try{ pg = Math.max(1, parseInt(typeof MY_PAGE === 'undefined' ? 1 : MY_PAGE, 10) || 1); }catch(e){}
    if(pg > 1){ setResult([]); return; }
    setPageTitle('糖心');
    var blocks = _api('txapi/movie/navBlock', { id: '1', page: 1 });
    var sections = [], i, b, valid, j, it;
    if(Array.isArray(blocks)){
      for(i = 0; i < blocks.length; i++){
        b = blocks[i];
        if(isAdBlock(b) || !Array.isArray(b.items)) continue;
        valid = [];
        for(j = 0; j < b.items.length; j++){
          it = b.items[j];
          if(isAdItem(it) || s(it.type) !== 'video' || !it.id || !it.name) continue;
          valid.push(card(it));
        }
        if(valid.length){
          sections.push({
            title: s(b.name || '推荐'),
            url: discovery ? discovery.blockLink(b) : EMPTY,
            items: valid
          });
        }
      }
    }
    shelf.homeRows({ navs: navs(), sections: sections });
  }
  function search(query){
    try{ _init(); }catch(e){}
    var kw = decodeQueryVal(query);
    if(!kw){ try{ if(typeof MY_KEYWORD !== 'undefined' && MY_KEYWORD) kw = decodeQueryVal(MY_KEYWORD); }catch(e){} }
    if(!kw) kw = readParam('kw') || readParam('s') || readParam('word') || readParam('q');
    if(!kw){ setResult([]); return; }
    var pg = 1;
    try{ pg = Math.max(1, parseInt(typeof MY_PAGE === 'undefined' ? 1 : MY_PAGE, 10) || 1); }catch(e){}
    if(pg === 1) setPageTitle('搜索 · ' + kw);
    var items = [], i, it, uc;
    if(pg === 1){
      try{
        var upRes = _api('txapi/search/up', { page: 1, keywords: kw });
        var upArr = Array.isArray(upRes) ? upRes : (upRes && Array.isArray(upRes.data) ? upRes.data : []);
        for(i = 0; i < upArr.length && i < 6; i++){
          uc = upCard(upArr[i]);
          if(uc) items.push(uc);
        }
      }catch(eUp){}
    }
    var res = _api('txapi/search/movie', { keywords: kw, page: pg, page_size: 24 });
    var arr = Array.isArray(res) ? res : (res && Array.isArray(res.data) ? res.data : []);
    for(i = 0; i < arr.length; i++){
      it = arr[i];
      if(isAdItem(it) || !it.id || !it.name || it.type === 'user' || !it.duration) continue;
      items.push(card(it));
    }
    shelf.results({ items: items });
  }
  function browse(spec){
    try{ _init(); }catch(e){}
    if(discovery && discovery.browse){
      discovery.browse(spec, {
        api: _api, navs: navs, facets: facets, card: card, pic: pic, preview: preview
      });
    } else {
      setResult([{ title: '分类组件未就绪', col_type: 'text_1', url: EMPTY }]);
    }
  }
  function detail(idArg){
    try{ _init(); }catch(e){}
    var v = trim(s(idArg));
    var aid = !v ? readParam('aid') : '';
    var pid = !v ? readParam('pid') : '';
    var hid = !v ? readParam('hid') : '';
    if(!v) v = readParam('vid');
    if(aid){ _albumDetail(aid); return; }
    if(pid){ _postDetail(pid); return; }
    if(v.indexOf('al#') === 0){ _albumDetail(v.substr(3)); return; }
    if(v.indexOf('pa#') === 0){ _postDetail(v.substr(3)); return; }
    if(hid.indexOf('al#') === 0){ _albumDetail(hid.substr(3)); return; }
    if(hid.indexOf('pa#') === 0){ _postDetail(hid.substr(3)); return; }
    if(v.indexOf('u#') === 0){ hid = v.substr(2); v = ''; }
    if(hid && !v){
      browse({ kind: 'up', id: hid, title: 'UP 主作品', filter: {} });
      return;
    }
    if(!v){
      setResult([{ title: '缺少作品编号', col_type: 'text_1', url: EMPTY }]);
      return;
    }
    var vid = v.indexOf('v#') === 0 ? v.substr(2) : v;
    var d = _api('txapi/movie/detail', { id: vid });
    if(!d){
      setResult([{ title: '作品详情加载失败', desc: '请检查网络或点击重新加载', col_type: 'text_1', url: EMPTY }]);
      return;
    }
    var vid0 = s(d.id || vid);
    var title = s(d.name || vid0);
    setPageTitle(title);
    var meta = [];
    if(d.duration) meta.push(s(d.duration));
    if(d.click) meta.push(/播放$/.test(s(d.click)) ? s(d.click) : (s(d.click) + '播放'));
    var pl = payLabel(d.pay_type, d.money);
    if(pl) meta.push(pl);
    var entry = {
      thumb: preview(d.img || ''),
      type: 'v',
      id: vid0,
      title: title,
      pic: s(d.img || '').split('?')[0],
      desc: meta.join(' · ')
    };
    var ctx = discovery ? discovery.context(d, _api, card) : null;
    var rows = [];
    shelf.poster(rows, {
      entry: entry,
      discovery: ctx,
      poster: { title: title, pic: pic(d.img || ''), desc: meta.join(' · '), url: playLazy(vid0, -1) }
    });
    shelf.toolbar(rows, entry);

    var links = Array.isArray(d.play_links) ? d.play_links : [];
    var eps = _episodes(d);
    if(links.length){
      rows.push({
        title: '▶ 立即播放' + (links.length > 1 ? (' · 共 ' + links.length + ' 条线路') : ''),
        url: playLazy(vid0, -1),
        col_type: 'text_center_1',
        extra: { backgroundColor: '#22D64269', lineVisible: false }
      });
      var li;
      for(li = 0; li < links.length; li++){
        rows.push({
          title: s(links[li].name || ('线路' + (li + 1))),
          url: playLazy(vid0, li),
          col_type: 'scroll_button',
          extra: { backgroundColor: li === 0 ? '#22D64269' : '#0F808080', lineVisible: false }
        });
      }
      rows.push({ col_type: 'line_blank' });
    } else if(eps.length <= 1){
      rows.push({ title: '暂无可用播放线路', desc: '可尝试返回刷新或切换线路', col_type: 'text_1', url: EMPTY });
    }

    if(eps.length > 1){
      shelf.episodeTitle(rows, { entry: entry, lines: [{ episodes: eps }] });
      var ei, ep, lk;
      for(ei = 0; ei < eps.length; ei++){
        ep = eps[ei];
        lk = s(ep.status) === 'locked';
        rows.push({
          title: s(ep.name || ('第' + (ei + 1) + '集')) + (lk ? ' 🔒' : ''),
          url: playEpLazy(vid0, ep.id),
          col_type: 'text_2',
          extra: { lineVisible: false }
        });
      }
      rows.push({ col_type: 'line_blank' });
    }

    var descText = s(d.description || d.desc || d.intro || '');
    if(eps.length > 1 && d.links_tips){
      descText = (descText ? (descText + '\n\n') : '') + s(d.links_tips);
    }
    if(descText) shelf.intro(rows, { entry: entry, intro: descText });
    if(discovery && discovery.recommend) discovery.recommend(rows, ctx);
    setResult(rows);
  }
  function selftest(){
    setPageTitle('糖心自检');
    _migrateCache();
    var tok = _token();
    var info = _info();
    var blocks = _api('txapi/movie/navBlock', { id: '1', page: 1 });
    var validBlocks = 0, adBlocks = 0, i;
    if(Array.isArray(blocks)){
      for(i = 0; i < blocks.length; i++){
        if(isAdBlock(blocks[i])) adBlocks++;
        else validBlocks++;
      }
    }
    setResult([
      { title: '引擎版本：' + ENGINE_VER + '（免原包独立版）', col_type: 'text_1', url: EMPTY },
      { title: '当前线路：' + _host(), col_type: 'text_1', url: EMPTY },
      { title: 'Box Token：' + (tok ? ('已获取（' + tok.length + '位）') : '未获取'), col_type: 'text_1', url: EMPTY },
      { title: '配置版本：' + (info && info.version ? ('v' + info.version) : '未拉取'), col_type: 'text_1', url: EMPTY },
      { title: '首页区块：有效 ' + validBlocks + ' 个（已过滤广告块 ' + adBlocks + ' 个）', col_type: 'text_1', url: EMPTY },
      { title: '图片模式：' + (gi('tx_img', 'aes') === 'raw' ? '原图直连' : 'AES 解密'), col_type: 'text_1', url: EMPTY }
    ]);
  }
  function diag(){
    setPageTitle('糖心网络诊断');
    _migrateCache();
    setResult([
      { title: '独立引擎：已启用（' + ENGINE_VER + '，无需原版第 34 版）', col_type: 'text_1', url: EMPTY },
      { title: '活跃域名：' + _host(), col_type: 'text_1', url: EMPTY },
      { title: '接口镜像：' + HOSTS.length + ' 条', col_type: 'text_1', url: EMPTY },
      { title: 'Box 节点：' + BOX_HOSTS.length + ' 条', col_type: 'text_1', url: EMPTY },
      { title: '最近状态：via=' + _LAST.via + ' code=' + _LAST.code + ' bytes=' + _LAST.bytes + (_LAST.err ? (' err=' + _LAST.err) : ''), col_type: 'text_1', url: EMPTY },
      { title: '图片模式：' + (gi('tx_img', 'aes') === 'raw' ? '直连' : 'AES 解密'), col_type: 'text_1', url: EMPTY }
    ]);
  }

  return {
    home: home,
    search: search,
    browse: browse,
    detail: detail,
    play: play,
    playAll: playAll,
    playEp: playEp,
    playPost: playPost,
    api: _api,
    navs: navs,
    facets: facets,
    card: card,
    pic: pic,
    preview: preview,
    selftest: selftest,
    diag: diag,
    HOSTS: HOSTS,
    BOX_HOSTS: BOX_HOSTS,
    PLAY_UA: PLAY_UA,
    IMG_KEY: IMG_KEY,
    decodeQueryVal: decodeQueryVal,
    isAdBlock: isAdBlock,
    isAdItem: isAdItem
  };
});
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
      var name=safe(typeof x==='string'?x:x.name).replace(/^#+\s*/,'').trim(),key=id(x.id);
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
      if(!x || !id(x.id) || id(x.id)===skip || !x.name || x.type==='ad' || x.type==='app' || x.type==='image' || x.type==='user' || (arr(x.ad_items).length>0) || seen['#'+x.id])return;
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
      button(d,t.title,linkTo(spec('list',t.title,t.id || t.title,t.filter)));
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
    var channels=[],shorts=[],albums=[],posts=[],darks=[],seen={};
    function add(a,s,ns){
      var k=s.title.replace(/[\s\u200b]/g,'');
      if(!k || seen[ns+k])return;
      seen[ns+k]=1;a.push(s);
    }
    arr(navs).forEach(function(x){
      var parts=String(x.id).split('#'),kind=parts[0],key=parts[1];
      if(!key || key==='-1' || (!isNaN(Number(key)) && Number(key)<0))return;
      if(kind==='mv' || kind==='nf'){
        if(String(x.title).indexOf('专属·')===0)add(darks,spec(kind,String(x.title).replace(/^专属·/,''),key),'d');
        else add(channels,spec(kind,x.title,key),'m');
      }
      if(kind==='sh')add(shorts,spec('list',String(x.title).replace(/^短剧·/,''),'sh'+key,{position:'short',cat_id:key}),'s');
      if(kind==='al')add(albums,spec('al',String(x.title).replace(/^写真·/,'') || '写真',key),'a');
      if(kind==='pa')add(posts,spec('pa',String(x.title).replace(/^社区·/,'') || '社区',key),'p');
    });
    // Fallbacks from txvlog-base-engine CAT_CH, HOME_LIST and SHORT_CATS.
    [['精选',1],['最新',2],['原创',5],['尤物圈',11],['自制',7],['热门',6],['网黄',4],['AV',9],['实时热点',12],['人妻',13],['极致SM',15],['色播名场面',17]].forEach(function(x){
      if(!channels.some(function(y){return y.id===String(x[1]);}))add(channels,spec('mv',x[0],x[1]),'m');
    });
    [['免费',{pay_type:'free'}],['典藏',{order:'favorite'}],['国产',{tag_id:'240'}],['动漫',{tag:'动漫'}],['福利姬',{cat_id:'118'}]].forEach(function(x){add(channels,spec('list',x[0],x[0],x[1]),'m');});
    [['糖心原创','165'],['连载作品','upd0'],['单体作品','164'],['AI漫剧','166']].forEach(function(x){
      if(!shorts.some(function(y){return y.id==='sh'+x[1];}))add(shorts,spec('list',x[0],'sh'+x[1],x[1]==='upd0'?{position:'short',update_status:'0'}:{position:'short',cat_id:x[1]}),'s');
    });
    return {channels:channels,shorts:shorts,albums:albums,posts:posts,darks:darks};
  }
  function grid(d,list){
    list.forEach(function(s){d.push({title:s.title,col_type:'text_4',url:linkTo(s)});});
    d.push({col_type:'line_blank'});
  }
  function nav(d,navs){
    var g=groups(navs);
    grid(d,[spec('directory','全分类'),spec('users','糖女郎'),spec('rank','排行榜'),spec('shorts','短剧')]);
    button(d,'社区',g.posts.length?linkTo(g.posts[0]):linkTo(spec('community','社区图文')),pink);
    button(d,'Vlog',linkTo(spec('list','Vlog','vl',{short:'y'})),jade);
    button(d,'写真',g.albums.length?linkTo(g.albums[0]):linkTo(spec('al','写真','0')));
    if(g.darks.length)button(d,'专属',linkTo(g.darks[0]));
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
        if(g.darks.length){heading(d,'专属');grid(d,g.darks);}
        if(g.albums.length){heading(d,'写真');grid(d,g.albums);}
        if(g.posts.length){heading(d,'社区');grid(d,g.posts);}
        if(kind==='directory')button(d,'刷新分类',lazy('reset',''));
      }
      setResult(d);return;
    }
    if(kind==='al'){
      var af=engine.facets?engine.facets(s.id,'album'):{},aopts=arr(af.filters);
      var aidx=choices(d,k,aopts.map(function(x,i){return [String(i),x.name||'默认'];}),'0',first);
      var aq=filter((aopts[Number(aidx)]||{}).filter);
      aq.page=pg;if(!aq.position)aq.position='normal';
      var albumsList=rows(engine.api('txapi/search/album',aq));
      albumsList.forEach(function(al){
        if(!al || al.type==='app' || al.type==='ad' || arr(al.ad_items).length || !id(al.id))return;
        d.push({title:safe(al.title || al.name || '写真'),desc:safe(al.click?al.click+'浏览':'查看写真'),
          col_type:'movie_'+cols(),pic_url:engine.pic(al.img || ''),
          url:'hiker://page/work?rule=&simple=true&aid='+encodeURIComponent(id(al.id))});
        count++;
      });
    } else if(kind==='community' || kind==='pa' || kind==='post'){
      if(kind==='post'){
        if(first){
          var post=engine.api('txapi/post/detail',{id:s.id});
          if(post){
            var author=profile(post.actor);
            if(author)detail(d,{creator:author,tags:[]});
            heading(d,post.title || '社区动态');
            if(post.content)d.push({title:String(post.content).replace(/<br\s*\/?>/gi,'\n').replace(/<\/p>/gi,'\n').replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').trim(),col_type:'long_text',url:empty});
            arr(post.videos).forEach(function(v,vi){
              var pLazy=$(empty+'#noLoading#').lazyRule(function(pid,idx){
                try{return $.require('tx').playPost(pid,idx);}catch(e){return 'toast://'+e;}
              },String(s.id),vi);
              if(v && v.img)d.push({pic_url:engine.pic(v.img),img:engine.pic(v.img),desc:'▶ 点击播放视频',col_type:'pic_1_full',url:pLazy});
              d.push({title:'▶ 播放视频'+(post.videos.length>1?' '+(vi+1):''),col_type:'text_center_1',url:pLazy,extra:{backgroundColor:'#22D64269',lineVisible:false}});
            });
            arr(post.images).forEach(function(x){
              var image=engine.pic(x.url || x.img || x);
              if(image)d.push({pic_url:image,img:image,col_type:'pic_1_full',url:empty});
            });
            count++;
          }
        }
      } else {
        var pq={};
        if(kind==='pa'){
          var pf=engine.facets?engine.facets(s.id,'post'):{},popts=arr(pf.filters);
          var pidx=choices(d,k,popts.map(function(x,i){return [String(i),x.name||'默认'];}),'0',first);
          pq=filter((popts[Number(pidx)]||{}).filter);
          if(!pq.position)pq.position='normal';
        } else {
          var by=choices(d,k,[['new','最新动态'],['hot','热门'],['love','获赞最多']],'new',first);
          pq={order:by};
        }
        pq.page=pg;pq.page_size=24;
        var posts=rows(engine.api('txapi/search/post',pq));
        posts.forEach(function(p){
          if(!p || p.type==='app' || p.type==='ad' || arr(p.ad_items).length || !id(p.id))return;
          var title=safe(p.title || String(p.content || '').replace(/<[^>]*>/g,'').slice(0,40) || '社区动态');
          var img=arr(p.images)[0] || (arr(p.videos)[0] && arr(p.videos)[0].img) || (p.actor && p.actor.headico) || '';
          d.push({title:title,desc:safe((p.actor||{}).nickname || p.created_at || '查看图文'),
            col_type:img?'movie_1_left_pic':'text_1',pic_url:engine.pic(img.url || img.img || img),
            url:linkTo(spec('post','社区图文',p.id))});
          count++;
        });
      }
    } else if(kind==='mv'){
      var blocks=rows(engine.api('txapi/movie/navBlock',{id:s.id,page:pg}));
      blocks.forEach(function(b){
        if(!b || id(b.id)==='-1' || id(b.id)==='-3' || (!isNaN(Number(b.id)) && Number(b.id)<0) || /^(?:广告|小方块|推荐应用|福利推荐|应用推荐)$/i.test(String(b.name || '').trim()))return;
        var videos=arr(b.items).filter(function(x){return x && x.type==='video' && id(x.id) && x.name;}),users=arr(b.items).filter(function(x){return x && x.type==='user';});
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
    (data.items || []).forEach(function(it){
      if(it && it.isUp && it.url && it.title){
        d.push({title:safe(it.title),desc:safe(it.desc),pic_url:it.pic || '',
          url:it.url,col_type:'movie_1_left_pic',extra:{lineVisible:false}});
      } else card(d,it);
    });
    if (first && !d.length) d.push({title:'未找到相关内容',desc:'换个关键词再试',col_type:'text_1',url:empty});
    setResult(d);
  }

  var shelfApi = {
    home:function(){run(false);},
    search:function(){run(true);},
    detail:function(v){tx.detail(v);},
    browse:function(s){tx.browse(s);},
    play:function(id,i){return tx.play(id,i);},
    playAll:function(id){return tx.playAll(id);},
    playEp:function(vid,lid){return tx.playEp(vid,lid);},
    playPost:function(pid,idx){return tx.playPost(pid,idx);},
    selftest:function(){tx.selftest();},
    diag:function(){tx.diag();},
    discovery:discovery,thumb:showcase.thumb,poster:poster,episodeTitle:episodeTitle,intro:intro,heading:heading,toolbar:toolbar,library:library,settings:settings,act:act,card:card,
    results:results,homeRows:homeRows
  };
  var tx = createEngine({showcase:showcase,discovery:discovery,shelf:shelfApi});
  shelfApi.tx = tx;
  function run(search) {
    try {
      if (!tx || typeof tx.home!=='function') throw Error('engine');
      if(search) tx.search(); else tx.home();
    } catch(e) {
      var rows=[{title:'页面加载失败',
        desc:'请检查网络并重新加载，或在设置中清理线路缓存：'+String(e && e.message || e),
        col_type:'text_1',url:empty}];
      button(rows,'重新加载',lazy('reload',''),pink);
      button(rows,'设置','hiker://page/settings');
      setResult(rows);
    }
  }
  return shelfApi;
})()
