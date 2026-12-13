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
    if (k==='pick') putMyVar('tx34.pick',String((parseInt(getMyVar('tx34.pick','0'),10) || 0)+1));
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
      url:it.url,col_type:'movie_'+(n || cols())});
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
      card(d,{title:it.title,pic:pic,desc:it.desc,url:'hiker://empty?'+(it.type==='u'?'hid':'vid')+'='+encodeURIComponent(it.id)+'@rule=js:$.require("tx").detail()'});
    });
    setResult(d);
  }
  function toolbar(d,x) {
    if (!x || !x.id) return;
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
    button(d,'收藏 '+load('fav').length,link('fav'),pink);
    button(d,'稍后看',link('later'));
    button(d,'关注',link('up'));
    button(d,'足迹',link('seen'));
    button(d,'设置','hiker://page/settings');
    d.push({col_type:'line_blank'});
    ui.navs(d,[{title:'精选',id:''}].concat(data.navs || []),'');
    var count=0;
    var picks = ((data.sections || [])[0] || {}).items || [];
    if (picks.length && getItem('tx34.hero','1')==='1') {
      var idx = Math.abs(Number(getMyVar('tx34.pick','0')) || 0) % picks.length;
      var hero = picks[Math.floor(idx)];
      if (hero && hero.pic && hero.url) {
        heading(d,'今日精选 · 换一部',lazy('pick',''));
        d.push({title:safe(hero.title),desc:safe(hero.desc),img:hero.pic,pic_url:hero.pic,
          col_type:'pic_1_card',url:hero.url});
        d.push({col_type:'line_blank'});
      }
    }
    (data.sections || []).forEach(function(sec){
      var items=(sec.items || []).filter(function(x){return x && x.url && x.title;});
      if (!items.length) return;
      heading(d,sec.title,sec.url);
      var n=count++===0?2:cols();
      items.slice(0,n*3).forEach(function(it){card(d,it,n);});
      d.push({col_type:'line_blank'});
    });
    if (!count) d.push({title:'推荐暂时不可用',desc:'点此重试，或在设置中重新选线',col_type:'text_1',url:lazy('reload','')});
    setResult(d);
  }
  function results(data) {
    var d=[],first=Number(MY_PAGE || 1)<=1;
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
      replace('function search() {','function search(query) {');
      block("var kw = '';","var pg = parseInt(MY_PAGE",
        "var kw = String(query || (typeof MY_KEYWORD !== 'undefined' && MY_KEYWORD) || getParam('kw') || '').trim(); if (!kw) { setResult([]); return; }");
      replace("if (!v) { setError('缺少资源ID'); return; }","if (!v) { setResult([{title:'缺少作品编号',col_type:'text_1',url:'hiker://empty'}]); return; }");
      replace("poster: { title: d.name","entry:{type:'v',id:vid0,title:d.name || vid0,pic:String(d.img || '').split('?')[0],desc:meta.join(' · ')}, poster: { title: d.name");
      replace("poster: { title: 'UP·'","entry:{type:'u',id:String(hid),title:nick || hid,pic:String(head || '').split('?')[0],desc:total+' 部作品'}, poster: { title: 'UP·'");
      replace("d.push({ title: it.title, pic_url: it.pic, desc: it.desc || '', url: it.url, col_type: 'movie_3' });","$.require('shelf').card(d,it);");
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
      block('UI.rndColor =','UI.hi =',"UI.rndColor = function(){ return '#D64269'; };");
      block('UI.sectionTitle =','UI.renderDetail =',[
        "var shelf=$.require('shelf');",
        "UI.sectionTitle=function(d,t,icon,url){ shelf.heading(d,t,url); };",
        "UI.renderHome=function(data){ shelf.homeRows(data,UI); };",
        "UI.renderSearch=shelf.results;"
      ].join('\n'));
      replace("p.pic ? p.pic + '@Referer=' + (data.referer || '') : ''","p.pic || ''");
      replace("p.pic ? p.pic + '#.jpg#' : 'javascript:;'","p.url || 'hiker://empty'");
      replace('if (data.intro) UI.setDesc(d, data.intro, 60);',"shelf.toolbar(d,data.entry); if (data.intro) shelf.intro(d,data);");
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
    intro:intro,heading:heading,toolbar:toolbar,library:library,settings:settings,act:act,card:card,
    results:results,homeRows:homeRows,hashes:hashes};
})()
