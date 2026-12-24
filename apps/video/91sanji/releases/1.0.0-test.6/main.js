// 91三级片 · local-first ES5. All navigation is generated here, never taken from remote script.
(function(){
  var base='https://91sanji.com', empty='hiker://empty', accent='#BD570B', ink='#292522';
  var icons={"follow":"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","settings":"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","actor":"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","fav":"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","later":"iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAIEklEQVR4nO2d2VMURxzH+y/iKedo7mRzewLCLooHHijsLggIAiIsCqLs4oHXcqzgfcMImKgVK6mUD6GSivFhE32LppI8JJmXVCpVW52ayfTPnnZvdn602t+q7+tqfb5bw2z37yBNh28R5sbBm+CGQzcsbz34Obj+wGfguv3XwcGBGXAgMg32h6fAtf3XLNfs08Fb9k6CN/dNgKv3XAVv6r0C3thzGbxh9yXL63ddBFd1XwCvC50Hr+06B17TeRa8eucZcGXHacurdpwCr2w/Ca5oGwf7WsfA3u0nwOUtMXBZ86jlFdtGwKVNw+CSxiHLCv48wocAFPz5gV/cECWFhO8JRKZD/vCU7g9Pxf3hKaO2/1qitv8ardmng7fsnQRv7psAV++5Ct7UewW8secyeMPuS5bX77oIruq+AF4XOg9e23UOvKbzLHj1zjPgyo7TllftOAVe2X4SXNE2bjpR0TZu+FrH4r7WMd3XOhbybj/hKQR8RwB5wtcCkeloIDJtBCLT1B+eApvgnwH4ln2tY2Dv9hPMRnlLLFreEtPyhQ8B5AFfCw7M6CZ05ucMPi1viYHLmkf1suZRLVf4y7ceJ/nAjwQHZqiCD/Atr9g2YjqSC3wIIEv4RcGBmVkFPyV8y6VNw7OlTcNF2cC3AsgSvic4MGMo+BnhMxsljUOeTPCX1R8j2cJPKPhZw6cljUOmE2YI6eBDABkeO+qbnzt8y8UNUaO4IVqUCr4VQIY/uOqZnz985tlU8JfWHSXqbcdd+HT51uOmI8ngQwAp3vMV/MLAt7ys/pgmwl8SPEJS/cJVP7IKC9+0LsJ3BCAcLyj4hYVveWndUY2HDwEIB2tRBd8V+KajPPzFgcMk2anm83iwhgGfLgkeMXj4jgC4I2UF3x34zB4GHwLgLlNCCr6r8OniwOEQg7/IP0jEmyxdwXcVvmmdwXcEYF8hxhV8V+GbjjP4EAB3h2so+K7Cp4v8gwaD/2ntISJeoD8Ld7gywzedYPAdAdjVCwq+u/AtM/gQAFc6ggpfFiHDhwA+qTlIxLod1G++LEKGTxl8CIArmkJ97MgiZPiUwbcCECrWUJ/5sggZPgTw8ZYDRCwXRP2DK4uQ4VMGHwLgajVR33ZkETJ8yuBbAQiFsqivmrIIGT4E8NHm/USsUkZ9z5dFyPApgw8BcCXiqD+yZBEyfMrgf1g9QMT6fNRfuLIIGT5l8B0B2I0RqMcLsggZPmXwIQCuMwX1bEcWIcOHAD7YFCFiWxDqwZosQoZPGXxHAHY/FuqppixChk8ZfAiAa4hDPVKWRcjwIYD3N4aJ2I2Iep4vi5DhUwbfEYDdBop6mSKLkOFTBh8C4PpwUW+yZBEyfAjAs6GfiE3QqNeIsggZPmXwHQHYHeiod7iyCBk+ZfAhAK79H/UCXRYhw4cA3lu/j4izF1CrF2QRMnzK4EMA3OAL1NIRWYQMnzL4VgDC1BHUuh1ZhAwfAni3ai8RR76gFk3JImT4lMGHALh5O6gVa7IIGT5l8K0AhGFHqOWCsggZPgTwzro+Ik6aQq3VlEXI8CmDDwFwY75QC2VlETJ8yuC/vXYPEWesoVYpyyJk+JTBdwRgD7dDLRGXRcjwKYMPAXDTBVHr82URMnwI4K01vUQc7YjaHCGLkOFTBt8RgD1TE7UzRRYhw6cMPgTADTVFbQuaq8LjNy0XKgAk+BDAm6t7iDhRFrUnK1/de/CIepuH4SarfNsQ/eH+ozkFgAifMviOAOxRvqgNcfkoNnEn5R3uyNWv8/pMZPiUwYcAuFnKqN2IuejR73/Rmp6zGS/Qq7tP0Ye//ZlzAIjwIYA3KncTcZA1aitotpr44vucS0eu3Pou689Hhk8ZfEcAlf9PEUftw82kv//5l7YPTuZdt9Oy/7L1GdkGgASfMvgQQOXjEe6oTdDp9NW39wtWsXb7mx8zBoAIHwJ4fdUuIs7PR+1AT6XI+K2Clwv2jV5P+e8hw6cMPgTALS9Abf8Xde/BL9TXMuJareby+iP07k8/pwwACT5l8K0AhM0RqLMXeMUm76BVKUcvfflEAIjwIYDXVnYTcW0H6uALyl4ve8+hl4hXdcTow1//sP4PyPApgw8BcDtTUKeOTN6+Ox/NEY5n/sUbs9jwKYNvBSAsrHmaRr7Mx01WIeBDAAsrQkTcFpRQ8F2Hn2DwIQBuVZOh4LsK37TB4C/wdRFxT1ZcwXcVPl1YEYoz+I4A7AVluoLvKnzTOoMPAXAb4kIKvqvw6QJfV4jB17ydRFzP51HwXYVv2sPgOwLgdiMaCr5r8A0ePgQgLKaMKviuwDcd5eG/Wr6TJNsKqin4rsCnmrdT4+E7AhC2guoKfsHh6yJ8CCDJSlZNwS8ofPj28/BfKesg6fbhRhT8gsGPJIPvCCDFPtxZBX/O8GdTwYcA0iwjLrIXUyr4+cE3NG9nUSr4L6/YQbLZBO2xF1Mq+LnBT2jeTk86+BBAFpugPfZiSgU/+29+RvhWADms4S6yF1Mq+Jmf+WkfO8wvlbaTnHeg24spFfwc33aSwYcActmBbm8F1ezdiAr+4x9ZSd/z08G3AsgDPr+SVbPX8xnPIXzDPtt54nghW/gvlrSRucAnwmJKj72kTLdXNRn2wpqnHX7CvkaM25cpIfFIOV/4EEAB4BN+PR+/J4tfWMNvjuBHuPOzlPmhpvx0QX7MFz9vhx98wXeg862gfE8W3xzBVynz5YJ83Q5/gc7fZBUC/gvFrUTBn0f4jgAUfHz4pv8DR6nKp8uQ52YAAAAASUVORK5CYII=","history":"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"}, pages=(function(){
// Pure native row builders. Bind trusted navigation/actions separately from remote data.
var HikerPages = (function () {
  'use strict';
  var EMPTY = 'hiker://empty';
  var layouts = {
    home:'text_2', film:'movie_2', comic:'movie_3', search:'movie_1', filter:'movie_2',
    ranking:'movie_1', favorites:'movie_2', history:'movie_1', settings:'text_1',
    repository:'text_1', sources:'text_1'
  };

  function plain(value) {
    return String(value == null ? '' : value).replace(/[\x00-\x1f]/g,' ')
      .replace(/</g,'＜').replace(/>/g,'＞').replace(/&/g,'＆');
  }

  function route(path, params, paged) {
    if (!/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(path)) throw Error('invalid page');
    var parts = ['rule='];
    Object.keys(params || {}).sort().forEach(function (key) {
      if (!/^[a-zA-Z][a-zA-Z0-9_]*$/.test(key) || /^(rule|p)$/i.test(key)) throw Error('reserved key');
      var value = params[key];
      if (typeof value !== 'string' && typeof value !== 'number') throw Error('invalid parameter');
      // Avoid substituting a literal fypage in business data.
      parts.push(key + '=' + encodeURIComponent(String(value)).replace(/fypage/g,'%66ypage'));
    });
    if (paged) parts.push('p=fypage');
    return 'hiker://page/' + path + '?' + parts.join('&');
  }

  function row(type, title, action) {
    return {col_type:type, title:plain(title), url:action || EMPTY};
  }
  function heading(title) {
    return {col_type:'rich_text',title:'<b>' + plain(title) + '</b>',
      extra:{textSize:16,lineSpacing:2},url:EMPTY};
  }
  function state(status, retry) {
    if (status === 'loading') return [row('text_center_1','加载中…')];
    if (status === 'empty') return [row('text_center_1','暂无内容')];
    if (status !== 'error') throw Error('unknown state');
    var rows = [row('long_text','暂时无法加载，请检查网络或数据源。')];
    if (retry) rows.push(row('text_center_1','重新加载',retry));
    return rows;
  }

  // The caller owns stable page instance IDs and the mapping to trusted actions.
  function filterRow(filters, selected, select) {
    var rows = filters.map(function (f) {
      return row('scroll_button',(f.id === selected ? '● ' : '') + f.title,select(f.id));
    });
    if (rows.length) rows.push({col_type:'line_blank'});
    return rows;
  }
  function list(kind, model, actions) {
    if (!Object.prototype.hasOwnProperty.call(layouts,kind)) throw Error('unknown layout');
    var page = Number(model.page);
    if (!(page > 0 && page <= 10000 && page % 1 === 0)) throw Error('invalid page');
    var rows = [], offset = model.offset || 0;
    if (page === 1) {
      if (model.heading) rows.push(heading(model.heading));
      if (kind === 'search') {
        if (!actions.submit) throw Error('missing submit');
        rows.push({col_type:'input',title:'搜索',desc:plain(model.hint || '输入关键词'),
          url:actions.submit,extra:{defaultValue:String(model.keyword || '')}});
      }
      if (kind === 'filter') {
        rows = rows.concat(filterRow(model.filters || [],model.selected,actions.select));
      }
    }
    if (model.status === 'error' || model.status === 'loading') return rows.concat(state(model.status,actions.retry));
    if (!Array.isArray(model.items)) throw Error('items required');
    if (model.status === 'stale') rows.push(row('text_1',actions.retry ? '离线缓存 · 点此重试' : '离线缓存',actions.retry));
    if (!model.items.length) return page === 1 ? rows.concat(state('empty')) : [];
    model.items.forEach(function (item,i) {
      var prefix = kind === 'ranking' ? (offset+i+1) + '  ' : '';
      if (kind === 'sources' && item.id === model.selected) prefix = '● ';
      var pic = actions.picture && actions.picture(item.id);
      var type = layouts[kind];
      if (!pic && /^movie_/.test(type)) type = 'text_1';
      var card = row(type,prefix+item.title,actions.open(item.id));
      if (item.desc) card.desc = plain(item.desc);
      if (pic && /^movie_/.test(type)) card.pic_url = pic;
      if (model.instance) card.extra = {id:elementId(model.instance,item.id)};
      rows.push(card);
    });
    return rows;
  }
  // Ordered display facts only. Keep source keys and click targets out of presentation.
  function mediaGrid(model, actions) {
    var columns = model.columns;
    if (columns !== 2 && columns !== 3) throw Error('invalid columns');
    var copy = {}, limit = columns === 3 ? 1 : 2;
    Object.keys(model).forEach(function (key) { copy[key] = model[key]; });
    if (Array.isArray(model.items)) copy.items = model.items.map(function (item) {
      var facts = [];
      (item.facts || []).forEach(function (value) {
        var fact = typeof value === 'string' ? value.trim() : '';
        if (fact && facts.length < limit && facts.indexOf(fact) < 0) facts.push(fact);
      });
      return {id:item.id, title:item.title, desc:facts.join(' · ')};
    });
    return list(columns === 3 ? 'comic' : 'film', copy, actions);
  }
  function elementId(instance,id) {
    if (typeof instance !== 'string' || typeof id !== 'string' || !/^[\w-]+$/.test(instance) || !/^[\w-]+$/.test(id)) throw Error('invalid row id');
    return 'tk.'+instance+'.'+id;
  }
  function patch(host,instance,id,title) {
    host.updateItem(elementId(instance,id),{title:plain(title)});
  }
  function detail(kind, item, actions) {
    if (['film','comic','novel'].indexOf(kind) < 0) throw Error('unknown detail');
    var rows = [], cover = actions.picture && actions.picture(item.id);
    if (kind === 'film' && cover) rows.push({col_type:'pic_1_full',pic_url:cover,url:actions.primary});
    var title = row(kind !== 'film' && cover ? 'movie_1_vertical_pic' : 'long_text',item.title);
    if (title.col_type === 'movie_1_vertical_pic') title.pic_url = cover;
    rows.push(title);
    if (item.meta) rows.push(row('text_1',item.meta));
    if (!actions.primary) throw Error('missing primary action');
    rows.push(row('text_center_1',kind === 'film' ? '立即播放' : '开始阅读',actions.primary));
    if (item.summary) rows.push(row('long_text',item.summary));
    if (item.parts && item.parts.length) {
      rows.push(heading(kind === 'film' ? '选集' : '章节'));
      item.parts.forEach(function (part) {
        rows.push(row(kind === 'film' ? 'text_3' : 'text_1',part.title,actions.open(part.id)));
      });
    }
    return rows;
  }
  return {list:list, filterRow:filterRow, mediaGrid:mediaGrid, detail:detail, route:route, patch:patch, state:state};
}());

return HikerPages;})(), banner=(function(){
  function key(s){
    var n=0;
    for(var i=0;i<s.length;i++)n=(31*n+s.charCodeAt(i))>>>0;
    return String(n);
  }
  function esc(t){return String(t||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  function slider(){
    var panels=document.querySelectorAll('article'),buttons=document.querySelectorAll('button'),n=panels.length;
    var cur=0,x=0,y=0,moved=false,hold=0;
    function go(i,manual){
      cur=(i+n)%n;
      for(var j=0;j<n;j++)panels[j].className=buttons[j].className=j===cur?'on':'';
      if(manual)hold=Date.now()+6500;
    }
    function bind(i){
      buttons[i].onclick=function(){go(i,true);};
      panels[i].onclick=function(){
        if(moved || cur!==i){moved=false;return;}
        var u='hiker://page/work?rule=91三级片&pick='+panels[i].getAttribute('data-id');
        var b=window.fy_bridge_app || window.fba;
        try{if(b && b.open){b.open(JSON.stringify({rule:'91三级片',title:'作品详情',url:u,group:'',col_type:'',findRule:'',preRule:'',extra:{}}));return;}}catch(ignore){}
        location.href=u;
      };
    }
    document.addEventListener('touchstart',function(e){x=e.touches[0].clientX;y=e.touches[0].clientY;moved=false;});
    document.addEventListener('touchend',function(e){
      var dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
      moved=Math.abs(dx)>15 || Math.abs(dy)>15;
      if(Math.abs(dx)>30 && Math.abs(dx)>Math.abs(dy))go(cur+(dx<0?1:-1),true);
    });
    for(var i=0;i<n;i++)bind(i);
    go(0,false);
    if(n>1)setInterval(function(){if(!document.hidden && Date.now()>hold)go(cur+1,false);},4600);
  }
  var style='*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}body{color:#fff;background:transparent;overflow:hidden;font:13px system-ui,sans-serif}'+
    'main{position:relative;overflow:hidden;height:222px;border-radius:20px;background:linear-gradient(110deg,#241e34,#135955 75%,#54bda0)}'+
    'article{position:absolute;inset:0;opacity:0;pointer-events:none;transition:opacity .55s}article.on{opacity:1;pointer-events:auto}'+
    'article:before{content:"91";position:absolute;right:-8px;top:-41px;font:bold italic 194px Arial;letter-spacing:-20px;color:#ffa44055;transform:rotate(-12deg)}article{background:radial-gradient(circle at 86% 25%,#894414,#261c14 56%,#141414)}article:nth-child(odd){background:radial-gradient(circle at 83% 20%,#823c33,#141414 68%)}article:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#141414fb 2%,#201a15ea 24%,#5d351392 54%,transparent 92%),linear-gradient(0deg,#1a142de6,transparent 64%)}'+
    'header,section,footer{position:absolute;z-index:1;left:18px}header{top:17px;display:flex;gap:7px;align-items:center;font-weight:750;font-size:18px;letter-spacing:2px}'+
    'header:before{content:"";border-left:4px solid #ffa440;height:16px;border-radius:3px;box-shadow:6px 0 #d06a14;margin-right:6px;transform:skew(-16deg)}'+
    'section{bottom:43px;width:76%}small{font-size:11px;color:#ffc5ac;font-weight:600;letter-spacing:1px}b{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere;font-size:21px;line-height:28px;margin:6px 0 7px;text-shadow:0 1px 8px #28142650}'+
    'span{font-size:11px;color:#ffe2b0}em{font-style:normal;position:absolute;right:15px;bottom:15px;z-index:1;color:#281c31;background:#ffac50;border-radius:20px;font-size:12px;padding:8px 14px;font-weight:650}'+
    'footer{bottom:8px;left:14px;display:flex}button{padding:12px 4px;border:none;background:none}button:after{content:"";display:block;width:5px;height:5px;background:#ffffff70;border-radius:8px}button.on:after{background:#ffa440;width:22px}';
  function render(items){
    var slides='',dots='';
    items.forEach(function(x,i){
      var label=x.category || (x.hot?'人气推荐':'本期精选');
      slides+='<article class="'+(i?'':'on')+'" data-id="'+key(x.path)+'"><section><small>'+esc(label)+'　/　0'+(i+1)+'</small><b>'+esc(x.title)+'</b><span>'+esc(x.score||'本期推荐')+'</span></section><em>查看详情 ›</em></article>';
      dots+='<button aria-label="第'+(i+1)+'项"></button>';
    });
    var doc='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+style+'</style><main><header>91三级片</header>'+slides+'<footer>'+dots+'</footer></main><script>('+slider.toString()+')();</script>';
    return {col_type:'x5_webview_single',url:'data:text/html;charset=utf-8,'+encodeURIComponent(doc),desc:'222&&list',extra:{showProgress:false,imgLongClick:false}};
  }
  render.key=key;
  return render;
})();
  function trim(s){return String(s==null?'':s).trim();}
  function plain(s,full){
    return hans(trim(s).replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&nbsp;/g,' ')
      .replace(/&quot;/g,'"').replace(/&#(?:x([a-f\d]+)|(\d+));/gi,function(_,h,n){
        var v=h?parseInt(h,16):Number(n);
        return v>31 && v<65536 && !(v>=55296 && v<=57343)?String.fromCharCode(v):' ';
      }).replace(/[<>]|‘‘’’|[\u200b-\u200f]/g,'').replace(/\s+/g,' ').trim().slice(0,full===true?undefined:200));
  }
  function attr(t,name){
    var m=String(t).match(new RegExp('\\s'+name+'\\s*=\\s*(?:"([^"]*)"|\\x27([^\\x27]*)\\x27|([^\\s>]+))','i'));
    return m?trim(m[1]||m[2]||m[3]).replace(/&amp;/g,'&'):'';
  }
  // OpenCC data 1.4.2, Apache-2.0. First alternatives, longest phrase first.
  // https://github.com/BYVoid/OpenCC · see OPENCC-LICENSE.txt alongside main.js.
  var dict={"words":{"一坏":"一坯","一目瞭然":"一目了然","七逕":"七迳","上逕":"上迳","上鍊":"上链","不可貲計":"不可赀計","不瞭解":"不了解","么麼":"幺麽","么麽":"幺麽","九逕山":"九迳山","乾乾淨淨":"干干净净","乾乾脆脆":"干干脆脆","乾佑縣":"乾佑县","乾元":"乾元","乾卦":"乾卦","乾嘉":"乾嘉","乾圖":"乾图","乾坤":"乾坤","乾坤一擲":"乾坤一掷","乾坤再造":"乾坤再造","乾坤大挪移":"乾坤大挪移","乾宅":"乾宅","乾安縣":"乾安县","乾安鎮":"乾安镇","乾州":"乾州","乾斷":"乾断","乾斷食":"干断食","乾旦":"乾旦","乾曜":"乾曜","乾清宮":"乾清宫","乾盛世":"乾盛世","乾紅":"干红","乾綱":"乾纲","乾縣":"乾县","乾象":"乾象","乾造":"乾造","乾道":"乾道","乾闥婆":"乾闼婆","乾陵":"乾陵","乾隆":"乾隆","乾隆年間":"乾隆年间","乾隆皇帝":"乾隆皇帝","仇讎":"仇雠","以免藉口":"以免借口","以功覆過":"以功覆过","任筆沈詩":"任笔沈诗","侔德覆載":"侔德覆载","傢俱":"家具","傷亡枕藉":"伤亡枕藉","允祕":"允祕","八濛山":"八濛山","其陰多蒐":"其阴多蒐","凌藉":"凌借","出醜狼藉":"出丑狼藉","函覆":"函复","剋架":"剋架","剋毒":"剋毒","千鍾粟":"千锺粟","南氾":"南氾","南逕":"南迳","反反覆覆":"反反复复","反覆":"反复","反覆思維":"反复思维","反覆思量":"反复思量","反覆性":"反复性","名覆金甌":"名复金瓯","吳祕":"吴祕","吳育昇":"吴育昇","哪吒":"哪吒","回覆":"回复","土坏":"土坯","坏土":"坯土","坏子":"坯子","坏布":"坯布","坏戶":"坯户","墨沈沈":"墨沉沉","壺裏乾坤":"壶里乾坤","大目乾連冥間救母變文":"大目乾连冥间救母变文","宫商角徵羽":"宫商角徵羽","射覆":"射覆","尼乾子":"尼乾子","尼乾陀":"尼乾陀","年釐":"年釐","幺麼":"幺麽","幺麼小丑":"幺麽小丑","幺麼小醜":"幺麽小丑","康乾":"康乾","張昇":"张昇","張法乾":"张法乾","彷彿":"仿佛","彷徨":"彷徨","徐胤昇":"徐胤昇","復甦":"复苏","徵弦":"徵弦","徵絃":"徵弦","徵羽摩柯":"徵羽摩柯","徵聲":"徵声","徵調":"徵调","徵音":"徵音","情有獨鍾":"情有独钟","想像":"想像","意志消沈":"意志消沉","慰藉":"慰藉","慰藉着":"慰藉着","憑藉":"凭借","憑藉着":"凭借着","懷釐":"怀釐","成甦":"成甦","所費不貲":"所费不赀","手鍊":"手链","打坏":"打坯","扞格":"扞格","扭轉乾坤":"扭转乾坤","批覆":"批复","找藉口":"找借口","折戟沈沙":"折戟沉沙","折戟沈河":"折戟沉河","拉坏":"拉坯","拉鍊":"拉链","拉鍊工程":"拉链工程","拜覆":"拜复","挨剋":"挨剋","捏坏":"捏坯","擊沈":"击沉","據瞭解":"据了解","文錦覆阱":"文锦覆阱","於世成":"於世成","於乎":"於乎","於仲完":"於仲完","於倫":"於伦","於其一":"於其一","於則":"於则","於勇明":"於勇明","於呼哀哉":"於呼哀哉","於單":"於单","於坦":"於坦","於崇文":"於崇文","於忠祥":"於忠祥","於惟一":"於惟一","於戲":"於戏","於敖":"於敖","於梨華":"於梨华","於清言":"於清言","於潛":"於潜","於琳":"於琳","於穆":"於穆","於竹屋":"於竹屋","於菟":"於菟","於邑":"於邑","於陵子":"於陵子","旋乾轉坤":"旋乾转坤","旋轉乾坤":"旋转乾坤","旋轉乾坤之力":"旋转乾坤之力","明瞭":"明了","明覆":"明复","昏沈":"昏沉","春蒐":"春蒐","春釐":"春釐","暗沈沈":"暗沉沉","書中自有千鍾粟":"书中自有千锺粟","有序":"有序","朝乾夕惕":"朝乾夕惕","木吒":"木吒","李乾德":"李乾德","李昇":"李昇","李昇勳":"李昇勋","李澤鉅":"李泽钜","李祕":"李祕","李鍊福":"李链福","李鍾郁":"李锺郁","束脩":"束脩","東氾":"东氾","林甦":"林甦","校讎":"校雠","梁昇卿":"梁昇卿","梁章鉅":"梁章钜","楊甦棣":"杨甦棣","楊聯陞":"杨联陞","樊於期":"樊於期","橡椀":"橡椀","死氣沈沈":"死气沉沉","段脩":"段脩","毛坏":"毛坯","水逕":"水迳","氾勝之":"氾胜之","氾南":"氾南","氾國":"氾国","氾水":"氾水","沈下":"沉下","沈不住氣":"沉不住气","沈住氣":"沉住气","沈冤":"沉冤","沈厚":"沉厚","沈吟":"沉吟","沈寂":"沉寂","沈得住氣":"沉得住气","沈思":"沉思","沈思往事":"沉思往事","沈悶":"沉闷","沈沒":"沉没","沈沒成本":"沉没成本","沈浮":"沉浮","沈浸":"沉浸","沈浸於":"沉浸于","沈淪":"沉沦","沈湎":"沉湎","沈湎酒色":"沉湎酒色","沈溺":"沉溺","沈滯":"沉滞","沈滯性":"沉滞性","沈澱":"沉淀","沈澱出來":"沉淀出来","沈澱劑":"沉淀剂","沈澱法":"沉淀法","沈澱物":"沉淀物","沈濁":"沉浊","沈甸甸":"沉甸甸","沈痛":"沉痛","沈痼":"沉痼","沈痾":"沉疴","沈睡":"沉睡","沈睡不醒":"沉睡不醒","沈砂池":"沉砂池","沈積":"沉积","沈積岩":"沉积岩","沈積石":"沉积石","沈筒":"沉筒","沈船":"沉船","沈落":"沉落","沈詩任筆":"沈诗任笔","沈迷":"沉迷","沈迷不醒":"沉迷不醒","沈醉":"沉醉","沈重":"沉重","沈降":"沉降","沈陷":"沉陷","沈靜":"沉静","沈靜下來":"沉静下来","沈香":"沉香","沈鬱":"沉郁","沈魚落雁":"沉鱼落雁","沈默":"沉默","沈默不語":"沉默不语","沈默寡言":"沉默寡言","沙逕":"沙迳","河逕":"河迳","流徵":"流徵","浪蕩乾坤":"浪荡乾坤","浮沈":"浮沉","海哩":"海里","深沈":"深沉","深沈不露":"深沉不露","溫昇豪":"温昇豪","滑藉":"滑借","烏昇":"乌昇","烏沈沈":"乌沉沉","烏逕":"乌迳","無序":"无序","狐藉虎威":"狐借虎威","王彥昇":"王彦昇","珍珠項鍊":"珍珠项链","甚鉅":"甚钜","甦生":"苏生","甦醒":"苏醒","申昇勳":"申昇勋","申覆":"申复","畢昇":"毕昇","發覆":"发覆","盧象昇":"卢象昇","目劄":"目劄","瞭哨":"瞭哨","瞭如":"了如","瞭如指掌":"了如指掌","瞭望":"瞭望","瞭然":"了然","瞭然於心":"了然于心","瞭若指掌":"了若指掌","瞭解":"了解","瞭解到":"了解到","破釜沈舟":"破釜沉舟","磚坏":"砖坯","示覆":"示复","社逕":"社迳","祕丕笈":"祕丕笈","祕彭祖":"祕彭祖","祕瓊":"祕琼","祝釐":"祝釐","神祇":"神祇","稟覆":"禀复","竺乾":"竺乾","答覆":"答复","篤麼":"笃麽","簡單明瞭":"简单明了","籌畫":"筹划","素藉":"素借","老態龍鍾":"老态龙钟","耳沈":"耳沉","肉脩":"肉脩","肘手鍊足":"肘手链足","胤祕":"胤祕","脩敬":"脩敬","脩炳":"脩炳","脩脡":"脩脡","脩脯":"脩脯","脩金":"脩金","脫坏":"脱坯","腶脩":"腶脩","英哩":"英里","茅蒐":"茅蒐","茵藉":"茵借","萬鍾":"万锺","落雁沈魚":"落雁沉鱼","蒐于紅":"蒐于红","蒐於紅":"蒐于红","蒐狩":"蒐狩","蒐獮":"蒐狝","蒐獵":"蒐猎","蒐田":"蒐田","蒐畋":"蒐畋","蒐苗":"蒐苗","蒜薹":"蒜薹","蔣昇":"蒋昇","蕓薹":"芸薹","蕩覆":"荡覆","蕭乾":"萧乾","藉代":"借代","藉以":"借以","藉助":"借助","藉助於":"借助于","藉卉":"借卉","藉口":"借口","藉喻":"借喻","藉寇兵":"借寇兵","藉寇兵齎盜糧":"借寇兵赍盗粮","藉手":"借手","藉據":"借据","藉故":"借故","藉故推辭":"借故推辞","藉方":"借方","藉條":"借条","藉槁":"借槁","藉機":"借机","藉此":"借此","藉此機會":"借此机会","藉甚":"借甚","藉由":"借由","藉着":"借着","藉端":"借端","藉端生事":"借端生事","藉箸代籌":"借箸代筹","藉草枕塊":"借草枕块","藉藉":"藉藉","藉藉无名":"藉藉无名","藉詞":"借词","藉讀":"借读","藉資":"借资","衹得":"只得","衹見樹木":"只见树木","衹見樹木不見森林":"只见树木不见森林","袁祕":"袁祕","袖裏乾坤":"袖里乾坤","袷袢":"袷袢","製坏":"制坯","覆上":"覆上","覆住":"覆住","覆信":"复信","覆冒":"覆冒","覆呈":"复呈","覆命":"复命","覆墓":"复墓","覆宗":"覆宗","覆帳":"复帐","覆幬":"覆帱","覆成":"覆成","覆按":"复按","覆文":"复文","覆杯":"覆杯","覆校":"复校","覆瓿":"覆瓿","覆盂":"覆盂","覆盆":"覆盆","覆盆子":"覆盆子","覆盤":"覆盘","覆育":"覆育","覆蕉尋鹿":"覆蕉寻鹿","覆逆":"覆逆","覆醢":"覆醢","覆醬瓿":"覆酱瓿","覆電":"复电","覆露":"覆露","覆鹿尋蕉":"覆鹿寻蕉","覆鹿遺蕉":"覆鹿遗蕉","覆鼎":"覆鼎","見覆":"见复","角徵":"角徵","角徵羽":"角徵羽","計畫":"计划","許甦魂":"许甦魂","變徵":"变徵","變徵之聲":"变徵之声","變徵之音":"变徵之音","讎定":"雠定","谿工":"谿工","貂覆額":"貂覆额","買臣覆水":"买臣覆水","赤石逕":"赤石迳","踅門瞭戶":"踅门了户","躪藉":"躏借","載沈載浮":"载沉载浮","載浮載沈":"载浮载沉","辛祕":"辛祕","逆釐":"逆釐","逕口":"迳口","逕聯":"迳联","逕頭":"迳头","郭子乾":"郭子乾","酒逢知己千鍾少":"酒逢知己千锺少","醞藉":"酝借","重覆":"重复","金吒":"金吒","金昇玟":"金昇玟","金鍊":"金链","鈞覆":"钧复","鉅子":"钜子","鉅萬":"钜万","鉅防":"钜防","鉸鍊":"铰链","銀鍊":"银链","鋼坏":"钢坯","錢鍾書":"钱锺书","鍊墜":"链坠","鍊子":"链子","鍊形":"链形","鍊條":"链条","鍊錘":"链锤","鍊鎖":"链锁","鍛鍾":"锻锺","鍾繇":"锺繇","鍾萬梅":"锺万梅","鍾重發":"锺重发","鍾鍛":"锺锻","鍾馗":"锺馗","鎖鍊":"锁链","鐵鍊":"铁链","鑽石項鍊":"钻石项链","鑿坏":"凿坯","閻鶴昇":"阎鹤昇","陰沈":"阴沉","陰沈沈":"阴沉沉","陰陰沈沈":"阴阴沉沉","陳志昇":"陈志昇","陳昇":"陈昇","陳甦":"陈甦","陶坏":"陶坯","雁杳魚沈":"雁杳鱼沉","雖覆能復":"虽覆能复","電覆":"电复","露覆":"露覆","韓昇延":"韩昇延","韓甦":"韩甦","項鍊":"项链","頗覆":"颇覆","頸鍊":"颈链","顛乾倒坤":"颠乾倒坤","顛倒乾坤":"颠倒乾坤","顧藉":"顾借","馮甦":"冯甦","魏徵":"魏徵","魚沈雁杳":"鱼沉雁杳","麪坏兒":"面坯儿","麼些族":"麽些族","黃甦":"黄甦","黃鍾公":"黄锺公","黑沈沈":"黑沉沉","龍鍾":"龙钟","龔昇":"龚昇"},"chars":{"㑯":"㑔","㑳":"㑇","㑶":"㐹","㓨":"刾","㘚":"㘎","㜄":"㚯","㜏":"㛣","㠏":"㟆","㥮":"㤘","㩜":"㨫","㩳":"㧐","㩵":"擜","䁻":"䀥","䃮":"鿎","䊷":"䌶","䋙":"䌺","䋚":"䌻","䋹":"䌿","䋻":"䌾","䍦":"䍠","䎱":"䎬","䙡":"䙌","䜀":"䜧","䝼":"䞍","䥇":"䦂","䥑":"鿏","䥱":"䥾","䦛":"䦶","䦟":"䦷","䯀":"䯅","䰾":"鲃","䱷":"䲣","䱽":"䲝","䲁":"鳚","䲘":"鳤","䴉":"鹮","丟":"丢","並":"并","乾":"干","亂":"乱","亙":"亘","亞":"亚","佇":"伫","佈":"布","佔":"占","併":"并","來":"来","侖":"仑","侶":"侣","侷":"局","俁":"俣","係":"系","俔":"伣","俠":"侠","俥":"伡","俬":"私","倀":"伥","倆":"俩","倈":"俫","倉":"仓","個":"个","們":"们","倖":"幸","倫":"伦","倲":"㑈","偉":"伟","偑":"㐽","側":"侧","偵":"侦","偽":"伪","傌":"㐷","傑":"杰","傖":"伧","傘":"伞","備":"备","傢":"家","傭":"佣","傯":"偬","傳":"传","傴":"伛","債":"债","傷":"伤","傾":"倾","僂":"偻","僅":"仅","僉":"佥","僑":"侨","僕":"仆","僞":"伪","僥":"侥","僨":"偾","僱":"雇","價":"价","儀":"仪","儁":"俊","儂":"侬","億":"亿","儈":"侩","儉":"俭","儎":"傤","儐":"傧","儔":"俦","儕":"侪","儘":"尽","償":"偿","優":"优","儲":"储","儷":"俪","儸":"㑩","儺":"傩","儻":"傥","儼":"俨","兇":"凶","兌":"兑","兒":"儿","兗":"兖","內":"内","兩":"两","冊":"册","冑":"胄","冪":"幂","凈":"净","凍":"冻","凜":"凛","凱":"凯","別":"别","刪":"删","剄":"刭","則":"则","剋":"克","剎":"刹","剗":"刬","剛":"刚","剝":"剥","剮":"剐","剴":"剀","創":"创","剷":"铲","劃":"划","劄":"札","劇":"剧","劉":"刘","劊":"刽","劌":"刿","劍":"剑","劏":"㓥","劑":"剂","劚":"㔉","勁":"劲","動":"动","務":"务","勛":"勋","勝":"胜","勞":"劳","勢":"势","勩":"勚","勱":"劢","勳":"勋","勵":"励","勸":"劝","勻":"匀","匭":"匦","匯":"汇","匱":"匮","區":"区","協":"协","卹":"恤","卻":"却","卽":"即","厙":"厍","厠":"厕","厤":"历","厭":"厌","厲":"厉","厴":"厣","參":"参","叄":"叁","叢":"丛","吒":"咤","吳":"吴","吶":"呐","呂":"吕","咼":"呙","員":"员","唄":"呗","唸":"念","問":"问","啓":"启","啞":"哑","啟":"启","啢":"唡","喎":"㖞","喚":"唤","喪":"丧","喫":"吃","喬":"乔","單":"单","喲":"哟","嗆":"呛","嗇":"啬","嗊":"唝","嗎":"吗","嗚":"呜","嗩":"唢","嗶":"哔","嘆":"叹","嘍":"喽","嘓":"啯","嘔":"呕","嘖":"啧","嘗":"尝","嘜":"唛","嘩":"哗","嘮":"唠","嘯":"啸","嘰":"叽","嘵":"哓","嘸":"呒","嘽":"啴","噁":"恶","噓":"嘘","噚":"㖊","噝":"咝","噠":"哒","噥":"哝","噦":"哕","噯":"嗳","噲":"哙","噴":"喷","噸":"吨","噹":"当","嚀":"咛","嚇":"吓","嚌":"哜","嚐":"尝","嚕":"噜","嚙":"啮","嚥":"咽","嚦":"呖","嚨":"咙","嚮":"向","嚲":"亸","嚳":"喾","嚴":"严","嚶":"嘤","囀":"啭","囁":"嗫","囂":"嚣","囅":"冁","囈":"呓","囉":"啰","囌":"苏","囑":"嘱","囪":"囱","圇":"囵","國":"国","圍":"围","園":"园","圓":"圆","圖":"图","團":"团","垻":"坝","埡":"垭","埰":"采","執":"执","堅":"坚","堊":"垩","堖":"垴","堝":"埚","堯":"尧","報":"报","場":"场","塊":"块","塋":"茔","塏":"垲","塒":"埘","塗":"涂","塚":"冢","塢":"坞","塤":"埙","塵":"尘","塹":"堑","墊":"垫","墜":"坠","墮":"堕","墰":"坛","墳":"坟","墶":"垯","墻":"墙","墾":"垦","壇":"坛","壋":"垱","壎":"埙","壓":"压","壘":"垒","壙":"圹","壚":"垆","壜":"坛","壞":"坏","壟":"垄","壠":"垅","壢":"坜","壩":"坝","壪":"塆","壯":"壮","壺":"壶","壼":"壸","壽":"寿","夠":"够","夢":"梦","夥":"伙","夾":"夹","奐":"奂","奧":"奥","奩":"奁","奪":"夺","奬":"奖","奮":"奋","奼":"姹","妝":"妆","姍":"姗","姦":"奸","娛":"娱","婁":"娄","婦":"妇","婭":"娅","媧":"娲","媯":"妫","媰":"㛀","媼":"媪","媽":"妈","嫋":"袅","嫗":"妪","嫵":"妩","嫺":"娴","嫻":"娴","嫿":"婳","嬀":"妫","嬃":"媭","嬈":"娆","嬋":"婵","嬌":"娇","嬙":"嫱","嬡":"嫒","嬤":"嬷","嬪":"嫔","嬰":"婴","嬸":"婶","孃":"娘","孋":"㛤","孌":"娈","孫":"孙","學":"学","孿":"孪","宮":"宫","寀":"采","寢":"寝","實":"实","寧":"宁","審":"审","寫":"写","寬":"宽","寵":"宠","寶":"宝","將":"将","專":"专","尋":"寻","對":"对","導":"导","尷":"尴","屆":"届","屍":"尸","屓":"屃","屜":"屉","屢":"屡","層":"层","屨":"屦","屬":"属","岡":"冈","峯":"峰","峴":"岘","島":"岛","峽":"峡","崍":"崃","崑":"昆","崗":"岗","崙":"仑","崢":"峥","崬":"岽","嵐":"岚","嵗":"岁","嵾":"㟥","嶁":"嵝","嶄":"崭","嶇":"岖","嶔":"嵚","嶗":"崂","嶠":"峤","嶢":"峣","嶧":"峄","嶨":"峃","嶮":"崄","嶸":"嵘","嶺":"岭","嶼":"屿","嶽":"岳","巋":"岿","巒":"峦","巔":"巅","巖":"岩","巰":"巯","巹":"卺","帥":"帅","師":"师","帳":"帐","帶":"带","幀":"帧","幃":"帏","幓":"㡎","幗":"帼","幘":"帻","幟":"帜","幣":"币","幫":"帮","幬":"帱","幷":"并","幹":"干","幾":"几","庫":"库","廁":"厕","廂":"厢","廄":"厩","廈":"厦","廎":"庼","廕":"荫","廚":"厨","廝":"厮","廟":"庙","廠":"厂","廡":"庑","廢":"废","廣":"广","廩":"廪","廬":"庐","廳":"厅","弒":"弑","弔":"吊","弳":"弪","張":"张","強":"强","彆":"别","彈":"弹","彌":"弥","彎":"弯","彔":"录","彙":"汇","彠":"彟","彥":"彦","彫":"雕","彲":"彨","彿":"佛","後":"后","徑":"径","從":"从","徠":"徕","復":"复","徵":"征","徹":"彻","恆":"恒","恥":"耻","悅":"悦","悞":"悮","悵":"怅","悶":"闷","悽":"凄","惡":"恶","惱":"恼","惲":"恽","惻":"恻","愛":"爱","愜":"惬","愨":"悫","愴":"怆","愷":"恺","愾":"忾","慄":"栗","態":"态","慍":"愠","慘":"惨","慚":"惭","慟":"恸","慣":"惯","慤":"悫","慪":"怄","慫":"怂","慮":"虑","慳":"悭","慶":"庆","慺":"㥪","慼":"戚","慾":"欲","憂":"忧","憊":"惫","憐":"怜","憑":"凭","憒":"愦","憖":"慭","憚":"惮","憤":"愤","憫":"悯","憮":"怃","憲":"宪","憶":"忆","懇":"恳","應":"应","懌":"怿","懍":"懔","懞":"蒙","懟":"怼","懣":"懑","懤":"㤽","懨":"恹","懲":"惩","懶":"懒","懷":"怀","懸":"悬","懺":"忏","懼":"惧","懾":"慑","戀":"恋","戇":"戆","戔":"戋","戧":"戗","戩":"戬","戰":"战","戱":"戯","戲":"戏","戶":"户","扞":"捍","拋":"抛","拚":"拼","挩":"捝","挱":"挲","挾":"挟","捨":"舍","捫":"扪","捱":"挨","捲":"卷","掃":"扫","掄":"抡","掆":"㧏","掗":"挜","掙":"挣","掛":"挂","採":"采","揀":"拣","揚":"扬","換":"换","揮":"挥","揯":"搄","損":"损","搖":"摇","搗":"捣","搧":"扇","搵":"揾","搶":"抢","摑":"掴","摜":"掼","摟":"搂","摯":"挚","摳":"抠","摶":"抟","摺":"折","摻":"掺","撈":"捞","撏":"挦","撐":"撑","撓":"挠","撝":"㧑","撟":"挢","撣":"掸","撥":"拨","撫":"抚","撲":"扑","撳":"揿","撻":"挞","撾":"挝","撿":"捡","擁":"拥","擄":"掳","擇":"择","擊":"击","擋":"挡","擓":"㧟","擔":"担","據":"据","擠":"挤","擡":"抬","擣":"捣","擬":"拟","擯":"摈","擰":"拧","擱":"搁","擲":"掷","擴":"扩","擷":"撷","擺":"摆","擻":"擞","擼":"撸","擽":"㧰","擾":"扰","攄":"摅","攆":"撵","攏":"拢","攔":"拦","攖":"撄","攙":"搀","攛":"撺","攜":"携","攝":"摄","攢":"攒","攣":"挛","攤":"摊","攪":"搅","攬":"揽","敎":"教","敓":"敚","敗":"败","敘":"叙","敵":"敌","數":"数","斂":"敛","斃":"毙","斆":"敩","斕":"斓","斬":"斩","斷":"断","於":"于","旂":"旗","旣":"既","昇":"升","時":"时","晉":"晋","晝":"昼","暈":"晕","暉":"晖","暘":"旸","暢":"畅","暫":"暂","曄":"晔","曆":"历","曇":"昙","曉":"晓","曏":"向","曖":"暧","曠":"旷","曨":"昽","曬":"晒","書":"书","會":"会","朧":"胧","朮":"术","東":"东","枴":"拐","柵":"栅","柺":"拐","査":"查","桿":"杆","梔":"栀","梘":"枧","條":"条","梟":"枭","梲":"棁","棄":"弃","棊":"棋","棖":"枨","棗":"枣","棟":"栋","棡":"㭎","棧":"栈","棲":"栖","棶":"梾","椏":"桠","椲":"㭏","楊":"杨","楓":"枫","楨":"桢","業":"业","極":"极","榘":"矩","榦":"干","榪":"杩","榮":"荣","榲":"榅","榿":"桤","構":"构","槍":"枪","槓":"杠","槤":"梿","槧":"椠","槨":"椁","槮":"椮","槳":"桨","槶":"椢","槼":"椝","樁":"桩","樂":"乐","樅":"枞","樑":"梁","樓":"楼","標":"标","樞":"枢","樢":"㭤","樣":"样","樧":"榝","樫":"㭴","樳":"桪","樸":"朴","樹":"树","樺":"桦","樿":"椫","橈":"桡","橋":"桥","機":"机","橢":"椭","橫":"横","檁":"檩","檉":"柽","檔":"档","檜":"桧","檟":"槚","檢":"检","檣":"樯","檮":"梼","檯":"台","檳":"槟","檸":"柠","檻":"槛","櫃":"柜","櫓":"橹","櫚":"榈","櫛":"栉","櫝":"椟","櫞":"橼","櫟":"栎","櫥":"橱","櫧":"槠","櫨":"栌","櫪":"枥","櫫":"橥","櫬":"榇","櫱":"蘖","櫳":"栊","櫸":"榉","櫻":"樱","欄":"栏","欅":"榉","權":"权","欏":"椤","欒":"栾","欖":"榄","欞":"棂","欽":"钦","歎":"叹","歐":"欧","歟":"欤","歡":"欢","歲":"岁","歷":"历","歸":"归","歿":"殁","殘":"残","殞":"殒","殤":"殇","殨":"㱮","殫":"殚","殭":"僵","殮":"殓","殯":"殡","殰":"㱩","殲":"歼","殺":"杀","殻":"壳","殼":"壳","毀":"毁","毆":"殴","毿":"毵","氂":"牦","氈":"毡","氌":"氇","氣":"气","氫":"氢","氬":"氩","氳":"氲","氾":"泛","汎":"泛","汙":"污","決":"决","沒":"没","沖":"冲","況":"况","泝":"溯","洩":"泄","洶":"汹","浹":"浃","涇":"泾","涗":"涚","涼":"凉","淒":"凄","淚":"泪","淥":"渌","淨":"净","淩":"凌","淪":"沦","淵":"渊","淶":"涞","淺":"浅","渙":"涣","減":"减","渢":"沨","渦":"涡","測":"测","渾":"浑","湊":"凑","湞":"浈","湧":"涌","湯":"汤","溈":"沩","準":"准","溝":"沟","溫":"温","溮":"浉","溳":"涢","溼":"湿","滄":"沧","滅":"灭","滌":"涤","滎":"荥","滙":"汇","滬":"沪","滯":"滞","滲":"渗","滷":"卤","滸":"浒","滻":"浐","滾":"滚","滿":"满","漁":"渔","漊":"溇","漚":"沤","漢":"汉","漣":"涟","漬":"渍","漲":"涨","漵":"溆","漸":"渐","漿":"浆","潁":"颍","潑":"泼","潔":"洁","潙":"沩","潚":"㴋","潛":"潜","潤":"润","潯":"浔","潰":"溃","潷":"滗","潿":"涠","澀":"涩","澆":"浇","澇":"涝","澐":"沄","澗":"涧","澠":"渑","澤":"泽","澦":"滪","澩":"泶","澮":"浍","澱":"淀","澾":"㳠","濁":"浊","濃":"浓","濄":"㳡","濕":"湿","濘":"泞","濚":"溁","濛":"蒙","濜":"浕","濟":"济","濤":"涛","濧":"㳔","濫":"滥","濰":"潍","濱":"滨","濺":"溅","濼":"泺","濾":"滤","瀂":"澛","瀅":"滢","瀆":"渎","瀇":"㲿","瀉":"泻","瀋":"沈","瀏":"浏","瀕":"濒","瀘":"泸","瀝":"沥","瀟":"潇","瀠":"潆","瀦":"潴","瀧":"泷","瀨":"濑","瀰":"弥","瀲":"潋","瀾":"澜","灃":"沣","灄":"滠","灑":"洒","灕":"漓","灘":"滩","灝":"灏","灡":"㳕","灣":"湾","灤":"滦","灧":"滟","灩":"滟","災":"灾","為":"为","烏":"乌","烴":"烃","無":"无","煉":"炼","煒":"炜","煙":"烟","煢":"茕","煥":"焕","煩":"烦","煬":"炀","煱":"㶽","熅":"煴","熒":"荧","熗":"炝","熱":"热","熲":"颎","熾":"炽","燁":"烨","燈":"灯","燉":"炖","燒":"烧","燙":"烫","燜":"焖","營":"营","燦":"灿","燬":"毁","燭":"烛","燴":"烩","燶":"㶶","燻":"熏","燼":"烬","燾":"焘","爍":"烁","爐":"炉","爛":"烂","爭":"争","爲":"为","爺":"爷","爾":"尔","牀":"床","牆":"墙","牘":"牍","牴":"抵","牽":"牵","犖":"荦","犛":"牦","犢":"犊","犧":"牺","狀":"状","狹":"狭","狽":"狈","猙":"狰","猶":"犹","猻":"狲","獁":"犸","獃":"呆","獄":"狱","獅":"狮","獎":"奖","獨":"独","獪":"狯","獫":"猃","獮":"狝","獰":"狞","獱":"㺍","獲":"获","獵":"猎","獷":"犷","獸":"兽","獺":"獭","獻":"献","獼":"猕","玀":"猡","現":"现","琱":"雕","琺":"珐","琿":"珲","瑋":"玮","瑒":"玚","瑣":"琐","瑤":"瑶","瑩":"莹","瑪":"玛","瑲":"玱","璉":"琏","璡":"琎","璣":"玑","璦":"瑷","璫":"珰","璯":"㻅","環":"环","璵":"玙","璸":"瑸","璽":"玺","璿":"璇","瓊":"琼","瓏":"珑","瓔":"璎","瓚":"瓒","甌":"瓯","甕":"瓮","產":"产","産":"产","畝":"亩","畢":"毕","畫":"画","異":"异","畵":"画","當":"当","疇":"畴","疊":"叠","痙":"痉","痠":"酸","痾":"疴","瘂":"痖","瘋":"疯","瘍":"疡","瘓":"痪","瘞":"瘗","瘡":"疮","瘧":"疟","瘮":"瘆","瘲":"疭","瘺":"瘘","瘻":"瘘","療":"疗","癆":"痨","癇":"痫","癉":"瘅","癒":"愈","癘":"疠","癟":"瘪","癡":"痴","癢":"痒","癤":"疖","癥":"症","癧":"疬","癩":"癞","癬":"癣","癭":"瘿","癮":"瘾","癰":"痈","癱":"瘫","癲":"癫","發":"发","皁":"皂","皚":"皑","皰":"疱","皸":"皲","皺":"皱","盃":"杯","盜":"盗","盞":"盏","盡":"尽","監":"监","盤":"盘","盧":"卢","盪":"荡","眞":"真","眥":"眦","眾":"众","睏":"困","睜":"睁","睞":"睐","瞘":"眍","瞜":"䁖","瞞":"瞒","瞶":"瞆","瞼":"睑","矇":"蒙","矓":"眬","矚":"瞩","矯":"矫","硃":"朱","硜":"硁","硤":"硖","硨":"砗","硯":"砚","碕":"埼","碩":"硕","碭":"砀","碸":"砜","確":"确","碼":"码","碽":"䂵","磑":"硙","磚":"砖","磠":"硵","磣":"碜","磧":"碛","磯":"矶","磽":"硗","磾":"䃅","礄":"硚","礎":"础","礙":"碍","礦":"矿","礪":"砺","礫":"砾","礬":"矾","礱":"砻","祕":"秘","祿":"禄","禍":"祸","禎":"祯","禕":"祎","禡":"祃","禦":"御","禪":"禅","禮":"礼","禰":"祢","禱":"祷","禿":"秃","秈":"籼","稅":"税","稈":"秆","稏":"䅉","稜":"棱","稟":"禀","種":"种","稱":"称","穀":"谷","穇":"䅟","穌":"稣","積":"积","穎":"颖","穠":"秾","穡":"穑","穢":"秽","穩":"稳","穫":"获","穭":"穞","窩":"窝","窪":"洼","窮":"穷","窯":"窑","窵":"窎","窶":"窭","窺":"窥","竄":"窜","竅":"窍","竇":"窦","竈":"灶","竊":"窃","竪":"竖","競":"竞","筆":"笔","筍":"笋","筧":"笕","筴":"䇲","箇":"个","箋":"笺","箏":"筝","箚":"札","節":"节","範":"范","築":"筑","篋":"箧","篔":"筼","篠":"筿","篤":"笃","篩":"筛","篳":"筚","簀":"箦","簍":"篓","簑":"蓑","簞":"箪","簡":"简","簣":"篑","簫":"箫","簹":"筜","簽":"签","簾":"帘","籃":"篮","籌":"筹","籔":"䉤","籙":"箓","籛":"篯","籜":"箨","籟":"籁","籠":"笼","籤":"签","籩":"笾","籪":"簖","籬":"篱","籮":"箩","籲":"吁","粵":"粤","糉":"粽","糝":"糁","糞":"粪","糧":"粮","糰":"团","糲":"粝","糴":"籴","糶":"粜","糹":"纟","糾":"纠","紀":"纪","紂":"纣","約":"约","紅":"红","紆":"纡","紇":"纥","紈":"纨","紉":"纫","紋":"纹","納":"纳","紐":"纽","紓":"纾","純":"纯","紕":"纰","紖":"纼","紗":"纱","紘":"纮","紙":"纸","級":"级","紛":"纷","紜":"纭","紝":"纴","紡":"纺","紬":"䌷","紮":"扎","細":"细","紱":"绂","紲":"绁","紳":"绅","紵":"纻","紹":"绍","紺":"绀","紼":"绋","紿":"绐","絀":"绌","終":"终","絃":"弦","組":"组","絅":"䌹","絆":"绊","絎":"绗","結":"结","絕":"绝","絛":"绦","絝":"绔","絞":"绞","絡":"络","絢":"绚","給":"给","絨":"绒","絰":"绖","統":"统","絲":"丝","絳":"绛","絶":"绝","絹":"绢","綁":"绑","綃":"绡","綆":"绠","綈":"绨","綉":"绣","綌":"绤","綏":"绥","綐":"䌼","綑":"捆","經":"经","綜":"综","綞":"缍","綠":"绿","綢":"绸","綣":"绻","綫":"线","綬":"绶","維":"维","綯":"绹","綰":"绾","綱":"纲","網":"网","綳":"绷","綴":"缀","綵":"彩","綸":"纶","綹":"绺","綺":"绮","綻":"绽","綽":"绰","綾":"绫","綿":"绵","緄":"绲","緇":"缁","緊":"紧","緋":"绯","緑":"绿","緒":"绪","緓":"绬","緔":"绱","緗":"缃","緘":"缄","緙":"缂","線":"线","緝":"缉","緞":"缎","締":"缔","緡":"缗","緣":"缘","緦":"缌","編":"编","緩":"缓","緬":"缅","緯":"纬","緱":"缑","緲":"缈","練":"练","緶":"缏","緹":"缇","緻":"致","緼":"缊","縈":"萦","縉":"缙","縊":"缢","縋":"缒","縐":"绉","縑":"缣","縕":"缊","縗":"缞","縛":"缚","縝":"缜","縞":"缟","縟":"缛","縣":"县","縧":"绦","縫":"缝","縭":"缡","縮":"缩","縱":"纵","縲":"缧","縳":"䌸","縴":"纤","縵":"缦","縶":"絷","縷":"缕","縹":"缥","總":"总","績":"绩","繃":"绷","繅":"缫","繆":"缪","繒":"缯","織":"织","繕":"缮","繚":"缭","繞":"绕","繡":"绣","繢":"缋","繩":"绳","繪":"绘","繫":"系","繭":"茧","繮":"缰","繯":"缳","繰":"缲","繳":"缴","繸":"䍁","繹":"绎","繼":"继","繽":"缤","繾":"缱","繿":"䍀","纇":"颣","纈":"缬","纊":"纩","續":"续","纍":"累","纏":"缠","纓":"缨","纔":"才","纖":"纤","纘":"缵","纜":"缆","缽":"钵","罃":"䓨","罈":"坛","罌":"罂","罎":"坛","罰":"罚","罵":"骂","罷":"罢","羅":"罗","羆":"罴","羈":"羁","羋":"芈","羣":"群","羥":"羟","羨":"羡","義":"义","羶":"膻","習":"习","翫":"玩","翬":"翚","翹":"翘","翽":"翙","耬":"耧","耮":"耢","聖":"圣","聞":"闻","聯":"联","聰":"聪","聲":"声","聳":"耸","聵":"聩","聶":"聂","職":"职","聹":"聍","聽":"听","聾":"聋","肅":"肃","脅":"胁","脈":"脉","脛":"胫","脣":"唇","脩":"修","脫":"脱","脹":"胀","腎":"肾","腖":"胨","腡":"脶","腦":"脑","腫":"肿","腳":"脚","腸":"肠","膃":"腽","膕":"腘","膚":"肤","膞":"䏝","膠":"胶","膩":"腻","膽":"胆","膾":"脍","膿":"脓","臉":"脸","臍":"脐","臏":"膑","臘":"腊","臚":"胪","臟":"脏","臠":"脔","臢":"臜","臥":"卧","臨":"临","臺":"台","與":"与","興":"兴","舉":"举","舊":"旧","舖":"铺","舘":"馆","艙":"舱","艤":"舣","艦":"舰","艫":"舻","艱":"艰","艷":"艳","芻":"刍","苧":"苎","茲":"兹","荊":"荆","莊":"庄","莖":"茎","莢":"荚","莧":"苋","華":"华","菴":"庵","菸":"烟","萇":"苌","萊":"莱","萬":"万","萴":"荝","萵":"莴","葉":"叶","葒":"荭","葤":"荮","葦":"苇","葯":"药","葷":"荤","蒐":"搜","蒓":"莼","蒔":"莳","蒕":"蒀","蒞":"莅","蒼":"苍","蓀":"荪","蓆":"席","蓋":"盖","蓮":"莲","蓯":"苁","蓴":"莼","蓽":"荜","蔔":"卜","蔘":"参","蔞":"蒌","蔣":"蒋","蔥":"葱","蔦":"茑","蔭":"荫","蕁":"荨","蕆":"蒇","蕎":"荞","蕒":"荬","蕓":"芸","蕕":"莸","蕘":"荛","蕢":"蒉","蕩":"荡","蕪":"芜","蕭":"萧","蕷":"蓣","薀":"蕰","薈":"荟","薊":"蓟","薌":"芗","薑":"姜","薔":"蔷","薘":"荙","薟":"莶","薦":"荐","薩":"萨","薳":"䓕","薴":"苧","薵":"䓓","薹":"苔","薺":"荠","藍":"蓝","藎":"荩","藝":"艺","藥":"药","藪":"薮","藭":"䓖","藴":"蕴","藶":"苈","藹":"蔼","藺":"蔺","蘀":"萚","蘄":"蕲","蘆":"芦","蘇":"苏","蘊":"蕴","蘋":"苹","蘚":"藓","蘞":"蔹","蘢":"茏","蘭":"兰","蘺":"蓠","蘿":"萝","虆":"蔂","處":"处","虛":"虚","虜":"虏","號":"号","虧":"亏","虯":"虬","蛺":"蛱","蛻":"蜕","蜆":"蚬","蝕":"蚀","蝟":"猬","蝦":"虾","蝨":"虱","蝸":"蜗","螄":"蛳","螞":"蚂","螢":"萤","螮":"䗖","螻":"蝼","螿":"螀","蟄":"蛰","蟈":"蝈","蟎":"螨","蟣":"虮","蟬":"蝉","蟯":"蛲","蟲":"虫","蟶":"蛏","蟻":"蚁","蠁":"蚃","蠅":"蝇","蠆":"虿","蠍":"蝎","蠐":"蛴","蠑":"蝾","蠔":"蚝","蠟":"蜡","蠣":"蛎","蠨":"蟏","蠱":"蛊","蠶":"蚕","蠻":"蛮","衆":"众","衊":"蔑","術":"术","衕":"同","衚":"胡","衛":"卫","衝":"冲","袞":"衮","袷":"夹","裊":"袅","裏":"里","補":"补","裝":"装","裡":"里","製":"制","複":"复","褌":"裈","褘":"袆","褲":"裤","褳":"裢","褸":"褛","褻":"亵","襇":"裥","襉":"裥","襏":"袯","襖":"袄","襝":"裣","襠":"裆","襤":"褴","襪":"袜","襬":"摆","襯":"衬","襲":"袭","襴":"襕","覈":"核","見":"见","覎":"觃","規":"规","覓":"觅","視":"视","覘":"觇","覡":"觋","覥":"觍","覦":"觎","親":"亲","覬":"觊","覯":"觏","覲":"觐","覷":"觑","覺":"觉","覽":"览","覿":"觌","觀":"观","觴":"觞","觶":"觯","觸":"触","訁":"讠","訂":"订","訃":"讣","計":"计","訊":"讯","訌":"讧","討":"讨","訐":"讦","訒":"讱","訓":"训","訕":"讪","訖":"讫","託":"托","記":"记","訛":"讹","訝":"讶","訟":"讼","訢":"䜣","訣":"诀","訥":"讷","訩":"讻","訪":"访","設":"设","許":"许","訴":"诉","訶":"诃","診":"诊","註":"注","証":"证","詁":"诂","詆":"诋","詎":"讵","詐":"诈","詒":"诒","詔":"诏","評":"评","詖":"诐","詗":"诇","詘":"诎","詛":"诅","詞":"词","詠":"咏","詡":"诩","詢":"询","詣":"诣","試":"试","詩":"诗","詫":"诧","詬":"诟","詭":"诡","詮":"诠","詰":"诘","話":"话","該":"该","詳":"详","詵":"诜","詼":"诙","詿":"诖","誄":"诔","誅":"诛","誆":"诓","誇":"夸","誌":"志","認":"认","誑":"诳","誒":"诶","誕":"诞","誘":"诱","誚":"诮","語":"语","誠":"诚","誡":"诫","誣":"诬","誤":"误","誥":"诰","誦":"诵","誨":"诲","說":"说","説":"说","誰":"谁","課":"课","誶":"谇","誹":"诽","誼":"谊","誾":"訚","調":"调","諂":"谄","諄":"谆","談":"谈","諉":"诿","請":"请","諍":"诤","諏":"诹","諑":"诼","諒":"谅","論":"论","諗":"谂","諛":"谀","諜":"谍","諝":"谞","諞":"谝","諡":"谥","諢":"诨","諤":"谔","諦":"谛","諧":"谐","諫":"谏","諭":"谕","諮":"咨","諱":"讳","諳":"谙","諶":"谌","諷":"讽","諸":"诸","諺":"谚","諼":"谖","諾":"诺","謀":"谋","謁":"谒","謂":"谓","謄":"誊","謅":"诌","謊":"谎","謎":"谜","謐":"谧","謔":"谑","謖":"谡","謗":"谤","謙":"谦","謚":"谥","講":"讲","謝":"谢","謠":"谣","謡":"谣","謨":"谟","謫":"谪","謬":"谬","謭":"谫","謳":"讴","謹":"谨","謾":"谩","譁":"哗","證":"证","譎":"谲","譏":"讥","譖":"谮","識":"识","譙":"谯","譚":"谭","譜":"谱","譟":"噪","譫":"谵","譭":"毁","譯":"译","議":"议","譴":"谴","護":"护","譸":"诪","譽":"誉","譾":"谫","讀":"读","讅":"谉","變":"变","讋":"詟","讌":"䜩","讎":"雠","讒":"谗","讓":"让","讕":"谰","讖":"谶","讚":"赞","讜":"谠","讞":"谳","谿":"溪","豈":"岂","豎":"竖","豐":"丰","豔":"艳","豬":"猪","豶":"豮","貍":"狸","貓":"猫","貙":"䝙","貝":"贝","貞":"贞","貟":"贠","負":"负","財":"财","貢":"贡","貧":"贫","貨":"货","販":"贩","貪":"贪","貫":"贯","責":"责","貯":"贮","貰":"贳","貲":"赀","貳":"贰","貴":"贵","貶":"贬","買":"买","貸":"贷","貺":"贶","費":"费","貼":"贴","貽":"贻","貿":"贸","賀":"贺","賁":"贲","賂":"赂","賃":"赁","賄":"贿","賅":"赅","資":"资","賈":"贾","賊":"贼","賑":"赈","賒":"赊","賓":"宾","賕":"赇","賙":"赒","賚":"赉","賜":"赐","賞":"赏","賠":"赔","賡":"赓","賢":"贤","賣":"卖","賤":"贱","賦":"赋","賧":"赕","質":"质","賫":"赍","賬":"账","賭":"赌","賰":"䞐","賴":"赖","賵":"赗","賺":"赚","賻":"赙","購":"购","賽":"赛","賾":"赜","贄":"贽","贅":"赘","贇":"赟","贈":"赠","贊":"赞","贋":"赝","贍":"赡","贏":"赢","贐":"赆","贓":"赃","贔":"赑","贖":"赎","贗":"赝","贛":"赣","贜":"赃","赬":"赪","趕":"赶","趙":"赵","趨":"趋","趲":"趱","跡":"迹","踐":"践","踰":"逾","踴":"踊","蹌":"跄","蹕":"跸","蹟":"迹","蹠":"跖","蹣":"蹒","蹤":"踪","蹺":"跷","躂":"跶","躉":"趸","躊":"踌","躋":"跻","躍":"跃","躎":"䟢","躑":"踯","躒":"跞","躓":"踬","躕":"蹰","躚":"跹","躡":"蹑","躥":"蹿","躦":"躜","躪":"躏","軀":"躯","車":"车","軋":"轧","軌":"轨","軍":"军","軑":"轪","軒":"轩","軔":"轫","軛":"轭","軟":"软","軤":"轷","軫":"轸","軲":"轱","軸":"轴","軹":"轵","軺":"轺","軻":"轲","軼":"轶","軾":"轼","較":"较","輅":"辂","輇":"辁","輈":"辀","載":"载","輊":"轾","輒":"辄","輓":"挽","輔":"辅","輕":"轻","輛":"辆","輜":"辎","輝":"辉","輞":"辋","輟":"辍","輥":"辊","輦":"辇","輩":"辈","輪":"轮","輬":"辌","輯":"辑","輳":"辏","輸":"输","輻":"辐","輼":"辒","輾":"辗","輿":"舆","轀":"辒","轂":"毂","轄":"辖","轅":"辕","轆":"辘","轉":"转","轍":"辙","轎":"轿","轔":"辚","轟":"轰","轡":"辔","轢":"轹","轤":"轳","辦":"办","辭":"辞","辮":"辫","辯":"辩","農":"农","迴":"回","逕":"径","這":"这","連":"连","週":"周","進":"进","遊":"游","運":"运","過":"过","達":"达","違":"违","遙":"遥","遜":"逊","遞":"递","遠":"远","遡":"溯","適":"适","遲":"迟","遶":"绕","遷":"迁","選":"选","遺":"遗","遼":"辽","邁":"迈","還":"还","邇":"迩","邊":"边","邏":"逻","邐":"逦","郟":"郏","郵":"邮","鄆":"郓","鄉":"乡","鄒":"邹","鄔":"邬","鄖":"郧","鄧":"邓","鄭":"郑","鄰":"邻","鄲":"郸","鄴":"邺","鄶":"郐","鄺":"邝","酇":"酂","酈":"郦","醃":"腌","醖":"酝","醜":"丑","醞":"酝","醟":"蒏","醣":"糖","醫":"医","醬":"酱","醱":"酦","釀":"酿","釁":"衅","釃":"酾","釅":"酽","釋":"释","釐":"厘","釒":"钅","釓":"钆","釔":"钇","釕":"钌","釗":"钊","釘":"钉","釙":"钋","針":"针","釣":"钓","釤":"钐","釦":"扣","釧":"钏","釩":"钒","釵":"钗","釷":"钍","釹":"钕","釺":"钎","釾":"䥺","鈀":"钯","鈁":"钫","鈃":"钘","鈄":"钭","鈅":"钥","鈈":"钚","鈉":"钠","鈍":"钝","鈎":"钩","鈐":"钤","鈑":"钣","鈒":"钑","鈔":"钞","鈕":"钮","鈞":"钧","鈡":"钟","鈣":"钙","鈥":"钬","鈦":"钛","鈧":"钪","鈮":"铌","鈰":"铈","鈳":"钶","鈴":"铃","鈷":"钴","鈸":"钹","鈹":"铍","鈺":"钰","鈽":"钸","鈾":"铀","鈿":"钿","鉀":"钾","鉅":"巨","鉆":"钻","鉈":"铊","鉉":"铉","鉋":"铇","鉍":"铋","鉑":"铂","鉕":"钷","鉗":"钳","鉚":"铆","鉛":"铅","鉞":"钺","鉢":"钵","鉤":"钩","鉦":"钲","鉬":"钼","鉭":"钽","鉳":"锫","鉶":"铏","鉸":"铰","鉺":"铒","鉻":"铬","鉿":"铪","銀":"银","銃":"铳","銅":"铜","銍":"铚","銑":"铣","銓":"铨","銖":"铢","銘":"铭","銚":"铫","銛":"铦","銜":"衔","銠":"铑","銣":"铷","銥":"铱","銦":"铟","銨":"铵","銩":"铥","銪":"铕","銫":"铯","銬":"铐","銱":"铞","銳":"锐","銷":"销","銹":"锈","銻":"锑","銼":"锉","鋁":"铝","鋃":"锒","鋅":"锌","鋇":"钡","鋌":"铤","鋏":"铗","鋒":"锋","鋙":"铻","鋝":"锊","鋟":"锓","鋣":"铘","鋤":"锄","鋥":"锃","鋦":"锔","鋨":"锇","鋩":"铓","鋪":"铺","鋭":"锐","鋮":"铖","鋯":"锆","鋰":"锂","鋱":"铽","鋶":"锍","鋸":"锯","鋼":"钢","錁":"锞","錄":"录","錆":"锖","錇":"锫","錈":"锩","錏":"铔","錐":"锥","錒":"锕","錕":"锟","錘":"锤","錙":"锱","錚":"铮","錛":"锛","錟":"锬","錠":"锭","錡":"锜","錢":"钱","錦":"锦","錨":"锚","錩":"锠","錫":"锡","錮":"锢","錯":"错","録":"录","錳":"锰","錶":"表","錸":"铼","錼":"镎","鍀":"锝","鍁":"锨","鍃":"锪","鍅":"钫","鍆":"钔","鍇":"锴","鍈":"锳","鍊":"炼","鍋":"锅","鍍":"镀","鍔":"锷","鍘":"铡","鍚":"钖","鍛":"锻","鍠":"锽","鍤":"锸","鍥":"锲","鍩":"锘","鍬":"锹","鍰":"锾","鍵":"键","鍶":"锶","鍺":"锗","鍼":"针","鍾":"钟","鎂":"镁","鎄":"锿","鎇":"镅","鎊":"镑","鎌":"镰","鎔":"镕","鎖":"锁","鎘":"镉","鎚":"锤","鎛":"镈","鎡":"镃","鎢":"钨","鎣":"蓥","鎦":"镏","鎧":"铠","鎩":"铩","鎪":"锼","鎬":"镐","鎭":"镇","鎮":"镇","鎰":"镒","鎲":"镋","鎳":"镍","鎵":"镓","鎶":"鿔","鎸":"镌","鎿":"镎","鏃":"镞","鏇":"旋","鏈":"链","鏌":"镆","鏍":"镙","鏐":"镠","鏑":"镝","鏗":"铿","鏘":"锵","鏜":"镗","鏝":"镘","鏞":"镛","鏟":"铲","鏡":"镜","鏢":"镖","鏤":"镂","鏨":"錾","鏰":"镚","鏵":"铧","鏷":"镤","鏹":"镪","鏺":"䥽","鏽":"锈","鐃":"铙","鐋":"铴","鐐":"镣","鐒":"铹","鐓":"镦","鐔":"镡","鐘":"钟","鐙":"镫","鐝":"镢","鐠":"镨","鐥":"䦅","鐦":"锎","鐧":"锏","鐨":"镄","鐫":"镌","鐮":"镰","鐯":"䦃","鐲":"镯","鐳":"镭","鐵":"铁","鐶":"镮","鐸":"铎","鐺":"铛","鐿":"镱","鑄":"铸","鑊":"镬","鑌":"镔","鑑":"鉴","鑒":"鉴","鑔":"镲","鑕":"锧","鑞":"镴","鑠":"铄","鑣":"镳","鑥":"镥","鑭":"镧","鑰":"钥","鑱":"镵","鑲":"镶","鑷":"镊","鑹":"镩","鑼":"锣","鑽":"钻","鑾":"銮","鑿":"凿","钁":"镢","钂":"镋","長":"长","門":"门","閂":"闩","閃":"闪","閆":"闫","閈":"闬","閉":"闭","開":"开","閌":"闶","閎":"闳","閏":"闰","閑":"闲","閒":"闲","間":"间","閔":"闵","閘":"闸","閡":"阂","閣":"阁","閤":"合","閥":"阀","閨":"闺","閩":"闽","閫":"阃","閬":"阆","閭":"闾","閱":"阅","閲":"阅","閶":"阊","閹":"阉","閻":"阎","閼":"阏","閽":"阍","閾":"阈","閿":"阌","闃":"阒","闆":"板","闇":"暗","闈":"闱","闊":"阔","闋":"阕","闌":"阑","闍":"阇","闐":"阗","闒":"阘","闓":"闿","闔":"阖","闕":"阙","闖":"闯","關":"关","闞":"阚","闠":"阓","闡":"阐","闢":"辟","闤":"阛","闥":"闼","陘":"陉","陝":"陕","陞":"升","陣":"阵","陰":"阴","陳":"陈","陸":"陆","陽":"阳","隉":"陧","隊":"队","階":"阶","隕":"陨","際":"际","隨":"随","險":"险","隯":"陦","隱":"隐","隴":"陇","隸":"隶","隻":"只","雋":"隽","雖":"虽","雙":"双","雛":"雏","雜":"杂","雞":"鸡","離":"离","難":"难","雲":"云","電":"电","霑":"沾","霢":"霡","霧":"雾","霽":"霁","靂":"雳","靄":"霭","靆":"叇","靈":"灵","靉":"叆","靚":"靓","靜":"静","靝":"靔","靦":"腼","靨":"靥","鞏":"巩","鞝":"绱","鞦":"秋","鞽":"鞒","韁":"缰","韃":"鞑","韆":"千","韉":"鞯","韋":"韦","韌":"韧","韍":"韨","韓":"韩","韙":"韪","韜":"韬","韝":"鞲","韞":"韫","韻":"韵","響":"响","頁":"页","頂":"顶","頃":"顷","項":"项","順":"顺","頇":"顸","須":"须","頊":"顼","頌":"颂","頎":"颀","頏":"颃","預":"预","頑":"顽","頒":"颁","頓":"顿","頗":"颇","領":"领","頜":"颌","頡":"颉","頤":"颐","頦":"颏","頭":"头","頮":"颒","頰":"颊","頲":"颋","頴":"颕","頷":"颔","頸":"颈","頹":"颓","頻":"频","頽":"颓","顆":"颗","題":"题","額":"额","顎":"颚","顏":"颜","顒":"颙","顓":"颛","顔":"颜","願":"愿","顙":"颡","顛":"颠","類":"类","顢":"颟","顥":"颢","顧":"顾","顫":"颤","顬":"颥","顯":"显","顰":"颦","顱":"颅","顳":"颞","顴":"颧","風":"风","颭":"飐","颮":"飑","颯":"飒","颱":"台","颳":"刮","颶":"飓","颸":"飔","颺":"飏","颻":"飖","颼":"飕","飀":"飗","飄":"飘","飆":"飙","飈":"飚","飛":"飞","飠":"饣","飢":"饥","飣":"饤","飥":"饦","飩":"饨","飪":"饪","飫":"饫","飭":"饬","飯":"饭","飱":"飧","飲":"饮","飴":"饴","飼":"饲","飽":"饱","飾":"饰","飿":"饳","餃":"饺","餄":"饸","餅":"饼","餈":"糍","餉":"饷","養":"养","餌":"饵","餎":"饹","餏":"饻","餑":"饽","餒":"馁","餓":"饿","餕":"馂","餖":"饾","餘":"余","餚":"肴","餛":"馄","餜":"馃","餞":"饯","餡":"馅","館":"馆","餬":"糊","餱":"糇","餳":"饧","餵":"喂","餶":"馉","餷":"馇","餺":"馎","餼":"饩","餾":"馏","餿":"馊","饁":"馌","饃":"馍","饅":"馒","饈":"馐","饉":"馑","饊":"馓","饋":"馈","饌":"馔","饑":"饥","饒":"饶","饗":"飨","饜":"餍","饞":"馋","饢":"馕","馬":"马","馭":"驭","馮":"冯","馱":"驮","馳":"驰","馴":"驯","馹":"驲","駁":"驳","駐":"驻","駑":"驽","駒":"驹","駔":"驵","駕":"驾","駘":"骀","駙":"驸","駛":"驶","駝":"驼","駟":"驷","駡":"骂","駢":"骈","駭":"骇","駰":"骃","駱":"骆","駸":"骎","駿":"骏","騁":"骋","騂":"骍","騅":"骓","騌":"骔","騍":"骒","騎":"骑","騏":"骐","騖":"骛","騙":"骗","騤":"骙","騧":"䯄","騫":"骞","騭":"骘","騮":"骝","騰":"腾","騶":"驺","騷":"骚","騸":"骟","騾":"骡","驀":"蓦","驁":"骜","驂":"骖","驃":"骠","驄":"骢","驅":"驱","驊":"骅","驌":"骕","驍":"骁","驏":"骣","驕":"骄","驗":"验","驚":"惊","驛":"驿","驟":"骤","驢":"驴","驤":"骧","驥":"骥","驦":"骦","驪":"骊","驫":"骉","骯":"肮","髏":"髅","髒":"脏","體":"体","髕":"髌","髖":"髋","髮":"发","鬆":"松","鬍":"胡","鬚":"须","鬢":"鬓","鬥":"斗","鬧":"闹","鬨":"哄","鬩":"阋","鬮":"阄","鬱":"郁","鬹":"鬶","魎":"魉","魘":"魇","魚":"鱼","魛":"鱽","魢":"鱾","魨":"鲀","魯":"鲁","魴":"鲂","魷":"鱿","魺":"鲄","鮁":"鲅","鮃":"鲆","鮊":"鲌","鮋":"鲉","鮍":"鲏","鮎":"鲇","鮐":"鲐","鮑":"鲍","鮒":"鲋","鮓":"鲊","鮚":"鲒","鮜":"鲘","鮝":"鲞","鮞":"鲕","鮣":"䲟","鮦":"鲖","鮪":"鲔","鮫":"鲛","鮭":"鲑","鮮":"鲜","鮳":"鲓","鮶":"鲪","鮺":"鲝","鯀":"鲧","鯁":"鲠","鯇":"鲩","鯉":"鲤","鯊":"鲨","鯒":"鲬","鯔":"鲻","鯕":"鲯","鯖":"鲭","鯗":"鲞","鯛":"鲷","鯝":"鲴","鯡":"鲱","鯢":"鲵","鯤":"鲲","鯧":"鲳","鯨":"鲸","鯪":"鲮","鯫":"鲰","鯰":"鲶","鯴":"鲺","鯷":"鳀","鯽":"鲫","鯿":"鳊","鰁":"鳈","鰂":"鲗","鰃":"鳂","鰆":"䲠","鰈":"鲽","鰉":"鳇","鰌":"䲡","鰍":"鳅","鰏":"鲾","鰐":"鳄","鰒":"鳆","鰓":"鳃","鰛":"鳁","鰜":"鳒","鰟":"鳑","鰠":"鳋","鰣":"鲥","鰥":"鳏","鰧":"䲢","鰨":"鳎","鰩":"鳐","鰭":"鳍","鰮":"鳁","鰱":"鲢","鰲":"鳌","鰳":"鳓","鰵":"鳘","鰷":"鲦","鰹":"鲣","鰺":"鲹","鰻":"鳗","鰼":"鳛","鰾":"鳔","鱂":"鳉","鱅":"鳙","鱈":"鳕","鱉":"鳖","鱒":"鳟","鱔":"鳝","鱖":"鳜","鱗":"鳞","鱘":"鲟","鱝":"鲼","鱟":"鲎","鱠":"鲙","鱣":"鳣","鱤":"鳡","鱧":"鳢","鱨":"鲿","鱭":"鲚","鱯":"鳠","鱷":"鳄","鱸":"鲈","鱺":"鲡","鳥":"鸟","鳧":"凫","鳩":"鸠","鳬":"凫","鳲":"鸤","鳳":"凤","鳴":"鸣","鳶":"鸢","鳾":"䴓","鴆":"鸩","鴇":"鸨","鴉":"鸦","鴒":"鸰","鴕":"鸵","鴛":"鸳","鴝":"鸲","鴞":"鸮","鴟":"鸱","鴣":"鸪","鴦":"鸯","鴨":"鸭","鴯":"鸸","鴰":"鸹","鴴":"鸻","鴷":"䴕","鴻":"鸿","鴿":"鸽","鵁":"䴔","鵂":"鸺","鵃":"鸼","鵐":"鹀","鵑":"鹃","鵒":"鹆","鵓":"鹁","鵜":"鹈","鵝":"鹅","鵠":"鹄","鵡":"鹉","鵪":"鹌","鵬":"鹏","鵮":"鹐","鵯":"鹎","鵰":"雕","鵲":"鹊","鵷":"鹓","鵾":"鹍","鶄":"䴖","鶇":"鸫","鶉":"鹑","鶊":"鹒","鶓":"鹋","鶖":"鹙","鶘":"鹕","鶚":"鹗","鶡":"鹖","鶥":"鹛","鶩":"鹜","鶪":"䴗","鶬":"鸧","鶯":"莺","鶲":"鹟","鶴":"鹤","鶹":"鹠","鶺":"鹡","鶻":"鹘","鶼":"鹣","鶿":"鹚","鷀":"鹚","鷁":"鹢","鷂":"鹞","鷄":"鸡","鷉":"䴘","鷊":"鹝","鷓":"鹧","鷖":"鹥","鷗":"鸥","鷙":"鸷","鷚":"鹨","鷥":"鸶","鷦":"鹪","鷫":"鹔","鷯":"鹩","鷲":"鹫","鷳":"鹇","鷴":"鹇","鷸":"鹬","鷹":"鹰","鷺":"鹭","鷽":"鸴","鸂":"㶉","鸇":"鹯","鸊":"䴙","鸌":"鹱","鸏":"鹲","鸕":"鸬","鸘":"鹴","鸚":"鹦","鸛":"鹳","鸝":"鹂","鸞":"鸾","鹵":"卤","鹹":"咸","鹺":"鹾","鹼":"碱","鹽":"盐","麗":"丽","麥":"麦","麩":"麸","麪":"面","麫":"面","麯":"曲","麴":"曲","麵":"面","麼":"么","麽":"么","黃":"黄","黌":"黉","點":"点","黨":"党","黲":"黪","黴":"霉","黶":"黡","黷":"黩","黽":"黾","黿":"鼋","鼂":"鼌","鼉":"鼍","鼕":"冬","鼴":"鼹","齊":"齐","齋":"斋","齎":"赍","齏":"齑","齒":"齿","齔":"龀","齕":"龁","齗":"龂","齙":"龅","齜":"龇","齟":"龃","齠":"龆","齡":"龄","齣":"出","齦":"龈","齧":"啮","齪":"龊","齬":"龉","齲":"龋","齶":"腭","齷":"龌","龍":"龙","龎":"厐","龐":"庞","龑":"䶮","龔":"龚","龕":"龛","龜":"龟","鿁":"䜤","鿓":"鿒"},"width":{"一":4,"七":2,"上":2,"不":4,"么":2,"九":3,"乾":5,"仇":2,"以":4,"任":4,"侔":4,"傢":2,"傷":4,"允":2,"八":3,"其":4,"凌":2,"出":4,"函":2,"剋":2,"千":3,"南":2,"反":4,"名":4,"吳":3,"哪":2,"回":2,"土":2,"坏":2,"墨":3,"壺":4,"大":10,"宫":5,"射":2,"尼":3,"年":2,"幺":4,"康":2,"張":3,"彷":2,"徐":3,"復":2,"徵":4,"情":4,"想":2,"意":4,"慰":3,"憑":3,"懷":2,"成":2,"所":4,"手":2,"打":2,"扞":2,"扭":4,"批":2,"找":3,"折":4,"拉":4,"拜":2,"挨":2,"捏":2,"擊":2,"據":3,"文":4,"於":4,"旋":6,"明":2,"昏":2,"春":2,"暗":3,"書":7,"有":2,"朝":4,"木":2,"李":3,"束":2,"東":2,"林":2,"校":2,"梁":3,"楊":3,"樊":3,"橡":2,"死":4,"段":2,"毛":2,"水":2,"氾":3,"沈":4,"沙":2,"河":2,"流":2,"浪":4,"浮":2,"海":2,"深":4,"溫":3,"滑":2,"烏":3,"無":2,"狐":4,"王":3,"珍":4,"甚":2,"甦":2,"申":3,"畢":2,"發":2,"盧":3,"目":2,"瞭":4,"破":4,"磚":2,"示":2,"社":2,"祕":3,"祝":2,"神":2,"稟":2,"竺":2,"答":2,"篤":2,"簡":4,"籌":2,"素":2,"老":4,"耳":2,"肉":2,"肘":4,"胤":2,"脩":2,"脫":2,"腶":2,"英":2,"茅":2,"茵":2,"萬":2,"落":4,"蒐":3,"蒜":2,"蔣":2,"蕓":2,"蕩":2,"蕭":2,"藉":6,"衹":8,"袁":2,"袖":4,"袷":2,"製":2,"覆":4,"見":2,"角":3,"計":2,"許":3,"變":4,"讎":2,"谿":2,"貂":3,"買":4,"赤":3,"踅":4,"躪":2,"載":4,"辛":2,"逆":2,"逕":2,"郭":3,"酒":7,"醞":2,"重":2,"金":3,"鈞":2,"鉅":2,"鉸":2,"銀":2,"鋼":2,"錢":3,"鍊":2,"鍛":2,"鍾":3,"鎖":2,"鐵":2,"鑽":4,"鑿":2,"閻":3,"陰":4,"陳":3,"陶":2,"雁":4,"雖":4,"電":2,"露":2,"韓":3,"項":2,"頗":2,"頸":2,"顛":4,"顧":2,"馮":2,"魏":2,"魚":4,"麪":3,"麼":3,"黃":3,"黑":3,"龍":2,"龔":2}};
  function hans(text){
    var out='',s=String(text||''),i=0;
    while(i<s.length){
      var ch=s.charAt(i),n=dict.width[ch]||1,p;
      while(n>1 && !(p=dict.words[s.substr(i,n)]))n--;
      out+=n>1?p:dict.chars[ch]||ch;i+=n;
    }
    return out;
  }
  function work(p){
    return /^\/(?:video\/\d+|article\/\d+|star\/[\w-]+)\/$/.test(p)?p:'';
  }
  function channel(p){
    p=String(p||'').replace(/^https:\/\/91sanji\.com(?=\/)/,'');
    if(/^\/tag\/(?:%[a-fA-F0-9]{2}|[\w-]){1,240}\/(?:[\w-]+\/)?$/.test(p)){
      try{if(/^\/tag\/[\w\u3400-\u9fff-]+\/(?:[\w-]+\/)?$/.test(decodeURIComponent(p)))return p;}catch(ignore){}
    }
    return /^\/(?:latest|(?:category|star|article|ranking|ai|tag)(?:\/[\w-]+){0,2})\/$/.test(p)?p:'';
  }
  function target(s,pg){
    if(s.kind==='home')return base+'/';
    var p=channel(s.path);
    if(p==='/category/new/')p='/category/';
    if(s.q){
      var q=trim(s.q);
      if(!q||q.length>64||/[\/\\?#@{};<>"%\x00-\x1f]|\.\./.test(q)||q==='.')throw Error('关键词格式无效');
      p='/search/'+encodeURIComponent(q).replace(/'/g,'%27')+'/';
    }
    if(!p)throw Error('未知栏目');
    var group=p.split('/')[1],query=[],letter=s.letter;
    if(group==='star'){
      if(letter && !/^[A-Z]$/.test(letter))throw Error('无效首字母');
      if(letter)query.push('letter='+letter);
      if(s.hot===true)query.push('sort=hot');
    }else if(group==='ranking'){
      if(s.period && !/^(day|week|month|all)$/.test(s.period))throw Error('无效周期');
      if(s.period && s.period!=='day')query.push('period='+s.period);
    }else if(s.hot===true && /^(category|ai|article)$/.test(group))p+='hot/';
    var numeric=/^\/(?:category\/(?:[\w-]+-sex-movies\/(?:hot\/)?|hot\/)|ai\/(?:hot\/|(?:drama|comic)\/(?:hot\/)?))$/.test(p);
    return base+p+(pg>1?(numeric?'':'page/')+pg+'/':'')+(query.length?'?'+query.join('&'):'');
  }

  function part(s,re){var m=re.exec(s);return m?plain(m[1]):'';}
  function cleaned(s){
    return String(s||'').replace(/<(script|style|svg)\b[^>]*>[\s\S]*?<\/\1>|<!--[\s\S]*?-->/gi,'');
  }
  function kind(p){return p.indexOf('/star/')===0?'影人':p.indexOf('/article/')===0?'资讯':'影片';}
  var covers={},suffix=null;
  function isSafePublicHost(host){
    host=String(host||'').toLowerCase();
    if(!/^(?:[a-z0-9-]+\.)+[a-z]{2,}$/i.test(host))return false;
    if(/^\d+\.\d+\.\d+\.\d+$/.test(host))return false;
    if(host==='localhost'||/\.(?:invalid|local|internal|example|test)$/i.test(host))return false;
    return true;
  }
  function validImage(img){
    var m=/^https:\/\/([^\/:?#@\s]+)\/[\w./-]+\.(?:jpe?g|png|webp)\?auth_key=[\w-]+$/i.exec(String(img||''));
    return !!(m&&isSafePublicHost(m[1]));
  }
  function remember(path,html,url){
    var tag=(html.match(/<img\b[^>]*\bdata-(?:enc-)?src=[^>]*>/i)||[''])[0];
    var img=url||attr(tag,'data-enc-src')||attr(tag,'data-src');
    if(path && validImage(img))covers[path]=img;
  }
  function imageRule(){
    if(suffix!==null)return suffix;
    suffix='';
    try{
      var script=get(base+'/static/web/js/plugins/crypto-image-protocol.js');
      var conf=JSON.parse(script.match(/\{"decryptEnabled"[^{}]+\}/)[0]);
      if(!conf.decryptEnabled||!(/^[a-z0-9]{16}$/i.test(conf.decryptKey)&&/^[a-z0-9]{16}$/i.test(conf.decryptIV)))return '';
      var rule=$().image(function(){
        var io=Packages.java.io,crypto=Packages.javax.crypto,out=new io.ByteArrayOutputStream();
        try{
          var buf=Packages.java.lang.reflect.Array.newInstance(Packages.java.lang.Byte.TYPE,8192),n;
          while((n=Number(input.read(buf)))>0){
            if(out.size()+n>8388608)throw Error('封面过大');
            out.write(buf,0,n);
          }
          var bytes=out.toByteArray(),b=bytes[0]&255;
          if((b===255&&(bytes[1]&255)===216)||(b===137&&bytes[1]===80)||(b===82&&bytes[1]===73))return new io.ByteArrayInputStream(bytes);
          var cipher=crypto.Cipher.getInstance('AES/CBC/NoPadding');
          var key=new crypto.spec.SecretKeySpec(new Packages.java.lang.String('SJ_IMAGE_KEY').getBytes('UTF-8'),'AES');
          var iv=new crypto.spec.IvParameterSpec(new Packages.java.lang.String('SJ_IMAGE_IV').getBytes('UTF-8'));
          cipher.init(crypto.Cipher.DECRYPT_MODE,key,iv);
          return new io.ByteArrayInputStream(cipher.doFinal(bytes));
        }finally{input.close();}
      });
      suffix=String(rule).replace('SJ_IMAGE_KEY',conf.decryptKey).replace('SJ_IMAGE_IV',conf.decryptIV);
    }catch(ignore){}
    return suffix;
  }
  function poster(path){
    // Keep short-lived links out of persistent library records and route payloads.
    var k='sj.cover.'+path;
    if(covers[path])putMyVar(k,covers[path]);
    else remember(path,'',getMyVar(k,''));
    return covers[path] && imageRule()?covers[path]+'@Referer='+encodeURIComponent(base+'/')+suffix:'';
  }
  function stream(x){
    var id=x.path.split('/')[2],ep=x.url && x.url.split('/')[4];
    var opts={timeout:11000,headers:{Accept:'application/json',Origin:base,Referer:base+(x.url||x.path),
      'User-Agent':'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/121.0.0.0 Mobile Safari/537.36'}};
    var post=x.path.indexOf('/article/')===0;
    var path='/videos/'+id+'/episodes/'+ep+'/playback';
    if(!ep){
      path=(post?'/api/posts/':'/api/videos/')+id+'/playback';
      opts.method='POST';opts.body='{}';opts.rejectCoding=true;
      opts.headers['Content-Type']='application/json';
    }
    var res=JSON.parse(String(fetch(base+path,opts))),data=res.data;
    if(Number(res.status)!==1||!data||(ep?String(data.ep_num)!==ep:String(data.id)!==id))return '';
    var u;
    if(post){
      if(data.manifest_method!=='GET'||!Array.isArray(data.videos))return '';
      var match=data.videos.filter(function(v){return v && String(v.index)===String(x.index);})[0];
      u=match && match.url;
    }else u=ep?data.video_url:(data.streams && (data.streams.main||data.streams.hevc));
    var um=typeof u==='string'&&/^https:\/\/([^\/:?#@\s]+)\/[\w./%-]+\.m3u8(?:\?[\w.=&%+/-]+)?$/i.exec(u);
    if(!um||!isSafePublicHost(um[1]))return '';
    var hdr=['Referer@'+base+'/','Origin@'+base];
    if(data.cdn && data.cdn.m3u8Enabled && /^[a-z0-9-]+$/i.test(String(data.cdn.authKey||'')) && /^[a-z0-9._-]+$/i.test(String(data.cdn.authValue||''))){
      hdr.push(data.cdn.authKey+'@'+data.cdn.authValue);
    }
    return u+';{'+hdr.join('&&')+'}#isVideo=true#';
  }
  function cards(s){
    var re=/<a\b([^>]*?)>([\s\S]*?)<\/a>/ig,m,seen={},a=[];
    while((m=re.exec(s))){
      var path=work(attr(m[1],'href')),type=attr(m[1],'class').split(' ')[0],body=m[2];
      if(path && /^(video-card__cover|post-card__cover|star-card|drama-card|star-infobox__work-link)$/.test(type))remember(path,body);
      if(path && type==='rank-title'){
        var start=Math.max(s.lastIndexOf('<article ',m.index),s.lastIndexOf('<li ',m.index));
        if(start>=0)remember(path,s.slice(start,m.index));
      }
      if(!path||seen[path]||!/^(video-card__cover|video-card__title|drama-card|post-card__title|star-card|rank-title|star-infobox__work-link)$/.test(type))continue;
      var title=part(body,/<h[23][^>]*>([\s\S]*?)<\/h[23]>/i)||part(body,/<strong[^>]*>([\s\S]*?)<\/strong>/i)||plain(attr(m[1],'aria-label'));
      if(!title && type!=='video-card__cover')title=plain(body);
      if(!title)continue;
      seen[path]=1;
      var info='',tail;
      if(type==='rank-title'||type==='post-card__title'){
        tail=s.slice(re.lastIndex,re.lastIndex+1200).split(/<\/(?:li|article)>/)[0];
        if(type==='rank-title')info=[part(tail,/class="(?:rank-winner__detail|rank-winner__meta|rank-submeta)">([^<]+)/),part(tail,/class="(?:rank-winner__metric|rank-heat)">([^<]+)/).replace(/^·\s*/,'')].filter(Boolean).join(' · ');
        else{
          var views=part(tail,/class="post-meta__views">[\s\S]*?<span>([^<]+)/);
          info=[part(tail,/<time datetime="([\d-]+)/),part(tail,/class="post-meta__author">([^<]+)/),views?views+' 次浏览':''].filter(Boolean).join(' · ');
        }
      }else if(type==='drama-card')info=(/drama-card__new/.test(body)?'上新 · ':'')+part(body,/class="drama-card__meta"><span>([^<]+)/);
      a.push({title:title,path:path,info:info,count:type==='star-card'?part(body,/<span>([^<]+部影片)/):'',category:type==='drama-card'?'剧集':kind(path),
        duration:part(body,/class="(?:duration|drama-card__eps)">([^<]+)/),score:part(body,/class="drama-score">([^<]+)/)});
    }
    return a;
  }
  function listing(html,pg){
    var s=cleaned(html),picks=[],sections=[],re=/<article class="hero-slide[^"]*"[^>]*>([\s\S]*?)<\/article>/ig,m;
    while((m=re.exec(s))){
      var path=work((m[1].match(/href="(\/video\/\d+\/)"/)||[])[1]),title=part(m[1],/class="hero__title">([^<]+)/);
      remember(path,m[1]);
      if(path && title)picks.push({path:path,title:title,category:'今日推荐',summary:part(m[1],/class="hero__desc">([^<]+)/),score:part(m[1],/class="hero__score">([\s\S]*?)<\/div>/)});
    }
    re=/<section class="home-section [^"]*"[^>]*>([\s\S]*?)<\/section>/ig;
    while((m=re.exec(s))){
      var p=channel((m[1].match(/class="section-more" href="([^"]+)"/)||[])[1]),t=part(m[1],/<h2>([^<]+)/);
      var list=cards(m[1]);
      if(p && t && list.length)sections.push({path:p,title:t,children:list});
    }
    var subset=s;
    if(/data-search-page|data-tag-title|class="tag-section"/.test(s)){
      subset=s.split(/<h2[^>]*>\s*(?:相关推荐|热门搜索|热门明星推荐|热门标签推荐)/)[0];
    }
    var list=cards(subset),tagRe=/<a class="rank-title" href="(\/tag\/[\w%-]+\/)">([^<]+)<\/a>/ig;
    while((m=tagRe.exec(subset)))if(channel(m[1]))list.push({title:plain(m[2]),path:m[1],category:'标签'});
    var more=[],moreRe=/<a class="section-more" href="(\/tag\/[\w%-]+\/[\w-]+\/)"/ig;
    while((m=moreRe.exec(subset)))if(channel(m[1]))more.push(m[1]);
    return {items:list,more:more,picks:picks,sections:sections,
      count:part(s,/class="list-count">([^<]+)/)||part(s,/汇集\s*(\d+ 位电影明星)/),
      next:new RegExp('class="pager__number" href="[^"]*/'+((pg||1)+1)+'/"').test(s)||new RegExp('href="(?:https://91sanji\\.com)?/[^"]*?/page/'+((pg||1)+1)+'/\"').test(s),
      empty:/data-search-result-count="0"|暂无数据|暂无内容/.test(s)};
  }
  function episode(path,p){return work(path)&&path.indexOf('/video/')===0 && p.indexOf(path)===0 && /^episode\/\d+\/$/.test(p.slice(path.length));}
  function articleBlocks(s){
    var root=/<div\b[^>]*class=["']post-detail__content["'][^>]*>/i.exec(s);
    if(!root)return [];
    var tokens=/<[^>]+>|[^<]+/g,depth=1,blocks=[],links=[],buf='',seen={},m;
    tokens.lastIndex=root.index+root[0].length;
    function flush(){
      var t=plain(buf,true);buf='';
      if(t && !(links.length===1 && links[0].title===t))blocks.push({type:'text',text:t});
      if(links.length){links.forEach(function(x){blocks.push(x);});links=[];}
    }
    function add(key,obj){
      if(seen[key])return;
      seen[key]=true;flush();blocks.push(obj);
    }
    while(depth && (m=tokens.exec(s))){
      var tag=m[0];
      if(tag.charAt(0)!=='<'){buf+=tag;continue;}
      if(/^<div\b/i.test(tag))depth++;
      if(/^<\/div\b/i.test(tag))depth--;
      if(/^<\/?(?:p|div|br|h[1-6]|li|blockquote)\b/i.test(tag))flush();
      if(/^<img\b/i.test(tag)){
        var src=attr(tag,'data-enc-src')||attr(tag,'data-src')||attr(tag,'src');
        if(validImage(src))add('img:'+src.split('?')[0],{type:'image',src:src});
      }else if(/^<a\b/i.test(tag)){
        var p=work(attr(tag,'href').replace(/^https:\/\/91sanji\.com\//,'/'));
        if(p && p.indexOf('/video/')===0){
          var end=s.indexOf('</a>',tokens.lastIndex);
          var label=end<0?'':plain(s.slice(tokens.lastIndex,end));
          if(label && !seen[p]){seen[p]=true;links.push({type:'movie',path:p,title:label});}
        }
      }else if(/(?:^|\s)post-video-player(?:\s|$)/.test(attr(tag,'class'))){
        var index=attr(tag,'data-video-index');
        if(/^\d{1,4}$/.test(index))add('video:'+index,{type:'video',index:Number(index)});
      }
    }
    flush();return blocks;
  }
  // Hiker uses extra.cls to identify playlist entries. Navigation and actions never go through this helper.
  function playRow(d,label,layout,request,pageTitle,desc){
    var id=base+(request.url||request.path);
    if(request.index!=null)id+='#post-video-'+request.index;
    d.push({title:label,desc:desc||'',col_type:layout,url:lazy('play',request),
      extra:{cls:'playlist',id:id,pageTitle:pageTitle,inheritTitle:false}});
  }
  function articleRows(d,blocks,path,title){
    var n=0;
    blocks.forEach(function(block){
      if(block.type==='image'){
        var pic=block.src+'@Referer='+encodeURIComponent(base+'/')+imageRule();
        d.push({img:pic,pic_url:pic,col_type:'pic_1_full',url:empty});
      }else if(block.type==='text'){
        d.push({title:block.text,col_type:'long_text',url:empty});
      }else if(block.type==='video'){
        var label='正文视频 '+(++n);
        playRow(d,'▶  '+label,'text_center_1',{path:path,index:block.index},title+' · '+label);
      }else{
        playRow(d,'▶  '+block.title,'text_1',{path:block.path},block.title,'关联影片 · 点击播放');
        pill(d,'查看影片详情',itemLink(block));
        line(d);
      }
    });
  }
  function detailData(html,path){
    var s=cleaned(html),eps=[],tags=[],actors=[],seen={},m,re=/<a\b([^>]*)>([\s\S]*?)<\/a>/ig;
    var main=s.split(/class="(?:video-grid|post-grid|drama-grid|star-grid)"/)[0];
    if(path.indexOf('/star/')===0)main=main.split('<h2>热门推荐')[0];
    var meta={},data=html.match(/<script\b[^>]*id="videoInitialData"[^>]*>([\s\S]*?)<\/script>/i);
    if(data)try{meta=JSON.parse(data[1])||{};}catch(ignore){}
    remember(path,path.indexOf('/video/')===0?'':main,meta.coverSrc||meta.posterSrc);
    while((m=re.exec(main))){
      var p=attr(m[1],'href'),t=plain(m[2])||plain(attr(m[1],'aria-label'));
      if(!p||seen[p])continue;
      if(episode(path,p)){
        if(!/^\s*第?\s*\d+/.test(t) && !/episode-grid|episode-link/.test(m[1]))continue;
        eps.push({path:p,name:t||'第 '+p.split('/')[4]+' 集'});
      }else if(t && channel(p) && p.indexOf('/tag/')===0)tags.push({path:p,title:t});
      else if(channel(p) && p.indexOf('/star/')===0 && attr(m[1],'class')==='movie-cast__item'){
        t=t||plain(attr((m[2].match(/<img[^>]+>/)||[''])[0],'alt'));
        if(!t)continue;
        remember(p,m[2]);
        actors.push({path:p,title:t.replace(/头像$/,''),category:'影人'});
      }else continue;
      seen[p]=true;
    }
    if(Array.isArray(meta.tagLinks))meta.tagLinks.forEach(function(x){
      var p=channel(x.url);
      if(p.indexOf('/tag/')===0 && !seen[p] && x.name){tags.push({path:p,title:plain(x.name)});seen[p]=true;}
    });
    var title=part(s,/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)||plain(meta.title);
    var summary=plain(meta.description)||part(main,/class="(?:star-detail-info__summary|ai-detail-synopsis|synopsis)"[^>]*>([\s\S]*?)<\/(?:div|p)>/);
    return {title:title,summary:summary,blocks:path.indexOf('/article/')===0?articleBlocks(s):[],tags:tags,actors:actors,episodes:eps,
      score:meta.rating?'★ '+plain(meta.rating):'',duration:part(main,/<dt>片长<\/dt>\s*<dd>([^<]+)/)||plain(meta.time).slice(0,10),views:plain(meta.views),
      related:cards(path.indexOf('/star/')===0?s.split('<h2>热门推荐')[0]:s).filter(function(x){return x.path!==path;})};
  }
  function get(url,referer){
    if(url.indexOf(base+'/')!==0)throw Error('站点不匹配');
    var headers={'User-Agent':'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/121.0.0.0 Mobile Safari/537.36','Referer':referer||base+'/'};
    if(url.indexOf('?')>=0)headers['X-Requested-With']=/letter=/.test(url)?'star-letter-tabs':/period=/.test(url)?'rank-tabs':'sort-tabs';
    var raw=String(fetch(url,{timeout:11000,withStatusCode:true,headers:headers})||'').trim();
    if(raw.charAt(0)==='{'){
      var response=JSON.parse(raw);
      if(Number(response.statusCode || 200)!==200)throw Error('HTTP '+Number(response.statusCode));
      raw=String(response.body||'');
    }
    raw=raw.trim();
    if(!raw)throw Error('站点返回空页面');
    if(raw.length>3000000)throw Error('页面过大');
    // Real content pages also load a challenge-platform footer script.
    // A script URL by itself says nothing about the document being displayed.
    if(/<title\b[^>]*>\s*(?:just a moment|请稍候|請稍候|attention required)/i.test(raw) ||
       /<form\b[^>]*\bid=["']challenge-form["']/i.test(raw))throw Error('请先在原网页完成站点验证');
    return raw;
  }
  function load(k){
    try{var a=JSON.parse(getItem('sj1.'+k,'[]'));return Array.isArray(a)?a:[];}catch(e){return [];}
  }
  function save(k,a){setItem('sj1.'+k,JSON.stringify(a));}
  function merge(a,b,limit){
    var out=[],seen={};
    a.concat(b).forEach(function(x){
      if(!x || !work(x.path) || !x.title || seen[x.path] || (limit && out.length>=limit))return;
      seen[x.path]=1;out.push(x);
    });
    return out;
  }
  function page(){return Math.min(10000,Math.max(1,parseInt(typeof MY_PAGE==='undefined'?1:MY_PAGE,10)||1));}
  function lazy(k,obj){
    return $(empty+'#noLoading#').lazyRule(function(key,payload){
      return $.require('ruleRepoCore').act(key,JSON.parse(payload));
    },k,JSON.stringify(obj || {}));
  }
  // A catalog and its filters share one paged host. Only a real drill-down opens another page.
  function newSlot(){return 'sj.view.'+Date.now()+'_'+Math.floor(Math.random()*1000000000);}
  function validSlot(key){return /^sj\.view\.\d+_\d+$/.test(key);}
  function view(s,pg){
    var slot=s.slot||(s.slot=newSlot());
    if(!validSlot(slot))return s;
    var json=getMyVar(slot,'');
    if(!json && pg===1){
      putMyVar(slot,'{}');
      if(typeof addListener==='function')addListener('onClose',$.toString(function(key){
        clearMyVar(key);clearMyVar(key+'.end');
      },slot));
    }
    var state=JSON.parse(json||'{}');
    if(!state.kind)return s;
    state.slot=slot;return state;
  }
  function switchView(x){
    var next=x.next,key=x.slot;
    if(!validSlot(key)||!getMyVar(key,'')||!next)return 'toast://页面已关闭，请重新打开';
    if(next.kind==='feed'){try{target(next,1);}catch(ignore){return 'toast://无效的分类';}}
    else if(next.kind!=='catalog')return empty;
    putMyVar(key,JSON.stringify(next));clearMyVar(key+'.end');
    if(x.fromDetail)back(true);
    else refreshPage(true);
    return empty;
  }
  function link(s,slot,fromDetail){
    var browse=s.kind==='feed'||s.kind==='catalog';
    if(browse && slot)return lazy('switch',{slot:slot,next:s,fromDetail:!!fromDetail});
    if(browse)s.slot=newSlot();
    var paged=browse||s.kind==='local';
    return $(empty+'?sj='+encodeURIComponent(s.kind+'_'+(s.slot||'')+'_'+[s.path||s.q||s.key||'',s.hot,s.letter,s.period].join('_')).replace(/fypage/g,'%66ypage')+(paged?'&p=fypage':'')).rule(function(json){
      $.require('ruleRepoCore').open(JSON.parse(json));
    },JSON.stringify(s));
  }
  function feedLink(t,path,slot,fromDetail){return link({kind:'feed',title:t,path:path},slot,fromDetail);}
  function itemLink(x,slot){
    if(x.path.indexOf('/tag/')===0)return feedLink(x.title,x.path,slot);
    return link({kind:'detail',path:x.path,item:x,parent:slot});
  }
  function has(k,x){return load(k).some(function(o){return o.path===x.path;});}
  function act(k,x){
    if(k==='switch')return switchView(x);
    if(k==='fav'||k==='later'||k==='follow'){
      if(!(k==='follow'?channel(x.path):work(x.path)))return 'toast://作品地址无效';
      var exists=has(k,x),a=load(k).filter(function(y){return y.path!==x.path;});
      if(!exists)a.unshift(x);
      save(k,a);
    }else if(k==='accept'){setItem('sj.adult','1');}
    else if(k==='resetAge')setItem('sj.adult','0');
    else if(k==='clear'){
      if(getMyVar('sj.clear','')!=='1'){
        putMyVar('sj.clear','1');refreshPage(false);return 'toast://再次点击确认清空历史';
      }
      save('history',[]);clearMyVar('sj.clear');
    }
    else if(k==='layout')setItem('sj.cols',cols()===2?'1':'2');
    else if(k==='hero'||k==='record'||k==='web'){
      var key='sj.'+k;setItem(key,getItem(key,k==='web'?'0':'1')==='1'?'0':'1');
    }else if(k==='index'){
      save('index',[]);save('recent',[]);save('featured',[]);
    }else if(k==='retry'){}
    else if(k==='play' && work(x.path)){
      var post=x.path.indexOf('/article/')===0 && !x.url && /^\d{1,4}$/.test(String(x.index));
      if(getItem('sj.adult','')!=='1'||(!post && x.path.indexOf('/video/')!==0)||(x.url&&!episode(x.path,String(x.url))))return empty;
      var media='';
      try{media=stream(x);}catch(ignore){}
      if(!media)return 'toast://暂时无法获取播放地址，请重试或打开原网页';
      if(x.ep && getItem('sj.record','1')==='1'){
        var history=load('history');
        history.forEach(function(item){if(item.path===x.path)item.last=x.ep;});
        save('history',history);
      }
      return media;
    }
    else return empty;
    refreshPage(k==='retry');return empty;
  }
  function cols(){return getItem('sj.cols','2')==='1'?1:2;}
  function line(d){d.push({col_type:'line_blank'});}
  function heading(d,title,url){
    d.push({title:'‘‘’’<font color="'+accent+'">▍</font><b>'+plain(title)+'</b>',col_type:url?'text_icon':'text_1',
      pic_url:url?'hiker://images/icon_right5':'',url:url||empty});
  }
  function pill(d,title,url,color){
    d.push({title:color?'‘‘’’<b><font color="#FFFFFF">'+plain(title)+'</font></b>':plain(title),
      url:url,col_type:'scroll_button',extra:color?{backgroundColor:color,lineVisible:false}:{lineVisible:false}});
  }
  function searchRow(d){
    d.push({title:'搜索',desc:'搜索影片、影人或资讯',col_type:'input',extra:{titleVisible:true},
      url:$.toString(function(){
        var q=String(input || '').trim().slice(0,64);
        if(/[\\\/?#@{};<>%]/.test(q)||q.indexOf('..')>=0)return 'toast://请输入片名、影人或关键词';
        if(!q)return 'toast://请输入关键词';
        return $.require('ruleRepoCore').query(q);
      })});
  }
  function query(q){return link({kind:'feed',q:hans(q),title:'搜索 · '+q});}
  function actor(d,x){
    var pic=poster(x.path)||icon('actor');
    d.push({title:plain(x.title),desc:x.count||'',img:pic,pic_url:pic,col_type:'icon_4',url:itemLink(x)});
  }
  function grid(d,a,rank,offset,slot){
    a.forEach(function(x,i){
      if(x.category==='影人'){actor(d,rank?{path:x.path,title:(offset+i+1)+' · '+x.title,count:x.info}:x);return;}
      var n=offset+i+1,top=rank && n<=3 && x.category!=='标签';
      var prefix=rank?(top?['🥇','🥈','🥉'][n-1]+'  ':n+'  ·  '):'';
      var desc=[x.last?'上次点播 '+x.last:'',x.info||x.category,x.duration,x.score].filter(Boolean).join('  ·  ');
      var pic=poster(x.path),wide=rank||cols()===1,url=itemLink(x,slot);
      if(pic && (top||x.category==='资讯')){
        d.push({pic_url:pic,img:pic,url:url,col_type:'pic_1_full'});
        d.push({title:prefix+plain(x.title),desc:plain(desc),col_type:'text_1',url:url});
        line(d);return;
      }
      d.push({title:prefix+plain(x.title),desc:plain(desc),pic_url:pic,img:pic,
        col_type:pic?(wide?'movie_1_left_pic':'movie_2'):(wide?'text_1':'text_2'),url:url});
    });
  }
  function icon(k){
    try{
      var path=String(getPath('hiker://files/tiankong/91三级片/icons/'+k+'-10001.png')).replace(/^file:\/\//,'');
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
  // All primary destinations fit in two rows, even without horizontal scrolling.
  function navigation(d,s){
    var slot=s.slot,group=s.path && s.path.split('/')[1];
    var labels=['电影','AI剧场','明星','资讯','榜单'];
    sections.forEach(function(section,i){
      var key=section[1],root=groups[key][0][1],selected=key===group;
      var title=selected?'‘‘’’<b><font color="'+accent+'">'+labels[i]+'</font></b>':labels[i];
      var atRoot=s.path===root && !s.letter && !s.hot && !s.period;
      d.push({title:title,col_type:'text_3',url:atRoot?empty:feedLink(section[0],root,slot),
        extra:{lineVisible:false}});
    });
    d.push({title:'全部分类',col_type:'text_3',extra:{lineVisible:false},
      url:s.kind==='catalog'?empty:link({kind:'catalog',title:'全部分类'},slot)});
    line(d);
  }
  function menu(d){
    var keys=['follow','fav','later','history','settings'],pictures=keys.map(icon);
    ['我的关注','收藏','稍后看','历史','设置'].forEach(function(t,i){
      var u=i===0?link({kind:'follow',title:t}):i===4?link({kind:'settings',title:'显示与隐私'}):link({kind:'local',key:keys[i],title:t});
      if(pictures.indexOf('')>=0)pill(d,t,u,i===0?accent:'');
      else d.push({title:t,pic_url:pictures[i],img:pictures[i],url:u,col_type:'icon_5'});
    });
    line(d);
  }
  function lookup(q){
    var needle=hans(trim(q)).toLowerCase().replace(/[\s-]/g,'');
    if(!needle)return [];
    return merge(load('fav').concat(load('later'),load('history'),load('index')).filter(function(x){
      return [x.title,x.category,x.labels,x.code].join(' ').toLowerCase().replace(/[\s-]/g,'').indexOf(needle)>=0;
    }),[]);
  }
  function failureReason(e){
    var msg=String(e && e.message || '');
    if(/^(HTTP \d{3}|站点返回空页面|页面过大|请先在原网页完成站点验证)$/.test(msg))return msg;
    if(/timeout|timed out|超时/i.test(msg))return '请求超时';
    return '请求或解析失败';
  }
  function errorRows(d,url,reason){
    var rows=pages.state('error',lazy('retry'));
    if(rows.length)rows[0].title=reason||'页面已返回，未识别到内容';
    rows.forEach(function(x){d.push(x);});
    if(url)d.push({title:'打开原网页',url:url,col_type:'text_icon'});
  }
  function feed(d,s,pg){
    var home=s.kind==='home',first=pg===1;
    if(home && !first)return;
    if(first && (home||s.path))navigation(d,s);
    if(home){
      var site=getItem('sj.web','0')==='1';
      if(site){
        pill(d,'切到本地片库',lazy('web'),ink);
        pill(d,'全屏原站',base+'/');line(d);
        d.push({col_type:'x5_webview_single',url:base+'/',desc:'570&&list',extra:{showProgress:true}});
        heading(d,'本地片库',lazy('web'));return;
      }
    }
    var url;try{url=target(s,pg);}catch(e){d.push({title:'请检查关键词或栏目地址',col_type:'text_1',url:empty});return;}
    var key=s.slot?s.slot+'.end':'sj.end.'+encodeURIComponent([s.path,s.q,s.hot,s.letter,s.period].join('|'));
    if(first)clearMyVar(key);
    else if(Number(getMyVar(key,'10000'))<pg)return;
    var data,failed=false,reason='页面已返回，未识别到作品';
    try{data=listing(get(url),pg);failed=!data.items.length && !data.empty;}
    catch(e){failed=true;reason=failureReason(e);data={items:[],sections:[]};}
    if(data.more && data.more.length){
      if(first)data.more.forEach(function(p){pill(d,p.indexOf('/posts/')>=0?'更多帖子':p.indexOf('/ai/')>=0?'更多剧集':'更多影片',feedLink('标签内容',p,s.slot),accent);});
      data.next=false;
    }
    if(!data.next)putMyVar(key,String(pg));
    if(home){
      if(data.items.length){
        save('recent',data.items);
      }
      if(data.items.length && getItem('sj.hero','1')==='1'){
        var picks=data.picks.slice(0,5);
        if(picks.length){save('featured',picks);d.push(banner(picks));}
      }
      searchRow(d);menu(d);
    }
    if(first && !home)filters(d,s,data);
    if(!data.items.length){
      if(!first){if(failed)errorRows(d,url,reason);return;}
      if(s.q){
        var local=lookup(s.q);
        heading(d,failed?reason+' · 本地匹配 '+local.length:'站内未找到 · 本地匹配 '+local.length);
        pill(d,'网页搜索',url,accent);pill(d,'重新搜索',lazy('retry'));line(d);
        grid(d,local,false,0);
      }else if(failed){
        errorRows(d,url,reason);
        if(home && load('recent').length){heading(d,'上次加载的首页');grid(d,load('recent'),false,0);}
      }else d.push({title:'本页暂无作品',col_type:'text_1',url:empty});
      return;
    }
    save('index',merge(data.items,load('index'),240));
    if(home && data.sections.length){
      data.sections.forEach(function(x){
        if(!x.children.length)return;
        var label=x.title.replace('帖子','资讯');
        heading(d,label+'  ·  查看全部',feedLink(label.replace(/精选$/,''),x.path));
        grid(d,x.children.slice(0,x.path.indexOf('/star/')===0?8:cols()*2),false,0);line(d);
      });
    }else{
      if(first && s.q)heading(d,'搜索结果 · '+s.q,url);
      grid(d,data.items,s.path && s.path.indexOf('/ranking/')===0,0,s.slot);
    }
    if(home)heading(d,'切到原站界面',lazy('web'));
  }
  var groups={
    category:[['全部','/category/']],
    ai:[['全部','/ai/'],['AI成人短剧','/ai/drama/'],['AI漫剧','/ai/comic/']],
    star:[['全部','/star/']],
    article:[['全部','/article/'],['作品介绍','/article/works/'],['明星介绍','/article/stars/'],['黑料吃瓜','/article/gossip/']],
    ranking:[['视频热播榜','/ranking/videos/'],['AI热播榜','/ranking/ai/'],['标签热看榜','/ranking/tags/'],['明星热播榜','/ranking/stars/'],['帖子热门榜','/ranking/articles/']]
  };
  var sections=[['三级片电影','category'],['AI成人电影','ai'],['明星大全','star'],['资讯','article'],['热门榜单','ranking']];
  ['国产','香港','日本','韩国','欧美','东南亚'].forEach(function(name,i){
    var area=['chinese','hong-kong','japanese','korean','western','southeast-asian'][i];
    groups.category.push([name+'三级片','/category/'+area+'-sex-movies/']);
    groups.star.push([name+'明星','/star/'+area+'-stars/']);
  });
  function directory(d,slot){
    navigation(d,{kind:'catalog',slot:slot});
    sections.forEach(function(section){
      var entries=groups[section[1]];
      heading(d,section[0],feedLink(section[0],entries[0][1],slot));
      entries.forEach(function(z,i){
        if(!i && entries.length===7)return;
        d.push({title:z[0],col_type:entries.length===4?'text_2':'text_3',url:feedLink(z[0]==='全部'?section[0]:z[0],z[1],slot)});
      });
      line(d);
    });
    d.push({title:'最新地址',col_type:'text_2',url:base+'/latest/'});
    d.push({title:'原站首页',col_type:'text_2',url:base+'/'});
  }
  function filters(d,s,data){
    if(!s.path)return;
    var group=s.path.split('/')[1],entries=groups[group],hot=s.hot===true;
    function route(path,title,sort,letter,period){
      return link({kind:'feed',path:path,title:title,hot:sort,letter:letter||'',period:period||''},s.slot);
    }
    if(entries){
      entries.forEach(function(z){
        var label=z[0]==='全部'?sections.filter(function(a){return a[1]===group;})[0][0]:z[0];
        var current=s.path===z[1];
        pill(d,z[0],current?empty:route(z[1],label,hot,s.letter,s.period),current?accent:'');
      });
      line(d);
      if(group==='ranking'){
        ['day','week','month','all'].forEach(function(p,i){
          var active=p===(s.period||'day');
          pill(d,['日榜','周榜','月榜','总榜'][i],active?empty:route(s.path,s.title,false,'',p),active?accent:'');
        });
      }else{
        pill(d,'最新',hot?route(s.path,s.title,false,s.letter):empty,hot?'':accent);
        pill(d,'最热',hot?empty:route(s.path,s.title,true,s.letter),hot?accent:'');
      }
    }
    pill(d,has('follow',s)?'取消关注':'＋ 关注',lazy('follow',{path:s.path,title:s.title}),ink);
    line(d);
    if(group==='star'){
      var letters=[''].concat('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''));
      letters.forEach(function(c){
        var active=(s.letter||'')===c;
        d.push({title:active?'‘‘’’<b><font color="'+accent+'">'+(c||'全部')+'</font></b>':c||'全部',
          col_type:'text_4',url:active?empty:route(s.path,s.title,hot,c),extra:{lineVisible:false}});
      });
      d.push({title:'重置',col_type:'text_4',url:feedLink('明星大全','/star/',s.slot)});
      line(d);
    }
    if(data.count)heading(d,data.count);
  }

  function following(d){
    var a=load('follow');
    heading(d,'我的关注  ·  '+a.length);
    if(!a.length)d.push({title:'在分类、标签或榜单页面点「关注」即可添加',col_type:'text_1',url:link({kind:'catalog',title:'分类'})});
    a.forEach(function(t){d.push({title:t.title,col_type:'text_1',url:feedLink(t.title,t.path)});});
  }
  function detail(d,x,parent){
    var path=work(x.path),meta,reason;
    if(!path)throw Error('无效作品');
    try{meta=detailData(get(base+path),path);}catch(e){reason=failureReason(e);}
    var title=meta && meta.title || x.title,category=kind(path);
    var rec={path:path,title:title,category:category,score:meta && meta.score || x.score,duration:meta && meta.duration || x.duration,
      labels:meta?meta.tags.concat(meta.actors).map(function(v){return v.title;}).join(' '):''};
    setPageTitle(plain(title));
    var last='';
    if(meta && meta.title && getItem('sj.record','1')==='1'){
      var prev=load('history'),copy=JSON.parse(JSON.stringify(rec));
      prev.forEach(function(v){if(v.path===path && v.last)last=v.last;});
      copy.last=last;save('history',merge([copy],prev,100));save('index',merge([rec],load('index'),240));
    }
    var facts=[category,rec.score,rec.duration,meta && meta.views?meta.views+'次浏览':''].filter(Boolean);
    var pic=category==='资讯' && meta && meta.blocks.length?'':poster(path);
    d.push({title:plain(title),desc:plain(facts.join('  ·  ')),pic_url:pic,img:pic,url:empty,col_type:pic?'movie_1_left_pic':'text_1'});
    var eps=meta && meta.episodes || [];
    if(eps.length){
      heading(d,'选集 · '+eps.length+' 集'+(last?' · 上次点播 '+last:''));
      var compact=eps.every(function(ep){return ep.name.length<=7;});
      eps.forEach(function(ep){
        playRow(d,ep.name,compact?'text_3':'text_center_1',{path:path,ep:ep.name,url:ep.path},title+' · '+ep.name);
      });
    }else if(category==='影片'){
      playRow(d,'▶ 立即播放','text_center_1',{path:path},title);
    }else if(category==='影人'){
      d.push({title:'查看影人主页',col_type:'text_center_1',url:base+path});
    }
    line(d);
    pill(d,has('fav',x)?'★ 已收藏':'☆ 收藏',lazy('fav',rec),has('fav',x)?ink:accent);
    pill(d,has('later',x)?'移出稍后看':'＋ 稍后看',lazy('later',rec));
    if(category!=='影人')pill(d,category==='资讯'?'阅读原文':'原网页',base+path);
    line(d);
    if(!meta || !meta.title){errorRows(d,base+path,reason);return;}
    if(meta.summary)d.push({title:meta.summary,col_type:'long_text',url:base+path});
    if(category==='资讯')articleRows(d,meta.blocks,path,title);
    if(meta.actors.length)heading(d,'出演');
    meta.actors.forEach(function(t){actor(d,t);});
    if(meta.tags.length){line(d);heading(d,'相关标签');}
    meta.tags.forEach(function(t){pill(d,t.title,feedLink(t.title,t.path,parent,true));});
    if(meta.related.length){line(d);heading(d,category==='影人'?'代表作品':'相关推荐');grid(d,meta.related,false,0);}
  }
  function settings(d){
    function option(t,k){d.push({title:t,col_type:'text_1',url:lazy(k)});}
    heading(d,'界面与播放');
    option('本地片库  ·  每行 '+cols()+' 项','layout');
    option('首页轮播  ·  '+(getItem('sj.hero','1')==='1'?'显示':'隐藏'),'hero');
    option('启动界面  ·  '+(getItem('sj.web','0')==='1'?'原站界面':'本地片库'),'web');
    heading(d,'本地数据');
    option('重置本机年龄确认','resetAge');
    option('浏览历史  ·  '+(getItem('sj.record','1')==='1'?'最近 100 条':'已暂停'),'record');
    option(getMyVar('sj.clear','')==='1'?'确认清空历史':'清空浏览历史','clear');
    d.push({title:'本地搜索索引  ·  '+load('index').length+' 条',desc:'保存最近加载的片单，站内搜索失败时使用。点击清空',col_type:'text_1',url:lazy('index')});
  }
  function local(d,s,pg){
    if(['fav','later','history'].indexOf(s.key)<0)return;
    var a=load(s.key);
    if(pg===1){
      heading(d,s.title+'  ·  '+a.length);
      if(s.key==='history')pill(d,'历史设置',link({kind:'settings',title:'隐私设置'}));
      if(!a.length)d.push({title:'这里还没有作品',desc:'打开详情页即可收藏或加入稍后看',col_type:'text_1',url:empty});
    }
    grid(d,a.slice((pg-1)*24,pg*24),false,0);
  }
  function open(s){
    var d=[],pg=page();
    if(getItem('sj.adult','')!=='1'){
      if(pg===1){
        heading(d,'91三级片 · 年龄提示');
        d.push({title:'本站含成人内容，仅限年满 18 周岁者访问。未满 18 周岁请返回退出。确认后本机将记住选择，可在设置中重置。',col_type:'long_text',url:empty});
        pill(d,'我已满 18 周岁，进入',lazy('accept'),accent);
      }
      setResult(d);return;
    }
    if(s.kind==='catalog'||(s.kind==='feed' && !s.q))s=view(s,pg);
    if(s.kind!=='settings')clearMyVar('sj.clear');
    if(s.title && pg===1)setPageTitle(plain(s.title));
    if(s.kind==='home'||s.kind==='feed')feed(d,s,pg);
    else if(s.kind==='catalog' && pg===1)directory(d,s.slot);
    else if(s.kind==='follow')following(d);
    else if(s.kind==='detail')detail(d,s.item,s.parent);
    else if(s.kind==='local')local(d,s,pg);
    else if(s.kind==='settings')settings(d);
    setResult(d);
  }
  function search(){
    var q=trim(typeof MY_KEYWORD!=='undefined'?MY_KEYWORD:'') || trim(getParam('kw'));
    if(!q){setResult([]);return;}
    try{target({q:q.slice(0,64)},1);}catch(e){setResult([{title:'请简化关键词',col_type:'text_1',url:empty}]);return;}
    open({kind:'feed',q:hans(q.slice(0,64)),title:'搜索 · '+q});
  }
  function workPage(){
    var key=String(getParam('pick') || ''),it=load('featured').filter(function(x){return banner.key(x.path)===key;})[0];
    if(it)open({kind:'detail',item:it});
    else setResult([{title:'精选已更新，请返回首页重新选择',col_type:'text_1',url:empty}]);
  }
  return {home:function(){open({kind:'home'});},open:open,act:act,query:query,search:search,work:workPage,
    listing:listing,hans:hans,detailData:detailData,target:target};
})()
